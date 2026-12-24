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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 }
]
```

## lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf

- inputSha256: `237165f3cdc563c304c41bb8dda3281ad676bb4eec214c5a9b09bb03e3eec1b6`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (cited), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context), unemployment-royal-decree-1991/p-754a243ed6ab447205274a03 (cited), unemployment-royal-decree-1991/p-d7957e4052cbcde3a8e9c21c (context), rva-infoblad-e21-construction-economic/p-0c32fb329a34283647e0ab8c (context), rva-infoblad-e21-construction-economic/p-629c0ca711e62f962f1efa17 (cited), rva-infoblad-e21-construction-economic/p-ed711ae820276c04beac6130 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf","kind":"prohibition","title":"Act of 3 July 1978, art. 51bis: an employer may suspend a contract for technical disruption, bad weather or economic reasons (arts. 49, 50 and 51) only after the worker has been granted all full catch-up rest days due under arts. 16 and 26bis of the Labour Act and art. 11 of the Public Holidays Act; the suspension is postponed while, under art. 20bis of the Labour Act, performance exceeds the average weekly working time","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"<KB225 1983-12-07/32, art. 16, 005>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"<W 1985-01-22/30, art. 61, 009>"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"wordt de werknemer geacht een loon te hebben ontvangen voor de dagen inhaalrust."},{"id":"e8","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-629c0ca711e62f962f1efa17","quote":"De arbeider moet eerst die dagen inhaalrust uitputten alvorens hij tijdelijk werkloos kan worden gesteld wegens economische oorzaken (artikel 51 bis van de wet op de arbeidsovereenkomsten)."},{"id":"e9","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-629c0ca711e62f962f1efa17","quote":"inhaalrust die niet ten minste een volledige dag bedraagt;"},{"id":"e10","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-629c0ca711e62f962f1efa17","quote":"inhaalrust – individueel of collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006>"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"<W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>"}],"actor":{"text":"The employer that intends to suspend a worker's contract under arts. 49, 50 or 51 of the Act of 3 July 1978.","evidenceIds":["e1"]},"action":{"text":"May not suspend the contract under arts. 49, 50 or 51 until the worker has been granted all the full days of catch-up rest to which he is entitled under arts. 16 and 26bis of the Labour Act of 16 March 1971 and art. 11 of the Public Holidays Act of 4 January 1974 (art. 51bis, first paragraph).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where art. 20bis of the Labour Act applies (flexible working time), the suspension must also be postponed as long as the worker's performance over the period before the suspension exceeds the average weekly working time; the employer may grant full rest days to meet that average (art. 51bis, second and third paragraphs).","evidenceIds":["e3","e4"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law), consistent with the Act: fully earned catch-up rest days for Sunday or public-holiday work or overtime, and full catch-up rest days earned through overruns under flexible working arrangements, must be taken first.","evidenceIds":["e8"]}],"exceptions":[{"text":"RVA guidance (leaflet E21, not law): catch-up rest of less than a full day, and catch-up rest granted for a reduction of working time (set individually or collectively), need not be taken first. This matches the Act, which lists only full catch-up rest days under arts. 16 and 26bis of the Labour Act and art. 11 of the Public Holidays Act.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Art. 51bis was inserted by royal decree no. 225 of 7 December 1983; its second and third paragraphs were added by the Act of 22 January 1985. A 2003 amendment added references to public-sector working-time rules that do not concern private construction employers.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"For the unemployment rules, the worker is deemed to have received a wage for days of catch-up rest (art. 46, § 2, of the royal decree of 25 November 1991).","evidenceIds":["e7"]}],"limitations":["Art. 51bis read in the archived Justel consolidation of the Act of 3 July 1978 (employment-contracts-act-1978, text updated to 15 June 2026); section signs are damaged in the extraction, so quotes stop before them. Arts. 16, 20bis and 26bis of the Labour Act of 16 March 1971 and art. 11 of the Public Holidays Act of 4 January 1974 were not read for this record, so which rest days they create is not restated here.","RVA/ONEM employer leaflet E21 on temporary unemployment for economic reasons in construction (rva-infoblad-e21-construction-economic, archived update of 18 March 2025) is administrative guidance (INSTRUCTION), not law; later versions were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-11ed7d68-ff3b-4b48-9219-54200676283f, which two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b, package lp-209801bc84507e1f2521203b) found bundled independently amendable rules with different legal bases; this record holds one of them. Quotations re-checked against the archived texts; the original keeps its text and history. This record: catch-up rest first (art. 51bis leads; the leaflet is guidance).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-11ed7d68-ff3b-4b48-9219-54200676283f","evidenceIds":["e8"],"note":"Atomic successor: catch-up rest days must be granted before suspension (art. 51bis of the Act of 3 July 1978)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-01","evidenceIds":["e11","e12"],"note":"The record also states art. 46, § 2, of the Royal Decree of 25 November 1991, whose current text comes from art. 3 of the Royal Decree of 28 July 2006, in force 1 August 2006. That is the latest start among the binding parts stated. Art. 51bis of the Act of 3 July 1978 is older (introduced in 1983, extended in 1985, last amended on 13 May 2003). The RVA leaflet cited as guidance is from 2025; the start of that practice is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58

- inputSha256: `c0c6f9edafaa668f4a2e02dc76ff0426647511d0ad0d7462f12dfefd313e9c34`
- dependencyDigests: `{"lk-23bf0453-8653-4058-b393-280b2ea1fd70": "ed354d6489531b84ad19a6de7ca8a8105cd9bc2b8b6ffc9254f38cef6137b6b3", "lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe": "75e9d9e0fb5c7941ea6fa9b9ed3c6b4f40ae1c07d17ee7ef2646deeab86e1f06"}`
- passages: employment-contracts-act-1978/p-5effa6e734fa5c29ae711643 (context), employment-contracts-act-1978/p-1821d77703706ca86a182768 (cited), employment-contracts-act-1978/p-1ea0384af18cd8360f326108 (cited), employment-contracts-act-1978/p-ebcc86185fdf1645bbd7ddd7 (context), employment-contracts-act-1978/p-54af684b8b726a4b28a82c59 (cited), employment-contracts-act-1978/p-d2283e975524e2307e200a4a (context), employment-contracts-act-1978/p-f63bd577f538984da202973d (context), employment-contracts-act-1978/p-b626b711710a1c2f2d0d2670 (cited), employment-contracts-act-1978/p-686e0d4654cc8d01c4c7e3dc (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"authorityType":"LEGISLATION","id":"lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58","kind":"obligation","title":"White-collar economic suspension or partial work (undertakings in difficulty; Act of 3 July 1978, art. 77/4, § 2): on the same day as the § 1, second paragraph notice, the employer communicates to the works council or, where there is none, to the union delegation the economic causes that justify the full suspension or the partial-work scheme","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Dezelfde dag van de bij � 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Dezelfde dag van de bij � 1, tweede lid, voorziene kennisgeving"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-54af684b8b726a4b28a82c59","quote":"Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-54af684b8b726a4b28a82c59","quote":"De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in � 4 die gebonden zijn door :"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-b626b711710a1c2f2d0d2670","quote":"De werkgever waarvan de onderneming voldoet aan ��n van de voorwaarden bedoeld in artikel 77/1, � 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer within the scope of the Act of 5 December 1968 whose undertaking is in difficulty (art. 77/1, § 4), is bound by a collective agreement or approved company plan under art. 77/1, § 2, and gives notice of economic suspension or partial work of white-collar employees under art. 77/4, § 1.","evidenceIds":["e6","e7","e8","e1"]},"action":{"text":"Communicates to the works council or, where there is no works council, to the union delegation the economic causes that justify the full suspension of the contract or the introduction of the partial-work scheme.","evidenceIds":["e1"]},"conditions":[{"text":"The employer gives notice under art. 77/4, § 1 of a full suspension or partial work with at least two working days a week for lack of work for economic causes (posting at least seven days in advance, which may be replaced by individual written notice).","evidenceIds":["e3","e4","e5"]},{"text":"Scope: the chapter of arts. 77/1 to 77/8 applies to white-collar employees and employers within the scope of the Act of 5 December 1968, and only to undertakings in difficulty (art. 77/1, § 4) bound by (1°) a sector collective agreement concluded in the joint committee and filed, or, failing one: (2°) where there is a union delegation, a company-level collective agreement, or, if two weeks of negotiation started by formal invitation of the union delegation bring no result, a company plan approved under art. 77/1, § 3; (3°) where there is no union delegation, a company plan approved under § 3; or (4°) where there is no union delegation, a collective agreement (art. 77/1, § 2; art. 77/2). An employer that does not meet these conditions cannot suspend white-collar contracts under art. 77/4 by giving this notice.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"The same day as the notice of § 1, second paragraph.","evidenceIds":["e1","e2"]},{"text":"Art. 77/4 in force since 1 January 2012 (inserted by the Act of 12 April 2011, art. 21).","evidenceIds":["e9"]}],"limitations":["Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Art. 77/4 was inserted by the Act of 12 April 2011, art. 21, in force 1 January 2012; § 2 carries no later amendment marker in the archived text. Amendments after the archived Justel consolidation were not checked.","Not stated in art. 77/4 and unknown: the form of the communication and what it must contain beyond the economic causes; whether, where the posting of § 1, second paragraph is replaced by individual written notices (§ 1, fourth paragraph), the same day is that of the individual notices; and whether a repeated § 1 notice under § 4 triggers a new § 2 communication, since § 4 names only § 1. Art. 77/4, § 6 attaches the normal-wage sanction to the § 1 notice formalities ('De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving'; lk-e723b887-29ed-403b-a23e-b5db1349fd5f), not to § 2; whether another provision (for example the Social Penal Code) sanctions a failure to communicate under § 2 was not checked.","The § 1 notice and RVA communication are held in lk-23bf0453-8653-4058-b393-280b2ea1fd70, which also carries the prerequisites (art. 77/3 prior filing, art. 77/5 catch-up rest, art. 77/7 periods and caps). The content of the applicable collective agreement or company plan is not archived here.","LR5 improvement 2026-12-16: split from lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802, which blind Opus final review run-lr5-opus-w19-g3-fa (package lp-0d77897d31fc26dc446cf73b) found joined the art. 77/4, § 1 notice and RVA communication with the separate § 2 communication of the economic causes to the works council or union delegation (different paragraph, addressee and content; the normal-wage sanction of § 6, first paragraph attaches only to the § 1 notice formalities and § 4 repeats only § 1); review -fb passed the record. This record holds only the § 2 communication of the economic causes to the works council or union delegation. Quotations re-checked against the archived Justel text of art. 77/4.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802","evidenceIds":["e1"],"note":"Atomic successor: art. 77/4, § 2 communication of the economic causes to the works council or union delegation."},{"type":"DEPENDS_ON","target":"lk-23bf0453-8653-4058-b393-280b2ea1fd70","evidenceIds":["e1","e4"],"note":"The § 2 communication is due on the day of the § 1, second paragraph notice held in the target record."},{"type":"DEPENDS_ON","target":"lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe","evidenceIds":["e8","e7"],"note":"Arts. 77/1, §§ 1-2 and 77/2: the regime is available only to undertakings in difficulty bound by one of the instruments of the art. 77/1, § 2 cascade (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e9"],"note":"Art. 77/4, § 2, of the Act of 3 July 1978 was inserted by art. 21 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text. The criteria of art. 77/1, § 4, to which the record only refers, changed later (last on 3 December 2023)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7fd207e3-a390-4eb1-ae76-70f527cf98db

- inputSha256: `865787ef09549d3ce62d9e034a20eacc5e6979638b8cabe0564d89b182a96ea9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (cited), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), rva-infoblad-e21-construction-economic/p-2a01b3700fdaa97870e42bb3 (context), rva-infoblad-e21-construction-economic/p-37d9747fe69ddd0976ce9f89 (cited), rva-infoblad-e21-construction-economic/p-32cbec45529fd8e9af412372 (context), rva-infoblad-e21-construction-economic/p-a42a60bcfe9dbc152f0f14db (context), rva-infoblad-e21-construction-economic/p-c9607fbe840456fc2f8e159e (cited), rva-infoblad-e21-construction-economic/p-196dc0018b5d52c865b674d1 (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fd207e3-a390-4eb1-ae76-70f527cf98db","kind":"obligation","title":"Act of 3 July 1978 art. 51 § 6, second paragraph: the employer may end the effect of its notice of an economic suspension early by informing the workers and reinstating full work at least seven days before the maximum period expires, with a communication to the RVA in the forms of § 2, fifth paragraph (PC 124; RVA E21 practice marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"bepaalde periodes de regeling van volledige arbeid opnieuw invoert."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij ("},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-f433197792a43328bd0072b8","quote":"De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden."},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan"},{"id":"e9","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-37d9747fe69ddd0976ce9f89","quote":"daarvan kennisgeving doet aan de werknemers en aan het werkloosheidsbureau van de RVA (door uw initiële mededeling te wijzigen door de einddatum te vervroegen). Daarvoor is geen termijn voorzien, maar zij moet wel de werkhervatting voorafgaan"},{"id":"e10","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-37d9747fe69ddd0976ce9f89","quote":"ten minste 7 dagen vóór het verstrijken van de maximumduur van 4 weken of 3 maanden de regeling van volledige arbeid opnieuw invoert."},{"id":"e11","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-c9607fbe840456fc2f8e159e","quote":"Indien u een lopende regeling wil stopzetten, informeert u de arbeiders en het werkloosheidsbureau van de RVA daarvan"},{"id":"e12","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-37d9747fe69ddd0976ce9f89","quote":"Er wordt geen rekening meer gehouden met die mededeling en u kunt later, indien er werkgebrek is, een nieuwe regeling aanvragen."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e14","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."}],"actor":{"text":"Employer that notified a full suspension or partial-work regime for manual workers for economic reasons under art. 51, such as an employer in the construction joint committee (PC 124; royal decree of 30 July 2010, art. 1).","evidenceIds":["e1","e6"]},"action":{"text":"May end the effect of its notice if it informs the workers by posting or individual notice and reinstates full work at least seven days before the periods set by or under art. 51 § 1, § 2, first paragraph, and § 3, first paragraph, expire; the communication of that posting or notice must be sent to the RVA in the forms set by § 2, fifth paragraph (art. 51 § 6, second paragraph). E21 states the same two conditions.","evidenceIds":["e1","e2","e3","e4","e9","e10","e11"]},"conditions":[{"text":"For PC 124 the periods are those of the royal decree of 30 July 2010: four weeks for a full suspension (art. 3) and three months for partial work of fewer than three working days a week or less than one work week in two (art. 4, first paragraph). E21 refers to the maximum of four weeks or three months.","evidenceIds":["e7","e8","e10"]},{"text":"Guidance only (E21): the RVA communication is made by changing the initial communication and bringing its end date forward; the ended notice is then no longer taken into account and a new regime can later be requested if lack of work recurs.","evidenceIds":["e9","e12"]}],"timing":[{"text":"§ 2, fifth paragraph, to which § 6 refers, requires the communication to the RVA electronically on the very day of the posting or individual notice. E21 says that no period is set for the ending notice but that it must precede the resumption of work; whether § 6's reference to 'the forms' of § 2, fifth paragraph, also imports the same-day timing is not settled in the Act and stays unresolved.","evidenceIds":["e3","e4","e5","e9"]}],"limitations":["Binding texts read: art. 51 §§ 1, 2, 3 and 6 of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026; § 6, second paragraph, last amended by the Act of 30 December 2001, in force 18 November 2002) and arts. 1, 3 and 4 of the royal decree of 30 July 2010. Art. 1 of the royal decree of 3 May 1999 also refers to § 6, second paragraph (lk-70f10500-b052-48d8-abb9-aaa47da89cef).","Guidance source: RVA/ONEM employer leaflet E21 (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025); it is not law and is cited only for the points marked as guidance. Recalling workers without ending the regime is recorded in lk-0d25a6b5-26a3-4b2e-82a6-2e91817c8f98.","LR5 improvement 2026-12-16: created by splitting lk-9047bf29-c6ba-420c-8609-79c2e8075e31 after two blind Opus initial reviews (run-lr5-opus-w14-955a-a and -b, 16 December 2026); it states the statutory early ending of a regime on the binding text, with the leaflet's timing kept as guidance and the tension with § 2, fifth paragraph, recorded.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9047bf29-c6ba-420c-8609-79c2e8075e31","evidenceIds":["e9","e10","e11"],"note":"Atomic successor: ending a regime early (the original's evidence e4 to e6), rebuilt on art. 51 § 6."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e13","e14"],"note":"Art. 51 of the Act of 3 July 1978: the electronic form in § 2, fifth paragraph, to which § 6 refers, comes from art. 7 of the Act of 4 July 2011, in force 1 October 2011. That is the latest start among the binding parts stated. Paragraph 6 is older (wording of 18 November 2002) and the PC 124 Royal Decree of 30 July 2010 applies from 3 September 2010. The RVA leaflet cited as guidance is from 2025; the start of that practice is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7

- inputSha256: `5961d8f3faea93c6b3593bf43f93c955724df7e4771247a6a014ed94b371ba95`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-1ea0384af18cd8360f326108 (context), employment-contracts-act-1978/p-686e0d4654cc8d01c4c7e3dc (cited), employment-contracts-act-1978/p-8858110aa775d2c61cb167d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7","kind":"prohibition","title":"Economic suspension of a white-collar employee waits until all full catch-up rest days are granted and average weekly working time is respected","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-686e0d4654cc8d01c4c7e3dc","quote":"De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-686e0d4654cc8d01c4c7e3dc","quote":"De in � 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-686e0d4654cc8d01c4c7e3dc","quote":"De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-686e0d4654cc8d01c4c7e3dc","quote":"ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, � 3, en 8, � 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-686e0d4654cc8d01c4c7e3dc","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer applying article 77/4.","evidenceIds":["e1"]},"action":{"text":"May not suspend under art. 77/4 until the employee has been granted all the full days of catch-up rest to which he is entitled under arts. 16 and 26bis of the Labour Act of 16 March 1971, arts. 7, § 3, and 8, § 3, of the Act of 14 December 2000 on certain aspects of working-time organisation in the public sector, and arts. 11 and 12 of the Act of 4 January 1974 on public holidays (§ 1).","evidenceIds":["e1","e4"]},"conditions":[{"text":"Where working time is organised under art. 20bis of the Labour Act, the suspension must also be postponed as long as the employee's work exceeds the average weekly working time over the period preceding the suspension (§ 2, first paragraph).","evidenceIds":["e2"]}],"exceptions":[{"text":"To respect that average weekly working time, the employer may grant full rest days (§ 2, second paragraph); this is a way to reach the average, not a waiver of § 1 or § 2.","evidenceIds":["e3"]}],"timing":[{"text":"Inserted by art. 22 of the Act of 12 April 2011, in force 1 January 2012; no later amendment marker in the archived consolidated text (updated to 15 June 2026).","evidenceIds":["e5"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 77/5. Relevant to Flie's working-time balance only as follows: owed full days of catch-up rest under the provisions listed in § 1 postpone the scheme, and, where art. 20bis of the Labour Act applies, so do hours above the average weekly working time over the period before the suspension. Art. 77/5 does not name partial-day balances or overtime outside these provisions, so it does not support a rule that any positive balance blocks the scheme. The cross-referenced provisions of the Labour Act, the public-sector working-time Act of 14 December 2000 and the Public Holidays Act were not re-read for this proposition; whether the public-sector Act can apply to a private construction employer was not examined.","Applicable collective agreements were not read. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: an earlier GPT-6.2 review (gpt62-pr328-review-20261215) and the blind Opus reviews of package lp-f865967f4651dfbbe0842294 found that the § 1 enumeration omitted the Act of 14 December 2000 and that the limitation overgeneralised to any positive catch-up-rest or overtime balance. The action now quotes the full § 1 enumeration, § 2 is a condition limited to working time under art. 20bis, the limitation was narrowed, timing added, and the kind changed from exception to prohibition (no suspension before the conditions are met)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e5"],"note":"Art. 77/5 of the Act of 3 July 1978 was inserted by art. 22 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b00f1931-0547-4f75-9e3d-87eb37df6710

- inputSha256: `0749fdd09392b4890a3482ace5b1dc00d554a5788bc092cd96e19e50cc58d071`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-35347c55252aeb07af5a9e2c (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-8299b4540343c7ce4c2921ec (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-f9a720149dbb3562e262ba60 (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-7d58d48e9283405b15862a02 (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-infoblad-e29-construction-bad-weather/p-e13e692c4d79eb116b20ac5b (context), rva-infoblad-e29-construction-bad-weather/p-e076038a353ee8d1ba96128b (cited), rva-infoblad-e29-construction-bad-weather/p-5b650332081dddd908632581 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b00f1931-0547-4f75-9e3d-87eb37df6710","kind":"financial","title":"Employment Contracts Act art. 50, last paragraph, with the royal decree of 3 May 1999, art. 1: an employer that does not make the monthly bad-weather communication pays the normal wage for the days of actual suspension (seven days full normal wage, then the capped normal wage); if it communicates late, only for the period before the communication","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing"},{"id":"e5","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e6","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e7","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-f9a720149dbb3562e262ba60","quote":"Dit besluit treedt in werking met ingang van 1 januari 1999."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"<W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e10","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-e076038a353ee8d1ba96128b","quote":"voor de rest van de maand het begrensde loon betalen (plafond dat geldt voor de berekening van de werkloosheidsuitkeringen - zie infoblad T66)."},{"id":"e11","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>"}],"actor":{"text":"Employer whose manual workers' contracts are actually suspended for bad weather under art. 50 of the Act of 3 July 1978 and who does not comply with art. 50, third paragraph: the duty to communicate electronically and immediately to the RVA the first day of actual suspension in each calendar month.","evidenceIds":["e1","e2"]},"action":{"text":"Pays the manual worker his normal wage for the days on which the performance of the contract is actually suspended for bad weather.","evidenceIds":["e2"]},"conditions":[{"text":"Timing of the communication (royal decree of 14 November 2011, art. 1bis, see lk-56619d5f-c887-43d4-827d-4817ea504a58): the first day of actual suspension in each calendar month or the working day after, or, if the employer knows with certainty that the contract will actually be suspended, the working day before that first day. Reading: a communication sent earlier than art. 1bis allows does not meet the third paragraph; neither the Act nor the decree says so expressly. RVA guidance E29 treats such a premature communication as none (lk-d68541fe-80fb-4f67-b7e8-208569b741d5).","evidenceIds":["e9"]},{"text":"RVA guidance E29 (not law) words the capped wage as due 'for the rest of the month'; the binding royal decree of 3 May 1999, art. 1, limits the capped normal wage to the days of actual suspension in the period after the first seven days. The binding text prevails.","evidenceIds":["e10","e6"]}],"exceptions":[{"text":"Late communication: if the employer fulfils the third-paragraph obligations late, the wage obligation applies only to the period before the communication.","evidenceIds":["e3"]},{"text":"No communication is due for a worker for whom, in the same calendar month, a communication was already made under art. 49, § 2, first paragraph (technical breakdown), or art. 51, § 3quater, first paragraph (economic reasons); reading: the wage obligation for not complying with the third paragraph then does not arise.","evidenceIds":["e4"]}],"timing":[{"text":"The last paragraph of art. 50 (wording of the Act of 26 March 1999) and the royal decree of 3 May 1999 apply from 1 January 1999.","evidenceIds":["e8","e7"]}],"quantities":[{"text":"Normal wage: during seven days from the first day of actual suspension under art. 50, the normal wage within the meaning of art. 56 of the Act; in the following period, for the days of actual suspension only, that normal wage capped at the limit up to which the wage is taken into account for calculating unemployment benefits.","evidenceIds":["e5","e6"]}],"limitations":["Split in LR5 from lk-0412bd98-513a-485d-9df8-28d51d93fe78; passages: p-14098c14dd502a9c0e98ccc2 (Act art. 50), p-8299b4540343c7ce4c2921ec and p-f9a720149dbb3562e262ba60 (royal decree of 3 May 1999, arts. 1 and 2), p-4dca780e033145e94c78620e (royal decree of 14 November 2011, art. 1bis), p-e076038a353ee8d1ba96128b (leaflet E29, guidance).","Sources: Act of 3 July 1978 on employment contracts, archived Justel consolidated text (employment-contracts-act-1978); royal decree of 3 May 1999 determining the normal wage for art. 50, last paragraph (normal-wage-bad-weather-royal-decree-1999-05-03); royal decree of 14 November 2011 (rva-communications-royal-decree-2011, Justel consolidation whose last recorded amendment dates from 2016). Passages have no version ID; amendments after the archived copies were not verified. The extraction renders the section sign as U+FFFD, so quotes stop before it.","Scope: art. 50 concerns manual workers ('werkman'); it applies to bad-weather suspension in any sector, including construction (PC 124). The capped amount itself is not in the decree; RVA leaflet T66 (guidance, rva-temporary-unemployment-wage-ceiling-t66, read 9 December 2026) gives EUR 3,571.18 a month from 1 September 2026 as the ceiling used for temporary unemployment benefits.","Related: the normal-wage definition is also recorded in lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4; the daily supplement on top of benefits under art. 51, § 8, is a separate rule (lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4). Art. 50, fourth paragraph (statement whether the employer has a training plan under art. 51ter) is marked in the archived text as inserted by the Act of 27 December 2012 with an undetermined entry into force and is not recorded here.","For Flie: Flie may at most warn that a bad-weather day has no recorded RVA communication; it must not compute or claim the wage due as final or block a worker. Never claim a communication was accepted without the RVA's acknowledgement.","LR5 improvement 2026-12-16: split from lk-0412bd98-513a-485d-9df8-28d51d93fe78 after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4) found the leaflet's wording leading although the binding text is archived; this record states the statutory wage liability from art. 50, last paragraph, and the royal decree of 3 May 1999, art. 1 (days of actual suspension, not 'the rest of the month'). Quotations re-checked against the archived texts.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-0412bd98-513a-485d-9df8-28d51d93fe78","evidenceIds":["e1"],"note":"Atomic successor: the statutory wage liability for a missing or late bad-weather communication (Act art. 50, last paragraph; royal decree of 3 May 1999, art. 1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e11","e7","e8"],"note":"Art. 1bis, first paragraph, of the Royal Decree of 14 November 2011 has its current wording from art. 2 of the Royal Decree of 3 February 2014, in force 23 March 2014. That is the latest start among the binding parts stated. The wage duty in art. 50 of the Act of 3 July 1978 and the Royal Decree of 3 May 1999 apply from 1 January 1999, and the exemption has its wording from 1 October 2012. The RVA sheet E29 cited as guidance is from 2026; the start of that practice is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42

- inputSha256: `952833730e1ef442e58c5f84c0ac86f8250b6854c31d97600e2b68d93d46fe81`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8858110aa775d2c61cb167d5 (context), employment-contracts-act-1978/p-ec8dff3b18adb7a8e4c803ab (cited), employment-contracts-act-1978/p-2844a3f9a986b4692d4b41ee (context), employment-contracts-act-1978/p-5effa6e734fa5c29ae711643 (context), employment-contracts-act-1978/p-1821d77703706ca86a182768 (cited), employment-contracts-act-1978/p-1ea0384af18cd8360f326108 (cited), employment-contracts-act-1978/p-686e0d4654cc8d01c4c7e3dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42","kind":"threshold","title":"White-collar economic suspension capped at sixteen weeks of full suspension or twenty-six weeks of partial work per calendar year","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-ec8dff3b18adb7a8e4c803ab","quote":"voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-ec8dff3b18adb7a8e4c803ab","quote":"Elke kennisgeving moet betrekking hebben op ��n kalenderweek of meerdere kalenderweken"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-ec8dff3b18adb7a8e4c803ab","quote":"vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-ec8dff3b18adb7a8e4c803ab","quote":"in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de be�indiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij � 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-ec8dff3b18adb7a8e4c803ab","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-ec8dff3b18adb7a8e4c803ab","quote":"kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer applying the white-collar economic suspension scheme of art. 77/4 (full suspension or partial work).","evidenceIds":["e1"]},"action":{"text":"May introduce full suspension or partial work only for the periods provided in the collective agreement or company plan of section 1 (art. 77/1), and for at most sixteen (full suspension) or twenty-six (partial work) calendar weeks per calendar year.","evidenceIds":["e9","e1"]},"conditions":[{"text":"Each notice must cover one calendar week or several calendar weeks, both for full suspension and for partial work (which under art. 77/4, § 1 has at least two working days a week).","evidenceIds":["e2","e4"]},{"text":"The duration counted is the duration the employer stated in its notice (art. 77/4, § 5, first paragraph), not only the days actually not worked. The employer may end the notice early and reinstate full-time work by individual notice to the employees; the calendar weeks after that ending are not counted only if the ending was communicated beforehand to the RVA in the form required by art. 77/4, § 1, fifth paragraph (electronic communication) (art. 77/4, § 5, second and third paragraphs).","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Art. 77/7 inserted by art. 24 of the Act of 12 April 2011, in force 1 January 2012; no later amendment marker in the archived consolidated text (updated to 15 June 2026).","evidenceIds":["e8"]}],"quantities":[{"text":"Maximum 16 calendar weeks of full suspension or 26 calendar weeks of partial work per calendar year; when both schemes are combined in the same year, two weeks of partial work count as one week of full suspension. Art. 77/7 states only this equivalence: it does not by itself allow more than 26 weeks of partial work, and how the combined total is computed beyond the equivalence is not stated further and is left unknown.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 77/7 and 77/4, § 5 (Act of 3 July 1978). The collective agreement or company plan of art. 77/1 must state the duration within these maxima (separate record).","Applicable collective agreements and company plans were not read. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: an earlier GPT-6.2 review (gpt62-pr328-review-20261215) found that the counting basis of art. 77/4, § 5 was missing. Added from the archived text: weeks count by the duration stated in the notice, and weeks after an early return to full-time work are left out only if the ending was communicated to the RVA beforehand; the notice condition now includes partial work, and the action now quotes the 'periods provided in the agreement or plan' clause; the 2:1 equivalence is stated as a conversion only. The stale limitation on unverified applicability was replaced by the amendment marker of art. 77/7."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e8","e10"],"note":"Art. 77/7 of the Act of 3 July 1978 was inserted by art. 24 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text. The same holds for art. 77/4, § 5 (art. 21 of that Act)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d3ce7f2e-784b-4c65-9126-5a303469df53

- inputSha256: `50440c00c1f1f75381e0e37eacec9f60f119588c3a114f76cdcc688a165f6003`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-5effa6e734fa5c29ae711643 (context), employment-contracts-act-1978/p-1821d77703706ca86a182768 (cited), employment-contracts-act-1978/p-1ea0384af18cd8360f326108 (cited), employment-contracts-act-1978/p-686e0d4654cc8d01c4c7e3dc (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3ce7f2e-784b-4c65-9126-5a303469df53","kind":"deadline","title":"White-collar economic suspension: first actual day of suspension in each month reported electronically to the RVA","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, � 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt."},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"77/4, � 1, vijfde lid, en � 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomit� van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres"},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier."},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"}],"actor":{"text":"Employer applying art. 77/4 of the Employment Contracts Act (economic suspension or partial work of white-collar employees).","evidenceIds":["e1"]},"action":{"text":"Reports immediately and electronically to the RVA the first day of actual suspension in each calendar month, following the detailed rules set by the King under art. 51, § 3quater, or specific rules for this section.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Channel: the communication of art. 77/4, § 1/1, first paragraph, is made through the electronic address and identification procedure set by the RVA management committee, by completing the RVA electronic form (royal decree of 14 November 2011, art. 2, which names art. 77/4, § 1/1 since 1 August 2016).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"The electronic communications of art. 2, first paragraph, of the royal decree of 14 November 2011 (which include art. 77/4, § 1/1) may be replaced by a registered letter to the RVA unemployment office of the place of establishment in the cases of art. 3 of that decree (first communication, exemption granted by the office director, technical problems with proof); a fax counts as a registered letter.","evidenceIds":["e9"]}],"timing":[{"text":"Each calendar month, immediately on the first day of actual suspension (art. 77/4, § 1/1, in force 1 October 2012).","evidenceIds":["e1","e10"]},{"text":"Window: art. 1ter of the royal decree of 14 November 2011, made for art. 51, § 3quater, requires the communication on the first day of actual suspension in the month or the next working day, or, where the employer knows for certain that the suspension will happen, at the earliest on the fifth working day before. Art. 77/4, § 1/1 refers to the rules made under art. 51, § 3quater; applying this window to white-collar employees through that reference is our reading, as art. 1ter names only art. 51, § 3quater. No specific rules for this section are archived (unknown).","evidenceIds":["e4","e8"]},{"text":"Not in force: the sentence requiring the communication to state whether the employer has a training plan under art. 77/8 (Act of 27 December 2012, art. 49) has entry into force 'onbepaald' in the archived consolidated text, so it is not part of the current duty.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 77/4, § 1/1 (Act of 22 June 2012, art. 13, in force 1 October 2012). Unlike art. 50 and art. 51, § 3quater, § 1/1 contains no exemption where another communication was already made in the month. Art. 77/4 is available only to undertakings in difficulty bound by a collective agreement or approved company plan (arts. 77/1 and 77/2, record lk-90154822). The consequence of non-compliance (normal wage for the days actually suspended, limited to the period before a late communication) is in art. 77/4, § 6, third and fourth paragraphs (record lk-e723b887).","The wording of the RVA electronic form and its instructions are guidance and were not read; later amendments after the archived consolidated texts are not known. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: blind Opus reviews (run-lr5-opus-w14-2980-a and -b) and GPT-6.2 review gpt62-pr328-review-20261215 found the training-plan sentence (not in force) presented as a current condition and the implementing rules missing. The training-plan sentence moved from title and conditions to timing as not in force; the delegation to the King, the channel (royal decree of 14 November 2011, arts. 2 and 3) and the art. 1ter window were added (e4 to e10), and links to the scope and sanction records were noted."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-08-01","evidenceIds":["e7","e10"],"note":"Art. 2 of the Royal Decree of 14 November 2011 names art. 77/4, § 1/1, only since art. 5 of the Royal Decree of 12 July 2016, in force 1 August 2016. That is the latest start among the parts stated. The duty itself in art. 77/4, § 1/1, of the Act of 3 July 1978 applies from 1 October 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e3751165-e778-47a2-9358-f6c71dd9d46f

- inputSha256: `1c93c547c355502737e238d5179003e2d95c7978bbb9c55b1f9b9e3c403d97f9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-infoblad-e29-construction-bad-weather/p-41f0efbc4df12e0456c37f51 (context), rva-infoblad-e29-construction-bad-weather/p-74474ce5c59477fc2d4308b6 (cited), rva-infoblad-e29-construction-bad-weather/p-455845fada78637380d28b52 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3751165-e778-47a2-9358-f6c71dd9d46f","kind":"deadline","title":"Bad weather: the monthly RVA communication may already be made on the working day before the first day of actual suspension when the employer knows with certainty that the contract will be suspended (royal decree of 14 November 2011 art. 1bis); RVA guidance E29 applies this to a day interrupted by bad weather","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden."},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e4","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-74474ce5c59477fc2d4308b6","quote":"Wanneer de werknemers het werk in de loop van de dag moeten onderbreken door slecht weer, bent u hen voor die dag gewaarborgd dagloon verschuldigd."},{"id":"e5","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-74474ce5c59477fc2d4308b6","quote":"Als u er zeker van bent dat de werknemers de volgende dag ook niet zullen kunnen werken, kunt u de mededeling aan de RVA dus al doen op de dag waarvoor u gewaarborgd loon verschuldigd bent."},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>"}],"actor":{"text":"Employer whose manual worker's contract will be suspended for bad weather under art. 50 of the Employment Contracts Act of 3 July 1978.","evidenceIds":["e1"]},"action":{"text":"May make the monthly communication to the RVA of the first day of actual suspension already on the working day preceding that first day.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The employer knows with certainty that the execution of the contract will actually be suspended (art. 1bis, first paragraph).","evidenceIds":["e2"]},{"text":"RVA guidance (E29, not law): where the workers had to interrupt work during the day because of bad weather, the employer, if certain that they cannot work the next day either, may already send the communication on that day, a day for which it owes them the wage for the interrupted day.","evidenceIds":["e4","e5"]}],"timing":[{"text":"On the working day preceding the first day of actual suspension for bad weather in the calendar month.","evidenceIds":["e2"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","Royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation with text updates to 20 July 2016; art. 1bis was inserted by the royal decree of 20 September 2012 (in force 1 October 2012) and replaced by the royal decree of 3 February 2014 (in force 23 March 2014). Later amendments, if any, were not verified.","The wage for a day interrupted by bad weather is not stated here: it follows art. 27, section 1, 2°, of the Act and, for construction employers within art. 1 of the royal decree of 16 December 1981, arts. 1bis and 2 of that decree (half the normal wage for the unworked hours if the subsistence fund pays the complement); see records lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75 and lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d. It is mentioned only as the setting of the leaflet's example.","The normal monthly window (first day of actual suspension or the next working day) is record lk-f17070ca-a6af-4c75-80d4-8355a94c6d34.","RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, update of 16 June 2026) is administrative guidance (INSTRUCTION): it is cited only for the RVA's practice and examples, never as law; the binding texts cited lead and prevail.","LR5 improvement 2026-12-16: split from the compound record lk-239ef910-a276-42d1-b3d0-3e7ecca437af after two blind Opus initial reviews (run-lr5-opus-w14-883a-a and -b, package lp-883a22178c7de68e96c5cc05); this record states the advance option of art. 1bis as the binding rule and keeps the leaflet's interrupted-day example as guidance; quotations checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-239ef910-a276-42d1-b3d0-3e7ecca437af","evidenceIds":["e2","e5"],"note":"Atomic successor: the advance communication on the preceding working day (art. 1bis) with the leaflet's guaranteed-wage-day example as guidance."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e6"],"note":"Art. 1bis, first paragraph, of the Royal Decree of 14 November 2011 has its current wording from art. 2 of the Royal Decree of 3 February 2014, in force 23 March 2014. That is the latest start among the binding parts stated. Art. 50, third paragraph, of the Act of 3 July 1978 has its wording from 1 October 2011. An earlier version of art. 1bis applied from 1 October 2012. The RVA sheet E29 cited as guidance is from 2026; the start of that practice is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e723b887-29ed-403b-a23e-b5db1349fd5f

- inputSha256: `e84e7d83e89429bc87bb724afcac037692a131a8e658fdd036b6630ed7bd704c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-5effa6e734fa5c29ae711643 (context), employment-contracts-act-1978/p-1821d77703706ca86a182768 (cited), employment-contracts-act-1978/p-1ea0384af18cd8360f326108 (cited), employment-contracts-act-1978/p-686e0d4654cc8d01c4c7e3dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e723b887-29ed-403b-a23e-b5db1349fd5f","kind":"financial","title":"White-collar economic suspension: normal wage owed when notice formalities, duration limits or monthly reporting are not respected","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"De werkgever die zich niet gedraagt naar de bepalingen van � 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"De werkgever die zich niet gedraagt naar de bepalingen van � 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Leeft de werkgever de in � 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"}],"actor":{"text":"Employer applying article 77/4 to white-collar employees.","evidenceIds":["e1"]},"action":{"text":"Owes the employee the normal wage as a sanction for failures in the suspension formalities.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Notice formalities of § 1 not followed: normal wage for seven days from the first day of actual suspension.","evidenceIds":["e1"]},{"text":"Duration limits exceeded: normal wage for the period beyond the limits.","evidenceIds":["e2"]},{"text":"Monthly report (§ 1/1) missing: normal wage for the days actually suspended; if late, only for the period before the report.","evidenceIds":["e3","e4"]},{"text":"Combined failures: seven days' normal wage and then a normal wage as defined by the King under art. 51 § 7 for the following suspended days.","evidenceIds":["e5"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 77/4 § 6. The King's definition of normal wage for art. 51 § 7 is in a separate royal decree not read here.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e6"],"note":"Art. 77/4, § 6, of the Act of 3 July 1978: the sanctions for a missing monthly report and for combined failures come from art. 13 of the Act of 22 June 2012, in force 1 October 2012. That is the latest start among the parts stated. The sanctions on notice and duration apply from 1 January 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f17070ca-a6af-4c75-80d4-8355a94c6d34

- inputSha256: `e6964845749be4c13bd175e6709e8a6bdbc4d0a60cd991329c9ea12747b35576`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-infoblad-e29-construction-bad-weather/p-41f0efbc4df12e0456c37f51 (context), rva-infoblad-e29-construction-bad-weather/p-74474ce5c59477fc2d4308b6 (cited), rva-infoblad-e29-construction-bad-weather/p-455845fada78637380d28b52 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f17070ca-a6af-4c75-80d4-8355a94c6d34","kind":"deadline","title":"Bad weather: the employer communicates the first day of actual suspension to the RVA in each calendar month, on that day or the next working day (Employment Contracts Act art. 50, third paragraph; royal decree of 14 November 2011 art. 1bis)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing"},{"id":"e5","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-74474ce5c59477fc2d4308b6","quote":"De mededeling is maar één maand geldig (vanaf de dag van de tijdige mededeling tot de laatste kalenderdag van de maand)."},{"id":"e6","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-74474ce5c59477fc2d4308b6","quote":"Wanneer het slechte weer de volgende maand voortduurt, moet u dus een nieuwe mededeling versturen. Dat doet u ten laatste op de 2de werkdag van die maand."},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>"}],"actor":{"text":"Employer whose manual worker's contract is suspended for bad weather under art. 50 of the Employment Contracts Act of 3 July 1978.","evidenceIds":["e1"]},"action":{"text":"Must communicate electronically to the National Employment Office (RVA), in each calendar month, the first day of actual suspension of the contract for bad weather.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"No communication is due for the worker if, in the same calendar month, a communication was already made for that worker under art. 49, section 2, first paragraph, or art. 51, section 3quater, first paragraph, of the Act (art. 50, fifth paragraph).","evidenceIds":["e4"]}],"timing":[{"text":"On the first day of actual suspension for bad weather in each calendar month or on the working day that follows it (royal decree of 14 November 2011, art. 1bis, first paragraph); the advance option for a suspension the employer is certain of is a separate record.","evidenceIds":["e2","e3"]},{"text":"RVA guidance (E29, not law): the communication is valid only from the day of the timely communication to the last calendar day of the month, and where bad weather continues into the next month a new communication is to be sent at the latest on the 2nd working day of that month. This matches art. 1bis only where the suspension continues on the first working day of the new month; the decree ties the deadline to the first day of actual suspension in that month.","evidenceIds":["e5","e6"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","Royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation with text updates to 20 July 2016; art. 1bis was inserted by the royal decree of 20 September 2012 (in force 1 October 2012) and replaced by the royal decree of 3 February 2014 (in force 23 March 2014). Later amendments, if any, were not verified.","Art. 50, third paragraph, in its current wording was replaced by the Act of 4 July 2011 (in force 1 October 2011). The added sentence requiring the employer to state whether it has a training plan under art. 51ter is shown by the consolidation with an undetermined entry into force ('onbepaald') and is not stated here as in force.","The content of the communication (art. 1bis, second paragraph, 1° to 7°; record lk-56619d5f-c887-43d4-827d-4817ea504a58), the registered-letter or fax alternative (art. 3 of the decree) and the wage consequence of a missing or late communication (art. 50, last paragraph; record lk-676e6a33-8214-49d1-9862-c32ffbc7903c) are not part of this record.","RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, update of 16 June 2026) is administrative guidance (INSTRUCTION): it is cited only for the RVA's practice and examples, never as law; the binding texts cited lead and prevail.","LR5 improvement 2026-12-16: split from the compound record lk-239ef910-a276-42d1-b3d0-3e7ecca437af, which two blind Opus initial reviews (run-lr5-opus-w14-883a-a and -b, package lp-883a22178c7de68e96c5cc05) found to rest on leaflet E29 although art. 50 of the Act and art. 1bis of the royal decree of 14 November 2011 are archived, and to bundle the guaranteed wage, the advance option and the monthly timing. This record states the monthly window from the binding texts; quotations checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-239ef910-a276-42d1-b3d0-3e7ecca437af","evidenceIds":["e2","e3"],"note":"Atomic successor: the monthly communication window under art. 50, third paragraph, and art. 1bis of the royal decree of 14 November 2011."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e7"],"note":"Art. 1bis, first paragraph, of the Royal Decree of 14 November 2011 has its current wording from art. 2 of the Royal Decree of 3 February 2014, in force 23 March 2014. That is the latest start among the binding parts stated. Art. 50 of the Act of 3 July 1978 has its wording from 1 October 2011 (third paragraph) and 1 October 2012 (exemption). An earlier version of art. 1bis applied from 1 October 2012. The RVA sheet E29 cited as guidance is from 2026; the start of that practice is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a

- inputSha256: `8b34423b1a0043cdf8469d5bdd6ce7de07a586c2ec691594933e05c65c0bdec9`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "6948734e643aab33361b7cf78036b4dd99e0b04d414ccb8aefe88366ac453045"}`
- passages: fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a","kind":"obligation","title":"Industrial building fire-load class determination","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Client (bouwheer) of the industrial building","evidenceIds":["e1"]},"action":{"text":"Determine the fire-load class and, where applicable, the design fire load in which the industrial building or its parts are classified. Failing such a determination, the decree presumes that the building is not used solely for storage and belongs to class C; this presumption is a legal default, not an act of the client.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e4","e5","e6"]},{"text":"Where the industrial building has several compartments, the class or design fire load may be determined per compartment, and the related requirements then apply only to that compartment.","evidenceIds":["e3"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e7","e8","e9","e10","e11"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: actor translated as client (bouwheer), the commissioning principal of the works rather than the owner of the finished building; the class C presumption is stated as the default that applies when no determination is made, and the per-compartment option is added (point 2).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e4","e5","e6"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e12","e6"],"note":"Annex 6 of the Royal Decree of 7 July 1994: point 1.2 (scope and exclusions), on which this record relies, was replaced by art. 91 of the Royal Decree of 7 December 2016, in force 1 April 2017. That is the latest start among the parts stated. Point 2 itself, or an earlier wording of the scope, may have applied before (annex 6 dates from 15 August 2009). The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b

- inputSha256: `e83b5911bc0303359787bb147562994862ccfce0b779f60f7387b1a30c8af2bc`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "6948734e643aab33361b7cf78036b4dd99e0b04d414ccb8aefe88366ac453045"}`
- passages: fire-safety-royal-decree-1994/p-35038b3a021f7d4a09a86547 (context), fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (cited), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (context), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (cited), fire-safety-royal-decree-1994/p-e46cdf67c030602e930fb46a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b","kind":"deadline","title":"Automatic industrial fire extinguishing system inspections","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-ba7d4ae9cd7edc03748bf8ee","quote":"De installatie wordt gecontroleerd bij de indienststelling en vervolgens jaarlijks. Voor sprinklerinstallaties gebeurt de controle zesmaandelijks. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [9 erkenningsprocedure]9 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-ba7d4ae9cd7edc03748bf8ee","quote":"Wanneer een industriegebouw of een compartiment uitgerust is met een algemene automatische blusinstallatie, beantwoordt deze aan de volgende voorwaarden."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e99e147582f9239107ca3408","quote":"(9)<KB 2022-05-20/16, art. 40, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Duty-holder not stated in point 5.4 (passive wording)","evidenceIds":["e1","e2"]},"action":{"text":"Have the general automatic extinguishing installation inspected at commissioning and then periodically by an inspection body accredited under the Act of 20 July 1990 on the accreditation of conformity assessment bodies, or under an equivalent recognition procedure of another EU Member State, Turkey or an EFTA country party to the EEA Agreement.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e3","e4","e5"]},{"text":"An industrial building or compartment is equipped with a general automatic extinguishing installation; point 5.4 sets conditions for such an installation and does not itself require one.","evidenceIds":["e2"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"At commissioning, then every year; for sprinkler installations every six months.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: the duty-holder is marked as not stated, the installation trigger moved to conditions and the inspection intervals to timing. The decree still names the Act of 20 July 1990; accreditation of conformity assessment bodies is now organised in Book VIII, title 2 of the Code of Economic Law (art. VIII.30, p-534366025901de4129eb0ccd: the national accreditation body manages the accreditation procedure). The provisions that repealed the 1990 Act and redirect references to it are not archived, so the current legal basis of the decree's reference stays unverified; the decree's wording is kept as written. The regular checks and maintenance of point 5.1 are a separate requirement and do not replace these inspections.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e3","e4","e5"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e11","e5"],"note":"Annex 6 of the Royal Decree of 7 July 1994: the current wording of point 5.4 (recognition procedure) comes from art. 40 of the Royal Decree of 20 May 2022, in force 1 July 2022. That is the latest start among the parts stated. An earlier wording may have applied before. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c

- inputSha256: `41fa72b22c46d2729f132cd638003974abb92d1530dcc70aaeee8818e5651a83`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "6948734e643aab33361b7cf78036b4dd99e0b04d414ccb8aefe88366ac453045"}`
- passages: fire-safety-royal-decree-1994/p-35038b3a021f7d4a09a86547 (cited), fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (cited), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-acb932ad25165e09fe3d178f (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c","kind":"obligation","title":"Industrial fire reporting and continuous alarm supervision","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-ba7d4ae9cd7edc03748bf8ee","quote":"Elk begin van brand wordt aan de territoriaal bevoegde brandweer gemeld. Daartoe staan de signalen van de branddetectiecentrale en van automatische blusinstallaties doorlopend onder toezicht van een of meerdere bekwame personen en dit lokaal, op afstand of een combinatie van beide."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-35038b3a021f7d4a09a86547","quote":"Voor de industriegebouwen van de klasse A met een oppervlakte kleiner dan of gelijk aan 2 000 m2 volstaat een branddetectie-installatie met handbediende brandmelders."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Duty-holder not stated in point 5.5 (passive wording)","evidenceIds":["e1"]},"action":{"text":"Report every outbreak of fire to the territorially competent fire brigade; to that end, keep the signals of the fire detection control panel and of automatic extinguishing installations under continuous supervision by one or more competent persons, locally, remotely or by a combination of both.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e3","e4","e5"]},{"text":"Supervision covers the signals of the installations actually present: the fire detection installation of point 5.2 (for class A industrial buildings of at most 2 000 m2 one with manual call points suffices) and any automatic extinguishing installation; point 5.5 does not itself require an extinguishing installation.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: the duty-holder is marked as not stated, the combined local and remote supervision option is kept explicit and the point 5.2 manual call point alternative is added as context. The separate sentence of point 5.5 that the fire brigade must on arrival be able to contact a responsible person of the industrial building is not covered by this record.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e3","e4","e5"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e11","e5"],"note":"Annex 6 of the Royal Decree of 7 July 1994: point 1.2 (scope and exclusions), on which this record relies, was replaced by art. 91 of the Royal Decree of 7 December 2016, in force 1 April 2017. That is the latest start among the parts stated. Point 5.5 itself, or an earlier wording of the scope, may have applied before (annex 6 dates from 15 August 2009). The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d

- inputSha256: `64cd6211605f16232cae81bae55ba4b168d07cf0044582de78e3a883b91b8461`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "6948734e643aab33361b7cf78036b4dd99e0b04d414ccb8aefe88366ac453045"}`
- passages: fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d","kind":"threshold","title":"Industrial building distance to property boundary","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Duty-holder not stated in point 6.2 (the designer of the industrial building is inferred)","evidenceIds":["e1"]},"action":{"text":"When determining spacing from buildings on neighbouring plots, ensure distance to the property boundary is at least half the minimum required separation distance.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e4","e5","e6"]},{"text":"Separation from buildings on neighbouring plots. The minimum separation distance is the table 4 distance by which point 6.1 deems the 15 kW/m2 radiation limit met, depending on the fire resistance of the facade and its openings.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Distance to the plot boundary at least half of the minimum separation distance. No absolute distance follows from the archived text, because table 4 is not archived.","evidenceIds":["e1","e3"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: point 6.2 is now tied to the radiation criterion and table 4 method of point 6.1. Table 4 is archived only as an image (B.St. 15-07-2009, p. 49395), so its distances stay unknown. Point 6.4 halves the table 4 minimum for facades of sprinkler-equipped buildings (lk-3a9b329e-89d8-4778-afec-8e8347b726ce); the text does not say expressly how that halving combines with point 6.2. Common walls of adjoining buildings follow point 6.5 (compartment walls of point 3.4), a separate rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e4","e5","e6"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e12","e6"],"note":"Annex 6 of the Royal Decree of 7 July 1994: point 1.2 (scope and exclusions), on which this record relies, was replaced by art. 91 of the Royal Decree of 7 December 2016, in force 1 April 2017. That is the latest start among the parts stated. Point 6.2 itself, or an earlier wording of the scope, may have applied before (annex 6 dates from 15 August 2009). The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-267c0d4f-320c-4c56-b01f-44843e281977

- inputSha256: `f9e14f91df075310c307ec55cefdc60fb2599953e9869b10ea2d9b1b887c8508`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (context), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (cited), fire-safety-royal-decree-1994/p-e46cdf67c030602e930fb46a (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-267c0d4f-320c-4c56-b01f-44843e281977","kind":"obligation","title":"Annex 7 point 3.3: active fire protection installations of a parking are inspected and maintained at regular intervals by a competent body or person; no interval is stated (new buildings and extensions)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De actieve brandbeveiligingsinstallaties worden op regelmatige tijdstippen nagekeken en onderhouden door een ter zake bevoegd organisme of persoon."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"Het ontwerp, de uitvoering, het gebruik en het nazicht van de brandbeveiligingsinstallaties voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De specifieke voorschriften betreffende de elektrische leidingen voor bediening en voeding van de actieve brandbeveiligingsinstallaties blijven van toepassing."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e99e147582f9239107ca3408","quote":"Ingevoegd bij KB 2012-07-12/38, art. 24, 008; Inwerkingtreding : 01-12-2012"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e99e147582f9239107ca3408","quote":"Deze bijlage bevat voorschriften die van toepassing zijn op de lage, middelhoge en hoge gebouwen en op industriegebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"de op te richten gebouwen;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend v"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"de lage gebouwen waarvoor de bouwaanvraag werd ingediend v"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"[4 3 DE PARKINGS"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Owner or operator of a parking within the chapter 3 scope, through a competent body or person (the text is worded passively and names no responsible party).","evidenceIds":["e1"]},"action":{"text":"Have the active fire protection installations inspected and maintained at regular intervals by a body or person competent in the matter.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 3 scope (point 3.2): only parkings referred to in point 5.2.4 of Annexes 2/1, 3/1 and 4/1. Those annexes are archived only as images, so which parkings point 5.2.4 covers stays unknown.","evidenceIds":["e2"]},{"text":"Read with the rest of point 3.3: the design, execution, use and inspection of the fire protection installations follow good workmanship and the applicable standards (the standards are not archived and stay unknown), and the specific rules on the electrical lines for control and supply of active fire protection installations remain applicable.","evidenceIds":["e3","e4"]},{"text":"Arts. 1-2: the annexes apply only to buildings to be erected and to extensions of existing buildings (limited to the extension); they do not apply to existing buildings, i.e. high and medium-rise buildings whose building application was filed before 26 May 1995 and low buildings whose application was filed before 1 January 1998. Annex 7 applies to low, medium-rise, high and industrial buildings (point 0.1).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Art. 2, second paragraph: a building is deemed to meet a technical specification if it meets the corresponding specification applicable to any building of the same category whose building application was filed later.","evidenceIds":["e13"]}],"timing":[{"text":"Annex 7 was inserted by the royal decree of 12 July 2012 (in force 1 December 2012); chapter 3 on parkings is marked in the archived consolidation as inserted by the royal decree of 20 May 2022 (art. 51), in force 1 July 2022 (footnote 4 of Annex 7). Which annex version applies depends on the date of the building permit application; the transitional provisions of the royal decree of 20 May 2022 are not archived and stay unknown.","evidenceIds":["e5","e14","e15","e7"]}],"limitations":["Archived Dutch Justel consolidation of the royal decree of 7 July 1994 (basic fire-safety standards). Annexes 2/1, 3/1 and 4/1 (including point 5.2.4) and Annex 1 are archived only as images, so what they say stays unknown; the standards referred to as 'geldende normen' are not archived. Regional rules may add requirements. Not a design certificate.","The passage states no inspection interval and no competence criteria ('op regelmatige tijdstippen', 'ter zake bevoegd'); any interval in the applicable standards or other rules is not archived and stays unknown. Whether this continuing duty applies to a building whose permit application predates chapter 3 depends on the art. 1 scope and the unarchived transitional provisions.","LR5 improvement 2026-12-16: split from the compound record lk-98bdb417-219e-4e16-a98c-53cfbd270006, which two blind Opus initial reviews (run-lr5-opus-w11-e10c-a and -b, package lp-e10cce52fe586dc24a1a05c4) found bundled two rules of Annex 7 point 3.3; atomic successor for the periodic inspection and maintenance duty of point 3.3 (during use). Chapter 3 scope, art. 1-2 scope and timing added. Quotations checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98bdb417-219e-4e16-a98c-53cfbd270006","evidenceIds":["e1"],"note":"atomic successor for the periodic inspection and maintenance duty of point 3.3 (during use)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e15"],"note":"Annex 7, chapter 3, of the Royal Decree of 7 July 1994: this text comes from art. 51 of the Royal Decree of 20 May 2022, in force 1 July 2022. An earlier wording may have applied before. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72

- inputSha256: `492b8477f0ad1b80c29fec20e2d403997d2f8ba6c710ad41554139ce744d823b`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72","kind":"obligation","title":"Pellet silo: airtight silo, or fuel storage room airtight from the rest of the building and ventilated to the outside","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- ofwel moet de silo luchtdicht zijn;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns pellet silos and fuel storage rooms within chapter 4 of annex 7.","evidenceIds":["e1"]},"action":{"text":"Ensure either the silo is airtight or the fuel storage room is airtight relative to the rest of the building and ventilated outdoors directly or by ducts to prevent toxic gas accumulation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e4"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Point 4.6.3 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e12"]}],"limitations":["Point 4.6.3.3.2 and 4.9; the alternative is not a general permission to omit other safety measures. Verify current requirements and professional design.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the scope of chapter 4 (point 4.2 and art. 1) and its start on 1 July 2022 are now conditions, and each claim cites only its own quotations."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e12"],"note":"Annex 7, chapter 4, of the Royal Decree of 7 July 1994 was inserted by art. 52 of the Royal Decree of 20 May 2022, in force 1 July 2022. For buildings with a permit application before that date point 4.9 of the chapter has derogations. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33da59a3-4f82-48a5-b687-7b995771d11a

- inputSha256: `76c7d65686001a6111c9fab24445ab055fdd7b3a6916310b8ccaac87361761bb`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33da59a3-4f82-48a5-b687-7b995771d11a","kind":"prohibition","title":"Permitted lines and ducts in large boiler rooms and fuel storage rooms","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Elke andere leiding is verboden in deze stookafdelingen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the rule concerns boiler rooms and fuel storage rooms within chapter 4 of annex 7.","evidenceIds":["e1"]},"action":{"text":"Lines for gas, fluids, solids, electricity or electromagnetic waves, and ventilation, flue and combustion-air ducts, are allowed only if they serve solely the operation of the equipment installed in these heating departments. Every other line is prohibited.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e5"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Boiler rooms with combustion appliances having aggregate combustion input at least 75 kW, and fuel storage rooms.","evidenceIds":["e1"]}],"exceptions":[{"text":"Water and water drainage pipes are permitted.","evidenceIds":["e3"]},{"text":"Point 4.7 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e13"]}],"limitations":["Point 4.7 and 4.9; verify the exact scope of the annex and service categories.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the scope of chapter 4 (point 4.2 and art. 1) and its start on 1 July 2022 are now conditions, and each claim cites only its own quotations."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e13"],"note":"Annex 7, chapter 4, of the Royal Decree of 7 July 1994 was inserted by art. 52 of the Royal Decree of 20 May 2022, in force 1 July 2022. For buildings with a permit application before that date point 4.9 of the chapter has derogations. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3a9b329e-89d8-4778-afec-8e8347b726ce

- inputSha256: `56852af750b1884ae80c7f5db23181c0205f83339d1c4da8a0bfad6d534aabd6`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "6948734e643aab33361b7cf78036b4dd99e0b04d414ccb8aefe88366ac453045"}`
- passages: fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a9b329e-89d8-4778-afec-8e8347b726ce","kind":"exception","title":"Industrial building table 4 separation halved for sprinklered facades","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Duty-holder not stated in point 6.4 (the designer of the industrial building is inferred)","evidenceIds":["e1"]},"action":{"text":"The minimum separation distance of table 4 is halved for the facades of buildings equipped with a sprinkler installation.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e2","e3","e4"]},{"text":"The facade belongs to a building equipped with a sprinkler installation (other automatic extinguishing installations do not trigger this relief).","evidenceIds":["e1"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Archived Dutch consolidated Royal Decree (annex 6 point 6.4). Table 4 is archived only as an image (B.St. 15-07-2009, p. 49395), so its distances stay unknown. Confirm the classification, permit date and the fire authority's interpretation. Not a design certificate.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: split from lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e. The relief only reduces the table 4 distance of point 6.1; no record of point 6.1 exists yet, so no EXCEPTION_TO link is set. It does not remove the compartment-wall rule for common walls (point 6.5).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e","evidenceIds":["e1"],"note":"Atomic successor: the first sentence of annex 6 point 6.4 (halving for sprinklered facades)."},{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e2","e3","e4"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e10","e4"],"note":"Annex 6 of the Royal Decree of 7 July 1994: point 1.2 (scope and exclusions), on which this record relies, was replaced by art. 91 of the Royal Decree of 7 December 2016, in force 1 April 2017. That is the latest start among the parts stated. Point 6.4 itself, or an earlier wording of the scope, may have applied before (annex 6 dates from 15 August 2009). The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64b49540-c033-409d-b884-0088894ec8db

- inputSha256: `703e579aff5a756da66861f80a3c672893a15a23c8a737dd947f5c758c1f16ae`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64b49540-c033-409d-b884-0088894ec8db","kind":"obligation","title":"Pellet silos: safety sign at the entrance of the fuel storage room on restricted access and ventilation before entry","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the entrance of a fuel storage room under the special provisions for pellet silos (annex 7, point 4.6.3.3).","evidenceIds":["e1"]},"action":{"text":"A specific sign at the entrance of the fuel storage room states these safety rules: access is reserved for authorised persons; before entry the room must be ventilated so that a dangerous concentration of toxic gases is avoided.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e4"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Point 4.6.3 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e12"]}],"limitations":["Point 4.6.3.3.2 and 4.9. This does not establish a safe-entry procedure, exposure limit or ventilation duration.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e12"],"note":"Annex 7, chapter 4, of the Royal Decree of 7 July 1994 was inserted by art. 52 of the Royal Decree of 20 May 2022, in force 1 July 2022. For buildings with a permit application before that date point 4.9 of the chapter has derogations. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf, lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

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

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (cited by lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf, lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (context by lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### unemployment-royal-decree-1991 p-b9e0d9e7c15c333cbc355a35 (context by lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf)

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

### unemployment-royal-decree-1991 p-754a243ed6ab447205274a03 (cited by lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf)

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

### unemployment-royal-decree-1991 p-d7957e4052cbcde3a8e9c21c (context by lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf)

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

### rva-infoblad-e21-construction-economic p-0c32fb329a34283647e0ab8c (context by lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf)

```text
Hoe en waarom een ASR scenario 5 verrichten?
U verricht de elektronische aangifte via de portaalsite van de sociale zekerheid (http://www.socialsecurity.be > Onderneming> Sociale risico's > ASR > werkloosheid > scenario 5 'Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden') of via batch en u overhandigt een print van de elektronische aangifte aan de arbeider.
Meer informatie over het invullen van de factor Q en S en het theoretisch gemiddeld brutoloon, vindt u in het infoblad voor werkgevers nr. E14 ‘Het formulier C4 - werkloosheidsbewijs’.
U vermeldt het aantal uren dat de arbeider tijdelijk werkloos is gesteld samen met de gepaste code naargelang van de aard van tijdelijke werkloosheid.
Aan de hand van de controlekaart C 3.2A en de ASR scenario 5, kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop de arbeider recht heeft.
```

### rva-infoblad-e21-construction-economic p-629c0ca711e62f962f1efa17 (cited by lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf)

```text
Welke dagen mag u niet opgeven als dagen tijdelijke werkloosheid?
U mag de arbeiders niet tijdelijk werkloos stellen op de volgende dagen:
wettelijke feestdagen (of de vervangingsdagen ervan) die gelegen zijn in een periode van tijdelijke werkloosheid. U moet loon betalen voor die dagen. Voor een aantal feestdagen (afhankelijk van het aantal dagen tijdelijke werkloosheid tijdens het betrokken kalenderjaar), geniet u een vermindering van sociale bijdragen;
dagen waarvoor u loon (bv. 7 dagen loon in geval van laattijdige mededeling zonder regularisatie) of gewaarborgd dagloon (in toepassing van artikel 27 van de wet op de arbeidsovereenkomsten) moet betalen;
dagen waarop de arbeider normaal niet werkt (bv. zaterdag als dat de normale inactiviteitsdag is);
volledig verworven inhaalrustdagen waarop de arbeider recht heeft ingevolge arbeid op een zondag, een feestdag of het presteren van overuren. De arbeider moet eerst die dagen inhaalrust uitputten alvorens hij tijdelijk werkloos kan worden gesteld wegens economische oorzaken (artikel 51 bis van de wet op de arbeidsovereenkomsten). Dat geldt ook voor volledige inhaalrustdagen verworven ingevolge overschrijdingen van de arbeidsduur in het kader van de invoering van flexibele arbeidsregelingen.
De volgende inhaalrustdagen moeten niet eerst worden uitgeput:
inhaalrust die niet ten minste een volledige dag bedraagt;
inhaalrust – individueel of collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering.
Opgelet: u kan de arbeider slechts tijdelijk werkloos stellen voor een volledige arbeidsdag, d.w.z. voor het totaal aantal uren waarop hij normaal die dag zou hebben gewerkt. Zo is het bijvoorbeeld niet mogelijk een arbeider, die normaal 8 uur per dag werkt, voor 4 uur tijdelijk werkloos te stellen.
```

### rva-infoblad-e21-construction-economic p-ed711ae820276c04beac6130 (context by lk-61a6f066-cbbd-4876-9667-c2b5cd6088bf)

```text
Hoeveel ASR scenario's 5 moet u verrichten?
U levert in principe slechts één formulier af of doet slechts één ASR per maand en per arbeider, ook indien er in de loop van de maand meerdere vormen van tijdelijke werkloosheid zijn.
```

### employment-contracts-act-1978 p-5effa6e734fa5c29ae711643 (context by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58, lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42, lk-d3ce7f2e-784b-4c65-9126-5a303469df53, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, � 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-1821d77703706ca86a182768 (cited by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58, lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42, lk-d3ce7f2e-784b-4c65-9126-5a303469df53, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/4.[1 � 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1� naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2� het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [5 , 3� en 4�]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 � 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, � 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
� 2. Dezelfde dag van de bij � 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
� 3. [4 ...]4
� 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van � 1 van dit artikel na te leven.
� 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de be�indiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij � 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
� 6. De werkgever die zich niet gedraagt naar de bepalingen van � 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij � 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van � 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, � 7, derde lid.
```

### employment-contracts-act-1978 p-1ea0384af18cd8360f326108 (cited by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58, lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7, lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42, lk-d3ce7f2e-784b-4c65-9126-5a303469df53, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, � 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
� 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, � 6, door de Commissie bedoeld in artikel 77/1, � 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-ebcc86185fdf1645bbd7ddd7 (context by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77. Het commissieloon waarop de bediende recht heeft, wordt berekend op grond van het maandgemiddelde der commissielonen die hem zijn toegekend gedurende de twaalf maanden v��r de in artikel 28, 2�, bedoelde arbeidsonderbreking en de in de artikelen 70, 71 en 72 bedoelde arbeidsongeschiktheid of in voorkomend geval gedurende het gedeelte van die twaalf maanden tijdens hetwelk hij in dienst was.
HOOFDSTUK II/1. - [1 Regeling van schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 15, 071; Inwerkingtreding : 01-01-2012>
Afdeling 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 16, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-54af684b8b726a4b28a82c59 (cited by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/1.[1 � 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
� 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in � 4 die gebonden zijn door :
1� een collectieve arbeidsovereenkomst, gesloten in het paritair comit� en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
3� bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
4� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2� en 3� bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1� tot 4� moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, � 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
� 3. Het ondernemingsplan bedoeld in � 2, eerste lid, 2� en 3�, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van � 4;
- het ondernemingsplan voldoet aan de bepalingen van � 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978 p-d2283e975524e2307e200a4a (context by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
� 4. Onder onderneming in moeilijkheden wordt begrepen :
1� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van minimum 10 % van de omzet of de productie in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substanti�le daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2� de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van de bestellingen van minimum 10 % in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4� de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substanti�le daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substanti�le daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
� 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan ��n van de criteria van onderneming in moeilijkheden zoals bepaald in � 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in � 4, eerste lid, 2�, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in � 3.
� 6. De Commissie bedoeld in � 3, staat voor de ondernemingsplannen bedoeld in � 2, eerste lid, 3�, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, � 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978 p-f63bd577f538984da202973d (context by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
1� de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2� de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in � 3, kan voor de ondernemingsplannen bedoeld in � 2, eerste lid, 2� en 3�, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, � 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-b626b711710a1c2f2d0d2670 (cited by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan ��n van de voorwaarden bedoeld in artikel 77/1, � 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-686e0d4654cc8d01c4c7e3dc (cited by lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58, lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7, lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42, lk-d3ce7f2e-784b-4c65-9126-5a303469df53, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/5. [1 � 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, � 3, en 8, � 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
� 2. De in � 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (context by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db, lk-b00f1931-0547-4f75-9e3d-87eb37df6710, lk-e3751165-e778-47a2-9358-f6c71dd9d46f, lk-f17070ca-a6af-4c75-80d4-8355a94c6d34)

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

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db; excerpt; retrieve the complete passage with source.passages)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbei
[... 2385 characters]
enkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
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

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (context by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### pc124-economic-unemployment-royal-decree-2010 p-f433197792a43328bd0072b8 (cited by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden.
Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan.
```

### pc124-economic-unemployment-royal-decree-2010 p-3d3e89c08df0e2067bb0d40b (cited by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Art. 4. Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat.
Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan.
Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken.
Wanneer de regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving.
```

### pc124-economic-unemployment-royal-decree-2010 p-7a3402840c7199f4b1e01110 (context by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Art. 5. Met toepassing van artikel 51, § 1, vijfde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn.
```

### rva-infoblad-e21-construction-economic p-2a01b3700fdaa97870e42bb3 (context by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Wat moet u doen als u het aantal dagen werkloosheid wil verhogen?
Indien u binnen een aangekondigde regeling het aantal werkloosheidsdagen wenst te verhogen of wenst over te gaan van een regeling van gedeeltelijke arbeid naar volledige schorsing, dan moet u daarvan aan alle partijen (behalve aan de ondernemingsraad) een nieuwe kennisgeving/mededeling doen.
Opgelet: Bij een verhoging van het aantal werkloosheidsdagen, moet u steeds de einddatum respecteren zoals opgegeven in de oorspronkelijke mededeling.
Voorbeeld: u heeft een regeling van grote schorsing aangekondigd voor 13 weken. Vanaf de 12de week wenst u over te gaan tot een regeling van volledige schorsing. U moet daarvoor tijdig een nieuwe mededeling versturen aan het werkloosheidsbureau van de RVA. U kan die regeling maar aanvragen voor 2 weken aangezien de 14de week een verplichte werkweek is.
Enkel indien u een einde maakt aan de mededeling, vervalt de einddatum en kan u een volledig nieuwe regeling laten ingaan (zie volgend punt).
```

### rva-infoblad-e21-construction-economic p-37d9747fe69ddd0976ce9f89 (cited by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Hoe kunt u een einde maken aan een regeling?
U kunt uw arbeiders altijd terugroepen. De wetgeving bepaalt niet hoe de terugroeping gebeurt. De modaliteiten inzake terugroeping worden dus op ondernemingsvlak geregeld. De terugroeping moet niet aan de RVA worden meegedeeld, maar zal wel blijken uit de controlekaart (waarop de werknemer de gewerkte dagen schrapt) en uit de ASR scenario 5.
Voor de berekening van de duur van de schorsing, blijft u evenwel gebonden aan de einddatum zoals opgegeven in de voorafgaandelijke mededeling. Daaruit volgt dat, wanneer de maximumduur bereikt is, u verplicht bent eerst een volledige arbeidsweek in te voeren vooraleer u een nieuwe regeling kunt laten ingaan.
Voorbeeld: u voorziet een volledige schorsing van 4 weken. In de loop van de tweede week heeft u onverwacht een nieuwe werf en roept u uw arbeiders terug. De vijfde week blijft een verplichte werkweek, ook al hebben de arbeiders het werk vanaf de tweede week hervat. Een eventuele nieuwe regeling kan pas ingaan na die verplichte werkweek.
U kan dit vermijden door een einde te maken aan een lopende regeling. Dat is slechts mogelijk als u:
daarvan kennisgeving doet aan de werknemers en aan het werkloosheidsbureau van de RVA (door uw initiële mededeling te wijzigen door de einddatum te vervroegen). Daarvoor is geen termijn voorzien, maar zij moet wel de werkhervatting voorafgaan
én
ten minste 7 dagen vóór het verstrijken van de maximumduur van 4 weken of 3 maanden de regeling van volledige arbeid opnieuw invoert.
Voorbeeld: u voorziet een volledige schorsing van 4 weken. In de loop van de tweede week heeft u onverwacht een nieuwe werf. U doet mededeling aan de arbeiders en aan het werkloosheidsbureau van de RVA dat u een einde maakt aan de lopende regeling en dat de arbeiders het werk vanaf week 2 hervatten. Er wordt geen rekening meer gehouden met die mededeling en u kunt later, indien er werkgebrek is, een nieuwe regeling aanvragen.
```

### rva-infoblad-e21-construction-economic p-32cbec45529fd8e9af412372 (context by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Kan de arbeidsovereenkomst beëindigd worden tijdens de schorsing?
De arbeider heeft het recht zijn arbeidsovereenkomst zonder opzegging te beëindigen tijdens een lopende periode van schorsing van zijn arbeidsovereenkomst wegens werkgebrek (volledige schorsing of regeling van gedeeltelijke arbeid). Voorwaarde is dat de schorsing reeds effectief is ingegaan. Indien de arbeider zijn opzeg gegeven heeft vóór de aanvang van de schorsing, loopt de opzeggingstermijn verder tijdens de schorsing.
Indien u de opzeg geeft aan de arbeider voor of tijdens de schorsing, stopt de opzeggingstermijn te lopen tijdens de schorsing.
Normale inactiviteitsperiodes (bv. het weekend of gewone inactiviteitsdagen bij deeltijdse tewerkstelling) werken slechts verlengend indien ze voorafgegaan en gevolgd worden door tijdelijke werkloosheid ingevolge werkgebrek.
Bv. u voert een regeling van volledige schorsing in voor één week. De opzeggingstermijn van de arbeider wordt verlengd met 5 dagen (en niet met 7 dagen);
```

### rva-infoblad-e21-construction-economic p-a42a60bcfe9dbc152f0f14db (context by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Wat moet de arbeider doen ?
De werknemer houdt ter informatie de afdruk bij van de elektronische aangifte die u hebt overhandigd en contacteert zo snel mogelijk zijn uitbetalingsinstelling (ABVV, SYNOVA, ACV, HVW) om een kaart C3.2-werknemer (aanvraag om uitkeringen tijdelijke werkloosheid) in te vullen.
De uitbetalingsinstelling zal de ASR scenario 2 ophalen.
Voorbeelden:
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 16 juni. De uitkeringsaanvraag moet op het werkloosheidsbureau toekomen ten laatste op 31 augustus.
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 1 september. De uitkeringsaanvraag moet ten laatste op 30 november toekomen op het werkloosheidsbureau.
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 31 september. De uitkeringsaanvraag moet ook ten laatste op 30 november toekomen op het werkloosheidsbureau.
```

### rva-infoblad-e21-construction-economic p-c9607fbe840456fc2f8e159e (cited by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Welke formaliteiten moet u vervullen TIJDENS de periode van tijdelijke werkloosheid?
Voor zover nog van toepassing is, overhandig een nieuwe controlekaart aan de arbeiders voor het begin van elke maand (zie hierboven 'Maandelijkse afgifte van een controlekaart C3.2A-bouw aan de arbeiders');
Deel aan de RVA de eerste effectieve werkloosheidsdag mee van elke maand voor elke arbeider (zie hierboven 'Mededeling van de eerste effectieve werkloosheidsdag aan de RVA') ;
Dien maandelijks na het einde van de maand een elektronische aangifte in (ASR scenario 5) voor de werkloos gestelde arbeiders;
Als de contractuele arbeidsduur wijzigt (de factor Q of S), verricht u een ASR scenario 2 (zie hierboven Elektronische aangifte - ASR scenario 2 ‘Aangifte vaststellen recht op tijdelijke werkloosheid en schorsing bedienden’).
Indien u een arbeider aanwerft wanneer er al een regeling van tijdelijke werkloosheid lopende is, moet u de arbeider op tijd informeren en, desgevallend, op tijd een nieuwe mededeling sturen naar de RVA;
In geval van stijging van het aantal werkloosheidsdagen of overgang van een regeling van gedeeltelijke arbeid naar volledige schorsing, moet u een nieuwe kennisgeving / mededeling doen aan alle partijen (behalve aan de ondernemingsraad);
Indien u een lopende regeling wil stopzetten, informeert u de arbeiders en het werkloosheidsbureau van de RVA daarvan en voert u gedurende minstens 7 dagen vóór het verstrijken van de maximumduur van 4 weken of 3 maanden opnieuw de volledige arbeidsregeling in.
De formaliteiten die nog niet werden uitgelegd worden hieronder nader besproken.
```

### rva-infoblad-e21-construction-economic p-196dc0018b5d52c865b674d1 (context by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Maandelijkse elektronische aangifte - ASR scenario 5 'Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden'
```

### pc124-economic-unemployment-royal-decree-2010 p-68f45fba816c17bac0bfe17e (cited by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Art. 6. Dit besluit treedt in werking op 3 september 2010.
```

### pc124-economic-unemployment-royal-decree-2010 p-4acfbb25dc46a4c863219571 (context by lk-7fd207e3-a390-4eb1-ae76-70f527cf98db)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 30 juli 2010.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### employment-contracts-act-1978 p-8858110aa775d2c61cb167d5 (context by lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7, lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42)

```text
Art. 77/6.
<Opgeheven bij W 2013-12-26/08, art. 44, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (context by lk-b00f1931-0547-4f75-9e3d-87eb37df6710, lk-e3751165-e778-47a2-9358-f6c71dd9d46f, lk-f17070ca-a6af-4c75-80d4-8355a94c6d34)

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

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-b00f1931-0547-4f75-9e3d-87eb37df6710, lk-e3751165-e778-47a2-9358-f6c71dd9d46f, lk-f17070ca-a6af-4c75-80d4-8355a94c6d34)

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

### normal-wage-bad-weather-royal-decree-1999-05-03 p-35347c55252aeb07af5a9e2c (context by lk-b00f1931-0547-4f75-9e3d-87eb37df6710)

```text
Tekst
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-8299b4540343c7ce4c2921ec (cited by lk-b00f1931-0547-4f75-9e3d-87eb37df6710)

```text
Artikel 1. Voor de toepassing van artikel 50, laatste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-f9a720149dbb3562e262ba60 (cited by lk-b00f1931-0547-4f75-9e3d-87eb37df6710)

```text
Art. 2. Dit besluit treedt in werking met ingang van 1 januari 1999.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-7d58d48e9283405b15862a02 (context by lk-b00f1931-0547-4f75-9e3d-87eb37df6710)

```text
Art. 3. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### rva-communications-royal-decree-2011 p-f76744394b2b52d6650bacea (context by lk-b00f1931-0547-4f75-9e3d-87eb37df6710, lk-e3751165-e778-47a2-9358-f6c71dd9d46f, lk-f17070ca-a6af-4c75-80d4-8355a94c6d34)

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

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (cited by lk-b00f1931-0547-4f75-9e3d-87eb37df6710, lk-d3ce7f2e-784b-4c65-9126-5a303469df53, lk-e3751165-e778-47a2-9358-f6c71dd9d46f, lk-f17070ca-a6af-4c75-80d4-8355a94c6d34)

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

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (cited by lk-b00f1931-0547-4f75-9e3d-87eb37df6710, lk-d3ce7f2e-784b-4c65-9126-5a303469df53, lk-e3751165-e778-47a2-9358-f6c71dd9d46f, lk-f17070ca-a6af-4c75-80d4-8355a94c6d34)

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

### rva-infoblad-e29-construction-bad-weather p-e13e692c4d79eb116b20ac5b (context by lk-b00f1931-0547-4f75-9e3d-87eb37df6710)

```text
Mededelingen die te vroeg of te laat worden gestuurd of onjuist zijn
De maandelijkse mededeling van de 1ste effectieve werkloosheidsdag moet op tijd naar de RVA worden gestuurd. De wet voorziet loonsancties als de mededeling te laat, te vroeg of niet verstuurd werd.
```

### rva-infoblad-e29-construction-bad-weather p-e076038a353ee8d1ba96128b (cited by lk-b00f1931-0547-4f75-9e3d-87eb37df6710)

```text
Geen mededeling of vervroegde mededeling
Een mededeling wordt als te vroeg beschouwd als ze meer dan 1 werkdag voor de eerste effectieve werkloosheidsdag is gebeurd.
Een vervroegde mededeling wordt gelijkgesteld met geen mededeling en heeft tot gevolg dat er geen recht is op uitkeringen voor de maand in kwestie. Als u per vergissing een vervroegde mededeling hebt verstuurd, moet u die annuleren.
Voorbeeld:
Op maandag 08.10 stuurt u een mededeling slecht weer waarin woensdag 10.10 wordt vermeld als eerste effectieve werkloosheidsdag.
Dat is een voortijdige mededeling waarmee geen rekening wordt gehouden. Er zullen dus geen uitkeringen worden betaald.
Als u de maandelijkse mededeling van de eerste effectieve werkloosheidsdag niet verstuurt of te vroeg verstuurt, dan moet u:
voor de eerste 7 dagen vanaf de effectieve schorsing van de uitvoering van de arbeidsovereenkomst het normale loon betalen;
voor de rest van de maand het begrensde loon betalen (plafond dat geldt voor de berekening van de werkloosheidsuitkeringen - zie infoblad T66).
```

### rva-infoblad-e29-construction-bad-weather p-5b650332081dddd908632581 (context by lk-b00f1931-0547-4f75-9e3d-87eb37df6710)

```text
Laattijdige mededeling
Een mededeling wordt als te laat beschouwd als ze meer dan 1 werkdag na de eerste effectieve werkloosheidsdag is gedaan.
Als u de maandelijkse mededeling van de eerste effectieve werkloosheidsdag te laat verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag voor de dag van verzending van de laattijdige mededeling.
In dat geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan de startdatum van de tijdelijke werkloosheid die de RVA heeft aanvaard.
Voor de eerste 7 dagen is dat het normale loon. Voor de dagen van werkloosheid die erop volgen, is dat een begrensd loon (plafond dat geldt voor de berekening van de werkloosheidsuitkeringen - zie infoblad T66).
Voorbeeld:
Wanneer u op maandag een mededeling verstuurt voor een periode van slecht weer die begint op de woensdag van de voorbije week, dan wordt die pas aanvaard vanaf de vrijdag van de voorbije week.
U moet loon betalen voor de woensdag en donderdag van de voorbije week.
```

### employment-contracts-act-1978 p-ec8dff3b18adb7a8e4c803ab (cited by lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42)

```text
Art. 77/7. [1 De bij artikel 77/4 bedoelde regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid, kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar.
Elke kennisgeving moet betrekking hebben op ��n kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week.
Ingeval over eenzelfde jaar de regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid met mekaar gecombineerd worden, vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-2844a3f9a986b4692d4b41ee (context by lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42)

```text
Art. 77/8. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in artikel 77/4, � 1/1, tweede lid, evenals de nadere regels van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening krachtens artikel 51ter, eerste lid.
Het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan wordt vastgesteld volgens de door de Koning krachtens artikel 51ter, tweede lid, bepaalde nadere regelen.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >
HOOFDSTUK III. _ Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 45, 080; Inwerkingtreding : 01-01-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (cited by lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-4898a6b9595ce88a1bdb7642 (cited by lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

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

### rva-communications-royal-decree-2011 p-0eddaaf67c2a9466f937f0ee (context by lk-d3ce7f2e-784b-4c65-9126-5a303469df53)

```text
Art. 3bis. [1 De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3.]1
----------
(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>
```

### rva-infoblad-e29-construction-bad-weather p-41f0efbc4df12e0456c37f51 (context by lk-e3751165-e778-47a2-9358-f6c71dd9d46f, lk-f17070ca-a6af-4c75-80d4-8355a94c6d34)

```text
Voor wie, hoe en wanneer?
De mededeling moet worden gedaan voor elke werknemer die tijdelijk werkloos is wegens slecht weer.
De mededeling moet verstuurd worden aan het RVA-kantoor van de plaats waar de onderneming is gevestigd.
Daarmee bedoelen we de exploitatiezetel van uw onderneming en niet de maatschappelijke zetel.
De mededeling moet worden verstuurd:
maandelijks;
ofwel op de eerste effectieve werkloosheidsdag van de maand;
ofwel de volgende werkdag;
ofwel, als u met zekerheid weet dat de werknemer werkloos zal zijn, de werkdag die voorafgaat aan de eerste effectieve werkloosheidsdag.
U bent hiervan vrijgesteld als u voor de betrokken werknemer(s) in dezelfde kalendermaand al een mededeling hebt gedaan van een eerste effectieve dag tijdelijke werkloosheid wegens werkgebrek om economische redenen of wegens technische storing.
Onder 'werkdagen' worden alle dagen van de week verstaan, met uitzondering van zondagen, feestdagen, vervangende feestdagen en brugdagen.
Voorbeeld:
Woensdag is de eerste effectieve werkloosheidsdag als gevolg van slecht weer: de mededeling kan worden verstuurd op dinsdag, woensdag of donderdag.
Opmerking:
Als de voorgaande of volgende werkdag een zaterdag is, aanvaardt de RVA dat de mededeling verstuurd wordt op de voorafgaande vrijdag of de volgende maandag.
Voorbeeld:
Vrijdag is de eerste effectieve werkloosheidsdag als gevolg van slecht weer: de mededeling kan verstuurd worden op donderdag, vrijdag of ten laatste de volgende maandag.
Bijvoorbeeld: een deeltijdse werknemer die gewoonlijk van maandag tot en met woensdag werkt.
Als de eerste werkloosheidsdag op een maandag valt, mag de mededeling van die eerste werkloosheidsdag ook op de voorafgaande vrijdag of op de daaropvolgende dinsdag worden verstuurd.
Als die op woensdag valt mag de mededeling ook op de voorafgaande dinsdag of op de daaropvolgende donderdag worden verstuurd.
```

### rva-infoblad-e29-construction-bad-weather p-74474ce5c59477fc2d4308b6 (cited by lk-e3751165-e778-47a2-9358-f6c71dd9d46f, lk-f17070ca-a6af-4c75-80d4-8355a94c6d34)

```text
Wanneer de werknemers het werk in de loop van de dag moeten onderbreken door slecht weer, bent u hen voor die dag gewaarborgd dagloon verschuldigd.
Als u er zeker van bent dat de werknemers de volgende dag ook niet zullen kunnen werken, kunt u de mededeling aan de RVA dus al doen op de dag waarvoor u gewaarborgd loon verschuldigd bent.
De mededeling is maar één maand geldig (vanaf de dag van de tijdige mededeling tot de laatste kalenderdag van de maand).
Wanneer het slechte weer de volgende maand voortduurt, moet u dus een nieuwe mededeling versturen. Dat doet u ten laatste op de 2de werkdag van die maand.
```

### rva-infoblad-e29-construction-bad-weather p-455845fada78637380d28b52 (context by lk-e3751165-e778-47a2-9358-f6c71dd9d46f, lk-f17070ca-a6af-4c75-80d4-8355a94c6d34)

```text
Wat met feestdagen, vervangende feestdagen of brugdagen?
Als een feestdag in het weekend valt, dan wordt de daaropvolgende maandag in principe als de vervangende feestdag beschouwd.
Voorbeeld:
11.11 valt op een zaterdag.
Als de eerste dag slecht weer van de maand valt op vrijdag 09.11, moet u de mededeling ten laatste versturen op dinsdag 13.11 (maandag 12.11 wordt beschouwd als de vervangende feestdag).
De elektronische toepassing houdt geen rekening met vervangende feestdagen.
Daarom zal u een waarschuwing krijgen als u de elektronische mededeling verstuurt op dinsdag 13.11. U mag die boodschap negeren door op ‘volgende’ te klikken. Als de aangifte 1 dag te laat gebeurt vanwege:
een vervangende feestdag die valt op de maandag, als de feestdag gelegen was in het weekend: u hoeft geen bijkomende info te vermelden;
een vervangende feestdag in een andere situatie: moet u in het vak opmerkingen vermelden "##.##.#### = inhaalfeestdag ‘##.##.####’".
Hetzelfde geldt voor collectief vastgelegde brugdagen.
Voorbeeld:
De feestdag van 01.11 valt op een donderdag.
Vrijdag 02.11 is binnen het bedrijf een collectief vastgelegde brugdag.
De eerste effectieve dag slecht weer valt op woensdag 31.10.
U mag de mededeling ten laatste versturen op maandag 05.11.
U vermeldt in de zone opmerkingen ‘vrijdag 02.11.#### = collectieve brugdag’.
```

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
(1)<KB 2022-05-20/16, art. 24, 010; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 28, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 29, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 30, 010; Inwerkingtreding : 01-07-2022>
Art. N6. BIJLAGE 6. - Industriegebouwen
<Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009>
1. ALGEMEENHEDEN
1.1 Doelstelling
Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
1.2 [1 Toepassingsgebied
1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :
1. de industriegebouwen;
2. uitbreidingen die na realisatie een industriegebouw zijn;
3. de lokalen of delen van industriegebouwen waarin niet-industriële activiteiten plaatsvinden en waarvan de totale oppervlakte per compartiment kleiner is dan of gelijk aan 500 m, onder volgende voorwaarden :
- in het compartiment hoofdzakelijk industriële activiteiten plaats vinden; de totale oppervlakte van de lokalen voor industriële activiteit is groter dan de overblijvende oppervlakte van het compartiment;
- de niet-industriële activiteiten in deze lokalen de industriële activiteiten in hetzelfde gebouw ondersteunen;
```

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
- deze lokalen zich niet onder het evacuatieniveau bevinden;
- het compartiment waarin niet-industriële activiteiten plaats vinden, is niet bestemd voor nachtbezetting;
- het gebouw uitgerust is met een automatische branddetectie-installatie van het type [3 totale]3 bewaking en een alarminstallatie;
- de lokalen waarin niet-industriële activiteiten plaatsvinden, voldoen aan dezelfde voorschriften als diegene die voortvloeien uit de industriële activiteiten in hetzelfde compartiment, met uitzondering van in voorkomend geval de rook- en warmteafvoerinstallatie.
- de evacuatie van die lokalen met niet-industriële activiteiten gebeurt overeenkomstig punt 7.2.2.
1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :
1. de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;
2. de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;
3. de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;
4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1.]1
2. INDELING VAN DE INDUSTRIEGEBOUWEN
De industriegebouwen of delen daarvan kunnen in functie van de maatgevende brandbelasting qfi,d, ingedeeld worden in de volgende klassen :
Klasse Aqfi,d = 350 MJ/m2
Klasse B 350 MJ/m2 < qfi,d = 900 MJ/m2
Klasse C 900 MJ/m2 < qfi,d
Een industriegebouw of delen daarvan, opgericht voor een bepaalde maatgevende brandbelasting of klasse, mag enkel gebruikt worden voor activiteiten met dezelfde of een lagere maatgevende brandbelasting of voor activiteiten die leiden tot de indeling in dezelfde klasse of een klasse met een lagere maatgevende brandbelasting.
Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment.
De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld.
Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort.
3. STRUCTURELE ELEMENTEN EN GROOTTE VAN HET COMPARTIMENT
```

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
3.1 Stabiliteit bij brand van de structurele elementen
Bij de bepaling van de stabiliteit bij brand van de structurele elementen houdt men rekening met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op elkaar. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen ten gevolge van de blootstelling aan de brand.
De minimale brandweerstand van de structurele elementen type I is :
1° voor een gebouw of deel ervan van klasse A : R 60;
2° voor een gebouw of deel ervan van klasse B of C : R 120.
De structurele elementen type II mogen bij een blootstelling aan de standaard temperatuur-tijdkromme, bepaald in NBN EN 1363-1, niet bezwijken binnen een tijdspanne gelijk aan de equivalente tijdsduur te,d, bepaald op basis van de norm NBN EN 1991-1-2:2003, waarbij deltaq1 bepaald is op basis van een aanvaardbare faalkans van instorting gelijk aan 10-3 per jaar.
De brandweerstand van tussenvloeren en hun draagstructuur is ten minste gelijk aan R 30.
3.2 Grootte van de compartimenten
De oppervlakte van een industriegebouw of van een compartiment daarvan wordt beperkt zodat de totale brandbelasting per compartiment kleiner is dan of gelijk aan 5700 GJ. Indien dit gebouw gesprinklerd is bedraagt deze 34 200 GJ.
De maximaal toelaatbare oppervlakte wordt bepaald door deling van bovenvermelde energiewaarden door de maatgevende brandbelasting.
Indien in het compartiment meerdere tussenvloeren zijn, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1a.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49391)
Tabel 1a - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment in functie van het aantal tussenvloeren in het compartiment
Indien het gebouw of bouwdeel uit meerdere boven elkaar gelegen compartimenten bestaat, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1b.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 1b - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment
3.3 Typeoplossingen
Een industriegebouw met slechts één bouwlaag, of de compartimenten van dat gebouw, wordt (worden) verondersteld aan de voorschriften vermeld onder de punten 3.1 en 3.2 te voldoen als de oppervlakte ervan kleiner is dan of gelijk aan de maximaal toelaatbare oppervlakte zoals bepaald in tabel 2. Deze oppervlakte is functie van de klasse, de brandweerstand van de structurele elementen en het al dan niet aanwezig zijn van een sprinklerinstallatie.
De brandweerstand van de structurele elementen is deze van het structureel element met de laagste brandweerstand.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
8.2 Daken van bijgebouwen.
Indien de beglaasde gevels van een gebouw uitsteken boven bouwwerken, al dan niet met inbegrip van uitspringende daken, luifels, uitkragende delen of andere dergelijke toevoegingen, dan vertonen de eindlaagmaterialen van de dakbedekking van deze bouwwerken de reactie bij brand die bepaald is in punt 8.1 over een afstand, te tellen vanaf de voet van de gevels :
- voor de HG van ten minste 8 m;
- voor de MG en de LG van ten minste 6 m.
8.3 Balkons, galerijen, terrassen
De bekleding van de balkons, galerijen en terrassen vertoont de reactie bij brand die bepaald is in punt 8.1.
[4 Een houten terras op een plat dak wordt verondersteld aan de voorschriften vermeld onder de punt 8.1 te voldoen, met andere woorden aan de klasse BROOF (t1), op voorwaarde dat er aan de volgende voorwaarden voldaan wordt:
- houten terrasplanken: minimale densiteit van 750 kg/m3, dikte van 21 tot 40 mm, minimale breedte van 120 mm, mechanische bevestiging op een houten draagstructuur, evenwijdig met of loodrecht op de dakhelling
- breedte van de voegen tussen de planken: 4 tot 6 mm
- houten draagstructuur: houten onderliggers (minimale densiteit van 750 kg/m3, sectie van 60 x 40 mm), rechtstreeks op het dak geplaatst of met tussenplaatsing van polypropyleen terrasdragers (max. 6 per m2)
- daken onder het houten terras: alle platte daken (helling van 0 tot 20° ) die tot de klasse BROOF (t1) behoren.]4
8.4 [5 ...]5
9. De onderstaande tabel V geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem, die aanvaard kunnen worden voor alle bouwproducten met uitzondering van de vloerbekledingen, ten opzichte van de vereisten van de tabellen I, II, III en IV van de bijlage bij dit besluit. De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL V
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58557)
10. De onderstaande tabel VI geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem die aanvaard kunnen worden voor de vloerbekledingen, ten opzichte van de voorschriften van de tabellen I, II, III en IV van de bijlage bij dit besluit.
De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL VI
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58558)
----------
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-267c0d4f-320c-4c56-b01f-44843e281977, lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-3a9b329e-89d8-4778-afec-8e8347b726ce, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-267c0d4f-320c-4c56-b01f-44843e281977, lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-3a9b329e-89d8-4778-afec-8e8347b726ce, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-267c0d4f-320c-4c56-b01f-44843e281977, lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-3a9b329e-89d8-4778-afec-8e8347b726ce, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
De nuttige breedte van de deuren en ontruimingswegen die uitgeven naar buiten of naar een veilige plaats is minstens gelijk aan 0,8 m. Ze is groter of gelijk aan de vereiste nuttige breedte br berekend volgens bijlage 1, rekening houdende met het maximaal aantal personen die zich in normale omstandigheden in het compartiment bevinden.
Enkel deuren die in de vluchtzin opendraaien komen in aanmerking voor de bepaling van de nuttige breedte.
7.4 Veiligheidssignalering en -verlichting
De uitgangen, ontruimingswegen en brandbeveiligingsmiddelen worden aangeduid met goed waarneembare en herkenbare signalisatie die voldoet aan de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk. Ze worden uitgerust met een veiligheidsverlichting.
Het volgnummer van elke bouwlaag is duidelijk aangebracht op de overlopen en in ontruimingswegen ter hoogte van trappen en liften.
7.5 Alarm en melding
Alle gebruikers worden tijdig op de hoogte gebracht dat er brand is en dat er mogelijkerwijs tot ontruiming van het gebouw overgegaan moet worden.
De industriegebouwen met een oppervlakte groter dan of gelijk aan 500 m2 dienen daartoe uitgerust te zijn met een gepaste alarminstallatie.
In geval van brand, kunnen de gebruikers de brandweer tijdig verwittigen en kan de brandweer in contact treden met een verantwoordelijke van het industriegebouw.
8 VEILIGHEID VAN DE HULPPLOEGEN
8.1 Bereikbaarheid en toegankelijkheid
8.1.1 Algemeenheden
In de nabijheid van het industriegebouw zijn één of meerdere veilige en doelmatige opstelplaatsen ingericht die te allen tijde gemakkelijk bereikbaar zijn voor de voertuigen van de brandweer.
Het aantal en de ligging van de opstelplaatsen zijn, in akkoord met de bevoegde brandweer, zo bepaald dat :
1° de afstand van de brandweertoegang van het gebouw tot een opstelplaats beperkt is;
2° ten minste de helft van de buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 2 500 m2 bereikbaar is;
3° alle buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 5 000 m2 bereikbaar zijn en de toegangswegen daartoe niet doodlopend zijn;
4° het opgestelde voertuig geen schade kan oplopen door de brand.
8.1.2 Verbeterde bereikbaarheid
De toelaatbare oppervlakte van de compartimenten van de industriegebouwen kan voor bepaalde klassen (zie tabel 2) verhoogd worden indien deze compartimenten vlot bereikbaar zijn voor de brandbestrijding.
```

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-267c0d4f-320c-4c56-b01f-44843e281977, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
De volgende voorwaarden worden nageleefd :
1° het terrein waarop het gebouw gelegen is, is bereikbaar langs twee onafhankelijke ingangen; deze ingangen zijn op het perceel met elkaar verbonden door een toegangsweg voor de brandweer;
2° minstens de helft van de wanden van het compartiment zijn buitenwanden die bereikbaar zijn voor de brandweer.
8.2 Blusmiddelen en bluswatervoorziening
8.2.1 Blusmiddelen
In het industriegebouw zijn voldoende aangepaste blusmiddelen aanwezig. De aard en de hoeveelheid worden in overleg met de territoriaal bevoegde brandweer bepaald door de exploitant in functie van de aard en de omvang van het brandrisico.
8.2.2 Bluswatervoorziening
In de onmiddellijke nabijheid van het industriegebouw beschikt de brandweer over een primaire bluswatervoorziening die snel door de brandweer kan gebruikt worden.
Deze primaire bluswatervoorziening kan, in overleg met de brandweer, aangevuld worden met een secundaire en eventueel tertiaire bluswatervoorziening.
8.3 Monodisciplinaire interventieplannen
Indien de territoriaal bevoegde brandweer daarom verzoekt, dient de exploitant van het industriegebouw de nodige informatie ter beschikking te stellen van de brandweer voor de opmaak van een interventieplan voor het industriegebouw.]1
----------
(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2016-12-07/20, art. 92, 009; Inwerkingtreding : 01-04-2017>
(3)<KB 2022-05-20/16, art. 31, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 35, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 36, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 37, 010; Inwerkingtreding : 01-07-2022>
(7)<KB 2022-05-20/16, art. 38, 010; Inwerkingtreding : 01-07-2022>
(8)<KB 2022-05-20/16, art. 39, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-267c0d4f-320c-4c56-b01f-44843e281977, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
(9)<KB 2022-05-20/16, art. 40, 010; Inwerkingtreding : 01-07-2022>
(10)<KB 2022-05-20/16, art. 42, 010; Inwerkingtreding : 01-07-2022>
(11)<KB 2022-05-20/16, art. 48, 010; Inwerkingtreding : 01-07-2022>
Art. N7. Bijlage 7. Gemeenschappelijke bepalingen.
<Ingevoegd bij KB 2012-07-12/38, art. 24, 008; Inwerkingtreding : 01-12-2012>
0 ALGEMEEN
0.1 Toepassingsgebied
Deze bijlage bevat voorschriften die van toepassing zijn op de lage, middelhoge en hoge gebouwen en op industriegebouwen.
0.2 Platen
Platen 7.1a en 7.1b - Doorvoeringen van bouwelementen
Plaat 7.2 - Doorvoeringen van bouwelementen
Plaat 7.3 - Doorvoeringen van bouwelementen
Plaat 7.4 - Doorvoeringen van bouwelementen
[2 Plaat 7.5 - Relatieve positie van luchtinlaten en luchtuitlaten (principeschema's)
Plaat 7.6 - Groendaken]2
(Figuren niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58559)
1 DE DOORVOERINGEN VAN BOUWELEMENTEN
1.1 Toepassingsgebied
De bepalingen van het huidige hoofdstuk zijn van toepassing op de doorvoeringen doorheen bouwelementen van leidingen voor fluïda, vaste stoffen, elektriciteit of elektromagnetische golven, die de vereiste weerstand tegen brand van deze elementen niet nadelig mogen beïnvloeden.
Deze bepalingen zijn niet van toepassing op de luchtkanalen, verluchtingskokers, rookkanalen en brandwerende kleppen.
```

### fire-safety-royal-decree-1994 p-35038b3a021f7d4a09a86547 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c)

```text
4.1 Een industriegebouw dat opgedeeld is in verschillende delen met het oog op verschillende industriële activiteiten, is zo ontworpen en uitgevoerd dat de verschillende delen afzonderlijke compartimenten vormen.
Deze delen mogen samen een compartiment vormen, op voorwaarde dat :
- de gezamenlijke oppervlakte van het compartiment kleiner is dan of gelijk aan 2 000 m2;
- en de wanden tussen de verschillende delen doorlopen tot het dak en een brandweerstand EI 60 hebben.
4.2 Als de compartimentering tussen voormelde delen van het industriegebouw over verschillende bouwlagen loopt, maken de verticale compartimentwanden deel uit van hetzelfde verticale vlak.
5 ACTIEVE BRANDBEVEILIGING
5.1 Algemeenheden
Het ontwerp, de uitvoering, het gebruik en het nazicht van de actieve brandbeveiligingsinstallaties voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De actieve brandbeveiligingsinstallaties zijn daarbij zo uitgevoerd dat de verschillende componenten onderling compatibel zijn. Zij werken in synergie zodat de werking of het defect van een component, de werking van de andere installaties en componenten niet in het gedrang brengt.
De actieve brandbeveiligingsinstallaties worden op regelmatige tijdstippen nagekeken en onderhouden door een ter zake bevoegd organisme of persoon.
5.2 Branddetectie, waarschuwing, melding
Industriegebouwen zijn uitgerust met een passende automatische branddetectie-installatie van het type [5 totale]5 bewaking. Voor de industriegebouwen van de klasse A met een oppervlakte kleiner dan of gelijk aan 2 000 m2 volstaat een branddetectie-installatie met handbediende brandmelders.
5.2.1 Uitvoering van de branddetectie-installatie
De automatische [6 branddetectie-installatie]6 is ontworpen en uitgevoerd volgens de regels van goed vakmanschap. De keuze van de detectoren is aangepast aan de aanwezige risico's en in functie van een snelle ontdekking van de brand.
De [6 branddetectie-installatie]6 geeft automatisch een aanduiding van de brandmelding en de plaats ervan.
Deze installatie wordt bij de indienststelling en om de drie jaar gecontroleerd. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [6 erkenningsprocedure]6 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte.
5.3 Rook- en warmteafvoerinstallatie
Om de ontwikkeling en de verspreiding van brand en rook in het getroffen compartiment te beperken, is het industriegebouw uitgerust met een rook- en warmteafvoerinstallatie (RWA-installatie).
Dit voorschrift geldt niet voor :
1. een industriegebouw of compartiment dat in klasse A is ingedeeld en waarvan de totale vloeroppervlakte kleiner is dan of gelijk is aan 10 000 m2;
```

### fire-safety-royal-decree-1994 p-ba7d4ae9cd7edc03748bf8ee (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
2. een industriegebouw of compartiment dat in klasse B is ingedeeld en waarvan de totale vloeroppervlakte kleiner is dan of gelijk is aan 500 m2;
3. compartimenten voorzien van een [7 automatische watermist-, schuim- of gasblusinstallatie]7 of een ESFR-sprinklerinstallatie.
5.3.1 Uitvoering van de RWA-installatie
De RWA-installatie voldoet aan de voorwaarden vastgelegd in de norm NBN S 21-208-1, behoudens punten 18 en 19 van deze norm.
Voor compartimenten waarvan de [8 totale]8 vloeroppervlakte kleiner is dan of gelijk is aan 2 000 m2 wordt evenwel de [8 geometrische]8 oppervlakte van de RWA-verluchters en de luchttoevoer berekend à rato van ten minste [8 3 %]8 van de [8 totale vloeroppervlakte]8, dit op voorwaarde dat de hoogte van de gestapelde goederen en de hoogte van de bovenkant van de luchttoevoeropeningen maximaal 70 % van de hoogte tot de RWA-verluchters bedragen.
5.3.2 Bediening van de RWA-installatie
De RWA-installatie wordt bediend door de automatische branddetectie-installatie, met uitzondering van die gevallen waarin het compartiment uitgerust is met een automatische blusinstallatie van het type sprinkler of ruimtebeveiliging. Ze moet eveneens handmatig kunnen worden bediend.
Indien een compartiment uitgerust is met een sprinklerinstallatie, wordt de RWA-installatie, in afwijking van NBN S 21-208-1, automatisch bediend door de alarmklep van de sprinklerinstallatie.
5.4 Automatische blusinstallatie
Wanneer een industriegebouw of een compartiment uitgerust is met een algemene automatische blusinstallatie, beantwoordt deze aan de volgende voorwaarden.
1° De automatische blusinstallatie voldoet aan de regels van goed vakmanschap.
2° De installatie wordt gecontroleerd bij de indienststelling en vervolgens jaarlijks. Voor sprinklerinstallaties gebeurt de controle zesmaandelijks. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [9 erkenningsprocedure]9 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte.
5.5 Doormelding van de brand
Elk begin van brand wordt aan de territoriaal bevoegde brandweer gemeld. Daartoe staan de signalen van de branddetectiecentrale en van automatische blusinstallaties doorlopend onder toezicht van een of meerdere bekwame personen en dit lokaal, op afstand of een combinatie van beide.
Bij de aankomst op de interventieplaats moet de brandweer in contact kunnen treden met een verantwoordelijke van het industriegebouw.
5.6 Centrale controle- en bedieningspost
Het toezicht op de werking en de bediening van de verschillende actieve brandbeveiligingsinstallaties van het gebouw gebeuren vanuit een centrale controle- en bedieningspost. De wanden die dit lokaal scheiden van de rest van het gebouw hebben minstens EI 60.
De ligging van het lokaal wordt bepaald in overleg met de territoriaal bevoegde brandweer, zodat de maximale loopafstand van buiten tot het lokaal 15 m bedraagt. Het lokaal is van buiten toegankelijk ofwel rechtstreeks ofwel via een gang met wanden die minstens EI 60 hebben en deuren die minstens EI1 30 hebben.
Het lokaal is uitgerust met veiligheidsverlichting.
6. AFSTAND TUSSEN GEBOUWEN
```

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
6.1 Algemeenheden
Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen.
Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49395)
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, wordt de afstand bepaald in functie van de gevel met de hoogste brandwerendheid.
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, volstaat voor beide gevels E60 als de tussenafstand tussen beide gevels groter is dan of gelijk is aan de hoogte van de hoogste gevel.
6.2 Spiegelsymmetrie ten opzichte van de perceelsgrens
Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand.
6.3 Brandbare gestapelde goederen
Opslag van brandbare goederen is enkel toegelaten indien deze goederen op een afstand van tegenoverstaande gebouwen liggen die minstens gelijk is aan de afstand zoals respectievelijk bepaald in punt 6.1 resp. punt 6.2.
6.4 Gebouwen uitgerust met een automatische blusinstallatie
De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd.
Indien gebouwen bovendien op hetzelfde perceel gelegen zijn en beide gebouwen uitgerust zijn met een automatische blusinstallatie, is er geen minimale tussenafstand vereist.
6.5 Gemeenschappelijke wanden
De gemeenschappelijke wanden van belendende gebouwen moeten voldoen aan de voorschriften van compartimentwanden, zoals bepaald in 3.4.
6.6 Brandgedrag van daken
De dakbedekking van het industriegebouw behoort tot klasse BROOF (t1).
[10 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]10
7. EVACUATIE
7.1 Aantal uitgangen
```

### fire-safety-royal-decree-1994 p-e46cdf67c030602e930fb46a (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-267c0d4f-320c-4c56-b01f-44843e281977)

```text
1.2 Terminologie
De definities van punt 5.12 van bijlage 1 zijn van toepassing op het huidige hoofdstuk.
1.3 Vereiste criteria
De afdichting van de doorvoering moet het scheidend vermogen van de wand behouden, dit wil zeggen het vermogen om te voldoen aan de criteria van de vlamdichtheid (E) en de thermische isolatie (I) op de plaats van de doorvoeringen.
Voor enkelvoudige doorvoeringen van leidingen met een diameter kleiner dan of gelijk aan 160 mm zonder isolatie of met onbrandbare isolatie mag het criteria van thermische isolatie verwaarloosd worden; het onbrandbaar isolatiemateriaal beantwoordt aan de klassering A2-s1, d0.
1.4 Vereiste tijdsduur
De afdichting moet voldoen aan de vereiste criteria gedurende tenminste dezelfde tijdsduur als vereist voor de wand.
Voor een wand van een leidingenkoker is de vereiste duur evenwel
- tenminste de helft van de tijdsduur van de brandweerstand vereist voor de kokerwand, en
- een minimale tijdsduur van 30 minuten.
1.5 Vaststelling van de productenkenmerken
De brandweerstand van de afdichting in termen van vlamdichtheid E en thermische isolatie I mag aangetoond zijn
- door de toepassing van de bepalingen van punt 2.1 van de bijlage 1
of
- door de toepassing van één van de typeoplossingen beschreven in punten 1.6, 1.7 en 1.8 van deze bijlage.
1.6 Typeoplossing A - Afdichten van een enkelvoudige doorvoering met mortel of steenwol
Een eenvoudige afdichting van de doorvoering met mortel of met steenwol biedt voldoende waarborgen om de aangegeven vereiste brandweerstand niet nadelig te beïnvloeden indien voldaan wordt aan volgende voorwaarden.
1.6.1 Voorwaarden betreffende de bouwelementen
De bouwelementen waarin de doorvoeringen zijn aangebracht hebben een brandweerstand van tenminste EI 60.
1.6.2 Maximale diameter van de leiding in functie van de vereiste brandweerstand
```

### fire-safety-royal-decree-1994 p-acb932ad25165e09fe3d178f (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c)

```text
Tabel 2 - toelaatbare oppervlakte in m2 voor industriegebouwen met slechts één bouwlaag of voor de compartimenten daarvan.
De in tabel 2 met een asterisk aangeduide oppervlakten, mogen met 60 % vermeerderd worden als de compartimenten beschikken over een verbeterde bereikbaarheid overeenkomstig de bepalingen van punt 8.1.2.
3.4 Compartimentwand
3.4.1 De compartimentwanden, zowel horizontale als verticale, hebben een brandweerstand die ten minste gelijk is aan de brandweerstand vermeld in tabel 3 :
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 3 - Minimale brandweerstand van de compartimentwanden
Bij de bepaling van de brandweerstand van de compartimentwanden wordt rekening gehouden met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op de wand. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen en de wand ten gevolge van de blootstelling aan de brand.
3.4.2 De openingen in de compartimentwanden die noodzakelijk zijn voor de doorgang van gebruikers en voertuigen zijn afgesloten met zelfsluitende of bij brand zelfsluitende deuren met een brandweerstand EI1 60.
Doorvoeringen doorheen wanden van leidingen voor fluïda of voor elektriciteit en de uitzetvoegen mogen de vereiste weerstand tegen brand van de bouwelementen niet nadelig beïnvloeden.
3.4.3 De aansluiting van de compartimentwand met het dak of gevel is zo ontworpen en uitgevoerd dat in geval van brand het risico van verspreiding van brand en rook naar het aanpalend compartiment beperkt wordt.
Voor het dak kan men dit op twee mogelijke manieren realiseren :
- ofwel de compartimentwand ten minste 1 m boven het dakoppervlak uitsteken;
- ofwel de compartimentwand aansluiten met het dak dat [4 ...]4 [4 plaatselijke]4 over een [4 ...]4 afstand van ten minste [4 4 m (horizontale afstand gemeten loodrecht op de compartimentwand)]4 een brandweerstand E 60 of E 120 heeft (afhankelijk van de vereiste brandweerstand van de wand). Dit gedeelte van het dak, met uitzondering van de dakafdichting, is opgebouwd uit materialen [4 A1 en/of A2-s1, d0]4.
Voor de gevel kan men dit op twee mogelijke manieren realiseren :
- ofwel de compartimentwand ten minste 0.5 m uit het gevelvlak steken;
- ofwel de compartimentwand aansluiten met de gevel die [4 ...]4 [4 plaatselijke]4 over een [4 ...]4 afstand van ten minste [4 2 m (horizontale afstand gemeten loodrecht op de compartimentwand)]4 een brandweerstand E 60 of E 120 heeft (afhankelijk van de vereiste brandweerstand van de wand). Dit gedeelte van de gevel is opgebouwd uit [4 A1 en/of A2-s1, d0]4 materialen.
De plaats van de compartimentwanden wordt op de gevels aangeduid.
3.5 Stabiliteit bij brand van buiten- en compartimentswanden
De buiten- en compartimentswanden zijn zo ontworpen en uitgevoerd dat in geval van brand het risico dat de wanden van het geteisterde compartiment naar buiten toe bezwijken beperkt is.
4. INDUSTRIEGEBOUW MET VERSCHILLENDE DELEN
```

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
7.1.1 Algemene regel
De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn.
De uitgangen zijn gelegen in tegenovergestelde zones.
7.1.2 Slechts één uitgang
Eén uitgang is slechts noodzakelijk :
- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;
- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2.
7.1.3 Meer dan twee uitgangen
Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
7.2 Af te leggen weg tot een uitgang
[2 7.2.1]2 De af te leggen weg tot een uitgang wordt beperkt tot de afstand vermeld in Tabel 6.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken.
Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken.
[2 7.2.2 In de lokalen en delen van gebouwen bedoeld in punt 3 van het punt 1.2.1 is de afstand die in geval van evacuatie dient afgelegd te worden niet hoger dan :
- 30 m tot aan een uitgang naar een veilige plaats;
- 45 m tot aan een uitgang naar een veilige plaats wanneer de toegang naar die uitgang via een evacuatieweg of een trappenhuis geschiedt en op voorwaarde dat er niet meer dan 30 m hoeft afgelegd te worden tot aan die evacuatieweg of dat trappenhuis.
Bovendien hebben de wanden van die evacuatieweg en van het trappenhuis een brandweerstand EI 60 en zijn ze uitgerust met brandwerende deuren EI1 30.]2
7.3 Breedte van de uitgangen en ontruimingswegen
```

### fire-safety-royal-decree-1994 p-db365f71a2b12d78682f68e2 (context by lk-267c0d4f-320c-4c56-b01f-44843e281977)

```text
De leidingen moeten opgehangen en bevestigd worden zoals voorzien in punt 1.5.6.
1.8 Typeoplossing C - Rechtstreekse aansluiting op een hangtoilet
De aansluiting op een hangtoilet beïnvloedt de vereiste brandweerstand niet nadelig, indien voldaan aan volgende voorwaarden :
- de diameter van de leiding bedraagt maximaal 110 mm;
- de afdichting met mortel of met steenwol voldoet aan punt 1.6.3 of 1.6.4;
- het toilet wordt tegen een bouwelement in metselwerk of beton bevestigd;
- de maximale vereiste tijdsduur is gelijk aan 30 minuten.
[1 2 DE SASSEN
2.1 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op sassen vereist door de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1 van dit besluit.
2.2 Uitrusting
Alleen de volgende voorwerpen zijn toegelaten in de sassen :
- detectiemiddelen;
- blusmiddelen;
- signalisatietoestellen;
- verlichtingstoestellen;
- verwarmingstoestellen;
- ventilatieinrichtingen;
- ontrokingsinrichtingen.
De elektrische leidingen, de verluchtingskokers en de ontrokingskokers zijn alleen toegelaten :
```

### fire-safety-royal-decree-1994 p-0d598006d532b120476fadf5 (cited by lk-267c0d4f-320c-4c56-b01f-44843e281977)

```text
- als zij slechts dienen voor de werking van de voornoemde voorwerpen die in de sas geïnstalleerd zijn,
- of als de sas slechts uitgeeft op niet voor verblijf bestemde lokalen (bijvoorbeeld : technische ruimten, transformatorlokalen, bergingen, archieflokalen, lokalen voor de opslag van het huisvuil, lokalen voor tellers, verwarmingslokalen,...) of [3 parkings]3.
Waterleidingen zijn toegelaten in de sassen.
Elke andere leiding is verboden in de sassen.]1
[4 3 DE PARKINGS
3.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de parkings moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
3.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit.
3.3 Brandbeveiliging
Het ontwerp, de uitvoering, het gebruik en het nazicht van de brandbeveiligingsinstallaties voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De actieve brandbeveiligingsinstallaties zijn daarbij zo uitgevoerd dat de verschillende componenten onderling compatibel zijn. Zij werken in synergie zodat de werking of het defect van een component, de werking van de andere installaties en componenten niet in het gedrang brengt.
De actieve brandbeveiligingsinstallaties worden op regelmatige tijdstippen nagekeken en onderhouden door een ter zake bevoegd organisme of persoon.
De specifieke voorschriften betreffende de elektrische leidingen voor bediening en voeding van de actieve brandbeveiligingsinstallaties blijven van toepassing.
3.3.1 Beveiligingstype
Er worden verschillende beveiligingstypes geïdentificeerd op basis van het toegepaste brandbeveiligingsconcept:
- RWA & Sprinkler
```

### fire-safety-royal-decree-1994 p-5058ee12799d18401111187b (context by lk-267c0d4f-320c-4c56-b01f-44843e281977)

```text
- RWA
- Sprinkler
- Ventilatieopening
- Open
In de parkings met een totale oppervlakte groter dan 250 m2 (*), moet één van deze beveiligingstypes worden toegepast op iedere parkeerbouwlaag, zoals aangegeven in onderstaande tabel:
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52259)
(*) Voor de parkings zonder autolift, wordt deze grens verhoogd tot 625 m2 op voorwaarde dat geen enkel punt van de parking zich verder dan 45 m van de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1) bevindt.
RWA# = RWA type #
Sprinkler# = Sprinkler type #
Alle ondergrondse parkeerbouwlagen, met uitzondering van de open bouwlagen, moeten van hetzelfde beveiligingstype zijn. Alle bovengrondse parkeerbouwlagen, met uitzondering van de open bouwlagen, moeten van hetzelfde beveiligingstype zijn. Het beveiligingstype van de bovengrondse bouwlagen mag wel verschillen van dat van de ondergrondse bouwlagen.
3.3.2 Branddetectie- en alarminstallatie
De parkeerbouwlagen zijn uitgerust met een automatische branddetectie- en alarminstallatie die de hele parking bewaakt (met inbegrip van de in het compartiment aanwezige lokalen).
Deze vereiste is niet van toepassing op:
a) de parkings met een totale oppervlakte kleiner dan of gelijk aan de grens vermeld in punt 3.3.1 waarboven één van de beveiligingstypes dient toegepast te worden op elke parkeerbouwlaag;
b) de parkings van uitsluitend type "Ventilatieopening" of "Open", op voorwaarde:
- dat er geen deelcompartimenten zijn;
- dat, behalve bij brand zelfsluitende deuren, er geen andere uitrusting aanwezig is waarvoor de bediening door de branddetectie vereist is;
- en dat ze geen autolift heeft.
3.3.2.1 Uitvoering van de branddetectie-installatie
De automatische branddetectie-installatie is ontworpen en uitgevoerd volgens de norm NBN S 21-100-1. De keuze van de detectoren is aangepast aan de aanwezige risico's en in functie van een snelle ontdekking van de brand.
```

### fire-safety-royal-decree-1994 p-611a2d01d1699e8ef3873114 (context by lk-267c0d4f-320c-4c56-b01f-44843e281977)

```text
Art. 3.De test- en klasseringsmethoden bedoeld in de bijlagen bij dit besluit zijn van toepassing zolang zij niet zijn vervangen door technische specificaties geconcretiseerd ter uitvoering [1 van de Verordening (EU) nr. 305/2011, van het Europees parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad]1.
Wanneer, gedurende diezelfde periode, met de nodige dokumenten wordt bewezen dat een produkt voldoet aan de eisen van onderhavig besluit, overeenkomstig met gelijkwaardige test- en klasseringsmethodes in een andere Lid-Staat van de E.E.G., wordt dit produkt geacht te voldoen aan de technische specificaties vastgesteld in dit besluit.
----------
(1)<KB 2016-12-07/20, art. 3, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-267c0d4f-320c-4c56-b01f-44843e281977, lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-267c0d4f-320c-4c56-b01f-44843e281977, lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-267c0d4f-320c-4c56-b01f-44843e281977, lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

