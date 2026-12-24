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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-94307ac6-7940-423b-8bad-ac8f807a4cf3

- inputSha256: `7d69cd7344f35f107b5f496c84e65a8c34dd94bdce680495ace46a6c50ec3c96`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-6fda79f093db22b6cfdd918e (context), rva-infoblad-e21-construction-economic/p-f7805b5c1e393608015f088e (cited), rva-infoblad-e21-construction-economic/p-30a68822a125482d957c63d2 (context), rva-temporary-unemployment-electronic-communication/p-96d91d7f23590f907fd8068e (context), rva-temporary-unemployment-electronic-communication/p-5a1e5dc2b3996a89d0b84e31 (cited), rva-temporary-unemployment-electronic-communication/p-9b28b09a7b7649dae4b80ae2 (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (context), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (cited), rva-communications-royal-decree-2011/p-c2b4a63e0c2d0bf2160597fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94307ac6-7940-423b-8bad-ac8f807a4cf3","kind":"deadline","title":"Royal decree of 14 November 2011 art. 1ter, third paragraph, and art. 3bis: the employer may cancel a first-day communication of economic suspension between the fifth working day before and the working day after the first day of actual suspension (construction; RVA E21 practice marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f7805b5c1e393608015f088e","quote":"dan moet hij de mededeling aan de RVA (in principe via elektronische weg) zo snel mogelijk annuleren. De wet voorziet dat dit moet gebeuren ten laatste de werkdag volgend op de dag die als eerste effectieve werkloosheidsdag is meegedeeld aan de RVA."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f7805b5c1e393608015f088e","quote":"Met deze annulatie wordt evenwel geen rekening gehouden indien blijkt dat de werkgever ter kwader trouw is of de annulaties een repetitief karakter vertonen."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f7805b5c1e393608015f088e","quote":"Stelt de werkgever de werknemers later in de maand effectief tijdelijk werkloos, dan moet hij een nieuwe mededeling van de eerste effectieve werkloosheidsdag versturen aan de RVA."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f7805b5c1e393608015f088e","quote":"U moet dan loon betalen voor alle dagen van tijdelijke werkloosheid tot aan het einde van de maand"},{"id":"e5","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-5a1e5dc2b3996a89d0b84e31","quote":"Indien nodig, kunt u een elektronische mededeling annuleren of wijzigen."},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt."},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-0eddaaf67c2a9466f937f0ee","quote":"De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3."},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-0eddaaf67c2a9466f937f0ee","quote":"(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>"}],"actor":{"text":"Employer that sent the RVA a communication of the first day of actual suspension for economic reasons under art. 1ter, first paragraph, of the royal decree of 14 November 2011 (art. 51 § 3quater of the Act of 3 July 1978), for example a construction employer whose workers were not in fact suspended.","evidenceIds":["e6","e1"]},"action":{"text":"May, where appropriate, cancel that communication; the cancellation is made in the forms of arts. 2 and 3 of the decree (electronically, or by registered letter or fax in the cases of art. 3) (art. 1ter, third paragraph; art. 3bis). The decree states a possibility, not a duty; E21 presents it as a duty to cancel as soon as possible.","evidenceIds":["e6","e8","e1"]},"conditions":[{"text":"Guidance only (E21): the RVA asks the employer to cancel as soon as possible, in principle electronically, and to send a new first-day communication if the workers are actually suspended later in the month.","evidenceIds":["e1","e3"]},{"text":"Guidance only (E21): a later cancellation accepted by the application is disregarded where the employer acts in bad faith or the cancellations are repetitive.","evidenceIds":["e2"]},{"text":"Guidance only (E21): if an erroneous communication is not cancelled and the RVA receives no answer, the payment institution may pay no benefit for the month and wage is due for all unemployment days until the end of the month. The statutory wage rule for the first-day communication is art. 51 § 7, third paragraph, of the Act; how it applies to an uncancelled erroneous communication is the leaflet's reading.","evidenceIds":["e4"]},{"text":"Guidance only (RVA page E53, INSTRUCTION, update of 20 September 2024): an electronic communication can be cancelled or changed if needed; the page states no time limit.","evidenceIds":["e5"]}],"timing":[{"text":"Cancellation window: from the fifth working day before the first day of actual suspension to the working day after that first day (art. 1ter, third paragraph, inserted by the royal decree of 3 February 2014; art. 3bis, inserted by the same decree; both in force 23 March 2014). E21 states the last day of the window as a legal deadline ('de wet voorziet').","evidenceIds":["e6","e7","e9","e1"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Second-reader check 2026-12-08: replaced the limitation saying the legal provision was not identified; it is archived. Recorded that the decree frames cancellation as a possibility within a window, while the leaflet presents a duty with the same last day.","Follow-up 2026-12-10: RVA page E53 (rva-temporary-unemployment-electronic-communication) is now archived and read; it only confirms that cancelling or changing is possible and adds no deadline. The re-saved E21 copy (rva-infosheet-e21-construction-economic-causes) has the same text as the cited copy, so the leaflet evidence is unchanged; the decree's window (art. 1ter of the royal decree of 14 November 2011) remains the legal rule.","Binding text read: arts. 1ter and 3bis of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011, consolidated text updated to 20 July 2016; later amendments, if any, not archived). The re-saved E21 copy (rva-infosheet-e21-construction-economic-causes) has the same text as the cited copy. Art. 1ter itself is also recorded in lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35.","The decree does not define 'working day'; E21's definition (all days except Sundays, public holidays, substitute holidays and bridge days) is guidance.","LR5 improvement 2026-12-16: after two blind Opus reviews (run-lr5-opus-w14-955a-a and -b) the decree now leads: the action is a possibility ('kan') within the art. 1ter window, not a duty to cancel as soon as possible; the leaflet's 'as soon as possible', bad-faith and repetition test and wage consequence are marked as guidance; the E53 statement now says the page states no time limit; the stale limitation that the law was not re-read is removed.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e7","e9"],"note":"Art. 1ter, third paragraph, and art. 3bis of the royal decree of 14 November 2011 have this wording from 23 March 2014 (royal decree of 3 February 2014, arts. 3 and 4). An earlier wording of art. 1ter applied from 1 October 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e

- inputSha256: `903eb676b526c3afd66954d42cf34a3a6f89d91c318b0d00330b93a586570207`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-773d1caacfb580480dead188 (context), rva-infoblad-e21-construction-economic/p-e6b2de4d256618583b2681ed (cited), rva-infoblad-e21-construction-economic/p-0d31e2fe16e96c8bf4b2744b (context), rva-infoblad-e21-construction-economic/p-65dab654026f936c7e7db5c7 (context), rva-infoblad-e21-construction-economic/p-b222de464705a7402f77a390 (cited), rva-infoblad-e21-construction-economic/p-325027296c072703d614ed98 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), pc124-economic-unemployment-royal-decree-2010/p-3598becaf51159b90410ff08 (cited), pc124-economic-unemployment-royal-decree-2010/p-1592588588f352d0f932f07b (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e","kind":"obligation","title":"Act of 3 July 1978 art. 51, § 2bis (PC 124 manual workers, economic temporary unemployment): on the day of the notice to the workers, the employer must communicate the economic reasons to the works council or, failing one, to the union delegation; RVA leaflet E21 restates it","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-e6b2de4d256618583b2681ed","quote":"Mededeling aan de ondernemingsraad (of aan de vakbondsafgevaardigde);"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-b222de464705a7402f77a390","quote":"De dag zelf van de kennisgeving van de voorziene werkloosheid aan de arbeiders, moet u de economische redenen die de invoering van tijdelijke werkloosheid rechtvaardigen, meedelen aan de ondernemingsraad, of als er in de onderneming geen ondernemingsraad is, aan de vakbondsafgevaardigde."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Dezelfde dag van de bij"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift"},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3598becaf51159b90410ff08","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, artikel 51, "},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."}],"actor":{"text":"Employer of manual workers (werklieden) in an undertaking under Joint Committee 124 (construction) that fully suspends the employment contract or introduces a partial-work regime for lack of work for economic reasons and gives the notice of art. 51, § 1, second paragraph, 1°, of the Act.","evidenceIds":["e4","e5","e6"]},"action":{"text":"Must communicate the economic reasons justifying the full suspension or the partial-work regime to the works council or, where the undertaking has no works council, to the union delegation.","evidenceIds":["e4"]},"conditions":[{"text":"The union delegation is addressed only where the undertaking has no works council.","evidenceIds":["e4"]},{"text":"For PC 124 the notice that triggers the duty is the one organised by the royal decree of 30 July 2010, adopted under art. 51, § 1, of the Act: posting of a notice when all manual workers of the undertaking or of a site are made unemployed collectively, or a written notice handed to each worker concerned (art. 2). The decree applies to employers and manual workers of undertakings under PC 124 (art. 1) and is in force from 3 September 2010 (art. 6).","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): lists this communication among the formalities to complete before the unemployment starts and restates the same-day duty, naming the works council or, failing one, the union delegate.","evidenceIds":["e1","e2"]}],"timing":[{"text":"On the same day as the notice of the full suspension or partial-work regime to the workers.","evidenceIds":["e3","e4"]}],"limitations":["Binding text: art. 51, § 2bis, of the Act of 3 July 1978 on employment contracts (inserted by royal decree no. 254 of 31 December 1983, art. 2), read in the archived Justel consolidated text (employment-contracts-act-1978); section signs and degree marks are damaged in the extraction, so quotations stop before them. The same paragraph also applies to the notice under art. 51, § 2, second paragraph (the general regime without a sector royal decree), which does not apply to PC 124 while the royal decree of 30 July 2010 is in force. RVA/ONEM leaflet E21 (update of 18 March 2025) is administrative guidance and is cited only where it restates the law.","Where the undertaking has neither a works council nor a union delegation, the Act names no other recipient; what applies then stays unknown.","No sanction specific to art. 51, § 2bis, was found in art. 51: § 7 attaches wage consequences to the notice formalities of §§ 1, 2 and 5, the duration limits and the monthly communication of § 3quater. Penalties under the Social Penal Code were not checked for this record and stay unknown.","For Flie: informing the works council or union delegation is the employer's own action; Flie may remind the office of it but must not record it as done unless the user confirms it.","Related records: lk-a6280b58-3113-428d-9920-2a4757b43f3b (PC 124 notification by posting or written notice) and lk-742b6ea0-c85c-451b-a551-3b5b56f56587 (notice periods).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: rebuilt on the binding text after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led although art. 51, § 2bis, of the Act is archived. Actor, action, condition and timing now rest on the Act, the PC 124 notice on arts. 1, 2 and 6 of the royal decree of 30 July 2010, and E21 is kept as labelled guidance; 'union delegate' corrected to 'union delegation' (vakbondsafvaardiging); the earlier limitation that the law was not re-read is removed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e9"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. The quoted § 2bis of art. 51 of the Employment Contracts Act of 3 July 1978 is older (inserted in 1983). Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191

- inputSha256: `dd0a102041506637cc6b555d72ef9c0d4d7425f2bad06e73ed65c67e93a4292f`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-721501c151b1ae1bc1e0eba2 (context), rva-infoblad-e21-construction-economic/p-542663dd427f5ca786dac4aa (cited), rva-infoblad-e21-construction-economic/p-952318851cef910f43b921f3 (context), rva-infoblad-e21-construction-economic/p-7a7fdeb64382214aa4f02f71 (context), rva-infoblad-e21-construction-economic/p-dca1d6ef6a9302e068dd84c8 (cited), rva-infoblad-e21-construction-economic/p-ed2e092912f2bf98eebfe2cc (context), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (cited), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), absences-resumption-royal-decree-1999/p-4fa72f977e93efe5ab921047 (context), absences-resumption-royal-decree-1999/p-135d07756544afe1390a6762 (cited), absences-resumption-royal-decree-1999/p-dd99af3c2fdd3c3d603b2cd2 (cited), absences-resumption-royal-decree-1999/p-f2eb87418509e86c8f926cc8 (context), absences-resumption-royal-decree-1999/p-37d6ca0304909eecca9e09b0 (context), absences-resumption-royal-decree-1999/p-f532638d1855cb4963a51dd4 (cited), absences-resumption-royal-decree-1999/p-c9a3b819f06a82ce08ea20ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191","kind":"obligation","title":"PC 124 economic temporary unemployment (royal decree of 30 July 2010 arts. 3-4, under art. 51 of the Act of 3 July 1978): when full suspension has reached four weeks or partial work of fewer than three days a week has reached three months, the employer must reinstate full work for a full working week before a new period may start; RVA E21 reads the week as 7 calendar days (guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-542663dd427f5ca786dac4aa","quote":"Als de toegelaten maximumduur van 4 weken of van 3 maanden is bereikt zal er slechts een nieuwe regeling van 'economische werkloosheid' kunnen worden ingevoerd na een werkhervatting van een volledige week"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-dca1d6ef6a9302e068dd84c8","quote":"moet u gedurende een volledige werkweek opnieuw de regeling van volledige arbeid invoeren, vooraleer u een nieuwe regeling (volledige schorsing of gedeeltelijke arbeid) kunt invoeren."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-dca1d6ef6a9302e068dd84c8","quote":"Onder volledige werkweek wordt een ononderbroken periode van 7 kalenderdagen verstaan"},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-dca1d6ef6a9302e068dd84c8","quote":"Als u de verplichte werkweek niet naleeft, moet u een loon betalen voor het ontbrekend aantal dagen."},{"id":"e5","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-f433197792a43328bd0072b8","quote":"Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan."},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan."},{"id":"e12","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"Worden gelijkgesteld met de herinvoering van een regeling van volledige arbeid, bedoeld bij artikel 51, "},{"id":"e13","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-135d07756544afe1390a6762","quote":"de feestdagen, de vervangingsdagen voor een feestdag en de inhaalrust ingevolge arbeid verricht op zon- en feestdagen;"},{"id":"e14","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-dd99af3c2fdd3c3d603b2cd2","quote":"Dit besluit treedt in werking de eerste dag van de tweede maand volgend op die gedurende welke het in het Belgisch Staatsblad is bekendgemaakt."},{"id":"e16","sourceId":"absences-resumption-royal-decree-1999","passageId":"p-f532638d1855cb4963a51dd4","quote":"Inwerkingtreding : 1 augustus 1999"},{"id":"e15","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan"}],"actor":{"text":"Employer of manual workers in an undertaking under PC 124 whose full suspension of the employment contract for economic reasons has reached four weeks, or whose partial-work regime of fewer than three working days a week or less than one working week in two has reached three months.","evidenceIds":["e5","e6","e7","e15"]},"action":{"text":"Must reinstate the regime of full work for a full working week before a new period of full suspension (after full suspension) or a new partial-work regime (after partial work) may start.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Scope and time: the royal decree of 30 July 2010 applies to employers and manual workers of undertakings under PC 124 (art. 1) and is in force from 3 September 2010 (art. 6).","evidenceIds":["e7","e8"]},{"text":"Art. 51, § 3bis, of the Act lets the King define, for art. 51 and its implementing decrees, what reinstating full work for a full working week means. The royal decree of 3 May 1999 (in force on the first day of the second month after its publication of 23 June 1999, Justel gives 1 August 1999) equates certain absences with the reinstatement of full work under art. 51, § 2, first paragraph, § 3, first paragraph, and § 6, second paragraph, of the Act, among them public holidays, replacement days for a public holiday and compensatory rest for work on Sundays and public holidays (art. 1, 5°).","evidenceIds":["e11","e12","e13","e14","e16"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): restates the duty and reads a full working week as an uninterrupted period of 7 calendar days (for example Wednesday to the following Tuesday).","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Law: an employer that does not respect the provisions limiting the duration of full suspension or partial work, set by or under art. 51, § 1, § 2, first paragraph, and § 3, first paragraph, or notified by the employer, must pay the normal wage for the period beyond those limits (art. 51, § 7, second paragraph).","evidenceIds":["e9","e10"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): if the mandatory work week is not respected, wage is due for the missing number of days.","evidenceIds":["e4"]}],"limitations":["Binding text leads: arts. 1, 3, 4 and 6 of the royal decree of 30 July 2010 (pc124-economic-unemployment-royal-decree-2010, Justel), art. 51 of the Act of 3 July 1978 (employment-contracts-act-1978, Justel consolidated text; section signs are damaged in the extraction, so quotations stop before them) and the royal decree of 3 May 1999 (absences-resumption-royal-decree-1999). RVA/ONEM leaflet E21 (update of 18 March 2025) is guidance and is labelled as such.","The decree's wording differs by regime: after full suspension the week must precede 'een nieuwe termijn van volledige schorsing' (art. 3), after partial work 'een nieuwe regeling van gedeeltelijke arbeid' (art. 4); the Act's general rule (art. 51, §§ 2 and 3, for undertakings without a sector decree) names either a new full suspension or a partial-work regime. Whether in PC 124 a partial-work regime may follow a full suspension without the full week, or the reverse, is not settled by the decree's wording and stays unknown; E21 requires the week before any new regime.","Where partial work of less than one working week in two has a worked week of fewer than two working days, art. 4, third paragraph, limits the regime to four weeks; whether the full week then follows after four weeks is not stated in the decree (see lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771).","The definition of a full working week as 7 uninterrupted calendar days is in no law text read; it stays RVA guidance. The royal decree of 3 May 1999 names the Act's paragraphs (art. 51, § 2, first paragraph, § 3, first paragraph, § 6, second paragraph) and not the PC 124 decree; that its list of equated absences also applies to the work week of arts. 3 and 4 of the decree is the leaflet's reading, supported by § 3bis ('dit artikel en de uitvoeringsbesluiten ervan') but not stated expressly. Its art. 1, 1°, lists suspensions under art. 49 (technical disruption) but not art. 50 (bad weather), which agrees with E21 that bad-weather days are not equated.","Whether a missed full work week is 'beyond the duration limits' within art. 51, § 7, second paragraph, is not stated expressly; the leaflet's 'wage for the missing days' is its reading.","Related decree records: lk-8635ea07-6f3a-409a-822e-9314a02154ac (four-week maximum) and lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771 (partial-work durations).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: doubt, not corrected. Arts. 3 and 4 of the royal decree of 30 July 2010 require 'een volledige arbeidsweek' of full work (lk-8635ea07-6f3a-409a-822e-9314a02154ac, lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771); the reading as an uninterrupted period of 7 calendar days, and the wage for missing days, are the leaflet's explanation and are in no law text read.","LR5 improvement 2026-12-16: rebuilt on the binding text after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led although the decree and the Act are archived. Actor and action now rest on arts. 3 and 4 of the royal decree of 30 July 2010, the wage consequence on art. 51, § 7, second paragraph, of the Act, and the equated absences on the royal decree of 3 May 1999, which the reviewers listed as not archived but which is archived as absences-resumption-royal-decree-1999; the 7-calendar-day reading and the 'missing days' wage stay labelled RVA guidance; the earlier limitation that the law was not re-read is removed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e8"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. The other rules quoted are older: art. 51 § 3bis of the Employment Contracts Act dates from 1990 and the royal decree of 3 May 1999 applies from 1 August 1999. Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b87ee22f-7f5d-447c-acac-074a01f82725

- inputSha256: `09721e30d44858583501ece0fc85fada5f38bdce2e72f701cac8f0ae08566ada`
- dependencyDigests: `{"lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35": "925a7e3c5e69c1584692f6ceb67b8579d68a022235a65728228cbdce92cc5d2f"}`
- passages: rva-infoblad-e21-construction-economic/p-adc99e681fb677fe9434cb8e (context), rva-infoblad-e21-construction-economic/p-e5a6beed7ad5c0ef5fe03b73 (cited), rva-infoblad-e21-construction-economic/p-6fda79f093db22b6cfdd918e (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b87ee22f-7f5d-447c-acac-074a01f82725","kind":"deadline","title":"Premature monthly communication of economic unemployment: art. 1ter of the royal decree of 14 November 2011 (wording from 23 March 2014) allows an advance communication only at the earliest on the fifth working day before the first day of actual suspension (record lk-3b38bf97); RVA E21 treats a communication sent earlier as none, with no benefits for the month (guidance only; no binding text found for that consequence)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-e5a6beed7ad5c0ef5fe03b73","quote":"Een voortijdige mededeling wordt gelijkgesteld met geen mededeling en heeft tot gevolg dat er geen recht is op uitkeringen voor de beschouwde maand."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-e5a6beed7ad5c0ef5fe03b73","quote":"Een mededeling wordt als voortijdig beschouwd indien ze meer dan 5 werkdagen vóór de eerste effectieve werkloosheidsdag gelegen is."},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."}],"actor":{"text":"Employer that must communicate electronically to the RVA, in each calendar month, the first day of actual suspension of a manual worker's contract for lack of work for economic reasons under art. 51, § 3quater, first paragraph, of the Act of 3 July 1978 (including PC 124 construction employers) and that sends the communication in advance.","evidenceIds":["e6","e3"]},"action":{"text":"May send the communication before the first day of actual suspension only where it knows with certainty that the contract will actually be suspended, and then at the earliest on the fifth working day before that first day (art. 1ter, first paragraph; the full time limit and the cancellation window are in lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35). RVA guidance (leaflet E21, INSTRUCTION, not law): a communication made more than 5 working days before the first effective unemployment day is premature, counts as no communication and gives no right to benefits for that month.","evidenceIds":["e3","e1","e2"]},"timing":[{"text":"This wording of art. 1ter, first paragraph, applies from 23 March 2014 (replaced by the royal decree of 3 February 2014, art. 3).","evidenceIds":["e5"]}],"quantities":[{"text":"Five working days before the first day of actual suspension: the earliest permitted advance sending; an earlier sending is premature in E21's terms.","evidenceIds":["e3","e2"]}],"limitations":["Binding text leads: art. 1ter of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011, Justel text updated to 20 July 2016), as inserted by the royal decree of 20 September 2012 and replaced by the royal decree of 3 February 2014; art. 51, § 3quater, of the Act of 3 July 1978 (employment-contracts-act-1978; section signs are damaged in the extraction, so quotations stop before them). RVA/ONEM leaflet E21 (update of 18 March 2025) is guidance and is labelled as such.","The decree does not define 'werkdag'; how Saturdays, holidays and bridge days are counted is RVA practice (see lk-bfbd0225-bb93-442b-95d5-973ccccebf13) and is not law.","The consequence that a premature communication counts as none and gives no benefits for the month was found in no law text read: the decree only sets the earliest date, and a search of the archived royal decree of 25 November 1991 and ministerial decree of 26 November 1991 for art. 51, § 3quater and 'voortijdig' found no rule on it. The benefit consequence therefore stays RVA guidance; the binding employer-side consequence of not making the communication is the wage duty of art. 51, § 7, third paragraph, of the Act (lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0).","For Flie: the communication is an official filing; Flie must not claim it was made unless the RVA's electronic acknowledgement confirms it.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Scope after the LR5 narrowing of 16 December 2026: this record holds only the earliest-sending rule for an advance communication and E21's consequence of a premature one. The communication duty and its exemption for a worker already communicated that month under art. 49, § 2, first paragraph, or art. 50, third paragraph, are in lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90; the full art. 1ter time limit and the cancellation window in lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35; the 2012 repeal of the PC 124 royal decree of 13 March 2011 (so the general decree governs construction employers) in lk-7c821843-028c-41f9-a81f-43ee4a858532; the wage due for a missing or late communication in lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0.","LR5 improvement 2026-12-16: rebuilt on the binding text after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led although art. 1ter of the royal decree of 14 November 2011 is archived. Actor, action and timing now rest on art. 1ter and art. 51, § 3quater, of the Act; the 2014 wording date and the 2012 repeal of the PC 124 decree of 13 March 2011 are added; 'premature counts as none, no benefits' stays labelled RVA guidance; the earlier limitation that the law was not re-read is removed.","LR5 improvement 2026-12-16: after the blind Opus final reviews (run-lr5-opus-w14-g6-fa and -fb, package lp-81656e91cd31ab527ad21886) the exemption of art. 51, § 3quater, last paragraph, of the Act of 3 July 1978 (communication already made that month for the worker under art. 49, § 2, first paragraph, or art. 50, third paragraph) is added as an exception and the actor is qualified accordingly. The paragraph before it (training plan under art. 51ter, Act of 27 December 2012, art. 45) has an undetermined entry into force in the archived Justel text, so the exemption is cited as the last paragraph rather than by number.","LR5 improvement 2026-12-16: two blind Opus final reviews (run-lr5-opus-w14-fin2-fa and -fb, package lp-279d5a49dd053c8e2c4d3930) (fa) found that the binding content of this record (art. 1ter: first day or next working day, advance sending at the earliest on the fifth working day before, cancellation window) is the content of lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35, and that only E21's 'premature counts as none' consequence is distinct. Kept as a separate record but narrowed: the title, action and quantity now state only the earliest-sending rule and E21's premature-communication consequence (labelled guidance), with a DEPENDS_ON edge to lk-3b38bf97; the cancellation window (former e4), the § 3quater exemption (former e9, e10, held in lk-49f9aa4e) and the PC 124 repeal (former e7, e8, held in lk-7c821843) are removed as restatements. lk-3b38bf97 keeps its formal review and was not edited."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35","evidenceIds":["e3"],"note":"The target states art. 1ter, first and third paragraphs, in full (time limit and cancellation window); this record states only what a communication sent before the earliest date means, the consequence being RVA guidance."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e5"],"note":"Art. 1ter of the royal decree of 14 November 2011 has its present wording from 23 March 2014 (royal decree of 3 February 2014, art. 3). Art. 1ter itself was inserted from 1 October 2012, so an earlier wording may have applied before. The guidance in the record is not dated separately."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cfa2967a-2bad-44e0-9f25-93198a7047d2

- inputSha256: `d515f1d9e9edc669633e8276e41e4831dc5b689ceb373d12c1f97132c877d6a6`
- dependencyDigests: `{"lk-7d71c726-d326-44a5-8fad-9d76ac824cdc": "573089a998174bba26b7f9c90a81fb5fe949e7aa63c1d62967ba404d12120078"}`
- passages: rva-infoblad-e21-construction-economic/p-cfff9cb0f286492551278e3d (context), rva-infoblad-e21-construction-economic/p-bf0ce8c0a6c523babea1b035 (cited), rva-infoblad-e21-construction-economic/p-7619c959bde67eeaddd0ebd8 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context), rva-temporary-unemployment-electronic-communication/p-5a1e5dc2b3996a89d0b84e31 (context), rva-temporary-unemployment-electronic-communication/p-9b28b09a7b7649dae4b80ae2 (cited), rva-temporary-unemployment-electronic-communication/p-6dd9e315468013acf0b11661 (cited), rva-temporary-unemployment-electronic-communication/p-2aea03c43ccae46db27f9e11 (cited), rva-temporary-unemployment-electronic-communication/p-e7fb5725e5e834864de5ae18 (cited), rva-temporary-unemployment-electronic-communication/p-0ecf3c438a1f5e5fc36ba05e (context), rva-communications-royal-decree-2011/p-fee328b92d7c5a5035965fb8 (context), rva-communications-royal-decree-2011/p-b1bfffb7a7b5e088efa6abf5 (cited), rva-communications-royal-decree-2011/p-3a3dbcd594f92ad947f4fee2 (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfa2967a-2bad-44e0-9f25-93198a7047d2","kind":"exception","title":"Royal decree of 14 November 2011 art. 3: the electronic communications on temporary unemployment, including the PC 124 prior communication of economic unemployment, may be replaced by a registered letter (or a fax, which is equated) to the RVA unemployment office of the place where the undertaking is established, only for a first communication, during a 24-month exemption, or for technical problems whose proof is attached; RVA E21 and E53 restate it (guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-bf0ce8c0a6c523babea1b035","quote":"een mededeling die aangetekend per post wordt verstuurd;"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-bf0ce8c0a6c523babea1b035","quote":"door een fax naar het werkloosheidsbureau van de RVA van de plaats waar de exploitatiezetel van de onderneming is gevestigd."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-bf0ce8c0a6c523babea1b035","quote":"U verricht voor het eerst een mededeling tijdelijke werkloosheid of u verricht opnieuw een mededeling tijdelijke werkloosheid na een periode van onderbreking van 24 maanden (berekend van datum tot datum)."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-bf0ce8c0a6c523babea1b035","quote":"U beschikt niet over de nodige informaticamiddelen om een elektronische mededeling te verrichten en u hebt een vrijstelling van elektronische mededeling gekregen van de directeur van het werkloosheidsbureau van de RVA."},{"id":"e5","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-bf0ce8c0a6c523babea1b035","quote":"De vrijstelling wordt toegekend voor een periode van 24 maanden en kan opnieuw worden toegekend mits de indiening van een nieuwe aanvraag."},{"id":"e6","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-bf0ce8c0a6c523babea1b035","quote":"U kunt de mededeling niet elektronisch verrichten omwille van technische problemen (tijdelijk probleem met de internetverbinding, computerpanne ...)."},{"id":"e7","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-bf0ce8c0a6c523babea1b035","quote":"In dat geval vermeldt u in de aangetekende zending of in de fax die de mededeling bevat met welk technisch probleem u geconfronteerd wordt."},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht"},{"id":"e9","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-9b28b09a7b7649dae4b80ae2","quote":"In de volgende drie gevallen mag u de elektronische mededeling vervangen door een aangetekende brief gericht aan het werkloosheidsbureau van de RVA van de plaats waar de onderneming is gevestigd:"},{"id":"e10","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-6dd9e315468013acf0b11661","quote":"na een periode van onderbreking van 24 maanden (berekend van datum tot datum)"},{"id":"e11","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-2aea03c43ccae46db27f9e11","quote":"De vrijstelling wordt toegekend voor een periode van 24 maanden en kan opnieuw voor 24 maanden worden toegekend na de indiening van een nieuwe aanvraag."},{"id":"e12","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-e7fb5725e5e834864de5ae18","quote":"In dat geval vermeldt u in de aangetekende brief die de mededeling bevat met welk technisch probleem u geconfronteerd wordt."},{"id":"e13","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"wordt een faxbericht gelijkgesteld met een ter post aangetekende brief"},{"id":"e14","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen"},{"id":"e15","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in"},{"id":"e16","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige"},{"id":"e17","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;"},{"id":"e18","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer."},{"id":"e19","sourceId":"rva-communications-royal-decree-2011","passageId":"p-b1bfffb7a7b5e088efa6abf5","quote":"wordt geen rekening gehouden met de mededelingen verzonden voor de inwerkingtreding van dit besluit."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is."},{"id":"e21","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"}],"actor":{"text":"Employer that must make an electronic communication covered by art. 2, first paragraph, of the decree (communications under arts. 49, 50, 51 and 77/4 of the Act of 3 July 1978), including a PC 124 employer's prior communication of economic temporary unemployment under art. 51, § 1, third paragraph.","evidenceIds":["e14","e20"]},"action":{"text":"May replace the electronic communication by a communication by registered letter sent to the RVA unemployment office of the place where the undertaking is established, a fax being equated with a registered letter, but only in the three cases of art. 3, § 1.","evidenceIds":["e14","e13"]},"conditions":[{"text":"Case 1: it is the first communication following a suspension of the employment contract; communications sent outside the 24 months (counted from date to date) before the new communication, and communications made during an exemption (case 2), are disregarded.","evidenceIds":["e15"]},{"text":"Case 2: the communication is made during a period of exemption from electronic communication granted by the director of the unemployment office of the place where the undertaking is established, for 24 months where the employer shows it lacks the computerised means; the exemption can be granted again on a new request.","evidenceIds":["e16","e17"]},{"text":"Case 3: technical problems prevent the electronic communication, and proof of those problems is added to the registered letter.","evidenceIds":["e8"]},{"text":"Besides the data required by arts. 49, 50 and 51 of the Act, the registered letter states the employer's name, address and enterprise number.","evidenceIds":["e18"]},{"text":"Transitional: for case 1, communications sent before the decree's entry into force (its publication on 30 November 2011) are disregarded (art. 6, second paragraph).","evidenceIds":["e19"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law, update of 18 March 2025): restates the three cases (first communication or first after a 24-month interruption; a renewable 24-month exemption for lack of IT means; technical problems such as an internet or computer failure), names registered post or fax to the office of the place of the operating seat, and asks the employer only to state the technical problem in the letter or fax.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},{"text":"RVA guidance (page E53, INSTRUCTION, not law, update of 20 September 2024): lists the same three cases, names only a registered letter to the office of the place where the undertaking is established, does not mention fax, and asks the employer to state the technical problem.","evidenceIds":["e9","e10","e11","e12"]}],"limitations":["Binding text leads: art. 3 (with arts. 2 and 6) of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011, Justel text updated to 20 July 2016; art. 3, § 2, as amended by the royal decree of 20 September 2012, in force 1 October 2012), adopted under art. 51, § 1, third paragraph, of the Act of 3 July 1978. Section signs and degree marks are damaged in the extraction, so quotations stop before them. Leaflets E21 and E53 are administrative guidance and are labelled as such.","The decree's rule is general: it covers all electronic communications of art. 2, first paragraph (temporary unemployment for technical disruption, bad weather, economic reasons for manual workers and for white-collar workers under art. 77/4), not only the construction prior communication.","Where the guidance differs from the decree, the decree prevails: the decree requires proof of the technical problem to be added to the registered letter, while both leaflets only ask for a description; the decree equates a fax with a registered letter, which E21 repeats and E53 omits; E21's reading of the place of establishment as the operating seat rather than the registered office is guidance. Whether the RVA still accepts faxes in practice is not settled by the guidance; the decree governs.","Opus review 2026-12-10: compared with art. 3 of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011, text updated to 20 July 2016), which matches the three cases and equates a fax with a registered letter (§ 2); added the decree's requirement that proof of the technical problem be added to the registered letter, which the leaflet leaves out. The decree's first case also disregards communications made during an exemption period; not recorded as a separate claim.","Follow-up 2026-12-10: RVA page E53 (rva-temporary-unemployment-electronic-communication) is now archived and read; a condition comparing it with E21 and the decree was added. The re-saved copy of E21 (rva-infosheet-e21-construction-economic-causes) has the same text as the cited copy, so no new E21 evidence. Neither guidance page asks for the proof of a technical problem that art. 3, § 1, 3°, of the decree requires.","Fable review 2026-12-10: the condition comparing E53, E21 and the decree stated that art. 3, § 2, of the royal decree of 14 November 2011 equates a fax with a registered letter without quoting it; the quote was added as e13. Claims unchanged.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: rebuilt on the binding text after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led actor, action and conditions although art. 3 of the royal decree of 14 November 2011 is archived, so that the record stated E21's 'describe the problem' beside the decree's proof requirement. Actor, action and the three cases now rest on art. 3, §§ 1-2 (with the employer identification and the art. 6 transitional rule); the E21 and E53 readings are single labelled guidance claims; the comparison condition moved to limitations; an EXCEPTION_TO edge to the same-day communication record lk-7d71c726-d326-44a5-8fad-9d76ac824cdc is added; the earlier limitations that the law was not re-read and that later versions were not verified are removed."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-7d71c726-d326-44a5-8fad-9d76ac824cdc","evidenceIds":["e14","e20"],"note":"Art. 3, § 1, of the royal decree of 14 November 2011, adopted under art. 51, § 1, third paragraph, of the Act, lets the registered letter replace the electronic same-day communication to the RVA in three cases."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-08-01","evidenceIds":["e21"],"note":"The rule applies to the communications listed in art. 2 of the royal decree of 14 November 2011 on RVA communications, a list last amended by art. 5 of the royal decree of 12 July 2016, in force on 1 August 2016. That amendment also brought communications under art. 77/4 of the Employment Contracts Act into the list. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e601ee75-24df-42a2-840a-de58cd3b8162

- inputSha256: `56ccc003fb457539aaaaa6a82b43945af8c6378fdd41dff846d999f567a0c39f`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-cf681c608af3d252897385fe (context), rva-infoblad-e21-construction-economic/p-7b42100cef2453c86a912c3d (cited), rva-infoblad-e21-construction-economic/p-a0da92a8ff4344910937764e (cited), rva-infoblad-e21-construction-economic/p-93d2134065a2c16682691d70 (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), pc124-notice-repeal-royal-decree-2012-09-20/p-cb0a4d615f797411e7b73f28 (context), pc124-notice-repeal-royal-decree-2012-09-20/p-e394a853d1b4101fa69f29bc (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-38f684ecab8236f9d7563090 (cited), pc124-notice-repeal-royal-decree-2012-09-20/p-dc7a9dc33bbf7e97198f1e58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e601ee75-24df-42a2-840a-de58cd3b8162","kind":"obligation","title":"Royal decree of 14 November 2011, art. 1ter, second paragraph: the monthly first-day communication of economic temporary unemployment states the employer's name, address and enterprise number, the worker's name, first name and social security number, the first day of suspension in the month and the full address where the worker would normally have worked; RVA E21 guidance on which construction worksite address to give","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-7b42100cef2453c86a912c3d","quote":"uw naam, adres (of die van de onderneming) en ondernemingsnummer;"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-7b42100cef2453c86a912c3d","quote":"de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde arbeider (er kunnen meerdere arbeiders in één mededeling worden vermeld);"},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-7b42100cef2453c86a912c3d","quote":"de eerste dag waarop de arbeidsovereenkomst van de betreffende arbeider(s) in de beschouwde maand geschorst wordt wegens werkgebrek;"},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-7b42100cef2453c86a912c3d","quote":"het volledige werfadres waar de arbeider normaal zou zijn tewerkgesteld op die dag"},{"id":"e5","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-7b42100cef2453c86a912c3d","quote":"Als de arbeider op een werf A werkt, en aan het einde van die werf geen perspectief heeft op een nieuwe werf waaraan hij kan worden toegewezen, dan moet het adres van de laatste werf worden meegedeeld."},{"id":"e6","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-7b42100cef2453c86a912c3d","quote":"dan moet het adres van de werf B worden meegedeeld, omdat de arbeider die dag normaal op die werf had moeten beginnen werken."},{"id":"e7","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-7b42100cef2453c86a912c3d","quote":"Indien nog geen straat- of huisnummer is toegekend (bijvoorbeeld bij een nieuwe verkaveling), geef dan in de rubriek opmerkingen een gedetailleerde omschrijving zodat de werf gelokaliseerd kan worden."},{"id":"e8","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a0da92a8ff4344910937764e","quote":"Indien er verschillende vaste tewerkstellingsplaatsen zijn, dan wordt de plaats van tewerkstelling vermeld waar de betrokken arbeider in de beschouwde maand voor het eerst tijdelijk werkloos wordt gesteld."},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51,"},{"id":"e10","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;"},{"id":"e11","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;"},{"id":"e12","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;"},{"id":"e13","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben."},{"id":"e14","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e16","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-e394a853d1b4101fa69f29bc","quote":"wordt opgeheven."},{"id":"e17","sourceId":"pc124-notice-repeal-royal-decree-2012-09-20","passageId":"p-38f684ecab8236f9d7563090","quote":"Op 1 oktober 2012 treden in werking :"}],"actor":{"text":"Employer making the communication of art. 51, § 3quater, first paragraph, of the Act of 3 July 1978 (first day of actual suspension for lack of work for economic reasons in each calendar month), including a PC 124 construction employer of manual workers.","evidenceIds":["e9","e15"]},"action":{"text":"States in the communication: 1° the name, address and enterprise number of the employer or the undertaking; 2° the name, first name and social security identification number of the worker put on unemployment; 3° the first day on which the contract is suspended for lack of work for economic reasons in the month concerned; 4° the full address of the place where that worker would normally have worked that day.","evidenceIds":["e10","e11","e12","e13"]},"conditions":[{"text":"RVA guidance E21 (not law) restates the four items for construction, speaking of the full worksite address, and notes that several workers may be named in one communication.","evidenceIds":["e1","e2","e3","e4"]},{"text":"RVA guidance E21 (not law), applying item 4°: if work on site A ends with no prospect of a new site, the last site's address is given; if work planned on site B cannot start (for example materials not delivered or another contractor not finished), site B's address is given.","evidenceIds":["e5","e6"]},{"text":"RVA guidance E21 (not law): if no street or house number exists yet (for example a new allotment), a detailed description is given in the remarks.","evidenceIds":["e7"]},{"text":"RVA guidance E21 (not law): with several fixed workplaces, the workplace where the worker is first put on temporary unemployment in the month is stated.","evidenceIds":["e8"]}],"timing":[{"text":"Art. 1ter was inserted by the royal decree of 20 September 2012, in force 1 October 2012.","evidenceIds":["e14"]},{"text":"The royal decree of 13 March 2011, which formerly imposed a separate notice duty with its own content rules on PC 124 employers, was repealed by art. 6 of the royal decree of 20 September 2012, in force 1 October 2012 (art. 7); it no longer governs this communication.","evidenceIds":["e16","e17"]}],"limitations":["INSTRUCTION source: RVA/ONEM employer information leaflet E21 on temporary unemployment for economic reasons in construction (archived page, update of 18 March 2025). It is administrative guidance describing RVA practice, not legislation; it does not override the underlying law (Art. 51 of the Employment Contracts Act of 3 July 1978, the royal decree of 25 November 1991 and the PC 124 royal decree of 30 July 2010); the binding royal decree of 14 November 2011, art. 1ter, leads this record (see the LR5 line below).","For Flie: worksite addresses and planned assignments in Flie could inform the employer's preparation of this communication; the national register/social security number is a restricted identifier and was not assumed to be held by Flie.","The current version of the leaflet, later RVA updates, effective dates and the current consolidated legal provisions were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Binding text: royal decree of 14 November 2011 (rva-communications-royal-decree-2011, Justel consolidation whose last recorded amendment dates from 2016), art. 1ter (p-8b3d3ff67afd7f8765687dd0), and Act of 3 July 1978, art. 51, § 3quater (p-d3080e58279770367262458f, archived Justel consolidated text). Passages have no version ID; amendments after the archived copies were not verified. The extraction renders the section and degree signs as U+FFFD, so quotes stop before them. The timing of the communication and its cancellation window (art. 1ter, first and third paragraphs) are recorded in lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35; the channel in lk-77a585db-2929-49bd-b54a-4e1c55d2857a.","The royal decree of 13 March 2011 (amended by art. 4 of the royal decree of 14 November 2011) is cited from pc124-notice-repeal-royal-decree-2012-09-20, arts. 6 and 7. The PC 124 royal decree of 30 July 2010 sets the notice to workers, not this communication.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4) the action is rebuilt on the binding text, art. 1ter, second paragraph, of the royal decree of 14 November 2011 (archived, read now), instead of leaflet E21; E21's statements are kept as guidance conditions. The reviews' citation of the royal decree of 13 March 2011, art. 3, as current is not followed because that decree was repealed from 1 October 2012 (evidence e16, e17). The first limitation no longer says the underlying law was not re-read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e14","e17"],"note":"Art. 1ter of the royal decree of 14 November 2011 was inserted by the royal decree of 20 September 2012 with effect from 1 October 2012. The article was changed on 23 March 2014; which words of the second paragraph that change touched was judged from the markers only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ecca8dbe-f091-47f9-ab08-c772da9457b6

- inputSha256: `0c85e85a81af52a09d621095f63f22f2c97ec724ce071ac4f0e377b0cd32f394`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-42619382434cd9ab831386a3 (context), rva-infoblad-e21-construction-economic/p-e2beb41e3c7d6a06c1d4bfdd (cited), rva-infoblad-e21-construction-economic/p-eac369d1e5ff117670b0e374 (context), rva-infoblad-e21-construction-economic/p-f3e367fa1e8324ea1b56dd6c (cited), rva-infoblad-e21-construction-economic/p-81bf010a85e467d78a3b6018 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ecca8dbe-f091-47f9-ab08-c772da9457b6","kind":"financial","title":"Employment Contracts Act art. 51, § 7, first paragraph: a PC 124 employer that does not comply with the notice formalities for economic unemployment of manual workers, including the same-day electronic communication of the notice to the RVA (art. 51, § 1, third paragraph), pays the normal wage for seven days from the first day of actual suspension; RVA E21 regularisation practice","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-e2beb41e3c7d6a06c1d4bfdd","quote":"Zowel de voorafgaandelijke mededeling als de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag moeten tijdig aan de RVA worden verstuurd. De wet voorziet in loonsancties indien een van die mededelingen of beide niet of laattijdig verstuurd worden."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f3e367fa1e8324ea1b56dd6c","quote":"U moet dan het normaal loon betalen gedurende 7 dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, behalve indien de mededeling wordt geregulariseerd."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f3e367fa1e8324ea1b56dd6c","quote":"De effectieve datum van inwerkingtreding van de schorsing kan worden uitgesteld zodanig dat de mededelingstermijn gerespecteerd wordt. De RVA past zelf de ingangsdatum van de regeling aan en stelt u daarvan schriftelijk in kennis. In dergelijk geval blijft de einddatum van de oorspronkelijke mededeling behouden."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f3e367fa1e8324ea1b56dd6c","quote":"U kunt de laattijdige mededeling elektronisch annuleren en onmiddellijk een nieuwe tijdige mededeling versturen. In dat geval kunnen uitkeringen worden toegekend vanaf ingang van de nieuwe mededeling. Ook de einddatum van de oorspronkelijke mededeling kan dan worden verschoven."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"}],"actor":{"text":"Employer of manual workers in a PC 124 construction undertaking that suspends contracts, or introduces partial work, for lack of work for economic reasons under the regime set under art. 51, § 1, by the royal decree of 30 July 2010, and that does not comply with the notice formalities, for example by communicating the notice to the RVA late.","evidenceIds":["e8","e7","e5"]},"action":{"text":"Pays the worker his normal wage for a period of seven days from the first day of actual suspension of the performance of the contract.","evidenceIds":["e5"]},"conditions":[{"text":"Legal basis: art. 51, § 7, first paragraph, applies to an employer that does not comply with the notice formalities of §§ 1, 2 and 5. For PC 124 the regime is the one set under § 1 by the royal decree of 30 July 2010 (posting or individual written notice at least four working days ahead for a full suspension, seven days ahead for partial work), and § 1, third paragraph, requires the employer to communicate the posting or individual notice electronically to the RVA on the same day; § 2, fifth paragraph, has the same wording for the default regime that applies where no § 1 regime exists. That a late same-day communication is a failure to comply with the § 7 'formaliteiten van kennisgeving' is a reading.","evidenceIds":["e5","e7","e8","e9","e10","e6"]},{"text":"RVA guidance E21 (not law) states the same sanction for a late prior communication: the normal wage for seven days from the first day of actual suspension, unless the communication is regularised.","evidenceIds":["e1","e2"]},{"text":"RVA practice (E21, not law): the RVA may postpone the effective start of the suspension so that the notice period is respected, adjusting the start date itself, informing the employer in writing and keeping the original end date. The Act contains no regularisation exception; the practice's effect is that the formalities are met for the postponed start date.","evidenceIds":["e3"]},{"text":"RVA practice (E21, not law): the employer may cancel the late communication electronically and immediately send a new timely one; benefits may then be granted from the start of the new communication and the original end date may also move. The Act contains no regularisation exception.","evidenceIds":["e4"]}],"quantities":[{"text":"Seven days of normal wage from the first day of actual suspension.","evidenceIds":["e5"]}],"limitations":["INSTRUCTION source: RVA/ONEM employer information leaflet E21 on temporary unemployment for economic reasons in construction (archived page, update of 18 March 2025). It is administrative guidance describing RVA practice, not legislation; it does not override the underlying law, which leads this record: art. 51 of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, archived Justel consolidated text, updated to 15 June 2026) and the PC 124 royal decree of 30 July 2010 (pc124-economic-unemployment-royal-decree-2010, consolidated, in force 3 September 2010).","The current version of the leaflet, later RVA updates and amendments after the archived copies were not verified. The extraction renders the section sign as U+FFFD, so quotes start or stop next to it.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09: the legal basis of the 7-day wage sanction, reported as not identified, is art. 51, § 7, first paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, archived); added as evidence and a condition. The Act is read in the archived Justel consolidated text (employment-contracts-act-1978, updated to 15 June 2026); section signs are damaged in the extraction, so quotes start after them. That the same-day electronic communication to the RVA counts among the 'formaliteiten van kennisgeving' of § 7 is the agent's reading. The regularisation routes (postponed start, cancellation and new communication) are not in the Act; they remain RVA practice (the 2011 decree's art. 1ter gives the cancellation window, see lk-94307ac6). The earlier limitation saying the provision was not identified is superseded.","Normal wage: the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03) defines the normal wage only for art. 51, § 7, third and fourth paragraphs (the monthly first-day communication of § 3quater, lk-a01e8745-ac82-4101-b703-db2c69ea38d9 and lk-9e084cd6-adbe-47bd-971f-faa71e0311ae); no definition for the first paragraph was found, so its amount is unknown beyond 'normaal loon'. The cancellation window of the royal decree of 14 November 2011, art. 1ter, third paragraph, concerns the monthly first-day communication, not the prior communication of the notice; the cancel-and-resend route for a late prior communication is RVA practice.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4) the record is rebuilt on the binding text: art. 51, § 7, first paragraph, leads the action, the PC 124 prior communication is cited from § 1, third paragraph (not § 2, which applies only where no § 1 regime exists), the PC 124 notice periods of the royal decree of 30 July 2010 are added, and the regularisation routes are recast from exceptions to the statute into RVA practice conditions. The former limitations saying the provision was not identified and the law not re-read are removed as stale; the 2026-12-09 follow-up is kept as history, but its pointer to the art. 1ter cancellation window is corrected in the limitation above."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e11"],"note":"Latest start of the parts: the electronic same-day communication in art. 51, § 1, third paragraph, of the Act of 3 July 1978 applies from 1 October 2011 (Act of 4 July 2011, art. 7). The penalty rule of § 7, first paragraph, is older and an earlier version of the combined rule may have applied before. The start of the RVA leaflet E21 regularisation practice, which the record also describes, is not stated in the archive and is not covered by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2

- inputSha256: `86990a57fe3a522b077676fd18b4212fc0e7be8eff87c65d123fd99e04b15fc9`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-773d1caacfb580480dead188 (context), rva-infoblad-e21-construction-economic/p-e6b2de4d256618583b2681ed (cited), rva-infoblad-e21-construction-economic/p-0d31e2fe16e96c8bf4b2744b (context), rva-infoblad-e21-construction-economic/p-cc9f4cdbf33852efefc37292 (cited), rva-infoblad-e21-construction-economic/p-b32c028bee5ade25dd75966d (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2","kind":"deadline","title":"PC 124 economic temporary unemployment, partial work (royal decree of 30 July 2010 art. 2, fourth paragraph): the notice to the manual workers must be given at least seven days in advance, the day of posting not included; RVA E21 reads them as calendar days (guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-e6b2de4d256618583b2681ed","quote":"Kennisgeving van de voorziene werkloosheid aan de arbeiders;"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-cc9f4cdbf33852efefc37292","quote":"In geval van gedeeltelijke arbeid, vindt de kennisgeving minstens 7 kalenderdagen vóór de 1ste voorziene werkloosheidsdag plaats, de dag van de kennisgeving en de eerst voorziene werkloosheidsdag niet inbegrepen."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-cc9f4cdbf33852efefc37292","quote":"Wanneer de aanplakking op maandag gebeurt, kan de werkloosheid ten vroegste ingaan vanaf dinsdag van de volgende week."},{"id":"e4","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."},{"id":"e5","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift"},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."}],"actor":{"text":"Employer of manual workers in an undertaking under PC 124 that introduces a partial-work regime for lack of work for economic reasons.","evidenceIds":["e4","e6"]},"action":{"text":"Must give notice of the partial-work regime to the workers, by posting a notice where all manual workers of the undertaking or of a site are made unemployed collectively, or by handing a written notice to each worker concerned, at least seven days in advance, the day of posting not included.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Scope and time: the decree applies to employers and manual workers of undertakings under PC 124 (art. 1) and is in force from 3 September 2010 (art. 6).","evidenceIds":["e6","e7"]},{"text":"A new notice under the same rules is needed whenever the employer increases the originally planned number of unemployment days or moves from partial work to full suspension (art. 51, § 5, of the Act).","evidenceIds":["e8"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): lists the notice to the workers among the formalities before the unemployment starts; reads the period as at least 7 calendar days, not counting the day of notification nor the first planned unemployment day, and gives the example that posting on Monday allows a start on Tuesday of the following week at the earliest.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"At least seven days before the partial-work regime starts, the day of posting not included.","evidenceIds":["e4"]}],"quantities":[{"text":"Law: an employer that does not comply with the notice formalities of art. 51, §§ 1, 2 and 5, must pay the worker the normal wage for seven days from the first day of actual suspension (art. 51, § 7, first paragraph).","evidenceIds":["e9"]}],"limitations":["Binding text leads: art. 2 (with arts. 1 and 6) of the royal decree of 30 July 2010 for PC 124 (pc124-economic-unemployment-royal-decree-2010, Justel), adopted under art. 51, § 1, of the Act of 3 July 1978, and art. 51, §§ 5 and 7, of that Act (employment-contracts-act-1978, Justel consolidated text; section signs are damaged in the extraction, so quotations stop before them). RVA/ONEM leaflet E21 (update of 18 March 2025) is administrative guidance; it is cited only in claims labelled as guidance and never leads.","The decree says 'zeven dagen' without 'kalenderdagen' and excludes only the day of posting; the leaflet's reading as calendar days that also excludes the first unemployment day is guidance. Its example (posting on Monday, start on Tuesday of the next week) agrees with the decree's wording.","The notice for full suspension has its own period (art. 2, third paragraph): lk-6c2e91b0-90c7-43a8-8c11-e9687cdbb643. Related decree records: lk-742b6ea0-c85c-451b-a551-3b5b56f56587 (notice periods) and lk-a6280b58-3113-428d-9920-2a4757b43f3b (posting or written notice).","For Flie: the notice is the employer's action; Flie may help prepare it but must not record it as given unless the user confirms it.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-cc65784d-7b19-48dd-9930-6096e4fa28c7 (partial-work part) after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led although art. 2 of the royal decree of 30 July 2010 is archived; rebuilt on the decree, with E21 labelled as guidance."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cc65784d-7b19-48dd-9930-6096e4fa28c7","evidenceIds":["e4"],"note":"Partial-work notice period of the compound original, now led by art. 2, fourth paragraph, of the royal decree of 30 July 2010."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e7"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. The parts of art. 51 of the Employment Contracts Act of 3 July 1978 quoted here have no later marker. Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ed72e3c0-17ba-4287-8ffe-4640003633c3

- inputSha256: `5091e0d6f3a4d86d030142973fa16456133fa157dc122c6a7aeb214038551616`
- dependencyDigests: `{}`
- passages: rva-infoblad-e29-construction-bad-weather/p-5cf60ef4f2ddbcda23b67295 (context), rva-infoblad-e29-construction-bad-weather/p-8a3d3f651e9cf1d40bd62d8a (cited), rva-infoblad-e29-construction-bad-weather/p-498ce041f338fe5296ad8de3 (context), rva-infoblad-t79-construction/p-05c6a2eb389e35a2ba2bd8c2 (context), rva-infoblad-t79-construction/p-7d35827c6b2e802af8e9836b (cited), rva-infoblad-t79-construction/p-d6ed0c296d6a5a500b35e7ee (context), unemployment-ministerial-decree-1991/p-a48fb51e73bd2e797c703259 (context), unemployment-ministerial-decree-1991/p-4433ffbb6664d45953b28a42 (cited), unemployment-ministerial-decree-1991/p-5ef66dabc9e8818e18945b72 (context), unemployment-ministerial-decree-1991/p-a184e0c63e53578afa298e08 (context), unemployment-ministerial-decree-1991/p-deff2d08edc2fe25eacb98e1 (cited), unemployment-ministerial-decree-1991/p-d2cc518a98e6765f13913147 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed72e3c0-17ba-4287-8ffe-4640003633c3","kind":"deadline","title":"Temporary unemployment: the payment institution must file the worker's benefit-application dossier so that it reaches the unemployment office within two months from the first day of the month after the month for which benefits are claimed (ministerial decree of 26 November 1991, art. 92, sections 1, 2 and 5); RVA guidance E29 and T79: by the end of the second following month","actor":{"text":"The payment institution (uitbetalingsinstelling) that files the benefit-application dossier with the competent unemployment office (art. 92, section 1); the worker applies through that institution (art. 87).","evidenceIds":["e8","e16"]},"action":{"text":"For a benefit application for temporary unemployment, must ensure the dossier reaches the unemployment office within two months starting on the first day of the month following the month for which benefits are claimed (art. 92, section 2, first paragraph, 2°).","evidenceIds":["e8","e9","e10"]},"conditions":[{"text":"The worker submits the benefit application to the payment institution (art. 87, first paragraph); the forms are not required where the statements they must contain are transmitted electronically under art. 138bis of the royal decree (art. 87, second paragraph).","evidenceIds":["e16","e17"]},{"text":"RVA guidance (E29, T79; not law): the worker keeps a copy of the employer's electronic declaration ASR for information and contacts the payment institution (HVW, SYNOVA, ACV or ABVV) to complete form C3.2-WERKNEMER; the payment institution retrieves the ASR scenario 2.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Strike or lock-out: where the unemployment results directly or indirectly from a strike or lock-out, the dossier need only arrive within six months from the same starting day (art. 92, section 2, third paragraph). RVA guidance T79 words this as the end of the sixth month after the month of temporary unemployment.","evidenceIds":["e12","e5"]},{"text":"Applications under art. 133, section 1, 4°, b) or d), of the royal decree of 25 November 1991: the dossier need only arrive within three years from the same starting day (art. 92, section 2, second paragraph). RVA guidance T79 describes these as applications by the payment institution (an optional code review or a change of employment fraction) due by the end of the 36th month; that this matches points b) and d) is this record's reading.","evidenceIds":["e11","e6"]},{"text":"Extension: where the payment institution finds that it cannot file a complete dossier within the term, it may, within that term, notify the unemployment office of the worker's identity and the date from which benefits are claimed; the filing term is then extended by one month (art. 92, section 5; the archive renders 'one' as unreadable characters).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Two months from the first day of the month following the month for which benefits are claimed (art. 92, section 2, first paragraph, 2°). RVA guidance E29 and T79 express this as the end of the second month after the month of temporary unemployment (example: first unemployment on 16.06, application must arrive by 31.08).","evidenceIds":["e9","e10","e2","e4","e7"]},{"text":"Art. 92, section 2, as archived: one further paragraph was repealed by art. 206 of the Act of 18 July 2025 from 1 March 2026; its former content and any transitional rule were not read and stay unknown.","evidenceIds":["e15"]}],"quantities":[{"text":"Two months (default); six months (strike or lock-out); three years (art. 133, section 1, 4°, b) or d)); extension by one month (section 5).","evidenceIds":["e9","e11","e12","e14"]}],"limitations":["Ministerial decree of 26 November 1991 (unemployment-ministerial-decree-1991) read in the archived Justel consolidation; arts. 87 and 92 checked. A further paragraph of art. 92, section 2, was repealed by art. 206 of the Act of 18 July 2025 with effect from 1 March 2026; the consolidation shows it only as '[4 ...]4' and its former content was not read. The authentic Belgian Official Gazette publication was not checked.","RVA information sheets E29 (archive title: update of 16 June 2026) and T79 are administrative guidance (INSTRUCTION) stating the RVA's practice and examples, not legislation; the ministerial decree cited leads and prevails.","Related propositions: lk-5c3def68-cf3f-479f-bf39-992551d347bd states the same art. 92 periods (legacy decision REJECTED as of no use, kept unchanged); lk-6bc0cfd3-b35e-4f77-9326-6882973de31a states the occasions of art. 133, section 1, 4°, that require a dossier; lk-830a6449-8678-4c52-84fc-25b64953de63 states the consequence of a late or incomplete dossier.","For Flie: a payment-institution and worker formality; Flie has no role beyond possibly informing workers and must not present its records as a benefit application.","LR5 improvement 2026-12-16: following two blind Opus initial reviews (run-lr5-opus-w15-7e7b-a and -b, package lp-7e7b4176090b164ab966c075), the deadline now rests on art. 92, sections 1, 2 and 5, of the ministerial decree (archived and read), with the payment institution as the actor of the filing deadline, the one-month extension added and the E29/T79 wording kept as guidance examples; the earlier limitation saying the statutory rules were not read is withdrawn.","Research proposition, not validated; not legal advice and no executable rule; empty collections mean not recorded, not that none exist."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-8a3d3f651e9cf1d40bd62d8a","quote":"De werknemer bewaart, ter informatie, een kopie van de ASR die u hebt overhandigd en contact op met diens uitbetalingsinstelling (HVW, SYNOVA, ACV of ABVV) om het formulier C3.2-WERKNEMER (aanvraag uitkeringen tijdelijke werkloosheid) in te vullen."},{"id":"e2","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-8a3d3f651e9cf1d40bd62d8a","quote":"Het RVA-kantoor moet de uitkeringsaanvraag ten laatste ontvangen op het einde van de 2de maand na de maand waarin de werknemer tijdelijk werkloos wordt gesteld."},{"id":"e3","sourceId":"rva-infoblad-t79-construction","passageId":"p-7d35827c6b2e802af8e9836b","quote":"De uitbetalingsinstelling zal de ASR scenario 2 ophalen."},{"id":"e4","sourceId":"rva-infoblad-t79-construction","passageId":"p-7d35827c6b2e802af8e9836b","quote":"De uitkeringsaanvraag moet op het werkloosheidsbureau toekomen uiterlijk op het einde van de tweede maand die volgt op de maand waarin u tijdelijk werkloos wordt gesteld."},{"id":"e5","sourceId":"rva-infoblad-t79-construction","passageId":"p-7d35827c6b2e802af8e9836b","quote":"In geval van staking of lock-out moet de uitkeringsaanvraag op het werkloosheidsbureau toekomen ten laatste op het einde van de zesde maand die volgt op de maand tijdens welke u tijdelijk werkloos werd gesteld."},{"id":"e6","sourceId":"rva-infoblad-t79-construction","passageId":"p-7d35827c6b2e802af8e9836b","quote":"Indien de aanvraag wordt ingediend door uw uitbetalingsinstelling (bij een facultatieve codeherziening of bij een wijziging van uw tewerkstellingsbreuk), moet de aanvraag toekomen op het werkloosheidsbureau op het einde van de 36ste maand die volgt op de maand waarin u tijdelijk werkloos wordt gesteld."},{"id":"e7","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-8a3d3f651e9cf1d40bd62d8a","quote":"Een werknemer wordt voor het eerst tijdelijk werkloos gesteld op 16.06. Het RVA-kantoor moet de uitkeringsaanvraag ten laatste op 31.08 ontvangen."},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"De uitbetalingsinstelling dient het dossier in bij het bevoegde werkloosheidsbureau"},{"id":"e9","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"Indien het een uitkeringsaanvraag betreft, dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :"},{"id":"e10","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd."},{"id":"e11","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133"},{"id":"e12","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft door een werknemer wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out."},{"id":"e13","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"Wanneer de uitbetalingsinstelling vaststelt dat zij geen volledig dossier zal kunnen indienen binnen de termijn bedoeld in"},{"id":"e14","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met"},{"id":"e15","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"(4)<W 2025-07-18/06, art. 206, 134; Inwerkingtreding : 01-03-2026>"},{"id":"e16","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-deff2d08edc2fe25eacb98e1","quote":"De werkloze dient zijn uitkeringsaanvraag in bij zijn uitbetalingsinstelling door middel van"},{"id":"e17","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-deff2d08edc2fe25eacb98e1","quote":"De indiening van de in het vorige lid bedoelde formulieren is niet vereist indien de verklaringen die deze formulieren dienen te bevatten in toepassing van artikel 138bis door middel van een elektronische techniek worden overgemaakt."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e15"],"note":"Ministerial decree of 26 November 1991, art. 92: latest marker is the Act of 18 July 2025, art. 206, in force on 1 March 2026, which repealed a paragraph of § 2 whose text is not archived. The date is deliberately cautious: the filing periods themselves are older (2018 and 26 June 2024). RVA information sheets quoted in the record are guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f207f060-2b46-465a-9788-31e15d8cdb49

- inputSha256: `c2d09a966a817c65a3f94d5b020bbf8e070243771ea92aa04069432287fe4be6`
- dependencyDigests: `{}`
- passages: rva-temporary-unemployment-strike-lockout/p-158fb7fe3b415fe337d30236 (context), rva-temporary-unemployment-strike-lockout/p-104bd539ef6d24f38d7d4ef6 (cited), rva-temporary-unemployment-strike-lockout/p-589474678eb682f97c5f41f3 (context), rva-infosheet-e21-construction-economic-causes/p-4dbb4eea20586f59023f1f6a (context), rva-infosheet-e21-construction-economic-causes/p-15646291b41d4a0fc3a6de8c (cited), rva-infosheet-e21-construction-economic-causes/p-59f30736457c4763b6ec06b2 (context), rva-infosheet-e21-construction-economic-causes/p-bee40374eae31705453c6eef (context), rva-infosheet-e21-construction-economic-causes/p-3ea5fb3808ad512fe6d6ee5b (cited), rva-infosheet-e21-construction-economic-causes/p-69c96aa6378c10ec3c0517a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f207f060-2b46-465a-9788-31e15d8cdb49","kind":"obligation","title":"RVA guidance (not law; employer page on strike or lock-out and construction leaflet E21): where workers were put on temporary unemployment without a valid suspension, the employer pays the normal wage for the days not validly suspended, repays the gross amount of the benefits wrongly paid to the RVA and may withhold their net amount from the net wage, for benefits wrongly paid for periods from 1 July 2022; no binding text for the repayment was identified","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-temporary-unemployment-strike-lockout","passageId":"p-104bd539ef6d24f38d7d4ef6","quote":"In geval van een niet-geldige schorsing bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst."},{"id":"e2","sourceId":"rva-temporary-unemployment-strike-lockout","passageId":"p-104bd539ef6d24f38d7d4ef6","quote":"U moet in dat geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA."},{"id":"e3","sourceId":"rva-temporary-unemployment-strike-lockout","passageId":"p-104bd539ef6d24f38d7d4ef6","quote":"U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen."},{"id":"e4","sourceId":"rva-temporary-unemployment-strike-lockout","passageId":"p-104bd539ef6d24f38d7d4ef6","quote":"Die werkwijze is van toepassing op de ten onrechte betaalde uitkeringen voor de periode sinds 1 juli 2022."},{"id":"e5","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-15646291b41d4a0fc3a6de8c","quote":"In dergelijk geval bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst."},{"id":"e6","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-15646291b41d4a0fc3a6de8c","quote":"U moet in dergelijk geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA."},{"id":"e7","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-15646291b41d4a0fc3a6de8c","quote":"U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen."},{"id":"e8","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-15646291b41d4a0fc3a6de8c","quote":"Deze werkwijze is van toepassing op de ten onrechte betaalde uitkeringen die betrekking hebben op de periode vanaf 1 juli 2022."},{"id":"e9","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-3ea5fb3808ad512fe6d6ee5b","quote":"Laatste update : 18.03.2025"}],"actor":{"text":"Employer that put workers on temporary unemployment although the execution of their contracts was not validly suspended (RVA guidance: strike or lock-out page; leaflet E21 for economic reasons in construction).","evidenceIds":["e1","e5"]},"action":{"text":"According to the RVA guidance, must pay the workers the normal wage for the days on which their contracts were not validly suspended, must repay the RVA the gross amount of the temporary-unemployment benefits wrongly paid, and may withhold the net amount of those benefits from the net wage it owes the workers.","evidenceIds":["e1","e2","e3","e5","e6","e7"]},"conditions":[{"text":"Where the binding text sets the wage consequence of a missing or late communication, it leads: arts. 49, 50 and 51, section 7, of the Act of 3 July 1978, recorded in lk-0c2f9c18-30b8-4e37-929f-721b520527cf and the records it names. The repayment of gross benefits by the employer and the withholding of their net amount rest on these guidance pages only.","evidenceIds":["e1","e5"]}],"timing":[{"text":"RVA guidance: the method applies to benefits wrongly paid for periods from 1 July 2022 (strike page: 'sinds'; E21, last update 18 March 2025: 'vanaf').","evidenceIds":["e4","e8","e9"]}],"limitations":["Sources: RVA employer page on temporary unemployment through strike or lock-out (rva-temporary-unemployment-strike-lockout) and RVA employer leaflet E21 for economic reasons in the construction sector (rva-infosheet-e21-construction-economic-causes, last update 18 March 2025); both administrative guidance (INSTRUCTION), not legislation.","Binding basis not identified: no archived legal text read for this record states the employer's repayment of gross benefits to the RVA, the withholding of their net amount or the start date of 1 July 2022; they stay guidance and the legal rule, its conditions and any transitional rule remain unknown. The pages do not say which act or decree introduced the method.","For Flie: payroll and RVA settlement are outside Flie; at most a warning that days not validly suspended may become wage days.","LR5 improvement 2026-12-16: split from lk-c164663d-c2a2-4d51-8e31-41daa4c64d78 (two blind Opus initial reviews run-lr5-opus-w15-7e7b-a and -b, package lp-7e7b4176090b164ab966c075, asked for one rule per record with the binding text leading). This record holds only the guidance on repayment after a non-valid suspension, which no other record states; quotations checked against the archived pages.","Research proposition, not validated; not legal advice and no executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"INSTRUCTION","relationships":[{"type":"SPLIT_FROM","target":"lk-c164663d-c2a2-4d51-8e31-41daa4c64d78","evidenceIds":["e1","e2","e5","e6"],"note":"Atomic successor: the RVA guidance on wage and benefit repayment after a non-valid suspension (the original's evidence e12, e13 and e20)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e4","e8"],"note":"The unemployment office states that this method applies to benefits wrongly paid for periods from 1 July 2022. This is guidance; the binding text behind it is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d

- inputSha256: `f145929b64293a2aeb35331e9eff716efa88920e0693459f168549f63577c534`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (context), social-documents-royal-decree-5-1978/p-c99ccdd889dd94338146e3a0 (cited), social-documents-royal-decree-5-1978/p-d7a296d10f012ecd0391c386 (cited), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (context), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (context), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d","kind":"exception","title":"Royal decree No. 5 of 23 October 1978, articles 6quinquies and 6sexies: foreign pay documents instead of the individual account","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen en het bijhouden van de individuele rekening"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"een vertaling, hetzij in"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1"},{"id":"e5","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"kunnen op papieren drager of in elektronische vorm worden bezorgd."},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in Belgi"},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"n jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies"},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel"},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"bedoelde individuele rekening op te stellen en bij te houden."},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016"},{"id":"e12","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer"},{"id":"e13","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer"},{"id":"e14","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"van wie de onderneming in een ander land dan Belgi"},{"id":"e16","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"tijdelijk arbeidsprestaties verrichten in Belgi"},{"id":"e17","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"W 2022-06-19/01, art. 21, 023; Inwerkingtreding : 11-07-2022"},{"id":"e18","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022"}],"actor":{"text":"Employers within article 6ter of the decree: employers whose undertaking carries out substantial activities in a country other than Belgium and who employ on Belgian territory workers who temporarily work in Belgium (posting employers).","evidenceIds":["e1","e15","e16"]},"action":{"text":"Are exempt for a period set by the King from drawing up and keeping the individual account, in so far as, during the period of employment referred to in article 6ter, they provide to the officials designated by the King, at their request, a copy of the pay documents required by the law of their country of establishment that are comparable to the individual account and/or a translation of those documents into one of the national languages or English; the documents may be provided on paper or electronically.","evidenceIds":["e1","e14","e2","e3","e4","e5"]},"conditions":[{"text":"The King may, on conditions he sets and taking account of the limited duration or particular nature of the activities in Belgium, exempt these employers from providing the documents.","evidenceIds":["e6"]}],"exceptions":[{"text":"If the documents are not provided as required, the employer must draw up and keep the individual account.","evidenceIds":["e9","e10"]},{"text":"Articles 6quinquies and 6sexies do not apply to employers who, in road-transport activities as defined in the Act of 5 March 2002, employ one or more drivers (added by the Act of 19 June 2022, in force 11 July 2022 according to the Justel footnote).","evidenceIds":["e13","e12","e17"]}],"timing":[{"text":"After the employment period referred to in article 6ter, the employer must provide the article 6quinquies documents for a period of one year (\"één jaar\"; the extraction drops the accented letters, the archived file has them), in the wording amended by the Act of 11 December 2016 in force 30 December 2016.","evidenceIds":["e7","e8","e11"]}],"limitations":["Research package rq-b0c18e728742a4cc86f09533901e19bb (p-c99ccdd889dd94338146e3a0, p-d7a296d10f012ecd0391c386). Context passages outside the package: p-8e68d695bc29f708a419597f (article 6ter definitions).","The royal decree of 1 April 2007, art. 1, sets the period of article 6quinquies at twelve months (lk-68807b89-6824-4d1a-b598-95191d8e276a).","9 December 2026 follow-up: the one-year reading is confirmed. The extraction shows \"...n jaar\" because it drops accented letters; the archived Justel HTML is ISO-8859-1 and holds the bytes E9 E9 6E (\"één\") before \"jaar\" in article 6sexies, checked against the saved bytes. Proposition lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, which read the older two-year text, was brought up to date on 9 December 2026.","Flie relevance: limited to companies that receive foreign posted workers.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e17","e18"],"note":"Latest marker on arts. 6quinquies and 6sexies of royal decree No. 5 of 23 October 1978: the exclusion of road-transport employers, added by the Act of 19 June 2022. The rest of the rule is older (inserted from 1 April 2007 by the Programme Act (I) of 27 December 2006) and its one-year period from 30 December 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7900d094-3693-4679-955c-7bebb1d6eaf1

- inputSha256: `1b7131a3faece94d1be23552679ea0780201c078867c338002ff4ff1ea8c3580`
- dependencyDigests: `{"lk-68807b89-6824-4d1a-b598-95191d8e276a": "cc57438ee5cae29ee2e92d11bda4dc048ea1674184abdf420af67e5deda64f6b"}`
- passages: social-documents-royal-decree-5-1978/p-dd17952e04340ed04357a556 (context), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (cited), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (cited), social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (cited), social-documents-royal-decree-5-1978/p-c99ccdd889dd94338146e3a0 (context), social-documents-royal-decree-5-1978/p-d7a296d10f012ecd0391c386 (context), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (cited), social-documents-royal-decree-5-1978/p-4eba4fa6ee3364e37106d347 (context), posting-act-royal-decree-2007-04-01/p-c7e51e78cd15db92dabe4ac7 (context), posting-act-royal-decree-2007-04-01/p-c0aab8adae346513a98dcd85 (cited), posting-act-royal-decree-2007-04-01/p-eec3902923ef946b7f38556f (context), posting-act-royal-decree-2007-04-01/p-4ecc345f54d2e01a2c5b2ae6 (context), posting-act-royal-decree-2007-04-01/p-b83011f7a531b781f1a895e8 (cited), posting-act-royal-decree-2007-04-01/p-fcd9c5f373c3c2d67d13a501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7900d094-3693-4679-955c-7bebb1d6eaf1","kind":"exception","title":"Royal decree No. 5 of 23 October 1978 arts. 6quater and 6septies: an employer established abroad that made the Limosa declaration (or is exempt from it) is exempt, for the period set by the King (twelve months), from the chapter II social documents except the individual account, and must keep them after that period; not for road-transport employers of drivers since 11 July 2022","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"Bijzondere reglementering voor werkgevers die in Belgi"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"Voor de toepassing van dit hoofdstuk wordt verstaan onder"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"daadwerkelijk substanti"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in Belgi"},{"id":"e5","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"van wie de onderneming in een ander land dan Belgi"},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht"},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening"},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"met uitzondering van de individuele rekening bedoeld bij artikel 4"},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer"},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer"},{"id":"e12","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden."},{"id":"e13","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007>"},{"id":"e14","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007>"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e16","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e17","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden."},{"id":"e18","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>"},{"id":"e19","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-b83011f7a531b781f1a895e8","quote":"Inwerkingtreding : 1 april 2007"}],"actor":{"text":"An employer within chapter IIbis of the decree (art. 6ter, 1°: undertaking actually carrying out substantial activities in a country other than Belgium, employing in Belgium workers who temporarily work there and usually work abroad or were recruited abroad) that made the prior (Limosa) declaration under art. 139 of the Programme Act (I) of 27 December 2006, or is exempt from it under art. 138, second paragraph, of that Act.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Is exempt, for a period set by the King, from drawing up and keeping the social documents required by or under chapter II of the decree, except the individual account of art. 4, § 1, 2.","evidenceIds":["e8","e9"]},"exceptions":[{"text":"Arts. 6quater and 6septies do not apply to employers that employ one or more drivers in road-transport activities as defined in art. 2, 5° of the Act of 5 March 2002; art. 6octies exempts those employers (lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae).","evidenceIds":["e10","e11"]}],"timing":[{"text":"After the period set by the King under articles 6quater and 6quinquies, the employer must draw up and keep the chapter II social documents.","evidenceIds":["e12"]},{"text":"Art. 6quater in this wording comes from art. 144 and art. 6septies from art. 147 of the Programme Act (I) of 27 December 2006, both in force 1 April 2007; the road-transport paragraphs were added to both articles by the Act of 19 June 2022, in force 11 July 2022 (Justel footnotes).","evidenceIds":["e13","e14","e15","e16"]}],"quantities":[{"text":"The period set by the King is twelve months (royal decree of 1 April 2007, art. 1, wording in force from 1 February 2018; the decree itself in force from 1 April 2007). The earlier wording was not read.","evidenceIds":["e17","e18","e19"]}],"limitations":["Split in LR5 from lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b; passages p-b04323817756abfdd55d3f4b (art. 6quater), p-ba0f2772ec9c9232b3a3ee76 (art. 6septies), p-8e68d695bc29f708a419597f (art. 6ter), p-2721b2268f7c34ea0c131f7d (chapter IIbis heading) and p-c0aab8adae346513a98dcd85 (royal decree of 1 April 2007, art. 1).","Overlaps lk-c4b16ab1-699a-455c-933d-455f0c233db2, which states the same rule mainly from the 2006 Gazette text of the Programme Act; the two should be merged when that record is next improved. Art. 6quinquies, to which art. 6septies also refers, was not read here.","Flie relevance: a Flie user may employ or host foreign posted workers; Flie should not infer which social documents a foreign employer keeps.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","LR5 improvement 2026-12-16: split from the compound record lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states the temporary social-documents exemption of arts. 6quater and 6septies with its road-transport exclusion and the twelve-month period. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b","evidenceIds":["e8"],"note":"Atomic successor: arts. 6quater and 6septies of royal decree No. 5 (temporary Limosa exemption)."},{"type":"DEPENDS_ON","target":"lk-68807b89-6824-4d1a-b598-95191d8e276a","evidenceIds":["e17"],"note":"The period set by the King is fixed by art. 1 of the royal decree of 1 April 2007, recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e15","e16"],"note":"Latest marker on arts. 6quater and 6septies of royal decree No. 5 of 23 October 1978: the exclusion of road-transport employers, added by the Act of 19 June 2022. The rest of the rule is older (inserted from 1 April 2007 by the Programme Act (I) of 27 December 2006)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-08d5c510-3240-4c45-9283-a1fc1e33abac

- inputSha256: `162c4efb31c07633d17821c6273a3fdb1b7e45c1e6d2f7965fdc002580e1508f`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-2f10b2e8e8d5e642e1c4f0c1 (context), social-penal-code-2010/p-080bfe5d5561dd63a7104d8e (cited), social-penal-code-2010/p-e28083e4864339b59fe43dac (context), social-penal-code-2010/p-b26ee2f13237428cbb3bc235 (context), social-penal-code-2010/p-7259d61187c678bb189301f8 (cited), social-penal-code-2010/p-7dcf95969f68b56caaf0f8d0 (context), social-criminal-law-amendment-act-2026-03-16/p-a6c7165a56aea8639121a0f1 (context), social-criminal-law-amendment-act-2026-03-16/p-3dc249a2725f0d541799a702 (cited), social-criminal-law-amendment-act-2026-03-16/p-16f7053000cdd5533d811b5a (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), social-criminal-law-amendment-act-2026-03-16/p-621b43109fb78ab91e91603b (context), social-criminal-law-amendment-act-2026-03-16/p-8e1f8f4f0c2455479839cf89 (cited), social-criminal-law-amendment-act-2026-03-16/p-7cf06b95c45c28833e9e9114 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-9b97025ed96caa27b486549d (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-c09a79238398da6e5d2ca6f6 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-922a420d48d23b665acd5022 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-6a49e10e02db9d0186b9bbc5 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-cadc4fa3dfa0aa4d45863fcf (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), social-criminal-law-amendment-act-2026-03-16-gazette-fr/p-6dca19d3f9c02c42c6481a61 (context), social-criminal-law-amendment-act-2026-03-16-gazette-fr/p-b42050dde83407abf7153e9a (cited), social-criminal-law-amendment-act-2026-03-16-gazette-fr/p-5af8cbf5fe5f587f85776a44 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context), chamber-doc-56-1373-001-social-penal-code-bill/p-eb3b4d2f89fb2ab8cff84adb (context), chamber-doc-56-1373-001-social-penal-code-bill/p-ffae6cee12c09f5842d4f6ff (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-41892b541e344a8b71eb9d39 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-f77abb1497df4747c36be76a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-5981529c13b260b829cf4b96 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-b32e55337e0d5bc673244098 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-93a52ff3e41fc4de4ab74d4c (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9150a26dcc0ea1e74492e740 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-55cceee9ef6c832f5df1914d (context), chamber-doc-56-1373-001-social-penal-code-bill/p-4de691d1154f36a30910883b (context), chamber-doc-56-1373-001-social-penal-code-bill/p-a2462e3c84ca472e6c18716a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-87409514cfd67d4856253dd1 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-8eabb8f56e0a34714ade81a6 (context), chamber-doc-56-1373-002-social-penal-code-report/p-5b343692eb316e53cad31e55 (context), chamber-doc-56-1373-002-social-penal-code-report/p-a50be700ab1cb0f7ee5a9947 (cited), chamber-doc-56-1373-002-social-penal-code-report/p-f9e74c2d81c3275faa7d35f9 (cited), chamber-doc-56-1373-002-social-penal-code-report/p-2a7d89f8ab36a64229a39271 (context), chamber-doc-56-1373-003-social-penal-code-text-adopted/p-8c9f63e75bb62e812f2cec5b (context), chamber-doc-56-1373-003-social-penal-code-text-adopted/p-5b3e9fb3204eae90b121b252 (cited), chamber-doc-56-1373-004-social-penal-code-text-plenary/p-12fb34c15d2f400d87943b06 (cited), chamber-doc-56-1373-004-social-penal-code-text-plenary/p-712237b4291288ef03dd4b0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08d5c510-3240-4c45-9283-a1fc1e33abac","kind":"exception","title":"Social Penal Code art. 175/1 § 8: for any infringement of art. 175/1, confiscation ordered by the court may, in derogation from the Criminal Code, also cover movable goods and immovable goods by incorporation or destination that were the object or instrument of the infringement, even if they do not belong to the offender; Criminal Code reference updated from 1 September 2026","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-080bfe5d5561dd63a7104d8e","quote":"Art. 175/1.[1 De buitenlandse werknemers gemachtigd te werken op basis van een specifieke verblijfssituatie"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"§ 8. In afwijking van [2 artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring]2,"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van deze inbreuk"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"wanneer deze goederen niet behoren tot de eigendom van de overtreder.]1"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"(1)<Ingevoegd bij W 2018-05-09/10, art. 4, 034; Inwerkingtreding : 24-12-2018>"},{"id":"e7","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-3dc249a2725f0d541799a702","quote":"worden de woorden \"artikel 42, 1"},{"id":"e8","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-3dc249a2725f0d541799a702","quote":"Strafwetboek kan de verbeurdverklaring\"."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"(2)<W 2026-03-16/16, art. 40, 073; Inwerkingtreding : 11-04-2026>"},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-3dc249a2725f0d541799a702","quote":"Art. 40. In artikel 175/1, "},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e13","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-8e1f8f4f0c2455479839cf89","quote":"Inwerkingtreding : 1 september 2026"},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-c09a79238398da6e5d2ca6f6","quote":"Art. 40. In artikel 175/1, "},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-6a49e10e02db9d0186b9bbc5","quote":"Inhoudstafel van 1 april 2026"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":", 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-fr","passageId":"p-b42050dde83407abf7153e9a","quote":"Art. 64. Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e20","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."},{"id":"e21","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-ffae6cee12c09f5842d4f6ff","quote":"In artikel 175/1, § 8, van hetzelfde Wetboek, inge-"},{"id":"e22","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-ffae6cee12c09f5842d4f6ff","quote":"kel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek"},{"id":"e23","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-5981529c13b260b829cf4b96","quote":"34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,"},{"id":"e24","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-5981529c13b260b829cf4b96","quote":"werking op de dag waarop de wet van 29 februari 2024 tot"},{"id":"e25","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-9150a26dcc0ea1e74492e740","quote":"Dit artikel wijzigt artikel 175/1, § 8, van het Sociaal"},{"id":"e26","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-9150a26dcc0ea1e74492e740","quote":"Hier wordt verwezen naar de toelichting bij arti-"},{"id":"e27","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-93a52ff3e41fc4de4ab74d4c","quote":"Met het nieuwe Strafwetboek moeten bepaalde begrip-"},{"id":"e28","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-87409514cfd67d4856253dd1","quote":"aanpassing van het Sociaal Strafwetboek aan de be-"},{"id":"e29","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-87409514cfd67d4856253dd1","quote":"ginselen van het nieuwe Strafwetboek, gelijktijdig in"},{"id":"e30","sourceId":"chamber-doc-56-1373-002-social-penal-code-report","passageId":"p-a50be700ab1cb0f7ee5a9947","quote":"Over deze artikelen worden geen opmerkingen"},{"id":"e31","sourceId":"chamber-doc-56-1373-002-social-penal-code-report","passageId":"p-f9e74c2d81c3275faa7d35f9","quote":"Over deze artikelen worden geen opmerkingen"},{"id":"e32","sourceId":"chamber-doc-56-1373-003-social-penal-code-text-adopted","passageId":"p-5b3e9fb3204eae90b121b252","quote":"34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,"},{"id":"e33","sourceId":"chamber-doc-56-1373-004-social-penal-code-text-plenary","passageId":"p-12fb34c15d2f400d87943b06","quote":"is dezelfde als de tekst aangenomen door de commissie"}],"actor":{"text":"The criminal court ruling on an infringement of art. 175/1 (any of its paragraphs on the employment of foreign nationals in a specific residence situation).","evidenceIds":["e1","e4"]},"action":{"text":"May apply the confiscation it imposes also to movable goods and to immovable goods by incorporation or by destination that were the object of an infringement of art. 175/1, or served or were intended to commit it, even where those goods do not belong to the offender; this derogates from the Criminal Code's limits on confiscation.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"Article 175/1 was inserted by the Act of 9 May 2018, in force 24 December 2018.","evidenceIds":["e6"]},{"text":"From 1 September 2026 the derogation refers to article 53, § 2, first paragraph, 1° and 2°, of the Criminal Code and to 'confiscation' (verbeurdverklaring); before, it referred to article 42, 1°, of the Criminal Code and to 'special confiscation' (bijzondere verbeurdverklaring). The change is art. 40 of the Act of 16 March 2026. Art. 64 of that Act, as published in the Official Gazette of 1 April 2026 in Dutch and in French, lists art. 40 among the provisions that enter into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, which those Acts, as consolidated by Justel, set at 1 September 2026 (arts. 38 and 119, as replaced by the Act of 30 March 2026). That date is the value of the legal instrument and is the one recorded (conflict row 45 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, settled on 10 December 2026). The Justel footnote in the consolidated Code gives 11 April 2026; it is an editorial annotation, kept as documentation only.","evidenceIds":["e9","e10","e7","e8","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"Parliamentary documents of the Act of 16 March 2026 (Chamber dossier 56-1373; not law): the bill as tabled already had this amendment as its article 40, replacing the reference by \"article 53, § 2, first paragraph, 1° and 2°, of the Criminal Code\", and already listed article 40 in its commencement article 64. The explanatory memorandum says article 40 amends article 175/1, § 8 and refers to its comment on article 39, which says that notions must be adapted with the new Criminal Code; on article 64 it says the provisions adapting the Social Penal Code to the principles of the new Criminal Code should enter into force together with the Acts of 29 February 2024. The committee report records no remarks on articles 35 to 44 or 45 to 64, the text adopted by the committee has the same list in article 64, and the text adopted in plenary on 12 March 2026 is stated to be the same as the committee's. Nothing in these documents mentions 11 April 2026 for article 40.","evidenceIds":["e21","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33"]}],"limitations":["Split in LR5 from lk-0393a23b-7f1b-493c-850a-2df217395d3d; passages p-7259d61187c678bb189301f8 (§ 8 and footnotes), p-080bfe5d5561dd63a7104d8e (heading); Act of 16 March 2026 arts. 40 and 64 (Justel and Gazette in Dutch and French); Acts of 29 February 2024 arts. 38 and 119; Chamber documents 56-1373 nos. 1 to 4 (not law).","The confiscation rule concerns 'an infringement of this article', so it applies to every offence of art. 175/1 (§§ 1 to 7), not only to § 4 (lk-f16ee46e-cb3d-465e-95c1-0557d2ba8f50). Criminal Code arts. 42 and 53 were not read here.","Justel's footnotes in the Code for articles 40, 42 and 43 of the Act of 16 March 2026 give 11 April 2026 although art. 64 lists them, and those for articles 41 and 44 give 1 September 2026 although art. 64 does not list them. No Flie behaviour depends on which Criminal Code article the confiscation rule refers to between the two dates; documentation only. The quotes from the parliamentary PDFs are fragments of single extracted lines of a two-column Dutch and French layout.","Flie relevance: background only.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","LR5 improvement 2026-12-16: split from the compound record lk-0393a23b-7f1b-493c-850a-2df217395d3d after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states art. 175/1 § 8 (confiscation for every infringement of art. 175/1), with the commencement of art. 40 of the Act of 16 March 2026 set at 1 September 2026 by the Act as published (the Justel footnote kept as an annotation). Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0393a23b-7f1b-493c-850a-2df217395d3d","evidenceIds":["e2"],"note":"Atomic successor: art. 175/1 § 8 (confiscation for any infringement of art. 175/1) and the commencement of its amendment."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e12","e13","e19"],"note":"Art. 64 of the Act of 16 March 2026 ties the amending article to the start of the new Criminal Code, 1 September 2026. A Justel footnote gives 11 April 2026 instead; the later date is chosen. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-10096441-f577-4486-884b-4d409f9979d0

- inputSha256: `b0cd3dabea71b2af61440bbe8497016e1054341b1ef2de0cd62d93cc5e766078`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-36af735a326828024168b48d (context), subcontracting-act-2024-05-15/p-b027beb45f66606282ccf8f9 (cited), subcontracting-act-2024-05-15/p-38f234a328878d70ad2fee58 (cited), subcontracting-act-2024-05-15/p-857c53215628b15fc99051c0 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), royal-decree-2025-01-07/p-00c25704f93a706c810cdb25 (context), royal-decree-2025-01-07/p-c20d14a74ea2b2e79072aef6 (cited), royal-decree-2025-01-07/p-162bd84b2a99c246195ab049 (context), royal-decree-2025-01-07/p-aef796879f9b9530695d0e9b (context), royal-decree-2025-01-07/p-d1838051f4241ed88cee25ed (cited), royal-decree-2025-01-07/p-892db8fa570f4e87f7cea2b1 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10096441-f577-4486-884b-4d409f9979d0","kind":"definition","title":"Subcontracting-chain definitions and scope: construction (art. 30bis works), meat and removal sectors (Act of 15 May 2024, arts. 145-146)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b027beb45f66606282ccf8f9","quote":"werkzaamheden in de bouwsector: de werken bedoeld in artikel 30bis, "},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b027beb45f66606282ccf8f9","quote":"werkzaamheden in de verhuissector"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b027beb45f66606282ccf8f9","quote":"aannemer: eenieder die zich rechtstreeks ten opzichte van een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b027beb45f66606282ccf8f9","quote":"intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b027beb45f66606282ccf8f9","quote":"onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b027beb45f66606282ccf8f9","quote":"loon dat verschuldigd is: het loon in de zin van de wet van 12 april 1965"},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b027beb45f66606282ccf8f9","quote":"met uitzondering van de vergoedingen waarop de werknemer recht heeft als gevolg van de verbreking van zijn arbeidsovereenkomst."},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-38f234a328878d70ad2fee58","quote":"Behoudens uitdrukkelijke afwijking zijn afdelingen 1 tot en met 4 en 7 van toepassing op de werkzaamheden in de bouw, werkzaamheden van de vleesnijverheid en de werkzaamheden in de verhuissector."},{"id":"e9","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b027beb45f66606282ccf8f9","quote":"opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;"},{"id":"e10","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025."},{"id":"e11","sourceId":"royal-decree-2025-01-07","passageId":"p-c20d14a74ea2b2e79072aef6","quote":"Artikel 1. De afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen treden in werking op 1 januari 2025."},{"id":"e12","sourceId":"royal-decree-2025-01-07","passageId":"p-d1838051f4241ed88cee25ed","quote":"Publicatie: 13 januari 2025"},{"id":"e13","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e14","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"}],"actor":{"text":"Principals, contractors, intermediate contractors and subcontractors in the construction, meat and removal sectors.","evidenceIds":["e3","e4","e5","e9"]},"action":{"text":"For chapter 11 of the Act (organisation of the subcontracting chain and joint liability for wage debts), construction works are the works of art. 30bis, § 1, 1°, a), of the Act of 27 June 1969; contractor, intermediate contractor and subcontractor are defined by their direct undertaking for payment.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Unless expressly derogated, sections 1 to 4 and 7 apply to construction, meat-industry and removal activities.","evidenceIds":["e2","e8"]},{"text":"'Wage due' is wage within the Act of 12 April 1965 owed but not yet paid, excluding compensation for termination of the employment contract.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Entry into force: Arts. 145 and 146 (sections 2 and 3 of chapter 11) is in force from 1 January 2025. Art. 179, third paragraph, of the Act lets the King set the date for sections 2, 3 and 4 of chapter 11 and art. 178, at the latest 1 January 2025, and art. 1 of the royal decree of 7 January 2025 (published 13 January 2025) sets 1 January 2025. The Justel list of the Act's implementing decrees (a secondary listing, not law) shows this decree as the only start decree for chapter 11.","evidenceIds":["e10","e11","e12","e13","e14"]}],"limitations":["Amending Act of 15 May 2024 as archived from Justel (Gazette 21 June 2024); it amends other instruments. Verify the consolidated text of the amended instrument and later amendments before relying on it; the entry-into-force date is now verified (see the follow-up of 10 December 2026).","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The prohibitions themselves (art. 147: no full onward subcontracting and no coordination-only subcontractor; art. 148: removal chains limited to three levels) are outside the assigned passages and were not authored here.","Entry into force: art. 179, third paragraph, of the Act (passage p-1915bca820ae2350d3c96c62, now cited) brings sections 2, 3 and 4 of chapter 11 (arts. 145 to 148) and art. 178 into force on a date set by the King, at the latest 1 January 2025; the first paragraph of art. 179 sets 1 July 2025 as the latest date for arts. 149 to 174 only. The royal decree of 7 January 2025 fixes 1 January 2025 (see the follow-up of 10 December 2026). The definitions of art. 145 also serve sections 1 and 7 of chapter 11, whose articles take their dates from the other paragraphs of art. 179 or from the Act's general entry into force.","Second-reader check 2026-12-08: the limitation said no entry-into-force rule for arts. 145-146 was found in the source. Art. 179, third paragraph, of the archived Act gives one (sections 2, 3 and 4 and art. 178: a date set by the King, at the latest 1 January 2025); the limitation was corrected.","Follow-up 2026-12-10: the royal decree of 7 January 2025 (royal-decree-2025-01-07, legislation, archived on 4 December 2026 but not cited before) and the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) were read. Art. 1 of the decree puts sections 2, 3 and 4 of chapter 11 and art. 178 into force on 1 January 2025, the latest date allowed by art. 179, third paragraph; the decree was published on 13 January 2025, after that date, but it sets the same date the Act would have imposed anyway. The list shows it as the only start decree for chapter 11. 'Decree fixing the date not read' is corrected; a timing claim now cites the decree. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11","e10"],"note":"Royal decree of 7 January 2025, art. 1, brings divisions 2, 3 and 4 of chapter 11 of the Act of 15 May 2024 into force on 1 January 2025, on the basis of art. 179, third paragraph, of that Act. No amendment marker was seen on the articles stated; the definitions refer to other acts that are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0

- inputSha256: `e2f2266179e0c92a92d12ee3468e589f35c491be5a4396b7eca16f274f396e17`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-f90357a240feb9a697e80500 (context), subcontracting-act-2024-05-15/p-bbb69e75b577cf817e218838 (cited), subcontracting-act-2024-05-15/p-4722bc9e6b2f524601f93cf3 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-1ba7c41e12abbb8a7c11883f (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-4487473a17b66845bb92f018 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-9e088ac70d18909fec5a1777 (context), criminal-code-book-1-introduction-act-2024-02-29/p-37d837a71c6bbad22eba5f70 (context), criminal-code-book-1-introduction-act-2024-02-29/p-ed36bb1af3f5528a55d74794 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-b6b6da9c5cf796acd52561f6 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-395fbfc139c38c2a6c2e9791 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-ac77a407bfbb15bc1b8b2e39 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-7cee2da824e3d15a3b196ba7 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-6affd06ea4fa7f4a96ac1e8f (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-8b17d2484ae1045d3b5bdad1 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-76e0edef65b72959877512c9 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-218d4803b037c7e835eeeef3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0","kind":"amendment","title":"Social Penal Code art. 108 (new): criminal fine may be doubled for a repeat offence within three years (Act of 15 May 2024, art. 51)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-bbb69e75b577cf817e218838","quote":"Bij herhaling binnen de drie jaar die volgen op een veroordeling voor een inbreuk op de bepalingen van boek 2, kan de strafrechtelijke geldboete op het dubbele van het maximum worden gebracht."},{"id":"e2","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-4487473a17b66845bb92f018","quote":"Art. 28. In artikel 108, tweede lid, van hetzelfde Wetboek, vervangen bij de wet van 15 mei 2024, worden de woorden \"Hoofdstuk V. van Boek 1\" vervangen door de woorden \"Artikel 60\"."},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-ed36bb1af3f5528a55d74794","quote":"Art. 60.Herhaling"},{"id":"e4","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34"},{"id":"e5","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e7","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro."},{"id":"e9","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e10","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een strafrechtelijke geldboete van 400 tot 4000 euro;"},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e13","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-7cee2da824e3d15a3b196ba7","quote":"een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e14","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e15","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-76e0edef65b72959877512c9","quote":"worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e17","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e19","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e21","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"}],"actor":{"text":"An offender convicted of an infringement of Book 2 of the Social Penal Code.","evidenceIds":["e1"]},"action":{"text":"On a repeat offence, the criminal fine may be raised to twice the maximum.","evidenceIds":["e1"]},"conditions":[{"text":"The Criminal Code's general rule on repeat offences does not apply to Book 2 infringements: the second paragraph of art. 108 excluded 'Hoofdstuk V. van boek 1' of the Criminal Code until 31 August 2026 and excludes 'Artikel 60' (headed 'Herhaling' in the new Criminal Code) from 1 September 2026 (Act of 16 March 2026, art. 28, listed in art. 64).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Repeat offence within three years following the conviction.","evidenceIds":["e1"]},{"text":"Art. 101 as replaced by art. 45 of the Act of 15 May 2024 applied from 1 July 2024 (the Act's general entry into force in the Justel header; art. 45 has no date of its own) until 31 August 2026; art. 21 of the Act of 16 March 2026 replaces art. 101 'vervangen door de wet van 15 mei 2024' and names no amendment in between.","evidenceIds":["e19","e20","e21"]},{"text":"The replaced art. 101 applies from 1 September 2026: art. 64 of the Act of 16 March 2026 (Official Gazette of 1 April 2026) brings art. 21 into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, and those Acts, as amended, set that day at 1 September 2026 (art. 38 and art. 119). The same day applies to art. 28 (reference to art. 60).","evidenceIds":["e21","e4","e5","e6","e7","e2"]}],"quantities":[{"text":"Only the criminal fine can be doubled; the text does not extend the doubling to an administrative fine. The maximum doubled is that of the level in art. 101: criminal fine maxima of EUR 500, 2,000 and 7,000 for levels 2, 3 and 4 until 31 August 2026 (Act of 15 May 2024, art. 45) and EUR 4,000, 16,000 and 56,000 from 1 September 2026 (Act of 16 March 2026, art. 21), before surcharges; the doubled figures are arithmetic, not stated in the text.","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Surcharge decimes (Act of 5 March 1952, art. 1) come on top of the art. 101 fines, and art. 102 of the Code applies them to administrative fines too: seventy decimes until 31 January 2026, ninety from 1 February 2026 (Act of 19 December 2025, art. 2) and 2.5 from 1 September 2026 (Act of 16 March 2026, art. 2, listed in its art. 64). The texts state the number of decimes, not a factor; read arithmetically (one decime is one tenth) the factors are 8, 10 and 1.25, as recorded in lk-1adcd478-c1e0-42ac-9565-71dbe735dbca.","evidenceIds":["e14","e15","e16","e4","e17","e18"]}],"limitations":["Amending Act of 15 May 2024 as archived from Justel (Gazette 21 June 2024); it amends other instruments. Verify the consolidated text of the amended instrument, the entry-into-force date of this article and later amendments before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Sanction levels and amounts in Book 1 of the Social Penal Code (art. 101, in social-penal-code-2010 and social-criminal-law-amendment-act-2026-03-16) were read on 9 December 2026 (see the follow-up below).","Follow-up 2026-12-09: art. 108 of the consolidated Social Penal Code (`social-penal-code-2010`) and art. 101 as replaced by the Act of 16 March 2026 (`social-criminal-law-amendment-act-2026-03-16`, art. 21) were read now. Art. 108 reads as quoted (Justel footnote: Act of 15 May 2024, art. 51, in force 1 July 2024) and adds that art. 60 of the Criminal Code does not apply to Book 2 infringements (reference changed by the Act of 16 March 2026 with effect from 1 September 2026). Art. 101 in the version in force from 1 September 2026 sets criminal fines of EUR 400 to 4,000 (level 2), 1,600 to 16,000 (level 3) and 4,800 to 56,000 (level 4), and administrative fines of EUR 80 to 800, 200 to 2,000, 800 to 8,000 and 2,400 to 28,000 for levels 1 to 4. This confirms the claim; the amounts before 1 September 2026 were said not to be in the archive, which the follow-up of 10 December 2026 corrects. Claims unchanged.","Follow-up 2026-12-10: the Official Gazette text of the Act of 16 March 2026 (art. 28 and art. 64), the Acts of 29 February 2024 introducing Books I and II of the Criminal Code (art. 38, art. 119 and the new art. 60 'Herhaling'), the Act of 19 December 2025 and the Act of 5 March 1952, all legislation, were read. They settle the date of the change of reference in art. 108 (1 September 2026, from art. 64 and the introduction Acts rather than only the Justel footnote) and the fine maxima before and after that date. Correction: the follow-up of 9 December 2026 said the amounts before 1 September 2026 are not in the archive; they are, in art. 101 as replaced by art. 45 of the Act of 15 May 2024 (subcontracting-act-2024-05-15), now cited. A condition, quantity and timing claims were added; the existing claims are unchanged. Still open: how the change of penalty regime on 1 September 2026 applies to a repeat offence whose earlier conviction or new offence falls before that date (art. 2 of the new Criminal Code; see lk-1adcd478-c1e0-42ac-9565-71dbe735dbca).","Fable review 2026-12-10: the archived copy of the Act of 29 February 2024 introducing Book I of the Criminal Code carries a Justel note under art. 60 ('Herhaling') saying that the Constitutional Court annulled that article by judgment no. 14/2026 of 29 January 2026 (Belgian Official Gazette of 27 March 2026). The note is Justel's annotation; the judgment itself is not archived, and whether art. 60 was replaced before 1 September 2026 was not checked. It does not change the claims: art. 108, second paragraph, excludes the Criminal Code's general repeat-offence rule for Book 2 infringements whatever its content, and the doubling rule of the first paragraph is the Social Penal Code's own. Limitation added; claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e5","e6","e7"],"note":"Social Penal Code, art. 108: the reference to art. 60 of the Criminal Code applies from 1 September 2026 (Act of 16 March 2026, arts. 28 and 64). The doubling rule itself has applied since 1 July 2024 with an older reference; the record states both periods."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4

- inputSha256: `914e75f807e58dc76d0ff6302977ae532be498cc9a8dacbde8bc0e896200d6bc`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-857c53215628b15fc99051c0 (context), subcontracting-act-2024-05-15/p-8b51738e74d33f34f98df983 (cited), subcontracting-act-2024-05-15/p-c5ea62a9a9e6f17dd3935988 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), royal-decree-2025-01-07/p-00c25704f93a706c810cdb25 (context), royal-decree-2025-01-07/p-c20d14a74ea2b2e79072aef6 (cited), royal-decree-2025-01-07/p-162bd84b2a99c246195ab049 (context), subcontracting-act-2024-05-15/p-b027beb45f66606282ccf8f9 (context), subcontracting-act-2024-05-15/p-38f234a328878d70ad2fee58 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4","kind":"threshold","title":"Act of 15 May 2024 art. 148: maximum three subcontracting levels for removals","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"mag de onderaannemingsketen uit niet meer dan drie niveaus bestaan, te weten de rechtstreekse onderaannemer van de aannemer, de onderaannemer van het tweede niveau en de onderaannemer van het derde niveau."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"Voor de werkzaamheden in de verhuissector, die uitgevoerd worden in opdracht van de opdrachtgever,"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"de situaties waarin een bijkomend niveau van onderaanneming mogelijk is."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"Worden niet beschouwd als onderaannemers voor de toepassing van dit artikel:"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"de partijen in een combinatie zonder rechtspersoonlijkheid, met inbegrip van de tijdelijke maatschap;"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"de organismen of instellingen die controle of certificatie uitvoeren;"},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"uitzendkantoren in de zin van wet van 24 juli 1987"},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025."},{"id":"e9","sourceId":"royal-decree-2025-01-07","passageId":"p-c20d14a74ea2b2e79072aef6","quote":"Artikel 1. De afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen treden in werking op 1 januari 2025."},{"id":"e10","sourceId":"subcontracting-act-2024-05-15","passageId":"p-38f234a328878d70ad2fee58","quote":"Behoudens uitdrukkelijke afwijking zijn afdelingen 1 tot en met 4 en 7 van toepassing op de werkzaamheden in de bouw, werkzaamheden van de vleesnijverheid en de werkzaamheden in de verhuissector."}],"actor":{"text":"Parties to a subcontracting chain for removals work performed on the order of a principal.","evidenceIds":["e2"]},"action":{"text":"The subcontracting chain may comprise at most three levels: the contractor's direct subcontractor, a second-level and a third-level subcontractor.","evidenceIds":["e1"]},"conditions":[{"text":"Work in the removals sector performed on the order of the principal.","evidenceIds":["e2"]},{"text":"Art. 148 lies in section 4 of chapter 11 of the Act; art. 146 makes sections 1 to 4 and 7 apply, save express derogation, to construction, meat-industry and removals work, but the first paragraph of art. 148 itself limits the three-level rule to removals work performed on the order of the principal.","evidenceIds":["e10","e2"]}],"exceptions":[{"text":"For the application of art. 148 the following are not subcontractors, so they do not count as a level: the parties in a combination without legal personality (including a temporary partnership), bodies or institutions carrying out control or certification, and temporary-work agencies within the Act of 24 July 1987 (art. 148, last paragraph).","evidenceIds":["e4","e5","e6","e7"]},{"text":"The King, after advice of the competent joint committee or subcommittee, determines the situations in which an additional subcontracting level is possible (art. 148, third paragraph). No such royal decree was found in the archive; which situations allow an extra level is unknown.","evidenceIds":["e3"]}],"timing":[{"text":"In force from 1 January 2025: art. 179, third paragraph, lets the King set the date for sections 2, 3 and 4 of chapter 11 (art. 148 is in section 4), at the latest 1 January 2025, and art. 1 of the royal decree of 7 January 2025 sets 1 January 2025.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"At most three subcontracting levels below the contractor.","evidenceIds":["e1"]}],"limitations":["Limit applies to removals only, not to construction work. Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Archived Justel text of the Act of 15 May 2024 as saved; later consolidated wording and implementing royal decrees under art. 148 (an extra level, or a further limit) were not found in the archive and remain unknown. Research proposition reviewed by Opus against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","The King may also, after the same advice, limit the number of levels further (art. 148, fourth paragraph); this is a power, not an exception, and no decree using it was found in the archive.","Sanction (for reference, not a condition): Social Penal Code art. 184/1/5 § 2 (inserted by art. 178 of the Act, in force 1 January 2025) punishes with a level 4 sanction the third-level subcontractor, any later subcontractor in the chain, or their appointee or agent, that subcontracts removals work on the order of the principal at an additional level outside the situations the King allows.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w13-fe9d-a and -b) found the level-counting exclusions of art. 148, last paragraph, missing and the entry-into-force date marked unverified. Verified against the archived Act and royal decree of 7 January 2025: the three excluded categories are added as an exception, the King's power to allow an extra level is kept as an exception while the power to limit further is moved to limitations, the art. 146 scope and the 1 January 2025 start are recorded, and the stale note that the date was not verified is replaced."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e9","e8"],"note":"Royal decree of 7 January 2025, art. 1, brings divisions 2, 3 and 4 of chapter 11 of the Act of 15 May 2024 into force on 1 January 2025, on the basis of art. 179, third paragraph, of that Act. Transitional treatment of running contracts was not checked beyond the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e664fe26-1f00-492b-8355-15b65f8a2cb6

- inputSha256: `84e52d50c8fe2104de405e48f7f28b0b4f0fd5239711a6dd7f765b92ae389e2e`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-38f234a328878d70ad2fee58 (cited), subcontracting-act-2024-05-15/p-857c53215628b15fc99051c0 (cited), subcontracting-act-2024-05-15/p-8b51738e74d33f34f98df983 (context), subcontracting-act-2024-05-15/p-b027beb45f66606282ccf8f9 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), royal-decree-2025-01-07/p-00c25704f93a706c810cdb25 (context), royal-decree-2025-01-07/p-c20d14a74ea2b2e79072aef6 (cited), royal-decree-2025-01-07/p-162bd84b2a99c246195ab049 (context), royal-decree-2025-01-07/p-aef796879f9b9530695d0e9b (context), royal-decree-2025-01-07/p-d1838051f4241ed88cee25ed (cited), royal-decree-2025-01-07/p-892db8fa570f4e87f7cea2b1 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e664fe26-1f00-492b-8355-15b65f8a2cb6","kind":"prohibition","title":"Act of 15 May 2024 art. 147: ban on subcontracting the whole contract (financial subcontracting)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-857c53215628b15fc99051c0","quote":"Het is verboden voor een onderaannemer om het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming te geven."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-857c53215628b15fc99051c0","quote":"Het is eveneens verboden voor een onderaannemer om alleen de co"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-38f234a328878d70ad2fee58","quote":"Behoudens uitdrukkelijke afwijking zijn afdelingen 1 tot en met 4 en 7 van toepassing op de werkzaamheden in de bouw, werkzaamheden van de vleesnijverheid en de werkzaamheden in de verhuissector."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025."},{"id":"e5","sourceId":"royal-decree-2025-01-07","passageId":"p-c20d14a74ea2b2e79072aef6","quote":"Artikel 1. De afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen treden in werking op 1 januari 2025."},{"id":"e6","sourceId":"royal-decree-2025-01-07","passageId":"p-d1838051f4241ed88cee25ed","quote":"Publicatie: 13 januari 2025"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"}],"actor":{"text":"A subcontractor (onderaannemer) in the chain.","evidenceIds":["e1"]},"action":{"text":"Must not subcontract the entire performance of the contract it concluded with its own co-contractor, and must not keep only the coordination of that performance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies, save express derogation, to construction work, meat-industry work and removals (art. 146, section 4 being within sections 1 to 4).","evidenceIds":["e3"]}],"timing":[{"text":"Entry into force: Art. 147 (section 4 of chapter 11), and art. 178, which sanctions it, is in force from 1 January 2025. Art. 179, third paragraph, of the Act lets the King set the date for sections 2, 3 and 4 of chapter 11 and art. 178, at the latest 1 January 2025, and art. 1 of the royal decree of 7 January 2025 (published 13 January 2025) sets 1 January 2025. The Justel list of the Act's implementing decrees (a secondary listing, not law) shows this decree as the only start decree for chapter 11.","evidenceIds":["e4","e5","e6","e7","e8"]}],"limitations":["Art. 145 definitions (not cited) make the contractor directly engaged by the principal not a 'subcontractor', so the ban appears not to reach the main contractor; verify. Construction work is defined by reference to art. 30bis, § 1, 1°, a) of the Act of 27 June 1969.","Sanction (art. 178, level 4 under the Social Penal Code) was read in the original but is not quoted here. Entry into force (art. 179, third paragraph, and the royal decree of 7 January 2025: 1 January 2025) is now quoted (see the follow-up of 10 December 2026).","Whether a contract was passed on whole is a fact the company records; Flie cannot infer it. Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording and amendments were not verified; the entry-into-force date of 1 January 2025 is verified against the royal decree of 7 January 2025. Research proposition reviewed by Opus against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the royal decree of 7 January 2025 (royal-decree-2025-01-07, legislation, archived on 4 December 2026 but not cited before) and the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) were read. Art. 1 of the decree puts sections 2, 3 and 4 of chapter 11 and art. 178 into force on 1 January 2025, the latest date allowed by art. 179, third paragraph; the decree was published on 13 January 2025, after that date, but it sets the same date the Act would have imposed anyway. The list shows it as the only start decree for chapter 11. 'Decree fixing the date not read' is corrected; a timing claim now cites the decree. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5","e4"],"note":"Royal decree of 7 January 2025, art. 1, brings divisions 2, 3 and 4 of chapter 11 of the Act of 15 May 2024 into force on 1 January 2025, on the basis of art. 179, third paragraph, of that Act. Transitional treatment of running contracts was not checked beyond the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec13aac1-3100-4b87-9f74-b159bee0cd16

- inputSha256: `59c2d18d1024c9861df2b0a4c84b0a8574fcbe4251cd5c1f437396a3a08ebc1f`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-857c53215628b15fc99051c0 (context), subcontracting-act-2024-05-15/p-8b51738e74d33f34f98df983 (cited), subcontracting-act-2024-05-15/p-c5ea62a9a9e6f17dd3935988 (context), subcontracting-act-2024-05-15/p-b027beb45f66606282ccf8f9 (context), subcontracting-act-2024-05-15/p-38f234a328878d70ad2fee58 (cited), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), royal-decree-2025-01-07/p-00c25704f93a706c810cdb25 (context), royal-decree-2025-01-07/p-c20d14a74ea2b2e79072aef6 (cited), royal-decree-2025-01-07/p-162bd84b2a99c246195ab049 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec13aac1-3100-4b87-9f74-b159bee0cd16","kind":"obligation","title":"Act of 15 May 2024 art. 148: in the sectors of art. 146 (construction, meat industry, removals), a subcontractor informs its subcontractors in writing of its chain level","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"Elke onderaannemer die een deel van de uitvoering van de overeenkomst die hij met zijn eigen medecontractant heeft gesloten, in onderaanneming geeft, moet zijn eigen onderaannemer(s) schriftelijk op de hoogte brengen van het niveau waarop hij zich in de onderaannemingsketen bevindt."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"Worden niet beschouwd als onderaannemers voor de toepassing van dit artikel:"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"de partijen in een combinatie zonder rechtspersoonlijkheid, met inbegrip van de tijdelijke maatschap;"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"de organismen of instellingen die controle of certificatie uitvoeren;"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"uitzendkantoren in de zin van wet van 24 juli 1987"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-38f234a328878d70ad2fee58","quote":"Behoudens uitdrukkelijke afwijking zijn afdelingen 1 tot en met 4 en 7 van toepassing op de werkzaamheden in de bouw, werkzaamheden van de vleesnijverheid en de werkzaamheden in de verhuissector."},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025."},{"id":"e8","sourceId":"royal-decree-2025-01-07","passageId":"p-c20d14a74ea2b2e79072aef6","quote":"Artikel 1. De afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen treden in werking op 1 januari 2025."},{"id":"e9","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8b51738e74d33f34f98df983","quote":"Voor de werkzaamheden in de verhuissector, die uitgevoerd worden in opdracht van de opdrachtgever,"}],"actor":{"text":"A subcontractor, within the meaning of chapter 11 of the Act, that subcontracts part of the performance of the contract it concluded with its own co-contractor, in work within the scope of art. 146 (construction, meat-industry or removals work, save express derogation).","evidenceIds":["e1","e6"]},"action":{"text":"Inform its own subcontractor(s) in writing of the level at which it sits in the subcontracting chain.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 148 lies in section 4 of chapter 11; art. 146 makes sections 1 to 4 and 7 apply, save express derogation, to construction work, meat-industry work and removals work. Outside these sectors the duty does not apply.","evidenceIds":["e6"]},{"text":"The first paragraph of art. 148, which precedes this notice, is expressly limited to work in the removals sector performed on the order of the principal; the notice paragraph does not repeat that limit (see limitations).","evidenceIds":["e9"]}],"exceptions":[{"text":"For this article, the following are not treated as subcontractors: parties in a combination without legal personality (including a temporary partnership), control or certification bodies, and temporary-work agencies within the Act of 24 July 1987.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"In force from 1 January 2025: art. 179, third paragraph, lets the King set the date for sections 2, 3 and 4 of chapter 11, at the latest 1 January 2025, and art. 1 of the royal decree of 7 January 2025 sets 1 January 2025. The written notice must be given to the subcontractor to which part of the contract is passed on; the Act sets no further deadline.","evidenceIds":["e7","e8","e1"]}],"limitations":["Sector reach of the notice: the first paragraph of art. 148 (the three-level limit) opens with 'Voor de werkzaamheden in de verhuissector' and is limited to removals; the second paragraph, which sets this notice, is not textually limited to removals, and art. 146 makes section 4 apply to construction and meat-industry work as well. Whether the notice binds construction and meat-industry subcontracting chains or only removals chains is therefore not settled by the archived text and is shown as unknown; no case law or guidance was read. No sanction for this notice was found in Social Penal Code art. 184/1/5 (which sanctions only art. 147 and the extra removals level). Verify before modelling a chain-level field.","Archived Justel text of the Act of 15 May 2024 as saved and the archived royal decree of 7 January 2025; later consolidated wording and implementing royal decrees were not found in the archive. Unreviewed research proposition, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w13-fe9d-a and -b) found the actor stated without the sector scope of art. 146 and the entry-into-force date marked unverified. Verified against the archived Act (arts. 146, 148 and 179) and the royal decree of 7 January 2025: the art. 146 scope is added as a condition and in the actor, the 1 January 2025 start is recorded, and the limitation now states that the notice paragraph is not textually limited to removals while its reach beyond removals remains unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e8","e7"],"note":"Royal decree of 7 January 2025, art. 1, brings divisions 2, 3 and 4 of chapter 11 of the Act of 15 May 2024 into force on 1 January 2025, on the basis of art. 179, third paragraph, of that Act. Transitional treatment of running contracts was not checked beyond the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-883daa5c-0f92-4225-83fb-106cb0ba43e2

- inputSha256: `6dbe3b512a7f5fe76c1db8db36609fea2d229ed4df3f451972bcda0208197d20`
- dependencyDigests: `{}`
- passages: temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-61292c06fad2226bc6f4697f (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-4e098df50599688f92a6bead (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-812fe9f7a409deebd81e398c (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0e36fd19f5dd32cc86834555 (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0d48b25fa138422896be386c (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-295a6f0470d923c044599f68 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-6189440733cb90049faa1a93 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-9751d0a51633fe1f252ccadd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-6022aee4de900ae6d242bb4b (context), rva-infoblad-e29-construction-bad-weather/p-2ffb5255801e443eb5c5b9d8 (context), rva-infoblad-e29-construction-bad-weather/p-abafb40a2209717c34271210 (cited), rva-infoblad-e29-construction-bad-weather/p-4fdcdf90640109a55df1fce4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-883daa5c-0f92-4225-83fb-106cb0ba43e2","kind":"amendment","title":"Temporary unemployment: from 1 January 2025 the employer is no longer bound to deliver a paper control card; the transitional paper regime ended on 30 June 2025, or 31 December 2025 at the latest (royal decree of 9 July 2024 art. 7; ministerial decree of 9 July 2024)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren"},{"id":"e2","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e3","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-a207500da48dcebe32b0579d","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e4","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-812fe9f7a409deebd81e398c","quote":"In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:"},{"id":"e5","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-0e36fd19f5dd32cc86834555","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e6","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:"},{"id":"e7","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;"},{"id":"e8","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier"},{"id":"e9","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e10","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ce4dbde25e4ffa6388fe6d64","quote":"Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comit"},{"id":"e11","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-9751d0a51633fe1f252ccadd","quote":"Publicatie: 16 juli 2024"},{"id":"e12","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-abafb40a2209717c34271210","quote":"Dat betekent dat ze de papieren controlekaart C3.2A niet meer mogen gebruiken en dat u die ook niet meer mag afleveren."}],"actor":{"text":"Employer of workers placed on temporary unemployment (not employers under the joint committee for sheltered, social and custom workshops).","evidenceIds":["e1","e10"]},"action":{"text":"Since 1 January 2025 the employer is no longer bound to deliver a paper control card to the worker in case of temporary unemployment: the royal decree of 9 July 2024 requires the temporarily unemployed claimant to meet the art. 71 duties electronically, and the ministerial decree of 9 July 2024 repealed arts. 83 to 86bis of the ministerial decree of 26 November 1991.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"RVA guidance (E29, not law) words the employer side as: the employer may no longer issue the paper control card C3.2A.","evidenceIds":["e12"]}],"exceptions":[{"text":"The royal decree of 9 July 2024 does not apply to employers and workers under the joint committee for sheltered workshops, social workshops and custom-work undertakings (art. 6).","evidenceIds":["e10"]}],"timing":[{"text":"From 1 January 2025 (both decrees, art. 7, section 1, of the royal decree; Gazette publication 16 July 2024).","evidenceIds":["e2","e5","e11"]},{"text":"Expired transition (history): art. 7, sections 2 and 3, kept the former paper-card rules for temporary unemployment until 30 June 2025 on a reasoned employer request to the unemployment office or on a worker's notice to the employer and payment institution; the Minister could move that date to no later than 31 December 2025. Where those conditions were not met, the RVA told worker and employer that the employer was no longer bound to deliver a paper control card from the following month.","evidenceIds":["e6","e7","e8","e9","e1"]}],"limitations":["Royal decree of 9 July 2024 (temporary-unemployment-control-card-royal-decree-2024-07-09, arts. 1 to 7) and ministerial decree of 9 July 2024 (temporary-unemployment-control-card-ministerial-decree-2024-07-09, arts. 1 and 2) read in the archive. Whether the Minister used art. 7, section 4, to move the 30 June 2025 date was not checked; any transition ended on 31 December 2025 at the latest and is history on 16 December 2026.","RVA guidance (E29, not law) words the employer side as a prohibition ('u die ook niet meer mag afleveren'); the decree words it as the end of a duty ('niet langer toe gehouden'). The decree's wording is stated as the rule; the difference changes no Flie behaviour and is recorded here only.","The consolidated art. 137, section 1, 2°, a), of the unemployment royal decree is shown as repealed by art. 3 of the royal decree of 9 July 2024 from 1 January 2025; its former wording is not archived and is not relied on.","The worker's electronic duty is record lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f; Flie does not issue or fill control cards.","LR5 improvement 2026-12-16: split from the compound record lk-58ca35b1-d8ef-4aee-bdc6-06310b9170c4, which two blind Opus initial reviews (run-lr5-opus-w14-883a-a and -b, package lp-883a22178c7de68e96c5cc05) found to combine the worker's card duty, the employer's paper-card rule, the month-end sending and an expired transition, and to state from leaflet E29 a duty that is binding text in art. 71 and art. 71ter of the unemployment royal decree. This record states the employer side in the decree's wording and marks the 2025 transition as expired history; quotations checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-58ca35b1-d8ef-4aee-bdc6-06310b9170c4","evidenceIds":["e1","e2"],"note":"Atomic successor: end of the employer's paper-card duty from 1 January 2025 with the expired transition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2"],"note":"Entry into force of the royal decree of 9 July 2024 (the ministerial decree of the same day has the same date). The transitional paper regime named in the record ended on 30 June 2025, or on 31 December 2025 at the latest; the rule itself continues."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-056d274b-1a5e-4257-adbc-6fc410962734

- inputSha256: `c68238e6c908fb7971bf5c807a489c37c2a406486a7c44c1e16ce6e5180027f4`
- dependencyDigests: `{"lk-5976040d-b174-4945-9125-c4cc4f8054ba": "c60cbc615066bc36a4641b43348e18e7ec7535edec42196925bb11915e2a6471"}`
- passages: temporary-work-act-1987/p-8f81190847ad6cfd750ffd4d (context), temporary-work-act-1987/p-598b965f8dfca25343727884 (cited), temporary-work-act-1987/p-85756fcbde62f72ba8d52384 (cited), temporary-work-act-1987/p-c5322080fa5d3738ea359a1d (cited), temporary-work-act-1987/p-754620cc7a6914494f350ea6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-056d274b-1a5e-4257-adbc-6fc410962734","kind":"obligation","title":"Temporary Work Act arts. 32 § 5 and 32bis § 8: a Belgian-established user of a worker made available under art. 32 § 1 or art. 32bis § 1 must tell the worker's employer in writing or electronically, before the work, in which other EEA state or Switzerland the worker will work","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan Belgi"},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-85756fcbde62f72ba8d52384","quote":"dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan Belgi"},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in Belgi"},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-85756fcbde62f72ba8d52384","quote":"door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in Belgi"},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"(1)<W 2020-06-12/05, art. 15, 030; Inwerkingtreding : 30-07-2020>"},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-c5322080fa5d3738ea359a1d","quote":"(2)<W 2020-06-12/05, art. 16, 030; Inwerkingtreding : 30-07-2020>"},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"(2)<W 2022-06-19/01, art. 26, 031; Inwerkingtreding : 11-07-2022>"},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-85756fcbde62f72ba8d52384","quote":"(2)<W 2022-06-19/01, art. 27, 031; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"A user established in Belgium to which a worker has been made available under art. 32 § 1 or art. 32bis § 1, where that worker is to perform work in Switzerland or another EEA state than Belgium.","evidenceIds":["e3","e4"]},"action":{"text":"Inform the worker's employer, on paper or electronically, before the work is performed, in which state or states other than Belgium the work will be done.","evidenceIds":["e1","e2"]},"timing":[{"text":"Before the work in the other state starts. Arts. 32 § 5 and 32bis § 8 apply from 30 July 2020 (Act of 12 June 2020, arts. 15 and 16).","evidenceIds":["e1","e2","e5","e6"]}],"limitations":["Research packages rq-005719b7e473404a6e94f2dfaf32a7f4 and rq-01ebf463cc33d7775baa532330acd88d (p-598b965f8dfca25343727884, p-85756fcbde62f72ba8d52384).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","A part of each paragraph was removed by the Act of 19 June 2022 (from 11 July 2022); what it said is not in the archived text. The level 2 amounts in force from 1 September 2026 are in the Social Penal Code art. 101 records and are not repeated here. The host state's own posting formalities were not read.","Sanction (for reference, from the archived Social Penal Code, not a claim of this record): a user, its appointee or agent that did not give the employer this information, in writing or electronically, before the work starts commits a level 2 infringement (art. 177 § 2, 1°), the fine being multiplied by the number of workers concerned.","LR5 improvement 2026-12-16: split from lk-92d528b7-9e95-4a11-836b-95be4c6942df, which stated this duty as a condition of the art. 20quater notice (run-lr5-opus-w13-fe9d-b, finding f1; run-lr5-opus-w13-fe9d-a, finding f1).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e7","e8"],"note":"Start of the present wording of the quoted paragraphs of Arts. 32 and 32bis of the Act of 24 July 1987, from which a sentence was removed. The duty itself applies from 30 July 2020 in an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-92d528b7-9e95-4a11-836b-95be4c6942df","evidenceIds":["e1","e2"],"note":"Atomic successor holding the arts. 32 § 5 and 32bis § 8 notice that the original stated as a condition."},{"type":"DEPENDS_ON","target":"lk-5976040d-b174-4945-9125-c4cc4f8054ba","evidenceIds":["e3","e1"],"note":"Art. 32 § 5 applies to a worker made available 'overeenkomstig paragraaf 1' of art. 32."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### rva-infoblad-e21-construction-economic p-6fda79f093db22b6cfdd918e (context by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3, lk-b87ee22f-7f5d-447c-acac-074a01f82725)

```text
Wat indien u de mededeling niet of laattijdig verstuurd heeft?
Zie verder 'Wat indien u de mededelingen niet, voortijdig of laattijdig verstuurd heeft aan de RVA?’
```

### rva-infoblad-e21-construction-economic p-f7805b5c1e393608015f088e (cited by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3)

```text
Wat indien u zich vergist heeft?
Indien de werkgever zich vergist heeft en ten onrechte een mededeling van de eerste effectieve werkloosheidsdag heeft verstuurd, dan moet hij de mededeling aan de RVA (in principe via elektronische weg) zo snel mogelijk annuleren. De wet voorziet dat dit moet gebeuren ten laatste de werkdag volgend op de dag die als eerste effectieve werkloosheidsdag is meegedeeld aan de RVA.
Voorbeeld: u hebt op donderdag 10.04 een mededeling verstuurd van de eerste effectieve werkloosheidsdag wegens werkgebrek vanaf dinsdag 15.04. Naar aanleiding van en onverwachte opdracht is er toch werk. U hebt tot uiterlijk woensdag 16.04 de tijd om uw mededeling van de eerste effectieve werkloosheidsdag te annuleren.
De elektronische toepassing laat toe dat de mededeling na deze datum kan geannuleerd worden. Met deze annulatie wordt evenwel geen rekening gehouden indien blijkt dat de werkgever ter kwader trouw is of de annulaties een repetitief karakter vertonen.
Stelt de werkgever de werknemers later in de maand effectief tijdelijk werkloos, dan moet hij een nieuwe mededeling van de eerste effectieve werkloosheidsdag versturen aan de RVA.
Indien u de eerste - foutieve - mededeling bent vergeten te annuleren vooraleer u een nieuwe mededeling verstuurt, dan zal de RVA u contacteren met de vraag welke mededeling moet worden geannuleerd. Indien u niet reageert, zal de RVA ervan uitgaan dat de tweede mededeling overbodig was. Omdat de eerst medegedeelde datum niet overeenstemt met de eerste werkloosheidsdag vermeld in de ASR scenario 5 (zie verder Maandelijkse elektronische aangifte - ASR scenario 5 ‘Maandelijkse aangifte van de uren tijdelijke werkloosheid of schorsing bedienden’), mag de uitbetalingsinstelling voor die maand geen uitkering betalen. U moet dan loon betalen voor alle dagen van tijdelijke werkloosheid tot aan het einde van de maand (zie verder ‘Wat gebeurt er als de mededelingen niet voortijdig of laattijdig verstuurd worden aan de RVA?’).
```

### rva-infoblad-e21-construction-economic p-30a68822a125482d957c63d2 (context by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3)

```text
Wat indien de arbeidsovereenkomst op de 1ste effectieve werkloosheidsdag omwille van een andere reden geschorst is?
Indien op de eerste effectieve werkloosheidsdag de arbeidsovereenkomst gelijktijdig ook geschorst is omwille van een andere reden (bv. als gevolg van ziekte, individuele vakantie of inhaalrust), dan wordt de mededeling ten aanzien van die arbeider als geldig beschouwd. De arbeider moet die gebeurtenis (ziekte, vakantie …) aanduiden op zijn controlekaart en hij zal voor die dagen geen werkloosheidsuitkeringen ontvangen. In dit geval stemt de door u meegedeelde eerste effectieve werkloosheidsdag dus niet overeen met de eerste dag waarvoor werkloosheidsuitkeringen worden toegekend.
```

### rva-temporary-unemployment-electronic-communication p-96d91d7f23590f907fd8068e (context by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3)

```text
Hoe doet u de elektronische mededeling aan de RVA?
De elektronische mededeling gebeurt via de portaalsite van de sociale zekerheid.
Om een elektronische mededeling te kunnen doen, moet de onderneming toegang hebben tot de beveiligde onlinediensten van de sociale zekerheid.
Als u al een toegang hebt voor de onderneming, kunt u zich aanmelden met uw elektronische identiteitskaart of uw gebruikersnaam en wachtwoord.
Als u nog niet beschikt over een toegang voor uw onderneming, moet een verantwoordelijke van uw onderneming een aanvraag voor elektronische toegang indienen.
Hebt u problemen met de toegang? Neem dan contact op met het contactcenter Eranova (tel. 02/511.51.51 of contactcenter@eranova.fgov.be).
De werkgevers en de sociaal secretariaten kunnen hun mededelingen aan de RVA niet alleen via de portaalsite van de sociale zekerheid doen, maar ook via batch (gestructureerde elektronische berichten).
De nodige info om gestructureerde berichten te versturen vindt u op de site www.socialsecurity.be.
Indien de mededeling betrekking heeft op uitzendkrachten, wordt deze altijd verstuurd door het uitzendkantoor
```

### rva-temporary-unemployment-electronic-communication p-5a1e5dc2b3996a89d0b84e31 (cited by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3, lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Voordelen
De elektronische mededeling biedt onder meer de volgende voordelen:
Snelle behandeling van de elektronische mededeling door de RVA.
Als de mededeling niet in orde is (bv. onvolledig), contacteert de RVA u onmiddellijk en kunt u de situatie regulariseren door een nieuwe mededeling te sturen of door de ontbrekende gegevens over te maken.
Meer rechtszekerheid. U ontvangt voor elke elektronische mededeling een elektronische bevestiging en een uniek ticketnummer waarmee u uw elektronische mededeling kunt raadplegen (via de portaalsite van de sociale zekerheid of via batch, afhankelijk van de manier waarop u de mededeling heeft gedaan).
Indien nodig, kunt u een elektronische mededeling annuleren of wijzigen.
U kunt ook een document downloaden met een samenvatting van uw mededeling.
```

### rva-temporary-unemployment-electronic-communication p-9b28b09a7b7649dae4b80ae2 (cited by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3, lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Vervanging van de elektronische mededeling door een aangetekende brief
In de volgende drie gevallen mag u de elektronische mededeling vervangen door een aangetekende brief gericht aan het werkloosheidsbureau van de RVA van de plaats waar de onderneming is gevestigd:
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3, lk-b87ee22f-7f5d-447c-acac-074a01f82725, lk-e601ee75-24df-42a2-840a-de58cd3b8162)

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

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (cited by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3, lk-b87ee22f-7f5d-447c-acac-074a01f82725, lk-cfa2967a-2bad-44e0-9f25-93198a7047d2, lk-e601ee75-24df-42a2-840a-de58cd3b8162)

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

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (cited by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3, lk-b87ee22f-7f5d-447c-acac-074a01f82725, lk-cfa2967a-2bad-44e0-9f25-93198a7047d2, lk-e601ee75-24df-42a2-840a-de58cd3b8162)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-4898a6b9595ce88a1bdb7642 (cited by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3, lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Art. 3.§ 1. De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Onverminderd de gegevens die krachtens de artikelen 49, 50 en 51 van de voornoemde wet van 3 juli 1978 moeten meegedeeld worden, moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer.
§ 2. Voor de toepassing van § 1 [1 ...]1 wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.
----------
(1)<KB 2012-09-20/23, art. 5, 002; Inwerkingtreding : 01-10-2012>
```

### rva-communications-royal-decree-2011 p-0eddaaf67c2a9466f937f0ee (cited by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3, lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Art. 3bis. [1 De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3.]1
----------
(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-c2b4a63e0c2d0bf2160597fc (context by lk-94307ac6-7940-423b-8bad-ac8f807a4cf3)

```text
Art. 4. In artikel 3 van het koninklijk besluit van 13 maart 2011 waarbij aan de werkgevers die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, de verplichting wordt opgelegd het begin van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening mede te delen en waarbij de nadere regelen van deze mededeling worden bepaald, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, worden de woorden "geschiedt met een ter post aangetekend schrijven of bij telefaxbericht aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is en" opgeheven;
2° in het tweede lid, 1°, worden de woorden "het RSZ-nummer" vervangen door de woorden "het ondernemingsnummer";
3° in het tweede lid, 2°, worden de woorden "zoals vermeld op de sociale identiteitskaart, alsmede het postnummer van diens woonplaats" opgeheven;
4° het derde lid wordt opgeheven.
```

### rva-infoblad-e21-construction-economic p-773d1caacfb580480dead188 (context by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Wie verricht de formaliteiten in geval van tijdelijke werkloosheid?
U of uw sociaal secretariaat, als uw mandataris.
Indien u uitzendkrachten tewerkstelt, worden bepaalde formaliteiten verricht door het uitzendkantoor.
```

### rva-infoblad-e21-construction-economic p-e6b2de4d256618583b2681ed (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Welke formaliteiten moet u vervullen VOOR de aanvang van de tijdelijke werkloosheid?
Kennisgeving van de voorziene werkloosheid aan de arbeiders;
Versturen van een voorafgaandelijke mededeling aan de RVA;
Mededeling aan de ondernemingsraad (of aan de vakbondsafgevaardigde);
Voor zover nog van toepassing is, overhandigen van een controleformulier C3.2A-bouw aan elke arbeider, vóór de aanvang van elke maand, zelfs indien u geen tijdelijke werkloosheid voorziet voor die maand.
Die formaliteiten worden hieronder nader uitgelegd.
```

### rva-infoblad-e21-construction-economic p-0d31e2fe16e96c8bf4b2744b (context by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
De kennisgeving van de voorziene werkloosheid aan de arbeiders
```

### rva-infoblad-e21-construction-economic p-65dab654026f936c7e7db5c7 (context by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e)

```text
Wat indien u de voorafgaandelijke mededeling niet of laattijdig verstuurd heeft?
Zie verder 'Wat indien u de mededelingen niet of laattijdig verstuurd heeft aan de RVA?’
```

### rva-infoblad-e21-construction-economic p-b222de464705a7402f77a390 (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e)

```text
De mededeling aan de ondernemingsraad (of aan de vakbondsafgevaardigde)
De dag zelf van de kennisgeving van de voorziene werkloosheid aan de arbeiders, moet u de economische redenen die de invoering van tijdelijke werkloosheid rechtvaardigen, meedelen aan de ondernemingsraad, of als er in de onderneming geen ondernemingsraad is, aan de vakbondsafgevaardigde.
```

### rva-infoblad-e21-construction-economic p-325027296c072703d614ed98 (context by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e)

```text
Controlekaart tijdelijke werkloosheid
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-b87ee22f-7f5d-447c-acac-074a01f82725, lk-cfa2967a-2bad-44e0-9f25-93198a7047d2, lk-e601ee75-24df-42a2-840a-de58cd3b8162, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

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

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-b87ee22f-7f5d-447c-acac-074a01f82725, lk-cfa2967a-2bad-44e0-9f25-93198a7047d2, lk-e601ee75-24df-42a2-840a-de58cd3b8162, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan ��n arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van � 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen v��r het verstrijken van de bij of krachtens � 1, � 2, eerste lid en � 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (� 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
� 7. De werkgever die zich niet gedraagt naar de bepalingen van �� 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van � 1, � 2, eerste lid, en � 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-b87ee22f-7f5d-447c-acac-074a01f82725, lk-e601ee75-24df-42a2-840a-de58cd3b8162, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (context by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-cfa2967a-2bad-44e0-9f25-93198a7047d2, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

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

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### pc124-economic-unemployment-royal-decree-2010 p-f433197792a43328bd0072b8 (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden.
Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan.
```

### pc124-economic-unemployment-royal-decree-2010 p-4acfbb25dc46a4c863219571 (context by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 30 juli 2010.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### pc124-economic-unemployment-royal-decree-2010 p-3598becaf51159b90410ff08 (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, artikel 51, § 1, vervangen bij de wet van 30 december 2001;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf, gegeven op 22 april 2010;
Gelet op het advies 48.407/1 van de Raad van State, gegeven op 24 juni 2010, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-economic-unemployment-royal-decree-2010 p-1592588588f352d0f932f07b (context by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2010/07/30/2010203718/justel Link kopiëren
Beeld van de officiële publicatie
```

### pc124-economic-unemployment-royal-decree-2010 p-7a3402840c7199f4b1e01110 (context by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Art. 5. Met toepassing van artikel 51, § 1, vijfde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn.
```

### pc124-economic-unemployment-royal-decree-2010 p-68f45fba816c17bac0bfe17e (cited by lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191, lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Art. 6. Dit besluit treedt in werking op 3 september 2010.
```

### rva-infoblad-e21-construction-economic p-721501c151b1ae1bc1e0eba2 (context by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Welke arbeidsregeling kunt u invoeren?
Naargelang het werkgebrek, kunt u:
ofwel een regeling van volledige schorsing van de arbeidsovereenkomst invoeren gedurende maximum 4 weken;
ofwel een regeling van gedeeltelijke arbeid invoeren gedurende:
maximum 3 maanden, indien u minder dan 3 arbeidsdagen per week voorziet of minder dan één arbeidsweek op twee (in de elektronische mededeling wordt dit 'grote' schorsing genoemd);
langer, indien u meer arbeidsdagen voorziet (in de elektronische mededeling wordt dit 'kleine' schorsing genoemd). In dit geval voorziet de reglementering geen maximumduur, maar de regeling kan echter niet worden ingevoerd voor onbepaalde duur. Er moet steeds een einddatum worden vermeld met een maximum van 12 maanden.
```

### rva-infoblad-e21-construction-economic p-542663dd427f5ca786dac4aa (cited by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Wat als de maximumduur van een regeling bereikt is?
Als de toegelaten maximumduur van 4 weken of van 3 maanden is bereikt zal er slechts een nieuwe regeling van 'economische werkloosheid' kunnen worden ingevoerd na een werkhervatting van een volledige week (bv. van woensdag tot en met de volgende dinsdag).
Wordt de toegelaten maximumduur overschreden, dan moet u het normale loon betalen voor de daarna gelegen werkloosheidsdagen.
Voorbeeld:
U voert een volledige schorsing in voor 4 weken. Indien u de werkloosheid laat voortduren, moet u loon betalen vanaf de vijfde week.
Dat is ook het geval als u de werkloosheid laat voortduren tot na de einddatum die u hebt meegedeeld, zelfs indien de toegelaten maximumduur nog niet bereikt is.
Regelingen
Modaliteiten
Maximumduur (+ verplichte werkweek)
Volledige schorsing
0 arbeidsdagen
4 weken (28 kalenderdagen) + verplichte werkweek
Gedeeltelijke arbeid
Grote schorsing
< 3 arbeidsdagen / week of
< 1 arbeidsweek/2 weken
(minstens 2 arbeidsdagen)
3 maanden + verplichte werkweek
Gedeeltelijke arbeid
Kleine schorsing
```

### rva-infoblad-e21-construction-economic p-952318851cef910f43b921f3 (context by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
≥ 3 arbeidsdagen / week
of
≥ 1 arbeidsweek/2 weken
12 maanden (RVA)
```

### rva-infoblad-e21-construction-economic p-7a7fdeb64382214aa4f02f71 (context by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Verlengen bepaalde gebeurtenissen de duur van een regeling?
Neen. Andere vormen van schorsing van de uitvoering van de arbeidsovereenkomst (bv. ziekte) verlengen de duur van de ingevoerde regeling niet.
U kunt echter wel expliciet een periode van collectieve sluiting van de onderneming wegens van jaarlijkse vakantie of inhaalrust uitsluiten in uw mededeling. In dat geval mag de totale duur van de volledige schorsing of van de regeling van gedeeltelijke arbeid (gelegen vóór en na de sluitingsperiode) de maximaal toegelaten duur niet overschrijden (zie verder ‘Kunt u een periode van collectieve sluiting van de onderneming uitsluiten van de mededeling?’).
```

### rva-infoblad-e21-construction-economic p-dca1d6ef6a9302e068dd84c8 (cited by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
In welke gevallen moet u opnieuw een verplichte werkweek invoeren?
Wanneer de regeling van volledige schorsing of gedeeltelijke arbeid de wettelijke maximumduur van 4 weken of 3 maanden bereikt, moet u gedurende een volledige werkweek opnieuw de regeling van volledige arbeid invoeren, vooraleer u een nieuwe regeling (volledige schorsing of gedeeltelijke arbeid) kunt invoeren.
Onder volledige werkweek wordt een ononderbroken periode van 7 kalenderdagen verstaan(bv. van woensdag tot en met dinsdag van de volgende week).
Als u de verplichte werkweek niet naleeft, moet u een loon betalen voor het ontbrekend aantal dagen.
```

### rva-infoblad-e21-construction-economic p-ed2e092912f2bf98eebfe2cc (context by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Welke dagen worden gelijkgesteld met een werkhervatting voor de verplichte arbeidsweek?
Een aantal dagen wordt gelijkgesteld met een effectieve werkhervatting (KB van 03.05.1999 tot vaststelling van sommige afwezigheden die gelijkgesteld worden met de herinvoering van een regeling van volledige arbeid nadat de schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken de maximumduur heeft bereikt). Het gaat onder andere om feestdagen, individueel genomen vakantiedagen (inclusief overgedragen vakantiedagen ten gevolge van ziekte), dagen inhaalrust voor overuren of in het kader van de arbeidstijdvermindering en ziektedagen.
Tijdelijke werkloosheid ingevolge slecht weer en een periode van collectieve sluiting van de onderneming ingevolge jaarlijkse vakantie, worden niet gelijkgesteld. Indien een van die gebeurtenissen zich voordoet in de verplichte werkweek, moet die worden verlengd met het aantal niet-gewerkte dagen ten gevolge van die gebeurtenis.
Bv. van maandag tot vrijdag is een verplichte werkweek. Indien op woensdag niet gewerkt kan worden ingevolge slecht weer, kunnen de werknemers pas vanaf dinsdag van de daaropvolgende week tijdelijk werkloos worden gesteld, ook indien u tijdig de formaliteiten heeft verricht om tijdelijke werkloosheid wegens werkgebrek in te voeren vanaf maandag van de daaropvolgende week.
Een periode van collectieve sluiting wegens inhaalrust in het kader van arbeidsduurvermindering, wordt gelijkgesteld met een werkhervatting op voorwaarde dat deze periode als een regelmatige onderbreking van de arbeid is opgenomen in de werkroosters van de onderneming.
Voorbeeld: voor de bouwsector kunnen de collectief vastgestelde inhaalrustdagen op het einde van het jaar gelijkgesteld worden met een werkhervatting op voorwaarde dat deze periode is opgenomen in de werkroosters vermeld in het arbeidsreglement.
```

### pc124-economic-unemployment-royal-decree-2010 p-3d3e89c08df0e2067bb0d40b (cited by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Art. 4. Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat.
Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan.
Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken.
Wanneer de regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving.
```

### absences-resumption-royal-decree-1999 p-4fa72f977e93efe5ab921047 (context by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Tekst
```

### absences-resumption-royal-decree-1999 p-135d07756544afe1390a6762 (cited by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Artikel 1. Worden gelijkgesteld met de herinvoering van een regeling van volledige arbeid, bedoeld bij artikel 51, § 2, eerste lid, § 3, eerste lid en § 6, tweede lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten :
1° de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bedoeld bij de artikelen 26, 27, 28, 2°, 2°bis, 3°, 4° en 5°, 29, 30, 30bis, 31 en 49 van dezelfde wet van 3 juli 1978;
2° de dagen waarop de werknemer, buiten de periode waarin de onderneming wegens jaarlijkse vakantie gesloten is, jaarlijkse vakantie neemt;
3° de dagen waarop de werknemer met behoud van loon van het werk wegblijft om een nieuwe dienstbetrekking te zoeken;
4° de periodes van schorsing van de uitvoering van de arbeidsovereenkomst wegens volledige onderbreking van de beroepsloopbaan;
5° de feestdagen, de vervangingsdagen voor een feestdag en de inhaalrust ingevolge arbeid verricht op zon- en feestdagen;
6° de inhaalrust ingevolge de overschrijdingen van de normale grenzen van de arbeidsduur;
7° de compensatierustdagen ter verkorting van de arbeidsduur genomen buiten de periode waarin de onderneming wegens deze compensatierust gesloten is;
8° de compensatierustdagen ter verkorting van de arbeidsduur genomen binnen de periode waarin de onderneming wegens deze compensatierust gesloten is, op voorwaarde dat deze periode als regelmatige onderbreking van de arbeid in de werkroosters die in de onderneming van toepassing zijn, is opgenomen;
9° de dagen van staking, op voorwaarde dat de staking niet plaatsgrijpt naar aanleiding van een rechtstreeks conflict met de werkgever.
```

### absences-resumption-royal-decree-1999 p-dd99af3c2fdd3c3d603b2cd2 (cited by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Art. 2. Dit besluit treedt in werking de eerste dag van de tweede maand volgend op die gedurende welke het in het Belgisch Staatsblad is bekendgemaakt.
```

### absences-resumption-royal-decree-1999 p-f2eb87418509e86c8f926cc8 (context by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Art. 3. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### absences-resumption-royal-decree-1999 p-37d6ca0304909eecca9e09b0 (context by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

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
Dossiernummer : 1999050366
Naar boven
Naar boven
```

### absences-resumption-royal-decree-1999 p-f532638d1855cb4963a51dd4 (cited by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Titel
1999012339
3 MEI 1999. - Koninklijk besluit tot vaststelling van sommige afwezigheden die gelijkgesteld worden met de herinvoering van een regeling van volledige arbeid nadat de schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken de maximumduur heeft bereikt.
Bron: Tewerkstelling en Arbeid
Publicatie: 23 juni 1999
Nummer: 1999012339
bladzijde: 23696
Dossiernummer: 1999-05-03/66
Inwerkingtreding : 1 augustus 1999
```

### absences-resumption-royal-decree-1999 p-c9a3b819f06a82ce08ea20ed (context by lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191)

```text
Inhoudstafel
```

### rva-infoblad-e21-construction-economic p-adc99e681fb677fe9434cb8e (context by lk-b87ee22f-7f5d-447c-acac-074a01f82725)

```text
Wat met een feestdag, vervangende feestdag, brugdag?
Indien een feestdag in het weekend valt, dan wordt de volgende maandag in principe als de vervangende feestdag beschouwd.
Voorbeeld: 11.11 valt op een zaterdag. Indien de eerste effectieve werkloosheidsdag van de maand valt op vrijdag 09.11, dan moet de mededeling ten laatste worden verstuurd op dinsdag 13.11 (maandag 12.11 wordt beschouwd als de vervangende feestdag).
De elektronische toepassing houdt in eerste instantie geen rekening met vervangingsdagen. Daarom krijgt u, indien u de mededeling elektronisch verstuurt op dinsdag 13.11 een waarschuwing. U mag die boodschap negeren door op ‘volgende’ te klikken. Als de aangifte een dag later gebeurt omwille van:
een vervangende feestdag gelegen op de maandag, indien de feestdag gelegen was in het weekend, moet u geen bijkomende info vermelden;
een vervangende feestdag in een andere hypothese, moet u in de zone opmerkingen het volgende vermelden: ‘##.##.####' = vervangende feestdag voor '##.##.####’.
Hetzelfde geldt voor collectief vastgelegde brugdagen.
Voorbeeld: de feestdag van 01.11 valt op een donderdag. Vrijdag 02.11 is binnen het bedrijf een collectief vastgestelde brugdag. De eerste effectieve werkloosheidsdag valt op woensdag 31.10. U mag de mededeling ten laatste versturen op maandag 05.11. U vermeldt in de zone opmerkingen ’02.11.#### = collectieve brugdag’.
```

### rva-infoblad-e21-construction-economic p-e5a6beed7ad5c0ef5fe03b73 (cited by lk-b87ee22f-7f5d-447c-acac-074a01f82725)

```text
Wat indien u de mededeling voortijdig verstuurt?
Een voortijdige mededeling wordt gelijkgesteld met geen mededeling en heeft tot gevolg dat er geen recht is op uitkeringen voor de beschouwde maand.
Een mededeling wordt als voortijdig beschouwd indien ze meer dan 5 werkdagen vóór de eerste effectieve werkloosheidsdag gelegen is.
Voorbeeld: op maandag 06.10 stuurt u een mededeling waarin woensdag 15.10 wordt vermeld als eerste effectieve werkloosheidsdag. Dit is een voortijdige mededeling waarmee geen rekening wordt gehouden, zodat er geen uitkeringen betaald mogen worden.
```

### rva-infoblad-e21-construction-economic p-cfff9cb0f286492551278e3d (context by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Via batch?
U vindt alle nodige informatie voor het versturen van een gestructureerde boodschap op de portaalsite van de sociale zekerheid (www.socialsecurity.be > rubriek Onderneming > Sociale risico’s > Tijdelijke werkloosheid > Help > Helpcentrum).
```

### rva-infoblad-e21-construction-economic p-bf0ce8c0a6c523babea1b035 (cited by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Zijn er uitzonderingen voor de elektronische verzending van de mededeling?
U kunt de elektronische mededeling vervangen door ofwel:
een mededeling die aangetekend per post wordt verstuurd;
door een fax naar het werkloosheidsbureau van de RVA van de plaats waar de exploitatiezetel van de onderneming is gevestigd.
Dat is enkel mogelijk in de volgende 3 gevallen:
Eerste mededeling:
U verricht voor het eerst een mededeling tijdelijke werkloosheid of u verricht opnieuw een mededeling tijdelijke werkloosheid na een periode van onderbreking van 24 maanden (berekend van datum tot datum).
Bij ontvangst van uw mededeling per aangetekend schrijven of per fax, zal het werkloosheidsbureau u een brief sturen met de informatie over de verplichting om de mededeling elektronisch te verrichten en over de uitzonderingen op dit principe, zodat u zich bij een volgende mededeling kunt aanpassen.
Ontbreken van de nodige informaticamiddelen:
U beschikt niet over de nodige informaticamiddelen om een elektronische mededeling te verrichten en u hebt een vrijstelling van elektronische mededeling gekregen van de directeur van het werkloosheidsbureau van de RVA.
U kunt die vrijstelling aanvragen met een gewone brief gericht aan de dienst Tijdelijke Werkloosheid van het werkloosheidsbureau van de RVA van de plaats waar uw onderneming is gevestigd.
De aanvraag om vrijstelling bevat de volgende verklaring op eer: 'Ik bevestig op eer dat ik niet over de nodige informaticamiddelen beschik voor het verzenden van een elektronische mededeling aangezien … (u vermeldt de redenen, bv. ‘…ik niet over een internetverbinding beschik)’). Ik vraag dan ook een vrijstelling van het elektronisch verrichten van mijn mededelingen tijdelijke werkloosheid vanaf DD/MM/JJ, en dat voor een periode van 24 maanden, berekend van datum tot datum. ».
De vrijstelling wordt toegekend voor een periode van 24 maanden en kan opnieuw worden toegekend mits de indiening van een nieuwe aanvraag.
Technische problemen:
U kunt de mededeling niet elektronisch verrichten omwille van technische problemen (tijdelijk probleem met de internetverbinding, computerpanne ...).
In dat geval vermeldt u in de aangetekende zending of in de fax die de mededeling bevat met welk technisch probleem u geconfronteerd wordt.
Indien de mededeling via een aangetekende brief gebeurt, moet zij ook de naam van de werkgever, zijn adres en zijn ondernemingsnummer vermelden.
```

### rva-infoblad-e21-construction-economic p-7619c959bde67eeaddd0ebd8 (context by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Welke vermeldingen moet de voorafgaandelijke mededeling aan de RVA bevatten?
De mededeling aan de RVA moet dezelfde inlichtingen bevatten als de kennisgeving aan de werknemers, met uitzonderingvan de data waarop de arbeiders werkloos zullen zijn (enkel het voorziene schorsingsregime moet vermeld worden). De mededeling moet eveneens de economische oorzaken vermelden die de volledige schorsing of het stelsel van gedeeltelijke arbeid rechtvaardigen.
Indien de kennisgeving via een aangetekende brief gebeurt, moet ook uw naam als werkgever, uw adres en uw ondernemingsnummer vermeld worden.
```

### rva-temporary-unemployment-electronic-communication p-6dd9e315468013acf0b11661 (cited by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Eerste mededeling
U verricht voor het eerst een mededeling tijdelijke werkloosheid ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst of u verricht opnieuw een mededeling tijdelijke werkloosheid na een periode van onderbreking van 24 maanden (berekend van datum tot datum).
Bij ontvangst van uw mededeling per aangetekend schrijven zal het werkloosheidsbureau van de RVA u een brief sturen met informatie over de verplichting om de mededeling elektronisch te verrichten en over de uitzonderingen op dat principe, zodat u daaraan kunt voldoen bij een volgende mededeling.
```

### rva-temporary-unemployment-electronic-communication p-2aea03c43ccae46db27f9e11 (cited by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Ontbreken van de nodige informaticamiddelen
Als u kunt aantonen dat u niet over de nodige informaticamiddelen beschikt, kan de directeur van het RVA-kantoor u een vrijstelling van de elektronische mededeling toekennen.
U kunt die vrijstelling aanvragen per gewone brief gericht aan de dienst Tijdelijke Werkloosheid van het werkloosheidsbureau van de RVA van de plaats waar de onderneming is gevestigd.
De aanvraag om vrijstelling moet de volgende verklaring op eer bevatten:
‘Ik bevestig op eer dat ik niet over de nodige informaticamiddelen beschik om een elektronische mededeling te verzenden, aangezien … (bv. ‘… ik niet over een internetverbinding beschik’). Ik vraag dan ook een vrijstelling van het elektronisch verrichten van mijn mededelingen tijdelijke werkloosheid vanaf DD.MM.JJ, en dat voor een periode van 24 maanden, berekend van datum tot datum.’
De vrijstelling wordt toegekend voor een periode van 24 maanden en kan opnieuw voor 24 maanden worden toegekend na de indiening van een nieuwe aanvraag.
```

### rva-temporary-unemployment-electronic-communication p-e7fb5725e5e834864de5ae18 (cited by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Technische problemen
U kunt de mededeling niet elektronisch verrichten wegens technische problemen (tijdelijk probleem met de internetverbinding, computerpanne ...)?
In dat geval vermeldt u in de aangetekende brief die de mededeling bevat met welk technisch probleem u geconfronteerd wordt.
```

### rva-temporary-unemployment-electronic-communication p-0ecf3c438a1f5e5fc36ba05e (context by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Externe links
Portaalsite van de sociale zekerheid in België
De RVA
Over de RVA
De RVA en de maatschappij
Partners
Overheidsopdrachten
Pers
International
Woordenlijst
Klokkenluiders
Snelle toegang
Hervorming van de werkloosheidsreglementering
BreakAtWork
RVATech
Online diensten
Interactieve statistieken
Jaarverslag RVA
Opgelet voor phishing!
FSO
```

### rva-communications-royal-decree-2011 p-fee328b92d7c5a5035965fb8 (context by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Art. 5. Opgeheven worden :
1° het koninklijk besluit van 20 november 2002 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de elektronische wijze van mededeling betreft;
2° het koninklijk besluit van 3 mei 1999 tot uitvoering van artikel 50, derde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd bij het koninklijk besluit van 20 november 2002.
```

### rva-communications-royal-decree-2011 p-b1bfffb7a7b5e088efa6abf5 (cited by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Art. 6. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
Voor de toepassing van artikel 3, § 1, eerste lid, 1° wordt geen rekening gehouden met de mededelingen verzonden voor de inwerkingtreding van dit besluit.
```

### rva-communications-royal-decree-2011 p-3a3dbcd594f92ad947f4fee2 (context by lk-cfa2967a-2bad-44e0-9f25-93198a7047d2)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### rva-infoblad-e21-construction-economic p-cf681c608af3d252897385fe (context by lk-e601ee75-24df-42a2-840a-de58cd3b8162)

```text
Hoe moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag gebeuren?
Via het web of via batch (zie de voorafgaandelijke mededeling).
```

### rva-infoblad-e21-construction-economic p-7b42100cef2453c86a912c3d (cited by lk-e601ee75-24df-42a2-840a-de58cd3b8162)

```text
Welke vermeldingen moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag bevatten?
De maandelijkse mededeling aan de RVA moet de volgende vermeldingen bevatten:
uw naam, adres (of die van de onderneming) en ondernemingsnummer;
de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde arbeider (er kunnen meerdere arbeiders in één mededeling worden vermeld);
de eerste dag waarop de arbeidsovereenkomst van de betreffende arbeider(s) in de beschouwde maand geschorst wordt wegens werkgebrek;
het volledige werfadres waar de arbeider normaal zou zijn tewerkgesteld op die dag
Opmerkingen
Als de arbeider op een werf A werkt, en aan het einde van die werf geen perspectief heeft op een nieuwe werf waaraan hij kan worden toegewezen, dan moet het adres van de laatste werf worden meegedeeld.
Als het werk al gepland is op werf B na het einde van werf A, maar de arbeider het werk op de werf B door omstandigheden niet kan beginnen, bv. omdat er materialen niet geleverd werden, of het feit dat een andere aannemer nog niet klaar is, dan moet het adres van de werf B worden meegedeeld, omdat de arbeider die dag normaal op die werf had moeten beginnen werken.
Deze verplichting maakt het de controlediensten mogelijk de echtheid van de werkloosheid te controleren. Indien nog geen straat- of huisnummer is toegekend (bijvoorbeeld bij een nieuwe verkaveling), geef dan in de rubriek opmerkingen een gedetailleerde omschrijving zodat de werf gelokaliseerd kan worden.
```

### rva-infoblad-e21-construction-economic p-a0da92a8ff4344910937764e (cited by lk-e601ee75-24df-42a2-840a-de58cd3b8162)

```text
Wat moet u vermelden in geval van verschillende tewerkstellingsplaatsen?
Indien er verschillende vaste tewerkstellingsplaatsen zijn, dan wordt de plaats van tewerkstelling vermeld waar de betrokken arbeider in de beschouwde maand voor het eerst tijdelijk werkloos wordt gesteld.
```

### rva-infoblad-e21-construction-economic p-93d2134065a2c16682691d70 (context by lk-e601ee75-24df-42a2-840a-de58cd3b8162)

```text
Wat gebeurt er na verzending van de mededeling van de 1ste effectieve werkloosheidsdag?
Van elke elektronische mededeling ontvangt u een ontvangstbericht waarin een uniek nummer staat en de inhoud van de mededeling. U hebt de mogelijkheid om de elektronische mededelingen te consulteren (via de portaalsite van de sociale zekerheid of via batch, afhankelijk van de manier van communicatie die u hebt gebruikt). Indien nodig kunt u de mededeling van de 1ste effectieve dag annuleren binnen een termijn lopend van de 5de werkdag voorafgaand aan de vermelde 1ste effectieve dag en de werkdag die erop volgt (zie hierboven ‘Wat indien u zich vergist heeft?’).
Het bevoegde werkloosheidsbureau verifieert of de mededeling conform is aan de reglementering (bv. of er een voorafgaandelijke mededeling werd verstuurd en of de termijn voor de mededeling van de 1ste effectieve dag werd nageleefd).
Indien de mededeling reglementair in orde is, wordt de inhoud ervan ingebracht in een databank die ter beschikking staat van de uitbetalingsinstellingen (HVW,SYNOVA, ACV, ABVV). Zij raadplegen die gegevens met het oog op het correct uitbetalen van uitkeringen aan de tijdelijk werklozen.
Indien de mededeling reglementair niet in orde is, wordt u daarvan op de hoogte gebracht door het werkloosheidsbureau. U kunt uw situatie dan zo snel mogelijk regulariseren door een nieuwe mededeling te versturen of door de ontbrekende gegevens over te maken. Als de mededeling niet in orde is, voorziet de wet immers in een loonsanctie (zie verder 'Wat indien u de mededelingen niet voortijdig of laattijdig verstuurd heeft aan de RVA?’).
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-cb0a4d615f797411e7b73f28 (context by lk-e601ee75-24df-42a2-840a-de58cd3b8162)

```text
Art. 5. In artikel 3, § 2, van hetzelfde besluit, worden de woorden " op de mededeling bedoeld in artikel 50 van de voormelde wet van 3 juli 1978 " opgeheven.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-e394a853d1b4101fa69f29bc (cited by lk-e601ee75-24df-42a2-840a-de58cd3b8162)

```text
Art. 6. Het koninklijk besluit van 13 maart 2011 waarbij aan de werkgevers die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, de verplichting wordt opgelegd het begin van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening mede te delen en waarbij de nadere regelen van deze mededeling worden bepaald, wordt opgeheven.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-38f684ecab8236f9d7563090 (cited by lk-e601ee75-24df-42a2-840a-de58cd3b8162)

```text
Art. 7. Op 1 oktober 2012 treden in werking :
1° Hoofdstuk 2 van Titel 4 van de programmawet van 22 juni 2012;
2° dit besluit.
```

### pc124-notice-repeal-royal-decree-2012-09-20 p-dc7a9dc33bbf7e97198f1e58 (context by lk-e601ee75-24df-42a2-840a-de58cd3b8162)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Trapani, 20 september 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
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

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### rva-infoblad-e21-construction-economic p-cc9f4cdbf33852efefc37292 (cited by lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Wanneer moet de kennisgeving gebeuren?
In geval van volledige schorsing, voorziet de regeling voor de bouwsector dat de kennisgeving moet gebeuren ten minste 4 werkdagen vóór de 1ste voorziene werkloosheidsdag.
De zaterdag wordt beschouwd als een werkdag, de zondag niet. De dag van de kennisgeving is inbegrepen in de termijn.
Voorbeeld:
Als de aanplakking op maandag gebeurt, kan de werkloosheidsperiode ten vroegste aanvangen op vrijdag.
In geval van gedeeltelijke arbeid, vindt de kennisgeving minstens 7 kalenderdagen vóór de 1ste voorziene werkloosheidsdag plaats, de dag van de kennisgeving en de eerst voorziene werkloosheidsdag niet inbegrepen.
Voorbeeld:
Wanneer de aanplakking op maandag gebeurt, kan de werkloosheid ten vroegste ingaan vanaf dinsdag van de volgende week.
```

### rva-infoblad-e21-construction-economic p-b32c028bee5ade25dd75966d (context by lk-f573f7e4-a290-471b-8fee-6a3f5ed498d2)

```text
Hoe moet de kennisgeving gebeuren?
Door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming of door een individuele kennisgeving verstuurd naar de werkloos gestelde arbeiders. De individuele kennisgeving is vooral bedoeld voor werknemers die op het ogenblik van de aanplakking in de onderneming afwezig zijn (bv. ten gevolge van ziekte of verlof), zodat ook zij tijdig op de hoogte gebracht worden van de geplande regeling van tijdelijke werkloosheid.
Zowel een elektronische collectieve kennisgeving (vb. via Intranet) als een elektronische individuele kennisgeving (vb. via sms of mail) kunnen worden gebruikt als alternatief voor respectievelijk de aanplakking of de geschreven individuele kennisgeving, op voorwaarde dat de elektronische kennisgevingen dezelfde waarborgen bieden en voldoende verstaanbaar en toegankelijk zijn.
```

### rva-infoblad-e29-construction-bad-weather p-5cf60ef4f2ddbcda23b67295 (context by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
Welke formaliteiten moeten de werknemers vervullen?
```

### rva-infoblad-e29-construction-bad-weather p-8a3d3f651e9cf1d40bd62d8a (cited by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
Uitkeringsaanvraag
De werknemer bewaart, ter informatie, een kopie van de ASR die u hebt overhandigd en contact op met diens uitbetalingsinstelling (HVW, SYNOVA, ACV of ABVV) om het formulier C3.2-WERKNEMER (aanvraag uitkeringen tijdelijke werkloosheid) in te vullen.
Het RVA-kantoor moet de uitkeringsaanvraag ten laatste ontvangen op het einde van de 2de maand na de maand waarin de werknemer tijdelijk werkloos wordt gesteld.
Voorbeelden
Een werknemer wordt voor het eerst tijdelijk werkloos gesteld op 16.06. Het RVA-kantoor moet de uitkeringsaanvraag ten laatste op 31.08 ontvangen.
Een werknemer wordt voor het eerst tijdelijk werkloos gesteld op 01.07. Het RVA-kantoor moet de uitkeringsaanvraag ten laatste op 30.09 ontvangen.
Een werknemer wordt voor het eerst tijdelijk werkloos gesteld op 31.07. Het RVA-kantoor moet de uitkeringsaanvraag ten laatste op 30.09 ontvangen.
```

### rva-infoblad-e29-construction-bad-weather p-498ce041f338fe5296ad8de3 (context by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
Controlekaart tijdelijke werkloosheid
Vanaf de 1ste dag van de maand tot het einde van de maand moeten de werknemers hun papieren of elektronische controlekaart (eC3.2) invullen, ook als ze in die maand niet tijdelijk werkloos worden gesteld.
Ze moeten, voor ze beginnen te werken, de verrichte arbeidsprestaties aangeven. Ook ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door een bezoldiging moeten worden aangegeven.
Als een werknemer tijdelijk werkloos werd gesteld tijdens de maand, dan moet die op het einde van de maand de controlekaart eC3.2 elektronisch verzenden naar de uitbetalingsinstelling.
Als er in die maand geen tijdelijke werkloosheid is, hoeft de kaart niet te worden verzonden.
Lees het infoblad T71 ('De elektronische controlekaart eC3.2') voor meer informatie over de elektronische controlekaart tijdelijke werkloosheid eC3.2.
Tijdelijke terugkeer naar de papieren procedure
Als een werknemer niet langer in staat is de controlekaart via eC3.2 in te vullen (bv. smartphone verloren, itsme is geblokkeerd), kan die een tijdelijke herroeping aanvragen en voorlopig gebruik maken van de papieren procedure.
Daarvoor moet de werknemer via de uitbetalingsinstelling een formulier C3E‑Herroeping indienen bij het RVA-kantoor en de daarin de reden vermelden waarom die tijdelijk niet in staat is om de elektronische controlekaart te gebruiken.
Als het RVA-kantoor de aanvraag goedkeurt, wordt de werknemer daarover geïnformeerd en ontvangt die voor de lopende en de volgende maand een papieren controlekaart C3.2A.
```

### rva-infoblad-t79-construction p-05c6a2eb389e35a2ba2bd8c2 (context by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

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

### rva-infoblad-t79-construction p-7d35827c6b2e802af8e9836b (cited by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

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

### rva-infoblad-t79-construction p-d6ed0c296d6a5a500b35e7ee (context by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
Zijn er nog andere verplichtingen?
Wijzigt er iets in uw persoonlijke toestand (adreswijziging, bijberoep, …), deel dit dan onmiddellijk aan uw uitbetalingsinstelling mee. Het bedrag van uw uitkering kan hierdoor beïnvloed worden.
```

### unemployment-ministerial-decree-1991 p-a48fb51e73bd2e797c703259 (context by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
Art. 91. <MB 1999-04-11/57, art. 1, 045; Inwerkingtreding : 01-05-1999> Voor de toepassing van artikel 133, § 1, 2°, van het koninklijk besluit moet verstaan worden onder onderbreking van het genot van de uitkeringen een niet vergoede periode van 28 opeenvolgende kalenderdagen.
```

### unemployment-ministerial-decree-1991 p-4433ffbb6664d45953b28a42 (cited by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
Art. 92.§ 1. De uitbetalingsinstelling dient het dossier in bij het bevoegde werkloosheidsbureau, na op alle stukken een stempel te hebben aangebracht, vermeldende de datum waarop zij ze ontvangen heeft.
[1 In afwijking van het eerste lid, houdt de uitbetalingsinstelling de datum waarop zij stukken die zij door middel van een elektronische techniek ontvangt, op elektronische wijze bij en dient zij deze stukken door middel van elektronische gegevensbestanden in bij het hoofdbestuur van de Rijksdienst, dat deze bestanden overmaakt aan het bevoegde werkloosheidsbureau.
In het geval bedoeld in het tweede lid, wordt voor de toepassing van dit besluit het hoofdbestuur van de Rijksdienst gelijkgesteld met het bevoegde werkloosheidsbureau.]1
§ 2. Indien het een uitkeringsaanvraag betreft, dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :
1° in geval van volledige werkloosheid, de dag volgend op de eerste dag waarvoor de uitkeringen worden aangevraagd;
2° in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd.
(In afwijking van het eerste lid, 2°, moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133, § 1, 4°, [3 b) of]3 d), van het koninklijk besluit.) <MB 2006-09-24/48, art. 1, 079; Inwerkingtreding : 01-10-2006>
[2 In afwijking van het eerste lid, 2°, moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft door een werknemer wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out.]2
[4 ...]4.
§ 3. Indien het een wijzigende gebeurtenis betreft die zich voordeed gedurende de werkloosheid dan moet het dossier toekomen op het werkloosheidsbureau uiterlijk de laatste dag van de kalendermaand volgend op deze tijdens dewelke de wijzigende gebeurtenis zich heeft voorgedaan.
Nochtans mag, indien de wijzigende gebeurtenis plaatsvindt vooraleer een uitkeringsaanvraag toegekomen is op het werkloosheidsbureau, de aangifte van deze gebeurtenis ook ingediend worden samen met uitkeringsaanvraag binnen de termijn voorzien in § 2.
(§ 4. Wanneer de uitbetalingsinstelling bij de indiening bedoeld in de vorige paragrafen vaststelt dat er ingevolge blijvende onmogelijkheid geen volledig dossier zal kunnen ingediend worden, deelt zij dit aan het werkloosheidsbureau mee, vergezeld van het bewijs van de redenen van de blijvende onmogelijkheid.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat hij de nodige onderzoekingen heeft laten verrichten; het dossier wordt voor de toepassing van de artikelen 95 of 96 beschouwd als volledig. Wanneer de directeur de blijvende onmogelijkheid niet erkent, wordt de procedure voorzien in artikel 93, § 2, toegepast.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen en, desgevallend, omtrent de niet aanvaarding.) <MB 1999-04-30/34, art. 1, 046; Inwerkingtreding : 01-06-1999>
(§ 5. Wanneer de uitbetalingsinstelling vaststelt dat zij geen volledig dossier zal kunnen indienen binnen de termijn bedoeld in § 2, eerste lid, of § 3, kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met één maand verlengd.) <MB 2002-06-14/33, art. 1, 059; Inwerkingtreding : 01-07-2002>
----------
(1)<MB 2017-01-20/12, art. 2, 112; Inwerkingtreding : 08-02-2017>
(2)<MB 2017-06-14/12, art. 2, 117; Inwerkingtreding : 01-01-2018>
(3)<MB 2024-06-20/03, art. 1, 131; Inwerkingtreding : 26-06-2024>
(4)<W 2025-07-18/06, art. 206, 134; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-5ef66dabc9e8818e18945b72 (context by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
Art. 93. § 1. (Het werkloosheidsbureau registreert de datum van ontvangst van alle stukken die de uitbetalingsinstelling aan dat bureau toezendt, hetzij door er een datumstempel op aan te brengen, hetzij door die datum op elektronische wijze bij te houden. In het laatste geval voegt het werkloosheidsbureau, in geval van overdracht van het dossier aan de arbeidsrechtbank, een attest toe vermeldend de betreffende data van ontvangst.) <MB 2005-11-29/33, art. 1, 073; Inwerkingtreding : 01-01-2006>
Het gaat na of de ingediende formulieren behoorlijk werden ingevuld en of alle stukken die noodzakelijk zijn om een beslissing te treffen aangaande het recht op uitkeringen en het bedrag ervan werden ingediend.
§ 2. Indien het dossier onvolledig is, zendt het werkloosheidsbureau het dossier terug naar de uitbetalingsinstelling vergezeld van een formulier " terugzending van het dossier " C 51 vermeldend alle ontbrekende stukken en inlichtingen.
Het dossier moet behoorlijk aangevuld op het werkloosheidsbureau toekomen, vergezeld van het formulier C 51, binnen een termijn van één maand ingaand de dag volgend op deze waarop het werkloosheidsbureau het dossier terugzond.
De laatste dag van deze herindieningstermijn mag echter niet gelegen zijn vóór de laatste dag van de termijn bedoeld in artikel 92, § 2.
§ 3. Wanneer de uitbetalingsinstelling onmogelijk het dossier kan vervolledigen binnen de termijn bedoeld in § 2, zendt ze het onvolledig dossier binnen die termijn terug naar het werkloosheidsbureau vergezeld van het bewijs van de redenen van onmogelijkheid.
Wanneer de directeur erkent dat het tijdelijk onmogelijk is het dossier te vervolledigen, zendt hij het opnieuw terug naar de uitbetalingsinstelling en kent hij een bijkomende indieningstermijn van twee maanden toe, ingaande de dag volgend op deze van de terugzending.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat de nodige onderzoekingen heeft laten verrichten.
(Het laattijdig heringediende dossier dat op het werkloosheidsbureau toekomt vóór het einde van de vijfde maand volgend op de in artikel 92 vermelde indieningstermijnen, wordt als tijdig heringediend beschouwd indien de redenen van onmogelijkheid door de directeur worden erkend.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen.) <MB 1999-04-30/34, art. 2, 046; Inwerkingtreding : 01-06-1999>
```

### unemployment-ministerial-decree-1991 p-a184e0c63e53578afa298e08 (context by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
Art. 86bis.
<Opgeheven bij MB 2024-07-09/06, art. 1, 133; Inwerkingtreding : 01-01-2025>
HOOFDSTUK XVII. - Bepalingen ter uitvoering van de artikelen 138, 142 en 147 van het koninklijk besluit, betreffende de uitkeringsaanvraag, de aangifte van een wijzigende gebeurtenis, de bevoegde directeur en de datum vanaf dewelke het recht op uitkeringen wordt toegekend.
```

### unemployment-ministerial-decree-1991 p-deff2d08edc2fe25eacb98e1 (cited by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
Art. 87.De werkloze dient zijn uitkeringsaanvraag in bij zijn uitbetalingsinstelling door middel van één van navermelde formulieren :
1° het " werkloosheidsbewijs - arbeidsbewijs " C 4, dat de werkgever overhandigt aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen;
2° [3 het "werkloosheidsbewijs voor de inactiviteitsuren" C131A-Werknemer vervolledigd met het formulier C131A-Werkgever, in de hypothese vermeld in artikel 133, § 1, 3°, a) van het koninklijk besluit;]3
3° (het formulier "aanvraag om uitkeringen tijdelijke werkloosheid" C 3.2-Werknemer, vervolledigd met het tweede exemplaar van het "bewijs van tijdelijke werkloosheid" C 3.2-Werkgever, in de hypotheses vermeld in artikel 133, § 1, 4° [5 ...]5, van het koninklijk besluit;) <MB 2004-06-22/41, art. 1, 067; Inwerkingtreding : 01-01-2004>
4° (opgeheven) <MB 2004-06-22/41, art. 1, 067; Inwerkingtreding : 01-01-2004>
5° [2 de "persoonlijke werkloosheidsverklaring" C 109, alsmede een "bewijs van aanvang van een tewerkstelling met activeringsuitkeringen bedoeld in artikel 137, § 1, eerste lid, 4°, van het koninklijk besluit;]2
6° de " verklaring van lichamelijke geschiktheid " C 6, die door de verzekeringsinstelling wordt ingevuld voor de uitkeringsgenietende werkloze die arbeidsongeschikt was en opnieuw arbeidsgeschikt verklaard wordt of zichzelf arbeidsgeschikt verklaart;
(7° het "bewijs van jeugdvakantie" C 103 Jeugdvakantie-Werknemer, vervolledigd met het formulier C 103 Jeugdvakantie-Werkgever, in de hypothese vermeld in artikel 133, § 1, 9° van het koninklijk besluit;) <MB 2004-06-22/41, art. 1, 067; Inwerkingtreding : 01-01-2004>
(7°bis. het "bewijs van seniorvakantie" C 103 seniorvakantiewerknemer, vervolledigd met het formulier C 103 seniorvakantiewerkgever, in de hypothese vermeld in artikel 133, § 1, 9°bis van het koninklijk besluit;) <MB 2007-01-30/36, art. 1, 080; Inwerkingtreding : 01-01-2007>
(8° de "persoonlijke werkloosheidsverklaring" C 109, afgelegd door de werkloze die :
a) voorafgaand aan zijn uitkeringsaanvraag niet was tewerkgesteld als loontrekkende;
b) de formulieren bedoeld in de voorgaande nummers niet of niet tijdig kan bekomen (omdat de gegevens in toepassing van artikel 138bis of krachtens artikel 11 van de wet van 15 januari 1990 houdende oprichting en organisatie van een kruispuntbank van de sociale zekerheid door middel van een elektronische techniek werden overgemaakt;) <MB 2003-01-10/34, art. 10, 061; Inwerkingtreding : 01-01-2003>
c) verhuist en de gemeente van de nieuwe (hoofdverblijfplaats) onder een ander werkloosheidsbureau ressorteert; <MB 2003-02-06/38, art. 4, 062; Inwerkingtreding : 01-04-2003>
d) [1 een aanvraag om overbruggings- of inschakelingsuitkeringen indient;]1) <MB 2001-06-14/34, art. 3, 053; Inwerkingtreding : 01-01-2001>
(e) de formulieren bedoeld in de voorgaande nummers niet of niet tijdig kan bekomen om een andere reden dan vermeld in b).) <MB 2003-01-10/34, art. 10, 061; Inwerkingtreding : 01-01-2003>
[4 De indiening van de in het vorige lid bedoelde formulieren is niet vereist indien de verklaringen die deze formulieren dienen te bevatten in toepassing van artikel 138bis door middel van een elektronische techniek worden overgemaakt.]4
[6 Wanneer de werknemer bedoeld in artikel 1, 20°, een formulier indient bedoeld in het eerste lid overeenkomstig artikel 133, § 1, 16°, van het koninklijk besluit, voegt hij bij zijn uitkeringsaanvraag het formulier: "Uitkeringsaanvraag en persoonlijke aangifte van de kunstwerker" waarvan de Rijksdienst het model en de inhoud opstelt na advies van het beheerscomité.]6
----------
(1)<MB 2011-12-28/30, art. 4, 094; Inwerkingtreding : 01-01-2012>
(2)<MB 2015-07-17/07, art. 4, 106; Inwerkingtreding : 01-08-2015. Zie ook art. 5>
```

### unemployment-ministerial-decree-1991 p-d2cc518a98e6765f13913147 (context by lk-ed72e3c0-17ba-4287-8ffe-4640003633c3)

```text
(3)<MB 2014-08-26/05, art. 1, 108; Inwerkingtreding : 01-01-2016>
(4)<MB 2017-01-20/12, art. 1, 112; Inwerkingtreding : 08-02-2017>
(5)<MB 2017-06-14/12, art. 1, 117; Inwerkingtreding : 01-01-2018>
(6)<KB 2022-07-30/10, art. 34, 125; Inwerkingtreding : 01-10-2022>
```

### rva-temporary-unemployment-strike-lockout p-158fb7fe3b415fe337d30236 (context by lk-f207f060-2b46-465a-9788-31e15d8cdb49)

```text
Recht op een supplement?
Uw werknemers kunnen sinds 1 januari 2024 ook nog recht hebben op een bijkomende toeslag van 5 € (niet-geïndexeerd bedrag) voor elke dag die gedekt wordt door een uitkering tijdelijke werkloosheid (wet van 5 november 2023 houdende diverse arbeidsbepalingen (BS 23.11.2023)):
als het brutomaandloon van uw werknemers niet hoger is dan 4.000 € (niet-geïndexeerd bedrag), hebben ze recht op dat supplement vanaf de eerste werkloosheidsdag voor elke dag gedekt door een werkloosheidsuitkering;
als het brutomaandloon van uw werknemers hoger is dan 4.000 € (niet-geïndexeerd bedrag), hebben ze recht op dat supplement vanaf de 27ste dag tijdelijke werkloosheid in hetzelfde kalenderjaar bij dezelfde werkgever.
Voor de telling van de dagen tijdelijke werkloosheid wordt geen rekening gehouden met de dagen tijdelijke werkloosheid wegens overmacht.
Het basisbedrag van 5 € is gekoppeld aan de spilindex van kracht op 1 januari 2024.
Dat supplement compenseert het feit dat het bedrag van de werkloosheidsuitkeringen (met uitzondering van tijdelijke werkloosheid wegens overmacht) sinds 1 januari 2024 60% van het gemiddelde dagloon bedraagt.
U hoeft dat supplement niet te betalen als door een cao bij tijdelijke werkloosheid een percentage van het loon wordt gewaarborgd, waardoor uw werknemers een supplement ontvangen dat ten minste gelijk is aan de bijkomende toeslag.
U moet dat supplement betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van een fonds voor bestaanszekerheid.
Meer informatie over de geïndexeerde bedragen vindt u op de website van de FOD WASO.
```

### rva-temporary-unemployment-strike-lockout p-104bd539ef6d24f38d7d4ef6 (cited by lk-f207f060-2b46-465a-9788-31e15d8cdb49)

```text
Geen geldige schorsing?
In geval van een niet-geldige schorsing bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst.
U moet in dat geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA.
U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen.
Die werkwijze is van toepassing op de ten onrechte betaalde uitkeringen voor de periode sinds 1 juli 2022.
```

### rva-temporary-unemployment-strike-lockout p-589474678eb682f97c5f41f3 (context by lk-f207f060-2b46-465a-9788-31e15d8cdb49)

```text
Gerelateerde inhoud
Tijdelijke werkloosheid - procedure
De elektronische controlekaart eC3.2
```

### rva-infosheet-e21-construction-economic-causes p-4dbb4eea20586f59023f1f6a (context by lk-f207f060-2b46-465a-9788-31e15d8cdb49)

```text
Hebben de arbeiders recht op uitkeringen tijdelijke werkloosheid?
Werknemers die vanaf 01.07.2022 tijdelijk werkloos worden gesteld wegens economische oorzaken, hebben onmiddellijk recht op uitkeringen en moeten niet voldoen aan toelaatbaarheidsvoorwaarden. Dat betekent dat de ze, afhankelijk van hun leeftijd, tijdens een bepaalde periode (referteperiode) die de uitkeringsaanvraag onmiddellijk voorafgaat, niet een bepaald aantal arbeidsdagen in loondienst (wachttijd) moeten bewijzen.
Voor meer info, zie het infoblad werknemers T32 “Heeft u recht op uitkeringen tijdelijke werkloosheid?”
De gebruikelijke vergoedbaarheidsvoorwaarden zijn op hen van toepassing (o. a. arbeidsgeschikt zijn, de voorwaarden voor de uitoefening van een nevenactiviteit ...).
```

### rva-infosheet-e21-construction-economic-causes p-15646291b41d4a0fc3a6de8c (cited by lk-f207f060-2b46-465a-9788-31e15d8cdb49)

```text
Wat indien u werknemers tijdelijk werkloos stelt terwijl er geen sprake is van een geldige schorsing van de uitvoering van hun arbeidsovereenkomst op grond van werkgebrek wegens economische oorzaken?
In dergelijk geval bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst.
U moet in dergelijk geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA.
U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen.
Deze werkwijze is van toepassing op de ten onrechte betaalde uitkeringen die betrekking hebben op de periode vanaf 1 juli 2022.
```

### rva-infosheet-e21-construction-economic-causes p-59f30736457c4763b6ec06b2 (context by lk-f207f060-2b46-465a-9788-31e15d8cdb49)

```text
Wat is het bedrag van de uitkering voor tijdelijke werkloosheid?
In geval van tijdelijke werkloosheid ontvangen de arbeiders een bedrag gelijk aan 60% van hun gemiddeld loon (begrensd tot 3.500,99 euro bruto per maand), en dit ongeacht de gezinstoestand.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Voor de leerlingen beoogd in artikel 1bis van het voormelde KB van 28.11.1969, is het bedrag van de uitkeringen een forfaitair bedrag.
```

### rva-infosheet-e21-construction-economic-causes p-bee40374eae31705453c6eef (context by lk-f207f060-2b46-465a-9788-31e15d8cdb49)

```text
Tijdelijke werkloosheid – bouwsector - werkgebrek op grond van economische oorzaken voor arbeiders
```

### rva-infosheet-e21-construction-economic-causes p-3ea5fb3808ad512fe6d6ee5b (cited by lk-f207f060-2b46-465a-9788-31e15d8cdb49)

```text
Inhoud van deze pagina
E21
Laatste update : 18.03.2025
Snelle toegang
```

### rva-infosheet-e21-construction-economic-causes p-69c96aa6378c10ec3c0517a3 (context by lk-f207f060-2b46-465a-9788-31e15d8cdb49)

```text
Waarom dit infoblad?
Om u te informeren over de te volgen procedure indien u een regeling wil invoeren van tijdelijke werkloosheid wegens werkgebrek om economische redenen voor uw arbeiders in de bouwsector.
De uitgelegde procedure is in het bijzonder gebaseerd op:
het koninklijk besluit van 30.07.2010 tot vaststelling, voor de ondernemingen die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, van de voorwaarden waaronder het gebrek aan werk wegens economische oorzaken de uitvoering van de arbeidsovereenkomst voor werklieden schorst;
```

### social-documents-royal-decree-5-1978 p-b04323817756abfdd55d3f4b (cited by lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d, lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007> De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit.
[1 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-c99ccdd889dd94338146e3a0 (cited by lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d, lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Art. 6quinquies.[1 De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen en het bijhouden van de individuele rekening bedoeld in artikel 4, § 1, van dit besluit voor zover zij, gedurende de periode van tewerkstelling bedoeld in artikel 6ter, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 4, § 1, bedoelde individuele rekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
De werkgevers bedoeld in het eerste lid kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
De documenten bedoeld in het eerste lid, 1° en 2°, kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 20, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 21, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-d7a296d10f012ecd0391c386 (cited by lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d, lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Art. 6sexies.[1 § 1. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van één jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies, eerste lid, 1° en 2°, op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek.
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 4, § 1, bedoelde individuele rekening op te stellen en bij te houden.]1
[2 § 3. Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-ba0f2772ec9c9232b3a3ee76 (cited by lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d, lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-2721b2268f7c34ea0c131f7d (cited by lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d, lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Art. 6bis.<L 2002-08-02/45, art. 110, 010; Inwerkingtreding : 29-08-2002> Worden eveneens beschouwd als sociale documenten waarvan het bijhouden voorgeschreven is door dit besluit :
a) het geschrift bedoeld in artikel 119.4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en opgesteld overeenkomstig de bepalingen van artikel 119.4;
b) het geschrift dat de (beroepsinleverings-overeenkomst) vaststelt bedoeld in artikel 105 van de wet van... en opgesteld overeenkomstig artikel 106 van dezelfde wet. <Erratum, zie B.St. 04.10.2002, p. 45091>
(c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4.)
[1 d) de overeenkomst bedoeld in artikel 7 van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding;]1
[2 e) de overeenkomst bedoeld in artikel 7 van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget.]2 <W 2006-12-27/30, art. 182, 012; Inwerkingtreding : 01-01-2007>
----------
(1)<W 2018-03-30/32, art. 16, 017; Inwerkingtreding : 01-01-2018>
(2)<W 2019-03-17/05, art. 16, 019; Inwerkingtreding : 01-03-2019>
Hoofdstuk IIbis. <Ingevoegd bij W 2002-03-05/30, art. 9; Inwerkingtreding : 01-04-2002> Bijzondere reglementering voor werkgevers die in België werknemers [1 detacheren]1.
----------
(1)<W 2020-06-12/05, art. 12, 020; Inwerkingtreding : 30-07-2020>
```

### social-documents-royal-decree-5-1978 p-8e68d695bc29f708a419597f (cited by lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d, lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Art. 6ter.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgisch grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van dit artikel tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.]1
----------
(1)<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>
```

### social-documents-royal-decree-5-1978 p-dd17952e04340ed04357a556 (context by lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Art. 6. Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
(Dit geschrift moet worden opgesteld overeenkomstig de artikelen 123 en 124 van voornoemde wet van 3 juli 1978.) <W 2003-01-24/33, art. 3, 011; Inwerkingtreding : 01-01-2003>
```

### social-documents-royal-decree-5-1978 p-4eba4fa6ee3364e37106d347 (context by lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Art. 6octies. [1 De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>
Hoofdstuk III. _ Toezicht.
```

### posting-act-royal-decree-2007-04-01 p-c7e51e78cd15db92dabe4ac7 (context by lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Tekst
```

### posting-act-royal-decree-2007-04-01 p-c0aab8adae346513a98dcd85 (cited by lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Artikel 1.[1 De duur van de periode bedoeld in artikel 8, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, in de artikelen 6quater en 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, en in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden.]1
----------
(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-eec3902923ef946b7f38556f (context by lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Art. 2.[1 De werkgevers bedoeld in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en in artikel 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, zijn vrijgesteld van het bezorgen van de vergelijkbare documenten en vertalingen bedoeld in deze artikelen voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.
De werkgevers bedoeld in artikel 7/1, § 3, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, zijn vrijgesteld, gedurende een periode van één jaar, van het bezorgen van de documenten bedoeld in artikel 7/1, §§ 1 en 2, voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.]1
----------
(1)<KB 2017-12-05/05, art. 5, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-4ecc345f54d2e01a2c5b2ae6 (context by lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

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
Dossiernummer : 2007040134
Naar boven
Naar boven
```

### posting-act-royal-decree-2007-04-01 p-b83011f7a531b781f1a895e8 (cited by lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Titel
2007012139
1 APRIL 2007. - [Koninklijk besluit van 1 april 2007 houdende diverse uitvoeringsmaatregelen betreffende de detachering van werknemers in België.] <KB 2017-12-05/05, art. 3, 002; Inwerkingtreding : 01-02-2018>(NOTA : Raadpleging van vroegere versies vanaf 12-04-2007 en tekstbijwerking tot 10-11-2022)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 12 april 2007
Nummer: 2007012139
bladzijde: 20208
Dossiernummer: 2007-04-01/34
Inwerkingtreding : 1 april 2007
Deze tekst wijzigt de volgende tekst:
2002012514
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### posting-act-royal-decree-2007-04-01 p-fcd9c5f373c3c2d67d13a501 (context by lk-7900d094-3693-4679-955c-7bebb1d6eaf1)

```text
Inhoudstafel
```

### social-penal-code-2010 p-2f10b2e8e8d5e642e1c4f0c1 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
§ 4. In afwijking van [4 artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring]4, die
wordt opgelegd door de rechter, eveneens worden toegepast op de roerende goederen en op de onroerende
goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit
artikel of die gediend hebben tot of bestemd waren voor het plegen van deze inbreuk, zelfs wanneer deze
goederen niet behoren tot de eigendom van de overtreder.
----------
(1)<W 2013-02-11/13, art. 16, 009; Inwerkingtreding : 04-03-2013>
(2)<W 2013-02-11/13, art. 34, 009; Inwerkingtreding : 04-03-2013>
(3)<W 2018-05-09/10, art. 3, 034; Inwerkingtreding : 24-12-2018>
(4)<W 2026-03-16/16, art. 39, 073; Inwerkingtreding : 01-09-2026>
Art. 175_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij DDG 2023-03-27/17, art. 106, 061; Inwerkingtreding : 01-07-2023>
Art. 175_WAALS_GEWEST.
<Opgeheven bij DWG 2019-02-28/25, art. 150, 042; Inwerkingtreding : 01-07-2019>
Art. 175_VLAAMS_GEWEST.
Pagina 94 van 130 Copyright Belgisch S taatsblad 10-09-2026
<Opgeheven bij DVR 2016-12-23/67, art. 55, 023; Inwerkingtreding : 01-01-2017>
```

### social-penal-code-2010 p-080bfe5d5561dd63a7104d8e (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 175/1.[1 De buitenlandse werknemers gemachtigd te werken op basis van een specifieke verblijfssituatie
```

### social-penal-code-2010 p-e28083e4864339b59fe43dac (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 9 mei 2018 betreffende de tewerkstelling van buitenlandse onderdanen die zich in een specifieke
verblijfssituatie bevinden, arbeid doen of laten verrichten door een buitenlandse onderdaan die niet is toegelaten
of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in België.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-b26ee2f13237428cbb3bc235 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
§ 7. Met een sanctie van niveau 4 wordt bestraft:
1° de opdrachtgever, buiten het kader van een onderaanneming, wanneer zijn aannemer één van de in
paragraaf 2 bedoelde inbreuken pleegt, indien de opdrachtgever voorafgaand aan de door hem gepleegde
inbreuk, op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van
derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde kennisgeving zijn.
2° de opdrachtgever, binnen het kader van een onderaanneming, wanneer de na zijn aannemer rechtstreeks
of onrechtstreeks komende onderaannemer een in paragraaf 2 bedoelde inbreuk pleegt, indien de
opdrachtgever voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn
aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende
onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde
kennisgeving zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-7259d61187c678bb189301f8 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
§ 8. In afwijking van [2 artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring]2,
die wordt opgelegd door de rechter, eveneens worden toegepast op de roerende goederen en op de
onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een
inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van deze inbreuk, zelfs
wanneer deze goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij W 2018-05-09/10, art. 4, 034; Inwerkingtreding : 24-12-2018>
(2)<W 2026-03-16/16, art. 40, 073; Inwerkingtreding : 11-04-2026>
Afdeling 2. - Uitzendarbeid
```

### social-penal-code-2010 p-7dcf95969f68b56caaf0f8d0 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 176.Uitzendarbeid
```

### social-criminal-law-amendment-act-2026-03-16 p-a6c7165a56aea8639121a0f1 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 39. In artikel 175, § 4, van hetzelfde Wetboek worden de woorden "artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring" vervangen door de woorden "artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring".
```

### social-criminal-law-amendment-act-2026-03-16 p-3dc249a2725f0d541799a702 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 40. In artikel 175/1, § 8, van hetzelfde Wetboek, ingevoegd bij de wet van 9 mei 2018, worden de woorden "artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring" vervangen door de woorden "artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring".
```

### social-criminal-law-amendment-act-2026-03-16 p-16f7053000cdd5533d811b5a (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 41. Artikel 177, § 1, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt vervangen als volgt:
"De inbreuken bedoeld in het eerste lid worden bestraft met de sanctie van niveau 4 wanneer er samenloop is met twee of meerdere inbreuken bedoeld in de artikelen 138, 140 tot 142, 156, 157, 162, tweede lid, 163, tweede lid, 165 tot 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 223, § 1, eerste lid, 1° en 1° /1, of 226.".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### social-criminal-law-amendment-act-2026-03-16 p-621b43109fb78ab91e91603b (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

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
Dossiernummer : 2026031616
Naar boven
Naar boven
```

### social-criminal-law-amendment-act-2026-03-16 p-8e1f8f4f0c2455479839cf89 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Titel
2026002190
16 MAART 2026. - Wet tot wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, van het Sociaal Strafwetboek en van verscheidene bepalingen van het sociaal strafrecht
Bron: Justitie
Publicatie: 1 april 2026
Nummer: 2026002190
bladzijde: 19627
Dossiernummer: 2026-03-16/16
Inwerkingtreding : 1 september 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2005009650 2010009590 2022043127 2024202750 1996012650 2010A09589
```

### social-criminal-law-amendment-act-2026-03-16 p-7cf06b95c45c28833e9e9114 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-9b97025ed96caa27b486549d (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 39. In artikel 175, § 4, van hetzelfde Wetboek worden de woorden "artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring" vervangen door de woorden "artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-c09a79238398da6e5d2ca6f6 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 40. In artikel 175/1, § 8, van hetzelfde Wetboek, ingevoegd bij de wet van 9 mei 2018, worden de woorden "artikel 42, 1°, van het Strafwetboek kan de bijzondere verbeurdverklaring" vervangen door de woorden "artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-922a420d48d23b665acd5022 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 41. Artikel 177, § 1, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt vervangen als volgt:
"De inbreuken bedoeld in het eerste lid worden bestraft met de sanctie van niveau 4 wanneer er samenloop is met twee of meerdere inbreuken bedoeld in de artikelen 138, 140 tot 142, 156, 157, 162, tweede lid, 163, tweede lid, 165 tot 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 223, § 1, eerste lid, 1° en 1° /1, of 226.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-6a49e10e02db9d0186b9bbc5 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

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
Numac : 2026002190
2026002190
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-cadc4fa3dfa0aa4d45863fcf (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Federale Overheidsdienst Justitie
16 MAART 2026. - Wet tot wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, van het Sociaal Strafwetboek en van verscheidene bepalingen van het sociaal strafrecht (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamer van volksvertegenwoordigers heeft aangenomen en Wij bekrachtigen, hetgeen volgt :
HOOFDSTUK 1. - Algemene bepaling
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0bb23cd1cacfc6600a04d000 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-da6e4b6519e4f893e2a7c741 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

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

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-058b79be5daa37c466aee68e (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
(1) Kamer van volksvertegenwoordigers
(www.dekamer.be)
Stukken : 56-1373
Integraal Verslag : 10 maart 2026
```

### social-criminal-law-amendment-act-2026-03-16-gazette-fr p-6dca19d3f9c02c42c6481a61 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 63. Dans l'article 17, 2°, de la même loi, les mots "qu'auteur, coauteur ou complice, en Belgique ou à l'étranger, à une peine principale correctionnelle ou criminelle, même assortie d'un sursis, consistant en un emprisonnement, une amende, une peine de travail, une surveillance électronique ou une probation autonome" sont remplacés par les mots "qu'auteur ou participant à une peine principale visée à l'article 36 du Code pénal, même assortie d'un sursis, consistant en une peine d'emprisonnement, une amende, une peine de travail, une peine de surveillance électronique ou une peine de probation".
CHAPITRE 9. - Entrée en vigueur
```

### social-criminal-law-amendment-act-2026-03-16-gazette-fr p-b42050dde83407abf7153e9a (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 64. Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 et 64 de la présente loi entrent en vigueur le jour de l'entrée en vigueur de la loi du 29 février 2024 introduisant le livre Ier du Code pénal et de la loi du 29 février 2024 introduisant le livre II du Code pénal.
Promulguons la présente loi, ordonnons qu'elle soit revêtue du sceau de l'Etat et publiée par le Moniteur belge.
Donné à Bruxelles, le 16 mars 2026.
PHILIPPE
Par le Roi :
Le Ministre de l'Emploi,
D. CLARINVAL
Le Ministre des Affaires sociales,
F. VANDENBROUCKE
La Ministre de la Justice,
A. VERLINDEN
Le Ministre de la Lutte contre la fraude sociale,
R. BEENDERS
La Ministre des Indépendants,
E. SIMONET
Scellé du sceau de l'Etat :
La Ministre de la Justice,
A. VERLINDEN
_______
Note
```

### social-criminal-law-amendment-act-2026-03-16-gazette-fr p-5af8cbf5fe5f587f85776a44 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
(1) Chambre des représentants
(www.lachambre.be)
Documents : 56-1373
Compte rendu intégral : 10 mars 2026
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-book-2-introduction-act-2024-02-29 p-14a936265b358b337e8dfd43 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 118.
<Opgeheven bij W 2026-03-16/08, art. 126, 006; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Inwerkingtredingsbepaling
```

### criminal-code-book-2-introduction-act-2024-02-29 p-ce2ef0664a868b7435acb04e (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1.
----------
(1)<W 2026-03-30/01, art. 253, 004; Inwerkingtreding : 03-04-2026>
```

### criminal-code-book-2-introduction-act-2024-02-29 p-9bc665e10ac9ddfedf6f95ac (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac, lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3518 (2023-2024) Integraal verslag: 22 februari 2024
```

### chamber-doc-56-1373-001-social-penal-code-bill p-eb3b4d2f89fb2ab8cff84adb (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 39 Art. 39
In artikel 175, § 4, van hetzelfde Wetboek worden Dans l’article 175, § 4, du même Code, les mots
de woorden “artikel 42, 1°, van het Strafwetboek kan “l’article 42, 1°, du Code pénal, la confiscation spéciale”
de bijzondere verbeurdverklaring” vervangen door de sont remplacés par les mots “l’article 53, § 2, alinéa 1er,
woorden “artikel 53, § 2, eerste lid, 1° en 2°, van het 1° et 2°, du Code pénal, la confiscation”.
Strafwetboek kan de verbeurdverklaring”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-ffae6cee12c09f5842d4f6ff (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 40 Art. 40
In artikel 175/1, § 8, van hetzelfde Wetboek, inge- Dans l’article 175/1, § 8, du même Code, inséré par
voegd bij de wet van 9 mei 2018, worden de woorden la loi du 9 mai 2018, les mots “l’article 42, 1°, du Code
“artikel 42, 1°, van het Strafwetboek kan de bijzondere pénal, la confiscation spéciale” sont remplacés par les
verbeurdverklaring” vervangen door de woorden “arti- mots “l’article 53, § 2, alinéa 1er, 1° et 2°, du Code pénal,
kel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek la confiscation”.
kan de verbeurdverklaring”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-41892b541e344a8b71eb9d39 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 41 Art. 41
```

### chamber-doc-56-1373-001-social-penal-code-bill p-f77abb1497df4747c36be76a (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 63 Art. 63
In artikel 17, 2°, van dezelfde wet worden de woorden Dans l’article 17, 2°, de la même loi, les mots “qu’auteur,
“als dader, mededader of medeplichtige, in België of in het coauteur ou complice, en Belgique ou à l’étranger, à une
buitenland, tot een correctionele of criminele hoofdstraf, peine principale correctionnelle ou criminelle, même
zelfs met uitstel, bestaande uit een gevangenisstraf, een assortie d’un sursis, consistant en un emprisonnement,
geldboete, een werkstraf, een elektronisch toezicht of une amende, une peine de travail, une surveillance élec-
een autonome probatie” vervangen door de woorden “als tronique ou une probation autonome” sont remplacés par
dader of deelnemer, in België of in het buitenland, tot een les mots “qu’auteur ou participant à une peine principale
in artikel 36 van het Strafwetboek bedoelde hoofdstraf, visée à l’article 36 du Code pénal, même assortie d’un
zelfs met uitstel, bestaande uit een gevangenisstraf, een sursis, consistant en une peine d’emprisonnement, une
geldboete, een werkstraf, een straf onder elektronisch amende, une peine de travail, une peine de surveillance
toezicht of een probatiestraf”. électronique ou une peine de probation”.
HOOFDSTUK 9 CHAPITRE 9
Inwerkingtreding Entrée en vigueur
```

### chamber-doc-56-1373-001-social-penal-code-bill p-5981529c13b260b829cf4b96 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 64 Art. 64
De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, ,14, 16, 17, 18, Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18,
19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,
55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in 55, 56, 57, 58, 59, 61, 62, 63 et 64 de la présente loi
werking op de dag waarop de wet van 29 februari 2024 tot entrent en vigueur le jour de l’entrée en vigueur de la loi
invoering van boek I van het Strafwetboek en de wet du 29 février 2024 introduisant le livre Ier du Code pénal
van 29 februari 2024 tot invoering van boek II van het et de la loi du 29 février 2024 introduisant le livre II du
Strafwetboek in werking treedt. Code pénal.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 107
Gegeven te Brussel, 14 februari 2026. Donné à Bruxelles, le 14 février 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi:
De minister van Werk, Le ministre de l’Emploi,
David Clarinval David Clarinval
De minister van Sociale Zaken, Le ministre des Affaires sociales,
Frank Vandenbroucke Frank Vandenbroucke
De minister van Justitie, La ministre de la Justice,
Annelies Verlinden Annelies Verlinden
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b32e55337e0d5bc673244098 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
De minister van Socialefraudebestrijding, Le ministre de la Lutte contre la fraude sociale,
Rob Beenders Rob Beenders
De minister van Zelfstandigen, La ministre des Indépendants,
Eléonore Simonet Eléonore Simonet
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
108 DOC 56 1373/001
COÖRDINATIE VAN DE ARTIKELEN
Basistekst Tekst aangepast aan het wetsontwerp
Hoofdstuk 2 – Wijziging van de wet van 5 maart 1952 betreffende de opdécimes op de
strafrechtelijke geldboeten
```

### chamber-doc-56-1373-001-social-penal-code-bill p-93a52ff3e41fc4de4ab74d4c (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 39 Art. 39
Dit artikel wijzigt artikel 175, § 4, van het Sociaal Cet article modifie l’article 175, § 4, du Code pénal
Strafwetboek. social.
Met het nieuwe Strafwetboek moeten bepaalde begrip- Avec le nouveau Code pénal, certaines notions doivent
pen worden aangepast. Het Strafwetboek verwijst niet être adaptées. Le Code pénal ne fait plus référence à
langer naar bijzondere verbeurdverklaring, maar alleen la confiscation spéciale mais uniquement la confisca-
nog naar verbeurdverklaring. De term “bijzondere” moet tion. Il convient d’abroger le terme “spéciale”. Pour le
worden geschrapt. Voor het overige moet hier worden surplus, il y a lieu de reprendre ici le commentaire relatif
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 39
verwezen naar de toelichting betreffende de numme- à la numérotation du nouveau Code pénal développé à
ring van het nieuwe Strafwetboek bij artikel 9 van het l’article 9 du projet de loi.
wetsontwerp.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9150a26dcc0ea1e74492e740 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 40 Art. 40
Dit artikel wijzigt artikel 175/1, § 8, van het Sociaal Cet article modifie l’article 175/1, § 8, du Code pénal
Strafwetboek. social.
Hier wordt verwezen naar de toelichting bij arti- Ici, il est renvoyé au commentaire repris sous l’ar-
kel 39 van het wetsontwerp. ticle 39 du projet de loi.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-55cceee9ef6c832f5df1914d (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 41 Art. 41
Dit artikel beoogt de inhoud van artikel 177, § 1, Cet article vise à remplacer le contenu de l’article 177,
tweede lid, van het Sociaal Strafwetboek te vervangen § 1er, alinéa 2, du Code pénal social pour y faire réfé-
door een verwijzing naar de inbreuk van onwettige ter- rence à l’infraction de mise à disposition illégale en
beschikkingstelling in geval van samenloop met andere cas de concours avec d’autres infractions qui n’est pas
inbreuken die, niet in de huidige versie wordt vermeld, mentionnée dans la version actuelle, pour y ajouter la
om de verwijzing naar artikel 162, tweede lid, van het mention de l’article 162, aliéna 2, du Code pénal social
Sociaal Strafwetboek toe te voegen en om de verwijzing et pour y remplacer la référence à l’article 233, § 1er,
naar artikel 233, § 1, 1°, van het Sociaal Strafwetboek 1°, du Code pénal social par celle à l’article 223, § 1er,
te vervangen door een verwijzing naar artikel 223, § 1, alinéa 1er, 1° et 1°/1.
lid 1, 1°.
Het betreft aanbevelingen van de Adviesraad van Il s’agit de recommandations émises par le Conseil
het sociaal strafrecht in zijn advies nr. 2025/001 van consultatif du droit pénal social dans son avis n° 2025/001
29 april 2025, dat op eigen initiatief werd uitgebracht, du 29 avril 2025 rendu d’initiative concernant des modi-
betreffende de noodzakelijk door te voeren wijzigin- fications nécessaires à apporter au droit pénal social à
gen in het sociaal strafrecht als gevolg van eerdere la suite de modifications législatives antérieures.
wetswijzigingen.
Het tweede lid werd ingevoegd in artikel 177, § 1, van L’alinéa 2 a été inséré dans l’article 177, § 1er, du Code
het Sociaal Strafwetboek dat inbreuken inzake terbeschik- pénal social qui punit les infractions en matière de mise
kingstelling bestraft, door de wet van 15 mei 2024 hou- à disposition, par la loi du 15 mai 2024 modifiant le droit
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4de691d1154f36a30910883b (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
cember 2023 over het voorontwerp van wet tot aan- du 19 décembre 2023 sur l’avant-projet de loi complétant et
vulling en wijziging van het Sociaal Strafwetboek en modifiant le Code pénal social et diverses dispositions de
diverse bepalingen van sociaal strafrecht als door droit pénal social que par le Conseil consultatif du droit pé-
de Adviesraad van het sociaal strafrecht in zijn ad- nal social dans son avis n° 2025/001 du 29 avril 2025 ren-
vies nr. 2025/001 van 29 april 2025, dat op eigen initiatief du d’initiative concernant des modifications nécessaires à
werd uitgebracht, betreffende de noodzakelijk door te apporter au droit pénal social à la suite de modifications
voeren wijzigingen in het sociaal strafrecht als gevolg législatives antérieures.
van eerdere wetswijzigingen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 25) van de Raad van State worden (point 25) du Conseil d’État, les mots “het eerste lid” dans
de woorden “het eerste lid” vervangen door de woorden le texte en néerlandais sont remplacés par les mots “het
“het derde lid” in de bepaling onder 2°. derde lid” dans le texte néerlandais du 2° de cet article.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-a2462e3c84ca472e6c18716a (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 63 Art. 63
Dit artikel wijzigt artikel 17, 2°, van dezelfde wet Cet article modifie l’article 17, 2°, de la même loi
van 3 mei 2024 om deze bepaling in overeenstemming te du 3 mai 2024 pour mettre en concordance cette dispo-
brengen met de nieuwe begrippen van het Strafwetboek. sition avec les nouvelles notions du Code pénal.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
50 DOC 56 1373/001
Het gaat om een aanbeveling die door de Adviesraad Il s’agit d’une recommandation qui a été émise par
van het sociaal strafrecht werd uitgebracht in zijn ad- le Conseil consultatif du droit pénal social dans son
vies 2025/008 van 19 juni 2025 met betrekking tot dit avis 2025/008 du 19 juin 2025 relatif à ce projet de loi.
wetsontwerp.
HOOFDSTUK 9 CHAPITRE 9
Inwerkingtreding Entrée en vigueur
```

### chamber-doc-56-1373-001-social-penal-code-bill p-87409514cfd67d4856253dd1 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 64 Art. 64
Dit artikel bepaalt de inwerkingtreding van bepaalde Cet article fixe l’entrée en vigueur de certaines dis-
bepalingen van dit wetsontwerp van wet. Het lijkt op- positions du projet de loi. Il apparaît opportun que les
portuun dat de bepalingen tot wijziging van de wet dispositions modifiant la loi du 5 mars 1952 relative aux
van 5 maart 1952 betreffende de opdecimes op de décimes additionnels sur les amendes pénales, ainsi que
strafrechtelijke geldboeten, alsook de bepalingen tot celles adaptant le Code pénal social aux principes du
aanpassing van het Sociaal Strafwetboek aan de be- nouveau Code pénal, entrent en vigueur concomitam-
ginselen van het nieuwe Strafwetboek, gelijktijdig in ment à la loi du 29 février 2024 introduisant le livre Ier
werking treden met de wet van 29 februari 2024 tot du Code pénal et à la loi du 29 février 2024 introduisant
invoering van boek I van het Strafwetboek en met de le livre II du Code pénal.
wet van 29 februari 2024 tot invoering van boek II van
het Strafwetboek.
De synchronisatie van de inwerkingtreding van deze La synchronisation de l’entrée en vigueur de ces
wijzigingen zorgt voor consistentie en rechtszekerheid modifications assure cohérence et sécurité juridique
en vergemakkelijkt tegelijkertijd de praktische toepas- tout en facilitant l’application pratique des nouvelles
sing van de nieuwe bepalingen. dispositions.
De minister van Werk, Le ministre de l’Emploi,
David Clarinval David Clarinval
De minister van Sociale Zaken, Le ministre des Affaires sociales,
Frank Vandenbroucke Frank Vandenbroucke
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8eabb8f56e0a34714ade81a6 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
De minister van Justitie, La ministre de la Justice,
Annelies Verlinden Annelies Verlinden
De minister van Socialefraudebestrijding, Le ministre de la Lutte contre la fraude sociale,
Rob Beenders Rob Beenders
De minister van Zelfstandigen, La ministre des Indépendants,
Eléonore Simonet Eléonore Simonet
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 51
VOORONTWERP VAN WET AVANT-PROJET DE LOI
onderworpen aan het advies van de Raad van State soumis à l’avis du Conseil d’État
Voorontwerp van wet tot wijziging van de wet Avant-projet de loi modifiant la loi
van 5 maart 1952 betreffende de opdécimes du 5 mars 1952 relative aux décimes additionnels
op de strafrechtelijke geldboeten, sur les amendes pénales, le code pénal social et
van het sociaal strafwetboek en diverses dispositions
verscheidene bepalingen van sociaal strafrecht de droit pénal social
Hoofdstuk 1 - Algemene bepaling Chapitre 1er - Disposition générale
```

### chamber-doc-56-1373-002-social-penal-code-report p-5b343692eb316e53cad31e55 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 24 tot 34 Art. 24 à 34
Over deze artikelen worden geen opmerkingen Ces articles n’appellent aucun commentaire.
gemaakt.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
28 DOC 56 1373/002
Artikelen 24 tot 34 worden aangenomen met 12 stem- Les articles 24 à 34 sont adoptés par 12 voix contre 1.
men tegen 1.
```

### chamber-doc-56-1373-002-social-penal-code-report p-a50be700ab1cb0f7ee5a9947 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art 35 tot 44 Art. 35 à 44
Over deze artikelen worden geen opmerkingen Ces articles n’appellent aucun commentaire.
gemaakt.
Artikelen 35 tot 44 worden aangenomen met 12 stem- Les articles 35 à 44 sont adoptés par 12 voix et
men en 1 onthouding. 1 abstention.
```

### chamber-doc-56-1373-002-social-penal-code-report p-f9e74c2d81c3275faa7d35f9 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 45 tot 64 Art. 45 à 64
Over deze artikelen worden geen opmerkingen Ces articles n’appellent aucun commentaire.
gemaakt.
Artikeles 45 tot 64 wordt eenparig aangenomen. Les articles 45 à 64 sont adoptés à l’unanimité.
* *
* * * *
Het gehele wetsontwerp wordt bij naamstemming L’ensemble du projet de loi a été adopté, par vote
aangenomen met 9 stemmen en 4 onthoudingen. nominatif, par 9 voix et 4 abstentions.
Resultaat van de naamstemming: Vote nominatif:
Hebben voorgestemd: Ont voté pour:
N-VA: Wouter Raskin, Eva Demesmaeker, Katrijn N-VA: Wouter Raskin, Eva Demesmaeker, Katrijn
Van Riet; Van Riet;
MR: Denis Ducarme, Pierre Jadoul; MR: Denis Ducarme, Pierre Jadoul;
Les Engagés: Anne Pirson, Isabelle Hansez; Les Engagés: Anne Pirson, Isabelle Hansez;
Vooruit: Anja Vanrobaeys; Vooruit: Anja Vanrobaeys;
cd&v: Nahima Lanjri. cd&v: Nahima Lanjri.
Hebben zich onthouden: Se sont abstenus:
VB: Kurt Moons, Ellen Samyn; VB: Kurt Moons, Ellen Samyn;
PS: Khalil Aouasti; PS: Khalil Aouasti;
PVDA-PTB: Robin Tonniau. PVDA-PTB: Robin Tonniau.
```

### chamber-doc-56-1373-002-social-penal-code-report p-2a7d89f8ab36a64229a39271 (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Heeft tegengestemd: nihil. A voté contre: nihil.
De rapporteur, De voorzitter, Le rapporteur, Le président,
Khalil Aouasti Denis Ducarme Khalil Aouasti Denis Ducarme
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
Centrale drukkerij - Imprimerie centrale
```

### chamber-doc-56-1373-003-social-penal-code-text-adopted p-8c9f63e75bb62e812f2cec5b (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 63 Art. 63
In artikel 17, 2°, van dezelfde wet worden de woorden Dans l’article 17, 2°, de la même loi, les mots “qu’auteur,
“als dader, mededader of medeplichtige, in België of in het coauteur ou complice, en Belgique ou à l’étranger, à une
buitenland, tot een correctionele of criminele hoofdstraf, peine principale correctionnelle ou criminelle, même
zelfs met uitstel, bestaande uit een gevangenisstraf, een assortie d’un sursis, consistant en un emprisonnement,
geldboete, een werkstraf, een elektronisch toezicht of une amende, une peine de travail, une surveillance élec-
een autonome probatie” vervangen door de woorden “als tronique ou une probation autonome” sont remplacés par
dader of deelnemer, in België of in het buitenland, tot een les mots “qu’auteur ou participant à une peine principale
in artikel 36 van het Strafwetboek bedoelde hoofdstraf, visée à l’article 36 du Code pénal, même assortie d’un
zelfs met uitstel, bestaande uit een gevangenisstraf, een sursis, consistant en une peine d’emprisonnement, une
geldboete, een werkstraf, een straf onder elektronisch amende, une peine de travail, une peine de surveillance
toezicht of een probatiestraf”. électronique ou une peine de probation”.
HOOFDSTUK 9 CHAPITRE 9
Inwerkingtreding Entrée en vigueur
```

### chamber-doc-56-1373-003-social-penal-code-text-adopted p-5b3e9fb3204eae90b121b252 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
Art. 64 Art. 64
De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, ,14, 16, 17, 18, Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18,
19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,
55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in 55, 56, 57, 58, 59, 61, 62, 63 et 64 de la présente loi
werking op de dag waarop de wet van 29 februari 2024 tot entrent en vigueur le jour de l’entrée en vigueur de la loi
invoering van boek I van het Strafwetboek en de wet du 29 février 2024 introduisant le livre Ier du Code pénal
van 29 februari 2024 tot invoering van boek II van het et de la loi du 29 février 2024 introduisant le livre II du
Strafwetboek in werking treedt. Code pénal.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
Centrale drukkerij - Imprimerie centrale
```

### chamber-doc-56-1373-004-social-penal-code-text-plenary p-12fb34c15d2f400d87943b06 (cited by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
DOC 56 1373/004 DOC 56 1373/004
Belgische Kamer van Chambre des représentants
volksvertegenwoordigers de Belgique
12 maart 2026 12 mars 2026
WETSONTWERP PROJET DE LOI
tot wijziging van de wet van 5 maart 1952 modifiant la loi du 5 mars 1952
betreffende de opdécimes relative aux décimes additionnels
op de strafrechtelijke geldboeten, sur les amendes pénales,
van het Sociaal Strafwetboek en le Code pénal social et
van verscheidene bepalingen diverses dispositions
van het sociaal strafrecht de droit pénal social
Tekst aangenomen Texte adopté
door de plenaire vergadering par la séance plénière
en aan de Koning et soumis
ter bekrachtiging voorgelegd à la sanction royale
De tekst aangenomen door de plenaire vergadering Le texte adopté par la séance plénière est identique
is dezelfde als de tekst aangenomen door de commissie au texte adopté en commission (DOC 56 1373/003).
(DOC 56 1373/003).
Brussel, 12 maart 2026. Bruxelles, le 12 mars 2026.
De voorzitter van de Kamer Le président de la Chambre
```

### chamber-doc-56-1373-004-social-penal-code-text-plenary p-712237b4291288ef03dd4b0e (context by lk-08d5c510-3240-4c45-9283-a1fc1e33abac)

```text
van volksvertegenwoordigers, des représentants,
Peter De Roover
De griffier van de Kamer La greffière de la Chambre
van volksvertegenwoordigers, des représentants,
Nicole Marquet
KAMER VAN VOLKSVERTEGENWOORDIGERS CHAMBRE DES REPRÉSENTANTS
Stukken: Documents:
Doc 56 1373/ (2025/2026): Doc 56 1373/ (2025/2026):
001: Wetsontwerp. 001: Projet de loi.
002: Verslag. 002: Rapport.
003: Tekst aangenomen door de commissie. 003: Texte adopté par la commission.
004: Tekst aangenomen door de plenaire vergadering en aan 004: Texte adopté par la séance plénière
de Koning ter bekrachtiging voorgelegd. et soumis à la sanction royale.
Zie ook: Voir aussi:
Integraal verslag: Compte rendu intégral:
12 maart 2026. 12 mars 2026.
03306
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
Centrale drukkerij - Imprimerie centrale
```

### subcontracting-act-2024-05-15 p-36af735a326828024168b48d (context by lk-10096441-f577-4486-884b-4d409f9979d0)

```text
Art. 144. Dit hoofdstuk voorziet in de gedeeltelijke omzetting van richtlijn 2014/67/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake de handhaving van richtlijn 96/71/EG betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot wijziging van verordening (EU) nr. 1024/2012 betreffende de administratieve samenwerking via het informatiesysteem interne markt ("de IMI-verordening").
Afdeling 2. - Definities en finaliteit
```

### subcontracting-act-2024-05-15 p-b027beb45f66606282ccf8f9 (cited by lk-10096441-f577-4486-884b-4d409f9979d0, lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Art. 145. Voor de toepassing van de afdelingen 1 tot en met 4 en 7 wordt verstaan onder:
1° werkzaamheden in de bouwsector: de werken bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° werkzaamheden van de vleesnijverheid: de werken of diensten bedoeld in artikel 2 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
3° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
4° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
5° aannemer: eenieder die zich rechtstreeks ten opzichte van een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
6° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
7° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
8° loon dat verschuldigd is: het loon in de zin van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers dat aan de werknemer verschuldigd is, maar dat nog niet betaald werd, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft als gevolg van de verbreking van zijn arbeidsovereenkomst.
Afdeling 3. - Toepassingsgebied
```

### subcontracting-act-2024-05-15 p-38f234a328878d70ad2fee58 (cited by lk-10096441-f577-4486-884b-4d409f9979d0, lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Art. 146. Behoudens uitdrukkelijke afwijking zijn afdelingen 1 tot en met 4 en 7 van toepassing op de werkzaamheden in de bouw, werkzaamheden van de vleesnijverheid en de werkzaamheden in de verhuissector.
Afdeling 4. - Organisatie van de onderaannemingsketen
```

### subcontracting-act-2024-05-15 p-857c53215628b15fc99051c0 (cited by lk-10096441-f577-4486-884b-4d409f9979d0, lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Art. 147. Het is verboden voor een onderaannemer om het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming te geven. Het is eveneens verboden voor een onderaannemer om alleen de coördinatie van de uitvoering van de overeenkomst te behouden.
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (context by lk-10096441-f577-4486-884b-4d409f9979d0, lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (cited by lk-10096441-f577-4486-884b-4d409f9979d0, lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### subcontracting-act-2024-05-15 p-9a25c46745d5a60d99ad4dde (context by lk-10096441-f577-4486-884b-4d409f9979d0, lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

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

### royal-decree-2025-01-07 p-00c25704f93a706c810cdb25 (context by lk-10096441-f577-4486-884b-4d409f9979d0, lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Tekst
```

### royal-decree-2025-01-07 p-c20d14a74ea2b2e79072aef6 (cited by lk-10096441-f577-4486-884b-4d409f9979d0, lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Artikel 1. De afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen treden in werking op 1 januari 2025.
```

### royal-decree-2025-01-07 p-162bd84b2a99c246195ab049 (context by lk-10096441-f577-4486-884b-4d409f9979d0, lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Art. 2. De minister bevoegd voor Economie en Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-2025-01-07 p-aef796879f9b9530695d0e9b (context by lk-10096441-f577-4486-884b-4d409f9979d0, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6)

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
Dossiernummer : 2025010701
Naar boven
Naar boven
```

### royal-decree-2025-01-07 p-d1838051f4241ed88cee25ed (cited by lk-10096441-f577-4486-884b-4d409f9979d0, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6)

```text
Titel
2024206073
7 JANUARI 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
Publicatie: 13 januari 2025
Nummer: 2024206073
bladzijde: 2392
Dossiernummer: 2025-01-07/01
Inwerkingtreding :
1 januari 2025
23 januari 2025
Deze tekst wijzigt de volgende tekst:
2024202958
```

### royal-decree-2025-01-07 p-892db8fa570f4e87f7cea2b1 (context by lk-10096441-f577-4486-884b-4d409f9979d0, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6)

```text
Inhoudstafel
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-10096441-f577-4486-884b-4d409f9979d0, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6)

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

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (context by lk-10096441-f577-4486-884b-4d409f9979d0, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6)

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

### subcontracting-act-2024-05-15 p-f90357a240feb9a697e80500 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 50. In hetzelfde Wetboek wordt een artikel 107/1 ingevoegd, luidende:
"Art. 107/1. De uitsluiting om deel te nemen aan overheidsopdrachten of concessies
Voor de inbreuken van niveau 3 en 4, kan de uitsluiting van het recht in te schrijven voor overheidsopdrachten of om concessies te verkrijgen door de rechter worden uitgesproken, gedurende een periode van drie jaar tot ten hoogste vijf jaar, wanneer de dader veroordeeld werd uit hoofde van een van deze inbreuken behalve in de bij wet bepaalde gevallen.
De duur van de in toepassing van de in het eerste lid opgelegde straf loopt vanaf de dag waarop de veroordeelde zijn straf zal uitgezeten hebben of zijn straf zal verjaard zijn, en, als hij voorwaardelijk vrijgelaten werd, vanaf de dag van zijn vrijlating voor zover deze niet herroepen werd.
De kandidaat of de inschrijver kan het bewijs leveren dat hij maatregelen genomen heeft om zijn betrouwbaarheid aan te tonen, meer bepaald door aan te tonen dat hij in voorkomend geval een vergoeding heeft betaald tot herstel van de schade die door de strafrechtelijke inbreuk veroorzaakt werd, dat hij de feiten of de omstandigheden volledig opgehelderd heeft en actief met de met het onderzoek belaste overheden samengewerkt heeft, en dat hij concrete maatregelen genomen heeft om zijn situatie te regulariseren en om een nieuwe strafrechtelijke inbreuk te voorkomen.
Rekening houdend met de ernst en de specifieke omstandigheden van de strafrechtelijke inbreuk, evalueert de rechter deze maatregelen vooraleer de in het eerste lid bedoelde straf uit te spreken.".
```

### subcontracting-act-2024-05-15 p-bbb69e75b577cf817e218838 (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 51. Artikel 108 van hetzelfde Wetboek wordt vervangen als volgt:
"Bij herhaling binnen de drie jaar die volgen op een veroordeling voor een inbreuk op de bepalingen van boek 2, kan de strafrechtelijke geldboete op het dubbele van het maximum worden gebracht.
Hoofdstuk V. van boek 1 van het Strafwetboek is niet van toepassing op de inbreuken bedoeld in boek 2.".
```

### subcontracting-act-2024-05-15 p-4722bc9e6b2f524601f93cf3 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 52. In hetzelfde Wetboek wordt een artikel 110/1 ingevoegd, luidende:
"Art. 110/1. Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij wetens en willens gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze van de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-1ba7c41e12abbb8a7c11883f (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 27. In artikel 107/1 van hetzelfde Wetboek wordt het tweede lid vervangen als volgt:
"De uitsluiting om deel te nemen aan overheidsopdrachten of concessies gaat in vanaf de dag waarop de veroordeling in kracht van gewijsde is getreden. De termijn wordt evenwel verlengd met de tijd gedurende dewelke de gevangenisstraf wordt uitgevoerd, met uitzondering van de periode gedurende dewelke de straf wordt uitgevoerd onder de modaliteit van het elektronisch toezicht en de periodes van voorwaardelijke of voorlopige invrijheidstelling.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-4487473a17b66845bb92f018 (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 28. In artikel 108, tweede lid, van hetzelfde Wetboek, vervangen bij de wet van 15 mei 2024, worden de woorden "Hoofdstuk V. van Boek 1" vervangen door de woorden "Artikel 60".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-9e088ac70d18909fec5a1777 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 29. Artikel 109 van hetzelfde Wetboek wordt opgeheven.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-37d837a71c6bbad22eba5f70 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 59. Sluiting van de inrichting
In de bij wet bepaalde gevallen kan de rechter de definitieve gehele of gedeeltelijke sluiting bevelen van de inrichting van de veroordeelde, met uitzondering van de inrichtingen waar werkzaamheden worden verricht die behoren tot een opdracht van openbare dienstverlening. De sluiting van de inrichting houdt het verbod in hierin enige activiteit uit te oefenen gelijkaardig aan die naar aanleiding waarvan het misdrijf werd gepleegd. De sluiting gaat in vanaf de dag waarop de veroordeling in kracht van gewijsde is getreden. Bij gebreke aan vrijwillige sluiting gebeurt deze op initiatief van het openbaar ministerie op kosten van de veroordeelde.
Afdeling 11. Straftoemeting
```

### criminal-code-book-1-introduction-act-2024-02-29 p-ed36bb1af3f5528a55d74794 (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 60.Herhaling
Indien de dader wordt vervolgd voor een misdrijf waarop door de wet een straf van niveau 1, 2, 3, 4, 5 of 6 is gesteld, kan deze straf worden verhoogd naar een straf van het onmiddellijk hogere niveau indien op het ogenblik van het plegen van het misdrijf nog geen vijf jaren verlopen waren te rekenen vanaf de dag waarop een vorige veroordeling in kracht van gewijsde is getreden. De termijn van vijf jaar wordt evenwel verlengd met de tijd waarin de gevangenisstraf of behandeling onder vrijheidsberoving wordt uitgevoerd, met uitzondering van de periode gedurende dewelke de straf wordt uitgevoerd onder de modaliteit van het elektronisch toezicht en de periodes van voorwaardelijke of voorlopige invrijheidstelling.
Indien de dader wordt vervolgd voor een misdrijf waarop door de wet een straf van niveau 7 is gesteld en de dader reeds eerder werd veroordeeld tot een straf van niveau 7 of 8, wordt de minimumstraf gebracht op een gevangenisstraf van tweeëntwintig jaar of een behandeling onder vrijheidsberoving van zeventien jaar.
(NOTA : bij arrest nr. 14/2026 van 29-01-2026 (AGH 2026-01-29/09, art. 1; Inwerkingtreding : 28-03-2024, B.St. 27-03-2026, p. 18839), heeft het Grondwettelijk Hof dit artikel vernietigd)
```

### criminal-code-book-1-introduction-act-2024-02-29 p-b6b6da9c5cf796acd52561f6 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 61. Eendaadse samenloop
Wanneer eenzelfde feit verscheidene misdrijven oplevert, wordt de hoofdstraf opgelegd binnen het zwaarste strafniveau. De bijkomende straffen worden cumulatief opgelegd binnen de grenzen bepaald door de wet.
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-395fbfc139c38c2a6c2e9791 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-ac77a407bfbb15bc1b8b2e39 (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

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

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-7cee2da824e3d15a3b196ba7 (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-6affd06ea4fa7f4a96ac1e8f (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 22. In artikel 101/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, worden de woorden "geldboete van minimum vijfhonderd euro" vervangen door de woorden "geldboete van minimum 4000 euro" en de woorden "met als maximum tweeduizend euro" vervangen door de woorden "met als maximum 16.000 euro".
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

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

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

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

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-8b17d2484ae1045d3b5bdad1 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-76e0edef65b72959877512c9 (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-218d4803b037c7e835eeeef3 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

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

### subcontracting-act-2024-05-15 p-70b20d3fbbe2e189be1bd630 (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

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

### subcontracting-act-2024-05-15 p-1c1034a374b5e7dd7bf7ee48 (cited by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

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

### subcontracting-act-2024-05-15 p-c4b939e401c34ba675154bfe (context by lk-3fdbe3de-5f4b-4d85-9808-9691dbb646c0)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### subcontracting-act-2024-05-15 p-8b51738e74d33f34f98df983 (cited by lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-e664fe26-1f00-492b-8355-15b65f8a2cb6, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Art. 148. Voor de werkzaamheden in de verhuissector, die uitgevoerd worden in opdracht van de opdrachtgever, mag de onderaannemingsketen uit niet meer dan drie niveaus bestaan, te weten de rechtstreekse onderaannemer van de aannemer, de onderaannemer van het tweede niveau en de onderaannemer van het derde niveau.
Elke onderaannemer die een deel van de uitvoering van de overeenkomst die hij met zijn eigen medecontractant heeft gesloten, in onderaanneming geeft, moet zijn eigen onderaannemer(s) schriftelijk op de hoogte brengen van het niveau waarop hij zich in de onderaannemingsketen bevindt.
De Koning bepaalt, na advies van het bevoegde paritaire comité of paritaire subcomité, de situaties waarin een bijkomend niveau van onderaanneming mogelijk is.
De Koning kan, na advies van de bevoegde paritaire comité of paritaire subcomité, het aantal niveaus van de onderaannemingsketen nog verder beperken.
Worden niet beschouwd als onderaannemers voor de toepassing van dit artikel:
1° de partijen in een combinatie zonder rechtspersoonlijkheid, met inbegrip van de tijdelijke maatschap;
2° de organismen of instellingen die controle of certificatie uitvoeren;
3° uitzendkantoren in de zin van wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Afdeling 5. - Wijzigingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers
```

### subcontracting-act-2024-05-15 p-c5ea62a9a9e6f17dd3935988 (context by lk-4c2cd3bf-aef0-4848-892e-e2e00d2443e4, lk-ec13aac1-3100-4b87-9f74-b159bee0cd16)

```text
Art. 149. In hoofdstuk VI/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt tussen afdeling 1/1 en afdeling 2 een afdeling 1/2 ingevoegd, luidende: "Afdeling 1/2. Bijzondere regeling die uitsluitend betrekking heeft op de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (cited by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Art. 7. § 1. Dit besluit treedt in werking op 1 januari 2025.
§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° de werknemer is tewerkgesteld bij een werkgever die bij het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening, bevoegd voor de plaats waar de maatschappelijke zetel van de onderneming is gevestigd, door middel van een formulier, waarvan de inhoud door deze Rijksdienst wordt bepaald, een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;
2° de in 1° bedoelde aanvraag moet op het werkloosheidsbureau toekomen uiterlijk de eerste dag gelegen na 31 december 2024 waarop de uitvoering van een arbeidsovereenkomst van een door de werkgever tewerkgestelde werknemer wordt geschorst in toepassing van de artikelen 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de werkgever heeft de werknemers van het verrichten van deze aanvraag ingelicht.
De directeur van het werkloosheidsbureau beoordeelt de aanvraag, inzonderheid rekening houdend met het door de werkgever leveren van voldoende inspanningen in de begeleiding van de werknemers in het gebruik van de toepassing om de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 op elektronische wijze te vervullen.
De aanvraag kan worden toegestaan voor de maand waarin zich de eerste dag van tijdelijke werkloosheid bevindt en de twee daaropvolgende maanden en is hernieuwbaar na een nieuwe aanvraag door de werkgever.
§ 3. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers voor de tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, te kennen gegeven dat hij in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 wenst te vervullen door het gebruik van een papieren controlekaart;
2° Uiterlijk op de dertigste dag van de maand volgend op de maand waarin de werknemer na 31 december 2024 voor het eerst tijdelijk werkloos werd gesteld, deelt de werknemer met een formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, aan zijn uitbetalingsinstelling en aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening bevoegd voor zijn woonplaats mee dat hij aan zijn werkgever te kennen heeft gegeven in geval van tijdelijke werkloosheid voor het vervullen van de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 gebruik te willen maken van een papieren controlekaart;
3° De werknemer heeft in toepassing van artikel 71ter, § 1, tweede lid, het voormelde koninklijk besluit van 25 november 1991 als tijdelijk werkloze nog geen keuze gemaakt voor het gebruik van een elektronische techniek.
Indien de voormelde voorwaarden zijn vervuld, wordt aan de werknemer toegestaan om voor de maand waarin de eerste dag van tijdelijke werkloosheid na 31 december 2024 is gelegen en de twee daaropvolgende maanden de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te vervullen door middel van een papieren controlekaart.
De werknemer die zijn werkgever daarvan in kennis heeft gesteld kan uiterlijk op de dertigste dag van de maand volgend op de maand waarin hij na afloop van de periode van toelating voor het eerst tijdelijk werkloos werd gesteld onder dezelfde modaliteiten een aanvraag tot verlenging van de toelating indienen.
Indien de voorwaarden vermeld in het eerste lid, 1° tot 3°, niet zijn vervuld en voor zover paragraaf 2 niet van toepassing is, deelt de Rijksdienst voor Arbeidsvoorziening aan de werknemer en aan de werkgever mee dat deze laatste er vanaf de maand volgend op deze mededeling in geval van tijdelijke werkloosheid niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren.
§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-61292c06fad2226bc6f4697f (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Artikel 1. In artikel 71 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, gewijzigd bij de koninklijk besluiten van 3 mei 1999, 6 februari 2003, 5 maart 2006, 31 mei 2009, 1 juli 2014 en 12 juli 2016, worden de volgende wijzigingen aangebracht:
1° tussen het tweede en het derde lid wordt een nieuw lid ingevoegd, dat luidt als volgt:
"De bepalingen van het eerste lid, 1° en 5°, zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter.";
2° in het derde lid, dat het vierde lid wordt, wordt tussen de woorden "vermelde" en "verplichtingen" het woord "toepasselijke" ingevoegd;
3° het vijfde lid wordt opgeheven;
4° in het zesde lid worden de woorden "derde en vierde" telkens vervangen door de woorden "vierde en vijfde".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-a207500da48dcebe32b0579d (cited by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Art. 2. In artikel 71ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij de koninklijke besluiten van 12 juli 2016 en 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, derde lid, wordt het woord "volledig" ingevoegd tussen de woorden "de" en "werkloze" en worden de woorden "Een volledige herroeping is niet mogelijk in de situatie bedoeld in artikel 71ter, § 4, eerste lid, 1°." geschrapt;
2° in paragraaf 3 worden in het eerste en in het tweede lid de woorden ", een telefaxbericht" geschrapt;
3° paragraaf 4 wordt vervangen als volgt:
" § 4. De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ad82bdd618fcca0120e2e2fd (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Art. 3. In artikel 137 van hetzelfde besluit, laatst gewijzigd bij het besluit van 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid de bepaling onder 2°, a) opgeheven;
2° in paragraaf 2 wordt de bepaling onder 3°, a) opgeheven;
3° in paragraaf 3 wordt het eerste lid opgeheven;
4° paragraaf 4 wordt opgeheven.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-4e098df50599688f92a6bead (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Tekst
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-812fe9f7a409deebd81e398c (cited by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Artikel 1. In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:
1° artikel 83, gewijzigd bij het ministerieel besluit van 4 januari 2005;
2° artikel 84, gewijzigd bij de ministeriële besluiten van 6 februari 2003 en van 4 januari 2005;
3° artikel 85, gewijzigd bij het ministerieel besluit van 4 januari 2005;
4° artikel 86;
5° artikel 86bis, ingevoegd bij het ministerieel besluit van 3 mei 1999 en gewijzigd bij het ministerieel besluit van 12 juli 2016.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0e36fd19f5dd32cc86834555 (cited by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2025.
In afwijking van het eerste lid, blijven de artikelen 83 tot 86bis van voormeld ministerieel besluit van 26 november 1991, zoals van toepassing voor de inwerkingtreding van onderhavig besluit, van toepassing indien, in toepassing van de artikelen 6 of 7, § § 2 of 3, van het koninklijk besluit van 9 juli 2024 tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering betreffende de verplichting van het gebruik van een elektronische controlekaart door de tijdelijk werklozen, artikel 137 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing voor de inwerkingtreding van voormeld koninklijk besluit 9 juli 2024, van toepassing blijft.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0d48b25fa138422896be386c (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Handtekening
Brussel, 9 juli 2024.
De Minister van Werk,
P-Y. DERMAGNE
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-295a6f0470d923c044599f68 (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Art. 5. In artikel 154, vijfde lid, van hetzelfde besluit, vervangen bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij het koninklijk besluit van 12 juli 2016, worden de woorden "de tijdelijk werkloze, bedoeld in artikel 71, vierde lid, die nog niet in het bezit is van een vervangende controlekaart aangezien de aangifte niet gepaard ging met een persoonlijke aanmelding en op" geschrapt.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-6189440733cb90049faa1a93 (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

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
Dossiernummer : 2024070907
Naar boven
Naar boven
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-9751d0a51633fe1f252ccadd (cited by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Titel
2024203552
9 JULI 2024. - Koninklijk besluit tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering betreffende de verplichting van het gebruik van een elektronische controlekaart door de tijdelijk werklozen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 16 juli 2024
Nummer: 2024203552
bladzijde: 85499
Dossiernummer: 2024-07-09/07
Inwerkingtreding : 1 januari 2025
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-6022aee4de900ae6d242bb4b (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Inhoudstafel
```

### rva-infoblad-e29-construction-bad-weather p-2ffb5255801e443eb5c5b9d8 (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Onjuiste mededeling
Als u zich vergist hebt en onterecht een mededeling van de eerste effectieve werkloosheidsdag hebt verstuurd, dan moet u de mededeling aan de RVA (in principe via elektronische weg) zo snel mogelijk annuleren.
Stelt u de werknemers later in de maand effectief tijdelijk werkloos, dan moet u een nieuwe mededeling van de eerste effectieve werkloosheidsdag aan de RVA versturen.
```

### rva-infoblad-e29-construction-bad-weather p-abafb40a2209717c34271210 (cited by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
Controlekaart tijdelijke werkloosheid
Principe
Sinds 01.01.2025 zijn werknemers verplicht de controlekaart tijdelijke werkloosheid (eC3.2) elektronisch in te vullen.
Dat betekent dat ze de papieren controlekaart C3.2A niet meer mogen gebruiken en dat u die ook niet meer mag afleveren.
Ook wanneer er geen sprake is van tijdelijke werkloosheid, moeten de werknemers maandelijks de elektronische controlekaart eC3.2 invullen volgens de instructies in de legende.
Ze moeten onder andere, voor ze beginnen te werken, aangeven welke arbeidsprestaties ze leveren voor zichzelf of voor een derde. Ook ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door een bezoldiging moeten worden aangegeven.
Op het einde van de maand moeten de werknemers de controlekaart eC3.2 indienen bij hun uitbetalingsinstelling (HVW, SYNOVA, ACV, ABVV) en de verzending ervan bevestigen.
Lees voor meer informatie over de elektronische controlekaart tijdelijke werkloosheid eC3.2 het infoblad T71 ('De elektronische controlekaart eC3.2').
```

### rva-infoblad-e29-construction-bad-weather p-4fdcdf90640109a55df1fce4 (context by lk-883daa5c-0f92-4225-83fb-106cb0ba43e2)

```text
ASR 2 (aangifte vaststellen recht tijdelijke werkloosheid)
```

### temporary-work-act-1987 p-8f81190847ad6cfd750ffd4d (context by lk-056d274b-1a5e-4257-adbc-6fc410962734)

```text
Art. 31.� 1. Verboden is de activiteit die buiten de in de hoofdstukken I en II voorgeschreven regels, door een natuurlijke persoon of een rechtspersoon wordt uitgeoefend om door hen in dienst genomen werknemers ter beschikking te stellen van derden die deze werknemers gebruiken en over hen enig gedeelte van het gezag uitoefenen dat normaal aan de werkgever toekomt, (...). <W 1998-02-13/32, art. 71, 007; Inwerkingtreding : 01-03-1998>
[1 Geldt voor de toepassing van dit artikel evenwel niet als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, het naleven door deze derde van de verplichtingen die op hem rusten inzake het welzijn op het werk.]1
[1 Geldt voor de toepassing van dit artikel evenmin als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, de instructies die door de derde worden gegeven aan de werknemers van de werkgever in uitvoering van een geschreven overeenkomst tussen de derde en de werkgever, op voorwaarde dat in deze geschreven overeenkomst uitdrukkelijk en gedetailleerd is bepaald welke instructies precies door de derde kunnen worden gegeven aan de werknemers van de werkgever, dat dit instructierecht van de derde het werkgeversgezag van de werkgever op geen enkele wijze uitholt en dat de feitelijke uitvoering van deze overeenkomst tussen de derde en de werkgever volledig overeenstemt met de uitdrukkelijke bepalingen van voormelde geschreven overeenkomst.
Geldt voor de toepassing van dit artikel daarentegen wel als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, eender welke instructie, andere dan deze bepaald in het tweede lid, die gegeven wordt hetzij zonder dat er tussen de derde en de werkgever een geschreven overeenkomst bestaat, hetzij wanneer de tussen de derde en de werkgever gesloten geschreven overeenkomst niet voldoet aan de in het voorgaande lid bepaalde vereisten, hetzij wanneer de feitelijke uitvoering van de tussen de derde en de werkgever gesloten geschreven overeenkomst niet overeenstemt met de in deze overeenkomst opgenomen uitdrukkelijke bepalingen.
Wanneer, overeenkomstig de bepalingen van het derde lid, tussen een derde en een werkgever een overeenkomst wordt afgesloten waarin wordt bepaald welke instructies in uitvoering van die overeenkomst door de derde kunnen worden gegeven aan de werknemers van de werkgever, brengt de derde onverwijld zijn ondernemingsraad op de hoogte van het bestaan van deze overeenkomst. De derde bezorgt vervolgens aan de leden van zijn ondernemingsraad die hierom verzoeken een afschrift van het gedeelte van de voormelde overeenkomst waarin de instructies zijn bepaald die door de derde aan de werknemers van de werkgever kunnen worden gegeven. Wanneer de derde, na hiertoe een verzoek te hebben ontvangen, weigert om het bedoelde afschrift van de overeenkomst over te maken, wordt een geschreven overeenkomst voor de toepassing van dit artikel geacht niet te bestaan. Bij ontstentenis van ondernemingsraad wordt de in dit lid bedoelde informatie verstrekt aan het comit� voor preventie en bescherming op het werk en, bij ontstentenis hiervan, aan de leden van de vakbondsafvaardiging. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de procedure volgens dewelke de in dit lid bepaalde informatieverplichtingen worden nageleefd.]1
� 2. De overeenkomst waarbij een werknemer in dienst werd genomen om ter beschikking te worden gesteld van een gebruiker in strijd met de bepaling van � 1, is nietig vanaf het begin der uitvoering van de arbeid bij laatstgenoemde.
� 3. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepaling van � 1, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid.
De werknemers kunnen evenwel de overeenkomst be�indigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
� 4. De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepaling van � 1, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de bij � 3 bedoelde overeenkomst voortvloeien.
----------
(1)<W 2012-12-27/06, art. 21, 017; Inwerkingtreding : 10-01-2013>
```

### temporary-work-act-1987 p-598b965f8dfca25343727884 (cited by lk-056d274b-1a5e-4257-adbc-6fc410962734)

```text
Art. 32.� 1. (In afwijking van artikel 31 kan een werkgever, naast zijn gewone activiteit(en), zijn vaste werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker als hij vooraf de toestemming van de door de Koning aangewezen ambtenaar heeft verkregen.) (Een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan het begrip beperkte tijd preciseren). <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998> <W 2000-08-12/62, art. 182, 1�, 009; Inwerkingtreding : 10-09-2000>
De voorafgaande toestemming bedoeld in het eerste lid is echter niet vereist wanneer een vaste werknemer die met zijn werkgever verbonden blijkt krachtens zijn oorspronkelijke arbeidsovereenkomst, uitzonderlijk ter beschikking wordt gesteld van een gebruiker :
a) in het kader van de samenwerking tussen de ondernemingen van eenzelfde economische en financi�le entiteit;
b) met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen; (een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan de begrippen kortstondige uitvoering en gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen, preciseren). <W 2000-08-12/62, art. 182, 2�, 009; Inwerkingtreding : 10-09-2000>
In die gevallen verwittigt de gebruiker minstens 24 uren vooraf de door de Koning aangewezen ambtenaar.
(De beperkte duur van de terbeschikkingstelling van werknemers is niet vereist wanneer het mindervalide werknemers betreft die zijn tewerkgesteld door een beschermde werkplaats die erkend is op grond van de reglementering betreffende de sociale reclassering van de mindervaliden.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
� 2. De voorwaarden en de duur van de periode van het in � 1 bedoelde ter beschikking stellen moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de gebruiker en de werknemer. Het geschreven akkoord van de werknemer is evenwel niet vereist wanneer de stilzwijgende toestemming een gewoonte is in de bedrijfstak waar de werknemer wordt tewerkgesteld.
Dit geschrift moet worden opgesteld v��r het begin van het ter beschikking stellen.
� 3. De bij � 1 bedoelde toestemming wordt enkel verleend na akkoord tussen de gebruiker en de vakbondsafvaardiging van het personeel van zijn onderneming of, bij ontstentenis van die afvaardiging, de werknemersorganisaties die zijn vertegenwoordigd in het paritair comit� waaronder zijn onderneming ressorteert. In geval van onenigheid bij de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegd paritair comit�.
� 4. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden tijdens de periode van het in � 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen.
(De verplichtingen bedoeld bij artikel 19, eerste en tweede lid, zijn eveneens van toepassing in geval van de terbeschikkingstelling van een werknemer ten behoeve van een gebruiker.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
Wanneer evenwel het vierde lid van � 1 wordt toegepast, stelt de door de Koning aangewezen ambtenaar de lonen, vergoedingen en voordelen vast welke aan de betrokken minder-valide werknemers worden uitgekeerd; het loon mag in geen geval minder bedragen dan het minimum dat is vastgesteld ter uitvoering van artikel 23 van de wet van 16 april 1963 betreffende de sociale reclassering van de minder-validen.
[1 � 5. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan Belgi� door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in Belgi� gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan Belgi� deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 15, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 26, 031; Inwerkingtreding : 11-07-2022>
```

### temporary-work-act-1987 p-85756fcbde62f72ba8d52384 (cited by lk-056d274b-1a5e-4257-adbc-6fc410962734; excerpt; retrieve the complete passage with source.passages)

```text
[... 2268 characters before]
n de terbeschikkingstelling.
� 6. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden, tijdens de periode van het in � 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen. In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
� 7. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepalingen van dit artikel, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid. De werknemers kunnen evenwel de overeenkomst be�indigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepalingen van dit artikel, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien.
[1 � 8. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan Belgi� door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in Belgi� gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan Belgi� deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 16, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 27, 031; Inwerkingtreding : 11-07-2022>
Art. 32bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> � 1. [1 In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door de [4 door de Regering bepaalde dienst]4. De Regering kan het begrip "voor een beperkte tijd" preciseren.]1
� 2. De werknemers die in het kader van � 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. [1 De Regering kan de doelgroepen wijzigen.]1 De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt. In de overeenkomst moet worden verduidelijkt dat zij gesloten wordt met het oog op het ter beschikking stellen van de werknemers ten behoeve van gebruikers.
� 3. De gebruiker die arbeid laat uitvoeren door werknemers die te zijner beschikking worden gesteld, verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de [1 door de Regering]1 aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis. Bij ontstentenis van die afvaardiging stelt de gebruiker de werknemersorganisaties in kennis die zijn vertegenwoordigd in het
[... 1274 characters after]
```

### temporary-work-act-1987 p-c5322080fa5d3738ea359a1d (cited by lk-056d274b-1a5e-4257-adbc-6fc410962734)

```text
� 7. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepalingen van dit artikel, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid. De werknemers kunnen evenwel de overeenkomst be�indigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepalingen van dit artikel, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien.
[2 � 8. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan Belgi� door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in Belgi� gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan Belgi� deze arbeidsprestaties zullen worden verricht.
[3 ...]3]2
----------
(1)<DDG 2016-04-25/10, art. 32, 022; Inwerkingtreding : 01-01-2016>
(2)<W 2020-06-12/05, art. 16, 030; Inwerkingtreding : 30-07-2020>
(3)<W 2022-06-19/01, art. 27, 031; Inwerkingtreding : 11-07-2022>
(4)<DDG 2023-11-13/19, art. 10, 034; Inwerkingtreding : 01-01-2024>
HOOFDSTUK IV. - Algemene bepaling.
```

### temporary-work-act-1987 p-754620cc7a6914494f350ea6 (context by lk-056d274b-1a5e-4257-adbc-6fc410962734)

```text
Art. 33. Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemers in te korten of hun verplichtingen te verzwaren.
HOOFDSTUK V. - Toezicht en strafbepalingen.
HOOFDSTUK V. WAALS_GEWEST. - Toezicht [1 strafbepalingen en administratieve geldboetes]1.
----------
(1)<DWG 2019-02-28/25, art. 98, 029; Inwerkingtreding : 01-07-2019>
HOOFDSTUK V. BRUSSELS_HOOFDSTEDELIJK_GEWEST. - Toezicht [1 , strafbepalingen en administratieve geldboeten]1.
----------
(1)<ORD 2015-07-09/04, art. 36, 024; Inwerkingtreding : 01-09-2016 (BESL 2016-07-14/05, art. 10,1�)>
Afdeling 1. - Toezicht.
```

