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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 }
]
```

## lk-3706cf84-71bc-4398-9874-adf8414df3b9

- inputSha256: `6d46390077391ca210837d006b1ac8ecde894a11bf9fd91ed0557483d7baf565`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (context), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (cited), ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (cited), ghent-infrastructure-works-regulation-2021/p-28c65a554e44af7eabfbf693 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3706cf84-71bc-4398-9874-adf8414df3b9","kind":"obligation","title":"Ghent NINF regulation, art. 37.3 (improved repair): the City may require the client to improve or redo any badly repaired work; its warning (with images) also counts as formal notice; the improved repair is done within ten working days after the warning unless agreed otherwise, the client may request a deviation from that term with thorough reasons (for example weather) and reports when the improved repair is done; if it is again bad or late the City may again require improved repair or repair ex officio at the client's cost under art. 37.5; for works carried out in the blocking period, art. 37.5 lets the City have bad repairs repaired ex officio from the next working day after warning (at once for acute safety reasons), while outside the blocking period the City always gives the responsible client the chance to obtain improved repair from its contractor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"De Stad Gent kan bij elk werk dat slecht hersteld is de opdrachtgever verplichten om het herstel te"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"verbeteren of te herdoen"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"de opdrachtgever. Dit geldt tevens als formele ingebrekestelling."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"opdrachtgever afwijking van deze termijn aanvragen."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"Ter controle kan de Stad Gent proeven zoals voorzien in het SB 250 eisen ten laste van de"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"nieuwe/verbeterde herstel niet is uitgevoerd binnen de door de Stad Gent opgelegde termijn, dan"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"kan de Stad Gent de opdrachtgever opnieuw verplichten tot verbeterd herstel volgens de procedure"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"zoals beschreven in dit artikel. Dan kan de Stad Gent er ook voor kiezen om ambtshalve te herstellen"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"ten laste van de opdrachtgever zoals beschreven in art. 37.5."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De Stad Gent kan elk werk dat is uitgevoerd in de sperperiode en dat slecht hersteld is onmiddellijk"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"ambtshalve laten herstellen op kosten van de opdrachtgever verantwoordelijk voor het slechte"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"herstel. De kosten zijn inclusief administratieve en personeelskosten."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"De Stad Gent kan ambtshalve herstel starten op de eerstvolgende werkdag na het verwittigen van de"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"opdrachtgever die verantwoordelijk is voor het slechte herstel. Als herstel nodig is omwille van acute"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"veiligheidsredenen, dan kan dit onmiddellijk."},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"Buiten de sperperiode van werken geeft de Stad Gent de opdrachtgever die verantwoordelijk is voor"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"slecht herstel steeds de kans om verbeterd herstel af te dwingen bij haar uitvoerder zoals beschreven"},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of the works (the utility company or other client) whose work is badly repaired; the City of Ghent warns and may repair ex officio.","evidenceIds":["e1","e3","e14"]},"action":{"text":"Carry out the improved repair within the term after the City's warning and report that it is done.","evidenceIds":["e1","e5","e9"]},"conditions":[{"text":"The City may require the client to improve or redo the repair of any badly repaired work; on finding bad repair it sends the client a warning with images, which also counts as formal notice.","evidenceIds":["e1","e2","e3","e4"]},{"text":"The client reports that the improved repair has been done; for checking, the City may require tests under SB 250 at the client's cost.","evidenceIds":["e8","e9"]},{"text":"If the improved repair is again badly done or not done within the term the City set, the City may again require improved repair under the same procedure, or choose to repair ex officio at the client's cost under art. 37.5.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"The client may, with thorough reasons (for example weather), request a deviation from the ten-working-day term.","evidenceIds":["e6","e7"]},{"text":"Art. 37.5: the City may have any work carried out in the blocking period that is badly repaired repaired ex officio at once, at the cost (including administrative and personnel costs) of the client responsible; it may start on the next working day after warning that client, and at once for acute safety reasons. Outside the blocking period the City always gives the responsible client the chance to obtain improved repair from its contractor as described in art. 37.3; for works in the blocking period the ten-working-day improved-repair window is therefore not assured.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]}],"timing":[{"text":"Improved repair within ten working days after the City's warning, unless agreed otherwise.","evidenceIds":["e5","e6"]},{"text":"Art. 37.5: ex officio repair may start on the next working day after the warning, and at once for acute safety reasons.","evidenceIds":["e17","e18","e19"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e22"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e23"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The blocking period (sperperiode) is set in art. 5 (lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e). The SB 250 standard specification (some chapters are archived, for example sb250-v5-0-chapter-22-maintenance-and-repair) was not read for this record. Art. 37.5 is stated here only as it limits the improved-repair term; its invoicing rules are not claims of this record.","For Flie: a Ghent work order could carry the date of a City warning and an office-visible due date for the improved repair, and dated photos could document it.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4 (claude-w25-rev-a f1, ATOMICITY, MAJOR); this record holds the improved repair of art. 37.3 and adds the art. 37.5 ex officio repair for works in the blocking period (claude-w25-rev-a f2, claude-w25-rev-b f1) and the art. 59 meaning of working day. Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e5"],"note":"Atomic successor: the improved repair after a City warning (art. 37.3), with the art. 37.5 limit for works in the blocking period."}]}
```

## lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57

- inputSha256: `9f446a986bea87d83e0270dca2e0e25924fff68c017fe570199609d9fbea4be7`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (cited), ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57","kind":"obligation","title":"Ghent NINF regulation, art. 37.4 (definitive repair by the City at the client's cost): where the surface must be repaired because of works by another client, the City may itself order the repair and charge that client in the listed cases (category 1, 2 and specific works in the 5-year blocking period; works in specific materials or pavings for which the City gave reasoned notice that specialised repair must be agreed beforehand; category 3 and urgent works in those two situations once GIPOD and the clients are ready; category 3 and urgent works in the guarantee period of a work with a 5-year blocking period, if workable agreements can be made and improved repair training for utility contractors proves not to work); the client sends a digital confirmation of the order at the latest before the works start; the definitive repair starts within ten working days after the trench works end, extendable with thorough reasons after consultation; only repair work actually delivered is charged, at market prices","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"Als bovenbouw omwille van werken door een andere opdrachtgever hersteld moet worden, dan kan"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"rekenen aan die opdrachtgever in onderstaande gevallen:"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"voor werken of bij de vraag* voor een werk gemotiveerd heeft aangegeven dat er voorafgaand"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"aan de werken afspraken moeten gemaakt worden over gespecialiseerd herstel"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"sperperiodes en zones met specifieke materialen/bestratingen in GIPOD kunnen ingegeven"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"worden, zodra de opdrachtgevers klaar zijn om alle geplande werken van categorie 3 en dringende"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geven en zodra GIPOD beide informatiestromen kan combineren."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"• Bij werken van categorie 3 en bij dringende werken in de waarborgperiode (art. 44) van een werk"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"met een sperperiode van 5 jaar, indien hiervoor werkbare afspraken kunnen gemaakt worden"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"tussen de Stad Gent en de opdrachtgever en indien de verbeterde opleiding tot herstel voor"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"nutsaannemers niet blijkt te werken."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De Stad Gent kan hiervoor een algemeen geldende afspraak maken met opdrachtgevers of kan hierin"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"per werk of per fase van een werk een afspraak maken."},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"Ten laatste voor de start van de werken, verzendt het (nuts)bedrijf/ de opdrachtgever een digitale"},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"bevestiging van de opdracht aan de Stad Gent of aan de aannemer van de Stad Gent. In dit laatste"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geval wordt tegelijkertijd een kopie digitaal overgemaakt aan de Stad Gent."},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De definitieve herstelling wordt binnen tien werkdagen na het beëindigen van de werken in de"},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"sleuf/put gestart. Deze termijn kan mits grondige motivatie (o.a. weersomstandigheden, concreet"},{"id":"e24","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geplande heraanleg openbaar domein, …) en mits overleg worden verlengd."},{"id":"e25","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"Alleen werkelijk geleverde herstelprestaties worden doorgerekend. Het herstel moet gebeuren tegen"},{"id":"e26","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"marktconforme prijzen."},{"id":"e27","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals"},{"id":"e28","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is"},{"id":"e29","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e30","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City of Ghent, which may order the definitive repair; the client (utility company or other client) whose works make the repair necessary, which confirms the order and bears the cost. The start term is worded passively; art. 37.2 refers to definitive repair by the City's contractor in this case.","evidenceIds":["e2","e3","e19","e22","e27","e28"]},"action":{"text":"Where the City chooses to order the definitive repair in a listed case, the client sends a digital confirmation of the order before the works start and bears the cost of the repair actually delivered; the repair starts within the term.","evidenceIds":["e3","e19","e22","e25"]},"conditions":[{"text":"The City may itself order the repair of the surface and charge the costs to the client whose works make it necessary, in these cases: works of category 1, 2 and specific works in the 5-year blocking period; works in specific materials or pavings for which the City stated with reasons, in the general authorisation for works or in the request for a work, that agreements on specialised repair must be made before the works; works of category 3 and urgent works in those two situations, once blocking periods and zones with specific materials can be entered in GIPOD, the clients are ready to enter all planned category 3 and urgent works and GIPOD can combine both information flows; and works of category 3 and urgent works in the guarantee period (art. 44) of a work with a 5-year blocking period, if workable agreements can be made between the City and the client and the improved repair training for utility contractors proves not to work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"The City may make a generally applicable agreement with clients on this, or an agreement per work or per phase of a work.","evidenceIds":["e17","e18"]},{"text":"At the latest before the works start, the utility company or client sends a digital confirmation of the order to the City or to the City's contractor; in the latter case a copy goes digitally to the City at the same time.","evidenceIds":["e19","e20","e21"]},{"text":"Only repair work actually delivered is charged, and the repair must be done at market prices.","evidenceIds":["e25","e26"]}],"exceptions":[{"text":"The ten-working-day start term can be extended with thorough reasons (among others weather or a concretely planned redesign of the public domain) and after consultation.","evidenceIds":["e23","e24"]}],"timing":[{"text":"The definitive repair starts within ten working days after the works in the trench or pit end.","evidenceIds":["e22","e23"]},{"text":"The digital confirmation is sent at the latest before the works start.","evidenceIds":["e19"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e29"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e30"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e22"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The categories, urgent works and specific works are defined in art. 50 (lk-8b58749c-7629-4e66-9b84-b9833325cadf); the blocking period is in art. 5 (lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e). The guarantee period (art. 44) was not analysed. Whether the GIPOD conditions of the third case were met on any date was not verified.","For Flie: a Ghent work order could carry an office note that the City orders the definitive repair and the date the digital confirmation was sent; Flie does not compute costs.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4, as a blind Opus review (claude-w25-rev-a f1, ATOMICITY, MAJOR) found the art. 37.4 City power with its own case list distinct from the client's repair terms; this record holds art. 37.4 and adds the client's digital confirmation and the charging of actual work at market prices. Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e1"],"note":"Atomic successor: art. 37.4 definitive repair ordered by the City at the client's cost (cases, confirmation, start term, charging)."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e5","e9"],"note":"The cases refer to works of category 1, 2 and 3, specific works and urgent works, defined in art. 50, recorded in the target."}]}
```

## lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1

- inputSha256: `dd24f494616815a3b2a8983ec3fbbc708db0fc6da196984e56607f6f42e9a94e`
- dependencyDigests: `{"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff": "32a9ee21177974f06eb3f74cc8ea23f542061b4efe9852940fce4a04543eb0c7", "lk-d39c8926-fd37-4115-8dd6-85eb80850fa5": "6cf593867252caec6cdfb6575e7e4a7117a75feff165349e082ff20b9427e658"}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-3e9e2de9493bbbb6a50c8851 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-98a541db009ed06cb06cfe7a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature heading V1 (from 1 July 2025): placing one or more mobile shelters (art. 1 D, 2° of the Walloon Tourism Code) under cumulative conditions: each shelter has an area of at most 50,00 m², its placing or building needs no significant change of the soil relief, and it stands in a tourist campsite or farm campsite authorised under the Walloon Tourism Code, a caravan site authorised under the decree of 4 March 1991 or a campsite authorised under the decree of the German-speaking Community of 9 May 1994; the acts and works are not in a zone subject to a high flood risk; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b00f5507d8df4d335200e61","quote":"V Structure Le placement d’un ou plusieurs abris mobiles au"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b00f5507d8df4d335200e61","quote":"tourisme, aux conditions cumulatives suivantes :"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"touristique et de a) l’abri mobile a une superficie maximale"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"loisirs de 50,00 m2 ;"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"b) son placement ou sa construction ne"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"nécessite pas de modification sensible du"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"relief du sol ;"},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"- dans un camping touristique ou dans"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"un camping à la ferme autorisé en"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"vertu du Code wallon du Tourisme ;"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"- dans un terrain de caravanage"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"autorisé en vertu du décret du 4"},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"mars 1991 relatif aux conditions"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"- dans un camping autorisé en vertu"},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Communauté germanophone du 9"},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"mai 1994 sur le camping et les"},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e19","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e20","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e21","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e22","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e23","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."}],"actor":{"text":"Anyone placing mobile shelters within the row; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e1","e19"]},"action":{"text":"Within the row's conditions, the acts are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e19","e20","e21","e1"]},"conditions":[{"text":"Placing one or more mobile shelters within the meaning of art. 1 D, 2° of the Walloon Tourism Code, under the following cumulative conditions.","evidenceIds":["e1","e2"]},{"text":"(a) The mobile shelter has an area of at most 50,00 m².","evidenceIds":["e3","e4"]},{"text":"(b) Placing or building it needs no significant change of the soil relief.","evidenceIds":["e5","e6","e7"]},{"text":"(c) It is located in a tourist campsite or farm campsite authorised under the Walloon Tourism Code, in a caravan site authorised under the decree of 4 March 1991 on the operating conditions of caravan sites, or in a campsite authorised under the decree of the Council of the German-speaking Community of 9 May 1994 on camping and campsites.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Situation: the acts and works are not located in a zone subject to a high flood risk.","evidenceIds":["e17","e18"]}],"timing":[{"text":"Heading V1 entered into force on 1 July 2025 (art. 7, para. 2 of the decree of 10 April 2025).","evidenceIds":["e22","e23"]}],"quantities":[{"text":"At most 50,00 m² per mobile shelter.","evidenceIds":["e3","e4"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row. The general paragraphs of art. R.IV.1-1 before the table (for example the works in heritage protection zones that are not exempt) were not analysed for this row.","The column marks do not survive plain text extraction. In a layout extraction (pdftotext -layout) of page 28 of the archived Wallex PDF, read on 24 December 2026, the two marks of row V1 stand under the columns 'Sont exonérés du permis d'urbanisme' and 'Ne requièrent pas l'intervention obligatoire d'un architecte'; this is a reading of the rendered table, not a quotation.","The Walloon Tourism Code, the decree of 4 March 1991 and the German-speaking Community decree of 9 May 1994 were not read for this record. None of this concerns ordinary building work.","LR5 improvement 2026-12-24: split from the compound amendment record lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, where row V1 stood among its conditions (claude-w25-rev-b f1, ATOMICITY, MAJOR); this row record states V1 with its cumulative conditions, flood-zone situation condition and column marks. Quotations re-read against the archived texts.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","evidenceIds":["e1"],"note":"Atomic successor: row V1 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","evidenceIds":["e17"],"note":"The row applies only where the acts and works are not in a zone subject to a high flood risk, defined in definition 16° of art. R.IV.1-1, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-d39c8926-fd37-4115-8dd6-85eb80850fa5","evidenceIds":["e22"],"note":"The row entered into force on 1 July 2025 under art. 7, para. 2 of the decree of 10 April 2025, recorded in the target."}]}
```

## lk-8454870b-254f-41ab-8f90-5be478232d57

- inputSha256: `e167fdac1ad64b5d62bcdfc9608d5cc80c8684f6a4fb246ee2ce5bbf4336a5a0`
- dependencyDigests: `{"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff": "32a9ee21177974f06eb3f74cc8ea23f542061b4efe9852940fce4a04543eb0c7", "lk-d39c8926-fd37-4115-8dd6-85eb80850fa5": "6cf593867252caec6cdfb6575e7e4a7117a75feff165349e082ff20b9427e658"}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-3e9e2de9493bbbb6a50c8851 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-98a541db009ed06cb06cfe7a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (context), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8454870b-254f-41ab-8f90-5be478232d57","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature heading V2 (from 1 July 2025): building a terrace, with or without balustrades, that meets the conditions of art. 249 AGW, para. 1, 3° and para. 2 of the Walloon Tourism Code in a tourist campsite, at ground level and without a significant change of the soil relief within the meaning of art. R.IV.4-3, where the acts and works are not in a zone subject to a high flood risk; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"La construction d’une terrasse avec ou sans"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"balustrades qui respecte les conditions de"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"l’article 249 AGW, alinéa 1er, 3° et alinéa 2 du"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Code wallon du Tourisme dans un camping"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Implantation : au niveau du sol."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Condition : la création ne requiert pas de"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"modification sensible du relief du sol au sens de"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-96b304cae3af762884f18318","quote":"l’article R.IV.4-3."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e13","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e15","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."}],"actor":{"text":"Anyone building such a terrace in a tourist campsite; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e1","e11"]},"action":{"text":"Within the row's conditions, the works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e11","e12","e13","e1"]},"conditions":[{"text":"Building a terrace, with or without balustrades, that meets the conditions of art. 249 AGW, para. 1, 3° and para. 2 of the Walloon Tourism Code, in a tourist campsite.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Situation: the acts and works are not located in a zone subject to a high flood risk.","evidenceIds":["e5","e6"]},{"text":"Siting: at ground level.","evidenceIds":["e7"]},{"text":"Condition: creating it needs no significant change of the soil relief within the meaning of art. R.IV.4-3.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Heading V2 entered into force on 1 July 2025 (art. 7, para. 2 of the decree of 10 April 2025).","evidenceIds":["e14","e15"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row. The general paragraphs of art. R.IV.1-1 before the table (for example the works in heritage protection zones that are not exempt) were not analysed for this row.","The column marks do not survive plain text extraction. In a layout extraction (pdftotext -layout) of page 29 of the archived Wallex PDF, read on 24 December 2026, the two marks of row V2 stand under the columns 'Sont exonérés du permis d'urbanisme' and 'Ne requièrent pas l'intervention obligatoire d'un architecte'; this is a reading of the rendered table, not a quotation.","Art. 249 of the Walloon Tourism Code (regulatory part) and art. R.IV.4-3 were not read for this record. None of this concerns ordinary building work.","LR5 improvement 2026-12-24: split from the compound amendment record lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, where row V2 stood among its conditions (claude-w25-rev-b f1, ATOMICITY, MAJOR); this row record states V2 with its conditions, flood-zone situation condition and column marks. Quotations re-read against the archived texts.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","evidenceIds":["e1"],"note":"Atomic successor: row V2 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","evidenceIds":["e5"],"note":"The row applies only where the acts and works are not in a zone subject to a high flood risk, defined in definition 16° of art. R.IV.1-1, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-d39c8926-fd37-4115-8dd6-85eb80850fa5","evidenceIds":["e14"],"note":"The row entered into force on 1 July 2025 under art. 7, para. 2 of the decree of 10 April 2025, recorded in the target."}]}
```

## lk-a881ccb4-35c4-40cc-923a-174bb6babe71

- inputSha256: `90e983cea1e1c50ca021e6022b5772c259266c31f50b06df75d518bf00854a38`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a881ccb4-35c4-40cc-923a-174bb6babe71","kind":"deadline","title":"Ghent NINF regulation, art. 37.3, para. 1 (definitive repair by the client): the utility company or client starts the definitive repair of the public domain immediately and at the latest within five working days after the works in the trench or pit; the term can be extended with thorough reasons (for example weather) and after consultation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"37.3. Definitief herstel door de opdrachtgever en verplichting tot verbeterd herstel"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of the works.","evidenceIds":["e1","e2"]},"action":{"text":"Start the definitive repair of the public domain within the term.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"The term can be extended with thorough reasons (for example weather) and after consultation.","evidenceIds":["e3","e4"]},{"text":"Where, by way of exception under art. 37.3, para. 1, the client cannot repair definitively at once (within five working days), it repairs provisionally under art. 37.2; in the cases of art. 37.4 the City may itself order the definitive repair at the client's cost.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The definitive repair starts immediately and at the latest within five working days after the works in the trench or pit.","evidenceIds":["e2","e3"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e8"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Where by way of exception the client cannot repair definitively at once, it repairs provisionally under art. 37.2 (lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87); in the cases of art. 37.4 the City may itself order the definitive repair at the client's cost (lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57). The improved repair after a City warning is in lk-3706cf84-71bc-4398-9874-adf8414df3b9.","For Flie: a Ghent work order could carry the date the trench work ended and an office-visible start date for the definitive repair.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4 (claude-w25-rev-a f1, ATOMICITY, MAJOR); this record holds the client's definitive-repair start term of art. 37.3, para. 1, and adds the art. 59 meaning of working day (claude-w25-rev-b f1). Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e2"],"note":"Atomic successor: the client's start term for the definitive repair (art. 37.3, para. 1)."}]}
```

## lk-b0e6473c-ba38-450b-994f-31847bf3324e

- inputSha256: `e06de074dd556632fa638447ff30440bc67ec73b505276ae5ab6f42e2cdf9c1c`
- dependencyDigests: `{"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff": "32a9ee21177974f06eb3f74cc8ea23f542061b4efe9852940fce4a04543eb0c7", "lk-d39c8926-fd37-4115-8dd6-85eb80850fa5": "6cf593867252caec6cdfb6575e7e4a7117a75feff165349e082ff20b9427e658"}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-af2e06d7753d513165101bb0 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0e6473c-ba38-450b-994f-31847bf3324e","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature heading U1 (from 1 July 2025): habitually using land to place one or more mobile installations (art. D.IV.4, para. 1, 15°, b) to create a farm reception area ('aire d'accueil à la ferme', art. 252/1.D of the Walloon Tourism Code), including installing or transforming the utility connections needed to service the land, provided it conforms to the decree and regulatory prescriptions of the sector plan and the acts and works are not in a zone subject to a high flood risk; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"U Utilisation d’un Utiliser habituellement un terrain pour le"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"placement d’une ou plusieurs installations"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"mobiles au sens de l’article D.IV.4, alinéa 1er,"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"15°, b en vue de réaliser une « aire d’accueil à la"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"ferme » au sens de l’article 252/1.D du Code"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"ou la transformation des impétrants nécessaires"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"à la viabilisation du terrain, pour autant qu’elle"},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"soit conforme aux prescriptions décrétales et"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"règlementaires du plan de secteur."},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e13","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e15","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e16","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."}],"actor":{"text":"Anyone who habitually uses land for a farm reception area within the row; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e1","e12"]},"action":{"text":"Within the row's conditions, the acts are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e12","e13","e14","e1"]},"conditions":[{"text":"Habitually using land to place one or more mobile installations within the meaning of art. D.IV.4, para. 1, 15°, b, to create a farm reception area within the meaning of art. 252/1.D of the Walloon Tourism Code, including installing or transforming the utility connections needed to service the land.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},{"text":"The use conforms to the decree and regulatory prescriptions of the sector plan.","evidenceIds":["e7","e8","e9"]},{"text":"Situation: the acts and works are not located in a zone subject to a high flood risk.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Heading U1 entered into force on 1 July 2025 (art. 7, para. 2 of the decree of 10 April 2025).","evidenceIds":["e15","e16"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row. The general paragraphs of art. R.IV.1-1 before the table (for example the works in heritage protection zones that are not exempt) were not analysed for this row.","The column marks do not survive plain text extraction. In a layout extraction (pdftotext -layout) of page 28 of the archived Wallex PDF, read on 24 December 2026, the two marks of row U1 stand under the columns 'Sont exonérés du permis d'urbanisme' and 'Ne requièrent pas l'intervention obligatoire d'un architecte'; this is a reading of the rendered table, not a quotation.","Art. D.IV.4 of the CoDT and art. 252/1.D of the Walloon Tourism Code were not read for this record. None of this concerns ordinary building work.","LR5 improvement 2026-12-24: split from the compound amendment record lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, where row U1 stood among its conditions (claude-w25-rev-b f1, ATOMICITY, MAJOR); this row record states U1 with its conditions, flood-zone situation condition and column marks. Quotations re-read against the archived texts.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","evidenceIds":["e1"],"note":"Atomic successor: row U1 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","evidenceIds":["e10"],"note":"The row applies only where the acts and works are not in a zone subject to a high flood risk, defined in definition 16° of art. R.IV.1-1, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-d39c8926-fd37-4115-8dd6-85eb80850fa5","evidenceIds":["e15"],"note":"The row entered into force on 1 July 2025 under art. 7, para. 2 of the decree of 10 April 2025, recorded in the target."}]}
```

## lk-d39c8926-fd37-4115-8dd6-85eb80850fa5

- inputSha256: `6cf593867252caec6cdfb6575e7e4a7117a75feff165349e082ff20b9427e658`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-9bf0feb03a2be12bbf219053 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context), gazette-2025-04-29-codt-r-iv-1-1/p-52aef291b22cc3abaa5801b3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-0e53278068c0a07add82da94 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-cedef6ce7cf5359ddbe84f52 (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context), walloon-planning-code-codt-regulatory-part-fr/p-4eb7062e9e764f9c68aa0ce1 (context), walloon-planning-code-codt-regulatory-part-fr/p-2cfce0f63a3b626e66afea44 (cited), walloon-planning-code-codt-regulatory-part-fr/p-7bec84aa95e0e1d7c3f6f32d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d39c8926-fd37-4115-8dd6-85eb80850fa5","kind":"amendment","title":"Walloon government decree of 10 April 2025 (Official Gazette 29 April 2025), arts. 1, 4 and 7: art. R.IV.1-1 of the CoDT regulatory part, last amended by the decree of 25 April 2024, is replaced by a new nomenclature of acts, works and installations exempt from planning permit, of limited impact or not requiring an architect; the decree enters into force on 1 May 2025, except headings U1, V1 and V2 of art. 1, which enter into force on 1 July 2025; without prejudice to art. 1, the nomenclature of art. 4 produces effects until 30 June 2025 (its table does not extract, content not read)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"Artikel 1. Artikel R.IV.1-1 van het Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel, laatstelijk"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"Art. 7. Dit besluit treedt in werking op 1 mei 2025."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-0e53278068c0a07add82da94","quote":"Art. 4. Sans préjudice de l’article 1er, la nomenclature qui suit produit ses effets jusqu’au 30 juin 2025 :"},{"id":"e9","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e10","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e11","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-2cfce0f63a3b626e66afea44","quote":"Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025"}],"actor":{"text":"The Walloon government, amending the CoDT regulatory part.","evidenceIds":["e1","e5"]},"action":{"text":"Art. R.IV.1-1, as last amended by the decree of 25 April 2024, is replaced in full by the new text.","evidenceIds":["e1","e2","e5"]},"timing":[{"text":"In force on 1 May 2025.","evidenceIds":["e3","e6"]},{"text":"By derogation, headings U1, V1 and V2 of the new nomenclature in art. 1 enter into force on 1 July 2025.","evidenceIds":["e4","e7"]},{"text":"Art. 4: without prejudice to art. 1, the nomenclature set out in art. 4 produces effects until 30 June 2025; its table does not extract as text from the archived Gazette copy, so its content is not stated here.","evidenceIds":["e8"]},{"text":"The Justel consolidation updated to 12 October 2026 shows the decree of 10 April 2025 as the last Walloon act amending art. R.IV.1-1 (see limitations).","evidenceIds":["e9","e10","e11"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","What headings U1, V1 and V2 cover (read from the Wallex consolidation), with their conditions, flood-zone situation condition and column marks, is stated in their own records: lk-b0e6473c-ba38-450b-994f-31847bf3324e (U1), lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1 (V1) and lk-8454870b-254f-41ab-8f90-5be478232d57 (V2); this record names them only for the commencement derogation of art. 7.","Art. 4 of the decree (p-0e53278068c0a07add82da94) is a transitional rule: without prejudice to art. 1, a nomenclature produces effects until 30 June 2025; its table does not extract from the archived Gazette copy and was not read. Arts. 2 and 3 replace cross-references to nomenclature headings in arts. R.IV.4-3 and R.IV.35-1 (p-e67da76f9a42bee3c95a10b1, p-52aef291b22cc3abaa5801b3), and arts. 5 and 6 repeal arts. 43 and 45, 2° of the decree of 25 April 2024 and amend its art. 152 (p-a8ab4775f2fee0128032e300, p-7941befad215c45d62493969); these consequential changes are not claims of this record. Other transitional rules for pending applications were not found in the passages read.","For Flie: a dated reference for any company-entered note on Walloon permit exemptions; works before 1 May 2025 fall under the earlier text, and from 1 May to 30 June 2025 the art. 4 nomenclature (not read) also produced effects.","Related: lk-e03f1d26-d2d1-4660-a107-abad6710afed (architect exemptions in arts. R.IV.1-1 and R.IV.1-2), which already cites art. 7 for its timing.","Related: lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (envelope, insulation and window rows A1, A3 and A7) and lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06 (road and network rows W1 to W4), new in the follow-up of 10 December 2026.","LR5 improvement 2026-12-24: split from the compound record lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, which a blind Opus review (claude-w25-rev-b f1, ATOMICITY, MAJOR) found joined the amendment and commencement rules with the substantive rows U1, V1 and V2 placed as conditions; this record keeps arts. 1, 4 and 7 with U1, V1 and V2 named only in the commencement derogation, and limitation 0 now records what the Justel consolidation updated to 12 October 2026 shows (claude-w25-rev-a f1, claude-w25-rev-b f2). Quotations re-read against the archived texts.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","evidenceIds":["e1"],"note":"Atomic successor: the replacement of art. R.IV.1-1 (art. 1), the art. 4 transitional nomenclature and the commencement (art. 7)."}]}
```

## lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87

- inputSha256: `05264f41eba396cd479898577bf5abe6a532d973695c6303215c22d8e14bc2eb`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87","kind":"obligation","title":"Ghent NINF regulation, art. 37.2 (provisional repair): the client repairs provisionally where, by way of exception, it cannot repair definitively at once (within five working days), where the definitive repair is carried out by the City's contractor, in the art. 34.1 situations on less nuisance and accessibility or where specific circumstances require it; provisional repair is always carried out by the utility company or client and, where it applies at the end of the work in the trench or pit, within 5 working days after that end (unless reasoned and in special circumstances); for category 1 and 2 trench works and specific works the trench is filled and compacted with sandy soil up to the top of the foundation, with small-scale materials, lean concrete or asphalt on top at paving level","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"gemotiveerd en mits bijzondere omstandigheden)."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever."},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of the works (the utility company or other client, opdrachtgever).","evidenceIds":["e1","e5"]},"action":{"text":"Carry out a provisional repair of the public domain where art. 37.2 requires it, within the set term and by the set method.","evidenceIds":["e1","e6","e7","e12"]},"conditions":[{"text":"Provisional repair applies where the client, by way of exception (art. 37.3, para. 1), cannot repair definitively at once (within five working days), or where the definitive repair is carried out by the City's contractor.","evidenceIds":["e1","e2","e3"]},{"text":"The client also repairs provisionally in the situations of art. 34.1 on less nuisance and accessibility, or where specific circumstances require it.","evidenceIds":["e3","e4"]},{"text":"Provisional repair is always carried out by the utility company or client.","evidenceIds":["e5"]},{"text":"For trench works of category 1 and 2 and specific works, the provisional repair is filled and compacted with sandy soil (reused or supplied) from the bottom to the top of the foundation, with small-scale materials, lean concrete or asphalt on top at the level of the paving; the City may always make specific arrangements with the client on the methods.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Where the City is not the client of the definitive repair, it may set conditions on the term between provisional and definitive repair; the period between provisional repair ordered by the client and definitive repair by the City's contractor is set in art. 37.4.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The 5-working-day term does not apply where a departure is reasoned and there are special circumstances.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Where provisional repair applies at the end of the work in the trench or pit, it is carried out within 5 working days after that end.","evidenceIds":["e6","e7"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e16"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e17"]}],"quantities":[{"text":"5 working days.","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 (less nuisance and accessibility) was not analysed for this record; which situations it covers is not stated here. The categories of works and specific works are defined in art. 50 (lk-8b58749c-7629-4e66-9b84-b9833325cadf); working hours on working days are in lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75.","For Flie: a Ghent work order could carry the date the trench work ended and an office-visible due date for the provisional repair; Flie does not decide whether provisional repair applies.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4, which two blind Opus reviews (claude-w25-rev-a f1, ATOMICITY, MAJOR) found joined independent repair terms with different triggers; this record holds art. 37.2 and adds the cases in which provisional repair applies (claude-w25-rev-a f3) and the art. 59 meaning of working day (claude-w25-rev-b f1). Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e5"],"note":"Atomic successor: the art. 37.2 provisional repair (when it applies, by whom, its 5-working-day term and method)."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e12"],"note":"The method rule applies to 'sleufwerken categorie 1 en 2 en specifieke werken'; the categories and specific works are defined in art. 50, recorded in the target."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-cce4afbed54507ca931e0766 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
opdrachtgever is tevens verantwoordelijk voor het resultaat van het herstel naast de sleuf (30 cm
links van de sleuf en 30 cm rechts van de sleuf). Bij monoliete verhardingen gebeurt de herstelling
zoals bepaald in het SB 250.
Als de Stad Gent een werk toelaat in de sperperiode van 5 jaar, dan kan ze bijkomende voorwaarden
opleggen over het herstel om te vermijden dat het herstel in de bovenbouw zichtbaar is. De Stad
Gent schrijft deze voorwaarde in, in haar antwoord*** op de vraag* voor het werk.
Reglement over infrastructuur- en nutswerken in Gent - pag 35 van 56
Herstel van werken categorie 3, in opdracht van het nutsbedrijf of derde opdrachtgever (andere dan
de Stad Gent), mag alleen nog uitgevoerd worden door personen met een geldig certificaat van de
opleiding ‘herstel standaardbestrating puntwerken’.
37.2. Voorlopige herstelling
De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet
onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt
uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals
bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke
omstandigheden.
De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever.
Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het
voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij
gemotiveerd en mits bijzondere omstandigheden).
```

### ghent-infrastructure-works-regulation-2021 p-9de581a0ae088f528ecc8275 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel.
Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig
herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is
bepaald in art. 37.4.
Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en
verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant
tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op
hetzelfde niveau van de bestrating. In verband met de uitvoeringsmethoden van voorlopig herstel
kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever.
37.3. Definitief herstel door de opdrachtgever en verplichting tot verbeterd herstel
Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein
onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen
kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden
verlengd.
De Stad Gent kan bij elk werk dat slecht hersteld is de opdrachtgever verplichten om het herstel te
verbeteren of te herdoen
Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan
de opdrachtgever. Dit geldt tevens als formele ingebrekestelling.
Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij
anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de
```

### ghent-infrastructure-works-regulation-2021 p-7838b0f4d7fb1ee176e188a5 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
opdrachtgever afwijking van deze termijn aanvragen.
Ter controle kan de Stad Gent proeven zoals voorzien in het SB 250 eisen ten laste van de
opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt
er ter plaatse gegaan.
Als het ‘verbeterd’ herstel door de opdrachtgever opnieuw slecht is uitgevoerd of als het
nieuwe/verbeterde herstel niet is uitgevoerd binnen de door de Stad Gent opgelegde termijn, dan
kan de Stad Gent de opdrachtgever opnieuw verplichten tot verbeterd herstel volgens de procedure
zoals beschreven in dit artikel. Dan kan de Stad Gent er ook voor kiezen om ambtshalve te herstellen
ten laste van de opdrachtgever zoals beschreven in art. 37.5.
Reglement over infrastructuur- en nutswerken in Gent - pag 36 van 56
37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever
Als bovenbouw omwille van werken door een andere opdrachtgever hersteld moet worden, dan kan
de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te
rekenen aan die opdrachtgever in onderstaande gevallen:
• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar
• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating
voor werken of bij de vraag* voor een werk gemotiveerd heeft aangegeven dat er voorafgaand
aan de werken afspraken moeten gemaakt worden over gespecialiseerd herstel
• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra
sperperiodes en zones met specifieke materialen/bestratingen in GIPOD kunnen ingegeven
```

### ghent-infrastructure-works-regulation-2021 p-71ba7e7ffb082b70e2ef16be (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71)

```text
worden, zodra de opdrachtgevers klaar zijn om alle geplande werken van categorie 3 en dringende
werken (indien deze dringende werken in de toekomst zouden ingegeven worden in GIPOD) in te
geven en zodra GIPOD beide informatiestromen kan combineren.
• Bij werken van categorie 3 en bij dringende werken in de waarborgperiode (art. 44) van een werk
met een sperperiode van 5 jaar, indien hiervoor werkbare afspraken kunnen gemaakt worden
tussen de Stad Gent en de opdrachtgever en indien de verbeterde opleiding tot herstel voor
nutsaannemers niet blijkt te werken.
De Stad Gent kan hiervoor een algemeen geldende afspraak maken met opdrachtgevers of kan hierin
per werk of per fase van een werk een afspraak maken.
Ten laatste voor de start van de werken, verzendt het (nuts)bedrijf/ de opdrachtgever een digitale
bevestiging van de opdracht aan de Stad Gent of aan de aannemer van de Stad Gent. In dit laatste
geval wordt tegelijkertijd een kopie digitaal overgemaakt aan de Stad Gent.
De definitieve herstelling wordt binnen tien werkdagen na het beëindigen van de werken in de
sleuf/put gestart. Deze termijn kan mits grondige motivatie (o.a. weersomstandigheden, concreet
geplande heraanleg openbaar domein, …) en mits overleg worden verlengd.
Alleen werkelijk geleverde herstelprestaties worden doorgerekend. Het herstel moet gebeuren tegen
marktconforme prijzen.
37.5. Ambtshalve definitief herstel door de Stad Gent
De Stad Gent kan elk werk dat is uitgevoerd in de sperperiode en dat slecht hersteld is onmiddellijk
ambtshalve laten herstellen op kosten van de opdrachtgever verantwoordelijk voor het slechte
```

### ghent-infrastructure-works-regulation-2021 p-6a5946ba62e3cd1bf8af7a09 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
herstel. De kosten zijn inclusief administratieve en personeelskosten.
De Stad Gent kan ambtshalve herstel starten op de eerstvolgende werkdag na het verwittigen van de
opdrachtgever die verantwoordelijk is voor het slechte herstel. Als herstel nodig is omwille van acute
veiligheidsredenen, dan kan dit onmiddellijk.
De Stad Gent stuurt bewijsmateriaal (beeldmateriaal) naar de opdrachtgever van het slecht herstelde
werk.
De Stad Gent factureert de kosten (inclusief administratieve en personeelskosten) door aan de
opdrachtgever verantwoordelijk voor het slecht herstelde werk of de aannemer die herstelt richt de
factuur rechtstreeks aan die opdrachtgever.
Buiten de sperperiode van werken geeft de Stad Gent de opdrachtgever die verantwoordelijk is voor
slecht herstel steeds de kans om verbeterd herstel af te dwingen bij haar uitvoerder zoals beschreven
in art. 37.3.
Reglement over infrastructuur- en nutswerken in Gent - pag 37 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28c65a554e44af7eabfbf693 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9)

```text
Artikel 38. Stockage
Interpretatieve nota Stad Gent
De werfzone mag niet gebruikt worden voor het parkeren van personenvoertuigen. Het stallen van werfwagens
(lichte vrachtwagens of vrachtwagens) binnen de werfzone kan enkel indien dit noodzakelijk is voor de
uitvoering van de werken en voor zover dit conform is met de verleende vergunning. Zoniet moet er reglementair
geparkeerd worden op een andere plaats.
Stockage wordt ten laatste vijf werkdagen na het uitvoeren van het herstel van de werken beëindigd.
Materialen voor de werken (zoals buizen, kabels,…), niet ingeschreven voertuigen, toestellen e.d.
mogen slechts op het openbaar domein gestockeerd worden in de zones zoals aangegeven in het
geldige signalisatieplan.
De materialen worden op een veilige plaats gestapeld in afwachting van hergebruik of wegname.
Deze plaats wordt bepaald in overleg met de contactpersoon van de Stad Gent of de politie.
De stockage kan ten vroegste vijf werkdagen voor de aanvang van de werken beginnen, tenzij anders
afgesproken. De stockage (inclusief alle vuilnis, aarde, resten van materialen enz.) wordt beëindigd
vijf werkdagen na het uitvoeren van het herstel van de werken. Deze termijn kan mits toelating van
de politie of de contactpersoon van de Stad Gent verlengd worden. De stockage wordt beveiligd en
gesignaleerd conform de toelating afgeleverd door de politie of de contactpersoon van de Stad Gent.
Bij langdurig stilleggen van de werken (na 1 maand stilstand) wordt de stockage onmiddellijk
verwijderd van het openbaar domein, tenzij anders afgesproken en voor zover in overeenstemming
met de signalisatievergunning (indien van toepassing).
```

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 58. Werk
1. het aanvoeren en stockeren van materialen, niet-ingeschreven voertuigen, toestellen en
dergelijke meer, op of over het openbaar domein;
2. het aanleggen, verwijderen, uitbreiden, verplaatsen, vernieuwen, herstellen en/of onderhouden
van (nuts)voorzieningen (inclusief overkoppelingen, (huis)aansluitingen) en (gemeentelijke)
infrastructuurwerken, in, op, onder of over het openbaar domein
3. het verwijderen van alle vuilnis, aarde, resten van materialen en dergelijke meer, naar aanleiding
van de werken, van de werf en van het openbaar domein.
```

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 60. Bijlage met relevante wetgeving – leidraden
Standaardbestek 250 voor de wegenbouw : http://wegenenverkeer.be/documenten
Vademecum voetgangersvoorzieningen : http://wegenenverkeer.be/documenten/vademecum-
voetgangersvoorzieningen
Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare domein
https://wegenenverkeer.be/sites/awv/files/docs/MOW_MIN_2010_02_bis%5B1%5D.pdf (vermeld
in art. 15 en 28)
B.Vl.Reg. 08.01.2016 houdende goedkeuring van het technisch reglement voor de distributie van gas
in het Vlaamse Gewest (TRDG), B.S., 07.04.2016 Inforum 299682 (http://www.vreg.be/nl/technische-
reglementen):
Reglement over infrastructuur- en nutswerken in Gent - pag 46 van 56
“Art. III.3.3.23. Na goedkeuring van de offerte voor een eenvoudige aansluiting spreken de
aanvrager en de aardgasdistributienetbeheerder een uitvoeringsdatum af, waarbij de aanvrager
kan eisen dat de uitvoering gebeurt binnen vijftien werkdagen na de betaling. Enkel in
uitzonderlijke omstandigheden en na motivatie, kan de aardgasdistributienetbeheerder van die
termijn afwijken. (…)
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-75986075d44efe85382a5c99 (context by lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87)

```text
Artikel 37. Opbraak en herstel
Aanvullende bepaling Stad Gent
Wegmarkeringen moeten steeds hersteld worden in hun oorspronkelijke staat en kleur, tenzij anders bepaald
door de Stad Gent.
37.1. Algemeen
De werken worden uitgevoerd overeenkomstig het SB 250.
Het (nuts)bedrijf / de opdrachtgever herstelt de werkzone volgens de regels van de kunst en met
oorspronkelijke materialen. Alleen onbeschadigde materialen mogen hergebruikt worden.
Verhardingen in herbruikbare materialen ( tegels, straatstenen, ...) alsook aanhorigheden van de
wegen (boordstenen, rioolkolken, deksels, straatgoten, trottoirbanden...) worden zeer omzichtig
opgebroken, gereinigd en gesorteerd.
Als de sleuf zich juist naast de boordsteen bevindt en de boordsteen komt vrij te staan, dan kan de
Stad Gent verplichten dat het (nuts)bedrijf / de opdrachtgever deze opnieuw plaatst waarbij de
straatgoten en trottoirbanden voor het herplaatsen volledig gezuiverd worden.
Verhardingen in beton en bitumineuze verhardingen worden steeds over de volledige dikte ingezaagd
alvorens te worden opgebroken. Bitumineuze verhardingen mogen niet hergebruikt worden, ook niet
voor tijdelijk herstel. Het herplaatsen van uitgesneden asfaltplakken of gebruik van koud asfalt is niet
toegestaan.
Bij plaatsing van een leiding in het fiets- en/of voetpad (met uitzondering van monoliete
verhardingen) gebeurt de herstelling over een breedte gelijk aan de sleufbreedte. Het nutsbedrijf /
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7239f1abcd0bd6ab4f3e6465 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-b0e6473c-ba38-450b-994f-31847bf3324e)

```text
provenant des travaux de curage d’un
cours d’eau.
U Utilisation d’un Utiliser habituellement un terrain pour le
terrain pour placement d’une ou plusieurs installations
dépôts et mobiles au sens de l’article D.IV.4, alinéa 1er,
installations 15°, b en vue de réaliser une « aire d’accueil à la
mobiles ferme » au sens de l’article 252/1.D du Code
wallon du Tourisme, en ce compris l’installation
ou la transformation des impétrants nécessaires
1 x x
à la viabilisation du terrain, pour autant qu’elle
soit conforme aux prescriptions décrétales et
règlementaires du plan de secteur.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Utiliser habituellement un terrain pour :
a) le dépôt d’un ou plusieurs véhicules
usagés, de mitrailles, de matériaux ou de
déchets ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8b00f5507d8df4d335200e61 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-b0e6473c-ba38-450b-994f-31847bf3324e)

```text
le placement d’une ou plusieurs installations
mobiles, telles que roulottes, caravanes,
2 véhicules désaffectés et tentes, à l’exception x x
des installations mobiles autorisées par une
autorisation visée par le Code wallon du
tourisme, le décret du 4 mars 1991 relatif aux
conditions d’exploitation des terrains de
caravanage ou le décret de la Communauté
germanophone du 9 mai 1994.
V Structure Le placement d’un ou plusieurs abris mobiles au
destinée à 1 sens de l’article 1er D, 2° du Code wallon du x x
l’hébergement tourisme, aux conditions cumulatives suivantes :
91
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-3e9e2de9493bbbb6a50c8851 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57)

```text
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
touristique et de a) l’abri mobile a une superficie maximale
loisirs de 50,00 m2 ;
b) son placement ou sa construction ne
nécessite pas de modification sensible du
relief du sol ;
c) il est situé :
- dans un camping touristique ou dans
un camping à la ferme autorisé en
vertu du Code wallon du Tourisme ;
- dans un terrain de caravanage
autorisé en vertu du décret du 4
mars 1991 relatif aux conditions
d’exploitation des terrains de
caravanage ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-98a541db009ed06cb06cfe7a (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57)

```text
- dans un camping autorisé en vertu
du décret du Conseil de la
Communauté germanophone du 9
mai 1994 sur le camping et les
terrains de camping.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
La construction d’une terrasse avec ou sans
balustrades qui respecte les conditions de
l’article 249 AGW, alinéa 1er, 3° et alinéa 2 du
Code wallon du Tourisme dans un camping
touristique.
Situation :
2 x x
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Implantation : au niveau du sol.
Condition : la création ne requiert pas de
modification sensible du relief du sol au sens de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-96b304cae3af762884f18318 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57)

```text
l’article R.IV.4-3.
La construction de cabanes en bois ou le
3 placement de tentes, tipis, yourtes et bulles en x x
zone forestière.
L’enlèvement ou la démolition des
hébergements touristiques ou de loisirs, de
4 terrasses visés aux points 1 à 3 pour autant que x x
les déchets provenant de la démolition ou de
l’enlèvement soient évacués.
92
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Vu l’avis 77.420/4 du Conseil d’État, donné le 19 février 2025, en application de l’article 84, § 1er, alinéa 1er, 2°, des
lois sur le Conseil d’État, coordonnées le 12 janvier 1973 ;
Considérant le règlement (UE) 2022/2577 du Conseil du 22 décembre 2022 établissant un cadre en vue d’accélérer
le déploiement des énergies renouvelables ;
Considérant la directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2033 modifiant la
directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de
l’énergie produite à partir de sources renouvelables, et abrogeant la directive (UE) 2015/652 du Conseil ;
Considérant le décret du 29 avril 2024 relatif à l’accélération du déploiement des énergies renouvelables ;
Considérant l’arrêté du Gouvernement wallon du 15 février 2024 remplaçant la partie règlementaire du Code
wallon du Patrimoine et portant des dispositions diverses ;
Considérant l’arrêté du Gouvernement wallon du 23 juillet 2024 reportant l’entrée en vigueur des articles 43 et 45,
2°, ainsi que de certaines annexes de l’arrêté du Gouvernement wallon du 25 avril 2024 modifiant le Code du
développement territorial, partie règlementaire et abrogeant diverses dispositions en la matière ;
Considérant l’avis du Groupe transversal Inondation, donné le 28 novembre 2024 ;
Sur la proposition du Ministre du Territoire ;
Après délibération,
Arrête :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu
par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :
« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent
pas le concours obligatoire d’un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d’urbanisme ;
2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l’intervention obligatoire d’un architecte.
Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :
1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et
qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un
bien repris pastillé à l’inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit
patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :
1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;
2° de l’avis préalable obligatoire du fonctionnaire délégué visé
```

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation
des sols ou au guide régional d’urbanisme ;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45481
3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif
à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes
et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou
d’un site d’antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de
transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution
et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques
nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des
armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de
télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,
de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des
oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est
```

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 8. Le Ministre qui a l’aménagement du territoire dans ses attributions est chargé de l’exécution du présent
arrêté.
Namur, le 10 avril 2025.
Pour le Gouvernement :
Le Ministre-Président et Ministre du Budget, des Finances, de la Recherche et du Bien-être animal,
A. DOLIMONT
Le Ministre du Territoire, des Infrastructures, de la Mobilité et des Pouvoirs locaux,
F. DESQUESNES
VERTALING
WAALSE OVERHEIDSDIENST
[C − 2025/003388]
10 APRIL 2025. — Besluit van de Waalse Regering ter vervanging van artikel R.IV.1-1 van hetWaalse Wetboek
van Ruimtelijke Ontwikkeling - Reglementair deel
De Waalse Regering,
Gelet op het Wetboek van Ruimtelijke Ontwikkeling, artikel D.IV.1, laatst gewijzigd bij het decreet van
13 december 2023;
Gelet op het Waalse Wetboek van Ruimtelijke Ontwikkeling (Reglementair deel);
Gelet op het rapport van 20 september 2024, opgemaakt overeenkomstig artikel 3, 2°, van het decreet van
11 april 2014 houdende uitvoering van de resoluties van de Vrouwenconferentie van de Verenigde Naties die
in september 1995 in Peking heeft plaatsgehad en tot integratie van de genderdimensie in het geheel van de
```

### gazette-2025-04-29-codt-r-iv-1-1 p-c2298017ea6abf5f29bb7946 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 6. In artikel 152 van hetzelfde besluit van 25 april 2024, zoals gewijzigd bij het besluit van de Waalse Regering
van 23 juli 2024, worden de volgende wijzigingen aangebracht:
1° in het tweede lid, worden de woorden ″43, 1° tot 26°, a), 45, 2°″ opgeheven;
2° in het tweede lid, wordt de zin ″Het laatste lid van artikel 43, waarbij een rubriek ″Z/1″, ″Handelszaken″ wordt
ingevoegd, treedt in werking op 1 augustus 2024.″ opgeheven.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-e0ab354a5fdcc528aa76cd8e (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 7. Dit besluit treedt in werking op 1 mei 2025.
In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-aab43ae710ad9822d18b9a88 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 8. De Minister van Ruimtelijke Ordening is belast met de uitvoering van dit besluit.
Namen, 10 april 2025.
Voor de Regering:
De Minister-President en Minister van Begroting, Financiën, Onderzoek en Dierenwelzijn,
A. DOLIMONT
De Minister van Ruimtelijk Beleid, Infrastructuren, Mobiliteit en Plaatselijke Besturen,
F. DESQUESNES
AUTRES ARRETES — ANDERE BESLUITEN
SERVICE PUBLIC FEDERAL MOBILITE ET TRANSPORTS FEDERALE OVERHEIDSDIENST MOBILITEIT EN VERVOER
[C − 2025/003011] [C − 2025/003011]
8 AVRIL 2025. — Arrêté ministériel relatif à l’agrément d’un centre 8 APRIL 2025. — Ministerieel besluit betreffende de erkenning
d’examens pratiques dans le cadre de la navigation de plaisance van een praktijktestcentrum in het kader van de pleziervaart
La Ministre de la mer du Nord et Le Ministre de la Mobilite, De Minister van Noordzee en de Minister van Mobiliteit,
Vu le Code belge de la Navigation, l’article 5.2.2.6 ; Gelet op het Belgisch Scheepvaartwetboek, artikel 5.2.2.6;
Vu l’arrêté royal du 28 juin 2019 relatif à la navigation de plaisance, Gelet op het koninklijk besluit van 28 juni 2019 betreffende de
l’article 4.17 ; pleziervaart, artikel 4.17;
Considérant que le demandeur remplit toutes les conditions prévues Overwegende dat de aanvrager voldoet aan alle voorwaarden
aux articles 4.17 à 4.19 de l’arrêté royal du 28 juin 2019 relatif à la bepaald in de artikelen 4.17 tot en met 4.19 van het koninklijk besluit
navigation de plaisance, van 28 juni 2019 betreffende de pleziervaart,
Arrêtent : Besluiten:
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-00a06159517ec6b08d0fb67b (context by lk-8454870b-254f-41ab-8f90-5be478232d57)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
Actes et travaux Pour autant qu'il n'y ait pas d'élargissement de
sur le domaine l'assiette des voiries, le renouvellement des
public de la fondations et du revêtement des voiries,
voirie, des voies bermes, bordures, trottoirs, îlots et places
ferrées et des 1 publiques, à l'exception des changements de x x
cours d’eau revêtements constitués de pierres naturelles et,
pour les places publiques, pour autant que les
actes et travaux n’augmentent pas la superficie
des revêtements en matériau imperméable.
La pose, le renouvellement, le déplacement ou
l'enlèvement des éléments accessoires tels que
2 les radars, parapets, les glissières et bordures de x x
sécurité, à l'exception des murs de soutènement
et des écrans anti-bruits.
L'installation, le déplacement, la transformation
ou l'extension des réseaux de fluides, d’une
pression inférieure ou égale à 20 bars pour le
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-af2e06d7753d513165101bb0 (context by lk-b0e6473c-ba38-450b-994f-31847bf3324e)

```text
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
d’une construction ou d’une installation dûment
autorisée.
Pour la mise en œuvre d’un programme
d’action sur les rivières par une approche
intégrée et sectorisée visé à l’article D. 33/3 du
Livre II du Code de l’environnement,
constituant le Code de l’eau, qui concerne :
3 x x
a) les travaux de remblais ou de déblais
n’excédant pas 50 centimètres ;
b) le dépôt et l’étalement des produits
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9bf0feb03a2be12bbf219053 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
§ 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Gelet op Verordening (EU) 2022/2577 van de Raad van 22 december 2022 tot vaststelling van een kader om de inzet
van hernieuwbare energie te versnellen;
Gelet op de Richlijn (EU) 2023/2413 van het Europees Parlement en de Raad van 18 oktober 2033 tot wijziging van
Richtlijn (EU) 2018/2001, Verordening (EU) 2018/1999 en Richtlijn 98/70/EG wat de bevordering van energie uit
hernieuwbare bronnen betreft, en tot intrekking van Richtlijn (EU) 2015/652 van de Raad;
Gelet op het decreet van 29 april 2024 betreffende het versneld uitrollen van hernieuwbare energiebronnen;
Gelet op het besluit van de Waalse Regering van 15 februari 2024 ter vervanging van het reglementair gedeelte van
het Waalse Erfgoedwetboek en houdende diverse bepalingen;
Gelet op het besluit van de Waalse Regering van 23 juli 2024 tot uitstel van de inwerkingtreding van de artikelen 43
en 45, 2°, alsook van bepaalde bijlagen bij het besluit van de Waalse Regering van 25 april 2024 tot wijziging van het
Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel en tot opheffing van diverse bepalingen ter zake
Gelet op het advies van de Overkoepelende Groep Overstromingen, uitgebracht op 28 november 2024;
Op de voordracht van de Minister van Ruimtelijk Beleid;
Na beraadslaging,
Besluit:
```

### gazette-2025-04-29-codt-r-iv-1-1 p-db7958dccc94889f3bb6142e (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Artikel 1. Artikel R.IV.1-1 van het Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel, laatstelijk
gewijzigd bij het besluit van de Waalse Regering van 25 april 2024, wordt vervangen door wat volgt:
″Art. R.IV.1-1. Handelingen, werken en installaties vrijgesteld van de stedenbouwkundige vergunning, met een
beperkte impact of die de verplichte medewerking van een architect niet vereisen.
Volgende nomenclatuur bepaalt de handelingen, werken en installaties die:
1° vrijgesteld worden van een stedenbouwkundige vergunning;
2° een beperkte impact hebben in de zin van de artikelen D.IV.16 en D.IV.48;
3° niet de verplichte tussenkomst van een architect vereisen.
Van een stedenbouwkundige vergunning worden niet vrijgesteld, de handelingen en werken die betrekking
hebben op:
1° de wijziging van de bouwschil van een gebouw, van een bouwwerk of van een installatie, de uitbreiding,
vernietiging of sloop ervan en de bouw of herbouw van een veranda of van een bijgebouw en die zich bevinden in een
beschermingszone in de zin van artikel D.3, 45°, van het Waalse Ergoedwetboek;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45521
2° de wijziging van de bouwschil van een gebouw, van een bouwwerk of een van installatie, de uitbreiding,
vernietiging of sloop ervan en de bouw of herbouw van een veranda of van een bijgebouw van een goed opgenomen
met stippen in de gewestelijke inventaris van het erfgoed;
3° de wijziging, de vernietiging, de sloop of de verplaatsing van een onroerend goed dat tot het klein
volkspatrimonium behoort en dat in aanmerking komt of is gekomen voor de financiële tegemoetkoming van het
Gewest.″;
```

### gazette-2025-04-29-codt-r-iv-1-1 p-10683a9cccc0438d9f27f8ff (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Overeenkomstig het decreetgevend deel van het Wetboek doen de handelingen en werken met een beperkte
impact geen afbreuk aan:
1° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld in artikel D.IV.17 ;
2° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld
a) in artikel D.IV.16, eerste lid, 2°, indien de aanvraag een afwijking inhoudt;
b) in artikel D.IV.16, eerste de lid, 3°, wanneer de aanvraag één of meerdere afwijkingen inhoudt ten opzichte van
de bodembestemmingskaart of de gewestelijke handleiding voor stedenbouw″;
3° het facultatief voorafgaand advies van de gedelegeerde ambtenaar indien het gemeentecollege hierom vraagt.
De handelingen en werken die zijn vrijgesteld van vergunningen doen geen afbreuk aan de toepassing van het
decreet van 28 november 2013 betreffende de energieprestatie van gebouwen en zijn uitvoeringsbesluiten overeen-
komstig de bepalingen van dit decreet;
In de zin van deze nomenclatuur wordt verstaan onder :
1° technische kast : kast, geplaatst in de nabijheid van een telecommunicatieantenne of een locatie voor
telecommunicatieantennes en waarin de nodige technische elementen geplaatst zijn voor de goede werking van een
telecommunicatieantenne of een locatie voor telecommunicatieantennes, zoals elektriciteitsdistributie, noodbatterijen,
transmissie-elementen en koelsystemen, met inbegrip van het steunelement; kasten voor het transport, de distributie
en de particuliere aansluiting van elektriciteit en gas, waarin de technische elementen zijn ondergebracht die nodig zijn
voor de goede werking van deze installaties, zoals gasverbindingskasten, laag- en middenspanningskasten voor het
aansluiten of afsluiten van elektriciteit, telecommunicatiekasten, laad- en losstations voor elektriciteit en gas;
2° grondinneming : het oppervlak dat overeenkomt met de verticale projectie op de grond, berekend van de
```

### gazette-2025-04-29-codt-r-iv-1-1 p-52aef291b22cc3abaa5801b3 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 3. Dans l’article R.IV.35-1 du même Code, les mots :
- « A4 » sont remplacés à chaque fois par les mots « A6 » ;
- « A5 » sont remplacés à chaque fois par les mots « A3 » ;
- « A9 » sont remplacés à chaque fois par les mots « A10 » ;
- « A11 » sont remplacés à chaque fois par les mots « A12 » ;
- « F2 » sont remplacés à chaque fois par les mots « F3 » ;
- « J6 » sont remplacés à chaque fois par les mots « J8 » ;
- « L2 » sont remplacés à chaque fois par les mots « L4 » ;
- « Y14 » sont remplacés à chaque fois par les mots « Y16 ».
Dans le même article, les mots « - le placement d’un appareil de conditionnement d’air dans les conditions visées
à l’article R.IV.1-1, B 7 ; » sont abrogés.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-0e53278068c0a07add82da94 (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. 4. Sans préjudice de l’article 1er, la nomenclature qui suit produit ses effets jusqu’au 30 juin 2025 :
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45519
50
6 "7
08
0
/'9*;(0/*&-1#$%)1
0

0
0
./)01#$*,2(301
9$*)0-&:-)0*/)1
#$%&'()*+,-0
8
<="<0

!"
0
4"!"0
```

### gazette-2025-04-29-codt-r-iv-1-1 p-cedef6ce7cf5359ddbe84f52 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
0 1253349569763389596 6766 0 4528357298923853456
0
C35486D9E344F436 63488968646
GHIJKLKMNOPQRMKOSROGHRTUKRVTOUMTNIHHINUSMTO
LSWUHKTOIROTKMTOPKOHQIVNUJHKOXYZ[Y\]OIHUM^IO_KV]O
`abc6E646 46d4689548646e6IUVKOPQIJJRKUHOfOHIO
?0*9*+(0*/)1 #$%)1 g 48F46hOIROTKMTOPKOHQIVNUJHKOijik_YXOPROlSPKO

8"0 
0 6963869d56ng8F9
m9 85F4c6462KOJSLGVUTOHQUMTNIHHINUSMO
>0
@
0 0B0 fOHIOoUIWUHUTINUSMO3PRON6dK4VV5I6UF
M]O
G
389356245598456 6
SRVOIRNIMNOpRQKHHKO 6 6
"
8448"
```

### walloon-planning-code-codt-regulatory-part-fr p-f952b1e481a4bb2b78a3091a (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Banque de données Justel
Dossier numéro : 2016122250
Haut de la page
Haut de la page
```

### walloon-planning-code-codt-regulatory-part-fr p-ff44a6af6ee89c51aaa36904 (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Titre
2017A70033
22 DECEMBRE 2016. - Code wallon du développement territorial - Partie règlementaire(NOTE : Consultation des versions antérieures à partir du 03-04-2017 et mise à jour au 12-10-2026)
Source: Service public de Wallonie
Publication: 3 avril 2017
Numéro: 2017A70033
page: 47208
Dossier numéro: 2016-12-22/50
Entrée en vigueur : 1 juin 2017
33 versions archivées
24 arrêtés d'exécution
```

### walloon-planning-code-codt-regulatory-part-fr p-56e578bbbfaf18d896967136 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Table des matières
```

### walloon-planning-code-codt-regulatory-part-fr p-45053659d0e8a837dfd01550 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. R.IV.1-1.[1 Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme ;
2° sont d'impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
Ne sont pas exonérés du permis d'urbanisme les actes et travaux qui visent la :
1° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe et qui se situent dans une zone de protection au sens de l'article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe d'un bien repris pastillé à l'inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d'un bien immobilier qui relève du petit patrimoine populaire et qui bénéficie ou qui a bénéficié de l'intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme du fonctionnaire délégué visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire du fonctionnaire délégué visé
a) à l'article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l'article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif du fonctionnaire délégué s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
```

### walloon-planning-code-codt-regulatory-part-fr p-ef1159c30b54c887428bef6a (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
4° espace de cours et jardins : l'espace au sol à vocation d'agrément lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué : a) soit, d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu ; b) soit, d'un jardin qui est l'espace végétalisé ; c) soit, d'une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes de télécommunications ou d'installations de télédistribution, de fibre optique, de transport et de distribution d'électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les concentrateurs, l'éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l'égouttage interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d'abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le transport et la distribution d'eau potable, d'électricité ou de gaz naturel ou pour l'épuration des eaux ;
11° unité fonctionnelle : un ensemble d'éléments qui sont situés à proximité l'un de l'autre et qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement, contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d'un volume isolé, situé sur la même propriété que le bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu'une véranda et qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture. " ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible puissance, de taille réduite et de portée limitée, comprenant différents éléments tels qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne, des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de communications électroniques public, qui peut être équipé d'une ou plusieurs antennes à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il s'agisse d'un réseau mobile ou fixe ;
15° zone d'actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d'inondation : la zone d'actes et travaux est située en tout ou en partie dans une zone d'aléa élevé par débordement de cours d'eau ou axe d'aléa élevé par ruissellement concentré identifié dans la cartographie de l'aléa d'inondation adoptée par l'autorité de bassin en application de l'article D.53-2 du livre II du Code de l'environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l'article 2.15.3 du Code de la route.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)
".]1
----------
(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>
```

### walloon-planning-code-codt-regulatory-part-fr p-cc2f3631fa45e2e0dcd6ad0e (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Art. R.IV.1-1_COMMUNAUTE_GERMANOPHONE.
Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme;
2° sont d'impact limité au sens des articles D.IV.15 et D.IV.48;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
[3 ...]3
[1 [3 ...]3]1
[2 Les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme [3 du Gouvernement]3 visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire [3 du Gouvernement]3 visé à l'article D.IV.16, alinéa 1er, 3° et 2°, si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif [3 du Gouvernement]3 s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution.]2
[2 Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
[4 2.1 bâtiment : construction autonome couverte accessible aux humains et appropriée ou destinée à protéger des humains, des animaux ou des objets;]4
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l'espace au sol [4 ...]4 lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué :
a) soit d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu,
```

### walloon-planning-code-codt-regulatory-part-fr p-4eb7062e9e764f9c68aa0ce1 (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Urbanisme Avis d'annonce de projet (Erratum, voir M.B. 28-02-2020, p. 12090)
Annexe 24 (remplace l'annexe 26 du Code du Développement territorial) :
Urbanisme - Avis d'enquête publique (Erratum, voir M.B. 28-02-2020, p. 12092)
Annexe 25 (remplace l'annexe 27 du Code du Développement territorial) :
Aménagement du territoire Avis d'enquête publique (Erratum, voir M.B. 28-02-2020, p. 12094)]1
----------
(1)<ACG 2019-12-19/34, art. 90, 007; En vigueur : 01-01-2020>
(2)<ACG 2021-07-01/10, art. 4, 015; En vigueur : 01-09-2021>
(3)<ACG 2021-07-01/10, art. 19, 015; En vigueur : 01-09-2021>
(4)<ACG 2021-07-01/10, art. 20, 015; En vigueur : 01-09-2021>
(5)<ACG 2021-07-01/10, art. 21, 015; En vigueur : 01-09-2021>
(6)<ACG 2023-01-26/19, art. 10, 023; En vigueur : 01-02-2023>
(7)<ACG 2023-01-26/19, art. 11, 023; En vigueur : 01-02-2023>
(8)<ACG 2023-01-26/19, art. 12, 023; En vigueur : 01-02-2023>
```

### walloon-planning-code-codt-regulatory-part-fr p-2cfce0f63a3b626e66afea44 (cited by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
Fiche des modifications
Arrêté communauté germanophone du 27-08-2026 publié le 12-10-2026
Article modifié : R.IV.63-1
Arrêté région wallonne du 16-07-2026 publié le 30-07-2026
Article modifié : R.I.12-8
Arrêté région wallonne du 16-07-2026 publié le 30-07-2026
Articles modifiés :
R.IV.25-1; R.IV.25-2
Arrêté communauté germanophone du 04-12-2025 publié le 10-06-2026
Article modifié : R.IV.22-2
Arrêté région wallonne du 13-05-2026 publié le 27-05-2026
Articles modifiés :
R.I.13-1; R.IV.26-1; R.IV.26-2; R.IV.26-3; R.IV.30-1; R.IV.30-2; R.IV.30-3; R.IV.32-2; R.IV.37-1; R.IV.113/1-1; R.VIII.17; N29
Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025
Article modifié : R.IV.1-1
Arrêté région wallonne du 28-08-2025 publié le 22-09-2025
Articles modifiés :
R.IV.26-1; R.IV.26-3; R.IV.28-2; R.IV.30-1; R.IV.30-3; N4; N5; N5/1; N6; N7; N8; N9; N10; N11; N15
Arrêté région wallonne du 10-04-2025 publié le 29-04-2025
Articles modifiés :
```

### walloon-planning-code-codt-regulatory-part-fr p-7bec84aa95e0e1d7c3f6f32d (context by lk-d39c8926-fd37-4115-8dd6-85eb80850fa5)

```text
R.IV.1-1; R.IV.4-3; R.IV.35-1
Arrêté région wallonne du 25-04-2024 publié le 30-07-2024
Articles modifiés :
R.0.1-1; R.I.3-1.; R.I.11-3; R.I.11-4; R.I.11-5; R.I.11-7; R.I.12.2; R.I.12.4; R.i.12.5; R.i.12.7; ; R.II.45.4; R.II.47; R.II.49.1; R.II.49.2; R.II.50.1; R.II.51.1; R.II.52.1; R.II.66.1; R.IV.4-9; R.IV-66.1; R.IV.66.2; R.IV.97.1; R.V.1-1; R.V.4-1; R.VI.17.1; R.VI.25.2; R.VI.25.2; R.VI.29.1; R.VI.32.2; R.VI.51-1; R.VI.51-2; R.VI.51.3; R.VI.56-1; R.VI.56-2; R.VI.57-1; R.VI.57-2; R.VI.57-4; R.VI.57-5; R.VI.59-1; R.VII.3-1; R.VII.3-2
Articles modifiés :
R.VIII.4.1; R.VIII.8.1; R.VIII.10.1; R.VIII.31.1; R.VIII.33.1; R.VIII.34.2
Articles modifiés :
R.0.1-1; R.0.1-2; R.I.2-1; R.I.5-1; R.I.5-2; R.I.5-3; R.I.5-4; R.I.5-6; R.I.6-2; R.1.6-5; R.1.10-2; R.I.10-3; R.1.10-4; R.I.12-1; R.I.12-2; R.I.12-3; R.I.12-4; R.I.12-5; R.I.12-6; R.13-1
Articles modifiés :
R.II.21-9/1; R.II.33-1; R.II.33-2; R.II.36-3; R.II.36-5; R.II.36-6; R.II.36-10; R.II.37-11; R.II.42-1; R.II.45-1; R.II.54/4-1- R.II.54/5-2; R.II.54/7-; R.II.54/8-1; R.II.54/9-1- R.II.54/11; R.III.3-1; R.IV.1-1; R.IV.1-2; R.IV.4-1; R.IV.4-2; R.IV.4-5; R.IV.4-6; R.IV.4-7-R.IV.4-11; R.IV.22-1-R.IV.22-3; R.IV.26-1-R.IV.26-3; R.IV.30-1; R.IV.30-3; R.IV.35-1; R.IV.40-1; R.IV.45-2; R.IV.45-3; R.IV.54-1-R.IV.54.3; R.IV.54/2-1-R.IV.54/2-4; RIV.54/3-1
Articles modifiés :
RIV.54/5-1; R.IV.66-1; R.IV.69-1; R.IV.97-1; R.V.1-1; R.V.1-2; R.V.1-5; R.V.2-1; R.V.2-2; R.V.3-1; R.V.7-1; R.V.16/2-1-R.V.16/2-3; R.V.16/5-1; R.V.16/6-1; R.V.16/7-1; R.V.16/8-1; R.V.19-3; R.V.19-7; R.V.19-11; R.VI.59-1; R.VII.3-1-R.VII.3-2; R.VII.19-1-R.VII.19-2; R.VIII.5/4-1; R.VIII.5/11-1; R.VIII.12-1; R.VIII.31-1; R.VIII.33-1 ; R.VIII.40-1-R.VIII.45-1; R.VIII.54-1
Arrêté communauté germanophone du 18-04-2024 publié le 28-05-2024
Articles modifiés :
R.0.1-1; R.0.1-2; R.I.6-1; R.I.6-2; R.I.6-3; R.I.6-4; R.I.6-5
Articles modifiés :
RII.21-11; RII.36-5; RII.36-11; RII.37-14; RII.45-1; RII.57-1-; RII.57-1-3; RII.57-3-1- RII.57-3-2; RII.57-7-1; RII.57-9-1; R.IV.1-1; R.IV.1-2; R.IV.4-1; R.IV.4-3; R.IV.26-1; R.IV.26-2; R.IV.26-3; R.IV.28-1; R.IV.28-2; R.IV.35-1; R.IV.40-1; R.IV.45-5; R.IV.54-4; R.IV.54-5; R.IV.60-1; R.IV.72-1; R.IV.73-1; R.IV.73-1-1; R.IV.73-1-2; R.IV.109.5-1-R.IV.109.11-1; R.IV.109.7-1; R.VII.1ter-1; R.VII.1ter-2; R.VII.4-1; R.VII.18-1; R.VII.18-2
Articles modifiés :
R.VII.18-3; R.VIII.7-1; N
Articles modifiés :
```

