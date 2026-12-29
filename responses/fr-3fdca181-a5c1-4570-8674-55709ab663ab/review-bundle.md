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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.8,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 }
]
```

## lk-970173de-ea33-4718-b95c-5d23cc163107

- inputSha256: `0d0dbdebacb843830390221233278ceec1b2806f9d3dc9711eac7f00165ac321`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-d80dfe80fcd4478804fdb328 (context), employment-contracts-act-1978-recopy-2026-12/p-5d9189e36ab1e0c2dca53f61 (cited), employment-contracts-act-1978-recopy-2026-12/p-f10374f34bbefefe08db081d (cited), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-rate-outplacement-act-2001-09-05/p-03e067aba38e9b3847fa601a (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (cited), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (context), employment-rate-outplacement-act-2001-09-05/p-b08c3b1dcc0fffa547e2832e (context), employment-rate-outplacement-act-2001-09-05/p-aaef2275c60296e22f49ac95 (cited), employment-rate-outplacement-act-2001-09-05/p-65a429e50035bee20b69e3bb (context), employment-rate-outplacement-act-2001-09-05/p-bcd2d6fe8347000098f5db8b (context), employment-rate-outplacement-act-2001-09-05/p-49c0fc2ba7aa4c3e9d107e20 (cited), employment-rate-outplacement-act-2001-09-05/p-4635cb65472e233388b7025b (context), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (cited), employment-rate-outplacement-act-2001-09-05/p-aa4475c9832f0fbd3fce6841 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-970173de-ea33-4718-b95c-5d23cc163107","kind":"financial","title":"Indemnity in lieu of notice equals current pay and benefits for the notice period, with variable pay averaged over the last twelve months or, if shorter, the part of them in service","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"gehouden de andere partij een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van de opzeggingstermijn, hetzij met het resterende gedeelte van die termijn."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"De opzeggingsvergoeding behelst niet alleen het lopende loon, maar ook de voordelen verworven krachtens de overeenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"het loon waarop de werknemer recht zou hebben gehad op basis van zijn arbeidsovereenkomst indien hij zijn arbeidsprestaties, met akkoord van de werkgever, niet had aangepast."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f10374f34bbefefe08db081d","quote":"De werkgever kan de bij artikel 39, § 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f10374f34bbefefe08db081d","quote":"is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"het loon waarop de werknemer op basis van zijn arbeidsovereenkomst recht zou hebben gehad indien hij zijn arbeidsprestaties niet had verminderd."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"zonder dringende reden of zonder inachtneming van de opzeggingstermijn vastgesteld in de artikelen"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"De vergoeding is nochtans steeds gelijk aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, wanneer de opzegging uitgaat van de werkgever en met miskenning van het bepaalde"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"in artikel 40 van de arbeidswet van 16 maart 1971"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien."},{"id":"e12","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit"},{"id":"e13","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"De outplacementbegeleiding wordt gewaardeerd op 4 weken loon"},{"id":"e14","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding"},{"id":"e15","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"In dat geval mag de werkgever geen vier weken aanrekenen op de in"},{"id":"e16","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>"},{"id":"e17","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-aaef2275c60296e22f49ac95","quote":"Deze afdeling is evenwel niet van toepassing op werknemers die vallen onder het toepassingsgebied van hoofdstuk V van titel IV van de wet van 23 december 2005 betreffende het generatiepact."},{"id":"e18","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-49c0fc2ba7aa4c3e9d107e20","quote":"herwint het recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn"},{"id":"e19","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-ea64daa6cc8e1070b359d99f","quote":"schriftelijk een geldig outplacementaanbod aan de werknemer"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f10374f34bbefefe08db081d","quote":"of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f10374f34bbefefe08db081d","quote":"De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent."},{"id":"e22","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-26d8645c61a151589361c500","quote":"(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was."},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen en voor zover deze wijziging van de arbeidsvoorwaarden niet voor onbepaalde tijd werd gesloten"},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5d9189e36ab1e0c2dca53f61","quote":"(4)<W 2022-10-07/08, art. 10, 104; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Party ending an open-ended contract without urgent reason or without observing the notice period set in arts. 37/2, 37/5, 37/6 and 37/11.","evidenceIds":["e1","e8"]},"action":{"text":"Must pay the other party an indemnity equal to current pay for the notice period (or its remainder), including contractual benefits; variable parts averaged over the previous twelve months or, where the worker was not in service for all of them, over the part of those twelve months in which the worker was in service.","evidenceIds":["e1","e2","e3","e23"]},"conditions":[{"text":"During adapted work (art. 31/1), or during a reduction of working time under chapter IV, section 5, of the Recovery Act of 22 January 1985 that was not agreed for an indefinite period, current pay is the pay without the adaptation or reduction (art. 39, §§ 2 and 2/1).","evidenceIds":["e4","e7","e24"]},{"text":"When the employer gives notice in breach of art. 40 of the Labour Act of 16 March 1971 (pregnancy protection), the indemnity always equals current pay for the full notice period, never only the remainder; the art. 40 protection indemnity is due on top (art. 39, § 3).","evidenceIds":["e9","e10"]},{"text":"For flat-rate-paid workers, the weekly pay used to compute the indemnity is the monthly pay multiplied by three and divided by thirteen.","evidenceIds":["e11"]}],"exceptions":[{"text":"When the dismissal is given by an undertaking in difficulty or one facing exceptionally unfavourable economic circumstances (both as defined by royal decree), the employer may pay the indemnity in index-linked monthly instalments (art. 39bis).","evidenceIds":["e5","e6","e20","e21"]},{"text":"Outplacement set-off (Act of 5 September 2001, arts. 11/1, 11/5, 11/7, 11/11; in force 1 January 2014, except art. 11/5, § 4: 15 February 2018): when the employer ends the contract with an indemnity based on a notice period of at least 30 weeks (or its remainder), the worker is entitled to a dismissal package of 60 hours of outplacement valued at 4 weeks' pay plus an indemnity on which four weeks are set off for that value. The employer must make a valid written outplacement offer within fifteen days after the contract ends; if he offers none after the art. 11/7 procedure, offers a non-compliant one or does not actually provide it, the worker regains the full indemnity (art. 11/11). No set-off when the worker proves within seven days, by medical certificates, that he is medically unfit for outplacement (art. 11/5, § 4). The section does not apply to workers under chapter V of title IV of the Generation Pact Act of 23 December 2005.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e22"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: payroll export data (variable pay history) may feed such calculations, but Flie does not compute indemnities.","No executable rule; empty collections do not imply absence.","The archived Dutch text of art. 39 § 1 reads 'zonder dringende reden of zonder inachtneming van de opzeggingstermijn' ('or'); the actor text follows it. The royal decree defining the undertakings of art. 39bis was not read for this record.","LR5 improvement 2026-12-11: added the outplacement set-off of the Act of 5 September 2001 (archived employment-rate-outplacement-act-2001-09-05, arts. 11/1, 11/5, 11/7, 11/11) as an exception, the art. 39, § 1 rules on notice in breach of art. 40 of the Labour Act and on flat-rate weekly pay as conditions. No existing proposition records the art. 11/5 package, so no DEPENDS_ON edge is added; the outplacement rules (60 hours, minimum and maximum value, phases) are summarised only as far as they change the indemnity. Sector agreements (e.g. construction) and the art. 39ter employability budget, financed by contributions on part of the indemnity, are not covered here.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e22","e25"],"note":"Latest start among the parts the record uses: the change to art. 39 of the Employment Contracts Act by the Act of 7 October 2022 (art. 10), in force 10 November 2022. The outplacement part is from 15 February 2018. The marker for art. 39bis (Act of 22 January 1985) has no date, but it is older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98faea8c-8908-472f-9fd8-abb8d891c3a0

- inputSha256: `bc4ce73dc7de73c3fca9991a83d7ef976276c4cf49644e7c65d2a5fdff0a8989`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (context), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (cited), employment-contracts-act-1978-recopy-2026-12/p-037c62ae90534de70fcbb520 (cited), employment-contracts-act-1978-recopy-2026-12/p-02ca93620cf2779e2b96af10 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98faea8c-8908-472f-9fd8-abb8d891c3a0","kind":"definition","title":"Homework contract: wage work at home or a chosen place without the employer's direct supervision; telework workers excluded from arts 119.3-119.12","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-037c62ae90534de70fcbb520","quote":"de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-037c62ae90534de70fcbb520","quote":"dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"<W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-037c62ae90534de70fcbb520","quote":"<W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>"}],"actor":{"text":"Employer of a homeworker (huisarbeider).","evidenceIds":["e1"]},"action":{"text":"Title VI applies to work for wages under the employer's authority at the worker's home or chosen place without direct supervision; where Title VI does not derogate, the blue- or white-collar contract rules apply to the homework contract.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"Arts. 119.3 to 119.12 do not apply to workers covered by the National Labour Council telework agreement.","evidenceIds":["e2"]},{"text":"When only part of the work is homework, the title applies only to that part.","evidenceIds":["e4"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 119.1 and 119.2 (inserted 1996, amended 2006). Office staff of a construction company working from home may fall under the telework agreement (NLC CAO no. 85) or structural telework rules, not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns which workers fall under the homework rules, part of the employment and payroll scope of that entry, as for the other propositions on this Act. The action now says that the blue- or white-collar rules apply where Title VI does not derogate, as art. 119.2, § 1, reads; no quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-07-28","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 119.1, Art. 119.2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602

- inputSha256: `6caef044b6c25199a7dc9758f1ad370d53aa6a6782cd860fc7b36c4bb32dbea8`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ccf5cfddd19b0c4de8197017 (context), employment-contracts-act-1978-recopy-2026-12/p-fbc3230f5e196e8404f9a635 (cited), employment-contracts-act-1978-recopy-2026-12/p-98cdd8696a952bdfa0889d58 (context), employment-contracts-act-1978-recopy-2026-12/p-f116633d9108835c77bee687 (context), employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (cited), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602","kind":"obligation","title":"Employer duties towards domestic workers: work clothing, hygiene and comfort, storage, and notifying a minor's guardian at termination","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fbc3230f5e196e8404f9a635","quote":"- de voor de uitvoering van het werk nodige kleding ter beschikking van de dienstbode te stellen;"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fbc3230f5e196e8404f9a635","quote":"- te zorgen dat de arbeid wordt verricht in behoorlijke omstandigheden wat betreft de hygiëne en het comfort;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fbc3230f5e196e8404f9a635","quote":"- aan de dienstbode de middelen ter beschikking te stellen om zijn persoonlijke voorwerpen te bewaren."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9e7c9e430e17720af7781bea","quote":"Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld."}],"actor":{"text":"Employer of a domestic worker (dienstbode).","evidenceIds":["e1"]},"action":{"text":"Provides the clothing needed for the work, ensures decent hygiene and comfort, and provides means to store personal belongings.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"On termination of a live-in unemancipated minor's contract, immediately informs the person who normally has custody.","evidenceIds":["e4"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 110 and 118 (title V, domestic workers). Not applicable to construction workers; recorded because assigned.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-9e084cd6-adbe-47bd-971f-faa71e0311ae

- inputSha256: `18e261fcccb91848887efcb004e2b716227b4173cb812e9114cb26c76f73f869`
- dependencyDigests: `{}`
- passages: normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-ad04da36f1ab1ed76026bcbd (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-7efe7040072c97d8690e0a87 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-3f335ebb50353caef4f52e16 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e084cd6-adbe-47bd-971f-faa71e0311ae","kind":"financial","title":"Royal decree of 3 May 1999 (economic unemployment): \"normal wage\" under art. 51, § 7, third and fourth paragraphs, Employment Contracts Act — 7 days full, then capped","actor":{"text":"Employer of a manual worker whose contract is suspended for lack of work for economic reasons (art. 51 of the Employment Contracts Act) and that owes the \"normal wage\" as a sanction under art. 51, § 7, third paragraph (it did not make, or made late, the monthly first-day communication to the RVA of § 3quater) or fourth paragraph (it also failed the notice formalities). Not a wage owed on every economic-unemployment day.","evidenceIds":["e1","e4","e9","e10","e12"]},"action":{"text":"For those paragraphs, \"normal wage\" means: for seven days from the first day of actual suspension under art. 51, the art. 56 normal wage; thereafter, for the days of actual suspension, the art. 56 normal wage capped at the unemployment-benefit wage ceiling.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for days of actual suspension under art. 51 of the Act of 3 July 1978.","evidenceIds":["e2","e3"]},{"text":"Trigger (art. 51, § 7, third paragraph): the employer did not comply with § 3quater, i.e. did not communicate immediately and electronically to the RVA the first day of actual suspension in each calendar month; the Act then makes the normal wage owed for the days actually suspended, and leaves its definition to the King (this decree, art. 1).","evidenceIds":["e9","e10","e1"]},{"text":"Late compliance: if the employer makes the § 3quater communication late, the obligation to pay the wage covers only the period before the communication (art. 51, § 7, third paragraph; the fourth paragraph has the same limit).","evidenceIds":["e11"]}],"exceptions":[{"text":"No § 3quater communication (and so no sanction for its absence) is required for a worker for whom a communication under art. 49, § 2, first paragraph, or art. 50, third paragraph, was already made in that calendar month.","evidenceIds":["e14"]},{"text":"Combined failure (art. 51, § 7, fourth paragraph): an employer that failed both the notice formalities of §§ 1, 2 and 5 (first paragraph) and § 3quater (third paragraph) owes seven days of normal wage and, afterwards, a normal wage whose amount the King sets. Art. 2 of this decree sets that scale: art. 56 normal wage for seven days, again for the next seven days of actual suspension, and only then capped at the unemployment-benefit wage ceiling. Art. 1 also names the fourth paragraph; reading art. 2 as the specific scale for the combined failure is ours.","evidenceIds":["e12","e13","e7","e8"]}],"timing":[{"text":"In force on 1 October 1999 (art. 3); the preamble cites art. 51, § 7, third and fourth paragraphs, inserted by the Act of 26 March 1999, and the urgency of informing employers and workers. The consolidated Act gives those paragraphs an entry into force of 1 January 1999.","evidenceIds":["e4","e5","e6","e15"]}],"quantities":[{"text":"Seven days at full art. 56 normal wage, then capped at the unemployment-benefit wage ceiling (amount not stated).","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-2fe8b20383e7285dc34b192cae0a27f9; archived Justel text of the royal decree of 3 May 1999 (NUMAC 1999012341, Gazette 23 June 1999), a generally binding royal decree. Arts. 2 and 3 (e6-e8) are context passages outside the package.","Art. 51, § 3quater and § 7 were read in the archived consolidated Act of 3 July 1978 (employment-contracts-act-1978): the sanction paragraphs still carry the 1999 wording and still refer to the King's definition of normal wage. Art. 77/4, § 6, third and fourth paragraphs, applies the normal wage as determined by the King for art. 51, § 7, third paragraph, to white-collar employees (record lk-e723b887). The archived Justel text of this decree lists no amendments. The day and window of the § 3quater communication are set by the royal decree of 14 November 2011, art. 1ter (record lk-3b38bf97).","The PC 124 royal decree of 30 July 2010 (archived as pc124-economic-unemployment-royal-decree-2010) implements art. 51, § 1 (notice, durations, notice contents) and contains no normal-wage rule, so it does not displace art. 51, § 7 or this decree for construction manual workers. The current amount of the unemployment-benefit wage ceiling is not archived (unknown). Flie computes no pay; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-16: The actor now states the art. 51, § 7, third and fourth paragraph triggers, conditions add the § 3quater duty and the late-communication limit, an exception adds the same-month exemption, and art. 2 is placed as the scale for the combined failure (e9 to e15 from the archived Act); the 'not verified' and PC 124 limitations were replaced.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :"},{"id":"e2","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e3","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e4","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"derde en vierde lid, ingevoegd door de wet van 26 maart 1999;"},{"id":"e5","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat"},{"id":"e6","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-efe0fea9da9f85170e17e22f","quote":"Art. 3. Dit besluit treedt in werking op 1 oktober 1999."},{"id":"e7","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51,"},{"id":"e8","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"<W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e16","e6"],"note":"Latest start of the parts: art. 51 of the Act of 3 July 1978 has the wording used here from 1 October 2012 (Act of 22 June 2012, art. 12). The definition of normal wage in the royal decree of 3 May 1999 applies from 1 October 1999."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1

- inputSha256: `0f319a6857112384f148eaf45f89314928313fc154fcd14e27fcba77df1613ec`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-dafb0c0057fcedeaa25e0c16 (context), employment-contracts-act-1978-recopy-2026-12/p-7ea041b52c64f0db64b696be (cited), employment-contracts-act-1978-recopy-2026-12/p-a0593b89c022db1d839e79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1","kind":"reference","title":"Transition path during notice: dismissed worker placed with a user-employer via an agency or public employment service, under a written agreement","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"kan de werkgever aan de werknemer een transitietraject aanbieden"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"Dit geschrift moet worden opgesteld vóór het begin van de terbeschikkingstelling."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"betaalt de werkgever aan de werknemer het loon uit dat van toepassing is bij de werkgever-gebruiker voor de functie die hij daar uitoefent, of het lopend loon voor de functie bij de werkgever zelf indien dit meer bedraagt dan de verloning bij de werkgever-gebruiker"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"De werkgever-gebruiker dient evenwel een gedeelte van dit loon te compenseren door betaling aan de werkgever."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"Indien niet wordt voldaan aan deze verplichting, is de werkgever-gebruiker gehouden aan de werknemer een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt met de helft van de termijn van het transitietraject."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7ea041b52c64f0db64b696be","quote":"De werknemer en de werkgever-gebruiker hebben het recht om vervroegd een einde te stellen aan het transitietraject door middel van een schriftelijke kennisgeving aan elkaar en aan de werkgever van een opzeggingstermijn."}],"actor":{"text":"Employer dismissing with notice, the employee, a user-employer and an agency or regional public employment service.","evidenceIds":["e1"]},"action":{"text":"During notice the worker may be placed with another user-employer, by derogation from the ban on placing workers; conditions and duration in a writing signed by all four parties before the placement. The dismissing employer keeps paying the wage: the wage that applies at the user for the function performed there, or the worker's current wage with the dismissing employer if that is higher; the user must reimburse part of it to the dismissing employer. The user applies the workplace labour-protection rules and, once the path is completed, must hire the worker on an open-ended contract.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"exceptions":[{"text":"A user that does not hire the worker after a completed path owes the worker compensation equal to the current wage for half the duration of the path.","evidenceIds":["e8"]},{"text":"The worker and the user may end the path early by written notice to each other and to the dismissing employer, observing a notice period.","evidenceIds":["e9"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: a worker on a transition path works for the user-employer; attendance and site obligations then sit with the user (art. 19 of the 1987 Act). The minimum duration is set by royal decree (not read).","No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37/13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9f951b8b-0e76-472d-a2ee-a0c01df27704

- inputSha256: `ff78b510be98ace57b755ea6a6b188d4e5f5439900435c991e37ad2a15ba89ed`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-04f6c8284be252cc71db278d (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), rva-communications-royal-decree-2011/p-2f9920b1d692f59a3ec504fc (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (cited), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), employment-contracts-act-1978-recopy-2026-12/p-145d86fa06a41355bf2f0453 (context), employment-contracts-act-1978-recopy-2026-12/p-5e90c29e78d79bc7187961fe (cited), employment-contracts-act-1978-recopy-2026-12/p-93a6aa025365ae55f007b75f (cited), employment-contracts-act-1978-recopy-2026-12/p-33761c146c9f54f6f45484a7 (cited), employment-contracts-act-1978-recopy-2026-12/p-92278fa94c3197b996434662 (context), employment-contracts-act-1978-recopy-2026-12/p-4e5463d1eae91163b8291f2c (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f951b8b-0e76-472d-a2ee-a0c01df27704","kind":"deadline","title":"Technical disruption: the employer notifies the RVA electronically of the date and nature of the disruption and the start of the suspension by the first working day after it, and the list of suspended manual workers within six days; late or missing notices cost six days' normal wage (Employment Contracts Act art. 49, section 1, fourth, fifth and eighth paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"de datum en de aard van de technische stoornis;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49,"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5e90c29e78d79bc7187961fe","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-33761c146c9f54f6f45484a7","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>"},{"id":"e16","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e18","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employer of manual workers whose contracts are suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e10","e11"]},"action":{"text":"Must communicate electronically to the National Employment Office (RVA), under the detailed rules set by the King: (1) by the first working day after the day of the disruption, the date and nature of the disruption and the date the suspension began; (2) within six days after the day of the disruption, a list with the name, first names and social-security identification number of the manual workers whose contracts are suspended (art. 49, section 1, fourth and fifth paragraphs).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e11","e12","e13","e18"]},{"text":"Sanction: an employer that does not comply with these two communication formalities, or complies late, must pay the worker his normal wage for six days starting on the first day of unemployment (art. 49, section 1, eighth paragraph). This sanction covers only the fourth- and fifth-paragraph communications.","evidenceIds":["e5"]},{"text":"The King sets the conditions under which these electronic communications may be replaced by a registered letter to the unemployment office of the place where the undertaking is established (art. 49, section 1, tenth paragraph); see record lk-3a59ab79-4eb5-4a28-91fa-f130da600156 for art. 3 of the royal decree of 14 November 2011.","evidenceIds":["e6"]}],"exceptions":[{"text":"For the first month of unemployment for technical disruption, the monthly first-day communication of art. 49, section 2, may also count as the fifth-paragraph list (royal decree of 14 November 2011, art. 1, second paragraph; record lk-5773e314-e4ff-483e-a247-4d7e4060ecfb).","evidenceIds":["e9"]}],"timing":[{"text":"First communication at the latest on the first working day after the day of the disruption; list within six days after the day of the disruption. Both paragraphs have their wording from the Act of 4 July 2011 (in force 1 October 2011); the six-day sanction dates from the Act of 26 June 1992 (in force 10 July 1992).","evidenceIds":["e1","e4","e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette.","Royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation with text updates to 20 July 2016; later amendments, if any, were not verified.","The detailed rules of the King on the content and channel of these communications beyond art. 1 and art. 3 of the royal decree of 14 November 2011 were not read for this record. Whether the six days of the list are calendar days is not stated in art. 49 and stays unknown.","For Flie: the RVA communications are official acts outside Flie; Flie never claims them made, and a missing communication is shown to the office as a warning, never as a block on a worker.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the first-working-day communication, the six-day list and their six-day wage sanction.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e4","e5"],"note":"Atomic successor: the two communications of art. 49, section 1, fourth and fifth paragraphs, and their sanction (eighth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4

- inputSha256: `5ef7565d3dbdcd388ea51bab8e9f339761621384d9087cfd7368183948a0e084`
- dependencyDigests: `{}`
- passages: normal-wage-bad-weather-royal-decree-1999-05-03/p-35347c55252aeb07af5a9e2c (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-8299b4540343c7ce4c2921ec (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-f9a720149dbb3562e262ba60 (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-7d58d48e9283405b15862a02 (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-c7bf94eeb64e80ef78a8dd5e (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-a24ed7b704ece09c4bf9986e (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (context), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (cited), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4","kind":"financial","title":"Royal decree of 3 May 1999 (bad weather): \"normal wage\" owed under art. 50, last paragraph, Employment Contracts Act — 7 days full, then capped","actor":{"text":"Employer of a manual worker whose contract is suspended for bad weather (art. 50 of the Employment Contracts Act of 3 July 1978) and that owes the \"normal wage\" under art. 50, last paragraph, because it did not make, or made late, the monthly first-day communication to the RVA of art. 50, third paragraph. Not a wage owed on every bad-weather day.","evidenceIds":["e1","e4","e7","e8"]},"action":{"text":"The \"normal wage\" means: for seven days from the first day of actual suspension, the normal wage within the meaning of art. 56 of the Act; for the following period, for the days of actual suspension, the art. 56 normal wage capped at the wage ceiling used to calculate unemployment benefits.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for days on which execution of the contract is actually suspended under art. 50 of the Act of 3 July 1978.","evidenceIds":["e2","e3"]},{"text":"Trigger (art. 50, last paragraph): the employer did not comply with the third paragraph, i.e. did not communicate immediately and electronically to the RVA the first day of actual suspension for bad weather in each calendar month; the Act then makes the normal wage owed for the days actually suspended and leaves its definition to the King (this decree).","evidenceIds":["e7","e8","e11"]},{"text":"Late compliance: if the employer makes the communication late, the obligation to pay the wage covers only the period before the communication.","evidenceIds":["e9"]}],"exceptions":[{"text":"No art. 50 communication (and so no sanction for its absence) is required for a worker for whom a communication under art. 49, § 2, first paragraph, or art. 51, § 3quater, first paragraph, was already made in that calendar month.","evidenceIds":["e10"]}],"timing":[{"text":"In force from 1 January 1999 (art. 2), the date from which art. 50, last paragraph (inserted by the Act of 26 March 1999) applies according to the preamble.","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"Seven days at the full art. 56 normal wage, counted from the first day of actual suspension; thereafter capped at the unemployment-benefit wage ceiling (amount not stated in this decree).","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-93873222bd115482d6156fa72841be8d; archived Justel text of the royal decree of 3 May 1999 (NUMAC 1999012344, Gazette 23 June 1999), a generally binding royal decree. Evidence e6 (art. 2) is a context passage outside the package.","The trigger was read in art. 50 of the archived consolidated Act of 3 July 1978 (employment-contracts-act-1978); the third and last paragraphs (Act of 26 March 1999, art. 124, applicable from 1 January 1999; third paragraph replaced by the Act of 4 July 2011 from 1 October 2011) still refer to the King's definition of normal wage. The sentence on a training plan in the third paragraph (Act of 27 December 2012, art. 46) has entry into force 'onbepaald' and is not in force. The day and window of the communication are set by the royal decree of 14 November 2011, art. 1bis (record lk-56619d5f; obligation record lk-c158fddb).","The archived Justel text of this decree lists no amendments; art. 5 of the royal decree of 14 November 2011 repeals a different royal decree of 3 May 1999 (implementing art. 50, third paragraph), not this one. Whether \"seven days\" are calendar days is not stated, and the current unemployment-benefit wage ceiling is not archived (unknown). Flie computes no pay; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-16: The actor and conditions now state the art. 50 third and last paragraph trigger and the late-communication limit, and an exception adds the same-month exemption (e7 to e11 from the archived Act); the 'not verified' limitations were replaced.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"Artikel 1. Voor de toepassing van artikel 50, laatste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :"},{"id":"e2","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e3","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e4","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-c7bf94eeb64e80ef78a8dd5e","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 50, laatste lid, ingevoegd door de wet van 26 maart 1999;"},{"id":"e5","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-c7bf94eeb64e80ef78a8dd5e","quote":"daar deze bepaling sinds 1 januari 1999 van toepassing is."},{"id":"e6","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-f9a720149dbb3562e262ba60","quote":"Art. 2. Dit besluit treedt in werking met ingang van 1 januari 1999."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, § 2, eerste lid, of]2 van artikel 51, § 3quater, eerste lid."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-31d9ac01945dff6c62706898","quote":"(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e12"],"note":"Employment Contracts Act, art. 50: latest marker in force is the Act of 26 December 2013, from 1 January 2014. The definition in the royal decree of 3 May 1999 has applied since 1 January 1999; electronic notice dates from 1 October 2011 and the art. 49 exemption from 1 October 2012. Marker 3 (training plan) has no date and is not relied on."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-d80dfe80fcd4478804fdb328 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 38bis. <KB225 1983-12-07/32, art. 15, 005> Bij opzegging door de werkgever, loopt de opzeggingstermijn niet gedurende de dagen inhaalrust die bij toepassing van artikel 26bis van de Arbeidswet van 16 maart 1971 (en van artikel 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) worden toegekend. <W 2003-04-22/40, art. 2, 056; Inwerkingtreding : 13-05-2003>
```

### employment-contracts-act-1978-recopy-2026-12 p-5d9189e36ab1e0c2dca53f61 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39.§ 1. Is de overeenkomst voor onbepaalde tijd gesloten, dan is de partij die de overeenkomst beëindigt zonder dringende reden of zonder inachtneming van de opzeggingstermijn vastgesteld in de artikelen [1 37/2, 37/5, 37/6 en 37/11]1, gehouden de andere partij een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van de opzeggingstermijn, hetzij met het resterende gedeelte van die termijn. De vergoeding is nochtans steeds gelijk aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, wanneer de opzegging uitgaat van de werkgever en met miskenning van het bepaalde [2 ...]2 in artikel 40 van de arbeidswet van 16 maart 1971.
De opzeggingsvergoeding behelst niet alleen het lopende loon, maar ook de voordelen verworven krachtens de overeenkomst.
[1 Wanneer het lopend loon of de voordelen verworven krachtens de overeenkomst geheel of gedeeltelijk veranderlijk zijn, wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was.
Voor de werknemers die forfaitair worden betaald, wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien.]1
§ 2. [3 Wanneer een einde wordt gemaakt aan de arbeidsovereenkomst tijdens een periode van uitvoering van een aangepast of ander werk bedoeld in artikel 31/1, wordt begrepen onder "lopend loon" in de zin van paragraaf 1, het loon waarop de werknemer recht zou hebben gehad op basis van zijn arbeidsovereenkomst indien hij zijn arbeidsprestaties, met akkoord van de werkgever, niet had aangepast.]3
[4 § 2/1. Wanneer een einde wordt gemaakt aan de arbeidsovereenkomst tijdens een periode van vermindering van de arbeidsprestaties in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen en voor zover deze wijziging van de arbeidsvoorwaarden niet voor onbepaalde tijd werd gesloten, wordt begrepen onder "lopend loon" in de zin van paragraaf 1, het loon waarop de werknemer op basis van zijn arbeidsovereenkomst recht zou hebben gehad indien hij zijn arbeidsprestaties niet had verminderd.]4
§ 3. Onverminderd het bepaalde in §1, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.
----------
(1)<W 2013-12-26/08, art. 14, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 27, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2016-12-20/03, art. 3, 084; Inwerkingtreding : 09-01-2017>
(4)<W 2022-10-07/08, art. 10, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-f10374f34bbefefe08db081d (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39bis. <W 1985-01-22/30, art. 60, 009> § 1. De werkgever kan de bij artikel 39, § 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
§ 2. De opzeggingsvergoeding die in maandtermijnen wordt betaald, is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen volgens dezelfde modaliteiten als die welke van toepassing waren op het loon van de werknemer wiens overeenkomst een einde heeft genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-f15a9a60a7cea4e37ef7aab0 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 39ter.[1 § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-rate-outplacement-act-2001-09-05 p-03e067aba38e9b3847fa601a (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
b) de nagestreefde doelstellingen met inbegrip van de specifiekere of gepersonaliseerde aspecten die zijn aangepast aan de leeftijd en het kwalificatieniveau van de werknemers;
c) de begeleidingsmethodes die concreet worden beoogd;
d) de datum van het begin van de outplacementbegeleiding;
e) het soort van outplacement dat wordt beoogd : individueel en/of groepsoutplacement;
f) het programma van de werknemer tijdens de outplacementbegeleiding via een document dat aan de werknemer overhandigd wordt ter verduidelijking van de te volgen stappen, de training en de opvolging;
g) de vermoedelijke plaats(en) waar de outplacementbegeleiding wordt ingericht;
5° de afstand tussen de woon- of werkplaats van de werknemer en de plaats waar de outplacementbegeleiding wordt ingericht, moet redelijk zijn; ter beoordeling hiervan dient uit het outplacementaanbod te blijken dat de dienstverlener blijk geeft van geografische beschikbaarheid en moet er rekening worden gehouden met de verplaatsingsmogelijkheden van de werknemer, met inbegrip van de kostprijs, alsook met de aard en het niveau van zijn kwalificatie.
§ 3. De in paragraaf 2 opgesomde criteria kunnen door de Koning worden aangevuld of vervangen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 80, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-26d8645c61a151589361c500 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/5.[1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren ter waarde van één twaalfde van het jaarloon van het kalenderjaar die het ontslag voorafgaat, met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro. Ingeval de arbeidsregeling van de werknemer deeltijds is, wordt deze minimum- en maximumvork herleid aan de hand van de tewerkstellingsbreuk. De outplacementbegeleiding wordt gewaardeerd op 4 weken loon;
2° een opzeggingsvergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding.
§ 2. De bij § 1 bedoelde werknemer heeft recht op een outplacementbegeleiding gedurende een maximumperiode van twaalf maanden onder de navolgende voorwaarden en nadere regels :
1° gedurende een termijn van maximum twee maanden, te rekenen vanaf de aanvangsdatum van het outplacementprogramma, krijgt de werknemer, in totaal, twintig uren begeleiding behalve wanneer hij de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij die begeleiding niet wenst aan te vatten;
2° de begeleiding wordt voortgezet gedurende een daaropvolgende termijn van maximum vier maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij de begeleiding niet wenst voort te zetten;
3° de begeleiding wordt nogmaals voortgezet gedurende een daaropvolgende termijn van maximum zes maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever of een beroepsbezigheid als zelfstandige heeft en dat hij de begeleiding niet wenst voort te zetten;
4° de bij het tweede en derde lid bedoelde verwittiging onderbreekt de outplacementbegeleiding.
§ 3. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt deze aan in de fase waarin het outplacementprogramma werd onderbroken en voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
[2 § 4. In afwijking van paragraaf 1 heeft de werknemer die, aan de hand van geneeskundige getuigschriften van zijn behandelende arts, alsook, indien de werkgever daartoe het initiatief neemt, van een tweede arts die door de werkgever wordt aangesteld, binnen de zeven dagen vanaf de dag waarop hij kennis heeft genomen van zijn ontslag aantoont dat hij medisch ongeschikt is om een outplacementbegeleiding te volgen, geen recht op de in § 1, 1°, bedoelde outplacementbegeleiding. In dat geval mag de werkgever geen vier weken aanrekenen op de in § 1, 2°, bedoelde opzeggingsvergoeding.]2
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>
(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>
```

### employment-rate-outplacement-act-2001-09-05 p-fe8540e0ece8047cbe237769 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/6. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd met inachtneming van een opzeggingstermijn, berekend overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren. De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;
2° een opzeggingstermijn, overeenkomstig de bepalingen van de wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken.
§ 2. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt het outplacementprogramma aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.
§ 3. De werknemer die, tijdens de opzeggingstermijn, aan de arbeidsovereenkomst een einde maakt met een verkorte opzeggingstermijn wanneer hij een andere betrekking heeft gevonden, behoudt het recht op een outplacementbegeleiding tot drie maanden nadat de arbeidsovereenkomst bij zijn vorige werkgever een einde heeft genomen. Indien de begeleiding reeds was aangevat, vangt de hervatting aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 82, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-b08c3b1dcc0fffa547e2832e (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11. Artikel 35, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, vervangen bij de wet van 26 maart 1999 en gewijzigd door de wetten van 24 december 1999 en 12 augustus 2000, wordt aangevuld als volgt :
" 7° De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de regels bepalen volgens welke de vermindering van de bijdragen bedoeld in 2° en 3° verhoogd kan worden voor de werknemers die deel uitmaken van categorie 1 of van categorie 3, die, op de laatste dag van het trimester, ten minste 58 jaar oud zijn. Het bedrag van deze bijkomende bijdragevermindering kan schommelen afhankelijk van de leeftijd van de werknemer, zonder evenwel het kwartaalbedrag te kunnen overschrijden van de bijdragevermindering bedoeld in 2° en 3°. ".
HOOFDSTUK V. - Outplacement.
Afdeling 1. [1 - Algemene regeling van outplacement]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-aaef2275c60296e22f49ac95 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/1. [1 Deze afdeling is van toepassing op de werknemer wiens arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, verkregen overeenkomstig de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, van minstens 30 weken of een vergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn.
Deze afdeling is evenwel niet van toepassing op werknemers die vallen onder het toepassingsgebied van hoofdstuk V van titel IV van de wet van 23 december 2005 betreffende het generatiepact.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 77, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-65a429e50035bee20b69e3bb (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/2. [1 Voor de toepassing van deze afdeling moet onder "outplacementbegeleiding" worden verstaan, een geheel van begeleidende diensten en adviezen die, in opdracht van een werkgever, door een derde, hierna genoemd dienstverlener, individueel of in groep worden verleend, om een werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 78, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-bcd2d6fe8347000098f5db8b (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/10. [1 Het verzoek om een outplacementbegeleiding aan te vatten of te hervatten, de ingebrekestelling, de instemming met de begeleiding of de eventuele weigering ervan, het verzoek tot verdaging van de aanvangsdatum alsook de verwittiging betreffende een nieuwe betrekking of een zelfstandige activiteit gebeuren door middel van een aangetekend schrijven of de overhandiging van een geschrift waarvan het duplicaat door de werkgever voor ontvangst wordt getekend.
Het outplacementaanbod van de werkgever, de eventuele weigering van een verzoek tot begeleiding, de instemming met of de weigering tot verdaging van de aanvangsdatum gebeuren door middel van een ter post aangetekend schrijven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 86, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-49c0fc2ba7aa4c3e9d107e20 (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/11. [1 De werknemer bedoeld bij artikel 11/5 herwint het recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, als de werkgever :
- hem geen enkele outplacementbegeleiding aanbiedt na de procedure bepaald bij artikel 11/7 te hebben gevolgd;
- hem een aanbod voorstelt dat niet in overeenstemming is met de voorwaarden en nadere regels vastgesteld bij of krachtens deze afdeling;
- hoewel hij een outplacementbegeleiding heeft aangeboden overeenkomstig de voorwaarden en nadere regels vastgesteld in of krachtens deze afdeling, de voormelde begeleiding niet daadwerkelijk uitvoert.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 87, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-4635cb65472e233388b7025b (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/12. [1 Tot en met 31 december 2015, heeft de werknemer wiens arbeidsovereenkomst is verbroken mits betaling van een opzeggingsvergoeding, recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, behalve als hij een outplacementaanbod, in overeenstemming met de voorwaarden en nadere regels bepaald bij of krachtens deze afdeling, aanvaardt dat daadwerkelijk wordt uitgevoerd door de werkgever. In dat geval zijn de bepalingen van artikel 11/5 op hem van toepassing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 88, 011; Inwerkingtreding : 01-01-2014>
Afdeling 2. [1 - Bijzondere regeling van outplacement voor de werknemers van minstens 45 jaar]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-ea64daa6cc8e1070b359d99f (cited by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/7. [1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, doet de werkgever binnen een termijn van vijftien dagen nadat de arbeidsovereenkomst een einde heeft genomen, schriftelijk een geldig outplacementaanbod aan de werknemer.
§ 2. Indien de werkgever binnen de voormelde termijn van vijftien dagen geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen 39 weken na het verstrijken van die termijn schriftelijk in gebreke.
§ 3. De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
§ 4. De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 5. De werknemer mag ten vroegste op het ogenblik waarop de opzegging wordt gegeven zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 83, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-aa4475c9832f0fbd3fce6841 (context by lk-970173de-ea33-4718-b95c-5d23cc163107)

```text
Art. 11/8. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, verkregen overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, doet de werkgever uiterlijk vier weken na de aanvang van de opzeggingstermijn een outplacementaanbod.
Indien de werkgever binnen de voormelde termijn van vier weken geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen een termijn van vier weken na het verstrijken van die termijn schriftelijk in gebreke.
De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 2. De werknemer mag ten vroegste na de betekening van de opzeggingstermijn van de arbeidsovereenkomst zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 84, 011; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-9e7c9e430e17720af7781bea (cited by lk-98faea8c-8908-472f-9fd8-abb8d891c3a0, lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 118. (oude artikel 119) Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld.
TITEL VI. _ DE OVEREENKOMST VOOR TEWERKSTELLING VAN HUISARBEIDERS <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-f3d72cf7751f3ec3490241cc (cited by lk-98faea8c-8908-472f-9fd8-abb8d891c3a0, lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 119.1. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> (§ 1.) Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan. Naargelang het geval betreft het een arbeidsovereenkomst voor werklieden of een arbeidsovereenkomst voor bedienden, zoals geregeld door deze wet. <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
(§ 2. De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is.
De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk.) <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-037c62ae90534de70fcbb520 (cited by lk-98faea8c-8908-472f-9fd8-abb8d891c3a0)

```text
Art. 119.2. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> § 1. Voor zover er in deze titel (of in de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid,) niet wordt van afgeweken, zijn op de overeenkomst voor tewerkstelling van huisarbeiders, naargelang het geval, de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing. <W 2006-07-20/39, art. 242, 062; Inwerkingtreding : 28-07-2006>
§ 2. (Wanneer in het kader van eenzelfde overeenkomst slechts een gedeelte van de prestaties van een werknemer onder de toepassing van deze titel valt, dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht, terwijl de andere prestaties onder de toepassing vallen van de bepalingen betreffende de arbeidsovereenkomsten voor werklieden of bedienden. Op deze overeenkomst zijn, naargelang het geval, de bepalingen van de artikelen 119.4 en 119.5 van toepassing.) <W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-02ca93620cf2779e2b96af10 (context by lk-98faea8c-8908-472f-9fd8-abb8d891c3a0)

```text
Art. 119.3. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 20 is de werkgever ten aanzien van de huisarbeider verplicht om :
1° zo de omstandigheden dit vereisen en behoudens strijdige bepaling, de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;
2° het loon te betalen op de overeengekomen wijze, tijd en plaats.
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

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-6c6b76ed41ce718d7db95f45 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Tekst
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-72bb3360559ae8b088937b7e (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Artikel 1. Voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-1987e33ea5989f40f4481755 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-ad04da36f1ab1ed76026bcbd (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-7efe7040072c97d8690e0a87 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 51, § 7, derde en vierde lid, ingevoegd door de wet van 26 maart 1999;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat, voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, onder normaal loon moet worden verstaan;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-3f335ebb50353caef4f52e16 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012341/justel Link kopiëren
Beeld van de officiële publicatie
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-efe0fea9da9f85170e17e22f (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 3. Dit besluit treedt in werking op 1 oktober 1999.
```

### employment-contracts-act-1978-recopy-2026-12 p-6ec5aac7c38660c45f086607 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae; excerpt; retrieve the complete passage with source.passages)

```text
[... 2908 characters before]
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

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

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

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae, lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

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

### employment-contracts-act-1978-recopy-2026-12 p-dafb0c0057fcedeaa25e0c16 (context by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 37/12. [1 Wanneer de werkgever in onderling akkoord met de werknemer deze laatste vrijstelt van het verrichten van arbeidsprestaties tijdens de opzeggingstermijn, is de werkgever verplicht om de werknemer schriftelijk op de hoogte te brengen van het feit dat de werknemer zich, binnen de maand nadat de vrijstelling is toegekend, moet inschrijven bij de gewestelijke arbeidsbemiddelingsdienst van het gewest waar hij zijn woonplaats heeft.]1
----------
(1)<Ingevoegd bij W 2019-04-07/06, art. 12, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-7ea041b52c64f0db64b696be (cited by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 37/13. [1 Wanneer de werkgever de werknemer ontslaat door middel van een opzeggingstermijn, kan de werkgever aan de werknemer een transitietraject aanbieden of kan de werknemer aan de werkgever vragen om een transitietraject aangeboden te krijgen.
Het in het eerste lid bedoelde transitietraject houdt in dat, in afwijking van het verbod op terbeschikkingstelling van werknemers als bepaald bij artikel 31 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de werknemer tijdens de opzeggingstermijn wordt ter beschikking gesteld aan een andere werkgever-gebruiker door bemiddeling van een uitzendbureau of een gewestelijke openbare dienst voor arbeidsbemiddeling.
De voorwaarden en de duur van de in dit artikel bedoelde terbeschikkingstelling moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de werknemer, de werkgever-gebruiker en het uitzendbureau of de gewestelijke openbare dienst voor arbeidsbemiddeling. Dit geschrift moet worden opgesteld vóór het begin van de terbeschikkingstelling.
Tijdens de periode van terbeschikkingstelling, waarvan de minimumduur door de Koning, bij een in Ministerraad overlegd koninklijk besluit, wordt bepaald, en die maximaal gelijk is aan de te presteren opzeggingstermijn, betaalt de werkgever aan de werknemer het loon uit dat van toepassing is bij de werkgever-gebruiker voor de functie die hij daar uitoefent, of het lopend loon voor de functie bij de werkgever zelf indien dit meer bedraagt dan de verloning bij de werkgever-gebruiker. De werkgever-gebruiker dient evenwel een gedeelte van dit loon te compenseren door betaling aan de werkgever.
De werknemer en de werkgever-gebruiker hebben het recht om vervroegd een einde te stellen aan het transitietraject door middel van een schriftelijke kennisgeving aan elkaar en aan de werkgever van een opzeggingstermijn. Deze opzeggingstermijn wordt vastgesteld volgens artikel 37/2, § 1, van deze wet als de beëindiging uitgaat van de werkgever-gebruiker en volgens artikel 37/2, § 2, van deze wet als de beëindiging uitgaat van de werknemer, en dit op basis van een anciënniteit berekend vanaf het begin van het transitietraject. Indien de werkgever-gebruiker vervroegd een einde stelt aan het transitietraject door middel van een opzeggingstermijn, heeft de werknemer het recht om bij wijze van tegenopzegging met onmiddellijke ingang een einde te maken aan het transitietraject.
De werkgever-gebruiker staat tijdens de terbeschikkingstelling in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk, zoals bedoeld bij artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Indien het transitietraject voleindigd werd, dient de werkgever-gebruiker de werknemer in dienst te nemen met een arbeidsovereenkomst van onbepaalde duur. Indien niet wordt voldaan aan deze verplichting, is de werkgever-gebruiker gehouden aan de werknemer een vergoeding te betalen die gelijk is aan het lopend loon dat overeenstemt met de helft van de termijn van het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker in dienst wordt genomen op grond van een arbeidsovereenkomst, wordt voor het berekenen van de opzegtermijn conform artikel 37/2 van deze wet, ook rekening gehouden met de anciënniteit opgebouwd gedurende het transitietraject.
Wanneer de werknemer na de terbeschikkingstelling door de werkgever-gebruiker wordt in dienst genomen op grond van een arbeidsovereenkomst, behoudt de werknemer de anciënniteit die hij heeft opgebouwd op grond van zijn vorige arbeidsovereenkomst, voor wat de toepassing betreft van de bepalingen die betrekking hebben op de loopbaanonderbreking en het tijdskrediet, met inbegrip van de thematische verloven.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 22, 106; Inwerkingtreding : 20-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-a0593b89c022db1d839e79c7 (context by lk-9e0d5d2f-2d72-4a4c-8673-045928ef8be1)

```text
Art. 38.§ 1. De werknemer kan de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan, als bedoeld in (de artikelen 28, 1°, 2° en 5°) [2 , 30, § 2, 30bis, 30ter]2 [1 ...]1 en 31. <W 1983-11-29/31, art. 2, 006>
Bij opzegging door de werknemer gegeven vóór of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
§ 2. Onverminderd het bepaalde in § 3 van dit artikel en in artikel 40 van de arbeidswet van 16 maart 1971, kan ook de werkgever in de in § 1 bedoelde gevallen de overeenkomst opzeggen tijdens de schorsing van de uitvoering daarvan.
Bij opzegging door de werkgever gegeven vóór of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens die schorsing.
(Bij opzegging door de werkgever gegeven vóór of tijdens de periode van acht weken, bedoeld in artikel 39, derde lid, van de arbeidswet van 16 maart 1971, gedurende dewelke de werkneemster haar verlofdagen van postnatale rust opneemt, houdt de opzeggingstermijn op te lopen tijdens de ganse periode van acht weken.) <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 132>
§ 3. [1 ...]1
----------
(1)<W 2013-12-26/08, art. 26, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/08, art. 9, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-04f6c8284be252cc71db278d (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-d493bc2161fbf74de7a68238 (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 49.[2 § 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de beëindiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1° de datum en de aard van de technische stoornis;
2° de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 § 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, § 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van § 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-31d9ac01945dff6c62706898 (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704, lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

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

### rva-communications-royal-decree-2011 p-2f9920b1d692f59a3ec504fc (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Tekst
```

### rva-communications-royal-decree-2011 p-f76744394b2b52d6650bacea (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Artikel 1.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
Voor wat betreft de eerste maand waarin de werknemer werkloos wordt gesteld in geval van technische stoornis, kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49, § 1, vijfde lid, van de voornoemde wet van 3 juli 1978.
De mededeling bedoeld bij het eerste lid vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis, in voorkomend geval na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van de voornoemde wet van 3 juli 1978;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de aard van de technische stoornis.]1
----------
(1)<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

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

### employment-contracts-act-1978-recopy-2026-12 p-145d86fa06a41355bf2f0453 (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 46bis. <W 1985-07-17/41, art. 8, 010> De bepalingen van dit hoofdstuk zijn ook toepasselijk op de andere minderjarige werknemers dan die welke in deze wet beoogd zijn.
TITEL II. _ DE ARBEIDSOVEREENKOMST VOOR WERKLIEDEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-5e90c29e78d79bc7187961fe (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 47. De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden.
```

### employment-contracts-act-1978-recopy-2026-12 p-93a6aa025365ae55f007b75f (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978-recopy-2026-12 p-33761c146c9f54f6f45484a7 (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-92278fa94c3197b996434662 (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speciën of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-4e5463d1eae91163b8291f2c (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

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

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-35347c55252aeb07af5a9e2c (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Tekst
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-8299b4540343c7ce4c2921ec (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Artikel 1. Voor de toepassing van artikel 50, laatste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-f9a720149dbb3562e262ba60 (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 2. Dit besluit treedt in werking met ingang van 1 januari 1999.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-7d58d48e9283405b15862a02 (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 3. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-c7bf94eeb64e80ef78a8dd5e (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 50, laatste lid, ingevoegd door de wet van 26 maart 1999;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat, voor de toepassing van artikel 50, laatste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, onder normaal loon moet worden verstaan, daar deze bepaling sinds 1 januari 1999 van toepassing is.
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-a24ed7b704ece09c4bf9986e (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012344/justel Link kopiëren
Beeld van de officiële publicatie
```

