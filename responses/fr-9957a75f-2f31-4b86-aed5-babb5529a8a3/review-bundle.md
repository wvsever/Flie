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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 }
]
```

## lk-2447650c-4d22-497f-a726-a7fe880576ff

- inputSha256: `1995a7634997a4202cd995bdfe2727a44a70ae841a905a88d6a5cf1fe8e727e1`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-4bd5da83b59c5bc7ada16e0b (context), accidents-at-work-act-1971/p-8496323eb440686e43ed2ada (cited), accidents-at-work-act-1971/p-56933653d35ea96a5dac30b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2447650c-4d22-497f-a726-a7fe880576ff","kind":"exception","title":"Accidents at Work Act art. 29: the victim may freely choose the care provider, unless the employer runs or joins an approved medical service, designates at least three providers per type of care, states the service, providers and geographic area in the work rules, consults the workers, and the victim is employed by that employer","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-8496323eb440686e43ed2ada","quote":"De getroffene kan de zorgverlener vrij kiezen, behoudens wanneer de volgende voorwaarden vervuld zijn :"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-8496323eb440686e43ed2ada","quote":"de werkgever heeft op eigen kosten een door de Koning erkende medische dienst ingesteld of heeft zich aangesloten bij een erkende medische dienst."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-8496323eb440686e43ed2ada","quote":"de werkgever heeft voor elk type van in de dienst verstrekte zorg ten minste drie zorgverleners aangewezen tot wie de getroffene zich met uitzondering van het verlenen van de eerste zorgen kan wenden;"},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-8496323eb440686e43ed2ada","quote":"de oprichting van of de aansluiting bij de dienst, de namen van de zorgverleners en de geografische afbakening tot waar de verplichting geldt om zich tot de medische dienst te wenden, zijn vermeld in het arbeidsreglement"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-8496323eb440686e43ed2ada","quote":"de werknemers worden geraadpleegd onder de voorwaarden bepaald door de Koning;"},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-8496323eb440686e43ed2ada","quote":"de getroffene is verbonden door een arbeidsovereenkomst met de werkgever in wiens dienst het ongeval gebeurde."},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-8496323eb440686e43ed2ada","quote":"Wanneer de getroffene zich wendt tot een andere zorgverlener dan deze van de medische dienst ingesteld krachtens het eerste lid, vallen de kosten ten laste van de verzekeringsonderneming volgens de voorwaarden en volgens het tarief vastgesteld door de Koning."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-8496323eb440686e43ed2ada","quote":"<W 2002-12-24/31, art. 137, 043; Inwerkingtreding : 22-06-2007>"},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-8496323eb440686e43ed2ada","quote":"<W 2002-12-24/31, art. 137, 043; Inwerkingtreding : 22-06-2007>"}],"actor":{"text":"Work-accident victim, and the employer that wants to direct care to its own medical service.","evidenceIds":["e1","e2"]},"action":{"text":"The victim chooses the care provider freely, unless all of the following are met: the employer has set up at its own cost, or joined, a medical service approved by the King; it has designated at least three providers for each type of care offered (first aid excepted); the service, the providers' names and the geographic area of the obligation are stated in the work rules; the workers have been consulted as the King provides; and the victim has an employment contract with the employer in whose service the accident happened.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Even then, if the victim goes to another provider, the costs are borne by the insurer under the conditions and tariff set by the King.","evidenceIds":["e7"]}],"timing":[{"text":"Current wording in force since 22 June 2007 (law of 24 December 2002).","evidenceIds":["e8"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881. The royal decrees on approval of medical services and worker consultation were not read.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-22","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 29. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6b062846-45d7-4f49-9b7e-7322cdc5fb53

- inputSha256: `507b2b89d03178fa9afae8cc0fdff96bb105ca9146dc81c05c34c3b9d7c33d25`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-71f15286f7d35ade17e9733c (context), accidents-at-work-act-1971/p-8e8dcc4b436c41b1f6d5b001 (cited), accidents-at-work-act-1971/p-f054f14e2668d904a6111ea0 (cited), accidents-at-work-act-1971/p-c988ba98388af36cf2478ea4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b062846-45d7-4f49-9b7e-7322cdc5fb53","kind":"definition","title":"Accidents at Work Act art. 35: for the Act, pay is every amount or monetary advantage granted by the employer because of the employment, including holiday pay (but not for temporary incapacity), excluding reimbursed travel costs, homeworking costs, tools and work clothing, closure indemnities and supplements to social security, and, up to a ceiling, non-recurrent result-linked bonuses; it may not be lower than the collectively agreed pay for the same qualification","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"Voor de toepassing van deze wet wordt als loon beschouwd ieder bedrag of ieder in geld waardeerbaar voordeel dat rechtstreeks of onrechtstreeks door de werkgever aan zijn werknemer wordt toegekend ingevolge de tussen hen bestaande arbeidsverhouding, (alsmede het vakantiegeld)"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"(Het vakantiegeld wordt niet beschouwd als loon voor de berekening van de vergoedingen verschuldigd voor de tijdelijke arbeidsongeschiktheid.)"},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"- de bedragen die worden uitgekeerd als terugbetaling van de verplaatsingskosten die de werknemer werkelijk heeft gemaakt, ten laste van de werkgever;"},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"- de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding alsmede de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen;"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"- de voordelen toegekend ter aanvulling van de sociale zekerheidsregeling, met uitzondering van het aanvullend vakantiegeld."},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"Het in aanmerking te nemen loon kan niet lager zijn dan het loon dat voor een werknemer van dezelfde beroepskwalificatie als de getroffene ingevolge de krachtens de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomst en de paritaire comit"},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"het vakantiegeld als loon beschouwd voor de berekening van de vergoedingen verschuldigd voor de tijdelijke arbeidsongeschiktheid vanaf de datum van het einde van de arbeidsovereenkomst."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"- de bedragen die worden uitgekeerd als terugbetaling van de kosten die verbonden zijn aan de huisarbeid."},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"- de vergoedingen toegekend in geval van sluiting van ondernemingen;"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"<W 2005-07-11/30, art. 2, 049; Inwerkingtreding : 01-07-2005>"},{"id":"e11","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"- de vergoedingen aan de werknemer verschuldigd wanneer de werkgever zijn wettelijke, contractuele of statutaire verbintenissen niet nakomt;"},{"id":"e12","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"hetzij dat de toekenning aan de werknemer haar grondslag vindt in een door de werkgever eenzijdig aangegane verplichting, behalve wegens overwegingen vreemd aan de beroepsactiviteit."},{"id":"e13","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"- de vergoeding wegens uitwinning van de handelsvertegenwoordiger;"},{"id":"e14","sourceId":"accidents-at-work-act-1971","passageId":"p-f054f14e2668d904a6111ea0","quote":"Worden niet als loon beschouwd voor de toepassing van onderhavige wet : de niet-recurrente resultaatsgebonden voordelen die aan de werknemers worden toegekend met toepassing van hoofdstuk II van de wet van 21 december 2007"},{"id":"e15","sourceId":"accidents-at-work-act-1971","passageId":"p-f054f14e2668d904a6111ea0","quote":"ten belope van het plafond bepaald bij artikel 38"},{"id":"e16","sourceId":"accidents-at-work-act-1971","passageId":"p-f054f14e2668d904a6111ea0","quote":"Inwerkingtreding : 17-08-2008"},{"id":"e17","sourceId":"accidents-at-work-act-1971","passageId":"p-f054f14e2668d904a6111ea0","quote":"<W 2008-07-24/35, art. 168, 062; Inwerkingtreding : 17-08-2008>"},{"id":"e18","sourceId":"accidents-at-work-act-1971","passageId":"p-8e8dcc4b436c41b1f6d5b001","quote":"<W 2005-07-11/30, art. 2, 049; Inwerkingtreding : 01-07-2005>"}],"actor":{"text":"Employer, insurer and courts determining the pay on which accident compensation is based.","evidenceIds":["e1"]},"action":{"text":"Count as pay every amount or monetary advantage granted directly or indirectly by the employer because of the employment relationship, whatever its source (individual agreement, company rules, collective agreement, custom, statute or unilateral commitment, the last except where made for reasons foreign to the professional activity), together with holiday pay.","evidenceIds":["e1","e12"]},"conditions":[{"text":"Not pay: reimbursement of travel costs actually incurred by the worker and borne by the employer; reimbursement of homeworking costs; tools or work clothing provided, or sums paid instead of providing them; closure indemnities; the sales representative's eviction (goodwill) indemnity; amounts owed because the employer breached its obligations; and supplements to social security other than supplementary holiday pay.","evidenceIds":["e3","e8","e4","e9","e13","e11","e5"]},{"text":"Holiday pay is not counted for temporary incapacity, except for a white-collar worker whose contract has ended, from the end date.","evidenceIds":["e2","e7","e10"]}],"exceptions":[{"text":"Art. 35bis: non-recurrent result-linked benefits granted under chapter II of the law of 21 December 2007 (and under the public-enterprise scheme of the law of 24 July 2008) are not pay for this Act, up to the ceiling set by art. 38, section 3novies, of the law of 29 June 1981. The amount of that ceiling is not in the archived text and is not stated here. In force since 17 August 2008.","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"The pay taken into account may not be lower than the pay set by collective agreement for a worker of the same professional qualification.","evidenceIds":["e6"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881. The King may widen or restrict the notion of pay; royal decrees doing so were not read. The base-wage rules of arts. 34 and 36 were not read in this batch.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","For Flie: PC 124 travel allowances and tool or clothing allowances reimbursing costs are excluded on this wording, but whether a flat-rate allowance counts as reimbursement of costs actually incurred was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: added the art. 35bis exception (non-recurrent result-linked benefits up to the ceiling of art. 38, section 3novies, of the law of 29 June 1981), which the earlier text omitted. The ceiling amount was not read in an archived source and is unknown here. The title's list of exclusions is therefore not exhaustive of the carve-outs in art. 35bis; the royal decrees under art. 35 remain unread."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-08-17","evidenceIds":["e17","e18"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 35bis, Art. 35. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d771d88f-8d08-40a7-8545-c030ef35749d

- inputSha256: `928bd5631350b1b990af7db7b8c9543bf0fbbf092f977f6e97a6032319bfb1d0`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-c988ba98388af36cf2478ea4 (context), accidents-at-work-act-1971/p-572b3e6d637172146b905062 (cited), accidents-at-work-act-1971/p-7fa26339daaa23799b7adae9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d771d88f-8d08-40a7-8545-c030ef35749d","kind":"financial","title":"Accidents at Work Act art. 37: for a victim drawing a Belgian or foreign retirement or survivor's pension, the reference period is complete only if the whole year was worked under the actual pensioner work regime, missing days or hours are filled with a hypothetical wage, the base wage is capped at any authorised-work limit, and art. 37bis does not apply","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"Wanneer de getroffene op het ogenblik van het ongeval geniet van een Belgisch of een buitenlands rust- of overlevingspensioen"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"is de referteperiode maar volledig wanneer de getroffene gedurende het ganse jaar arbeid heeft verricht overeenkomstig het of de werkelijke arbeidsregime(s) als gepensioneerde;"},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"wordt het loon aangevuld met een hypothetisch loon dat gelijk is aan de vermenigvuldiging van het aantal ontbrekende dagen of uren met het loon waarop het slachtoffer recht heeft, gedeeld door het aantal dagen of uren waarop tijdens de referteperiode arbeid werd verricht;"},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"indien de getroffene onderworpen is aan een socialezekerheidsstelsel of sociaal voorzorgstelsel met grenzen van toegelaten arbeid, wordt het basisloon tot deze grens beperkt;"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"artikel 37bis is niet van toepassing."},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"(1)<W 2018-12-21/49, art. 31, 095; Inwerkingtreding : 27-01-2019>"},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"<W 2018-12-21/49, art. 31, 095; Inwerkingtreding : 27-01-2019>"}],"actor":{"text":"Insurer computing compensation for a work-accident victim who already draws a retirement or survivor's pension.","evidenceIds":["e1"]},"action":{"text":"Sets the base wage for permanent and temporary incapacity as follows: the reference period counts as complete only if the victim worked the whole year under the actual pensioner work regime(s); if it is incomplete, or the pension started less than a year ago, the pay is topped up with a hypothetical wage (missing days or hours times the pay due, divided by the days or hours worked in the reference period); if the victim is subject to a scheme with limits on authorised work, the base wage is capped at that limit; art. 37bis (part-time) does not apply.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"Current wording in force since 27 January 2019 (law of 21 December 2018).","evidenceIds":["e6"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881. Art. 34 (reference period) was not read.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-27","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9bd785b2-358f-4651-84cb-7854d815cefb

- inputSha256: `13faad597661daa0383012bd2dae75958bcd53780132a7ff2b7208920f9c54d6`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-572b3e6d637172146b905062 (cited), accidents-at-work-act-1971/p-7fa26339daaa23799b7adae9 (cited), accidents-at-work-act-1971/p-10d254e55053d7f9ac289109 (context), accidents-at-work-act-1971/p-c988ba98388af36cf2478ea4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bd785b2-358f-4651-84cb-7854d815cefb","kind":"financial","title":"Accidents at Work Act art. 37bis: for a part-time worker, the base wage for temporary-incapacity compensation is set only from the pay due under the part-time contract, or from the pay due under all part-time contracts where the worker has several","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-7fa26339daaa23799b7adae9","quote":"wordt het basisloon voor de berekening van de vergoedingen voor tijdelijke arbeidsongeschiktheid vastgesteld uitsluitend met inachtneming van het loon dat verschuldigd is krachtens voormelde arbeidsovereenkomst."},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-7fa26339daaa23799b7adae9","quote":"Wanneer de getroffene is tewerkgesteld krachtens meerdere arbeidsovereenkomsten (als deeltijdse werkenemer)"},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-7fa26339daaa23799b7adae9","quote":"vastgesteld met inachtneming van de lonen die hem krachtens voornoemde arbeidsovereenkomsten verschuldigd zijn."},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-7fa26339daaa23799b7adae9","quote":"<KB 2001-06-10/58, art. 25, 038; Inwerkingtreding : 01-01-2003>"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-7fa26339daaa23799b7adae9","quote":"Wanneer de getroffene is tewerkgesteld krachtens een arbeidsovereenkomst (als deeltijdse werknemer)"},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"Wanneer de getroffene op het ogenblik van het ongeval geniet van een Belgisch of een buitenlands rust- of overlevingspensioen"},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"artikel 37bis is niet van toepassing."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"Inwerkingtreding : 27-01-2019"},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-572b3e6d637172146b905062","quote":"<W 2018-12-21/49, art. 31, 095; Inwerkingtreding : 27-01-2019>"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-7fa26339daaa23799b7adae9","quote":"<KB 2001-06-10/58, art. 25, 038; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"Insurer computing temporary-incapacity compensation for a part-time worker, using pay data supplied by the employer.","evidenceIds":["e1","e5"]},"action":{"text":"Sets the base wage for temporary incapacity solely from the pay due under the part-time employment contract; where the worker has several part-time contracts, from the pay due under all of them.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 37, d): art. 37bis does not apply to a victim who, at the time of the accident, draws a Belgian or foreign retirement or survivor's pension; art. 37 then sets the base wage (see lk-d771d88f-8d08-40a7-8545-c030ef35749d). In force since 27 January 2019.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Current wording ('as part-time worker') in force since 1 January 2003.","evidenceIds":["e4"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881. Art. 34 and the art. 39 annual pay ceiling were not read in this batch. Art. 37ter (not read in detail for this record) sets the base wage for temporary incapacity of at most thirty days from the average daily wage, without prejudice to arts. 37, 37bis and 39; its interaction with this rule is not assessed here.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: added the art. 37, d) exception (art. 37bis does not apply to a victim drawing a Belgian or foreign retirement or survivor's pension) and corrected the earlier description of art. 37ter, which concerns temporary incapacity of at most thirty days, not permanent incapacity of part-time workers. No EXCEPTION_TO relationship was added: the exception is stated in lk-d771d88f-8d08-40a7-8545-c030ef35749d, and this record is the general rule, not an exception to that one."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-27","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 37, Art. 37bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0

- inputSha256: `6988852cd438c1e5f2c527291b62c5f4097bea92e0b8f45c91b1eeaafee0bb85`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-73b058cbe9f191d69c3845b8 (context), accidents-at-work-act-1971/p-7c1fbed08a351178779ef9ac (cited), accidents-at-work-act-1971/p-a828203a57dc251368efad8a (cited), accidents-at-work-act-1971/p-5913f94b2ed9c87a0e671b3f (context), accidents-at-work-act-1971/p-54a1afb2af3d02befd526561 (cited), accidents-at-work-act-1971/p-2e3f355c676558b3b214c873 (context), accidents-at-work-act-1971/p-580946cf9499e940a5342ec2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0","kind":"definition","title":"Accidents at Work Act art. 8 § 1: an accident on the way to and from work is a work accident; the way is the normal route between residence and workplace (from leaving to re-crossing the threshold), including reasonable detours for car-pooling and taking children to childcare or school; the worker is deemed at work during union or works-council duties, training in working hours and visits to the occupational physician","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"Wordt eveneens als arbeidsongeval aangezien het ongeval dat zich voordoet op de weg naar en van het werk."},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"Onder de weg naar en van het werk wordt verstaan het normale trajekt dat de werknemer moet afleggen om zich van zijn verblijfplaats te begeven naar de plaats waar hij werkt, en omgekeerd."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"in het kader van gemeenschappelijk woon-werkverkeer"},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"met het oog op het wegbrengen of ophalen van de kinderen naar of van de kinderopvangplaats of de school."},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"Het trajekt van of naar de verblijfplaats begint zodra de werknemer de dorpel van zijn hoofd- of tweede verblijf verlaat en eindigt zodra deze weer overschreden wordt."},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"De werknemer wordt geacht zich eveneens op de plaats waar hij werkt te bevinden, wanneer hij onder meer:"},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"met de uitdrukkelijke of stilzwijgende toelating van de werkgever vormingslessen bijwoont welke tijdens de normale arbeidsuren plaatshebben."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"een vergadering van de ondernemingsraad of het veiligheidscomit"},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"zich aanmeldt bij de [3 preventieadviseur-arbeidsarts]3"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"Het traject blijft normaal indien de werknemer de nodige en redelijkerwijze te verantwoorden omwegen maakt"},{"id":"e11","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"met de uitdrukkelijke of stilzwijgende toelating van de werkgever een opdracht als vakbondsafgevaardigde of vertegenwoordiger van de werknemers vervult;"},{"id":"e12","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"voor een spontane raadpleging in toepassing van de wetgeving op het gezondheidstoezicht van de werknemers;"},{"id":"e13","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"<W 1991-07-12/33, art. 1, 019; Inwerkingtreding : 06-10-1991>"},{"id":"e14","sourceId":"accidents-at-work-act-1971","passageId":"p-54a1afb2af3d02befd526561","quote":"Inwerkingtreding : 1 januari 1972"},{"id":"e15","sourceId":"accidents-at-work-act-1971","passageId":"p-a828203a57dc251368efad8a","quote":"<KB 2021-11-07/05, art. 6, 098; Inwerkingtreding : 12-12-2021>"}],"actor":{"text":"Worker travelling between residence and workplace, and the employer, insurer and courts applying the Act.","evidenceIds":["e1","e2"]},"action":{"text":"Treats an accident on the way to and from work as a work accident; the way is the normal route the worker must take from residence to workplace and back, starting when the worker leaves the threshold of the main or second residence and ending when it is crossed again.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The route stays normal with necessary and reasonably justified detours for joint commuting with others in a vehicle, or to take children to or collect them from childcare or school.","evidenceIds":["e10","e3","e4","e13"]},{"text":"The worker is also deemed to be at the workplace when, among other things, carrying out union-delegate or worker-representative duties there with the employer's express or tacit permission, attending a works-council or safety-committee meeting, attending training during normal working hours with the employer's permission, or reporting to the occupational physician for a spontaneous consultation or a pre-return visit.","evidenceIds":["e6","e11","e8","e7","e12","e9"]}],"timing":[{"text":"The Act is in force from 1 January 1972; the detour rules from 6 October 1991.","evidenceIds":["e14","e13"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881. Art. 8 § 2 (assimilated routes) is a separate proposition.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","For Flie: Flie does not track location; any route or travel-time record (for example mobility allowances or travel time under PC 124) is a separate record and does not establish the 'normal route'.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-12-12","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 8. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4c0e63fd-3e1b-4f3c-bc73-d31cd0f273f4

- inputSha256: `9276d90bfed749fe687ba9c3b0eb33c5d0000c1e17ab42213863d8b8e1a9ed74`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-a828203a57dc251368efad8a (context), accidents-at-work-act-1971/p-580946cf9499e940a5342ec2 (cited), accidents-at-work-act-1971/p-e308a8a51e3b2deb8574939d (context), accidents-at-work-act-1971/p-5913f94b2ed9c87a0e671b3f (context), accidents-at-work-act-1971/p-54a1afb2af3d02befd526561 (cited), accidents-at-work-act-1971/p-2e3f355c676558b3b214c873 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c0e63fd-3e1b-4f3c-bc73-d31cd0f273f4","kind":"definition","title":"Accidents at Work Act art. 9: when the victim or their beneficiaries show, besides the injury, a sudden event, the injury is presumed, unless disproved, to have been caused by an accident","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-580946cf9499e940a5342ec2","quote":"Wanneer de getroffene of zijn rechthebbenden benevens het bestaan van het letsel, een plotselinge gebeurtenis aanwijzen, wordt het letsel, behoudens tegenbewijs, vermoed door een ongeval te zijn veroorzaakt."},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-54a1afb2af3d02befd526561","quote":"Inwerkingtreding : 1 januari 1972"},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-54a1afb2af3d02befd526561","quote":"Inwerkingtreding : 1 januari 1972"}],"actor":{"text":"Victim of an alleged work accident, or their beneficiaries.","evidenceIds":["e1"]},"action":{"text":"Benefits from a presumption that the injury was caused by an accident once they establish the injury and a sudden event; the presumption holds unless the contrary is proven.","evidenceIds":["e1"]},"timing":[{"text":"The Act is in force from 1 January 1972.","evidenceIds":["e2"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881. With art. 7, the victim must still establish the sudden event and that it occurred during performance of the contract; the case law on 'sudden event' was not read.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","For Flie: a short factual incident note made at the time (what happened, where, when) can help establish the sudden event; Flie must not suggest it settles the question.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1972-01-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d22a2c7f-a9e3-487a-9ff1-f7df2a03194c

- inputSha256: `db018001f67dee3c1f4c4500232d57a302d14bdd08dfb5b056426cf6ef66ee1d`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-6d0d6f6dd9798d7c19cdc3a6 (context), annual-holidays-laws-1971/p-4600dedc07860508b9071ada (cited), annual-holidays-laws-1971/p-7931a8303aa0c13ee5d5d658 (cited), annual-holidays-laws-1971/p-d73ac4397e4e0c80ead390c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22a2c7f-a9e3-487a-9ff1-f7df2a03194c","kind":"reference","title":"Annual holidays laws arts. 10 and 11: assimilated inactivity days and their fictitious wage are set by royal decree, with possible sector derogations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-4600dedc07860508b9071ada","quote":"bepaalt de Koning de met (dagen normale werkelijke arbeid) gelijkgestelde inactiviteitsdagen, de voorwaarden waaronder zij kunnen in aanmerking worden genomen, alsmede het fictief loon dat voor de berekening van het vakantiegeld van de gelijkgestelde dagen als grondslag moet dienen."},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-4600dedc07860508b9071ada","quote":"Op voorstel van het betrokken paritair orgaan en na raadpleging van de Nationale Arbeidsraad, kan de Koning aan sommige nijverheidstakken afwijkingen toestaan van de bepalingen van het eerste lid."},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-7931a8303aa0c13ee5d5d658","quote":"De Koning bepaalt voor de hoofdarbeiders, voor de zeevarende officieren en daarmede gelijkgestelde personen, de inactiviteitsdagen die met (dagen normale werkelijke arbeid) worden gelijkgesteld"},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-4600dedc07860508b9071ada","quote":"<KB 2001-06-10/58, art. 15, 020; Inwerkingtreding : 01-01-2003>"},{"id":"e5","sourceId":"annual-holidays-laws-1971","passageId":"p-7931a8303aa0c13ee5d5d658","quote":"<KB 2001-06-10/58, art. 16, 020; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"The King (royal decree).","evidenceIds":["e1","e3"]},"action":{"text":"Determines which inactivity days are assimilated to normal actual work days, the conditions for counting them, and the fictitious wage used to compute holiday pay for those days; art. 11 gives the same power separately for white-collar workers.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"On proposal of the joint body concerned and after consulting the National Labour Council, the King may allow derogations for some industries.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Delegation provision only. The actual list of assimilated days is in the royal decree of 30 March 1967 (arts. 16 to 21 for manual workers, 41 to 44 for white-collar workers); see the separate propositions. Whether a construction-specific derogation exists under art. 10, second paragraph, was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 10, Art. 11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43

- inputSha256: `15d99d767da8acf3b238cb65c3df8db062c9cf59fcf5755143986c46e914984e`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-0c283cdc0063b1fcf42f9577 (context), annual-holidays-laws-1971/p-0d221035e1c5fdc54647b372 (cited), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context), annual-holidays-laws-1971/p-bf2a18f53c227ae7cda93371 (context), annual-holidays-laws-1971/p-71d1ba5f28630db8cc28db96 (cited), annual-holidays-laws-1971/p-355a812e319e1d504c4a2ae7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43","kind":"prohibition","title":"Annual holidays laws art. 2: holiday right proportional to service, acquired despite contrary agreement, and cannot be waived","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-0d221035e1c5fdc54647b372","quote":"hebben recht op een jaarlijkse vakantie naar verhouding tot hun dienstprestaties"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-0d221035e1c5fdc54647b372","quote":"Het recht op vakantie is aan de werknemers verworven niettegenstaande elke strijdige overeenkomst. Het is de werknemer verboden van de vakantie waarop hij recht heeft, af te zien."},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-71d1ba5f28630db8cc28db96","quote":"Inwerkingtreding : 10 oktober 1971"}],"actor":{"text":"Employees covered by art. 1 of the coordinated laws, in full-time or part-time work arrangements.","evidenceIds":["e1"]},"action":{"text":"They are entitled to annual holiday in proportion to their service; the right is acquired notwithstanding any contrary agreement and the employee is prohibited from waiving holiday to which they are entitled.","evidenceIds":["e1","e2"]},"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Art. 1 (scope) and the royal decree's rules on transition between full-time and part-time work were not read for this proposition. For Flie this suggests a holiday request flow must not offer a 'waive holiday' or 'sell holiday' option; that is a product inference, not part of the text."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-10-10","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4c7fac24-d0f4-4401-a80c-9b328b423ee5

- inputSha256: `77438cb098f9ada3c392f5168c0af1b47b1487ebe8fae2c000e2dce1579737a8`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-f74582756d59661f5b26cf04 (context), annual-holidays-laws-1971/p-d156190044495989f6b7546f (cited), annual-holidays-laws-1971/p-0cdeada9c0b69d8bc7c95f07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c7fac24-d0f4-4401-a80c-9b328b423ee5","kind":"financial","title":"Annual holidays laws art. 21: for white-collar workers, holiday pay for assimilated inactivity days is borne by the employer at the time of the event","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-d156190044495989f6b7546f","quote":"is de financiering van het vakantiegeld met betrekking tot de gelijkgestelde inactiviteitsdagen ten laste van de werkgever bij wie de belanghebbende werkzaam is op het tijdstip van de gebeurtenis welke de inactiviteit ten gevolge heeft."},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-d156190044495989f6b7546f","quote":"Voor de hoofdarbeiders"},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-d156190044495989f6b7546f","quote":"<W 2002-12-24/31, art. 179, 023; Inwerkingtreding : 01-07-2003>"}],"actor":{"text":"The employer of a white-collar worker (hoofdarbeider) or seafaring officer at the time of the event causing inactivity.","evidenceIds":["e1","e2"]},"action":{"text":"Bears the financing of holiday pay relating to the assimilated inactivity days.","evidenceIds":["e1"]},"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Applies to white-collar workers (e.g. office staff of a construction company), not to manual construction workers whose holiday pay is financed through the holiday funds (art. 18). Artists covered by the workers' social security scheme are excluded from the white-collar category by the bracketed wording, not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-07-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 21. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-940eabd5-7ee8-43fb-96c4-59edc7d3d2f2

- inputSha256: `0237a411ccc2e330b168aaae01b5fad5c0b408fa3dad3929a44c15e5b28adf10`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-f8ecbcefe86d33fed61fba10 (context), annual-holidays-laws-1971/p-e5ba60d7d03478dd87bfd251 (cited), annual-holidays-laws-1971/p-5430d384cd60c8644bce1526 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-940eabd5-7ee8-43fb-96c4-59edc7d3d2f2","kind":"deadline","title":"Annual holidays laws art. 46bis, para. 1: a manual worker's claim for payment of holiday pay is time-barred after three years from the end of the holiday service year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-e5ba60d7d03478dd87bfd251","quote":"De vordering met het oog op de uitbetaling van het vakantiegeld van een arbeider of een leerling-arbeider"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-e5ba60d7d03478dd87bfd251","quote":"verjaart na (drie jaar), vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft."},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-e5ba60d7d03478dd87bfd251","quote":"Er mag niet afgezien worden van het voordeel van de in de vorige leden bedoelde verjaringen. Een aangetekende brief volstaat om een bij dit artikel bepaalde verjaring te stuiten. De stuiting kan hernieuwd worden. Een stuiting die jegens de Rijksdienst voor jaarlijkse vakantie of een bijzonder vakantiefonds verricht wordt geldt voor alle vakantiefondsen."},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-e5ba60d7d03478dd87bfd251","quote":"<W 2008-12-22/32, art. 88, 1°, 026; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"A manual worker or apprentice manual worker claiming holiday pay.","evidenceIds":["e1"]},"action":{"text":"The claim for payment of holiday pay is time-barred after three years.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A registered letter interrupts the limitation period and the interruption may be renewed; an interruption made towards the RJV or a special holiday fund applies to all holiday funds. The benefit of limitation cannot be waived.","evidenceIds":["e3"]}],"timing":[{"text":"Three years from the end of the holiday service year to which the holiday pay relates.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Claim is against the holiday fund, not the employer; no employer obligation is created. Relevant to how long Flie data supporting a disputed holiday-pay claim may be useful, but this does not by itself set a retention period. The bracketed 'drie jaar' was substituted by a 2008 act (in force 1 January 2010 per annotation), not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 46bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fa6818dd-73f2-4d08-8cb8-d459224bd6b1

- inputSha256: `5d606a453bdfda555bd1844d032861589808e6bb123937c82abf2c82616b82a5`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-f8ecbcefe86d33fed61fba10 (context), annual-holidays-laws-1971/p-e5ba60d7d03478dd87bfd251 (cited), annual-holidays-laws-1971/p-5430d384cd60c8644bce1526 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa6818dd-73f2-4d08-8cb8-d459224bd6b1","kind":"deadline","title":"Annual holidays laws art. 46bis, paras. 2-4: recovery of unduly paid manual-worker holiday pay within three years (two for a fund error, five for fraud) and a three-month appeal deadline","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-e5ba60d7d03478dd87bfd251","quote":"De vordering met het oog op de terugvordering van het vakantiegeld"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-e5ba60d7d03478dd87bfd251","quote":"verjaart na (drie jaar) vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft. (Deze termijn bedraagt twee jaar vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft in geval van een vergissing toe te schrijven aan het vakantiefonds.)"},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-e5ba60d7d03478dd87bfd251","quote":"wordt de termijn gebracht op vijf jaar vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft, indien de ten onrechte uitbetaalde uitkeringen werden verkregen door bedrieglijke handelingen of door valse of opzettelijk onvolledige verklaringen."},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-e5ba60d7d03478dd87bfd251","quote":"Het beroep tegen de beslissingen tot terugvordering moet, op straffe van verval, ingediend worden binnen drie maanden vanaf de kennisgeving van de beslissing of de kennisneming ervan in geval van gebrek aan kennisgeving."},{"id":"e5","sourceId":"annual-holidays-laws-1971","passageId":"p-e5ba60d7d03478dd87bfd251","quote":"<W 2008-12-22/32, art. 88, 2°, 026; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The holiday fund recovering holiday pay unduly granted to a manual worker; the worker appealing a recovery decision.","evidenceIds":["e1","e4"]},"action":{"text":"The recovery claim is time-barred after the stated periods; an appeal against a recovery decision must be lodged within three months on pain of forfeiture.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Five years applies where the undue payments were obtained by fraudulent acts or false or deliberately incomplete declarations.","evidenceIds":["e3"]}],"exceptions":[{"text":"Two years where the error is attributable to the holiday fund.","evidenceIds":["e2"]}],"timing":[{"text":"Three years (general), two years (fund error), five years (fraud), each from the end of the holiday service year concerned; appeal within three months of notification or knowledge.","evidenceIds":["e2","e3","e4"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Fund-side recovery; no direct employer action. Errors in employer quarterly declarations (e.g. assimilated days reported by a construction employer) could lead to recovery, but that link is an inference not stated in this passage. The rule on fraudulent subjection to social security in para. 3 was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 46bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ea87c840-c361-49fd-ae1a-709eaf4a720a

- inputSha256: `0486eec856e14828f0a5fc45ca0cc90d5e1ad14dada9e3d627d2919011aaedaa`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-567b0b5bb6ff7c0d176ee65a (context), annual-holidays-laws-1971/p-6d0d6f6dd9798d7c19cdc3a6 (cited), annual-holidays-laws-1971/p-4600dedc07860508b9071ada (context), annual-holidays-royal-decree-1967/p-2c9931ca088087dbd3792716 (context), annual-holidays-royal-decree-1967/p-3c29d8b7ca7f840b0151338a (cited), annual-holidays-royal-decree-1967/p-d75249462be063d36f05ae14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea87c840-c361-49fd-ae1a-709eaf4a720a","kind":"deadline","title":"Royal decree 30 March 1967 art. 24 (with laws art. 9bis): order of payment of a deceased manual worker's holiday pay and one-year application deadline","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-6d0d6f6dd9798d7c19cdc3a6","quote":"De Koning bepaalt de personen aan wie het vakantiegeld van een overleden arbeider of leerling-arbeider wordt uitbetaald"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"In geval van overlijden van de gerechtigde op een vakantiegeld voor arbeider of leerling-arbeider wordt het verschuldigde vakantiegeld uitbetaald in volgende orde :"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"aan de echtgenoot met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"Op straffe van verval worden de aanvragen tot uitbetaling van het vakantiegeld ingediend binnen een termijn van "},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"Die termijn gaat in op de dag van het overlijden van de gerechtigde of op de dag van de verzending van de kennisgeving van de beslissing indien dit plaats had na het overlijden."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"Het verschuldigd vakantiegeld wordt van ambtswege aan de in het eerste lid, 1"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"De overige hierboven vermelde rechthebbenden die dit vakantiegeld te hunnen voordele wensen te bekomen, richten een aanvraag rechtstreeks tot de Rijksdienst voor jaarlijkse vakantie of het bevoegd Bijzonder vakantiefonds."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"aan de persoon die de begrafeniskosten heeft betaald, beperkt tot het bedrag van de werkelijk gedragen kosten."},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"<KB 2003-11-09/35, art. 1, 036; Inwerkingtreding : 01-01-2004>"},{"id":"e10","sourceId":"annual-holidays-laws-1971","passageId":"p-6d0d6f6dd9798d7c19cdc3a6","quote":"<W 2002-12-24/31, art. 169, 023; Inwerkingtreding : 10-01-2003>"}],"actor":{"text":"The RJV or competent special holiday fund paying the holiday pay of a deceased manual worker; survivors applying for it.","evidenceIds":["e1","e2"]},"action":{"text":"Holiday pay due is paid in a fixed order, starting with the spouse with whom the worker cohabited at death and ending with the person who paid the funeral costs, limited to costs actually borne; the intermediate ranks are cohabiting children, other cohabitants and the person who paid care costs.","evidenceIds":["e2","e3","e8"]},"conditions":[{"text":"The first-ranked (and failing that, second-ranked) beneficiaries are paid ex officio; the other beneficiaries apply directly to the RJV or the competent special holiday fund.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Applications must be made within one year from the death or from the sending of the decision notice if later, on pain of forfeiture.","evidenceIds":["e4","e5"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Fund-side procedure; no employer action and limited relevance to Flie (at most, Flie should not be the channel for survivor payments). The 'one year' wording contains a replacement character in the extraction and is quoted only up to it. Erasure of a deceased person's data in Flie is governed elsewhere."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2004-01-01","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 24, Art. 9bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3f6511ca-9903-4a0f-bfef-b31444533253

- inputSha256: `a7be79b6c73bcbf061d14104d9294f323c86d12fab89f4082fd13e9a7f0dd447`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-b1c7894082b53cdb63c9edbd (context), annual-holidays-royal-decree-1967/p-1667f3c115106c9eb61dc4d0 (cited), annual-holidays-royal-decree-1967/p-c896042ce189fc3f784bbadd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f6511ca-9903-4a0f-bfef-b31444533253","kind":"definition","title":"Royal decree 30 March 1967 art. 16, 17° to 24°: further interruption days assimilated to normal work for manual workers' holiday pay","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1667f3c115106c9eb61dc4d0","quote":"de feestdagen en vervangingsdagen tijdens een periode van tijdelijke werkloosheid"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1667f3c115106c9eb61dc4d0","quote":"een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1667f3c115106c9eb61dc4d0","quote":"een adoptieverlof."},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1667f3c115106c9eb61dc4d0","quote":"de periodes van tijdelijke aanpassing van de arbeidsduur"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1667f3c115106c9eb61dc4d0","quote":"het verlof voor pleegzorg bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1667f3c115106c9eb61dc4d0","quote":"het gecumuleerde totaal van de borstvoedingspauzes"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1667f3c115106c9eb61dc4d0","quote":"pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1667f3c115106c9eb61dc4d0","quote":"<KB 2019-12-20/31, art. 1, 058; Inwerkingtreding : 01-01-2020>"}],"actor":{"text":"Manual workers (title II) whose work is interrupted for the listed causes.","evidenceIds":["e1"]},"action":{"text":"Days of interruption for the listed causes are assimilated to normal actual work days for calculating holiday pay.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Public holidays and replacement days falling in a period of temporary unemployment (royal decree of 18 April 1974, art. 13, para. 2).","evidenceIds":["e1"]},{"text":"Paternity (birth) leave and adoption leave under the Act of 3 July 1978.","evidenceIds":["e2","e3"]},{"text":"Periods of temporary crisis adjustment or reduction of working time under the 2002 programme act and the act of 19 June 2009.","evidenceIds":["e4"]},{"text":"Foster-care leave, foster-parent leave and the cumulated total of breastfeeding breaks under CAO no. 80.","evidenceIds":["e5","e6","e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","This passage holds only items 17° to 24° of art. 16; items 1° to 16° (work accident, illness, maternity rest, military duty, civic duties, union mission, social promotion, strike, lock-out, temporary unemployment for economic reasons, prophylactic leave, maternity protection) precede it in the archive and were read for context only (block 140-159). Duration limits (art. 18) and conditions (art. 19) apply. For Flie, absence types that map to assimilated days should be kept distinct in the payroll export; whether temporary unemployment for bad weather is assimilated under this list or another provision was not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 16. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11

- inputSha256: `892f70141212c772304da2c8133fe18f8176745844294ef892f3541d1d7ecbaf`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-c896042ce189fc3f784bbadd (context), annual-holidays-royal-decree-1967/p-60178956327fef8678741b68 (cited), annual-holidays-royal-decree-1967/p-e7f62625578fea8ae7a1b4e5 (cited), annual-holidays-royal-decree-1967/p-b563d7be23efc5f483a5a830 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11","kind":"threshold","title":"Royal decree 30 March 1967 art. 18: limits on how long work-interruption days stay assimilated for manual workers (twelve months for illness or non-work accident; relapse within 14 days continues the earlier period)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"De duur van de gelijkstelling wordt beperkt :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"tot de periode van tijdelijke algehele ongeschiktheid;"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"tot de eerste twaalf maanden der periode van tijdelijke gedeeltelijke ongeschiktheid volgend op een tijdelijke algehele ongeschiktheid op voorwaarde dat het erkende percentage van tijdelijke gedeeltelijke ongeschiktheid minstens 66 pct. weze"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"bij ziekte niet bedoeld sub 1"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":": tot de eerste twaalf maanden van de arbeidsonderbreking."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"Elke nieuwe arbeidsonderbreking welke zich wegens ziekte voordoet na een werkhervatting waarvan de duur geen veertien dagen bereikt wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-60178956327fef8678741b68","quote":"komen niet in aanmerking voor de toepassing van de beperking van de duur der gelijkstellingen waarvan sprake in onderhavig artikel."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e7f62625578fea8ae7a1b4e5","quote":"<KB 2018-06-07/05, art. 2, 056; Inwerkingtreding : 01-01-2018>"}],"actor":{"text":"Manual workers whose work is interrupted for causes listed in art. 16.","evidenceIds":["e1"]},"action":{"text":"Assimilation of interruption days is limited in duration per cause.","evidenceIds":["e1"]},"conditions":[{"text":"Work accident or occupational disease: the period of temporary total incapacity, plus the first twelve months of subsequent temporary partial incapacity if recognised at 66% or more (the 66% condition does not apply in certain return-to-work cases).","evidenceIds":["e2","e3"]},{"text":"Illness or accident not related to work: the first twelve months of the interruption.","evidenceIds":["e4","e5"]},{"text":"A new interruption for illness (and likewise for accident) after a resumption of less than fourteen days is treated as a continuation of the earlier interruption.","evidenceIds":["e6"]}],"exceptions":[{"text":"Interruption days that under art. 17 are regarded as normal actual work days are not subject to these limits.","evidenceIds":["e7"]}],"quantities":[{"text":"Twelve months; 66% partial incapacity; resumption shorter than fourteen days.","evidenceIds":["e3","e5","e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Items 4° to 14° (maternity and paternity, military service, home workers, breastfeeding, adoption, crisis measures, foster care) set further limits not summarised here. Art. 17 was not read. For Flie, the 14-day relapse rule matters if Flie ever summarises sickness periods for payroll; Flie should pass dated absence records rather than compute assimilation (product inference)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 18. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-92944cfc-e776-4ed7-be45-9fa888a27c35

- inputSha256: `7276abd10c0d16e41f5ee825469c464599418ce3aa7f213c71a50a66b7e34288`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-b563d7be23efc5f483a5a830 (context), annual-holidays-royal-decree-1967/p-e72a9447833bca47e7aa0279 (cited), annual-holidays-royal-decree-1967/p-c38cbd5dfab7430dd23601f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92944cfc-e776-4ed7-be45-9fa888a27c35","kind":"obligation","title":"Royal decree 30 March 1967 art. 20: who confirms the number of interruption days for manual workers' assimilation (employer for lock-out and economic temporary unemployment)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e72a9447833bca47e7aa0279","quote":"De juistheid van het aantal dagen van arbeidsonderbreking wordt bevestigd :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e72a9447833bca47e7aa0279","quote":"door de verzekeringsinstelling of door de werkgever al naar gelang een verzekeringscontract aangegaan werd of niet"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e72a9447833bca47e7aa0279","quote":"door de verzekeringsinstelling of door de werkgever naargelang de arbeider een schadeloosstelling geniet of niet krachtens een bepaling van de wetgeving op de sociale zekerheid"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e72a9447833bca47e7aa0279","quote":"door de werkgever, voor de in artikel 16, 12"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e72a9447833bca47e7aa0279","quote":"De Rijksdienst voor jaarlijkse vakantie evenals de Bijzondere vakantiefondsen verifi"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e72a9447833bca47e7aa0279","quote":"door de Rijksdienst voor arbeidsvoorziening voor de arbeidsonderbrekingen bedoeld bij artikel 16, 13"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e72a9447833bca47e7aa0279","quote":"<KB 2019-12-20/31, art. 3, 058; Inwerkingtreding : 01-01-2020>"}],"actor":{"text":"Insurers, employers, authorities, union or court secretariats and the National Employment Office, depending on the cause of interruption.","evidenceIds":["e1"]},"action":{"text":"Confirm the accuracy of the number of interruption days assimilated for manual workers' holiday pay.","evidenceIds":["e1"]},"conditions":[{"text":"Work accidents: the insurer, or the employer if no insurance contract was concluded.","evidenceIds":["e2"]},{"text":"Illness, non-work accident, maternity, paternity, adoption and similar causes: the insurer or the employer, depending on whether the worker receives a social security benefit.","evidenceIds":["e3"]},{"text":"Lock-out (16, 12°) and temporary unemployment for economic reasons (16, 14°): the employer; for 14° the holiday funds independently verify the declaration.","evidenceIds":["e4","e5"]},{"text":"Temporary unemployment due to strike (16, 13°): the National Employment Office.","evidenceIds":["e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Items for military service, civic duties, crisis measures and foster care are listed but not all summarised. The passage text contains replacement characters where the archived extraction lost degree signs; quotes stop before them. In current practice confirmation is understood to happen through the employer's quarterly declaration (see art. 21, para. 3), not verified here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728

- inputSha256: `4eddb6516ff4a88461fff3a7676cb61586bf81b95b282b4b65cddf437d491db4`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-e72a9447833bca47e7aa0279 (context), annual-holidays-royal-decree-1967/p-c38cbd5dfab7430dd23601f9 (cited), annual-holidays-royal-decree-1967/p-e97480c933a72d5f696f1967 (cited), annual-holidays-royal-decree-1967/p-70a7ce9f545d6f1cfdfd9b95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728","kind":"deadline","title":"Royal decree 30 March 1967 art. 21, para. 2: employer keeps supporting documents for civic duties, public mandate, social judge, union mission, social promotion and lock-out until 31 December of the fourth year after the holiday year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"De stukken tot staving worden ambtshalve aan het bevoegde vakantiefonds toegezonden in geval van :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"De stukken tot staving van de andere bij artikel 16 bedoelde dagen arbeidsonderbreking ten gevolge van :"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"het vervullen van burgerplichten zonder behoud van loon;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"de deelneming aan cursussen, stages of studiedagen gewijd aan sociale promotie;"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"een lock-out;"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e97480c933a72d5f696f1967","quote":"worden door de werkgever bewaard tot 31 december van het vierde jaar dat volgt op het jaar waarin de vakantie moet verleend worden; de werkgever bezorgt de stukken aan de vakantiefondsen zo zij het vragen."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-c38cbd5dfab7430dd23601f9","quote":"<KB 2004-06-22/31, art. 4, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>"}],"actor":{"text":"The employer of a manual worker.","evidenceIds":["e6"]},"action":{"text":"Keeps the supporting documents for the listed interruption days and sends them to the holiday funds on request.","evidenceIds":["e6"]},"conditions":[{"text":"Applies to days of interruption for civic duties without pay, a public mandate, serving as social-court judge, a union mission, social-promotion courses, internships or study days, and a lock-out.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"For work accidents, occupational disease, maternity and paternity, illness, military duty, strike-related unemployment and other listed causes, the supporting documents are sent ex officio to the holiday fund by the insurer, Fedris, the employer, the authority or the union, as listed in para. 1.","evidenceIds":["e1"]}],"timing":[{"text":"Until 31 December of the fourth year following the year in which the holiday must be granted.","evidenceIds":["e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Para. 2 begins in one passage and ends in the next; the list items 2° to 4° are not quoted but are read in the source. This sets a document-retention period for the employer, relevant to Flie's retention design for absence evidence (REG privacy and retention), but Flie's retention rules were not compared here. Whether the documents are now replaced by electronic declarations was not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 21. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf

- inputSha256: `50470cc6bb926b8e6f840baf7853d6f306e521773d6362338598e032a48f6f85`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-6cd4e6139391e95c7e14a58e (context), annual-holidays-royal-decree-1967/p-13448e5963882ccc56dcd0a6 (cited), annual-holidays-royal-decree-1967/p-cf326c25c4ce9f8c0c8da0e1 (context), annual-holidays-royal-decree-1967/p-23da641cab9149f5d3e9fb50 (context), annual-holidays-royal-decree-1967/p-a3947e53321173d3d4dc5a2c (cited), annual-holidays-royal-decree-1967/p-2dea5fa6fff1957683c97cf1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf","kind":"definition","title":"Royal decree 30 March 1967 art. 3: legal holiday length is pro rata to days actually worked plus assimilated days in the holiday service year (the preceding calendar year)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"laat de overdracht van vakantie de definities van de begrippen \"vakantiedienstjaar\" en \"vakantiejaar\" onverlet."},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"<KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>"}],"actor":{"text":"Employees subject to the annual holidays rules (general provisions, title I).","evidenceIds":["e1"]},"action":{"text":"The length of legal holiday is set pro rata to the number of days actually worked in the holiday service year and the days of interruption assimilated to normal actual work days in that year.","evidenceIds":["e1"]},"conditions":[{"text":"Holiday service year means the calendar year preceding the year in which holiday must be granted; carry-over of holiday does not change the definitions of holiday service year and holiday year.","evidenceIds":["e2","e3"]},{"text":"Art. 36 (manual workers, legislation, as amended with effect from 1 January 2003): for the length of holiday, normal work days include the interruption days that count for holiday pay under arts. 16 to 19, other paid absences on which holiday contributions are due, legal and collectively agreed holiday days, supplementary holiday, construction catch-up rest days and working-time-reduction rest days.","evidenceIds":["e4","e5"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The day-count table converting worked and assimilated days into legal holiday days is in art. 35 (not in this package). Art. 36, read on 2026-12-08, counts construction catch-up rest days and working-time-reduction rest days as normal work days for holiday length (see conditions). For Flie, a worker's current-year holiday entitlement is based on the previous calendar year and cannot be derived from current-year attendance alone."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 36. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f

- inputSha256: `f494d9f3165b153272acdd65f8c4290aad3415e424f6c67f67a92108b15fa7c5`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (context), annual-holidays-royal-decree-1967/p-b91f1a86835650338c6caeba (cited), annual-holidays-royal-decree-1967/p-03cfc7f53187f9f1dea30a03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f","kind":"financial","title":"Royal decree 30 March 1967 art. 38bis: for white-collar holiday pay, remuneration that is not a social security contribution base is disregarded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"evenals de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"<KB 2009-12-30/06, art. 6, 044; Inwerkingtreding : 01-07-2009>"}],"actor":{"text":"Employers computing white-collar holiday pay under title III, section I.","evidenceIds":["e1"]},"action":{"text":"Exclude from the holiday-pay calculation the part of remuneration not used as the base for social security contributions (art. 38, paras. 2 or 3, of the act of 29 June 1981), and the crisis working-time wage supplement.","evidenceIds":["e1","e2","e3"]},"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","White-collar only. Art. 38 of the Act of 29 June 1981 (archived as social-security-principles-act-1981) was read on 9 December 2026 (see the follow-up below); which remuneration parts fall outside the contribution base was not settled.","Follow-up 2026-12-09: the Act of 29 June 1981 is archived as `social-security-principles-act-1981` (Justel consolidated) and art. 38 was read now. Art. 38, §§ 2 and 3, set the workers' and employers' contribution rates; § 1 says contributions are calculated on the full wage of art. 23, except that the contributions of § 3, 1° to 3°, and § 3bis are not due on the part of the base wage above a quarterly ceiling the King sets. Art. 38 itself does not list which remuneration parts are outside the contribution base; that depends on art. 23 and its implementing rules, which were not analysed. Consistent with the claims; claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-07-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 38bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9a89874f-aa27-4171-a24e-8f5a687d0e5a

- inputSha256: `fc2b999dc92bb3647e6c23815bb4e5f0006999f46d5695b1c7ae3667ad56ed47`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-1e9a709e494e9fef14afc885 (context), annual-holidays-royal-decree-1967/p-4001b1c613d01c71646293f3 (cited), annual-holidays-royal-decree-1967/p-eba856fa8160e154d0de8ee3 (cited), annual-holidays-royal-decree-1967/p-7744cbff5037a04a46fdcf6a (cited), annual-holidays-royal-decree-1967/p-82a74463b703cbd51669b7ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a89874f-aa27-4171-a24e-8f5a687d0e5a","kind":"definition","title":"Royal decree 30 March 1967 arts. 41 to 43: assimilated days for white-collar workers (items 19° to 23°), treatment as normal work days when the employer declares pay, and duration limits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4001b1c613d01c71646293f3","quote":"de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4001b1c613d01c71646293f3","quote":"het verlof voor pleegzorg en bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4001b1c613d01c71646293f3","quote":"pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-eba856fa8160e154d0de8ee3","quote":"De in artikel 41 opgesomde dagen van arbeidsonderbreking worden, voor de berekening van het bedrag van het vakantiegeld, niet als gelijkgestelde doch als dagen normale werkelijke arbeid behandeld, zo de werkgever verplicht is hun bezoldiging aan te geven voor de berekening van de bijdragen."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7744cbff5037a04a46fdcf6a","quote":"bij ziekte niet bedoeld sub 1"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7744cbff5037a04a46fdcf6a","quote":": tot de eerste twaalf maanden van de arbeidsonderbreking."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7744cbff5037a04a46fdcf6a","quote":"Elke nieuwe arbeidsonderbreking welke zich wegens ziekte voordoet, na een werkhervatting waarvan de duur geen veertien dagen bereikt, wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4001b1c613d01c71646293f3","quote":"<KB 2019-12-20/31, art. 5, 058; Inwerkingtreding : 01-01-2020>"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-eba856fa8160e154d0de8ee3","quote":"<KB 2001-06-10/60, art. 23, 034; Inwerkingtreding : 01-01-2003>"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7744cbff5037a04a46fdcf6a","quote":"<KB 2004-06-22/31, art. 7, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>"}],"actor":{"text":"White-collar workers (bedienden) and their employers (title III).","evidenceIds":["e1","e4"]},"action":{"text":"Listed interruption days are assimilated for white-collar holiday pay; where the employer must declare remuneration for those days for contribution purposes, they are treated as normal actual work days rather than assimilated days.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Items 19° to 23° include crisis-time reductions, suspensions under the act of 19 June 2009 and chapter II/1 of title III of the Act of 3 July 1978, foster-care leave, breastfeeding breaks and foster-parent leave.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Assimilation for illness or non-work accident is limited to the first twelve months; a relapse after less than fourteen days of resumed work continues the earlier interruption (art. 43, mirroring art. 18 for manual workers).","evidenceIds":["e5","e6","e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (e.g. construction site managers or office staff), not manual construction workers. Art. 41 items 1° to 18° precede the passage and were read for context only (block 396 ff.). Art. 42, second paragraph (art. 41, 17° days) not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e8","e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 41, Art. 42, Art. 43. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41

- inputSha256: `6ae9afe15f5914bfbc0578054099bae56224a26cd1263ad91710c3fb1697149f`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), annual-holidays-royal-decree-1967/p-fd9a290e39acb66cf66f57fe (cited), annual-holidays-royal-decree-1967/p-56987bf24b6df849c53404e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41","kind":"financial","title":"Royal decree 30 March 1967 art. 48: new employer pays a white-collar worker's holiday taken on a previous employer's certificate, deducting 90% of the gross daily wage, with December correction","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"<KB 2023-09-28/06, art. 2, 064; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"A white-collar worker taking holiday earned with a previous employer, and the employer employing them at that time.","evidenceIds":["e1","e2"]},"action":{"text":"The worker hands over the holiday certificates; the employer pays simple holiday pay with a flat deduction of 90% of the gross daily wage of the month of the holiday, and explains the calculation on request.","evidenceIds":["e1","e2","e5"]},"exceptions":[{"text":"The employer may instead apply an actual deduction per holiday day.","evidenceIds":["e4"]}],"timing":[{"text":"Corrections in December of the holiday year or at the earliest at the end of the contract; overpaid simple holiday pay is treated as a cash advance under the Wage Protection Act, art. 23.","evidenceIds":["e3","e6"]}],"quantities":[{"text":"Flat deduction of 90% of the gross daily wage.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","The present wording replaced the earlier art. 48 by art. 2 of the royal decree of 28 September 2023, in force 1 January 2023 (Justel annotation; amending decree archived as holiday-royal-decree-2023-09-28). Double holiday pay rules in the third paragraph and the cap in the fifth not summarised.","Second-reader check 2026-12-08: limitation corrected. Art. 48 was not inserted in 2023: art. 2 of the archived amending decree of 28 September 2023 says the article 'wordt vervangen' (is replaced). No claim changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 48. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### accidents-at-work-act-1971 p-4bd5da83b59c5bc7ada16e0b (context by lk-2447650c-4d22-497f-a726-a7fe880576ff)

```text
Art. 28bis.<KBN530 1987-03-31/38, art. 5, 013; Inwerkingtreding : 01-01-1988> Voor de ongevallen overkomen vóór 1 januari 1988, vallen de kosten van de in artikel 28 bedoelde zorgen slechts tot het einde van de bij artikel 72 bepaalde termijn ten laste van de (verzekeringsonderneming). Na deze termijn vallen ze ten laste van [1 Fedris]1. <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
Voor de ongevallen overkomen vóór 1 januari 1988 vallen de kosten voor prothesen en orthopedische toestellen slechts ten laste van de (verzekeringsonderneming) tot de datum van de homologatie of van de bekrachtiging van de overeenkomst of van de bij artikel 24 bedoelde beslissing. <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
Een bijkomende vergoeding, die overeenstemt met de waarschijnlijke kosten voor vernieuwing en herstelling van de toestellen, wordt vastgesteld bij de overeenkomst of de beslissing en berekend op de door de Koning bepaalde wijze.
Deze vergoeding wordt door de (verzekeringsonderneming), binnen de maand na de homologatie of de bekrachtiging van de overeenkomst of de bij artikel 24 bedoelde beslissing bij [2 Fedris]2 gestort. <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
----------
(1)<KB 2017-11-23/22, art. 102, 090; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 103, 090; Inwerkingtreding : 01-01-2017>
```

### accidents-at-work-act-1971 p-8496323eb440686e43ed2ada (cited by lk-2447650c-4d22-497f-a726-a7fe880576ff)

```text
Art. 29. <W 2002-12-24/31, art. 137, 043; Inwerkingtreding : 22-06-2007> De getroffene kan de zorgverlener vrij kiezen, behoudens wanneer de volgende voorwaarden vervuld zijn :
1° de werkgever heeft op eigen kosten een door de Koning erkende medische dienst ingesteld of heeft zich aangesloten bij een erkende medische dienst. De Koning bepaalt de voorwaarden voor de oprichting, de werking en de aansluiting;
2° de werkgever heeft voor elk type van in de dienst verstrekte zorg ten minste drie zorgverleners aangewezen tot wie de getroffene zich met uitzondering van het verlenen van de eerste zorgen kan wenden;
3° de oprichting van of de aansluiting bij de dienst, de namen van de zorgverleners en de geografische afbakening tot waar de verplichting geldt om zich tot de medische dienst te wenden, zijn vermeld in het arbeidsreglement of, wat de zeelieden betreft, op de monsterrol;
4° de werknemers worden geraadpleegd onder de voorwaarden bepaald door de Koning;
5° de getroffene is verbonden door een arbeidsovereenkomst met de werkgever in wiens dienst het ongeval gebeurde.
Wanneer de getroffene zich wendt tot een andere zorgverlener dan deze van de medische dienst ingesteld krachtens het eerste lid, vallen de kosten ten laste van de verzekeringsonderneming volgens de voorwaarden en volgens het tarief vastgesteld door de Koning.
```

### accidents-at-work-act-1971 p-56933653d35ea96a5dac30b5 (context by lk-2447650c-4d22-497f-a726-a7fe880576ff)

```text
Art. 30. (opgeheven) <W 2002-12-24/31, art. 138, 043; Inwerkingtreding : 22-06-2007>
```

### accidents-at-work-act-1971 p-71f15286f7d35ade17e9733c (context by lk-6b062846-45d7-4f49-9b7e-7322cdc5fb53)

```text
Art. 34. Onder basisloon wordt verstaan het loon waarop de werknemer, in de funktie waarin hij is tewerkgesteld in de onderneming op het ogenblik van het ongeval, recht heeft voor de periode van het jaar dat het ongeval voorafgaat.
(De referteperiode is maar volledig, wanneer de werknemer gedurende het ganse jaar arbeid heeft verricht als een voltijdse werknemer.) <KB 2001-06-10/58, art. 23, 038; Inwerkingtreding : 01-01-2003>
(Voor de toepassing van deze afdeling en haar uitvoeringsbesluiten gelden de definities van de arbeidstijdgegevens zoals vastgesteld bij koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.) <KB 2001-06-10/58, art. 23, 038; Inwerkingtreding : 01-01-2003>
```

### accidents-at-work-act-1971 p-8e8dcc4b436c41b1f6d5b001 (cited by lk-6b062846-45d7-4f49-9b7e-7322cdc5fb53)

```text
Art. 35. (Voor de toepassing van deze wet wordt als loon beschouwd ieder bedrag of ieder in geld waardeerbaar voordeel dat rechtstreeks of onrechtstreeks door de werkgever aan zijn werknemer wordt toegekend ingevolge de tussen hen bestaande arbeidsverhouding, (alsmede het vakantiegeld), hetzij dat de toekenning ervan voortvloeit uit een geschreven of mondelinge individuele overeenkomst, uit een reglement of een overeenkomst gesloten in de onderneming, uit een collectieve overeenkomst gesloten in de Nationale Arbeidsraad, in een paritair comité of subcomité of in elk ander paritair orgaan - al dan niet bij koninklijk besluit algemeen bindend verklaard - uit het gebruik of uit een statuut, hetzij dat de toekenning ervan geschiedt krachtens een wet, hetzij dat de toekenning aan de werknemer haar grondslag vindt in een door de werkgever eenzijdig aangegane verplichting, behalve wegens overwegingen vreemd aan de beroepsactiviteit. (Het vakantiegeld wordt niet beschouwd als loon voor de berekening van de vergoedingen verschuldigd voor de tijdelijke arbeidsongeschiktheid.) <KB128 1982-12-30/34, art. 1, 005> <W 2005-07-11/30, art. 2, 049; Inwerkingtreding : 01-07-2005>
Voor de toepassing van deze wet wordt niet als loon beschouwd :
- de bedragen die worden uitgekeerd als terugbetaling van de verplaatsingskosten die de werknemer werkelijk heeft gemaakt, ten laste van de werkgever;
(- de bedragen die worden uitgekeerd als terugbetaling van de kosten die verbonden zijn aan de huisarbeid.) <W 2002-12-24/31, art. 142, 043; Inwerkingtreding : 31-12-2002>
- de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding alsmede de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen;
- de vergoedingen toegekend in geval van sluiting van ondernemingen;
- de vergoeding wegens uitwinning van de handelsvertegenwoordiger;
- de vergoedingen aan de werknemer verschuldigd wanneer de werkgever zijn wettelijke, contractuele of statutaire verbintenissen niet nakomt;
- de voordelen toegekend ter aanvulling van de sociale zekerheidsregeling, met uitzondering van het aanvullend vakantiegeld.
De Koning kan, na advies van de Nationale Arbeidsraad en bij een in Ministerraad overlegd besluit, het hierboven bepaalde begrip "loon" verruimen of beperken.) <KBN39 1982-03-31/01, art. 2, 004. Deze wijziging heeft uitwerking op 1 april 1982 voor de ongevallen overkomen vanaf die datum. Zie KB 1982-04-19/01>
Het in aanmerking te nemen loon kan niet lager zijn dan het loon dat voor een werknemer van dezelfde beroepskwalificatie als de getroffene ingevolge de krachtens de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomst en de paritaire comités gesloten collectieve arbeidsovereenkomst is bepaald.
(In afwijking van het eerste lid wordt voor de bediende van wie de arbeidsovereenkomst beëindigd wordt, het vakantiegeld als loon beschouwd voor de berekening van de vergoedingen verschuldigd voor de tijdelijke arbeidsongeschiktheid vanaf de datum van het einde van de arbeidsovereenkomst.) <W 2005-07-11/30, art. 2, 049; Inwerkingtreding : 01-07-2005>
```

### accidents-at-work-act-1971 p-f054f14e2668d904a6111ea0 (cited by lk-6b062846-45d7-4f49-9b7e-7322cdc5fb53)

```text
Art. 35bis. <W 2008-07-24/35, art. 168, 062; Inwerkingtreding : 17-08-2008> Worden niet als loon beschouwd voor de toepassing van onderhavige wet : de niet-recurrente resultaatsgebonden voordelen die aan de werknemers worden toegekend met toepassing van hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 en van Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I), ten belope van het plafond bepaald bij artikel 38, § 3novies, van de wet van 29 juni 1981.
```

### accidents-at-work-act-1971 p-c988ba98388af36cf2478ea4 (context by lk-6b062846-45d7-4f49-9b7e-7322cdc5fb53, lk-d771d88f-8d08-40a7-8545-c030ef35749d, lk-9bd785b2-358f-4651-84cb-7854d815cefb)

```text
Art. 36. § 1. Wanneer de referteperiode, zoals bepaald bij artikel 34, tweede lid, onvolledig is of wanneer het loon van de werknemer wegens toevallige omstandigheden lager is dan het loon dat hij normaal verdient, wordt het loon waarop de werknemer recht heeft aangevuld met een hypotetisch loon voor de dagen, buiten de rusttijden, waarop de werknemer geen loon ontving.
(Het hypothetisch loon is gelijk aan de vermenigvuldiging van het aantal ontbrekende dagen of uren met het loon waarop de werknemer recht heeft gedeeld door het aantal dagen of uren waarop tijdens de referteperiode arbeid werd verricht.) <KB 2001-06-10/59, art. 5, 039; Inwerkingtreding : 01-01-2003>
(Lid 3 opgeheven) <KB 2001-06-10/59, art. 5, 039; Inwerkingtreding : 01-01-2003>
§ 2. Wanneer de werknemer sedert minder dan één jaar in de onderneming of in de funktie waarin hij is tewerkgesteld op het ogenblik van het ongeval arbeidt, wordt voor de periode die voorafgaat het hypotetisch loon berekend op het gemiddeld dagelijks loon (van de maatpersonen). <KB 2001-06-10/58, art. 24, 038; Inwerkingtreding : 01-01-2003>
(Op eenvoudige vraag van de verzekeringsonderneming of van de in artikel 87 bedoelde ambtenaren deelt de werkgever van de getroffene of, in voorkomend geval, de werkgever die behoort tot dezelfde bedrijfstak, het identificatienummer bedoeld in artikel 8, 1° of 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, van de maatpersonen mee.) <W 2003-02-24/35, art. 7, 044; Inwerkingtreding : 01-01-2003>
§ 3. Wanneer de werknemer tewerkgesteld is in een onderneming waar slechts gedurende een beperkte periode van het jaar wordt gewerkt, wordt het loon aangevuld met de verdiensten die hij verwierf gedurende de overige periode van het jaar. Wanneer er voor het geheel of een deel van die periode geen verdiensten zijn, wordt het loon aangevuld met een hypotetisch loon berekend volgens de bepalingen van § 1.
(...) (opgeheven) < W 07-07-1978, art. 3>
```

### accidents-at-work-act-1971 p-572b3e6d637172146b905062 (cited by lk-d771d88f-8d08-40a7-8545-c030ef35749d, lk-9bd785b2-358f-4651-84cb-7854d815cefb)

```text
Art. 37.[1 Wanneer de getroffene op het ogenblik van het ongeval geniet van een Belgisch of een buitenlands rust- of overlevingspensioen, wordt zijn basisloon voor de vergoeding van de blijvende en de tijdelijke arbeidsongeschiktheid vastgesteld als volgt :
a) in afwijking van artikel 34, tweede lid, is de referteperiode maar volledig wanneer de getroffene gedurende het ganse jaar arbeid heeft verricht overeenkomstig het of de werkelijke arbeidsregime(s) als gepensioneerde;
b) wanneer de referteperiode onvolledig is overeenkomstig a) of het pensioen sinds minder dan één jaar is ingegaan, wordt het loon aangevuld met een hypothetisch loon dat gelijk is aan de vermenigvuldiging van het aantal ontbrekende dagen of uren met het loon waarop het slachtoffer recht heeft, gedeeld door het aantal dagen of uren waarop tijdens de referteperiode arbeid werd verricht;
c) indien de getroffene onderworpen is aan een socialezekerheidsstelsel of sociaal voorzorgstelsel met grenzen van toegelaten arbeid, wordt het basisloon tot deze grens beperkt;
d) artikel 37bis is niet van toepassing.]1
----------
(1)<W 2018-12-21/49, art. 31, 095; Inwerkingtreding : 27-01-2019>
```

### accidents-at-work-act-1971 p-7fa26339daaa23799b7adae9 (cited by lk-d771d88f-8d08-40a7-8545-c030ef35749d, lk-9bd785b2-358f-4651-84cb-7854d815cefb)

```text
Art. 37bis. <KBN39 1982-03-31/01, art. 3, 004> § 1. Wanneer de getroffene is tewerkgesteld krachtens een arbeidsovereenkomst (als deeltijdse werknemer), wordt het basisloon voor de berekening van de vergoedingen voor tijdelijke arbeidsongeschiktheid vastgesteld uitsluitend met inachtneming van het loon dat verschuldigd is krachtens voormelde arbeidsovereenkomst. <KB 2001-06-10/58, art. 25, 038; Inwerkingtreding : 01-01-2003>
§ 2. Wanneer de getroffene is tewerkgesteld krachtens meerdere arbeidsovereenkomsten (als deeltijdse werkenemer), wordt het basisloon voor de berekening van de vergoedingen voor tijdelijke arbeidsongeschiktheid, vastgesteld met inachtneming van de lonen die hem krachtens voornoemde arbeidsovereenkomsten verschuldigd zijn. <Deze wijziging heeft uitwerking vanaf 1 april 1982 voor de ongevallen overkomen vanaf die datum. Zie KB 1982-04-19/01> <KB 2001-06-10/58, art. 25, 038; Inwerkingtreding : 01-01-2003>
```

### accidents-at-work-act-1971 p-10d254e55053d7f9ac289109 (context by lk-9bd785b2-358f-4651-84cb-7854d815cefb)

```text
Art. 37ter. <Ingevoegd bij W 2003-02-24/35, art. 8; Inwerkingtreding : 01-01-2003> Wanneer de tijdelijke ongeschiktheid niet meer dan dertig dagen duurt, is, onverminderd de toepassing van de artikelen 37, 37bis en 39, het basisloon voor de berekening van de vergoedingen voor deze ongeschiktheid gelijk aan het gemiddeld dagloon, vastgesteld overeenkomstig het koninklijk besluit van 10 juni 2001 waarin, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, het uniform begrip " gemiddeld dagloon " wordt vastgesteld en sommige wettelijke bepalingen in overeenstemming worden gebracht, vermenigvuldigd met het aantal dagen waarop de getroffene gedurende de referteperiode, bedoeld in artikel 34, overeenkomstig zijn normaal werkrooster geacht wordt normaal arbeid te verrichten (, verminderd met het aantal dagen wettelijke vakantie). <W 2005-07-11/30, art. 3, 049; Inwerkingtreding : 01-07-2005>
```

### accidents-at-work-act-1971 p-73b058cbe9f191d69c3845b8 (context by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0)

```text
Art. 7.Voor de toepassing van deze wet wordt als arbeidsongeval aangezien elk ongeval dat een werknemer tijdens en door het feit van de uitvoering van de arbeidsovereenkomst overkomt en dat een letsel veroorzaakt.
Het ongeval overkomen tijdens de uitvoering van de overeenkomst wordt, behoudens tegenbewijs, geacht als overkomen door het feit van de uitvoering van die overeenkomst.
[Het ongeval veroorzaakt door terrorisme, zoals bepaald in de wet van [5 ... betreffende de schadeloosstelling van slachtoffers van een daad van terrorisme en betreffende de verzekering tegen schade veroorzaakt door terrorisme]5, en overkomen tijdens de uitvoering van de arbeidsovereenkomst, wordt geacht te zijn overkomen door het feit van de uitvoering van die arbeidsovereenkomst.] <W 2007-04-01/51, art. 21, 056; Inwerkingtreding : onbepaald en uiterlijk op 01-05-2008>
[2 Wordt eveneens als arbeidsongeval aangezien, het ongeval dat een werknemer buiten de uitoefening van zijn overeenkomst is overkomen maar dat veroorzaakt is door een derde wegens de uitvoering van de overeenkomst.]2
[1 [3 Het ongeval overkomen aan de telewerker wordt, behoudens tegenbewijs, geacht overkomen te zijn tijdens de uitvoering van de arbeidsovereenkomst :
1° wanneer het ongeval gebeurt op de plaats of de plaatsen die schriftelijk zijn vermeld als de plaats om zijn werk te verrichten, in een telewerkovereenkomst of in enig ander document dat het telewerk generiek of punctueel, collectief of individueel, toelaat.
Als de plaats(en) niet werd(en) vermeld, zal het vermoeden van toepassing zijn op [4 de verblijfplaats]4 of de plaats(en) waar het telewerk gewoonlijk wordt uitgevoerd;
en
2° wanneer het ongeval gebeurt tijdens de periode van de dag die is vermeld in een document zoals bedoeld in 1° als periode waarin arbeid kan verricht worden. Bij ontstentenis van dergelijke vermelding in de schriftelijke overeenkomst zal het vermoeden van toepassing zijn tijdens de werkuren die de telewerker zou moeten presteren indien hij in de lokalen van de werkgever zou zijn tewerkgesteld.]3]1
----------
(1)<W 2009-05-06/03, art. 58, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2013-12-21/57, art. 6, 077; Inwerkingtreding : 06-02-2014>
(3)<W 2018-12-21/49, art. 26, 095; Inwerkingtreding : 27-01-2019>
(4)<W 2022-02-28/04, art. 6, 100; Inwerkingtreding : 19-03-2022>
(5)<W 2024-05-03/25, art. 41, 106; Inwerkingtreding : 15-06-2024>
```

### accidents-at-work-act-1971 p-7c1fbed08a351178779ef9ac (cited by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0)

```text
Art. 8.§ 1. Wordt eveneens als arbeidsongeval aangezien het ongeval dat zich voordoet op de weg naar en van het werk.
Onder de weg naar en van het werk wordt verstaan het normale trajekt dat de werknemer moet afleggen om zich van zijn verblijfplaats te begeven naar de plaats waar hij werkt, en omgekeerd. (Het traject blijft normaal indien de werknemer de nodige en redelijkerwijze te verantwoorden omwegen maakt :
1° langs de verschillende verblijfs- en arbeidsplaatsen of op- en afstapplaatsen om zich, in het kader van gemeenschappelijk woon-werkverkeer, samen met een of meer andere personen met een of meer andere personen met een voertuig te verplaatsen;
2° met het oog op het wegbrengen of ophalen van de kinderen naar of van de kinderopvangplaats of de school.) <W 1991-07-12/33, art. 1, 019; Inwerkingtreding : 06-10-1991>
De werknemer wordt geacht zich eveneens op de plaats waar hij werkt te bevinden, wanneer hij onder meer:
1° aldaar, zelfs buiten de arbeidsuren, met de uitdrukkelijke of stilzwijgende toelating van de werkgever een opdracht als vakbondsafgevaardigde of vertegenwoordiger van de werknemers vervult;
2° een vergadering van de ondernemingsraad of het veiligheidscomité bijwoont;
3° met de uitdrukkelijke of stilzwijgende toelating van de werkgever vormingslessen bijwoont welke tijdens de normale arbeidsuren plaatshebben.
Het trajekt van of naar de verblijfplaats begint zodra de werknemer de dorpel van zijn hoofd- of tweede verblijf verlaat en eindigt zodra deze weer overschreden wordt.
(4° [1 zich aanmeldt bij de [3 preventieadviseur-arbeidsarts]3
a) voor een spontane raadpleging in toepassing van de wetgeving op het gezondheidstoezicht van de werknemers;
b) voor een bezoek vóór de werkhervatting in het kader van het gezondheidstoezicht op de werknemers; dat bezoek kan plaatshebben vóór de werkelijke werkhervatting gedurende de periode van arbeidsongeschiktheid.]1 ) <W 2006-07-13/68, art. 45, 052; Inwerkingtreding : 22-06-2007>
§ 2. Met weg naar en van het werk wordt (onder meer) gelijkgesteld het trajekt afgelegd: <W 1981-07-22/01, art. 1, 1°, 003>
1° van de plaats waar hij werkt [2 of van de woonplaats van de telewerker indien het telewerk op de woonplaats wordt uitgevoerd]2 naar de plaats waar hij zijn eetmaal neemt of het zich aanschaft, en omgekeerd;
2° van de plaats waar hij werkt naar de plaats waar hij leergangen volgt met het oog op zijn beroepsopleiding en van die plaats naar zijn verblijfplaats;
3° van de plaats waar hij werkt in uitvoering van een arbeidsovereenkomst met een werkgever, naar de plaats waar hij zal werken in uitvoering van een arbeidsovereenkomst met een andere werkgever;
4° van de plaats waar hij werkt naar de plaats waar hij zijn loon of het daarmee overeenstemmende bedrag in speciën geheel of gedeeltelijk int, en omgekeerd;
5° om tijdens de opzeggingstermijn, binnen de grenzen vastgesteld door de wetgeving op de arbeidsovereenkomsten en met toestemming van de werkgever een nieuwe betrekking te zoeken;
6° om zich, zelfs buiten de werkuren, van zijn verblijfplaats of van de plaats waar hij aan het werk is naar zijn vroegere werkgever te begeven met het oog op het afgeven of het afhalen van bescheiden opgelegd door de sociale wetgeving, klederen of werkgerief, en omgekeerd;
7° van de aanwervingsplaats naar de plaats waar het werk dient te worden uitgevoerd door de werknemer in dienst van ondernemingen voor het laden, lossen en behandelen van waren in de havens, in de opslagplaatsen en de stations en van de werkgevers die zich bezighouden met scheepsherstelling, als vooraf geen arbeidsovereenkomst is gesloten;
```

### accidents-at-work-act-1971 p-a828203a57dc251368efad8a (cited by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0, lk-4c0e63fd-3e1b-4f3c-bc73-d31cd0f273f4)

```text
8° door de zeelieden met het oog op hun aanmonstering van het aanwervingsbureau voor zeelieden naar het waterschoutsambt;
9° van de plaats waar de huisarbeider grondstoffen of gedeeltelijk afgewerkte produkten bewerkt die een werkgever hem heeft toevertrouwd naar de plaats waar hij die grondstoffen of produkten afhaalt of aflevert, en omgekeerd.
10° (van de plaats waar de werknemer wegens het uitvoeren van een opdracht is of moet verblijven , naar de plaats waar hij zijn ontspanning neemt en omgekeerd , mits de werkgever het niet uitdrukkelijk verbood.) <W 1981-07-22/01, art. 1, 2°, 003>
(11°) door de werknemer die, in zijn hoedanigheid van vakbondsafgevaardigde of vertegenwoordiger van de werknemers, syndicale vormingslessen volgt, van zijn verblijfplaats of van zijn arbeidsplaats naar het vormingscentrum waar hij de lessen volgt, en omgekeerd.) <W 1989-12-22/31, art. 36, 015; Inwerkingtreding : 09-01-1990>
[2 12° van de woonplaats van de telewerker naar de school of opvangplaats van zijn kinderen en omgekeerd, indien het telewerk op de woonplaats wordt uitgevoerd.]2
----------
(1)<W 2014-04-25/77, art. 13, 078; Inwerkingtreding : 16-06-2014>
(2)<W 2018-12-21/49, art. 27, 095; Inwerkingtreding : 27-01-2019>
(3)<KB 2021-11-07/05, art. 6, 098; Inwerkingtreding : 12-12-2021>
```

### accidents-at-work-act-1971 p-5913f94b2ed9c87a0e671b3f (context by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0, lk-4c0e63fd-3e1b-4f3c-bc73-d31cd0f273f4)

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
Dossiernummer : 1971041001
Naar boven
Naar boven
```

### accidents-at-work-act-1971 p-54a1afb2af3d02befd526561 (cited by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0, lk-4c0e63fd-3e1b-4f3c-bc73-d31cd0f273f4)

```text
Titel
1971041001
10 APRIL 1971. - Arbeidsongevallenwet. (NOTA : art. 22bis, 22ter, 23, 25, 32bis, 73, 77bis gewijzigd met ingang op een onbepaalde datum bij W 2006-07-13/68, art. 72 tot 79, 052; Inwerkingtreding : onbepaald ) (NOTA : Raadpleging van vroegere versies vanaf 08-07-1981 en tekstbijwerking tot 05-06-2024)
Publicatie: 24 april 1971
Nummer: 1971041001
bladzijde: 5201
Dossiernummer: 1971-04-10/01
Inwerkingtreding : 1 januari 1972
105 gearchiveerde versies
264 uitvoeringbesluiten
```

### accidents-at-work-act-1971 p-2e3f355c676558b3b214c873 (context by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0, lk-4c0e63fd-3e1b-4f3c-bc73-d31cd0f273f4)

```text
Inhoudstafel
HOOFDSTUK I. _ Inleidende bepalingen.
Eerste Afdeling. _ Toepassingsgebied.
```

### accidents-at-work-act-1971 p-580946cf9499e940a5342ec2 (cited by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0, lk-4c0e63fd-3e1b-4f3c-bc73-d31cd0f273f4)

```text
Art. 9. Wanneer de getroffene of zijn rechthebbenden benevens het bestaan van het letsel, een plotselinge gebeurtenis aanwijzen, wordt het letsel, behoudens tegenbewijs, vermoed door een ongeval te zijn veroorzaakt.
HOOFDSTUK II. _ Schadeloosstelling.
Afdeling I. _ Dodelijk arbeidsongeval.
```

### accidents-at-work-act-1971 p-e308a8a51e3b2deb8574939d (context by lk-4c0e63fd-3e1b-4f3c-bc73-d31cd0f273f4)

```text
Art. 10. Wanneer de getroffene ingevolge het arbeidsongeval overlijdt, wordt een vergoeding voor begrafeniskosten toegekend die gelijk is aan dertigmaal het gemiddelde dagloon. In geen geval mag die vergoeding evenwel minder bedragen dan het bedrag van de overeenkomstige vergoeding dat, op de dag van het overlijden, wordt toegekend met toepassing van de wetgeving inzake de verplichte ziekte- en invaliditeitsverzekering.
```

### annual-holidays-laws-1971 p-6d0d6f6dd9798d7c19cdc3a6 (cited by lk-d22a2c7f-a9e3-487a-9ff1-f7df2a03194c, lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 9bis. <W 2002-12-24/31, art. 169, 023; Inwerkingtreding : 10-01-2003> De Koning bepaalt de personen aan wie het vakantiegeld van een overleden arbeider of leerling-arbeider wordt uitbetaald, de volgorde waarin die personen dat voordeel kunnen genieten, alsmede de na te leven vormvereisten voor het verkrijgen van kwestieuze betaling en de termijn waarin de eventuele aanvraag moet worden ingediend.
```

### annual-holidays-laws-1971 p-4600dedc07860508b9071ada (cited by lk-d22a2c7f-a9e3-487a-9ff1-f7df2a03194c, lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 10. Onverminderd de bepalingen bedoeld bij artikel 11, bepaalt de Koning de met (dagen normale werkelijke arbeid) gelijkgestelde inactiviteitsdagen, de voorwaarden waaronder zij kunnen in aanmerking worden genomen, alsmede het fictief loon dat voor de berekening van het vakantiegeld van de gelijkgestelde dagen als grondslag moet dienen. <KB 2001-06-10/58, art. 15, 020; Inwerkingtreding : 01-01-2003>
Op voorstel van het betrokken paritair orgaan en na raadpleging van de Nationale Arbeidsraad, kan de Koning aan sommige nijverheidstakken afwijkingen toestaan van de bepalingen van het eerste lid.
```

### annual-holidays-laws-1971 p-7931a8303aa0c13ee5d5d658 (cited by lk-d22a2c7f-a9e3-487a-9ff1-f7df2a03194c)

```text
Art. 11. De Koning bepaalt voor de hoofdarbeiders, voor de zeevarende officieren en daarmede gelijkgestelde personen, de inactiviteitsdagen die met (dagen normale werkelijke arbeid) worden gelijkgesteld, de voorwaarden waaronder zij in aanmerking mogen worden genomen, alsook het fictief loon dat aan de berekening van het vakantiegeld van de gelijkgestelde dagen als grondslag moet dienen. <KB 2001-06-10/58, art. 16, 020; Inwerkingtreding : 01-01-2003>
```

### annual-holidays-laws-1971 p-d73ac4397e4e0c80ead390c0 (context by lk-d22a2c7f-a9e3-487a-9ff1-f7df2a03194c)

```text
Art. 12. Wat de handarbeiders betreft (en de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken), wordt het vakantiegeld uitgekeerd door de Rijksdienst voor jaarlijkse vakantie of door de bijzondere vakantiefondsen. <W 2002-12-24/31, art. 177, 023; Inwerkingtreding : 01-07-2003>
```

### annual-holidays-laws-1971 p-0c283cdc0063b1fcf42f9577 (context by lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43)

```text
Artikel 1. Deze gecoördineerde wetten zijn toepasselijk op de personen die onderworpen zijn aan de sociale zekerheidsregelingen voor :
1° werknemers;
2° (opgeheven) <W 2002-12-24/31, art. 154, 023; Inwerkingtreding : 01-01-2003>
3° zeelieden ter koopvaardij.
Zij zijn evenwel niet toepasselijk op :
1° de handarbeiders die onttrokken zijn aan de regeling voor de jaarlijkse vakantie van de werknemers krachtens de bepalingen van het artikel 2, § 1, 2° en 4°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° de categorieën van personen die met een andere wettelijke jaarlijkse vakantieregeling begunstigd zijn.
```

### annual-holidays-laws-1971 p-0d221035e1c5fdc54647b372 (cited by lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43)

```text
Art. 2. (De werknemers bedoeld in artikel 1, zowel zij die in het stelsel van voltijdse arbeid als zij die in het stelsel van deeltijdse arbeid tewerkgesteld zijn, hebben recht op een jaarlijkse vakantie naar verhouding tot hun dienstprestaties.
De Koning bepaalt wat in de zin van deze wetten moet worden verstaan onder overgang van het ene arbeidsstelsel naar het andere.) <KBN4 1982-02-15/02,Art.1, 003> (Nota : artikel 3 van KBN4 1982-02-15/02 bepaalt : "Dit besluit is van toepassing op de vakanties die moeten genomen worden vanaf 1983")
Het recht op vakantie is aan de werknemers verworven niettegenstaande elke strijdige overeenkomst. Het is de werknemer verboden van de vakantie waarop hij recht heeft, af te zien.
```

### annual-holidays-laws-1971 p-79149387101701d4544feb11 (context by lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43)

```text
Art. 2bis. <ingevoegd bij KB 2001-06-10/58, art. 11; Inwerkingtreding : 01-01-2003> Voor de toepassing van deze gecoördineerde wetten en de uitvoeringsbesluiten ervan gelden de definities van de arbeidstijdgegevens zoals vastgesteld bij koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
```

### annual-holidays-laws-1971 p-bf2a18f53c227ae7cda93371 (context by lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43)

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
Dossiernummer : 1971062803
Naar boven
Naar boven
```

### annual-holidays-laws-1971 p-71d1ba5f28630db8cc28db96 (cited by lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43)

```text
Titel
1971062850
28 JUNI 1971. - Wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971. (NOTA : Raadpleging van vroegere versies vanaf 28-01-1981 en tekstbijwerking tot 26-02-2026)
Publicatie: 30 september 1971
Nummer: 1971062850
bladzijde: 11317
Dossiernummer: 1971-06-28/03
Inwerkingtreding : 10 oktober 1971
35 gearchiveerde versies
179 uitvoeringbesluiten
```

### annual-holidays-laws-1971 p-355a812e319e1d504c4a2ae7 (context by lk-1e4b853c-8a5a-4037-ba42-c2f9bb5d4c43)

```text
Inhoudstafel
HOOFDSTUK I_ Inleidende bepalingen.
```

### annual-holidays-laws-1971 p-f74582756d59661f5b26cf04 (context by lk-4c7fac24-d0f4-4401-a80c-9b328b423ee5)

```text
Art. 20. Op voorstel van het betrokken paritair orgaan en na raadpleging van de Nationale Arbeidsraad, kan de Koning aan sommige nijverheidstakken afwijkingen toestaan van de bepalingen van artikel 19.
```

### annual-holidays-laws-1971 p-d156190044495989f6b7546f (cited by lk-4c7fac24-d0f4-4401-a80c-9b328b423ee5)

```text
Art. 21. Voor de hoofdarbeiders (, met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) en voor de zeevarende officieren en daarmede gelijkgestelde personen is de financiering van het vakantiegeld met betrekking tot de gelijkgestelde inactiviteitsdagen ten laste van de werkgever bij wie de belanghebbende werkzaam is op het tijdstip van de gebeurtenis welke de inactiviteit ten gevolge heeft. <W 2002-12-24/31, art. 179, 023; Inwerkingtreding : 01-07-2003>
```

### annual-holidays-laws-1971 p-0cdeada9c0b69d8bc7c95f07 (context by lk-4c7fac24-d0f4-4401-a80c-9b328b423ee5)

```text
Art. 22. (Opgeheven) <W 2001-05-22/36, art. 18, 019; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-laws-1971 p-f8ecbcefe86d33fed61fba10 (context by lk-940eabd5-7ee8-43fb-96c4-59edc7d3d2f2, lk-fa6818dd-73f2-4d08-8cb8-d459224bd6b1)

```text
Art. 46.Na advies van de administrateur-generaal en van het beheerscomité der Rijksdienst kan de Koning geleidelijk de administratieve organisatie éénmaken der bijzondere vakantiefondsen toegelaten krachtens artikel 44 van deze gecoördineerde wetten.
[1 Wanneer de werking van een bijzonder vakantiefonds van aard is het algemeen belang te schaden of nadeel zou kunnen berokkenen aan de belangen van de gerechtigden van de wetgeving betreffende de jaarlijkse vakantie :
1° kan het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie dit bijzonder vakantiefonds tijdelijk plaatsen onder het voorlopig bestuur van de Rijksdienst voor jaarlijkse vakantie;
2° kan de Koning, na advies van het Beheerscomité van de Rijksdienst, de samensmelting van de bijzondere vakantiefondsen, hetzij met andere bijzondere vakantiefondsen, hetzij met de Rijksdienst, gelasten.]1
----------
(1)<W 2009-12-30/01, art. 125, 027; Inwerkingtreding : 10-01-2010>
Hoofdstuk VIbis. <Ingevoegd bij W 2001-12-30/30, art. 30; Inwerkingtreding : 01-01-2002> - De verjaring betreffende de vakantiegelden van de arbeiders en leerling-arbeiders (en van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken). <W 2002-12-24/31, art. 180; Inwerkingtreding : 01-07-2003>
```

### annual-holidays-laws-1971 p-e5ba60d7d03478dd87bfd251 (cited by lk-940eabd5-7ee8-43fb-96c4-59edc7d3d2f2, lk-fa6818dd-73f2-4d08-8cb8-d459224bd6b1)

```text
Art. 46bis. <Ingevoegd bij W 2001-12-30/30, art. 30; Inwerkingtreding : 01-01-2002> De vordering met het oog op de uitbetaling van het vakantiegeld van een arbeider of een leerling-arbeider (of van een persoon onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hem geleverde artistieke prestaties en/of de door hem geproduceerde artistieke werken) verjaart na (drie jaar), vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft. <W 2002-12-24/31, art. 181, 023; Inwerkingtreding : 01-07-2003> <W 2008-12-22/32, art. 88, 1°, 026; Inwerkingtreding : 01-01-2010>
De vordering met het oog op de terugvordering van het vakantiegeld of van het gedeelte van het bedrag ervan dat ten onrechte aan een arbeider of leerling-arbeider (of aan een persoon onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hem geleverde artistieke prestaties en/of de door hem geproduceerde artistieke werken) toegekend werd, verjaart na (drie jaar) vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft. (Deze termijn bedraagt twee jaar vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft in geval van een vergissing toe te schrijven aan het vakantiefonds.) <W 2002-12-24/31, art. 181, 023; Inwerkingtreding : 01-07-2003> <W 2005-12-27/31, art. 129, 025; Inwerkingtreding : 01-01-2006> <W 2008-12-22/32, art. 88, 1°, 026; Inwerkingtreding : 01-01-2010>
(In afwijking van het tweede lid wordt de termijn gebracht op vijf jaar vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft, indien de ten onrechte uitbetaalde uitkeringen werden verkregen door bedrieglijke handelingen of door valse of opzettelijk onvolledige verklaringen. In geval van bedrieglijke onderwerping aan de sociale zekerheidsregeling voor werknemers, heeft de eventuele teruggave van de vakantiegelden betrekking op een periode van maximum drie jaar vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft.) <W 2008-12-22/32, art. 88, 2°, 026; Inwerkingtreding : 01-01-2010>
(Het beroep tegen de beslissingen tot terugvordering moet, op straffe van verval, ingediend worden binnen drie maanden vanaf de kennisgeving van de beslissing of de kennisneming ervan in geval van gebrek aan kennisgeving.) <W 2005-12-27/31, art. 129, 025; Inwerkingtreding : 01-01-2006>
Er mag niet afgezien worden van het voordeel van de in de vorige leden bedoelde verjaringen. Een aangetekende brief volstaat om een bij dit artikel bepaalde verjaring te stuiten. De stuiting kan hernieuwd worden. Een stuiting die jegens de Rijksdienst voor jaarlijkse vakantie of een bijzonder vakantiefonds verricht wordt geldt voor alle vakantiefondsen.
HOOFDSTUK VIter. - De verjaring betreffende de vakantiegelden van de bedienden en leerling-bedienden. <ingevoegd bij W 2008-12-22/32, art. 89; Inwerkingtreding : 01-01-2009>
```

### annual-holidays-laws-1971 p-5430d384cd60c8644bce1526 (context by lk-940eabd5-7ee8-43fb-96c4-59edc7d3d2f2, lk-fa6818dd-73f2-4d08-8cb8-d459224bd6b1)

```text
Art. 46ter. <ingevoegd bij W 2008-12-22/32, art. 89; Inwerkingtreding : 01-01-2009> De vordering met het oog op de uitbetaling van het vakantiegeld van een bediende of een leerling-bediende verjaart na drie jaar, vanaf het einde van het vakantiedienstjaar waarop dat vakantiegeld betrekking heeft.
HOOFDSTUK VII_ Toezicht en strafbepalingen.
Afdeling I_ Toezicht.
```

### annual-holidays-laws-1971 p-567b0b5bb6ff7c0d176ee65a (context by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 9.[1 § 1.]1 (Het bedrag van het vakantiegeld wordt door de Koning vastgelegd, na advies van de Nationale Arbeidsraad en van het bevoegde Beheerscomité, onder de vorm van een percentage van de bezoldigingen van het vakantiedienstjaar, die als basis gediend hebben voor de berekening van de verschuldigde bijdrage voor de samenstelling van bedoeld vakantiegeld, eventueel vermeerderd door een fictieve bezoldiging voor de inactiviteitsdagen die met (dagen normale werkelijke arbeid) gelijkgesteld zijn.) <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
Voor de hoofdarbeiders, (met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) de zeevarende officieren en daarmede gelijkgestelde personen (...), mag de Koning in de door Hem bepaalde gevallen en onder de door Hem vastgestelde voorwaarden een andere basis of wijze van berekening voorschrijven dan deze welke bepaald zijn bij het vorig lid. <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
De rechthebbenden van een overleden (hoofdarbeider) (,behalve wanneer het gaat om een persoon onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hem geleverde artistieke prestaties en/of de door hem geproduceerde artistieke werken,) kunnen onmiddellijk betaling vragen van elk vakantiegeld verworven gedurende het lopend dienstjaar en van dat verworven gedurende het verlopen dienstjaar, indien ze hem nog niet werden uitbetaald. <W 1998-02-22/43, art. 187, 013; Inwerkingtreding : 13-03-1998> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
[1 § 2. In afwijking van § 1, wordt het vakantiegeld van de gelegenheidsarbeiders, in de zin van artikel 31ter, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot her-ziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, van de werkgevers die onder het paritair comité voor het hotelbedrijf ressorteren of die onder het paritair comité voor de uitzendarbeid ressorteren, wanneer de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf, berekend overeenkomstig artikel 41bis van het voornoemd koninklijk besluit van 28 november 1969 [2 en wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet]2.]1
----------
(1)<W 2014-04-25/77, art. 33, 032; Inwerkingtreding : 01-10-2013>
(2)<W 2015-11-16/05, art. 22, 034; Inwerkingtreding : 01-12-2015>
```

### annual-holidays-royal-decree-1967 p-2c9931ca088087dbd3792716 (context by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 23.<KB 22-6-1979, art. 1> § 1. (Het vakantiegeld wordt aan de arbeider uitgekeerd op het ogenblik dat hij zijn vakantie neemt en, in geval van splitsing van de vakantie naar aanleiding van zijn hoofdvakantie en, dit ten vroegste op 2 mei van het vakantiejaar.) <KB 1997-04-23/50, art. 1, 021; Inwerkingtreding : 01-01-1997>
De werkgever moet de datum van de vakantie, of eventueel van de hoofdvakantie, ten minste zes weken voor het met vakantie gaan mededelen aan het vakantiefonds.
§ 2. In afwijking van § 1, zal in de ondernemingen die ressorteren onder het Paritair Comité van diamantnijverheid en handel het vakantiegeld ter dekking van de vierde vakantieweek aan de handarbeiders worden uitgekeerd op het tijdstip dat deze vakantie genomen wordt.
§ 3. [1 Onverminderd de bijzondere regelen waarin kan worden voorzien door de organieke besluiten der bijzondere vakantiefondsen, wordt het vakantiegeld aan de werknemer via overschrijving uitbetaald.
In afwijking van het eerste lid kan op aanvraag van de werknemer, ingediend met een gewone brief, de betaling ook gebeuren per circulaire cheque of door middel van elk ander internationaal betaalmiddel.
De eventuele uitgiftekosten zijn ten laste van de werknemer.]1
(§ 4. De verplichte vermeldingen die moeten voorkomen in de mededelingszone van de betalingsorders van de Rijksdienst voor jaarlijkse vakantie en de bijzondere vakantiefondsen zijn de naam en voornaam van de rechthebbende, de aard en de periode waarop de betaling betrekking heeft, evenals het referentienummer.) <KB 1997-11-24/48, art. 1, 022; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2011-02-03/18, art. 1, 046; Inwerkingtreding : 01-01-2011>
```

### annual-holidays-royal-decree-1967 p-3c29d8b7ca7f840b0151338a (cited by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 24. <KB 2003-11-09/35, art. 1, 036; Inwerkingtreding : 01-01-2004> In geval van overlijden van de gerechtigde op een vakantiegeld voor arbeider of leerling-arbeider wordt het verschuldigde vakantiegeld uitbetaald in volgende orde :
1° aan de echtgenoot met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
2° aan de kinderen met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
3° aan ieder persoon met wie de arbeider of leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
4° aan de persoon die in de verplegingskosten tussengekomen is, beperkt tot het bedrag van de werkelijk gedragen kosten;
5° aan de persoon die de begrafeniskosten heeft betaald, beperkt tot het bedrag van de werkelijk gedragen kosten.
Het verschuldigd vakantiegeld wordt van ambtswege aan de in het eerste lid, 1°, beoogde rechthebbende en, bij ontstentenis van deze, aan de in het eerste lid, 2°, beoogde rechthebbenden uitbetaald. Het bewijs wordt, wat de voorwaarde van samenleving betreft, gehaald uit de informatiegegevens die in het Rijksregister opgenomen en bewaard worden krachtens artikel 3, eerste lid, 5° van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, behoudens de gevallen waarin uit andere hiertoe aangevoerde bewijsmiddelen blijkt dat de in aanmerking te nemen toestand niet of niet langer meer overeenstemt met voornoemde vermeldingen in het Rijksregister.
De overige hierboven vermelde rechthebbenden die dit vakantiegeld te hunnen voordele wensen te bekomen, richten een aanvraag rechtstreeks tot de Rijksdienst voor jaarlijkse vakantie of het bevoegd Bijzonder vakantiefonds. De aanvraag, gedateerd en ondertekend, wordt opgemaakt op een formulier conform het door het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie, goedgekeurd model. De burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had of de burgemeester van de gemeente waar de overledene samenleefde met één der in het eerste lid, 3°, bedoelde personen bevestigt de juistheid van de op dit formulier vermelde gegevens en ondertekent dit mede. De personen bedoeld in het eerste lid, 4° en 5°, kunnen de aanvraag laten ondertekenen door de burgemeester van hun hoofdverblijfplaats.
Op straffe van verval worden de aanvragen tot uitbetaling van het vakantiegeld ingediend binnen een termijn van één jaar. Die termijn gaat in op de dag van het overlijden van de gerechtigde of op de dag van de verzending van de kennisgeving van de beslissing indien dit plaats had na het overlijden.
Wanneer de kennisgeving aan de afzender teruggezonden wordt wegens het overlijden van de gerechtigde, wordt bij ontstentenis van de in het eerste lid, 1° en 2° bedoelde personen, een nieuwe kennisgeving gezonden aan de burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had. De burgemeester bezorgt die kennisgeving aan de persoon die, krachtens het eerste lid, voor de uitbetaling van dit vakantiegeld in aanmerking komt.
Afdeling II- Aanvullende vakantie voor jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-d75249462be063d36f05ae14 (context by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 25. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
(NOTA : de wijziging van dit artikel door KB 2001-06-10/60, art. 18, is niet kunnen verwerkt worden ; de wetgever heeft geen rekening gehouden met de laatste wijziging aangebracht door KB 2001-06-13/32 : zie de gearchiveerde versie nr. 031. Art. 18 van KB 2001-06-10/60 werd trouwens bij KB 2003-03-12/42, art. 1, ingetrokken.)
```

### annual-holidays-royal-decree-1967 p-b1c7894082b53cdb63c9edbd (context by lk-3f6511ca-9903-4a0f-bfef-b31444533253)

```text
Art. 16.<KB 2004-06-22/31, art. 1, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt beperkt tot de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming voor de werknemers die er aan hebben deelgenomen, op voorwaarde dat deze staking de instemming of de steun van een der interprofessionele syndicale organisaties, vertegenwoordigd bij de Nationale arbeidsraad, bekomen heeft;
12° een lock-out;
13° de tijdelijke werkloosheid ingevolge staking voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend ingevolge artikel 73 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering en mits toestemming van het Beheerscomité van de Rijksdienst voor Jaarlijkse Vakantie;
14° (een schorsing van de arbeidsovereenkomst of van het leercontract [5 van de leerling bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders]5 wegens tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische oorzaken.
De gelijkstelling in het eerste lid, wordt evenwel geweigerd wanneer blijkt dat de schorsing van de arbeidsovereenkomst hetzij is ingevoerd zonder dat de verplichtingen inzake notificatie of werkhervatting werden nageleefd, hetzij een deeltijds werk, een vooropzegperiode of tijdelijke werkloosheid wegens andere oorzaken maskeert, hetzij voortvloeit uit het seizoensgebonden karakter van de onderneming, hetzij het gevolg is van een gebrekkige organisatie of van slecht beheer van de onderneming, hetzij van structurele aard is.
Kan namelijk worden beschouwd als van structurele aard, het gebrek aan werk dat eigen is aan de aard van de werkzaamheid van het bedrijf of van de sector of dat ertoe strekt permanent te worden doordat het over meerdere dienstjaren quasi ononderbroken aanhoudt of een onevenwicht vertoont ten opzichte van de arbeidsprestaties van dezelfde werknemers;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
15° een profylactisch verlof;
16° de volledige werkverwijdering als maatregel van moederschapsbescherming;
```

### annual-holidays-royal-decree-1967 p-1667f3c115106c9eb61dc4d0 (cited by lk-3f6511ca-9903-4a0f-bfef-b31444533253)

```text
17° de feestdagen en vervangingsdagen tijdens een periode van tijdelijke werkloosheid, bedoeld in artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen;
18° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 (...); <KB 2006-02-14/39, art. 1, 1°, 041; Inwerkingtreding : 25-07-2004>
(19° een adoptieverlof.) <KB 2006-02-14/39, art. 1, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 20° de periodes van tijdelijke aanpassing van de arbeidsduur, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
21° de periodes van vermindering van de arbeidsprestaties, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 22° het verlof voor pleegzorg bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[3 23° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]3
[6 24° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]6
----------
(1)<KB 2009-12-30/06, art. 2, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 5, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 1, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 1, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2017-02-09/18, art. 1, 054; Inwerkingtreding : 01-07-2015>
(6)<KB 2019-12-20/31, art. 1, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-c896042ce189fc3f784bbadd (context by lk-3f6511ca-9903-4a0f-bfef-b31444533253, lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11)

```text
Art. 17. <KB 2001-06-10/60, art. 13, 034; Inwerkingtreding : 01-01-2003> De in artikel 16 opgesomde dagen van arbeidsonderbreking worden, voor de berekening van het bedrag van het vakantiegeld, niet als gelijkgestelde doch als dagen normale werkelijke arbeid behandeld, zo de werkgever verplicht is hun bezoldiging aan te geven voor de berekening van de bijdragen.
```

### annual-holidays-royal-decree-1967 p-60178956327fef8678741b68 (cited by lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11)

```text
Art. 18.<KB 2004-06-22/31, art. 2, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De duur van de gelijkstelling wordt beperkt :
1° bij arbeidsongeval of beroepsziekte die aanleiding geven tot schadeloosstelling :
a) tot de periode van tijdelijke algehele ongeschiktheid;
b) tot de eerste twaalf maanden der periode van tijdelijke gedeeltelijke ongeschiktheid volgend op een tijdelijke algehele ongeschiktheid op voorwaarde dat het erkende percentage van tijdelijke gedeeltelijke ongeschiktheid minstens 66 pct. weze [5 in geval van toepassing van artikel 34 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970 voor wat betreft de beroepsziekten en van artikel 23 van de Arbeidsongevallenwet van 10 april 1971 voor wat betreft de arbeidsongevallen is de voorwaarde van het percentage van tijdelijke gedeeltelijke ongeschiktheid van 66 % niet van toepassing]5;
2° bij ongeval niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ongeval voordoet, na een werkhervatting waarvan de duur geen veertien dagen bereikt wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
3° bij ziekte niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ziekte voordoet na een werkhervatting waarvan de duur geen veertien dagen bereikt wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
4° bij moederschapsrust of vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 39 van de arbeidswet van 16 maart 1971;
5° in het geval voorzien bij artikel 16, 5° : tot de laatste twaalf maanden van de arbeidsonderbreking. Wat echter de werknemers betreft wier normale diensttijd minder dan twaalf maanden beloopt en die, wegens tuchtredenen, voor een langere termijn onder de wapens worden gehouden, wordt de gelijkstelling beperkt tot de periode die de terugzending naar hun haardstede voorafgaat en die overeenstemt met de normale duur van hun diensttijd;
6° voor de huisarbeiders, in geval van economische werkloosheid, zoals voorzien in artikel 16, 14° : tot de periode waarbij aan de voorwaarden gesteld door artikel 75 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering is voldaan;
7° in geval van borstvoeding zoals voorzien bij artikel 16, 16° : tot de periode waarover de gerechtigde die borstvoeding geeft kan aanspraak maken op de moederschapsuitkering, bedoeld in artikel 219bis, tweede lid van het koninklijk besluit van 3 juli 1996 tot uitvoering van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
8° in geval van vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 (...) : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30, § 2 (...), van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4; <KB 2006-02-14/39, art. 2, 1°, 041; Inwerkingtreding : 25-07-2004>
(9° in geval van adoptieverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30ter, § 1, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4.) <KB 2006-02-14/39, art. 2, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 10° in geval van tijdelijke aanpassing van de crisisarbeidsduur : tot de periodes voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
11° in geval van tijdelijke crisismaatregelen voor de aanpassing van het arbeidsvolume : tot de periodes bedoeld bij artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 12° in geval van verlof voor pleegzorg bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30quater van de voormelde wet van 3 juli 1978;]2
[3 13° in geval van borstvoedingspauze zoals voorzien bij artikel 16, 23° : tot de periode voorzien in artikel 6 van de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad, die een recht op borstvoedingspauzes invoert;]3
[6 14° in geval van pleegouderverlof bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30sexies van de voormelde wet van 3 juli 1978.]6
De in artikel 16 opgesomde dagen van arbeidsonderbreking die, overeenkomstig artikel 17, als dagen normale werkelijke arbeid aangezien worden, komen niet in aanmerking voor de toepassing van de beperking van de duur der gelijkstellingen waarvan sprake in onderhavig artikel.
```

### annual-holidays-royal-decree-1967 p-e7f62625578fea8ae7a1b4e5 (cited by lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11)

```text
----------
(1)<KB 2009-12-30/06, art. 3, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 6, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 2, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 2, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2018-06-07/05, art. 2, 056; Inwerkingtreding : 01-01-2018>
(6)<KB 2019-12-20/31, art. 2, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b563d7be23efc5f483a5a830 (context by lk-e890b0f8-e0f2-4e19-b9e2-eee79e67dd11, lk-92944cfc-e776-4ed7-be45-9fa888a27c35)

```text
Art. 19. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003> § 1.Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :
a) verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat.
De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid of door de Pool der zeelieden ter koopvaardij uitgekeerde wachtgelden genieten.
In de bij artikel 16, 5° bedoelde gevallen, tewerkgesteld zijn onder de binding van een arbeidsovereenkomst of een leercontract tenminste één dag gedurende de periode van 30 dagen voorafgaand aan de gelijkstelbare periode.
b) niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode, en indien deze gelijk te stellen periode aanvangt in de loop van de eerste maand, niet in verlof zonder wedde geweest zijn gedurende het volledige kwartaal voorafgaand aan de gelijk te stellen periode. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
(NOTA : Voor de wijziging gebracht door artikel 1 van KB 2003-01-22/35, Inwerkingtreding : 01-01-2002 en deze is voor het eerst van toepassing voor het vakantiedienstjaar 2002, vakantiejaar 2003, zie versie 033 van archiefverwerking)
(Lid 2 opgeheven) <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
§ 2. De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten.
```

### annual-holidays-royal-decree-1967 p-e72a9447833bca47e7aa0279 (cited by lk-92944cfc-e776-4ed7-be45-9fa888a27c35, lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728)

```text
Art. 20.<KB 2004-06-22/31, art. 3, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De juistheid van het aantal dagen van arbeidsonderbreking wordt bevestigd :
1° door de verzekeringsinstelling of door de werkgever al naar gelang een verzekeringscontract aangegaan werd of niet voor de in artikel 16, 1°, bedoelde arbeidsonderbrekingen;
2° door de verzekeringsinstelling of door de werkgever naargelang de arbeider een schadeloosstelling geniet of niet krachtens een bepaling van de wetgeving op de sociale zekerheid, voor de in artikel 16, 2°, 3°, 4°, 15°, 16° (, 18° [3 , 19°, [4 23° en 24°]4]3) bedoelde arbeidsonderbrekingen; <KB 2006-02-14/39, art. 3, 041; Inwerkingtreding : 25-07-2004>
3° voor de arbeidsonderbrekingen bedoeld bij artikel 16, 5°, door de bevoegde overheid, en desnoods door het gemeentebestuur;
4° door het secretariaat of de griffie van het organisme, de instelling, het rechtscollege of de betrokken vakvereniging voor de in artikel 16, 6° tot 11°, bedoelde arbeidsonderbrekingen;
5° (door de werkgever, voor de in artikel 16, 12° en 14° bedoelde arbeidsonderbrekingen.
De bevestiging wat artikel 16, 14° betreft, bedoeld in het eerste lid, geschiedt overeenkomstig het bepaalde bij artikel 21, § 3. De Rijksdienst voor jaarlijkse vakantie evenals de Bijzondere vakantiefondsen verifiëren en beoordelen op een zelfstandige manier de overeenstemming van de aangifte van deze dagen arbeidsonderbreking met de uit onderhavig besluit voortvloeiende regels;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
6° door de Rijksdienst voor arbeidsvoorziening voor de arbeidsonderbrekingen bedoeld bij artikel 16, 13°.
[1 7° voor de in artikel 16, 20° bedoelde arbeidsonderbrekingen, door de werkgever (voor de periodes van tijdelijke aanpassing van de crisisarbeidsduur voorzien in artikel 353bis /3 van de programmawet van 24 december 2002);
8° voor de in artikel 16, 21°, bedoelde arbeidsonderbrekingen, door de Rijksdienst voor arbeidsvoorziening (voor de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis);]1
[2 9° door de Rijksdienst voor Arbeidsvoorziening of door de werkgever naar gelang de werknemer een uitkering geniet of niet, voor de in artikel 16, 22°, bedoelde arbeidsonderbrekingen.]2
----------
(1)<KB 2009-12-30/06, art. 4, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 7, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 3, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2019-12-20/31, art. 3, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-c38cbd5dfab7430dd23601f9 (cited by lk-92944cfc-e776-4ed7-be45-9fa888a27c35, lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728)

```text
Art. 21.<KB 2004-06-22/31, art. 4, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> § 1. De stukken tot staving worden ambtshalve aan het bevoegde vakantiefonds toegezonden in geval van :
1° arbeidsongeval, door de verzekeringsinstelling of door de werkgever, al naargelang er een verzekering is of niet;
2° beroepsziekte, door [4 Fedris]4;
3° moederschapsrust of vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971, door de verzekeringsinstelling of door de werkgever, al naargelang er al dan niet onderwerping is;
4° ongevallen of ziekten niet bedoeld bij § 1, 1° en 2°, door de verzekeringsinstelling of door de werkgever, al naargelang er al dan niet onderwerping is;
5° arbeidsonderbrekingen bedoeld bij artikel 16, 5°, door de bevoegde overheid en, bij ontstentenis, door het gemeentebestuur;
6° arbeidsonderbreking bedoeld bij artikel 16, 13°, door de uitbetalingsinstelling;
7° arbeidsonderbrekingen bedoeld bij artikel 16, 15° [3 , 16° en 23]3, door de verzekeringsinstelling of door de werkgever, al naargelang er al dan niet onderwerping is;
8° staking, door het secretariaat van de interprofessionele syndicale organisatie die haar instemming met de staking heeft betuigd of deze heeft gesteund;
9° arbeidsonderbrekingen bedoeld bij artikel 16, 18° (en 19°), door de verzekeringsinstelling of door de werkgever, al naargelang er al dan niet onderwerping is. <KB 2006-02-14/39, art. 4, 041; Inwerkingtreding : 25-07-2004>
[1 10° arbeidsonderbrekingen bedoeld in artikel 16, 20°, door de werkgever voor de periodes van tijdelijke aanpassing van de crisisarbeidsduur voorzien in artikel 353bis /3 van de programmawet van 24 december 2002;
11° arbeidsonderbrekingen bedoeld in artikel 16, 21°, door de Rijksdienst voor arbeidsvoorziening voor de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 12° arbeidsonderbrekingen bedoeld bij artikel [5 16,22° en 24°]5, door de uitbetalingsinstelling of door de werkgever naar gelang de werknemer een uitkering geniet of niet;]2
§ 2. De stukken tot staving van de andere bij artikel 16 bedoelde dagen arbeidsonderbreking ten gevolge van :
1° het vervullen van burgerplichten zonder behoud van loon;
2° het vervullen van een openbaar mandaat;
3° de uitoefening van de functie van rechter in sociale zaken;
4° het vervullen van een syndicale opdracht;
5° de deelneming aan cursussen, stages of studiedagen gewijd aan sociale promotie;
6° een lock-out;
```

### annual-holidays-royal-decree-1967 p-e97480c933a72d5f696f1967 (cited by lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728)

```text
worden door de werkgever bewaard tot 31 december van het vierde jaar dat volgt op het jaar waarin de vakantie moet verleend worden; de werkgever bezorgt de stukken aan de vakantiefondsen zo zij het vragen.
§ 3. Behoudens de door de Minister van Sociale Zaken, na advies van het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie toegestane afwijking, vermelden de werkgevers op de kwartaalstaat, naast het aangegeven cijfer van de gelijkgestelde dagen ook de reden van de afwezigheid op het werk.
----------
(1)<KB 2009-12-30/06, art. 5, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 8, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 4, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2018-09-06/13, art. 40, 057; Inwerkingtreding : 01-01-2017>
(5)<KB 2019-12-20/31, art. 4, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-70a7ce9f545d6f1cfdfd9b95 (context by lk-e05d5b78-5cb6-417a-8e41-1c2630b9e728)

```text
Art. 22. Het vakantiegeld wordt uitgekeerd door toedoen van het vakantiefonds waarbij de werkgever is aangesloten voor het betrokken vakantiedienstjaar.
```

### annual-holidays-royal-decree-1967 p-6cd4e6139391e95c7e14a58e (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 2. Onverminderd bijzondere bepalingen die ten aanzien van afzonderlijke bedrijfstakken kunnen genomen worden, wordt de vakantie toegekend en het er bijhorend vakantiegeld uitgekeerd volgens de modaliteiten zoals vastgesteld in dit besluit.
```

### annual-holidays-royal-decree-1967 p-13448e5963882ccc56dcd0a6 (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 3.De duur van de (wettelijke vakantie) wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking. <KB 2001-06-10/60, art. 10, 034; Inwerkingtreding : 01-01-2003>
Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend. [1 Wat de toepassing betreft van de artikelen betreffende de overdracht van vakantie, laat de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet.]1
----------
(1)<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-cf326c25c4ce9f8c0c8da0e1 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 3bis.[3 § 1.]3 [1 De werknemers bedoeld in artikel 17bis van de gecoördineerde wetten genieten van aanvullende vakantie, op voorwaarde :
1° dat een activiteit in dienst van een of meerdere werkgevers wordt aangevat of hervat.
[2 Onder "aanvatten van een activiteit" moet worden verstaan, de situatie van een werknemer die voor het eerst wordt tewerkgesteld bij een of meerdere werkgevers in het algemeen werknemersstelsel, en dat tot wanneer de werknemer 4 weken vakantie heeft kunnen genieten, in verhouding tot zijn arbeidsstelsel op het tijdstip waarop hij zijn vakantiedagen opneemt. De aanvatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze aanvatting heeft plaatsgevonden.]2
Onder " hervatten van een activiteit " moet worden verstaan, iedere activiteit van een werknemer die, vóór het hervatten van de activiteit, bedoeld was in :
- artikel 27, 1°, a) van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
- artikel 100 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994 en de uitvoeringsbesluiten ervan, voor de dagen arbeidsonderbreking die niet gelijkgesteld zijn met dagen normale werkelijke arbeid;
- in de gevallen, voorzien in artikel 46, § 1;
- de schorsing van de uitvoering van de arbeidsovereenkomst in artikel 48 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels heeft genomen;
[4 - artikel 2 van het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan.]4
[2 De hervatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze hervatting heeft plaatsgevonden.]2
2° dat ze werkelijke arbeidsprestaties hebben verricht of een met arbeid gelijkgestelde onderbreking hebben gehad tijdens ten minste drie maanden al dan niet doorlopend gedurende eenzelfde kalenderjaar, bij een of meerdere werkgevers. Deze periode wordt " aanloopperiode " genoemd;
3° dat de vakantiedagen bedoeld in artikel 3 zijn opgebruikt.]1
[3 § 2. Wordt beschouwd als een werknemer die een activiteit hervat in de zin van de eerste paragraaf, 1° :
a) de deeltijdse werknemer die overschakelt naar een voltijds arbeidsstelsel tijdens het vakantiejaar;
b) de deeltijdse werknemer die, tijdens het vakantiejaar, zijn arbeidsstelsel verhoogt met ten minste 20 % van een voltijds arbeidsstelsel ten opzichte van het gemiddelde van zijn arbeidsstelsel(s) tijdens het vakantiedienstjaar. Deze regel geldt voor de toegang tot het stelsel van de aanvullende vakantie van de werknemers voor wie de berekening van de duur van de vakantie ten opzichte van zijn arbeidsstelsel tijdens het vakantiedienstjaar leidt tot een tekort van ten minste vier dagen vakantie om aanspraak te kunnen maken op vier weken vakantie.]3
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 1, 048; Inwerkingtreding : 01-04-2012>
(2)<KB 2013-08-30/27, art. 1, 049; Inwerkingtreding : 01-01-2013>
(3)<KB 2013-08-30/27, art. 2, 049; Inwerkingtreding : 01-01-2013>
(4)<KB 2013-08-30/30, art. 1, 050; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-23da641cab9149f5d3e9fb50 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
van 39 tot 47 3
van 20 tot 38 2
van 10 tot 19 1
van 0 tot 9 0
]1
Het totaal aantal normale werkelijke arbeidsdagen en gelijkgestelde dagen, bedoeld in artikel 36, wordt bepaald door de som van de dagen in elke tewerkstellingssituatie tijdens het vakantiedienstjaar, en omgezet in het standaardarbeidsstelsel van vijf dagen per week, vermenigvuldigd met de tewerkstellingsbreuk van de werknemer, volgens volgende formule :
A x 5/R x Q/S
*A : totaal aantal dagen omschreven in artikel 36 voor de in overweging genomen tewerkstellingssituatie;
*R : gemiddeld aantal dagen per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*Q : gemiddeld aantal uren per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*S : gemiddeld aantal uren per week waarin de voltijdse maatman van de werknemer geacht wordt te werken.
De resultaten van de verschillende tewerkstellingssituaties van een vakantiedienstjaar, uitgedrukt in dagen met twee decimalen, worden opgeteld.
Indien een werknemer tijdens éénzelfde vakantiedienstjaar volgens verschillende arbeidsstelsels tewerkgesteld werd, dan wordt enkel het eindresultaat afgerond. In zo'n geval zal er geen rekening gehouden worden met kleinere decimalen dan vijftig. In geval van decimalen, hoger dan of gelijk aan vijftig, zullen ze op basis van de hogere eenheid afgerond worden.
§ 2. De wettelijke vakantie mag geen vier weken overstijgen [2 , behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1.]2.
----------
(1)<KB 2012-06-19/03, art. 2, 048; Inwerkingtreding : onbepaald , dat in werking treedt vanaf het vakantiedienstjaar 2012 - vakantiejaar 2013, wat betreft de vakantie bedoeld in artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers>
(2)<KB 2023-02-08/08, art. 2, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-a3947e53321173d3d4dc5a2c (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 36. <KB 2003-03-12/42, art. 8, 034; Inwerkingtreding : 01-01-2003> Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19, de andere dagen afwezigheid waarvoor een loon verschuldigd is dat in aanmerking genomen wordt voor de berekening van de bijdragen voor de wettelijke vakantie en de dagen wettelijke vakantie, vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, de bijkomende vakantie (, de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering). <KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>
Afdeling II- Aanvullende vakantie der jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-2dea5fa6fff1957683c97cf1 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 37. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK IV. - <Ingevoegd bij KB 1992-12-17/41, art. 3, 015; Inwerkingtreding : 01-04-1993> Inzameling van de informatiegegevens.
```

### annual-holidays-royal-decree-1967 p-4be42df2de7fbf5dae671720 (context by lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f)

```text
Art. 38. De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt : <KB 1995-05-15/48, art. 4, 019; Inwerkingtreding : 10-12-1995>
1° de normale bezoldiging in overeenkomst met de vakantiedagen;
2° per maand in de loop van het vakantiedienstjaar gepresteerde of daarmede gelijkgestelde dienst, een toeslag die gelijk is aan (1/12 van 92 pct.) van de brutowedde der maand waarin de vakantie ingaat. <KB 2001-06-13/32, art. 4, 032; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-royal-decree-1967 p-b91f1a86835650338c6caeba (cited by lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f)

```text
Art. 38bis.<ingevoegd bij KB 2003-02-18/35, art. 1 ; Inwerkingtreding : 16-03-2003> Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld [1 evenals de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4 van de programmawet van 24 december 2002 gedurende de periodes van tijdelijke aanpassing van de crisisarbeidsduur]1.
----------
(1)<KB 2009-12-30/06, art. 6, 044; Inwerkingtreding : 01-07-2009>
```

### annual-holidays-royal-decree-1967 p-03cfc7f53187f9f1dea30a03 (context by lk-ce65e6f4-3121-49d7-8e1a-220ec2dcd39f)

```text
Art. 39.De bedienden wier wedde geheel veranderlijk is (provisies, premiën, percenten, kortingen, enz.) hebben per vakantiedag, recht op een vakantiegeld dat gelijk is aan het dagelijks gemiddelde der brutobezoldigingen die verdiend werden gedurende elk der twaalf maanden die de maand waarin de vakantie genomen wordt voorafgaan of in voorkomend geval gedurende het gedeelte van die twaalf maanden dat zij in dienst geweest zijn, eventueel verhoogd met een fictieve wedde voor met effectief gewerkte dagen gelijkgestelde dagen van arbeidsonderbreking.
(Het maximum aantal (dagen) per maand, de met effectieve arbeid gelijkgestelde dagen inbegrepen, wordt vastgesteld op vijfentwintig voor de bedienden die tewerkgesteld zijn in het arbeidsstelsel van zes dagen per week, en op een breuk van vijfentwintig, in verhouding tot het arbeidsstelsel voor de bedienden die tewerkgesteld zijn in een arbeidsstelsel van minder dan zes dagen per week. Voor elke tewerkstelling gedurende een maandgedeelte, wordt rekening gehouden met het aantal (dagen normale werkelijke arbeid) alsook met de dagen van arbeidsonderbreking die met (dagen normale werkelijke arbeid) zijn gelijkgesteld, zonder dat het vastgestelde maximum aantal arbeidsdagen per maand kan worden overschreden.) <KB 1990-03-14/34, art. 1, 012; Inwerkingtreding : 20-05-1990>
De in artikel 38, 2°, bedoelde toeslag, waarop de bedienden bovendien recht hebben, wordt berekend op basis van de gemiddelde maandwedde van dezelfde bezoldigingen.
Ingeval de vakantie gespreid wordt, is de in aanmerking te nemen periode van twaalf maanden die welke de maand voorafgaat waarin de bediende zijn hoofdvakantie neemt.
[1 Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van artikel 38 toegepast en voor het veranderlijk gedeelte de bepalingen van de vorige alinea's van dit artikel onder voorbehoud van andere beschikkingen die bij sectorale collectieve overeenkomst worden getroffen.]1
(Worden eveneens in aanmerking genomen als een veranderlijke wedde in de zin van het eerste lid, de veranderlijke premies waarvan de toekenning gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt, ongeacht de periodiciteit of het ogenblik van de betaling van deze premies.) <KB 1999-04-28/33, art. 1, 030; Inwerkingtreding : 01-12-1998>
----------
(1)<KB 2022-04-24/04, art. 1, 059; Inwerkingtreding : 19-05-2022>
```

### annual-holidays-royal-decree-1967 p-1e9a709e494e9fef14afc885 (context by lk-9a89874f-aa27-4171-a24e-8f5a687d0e5a)

```text
Art. 41.<KB 2004-06-22/31, art. 6, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt ook toegekend aan de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming;
12° een lock-out;
13° een profylactisch verlof;
14° de volledige werkverwijdering als maatregel van moederschapsbescherming;
15° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 (...); <KB 2006-02-14/39, art. 5, 1°, 041; Inwerkingtreding : 25-07-2004>
(16° een adoptieverlof.) <KB 2006-02-14/39, art. 5, 2°, 041; Inwerkingtreding : 25-07-2004>
(17° de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden.) <W 2006-12-27/30, art. 177, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187>
[1 18° de periodes van tijdelijke aanpassing van de arbeidsduur met een vierde of een vijfde, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
```

### annual-holidays-royal-decree-1967 p-4001b1c613d01c71646293f3 (cited by lk-9a89874f-aa27-4171-a24e-8f5a687d0e5a)

```text
19° de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;
20° de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, bedoeld in artikel 23 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[3 20°bis de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4;]3
[2 21° het verlof voor pleegzorg en bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[5 22° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]5
[7 23° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]7
----------
(1)<KB 2009-12-30/06, art. 7, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 9, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2012-03-04/15, art. 1, 047; Inwerkingtreding : 01-02-2011>
(4)<KB 2013-08-30/31, art. 5,1°, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-08-30/31, art. 5,2°, 051; Inwerkingtreding : 01-01-2013>
(6)<KB 2015-10-12/04, art. 3, 053; Inwerkingtreding : 11-08-2013>
(7)<KB 2019-12-20/31, art. 5, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-eba856fa8160e154d0de8ee3 (cited by lk-9a89874f-aa27-4171-a24e-8f5a687d0e5a)

```text
Art. 42. <KB 2001-06-10/60, art. 23, 034; Inwerkingtreding : 01-01-2003> De in artikel 41 opgesomde dagen van arbeidsonderbreking worden, voor de berekening van het bedrag van het vakantiegeld, niet als gelijkgestelde doch als dagen normale werkelijke arbeid behandeld, zo de werkgever verplicht is hun bezoldiging aan te geven voor de berekening van de bijdragen.
(In afwijking van het vorige lid, worden de in artikel 41, 17°, bedoelde dagen van arbeidsonderbreking als dagen van normale werkelijke arbeid behandeld voor de berekening van het bedrag van het vakantiegeld.) <W 2006-12-27/30, art. 178, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187>
```

### annual-holidays-royal-decree-1967 p-7744cbff5037a04a46fdcf6a (cited by lk-9a89874f-aa27-4171-a24e-8f5a687d0e5a)

```text
Art. 43.<KB 2004-06-22/31, art. 7, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De duur van de gelijkstelling wordt beperkt :
1° bij arbeidsongeval of beroepsziekte aanleiding gevend tot schadeloosstelling;
a) tot de periode van tijdelijke algehele ongeschiktheid;
b) tot de eerste twaalf maanden der periode van tijdelijke gedeeltelijke ongeschiktheid volgend op een tijdelijke algehele ongeschiktheid op voorwaarde dat het erkende percentage van tijdelijke gedeeltelijke ongeschiktheid minstens 66 pct. weze [7 in geval van toepassing van artikel 34 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970 voor wat betreft de beroepsziekten en van artikel 23 van de Arbeidsongevallenwet van 10 april 1971 voor wat betreft de arbeidsongevallen is de voorwaarde van het percentage van tijdelijke gedeeltelijke ongeschiktheid van 66 % niet van toepassing]7;
2° bij ongeval niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ongeval voordoet, na een werkhervatting waarvan de duur geen veertien dagen bereikt, wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
3° bij ziekte niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ziekte voordoet, na een werkhervatting waarvan de duur geen veertien dagen bereikt, wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
4° bij moederschapsrust of vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 39 van de arbeidswet van 16 maart 1971;
5° in het geval voorzien bij artikel 41, 5° : tot de laatste twaalf maanden van de arbeidsonderbreking. Wat echter de werknemers betreft wier normale diensttijd minder dan twaalf maanden beloopt en die, wegens tuchtredenen, voor een langere termijn onder de wapens worden gehouden, wordt de gelijkstelling beperkt tot de periode die de terugzending naar hun haardstede voorafgaat en die overeenstemt met de normale duur van hun diensttijd;
6° in geval van borstvoeding zoals voorzien bij artikel 41, 14° : tot de periode waarover de gerechtigde die borstvoeding geeft kan aanspraak maken op de moederschapsuitkering, bedoeld in artikel 219bis, tweede lid van het koninklijk besluit van 3 juli 1996 tot uitvoering van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
7° in geval van vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 (...) : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30, § 2 (...) van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6; <KB 2006-02-14/39, art. 6, 1°, 041; Inwerkingtreding : 25-07-2004>
(8° in geval van adoptieverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30ter, § 1, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6.) <KB 2006-02-14/39, art. 6, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 9° tot de periodes van tijdelijke aanpassing van de arbeidsduur met een vierde of een vijfde, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
10° tot de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;
11° tot de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, bedoeld in artikel 23 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;]1
[3 11°bis tot de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4;]3
[2 12° in geval van verlof voor pleegzorg bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30quater van de voormelde wet van 3 juli 1978;]2
[5 13° in geval van borstvoedingspauze zoals voorzien bij artikel 41, 22° : tot de periode voorzien in artikel 6 van de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, die een recht op borstvoedingspauzes invoert;]5
[8 14° in geval van pleegouderverlof bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30sexies van de voormelde wet van 3 juli 1978.]8
```

### annual-holidays-royal-decree-1967 p-82a74463b703cbd51669b7ef (context by lk-9a89874f-aa27-4171-a24e-8f5a687d0e5a)

```text
----------
(1)<KB 2009-12-30/06, art. 8, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 10, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2012-03-04/15, art. 2, 047; Inwerkingtreding : 01-02-2011>
(4)<KB 2013-08-30/31, art. 6,1°, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-08-30/31, art. 6,2°, 051; Inwerkingtreding : 01-01-2013>
(6)<KB 2015-10-12/04, art. 4, 053; Inwerkingtreding : 11-08-2013>
(7)<KB 2018-06-07/05, art. 3, 056; Inwerkingtreding : 01-01-2018>
(8)<KB 2019-12-20/31, art. 6, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### annual-holidays-royal-decree-1967 p-fd9a290e39acb66cf66f57fe (cited by lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 48.[1 Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2023-09-28/06, art. 2, 064; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-56987bf24b6df849c53404e2 (context by lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 49.[1 De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2023-09-28/06, art. 3, 064; Inwerkingtreding : 01-01-2023>
Afdeling II- Aanvullende vakantie der jeugdige bedienden.
```

