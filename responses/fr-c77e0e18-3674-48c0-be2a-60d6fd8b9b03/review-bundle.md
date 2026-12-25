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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 }
]
```

## lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a

- inputSha256: `b030a193ad0a2ca336f5226114b3df8da84f49acb5db77656a23b2ab0f118771`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7f38329aab915112d57ae989 (context), flemish-vlarem-ii-1995/p-101f5dba5413be6563c20ff9 (cited), flemish-vlarem-ii-1995/p-3d84d8dca872a099792e8b27 (context), flemish-vlarem-ii-1995/p-a46850660d3fb5606a479aa3 (context), flemish-vlarem-ii-1995/p-a141c62ce520c22f5603ea60 (cited), flemish-vlarem-ii-1995/p-c4bb227662c871635a9bdb4b (context), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (context), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (cited), flemish-vlarem-ii-1995/p-6eb424741a9f3027c662b231 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a","kind":"financial","title":"VLAREM II art. 5.2.5.1.2 (monolandfill for dredging spoil, section 5.2.5, version from 1 March 2009): the operator ensures that at least all establishment and operation costs of the landfill, the costs of the financial security and the closure and aftercare costs are charged for disposal; unless the applicable regulations or the environmental permit provide otherwise, and the permit may derogate from section 5.2.5 if Directive 1999/31/EC is complied with","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"1° alle kosten voor de inrichting en de exploitatie van de stortplaats"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"2° de kosten voor het stellen van de financiële zekerheid;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"3° de kosten voor het sluiten en de nazorg."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0b74376fdcf3c78108c966e","quote":"Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net"}],"actor":{"text":"Operator of a monolandfill for dredging spoil from surface waters of the public hydrographic network (VLAREM II section 5.2.5; installations of rubric 2.3.7, a) of the classification list).","evidenceIds":["e1","e5","e7"]},"action":{"text":"Ensure disposal charges cover at least all establishment and operation costs, financial security costs, and closure and aftercare costs.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Unless otherwise provided in the applicable regulations or in the environmental permit for the classified installation (art. 5.2.5.1.1, first paragraph).","evidenceIds":["e5"]},{"text":"The environmental permit may derogate from the environmental conditions of section 5.2.5, provided the provisions of Directive 1999/31/EC on the landfill of waste are complied with (art. 5.2.5.1.1, second paragraph).","evidenceIds":["e6"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.2.5.1.2 only in its version from 1 March 2009 and art. 5.2.5.1.1 in its version from 23 February 2017, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: art. 5.2.5.1.2 is in section 5.2.5 (monolandfills for dredging spoil). The same three cost components for landfills in general are in art. 5.2.4.0.2 (section 5.2.4), which this record does not cover. Directive 1999/31/EC is not archived, so what a permit derogation must respect was not read; the text of rubric 2.3.7, a) was not read.","LR5 improvement 2026-12-25: scope narrowed to section 5.2.5 monolandfills for dredging spoil, and the reservation and permit derogation of art. 5.2.5.1.1 added as exceptions. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10

- inputSha256: `e9714cd0cab296bb8805420c08751c1a651ed9a685cd04745d2f620c2473a6b4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (context), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (cited), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10","kind":"obligation","title":"VLAREM II art. 5.53.6.1.4 (construction dewatering): besides the art. 5.53.3.1 meter, measuring devices allow the volume of dewatering water that cannot be returned to the aquifer and the volume put to useful use to be determined per aquifer, using an art. 5.53.3.2 meter unless the permit states otherwise; a venting system on surface pumps is not a tapping point if unused connections are sealed leak-tight and open parts are covered with an attached grid of at most 50 x 50 mm or an equivalent","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"ART 5.53.6.1.4. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt."}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2).","evidenceIds":["e1","e3"]},"action":{"text":"Provides measuring devices so that, per aquifer, the volume not returned and the volume put to useful use can be determined.","evidenceIds":["e3"]},"exceptions":[{"text":"A venting system of above-ground pumps is not treated as a tapping point if unused connection points are closed leak-tight and open parts are covered with an attached grid with openings of at most 50 x 50 mm or an equivalent.","evidenceIds":["e4"]},{"text":"The permit may allow another type of meter.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split into lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4 (art. 5.53.6.1.4, first paragraph: additional measurement per aquifer and meter type) and lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a (second paragraph: venting system not a tapping point, a derogation from art. 5.53.3.1). The original text is kept for history.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.4 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the two paragraphs of VLAREM II art. 5.53.6.1.4, which have separate objects: the additional measurement per aquifer with the meter type (first paragraph) and a derogation from art. 5.53.3.1 under which a venting system of above-ground pumps is not a tapping point (second paragraph). Original meaning and history are kept.","successorIds":["lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4","lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a"]}}
```

## lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03

- inputSha256: `e61eac04e74bad8e065f62d5cdd95a82cf70d106a8982c8f04fb98bed02bb5ea`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8341ff4854a270e65b9cc72 (context), flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (cited), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03","kind":"deadline","title":"OVAM landfill derogation permits reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1."}],"actor":{"text":"OVAM","evidenceIds":["e1","e2"]},"action":{"text":"Prepare a report on permits issued under article 5.2.4.1.6 §2 and transmit reports to the European Commission through the appropriate channels.","evidenceIds":["e1","e2"]},"timing":[{"text":"Report annually; transmit every three years.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split into lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e (art. 2.7.1.2, first paragraph: yearly report) and lk-ed7cc86b-232b-4681-b7d5-4771d0411645 (second paragraph: three-yearly forwarding to the European Commission with the art. 2.7.1.1 report). The original text is kept for history.","Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the two paragraphs of VLAREM II art. 2.7.1.2, which are separate steps with their own cadence: the yearly OVAM report on art. 5.2.4.1.6 § 2 permits and its three-yearly forwarding to the European Commission as part of the art. 2.7.1.1 report. Original meaning and history are kept.","successorIds":["lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e","lk-ed7cc86b-232b-4681-b7d5-4771d0411645"]}}
```

## lk-18acbe6f-bf44-40eb-be35-50c557dffd72

- inputSha256: `7d2cc10486060affe12ee774f03ad3c829bde0b4d11b168885de28b964e24448`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f690caeffafc9e38df7d4dfd (context), flemish-vlarem-ii-1995/p-1e20de527da9e06bf4572687 (cited), flemish-vlarem-ii-1995/p-fa2203a8e7942053626ee5ad (cited), flemish-vlarem-ii-1995/p-f771d7c29977bd6ad86e3028 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (cited), flemish-vlarem-ii-1995/p-0b8820aec7f0019b8e77124b (context), flemish-vlarem-ii-1995/p-16f0a978c65455df75aa2af3 (context), flemish-vlarem-ii-1995/p-188d8e25c16e6961d869ba1a (cited), flemish-vlarem-ii-1995/p-7f590c72c314921548115c99 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18acbe6f-bf44-40eb-be35-50c557dffd72","kind":"prohibition","title":"VLAREM II annex 5.2.4.1, appendix A, points 1.2.9 and 2.1 h) (underground storage of waste, version from 1 August 2006): waste that contains or can generate dangerous substances that can harm human health, such as germs of contagious diseases, may not be accepted in an underground storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e20de527da9e06bf4572687","versionStart":"2006-08-01","quote":"Aanvaarding van afvalstoffen is niet toegestaan als deze gevaarlijke stoffen bevatten of kunnen doen ontstaan die de gezondheid van de mens kunnen schaden, zoals ziektekiemen van besmettelijke ziekten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e20de527da9e06bf4572687","versionStart":"2006-08-01","quote":"In het licht van de punten 1.2.1-1.2.8 is het niet toegestaan afvalstoffen die na storting ongewenste fysische, chemische of biologische veranderingen kunnen ondergaan, in ondergrondse opslagplaatsen te aanvaarden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa2203a8e7942053626ee5ad","versionStart":"2006-08-01","quote":"h) afvalstoffen die ziektekiemen van besmettelijke ziekten bevatten of kunnen doen ontstaan (reeds bepaald in artikel 5, lid 3, onder c), van de richtlijn afvalstoffen)."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3213d60add37bf625fed6ff5","versionStart":"2006-08-01","quote":"BIJLAGE 5.2.4.1. (vanaf 2006-08-01)\nBijlage A\nVEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-188d8e25c16e6961d869ba1a","versionStart":"2014-10-04","quote":"Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling."}],"actor":{"text":"Operator of an underground storage for waste (ondergrondse opslagplaats); the annex does not name the addressee.","evidenceIds":["e4","e5"]},"action":{"text":"Do not accept waste that contains or can generate dangerous substances that can harm human health, such as germs of contagious diseases.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to the acceptance of waste in underground storage, which is allowed only in accordance with the site-specific safety assessment defined in annex 5.2.4.1 (art. 5.2.4.1.11).","evidenceIds":["e5"]}],"timing":[{"text":"Annex version from 1 August 2006.","evidenceIds":["e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Location: annex 5.2.4.1, appendix A ('Veiligheidsbeoordeling voor het aanvaarden van afval in ondergrondse opslagplaatsen'); the passage label 'Art. 5.2.6.10.1 § 3' in the passage index is an extraction artefact. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows annex 5.2.4.1 in its version from 1 August 2006 and art. 5.2.4.1.11 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Actor: the annex does not name the addressee; art. 5.2.4.1.11 makes acceptance of waste in an underground storage depend on the site-specific safety assessment defined in annex 5.2.4.1, so the rule is read as binding whoever accepts waste in an underground storage (its operator). The 'richtlijn afvalstoffen' referred to in point 2.1 is not archived.","Point 2.1 lists further waste excluded from underground storage (for example biodegradable waste, waste with a penetrating odour, waste that can produce a toxic or explosive gas-air mixture); those exclusions are not stated in this record.","LR5 improvement 2026-12-25: split from lk-1e20de52-7da9-406b-a457-2687c9e62d0c: point 1.2.9 of appendix A holds two rules with different objects; this record states the refusal of waste harmful to human health (with point 2.1 h) on germs of contagious diseases). The separation from mining activities is lk-8880ed40-780a-4e85-a44f-5efc8dbb895c. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e20de52-7da9-406b-a457-2687c9e62d0c","evidenceIds":["e1"],"note":"Atomic successor: annex 5.2.4.1, appendix A, point 1.2.9, second sentence, with point 2.1 h) (acceptance ban on waste harmful to human health)."}]}
```

## lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b

- inputSha256: `5144fd7196d46b6c33cd4eae225ffcb1d508138565153b326fe79ca4f0a66a2f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2e50cef0a6e66de6549382e1 (context), flemish-vlarem-ii-1995/p-1a6cb9a1435e28069e6c1553 (cited), flemish-vlarem-ii-1995/p-126aea1bd03615119ea944ab (context), flemish-vlarem-ii-1995/p-ff90ccffbb3ed61b1ca7c94d (context), flemish-vlarem-ii-1995/p-8e03b3f10bf498a4c9662676 (cited), flemish-vlarem-ii-1995/p-ebe24379e89b2e39ee7ecaa0 (context), flemish-vlarem-ii-1995/p-a46850660d3fb5606a479aa3 (context), flemish-vlarem-ii-1995/p-a141c62ce520c22f5603ea60 (cited), flemish-vlarem-ii-1995/p-c4bb227662c871635a9bdb4b (context), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (context), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (cited), flemish-vlarem-ii-1995/p-6eb424741a9f3027c662b231 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b","kind":"deadline","title":"VLAREM II art. 5.2.5.6.3 § 1 (monolandfill for dredging spoil, section 5.2.5, version from 1 March 2009): the aftercare period lasts at least 30 years from the date of the supervisory authority's report establishing final completion; the permit authority may extend it; the environmental permit may derogate from section 5.2.5 if Directive 1999/31/EC is complied with","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a6cb9a1435e28069e6c1553","versionStart":"2009-03-01","quote":"§ 1. De periode van nazorg voor de monostortplaats bedraagt ten minste 30 jaar. De periode van nazorg vangt aan op datum van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de monostortplaats. De vergunningverlenende overheid kan de periode van nazorg verlengen op verzoek van de toezichthoudende overheid of van de Openbare Vlaamse Afvalstoffenmaatschappij en op basis van de evolutie van de grondwaterkwaliteit, het gedrag van de stortplaats, zettingen, de vorming van percolaat of stortgassen, of andere gebeurtenissen die een nadelige invloed op het milieu hebben."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8e03b3f10bf498a4c9662676","versionStart":"2017-02-23","quote":"De exploitant blijft, nadat de stortplaats definitief is gesloten, verantwoordelijk voor onderhoud, toezicht en controle in de nazorgfase zolang de vergunningverlenende overheid zulks nodig acht, rekening houdend met de tijd gedurende welke de stortplaats gevaar kan opleveren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0b74376fdcf3c78108c966e","quote":"Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net"}],"actor":{"text":"Operator of a monolandfill for dredging spoil from surface waters of the public hydrographic network (VLAREM II section 5.2.5), who remains responsible for maintenance, supervision and control in the aftercare phase (art. 5.2.5.6.1 § 6).","evidenceIds":["e1","e2","e4"]},"action":{"text":"Carry out aftercare for at least the minimum period, which starts on the date of the supervisory authority's report establishing final completion of the monolandfill.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Permit authority may extend at the request of supervisory authority or OVAM based on the stated environmental and landfill factors.","evidenceIds":["e1"]}],"exceptions":[{"text":"The environmental permit may derogate from the environmental conditions of section 5.2.5, provided the provisions of Directive 1999/31/EC on the landfill of waste are complied with (art. 5.2.5.1.1, second paragraph).","evidenceIds":["e3"]}],"timing":[{"text":"At least 30 years.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.2.5.6.3 only in its version from 1 March 2009, art. 5.2.5.6.1 from 23 February 2017 and art. 5.2.5.1.1 from 23 February 2017, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: art. 5.2.5.6.3 is in section 5.2.5 (monolandfills for dredging spoil); other monolandfills and landfills fall under section 5.2.4, whose aftercare rules are not covered here. Directive 1999/31/EC is not archived, so what a permit derogation must respect was not read.","LR5 improvement 2026-12-25: scope narrowed to section 5.2.5 monolandfills for dredging spoil, the operator named as actor (art. 5.2.5.6.1 § 6) and the permit derogation of art. 5.2.5.1.1 added as an exception. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1e20de52-7da9-406b-a457-2687c9e62d0c

- inputSha256: `92edef24fbe146027ad169795b6f244a24314105d303e13f3fba35afb0aeeee7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f690caeffafc9e38df7d4dfd (context), flemish-vlarem-ii-1995/p-1e20de527da9e06bf4572687 (cited), flemish-vlarem-ii-1995/p-fa2203a8e7942053626ee5ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e20de52-7da9-406b-a457-2687c9e62d0c","kind":"prohibition","title":"Archived underground waste disposal separation from mining","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e20de527da9e06bf4572687","versionStart":"2006-08-01","quote":"Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten. Aanvaarding van afvalstoffen is niet toegestaan als deze gevaarlijke stoffen bevatten of kunnen doen ontstaan die de gezondheid van de mens kunnen schaden, zoals ziektekiemen van besmettelijke ziekten."}],"actor":{"text":"Party responsible for underground waste storage","evidenceIds":["e1"]},"action":{"text":"Only store waste in underground facilities entirely separate from mining activities; do not accept waste containing or capable of generating hazardous substances harmful to human health as stated.","evidenceIds":["e1"]},"limitations":["LR5 improvement 2026-12-25: split into lk-8880ed40-780a-4e85-a44f-5efc8dbb895c (separation from mining activities, points 1.2.9 and 2.4) and lk-18acbe6f-bf44-40eb-be35-50c557dffd72 (acceptance ban on waste harmful to human health, points 1.2.9 and 2.1 h)). The passage is annex 5.2.4.1, appendix A, point 1.2.9, not art. 5.2.6.10.1. The original text is kept for history.","Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage with inherited article label; exact annex and scope require original-source verification."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the two rules of VLAREM II annex 5.2.4.1, appendix A, point 1.2.9, which have different objects: the separation of an underground storage from mining activities (also point 2.4) and the refusal of waste that contains or can generate substances harmful to human health (also point 2.1 h)). Original meaning and history are kept.","successorIds":["lk-8880ed40-780a-4e85-a44f-5efc8dbb895c","lk-18acbe6f-bf44-40eb-be35-50c557dffd72"]}}
```

## lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7

- inputSha256: `dc1f92cce43fa25ea45a92132b6368920fa07ef931601a3104e209c49bf29b15`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e7710e3981b3572eca59ec52 (context), flemish-vlarem-ii-1995/p-4026e9f42b4fc21cec648144 (cited), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (cited), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (cited), flemish-vlarem-ii-1995/p-c8eb700680193220d0870d35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7","kind":"obligation","title":"VLAREM II arts. 5.53.6.1/2.2 and 5.53.6.1/2.3 (drainage, subrubric 53.3, version from 6 October 2024): unless the permit states otherwise, a drainage built from 1 July 2025, or whose underground construction is completely renewed from that date, is built so that the discharge of soil and groundwater can be controlled according to the use of the land and completely stopped, and no more and no longer than necessary is drained; this applies only in areas designated by the Flemish minister on slope, permeability and groundwater supply; drainages of subrubric 53.3 need no flow meter","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4026e9f42b4fc21cec648144","versionStart":"2024-10-06","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"ART 5.53.6.1/2.2. (vanaf 2024-10-06)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:\n1° hellingsgraad;\n2° doorlatendheid;\n3° grondwateraanvoer."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64c0d467e1dd4c0c24f6dcdb","versionStart":"2024-10-06","quote":"In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst."}],"actor":{"text":"Operator (and, in practice, the installer) of a drainage classified under subrubric 53.3.","evidenceIds":["e1","e3"]},"action":{"text":"Builds the drainage so that the discharge of soil and groundwater can be controlled and completely stopped, and drains no more and no longer than necessary for the intended use.","evidenceIds":["e3"]},"conditions":[{"text":"Only within areas the Flemish minister designates, on advice of the VMM groundwater entity, on the criteria slope, permeability and groundwater supply.","evidenceIds":["e4"]}],"exceptions":[{"text":"The permit may provide otherwise.","evidenceIds":["e3"]},{"text":"By derogation from art. 5.53.3.1, no measuring device is required for subrubric 53.3 drainages.","evidenceIds":["e5"]}],"timing":[{"text":"Drainages built, or whose underground construction is completely renewed, from 1 July 2025.","evidenceIds":["e3"]},{"text":"Article versions from 6 October 2024.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split into lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c (art. 5.53.6.1/2.2: controllable drainage design) and lk-440f909f-6cb9-4470-8f39-052bc6265508 (art. 5.53.6.1/2.3: no measuring device, a derogation from art. 5.53.3.1). The binding text addresses the operator; it names no installer. The original text is kept for history.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1/2.2 and 5.53.6.1/2.3 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Whether the minister has designated any areas, and where, was not checked; without a designation the first subparagraph does not apply. The rubric 53.3 text is in VLAREM I and was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two separate rules of VLAREM II subsection 5.53.6.1/2: the controllable drainage design duty of art. 5.53.6.1/2.2 and the exemption from the art. 5.53.3.1 measuring device in art. 5.53.6.1/2.3, which does not qualify the design duty. Original meaning and history are kept.","successorIds":["lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c","lk-440f909f-6cb9-4470-8f39-052bc6265508"]}}
```

## lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e

- inputSha256: `6733a0a43c7670c85b4bb9dcc1e9897b9a2864124b0db5c01614545e3252a455`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8341ff4854a270e65b9cc72 (context), flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (cited), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (context), flemish-vlarem-ii-1995/p-68d1a37a8f3433d58c2298ae (context), flemish-vlarem-ii-1995/p-16f0a978c65455df75aa2af3 (cited), flemish-vlarem-ii-1995/p-188d8e25c16e6961d869ba1a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e","kind":"obligation","title":"VLAREM II art. 2.7.1.2, first paragraph (version from 1 August 2006): OVAM draws up a report every year on the number of permits issued under art. 5.2.4.1.6 § 2 (landfill acceptance with limit values up to three times higher for specific parameters)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16f0a978c65455df75aa2af3","versionStart":"2014-10-04","quote":"§ 2. In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden voor in dit punt vermelde specifieke parameters"}],"actor":{"text":"OVAM (Openbare Vlaamse Afvalstoffenmaatschappij).","evidenceIds":["e1"]},"action":{"text":"Draws up a report on the number of permits issued under art. 5.2.4.1.6 § 2.","evidenceIds":["e1","e2"]},"timing":[{"text":"Every year.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 2.7.1.2 only in its version from 1 August 2006, art. 2.7.1.1 in its version from 20 September 2013 and art. 5.2.4.1.6 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","EU law: art. 2.7.1.2 implements Council Decision 2003/33/EC (annex, point 2) and art. 2.7.1.1 implements art. 15 of Directive 1999/31/EC; neither EU text, nor any later amendment of them (such as by Directive (EU) 2018/850), is archived. Whether the EU reporting duty or its cadence has changed is therefore unknown; this record states only the Flemish rule as consolidated.","Art. 5.2.4.1.6 § 2 allows, in certain cases, limit values for specific parameters up to three times higher when the waste-specific permit of the receiving landfill provides for it and a risk assessment shows no additional environmental risk; this record does not restate those conditions. An internal duty of OVAM (the Flemish waste agency); it imposes nothing on a landfill operator or a construction company.","LR5 improvement 2026-12-25: split from lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03 by paragraph: the yearly report (first paragraph of art. 2.7.1.2) and its three-yearly forwarding to the European Commission (second paragraph) are separate steps with their own cadence; this record states the yearly report. The forwarding is lk-ed7cc86b-232b-4681-b7d5-4771d0411645. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03","evidenceIds":["e1"],"note":"Atomic successor: art. 2.7.1.2, first paragraph (yearly report on art. 5.2.4.1.6 § 2 permits)."}]}
```

## lk-8880ed40-780a-4e85-a44f-5efc8dbb895c

- inputSha256: `59a6ff560e983989fb0b36adf45f50dd4dd4de5aeeadd0fb01a77eaf291c1bb1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f690caeffafc9e38df7d4dfd (context), flemish-vlarem-ii-1995/p-1e20de527da9e06bf4572687 (cited), flemish-vlarem-ii-1995/p-fa2203a8e7942053626ee5ad (cited), flemish-vlarem-ii-1995/p-f771d7c29977bd6ad86e3028 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (cited), flemish-vlarem-ii-1995/p-0b8820aec7f0019b8e77124b (context), flemish-vlarem-ii-1995/p-16f0a978c65455df75aa2af3 (context), flemish-vlarem-ii-1995/p-188d8e25c16e6961d869ba1a (cited), flemish-vlarem-ii-1995/p-7f590c72c314921548115c99 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8880ed40-780a-4e85-a44f-5efc8dbb895c","kind":"prohibition","title":"VLAREM II annex 5.2.4.1, appendix A, points 1.2.9 and 2.4 (underground storage of waste, version from 1 August 2006): to protect workers, waste may only be stored in an underground storage that is completely separated from mining activities","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e20de527da9e06bf4572687","versionStart":"2006-08-01","quote":"Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa2203a8e7942053626ee5ad","versionStart":"2006-08-01","quote":"2.4. Aanvaardbaarheidsvoorwaarden\nAfvalstoffen mogen alleen worden opgeborgen in een ondergrondse opslagplaats die volledig is gescheiden van mijnbouwactiviteiten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3213d60add37bf625fed6ff5","versionStart":"2006-08-01","quote":"BIJLAGE 5.2.4.1. (vanaf 2006-08-01)\nBijlage A\nVEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-188d8e25c16e6961d869ba1a","versionStart":"2014-10-04","quote":"Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling."}],"actor":{"text":"Operator of an underground storage for waste (ondergrondse opslagplaats); the annex does not name the addressee.","evidenceIds":["e3","e4"]},"action":{"text":"Store waste only in an underground storage that is completely separated from mining activities.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies to the acceptance of waste in underground storage, which is allowed only in accordance with the site-specific safety assessment defined in annex 5.2.4.1 (art. 5.2.4.1.11).","evidenceIds":["e4"]}],"timing":[{"text":"Annex version from 1 August 2006.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Location: annex 5.2.4.1, appendix A ('Veiligheidsbeoordeling voor het aanvaarden van afval in ondergrondse opslagplaatsen'); the passage label 'Art. 5.2.6.10.1 § 3' in the passage index is an extraction artefact. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows annex 5.2.4.1 in its version from 1 August 2006 and art. 5.2.4.1.11 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Actor: the annex does not name the addressee; art. 5.2.4.1.11 makes acceptance of waste in an underground storage depend on the site-specific safety assessment defined in annex 5.2.4.1, so the rule is read as binding whoever accepts waste in an underground storage (its operator). The 'richtlijn afvalstoffen' referred to in point 2.1 is not archived.","LR5 improvement 2026-12-25: split from lk-1e20de52-7da9-406b-a457-2687c9e62d0c: point 1.2.9 of appendix A holds two rules with different objects, the separation of the storage from mining activities (repeated in point 2.4) and the refusal of waste harmful to human health (see point 2.1 h)); this record states the separation. The acceptance ban is lk-18acbe6f-bf44-40eb-be35-50c557dffd72. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e20de52-7da9-406b-a457-2687c9e62d0c","evidenceIds":["e1"],"note":"Atomic successor: annex 5.2.4.1, appendix A, point 1.2.9, first sentence, with point 2.4 (separation from mining activities)."}]}
```

## lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a

- inputSha256: `49664e6b2a5ac53189884d9e9d277bd52e04984ff143d882b96f116e35ce8e5b`
- dependencyDigests: `{"lk-33691ffe-4944-446a-9ff3-45331b83ccfe": "1bd22ec3abc438603e6ea70bb8e81372e19a9218786c53314437b6d2d5193647"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (context), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (cited), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (context), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a","kind":"exception","title":"VLAREM II art. 5.53.6.1.4, second paragraph (dewatering for works or utilities, subrubric 53.2, version from 8 April 2025): by derogation from art. 5.53.3.1, a venting system of above-ground pumps is not treated as a tapping point, provided unused connection points of the venting system are closed leak-tight and any open parts are covered at least with an attached grid with openings of at most 50 x 50 mm or with an equivalent alternative","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"ART 5.53.6.1.4. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"}],"actor":{"text":"Operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or utilities).","evidenceIds":["e1","e5"]},"action":{"text":"May treat a venting system of above-ground pumps as not being a tapping point for art. 5.53.3.1 (which places the meter before the first tapping point), if the conditions are met.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Unused connection points of the venting system are closed leak-tight.","evidenceIds":["e3"]},{"text":"Any open parts of the system are covered at least with an attached grid with openings of at most 50 x 50 mm, or with an equivalent alternative.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Grid openings of at most 50 x 50 mm.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.53.6.1.1 and 5.53.6.1.4 only in their version from 8 April 2025 and art. 5.53.3.1 in its version from 26 November 2022, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1), that is dewatering technically necessary for carrying out works or laying utilities (VLAREM II annex 1, subrubric 53.2, archived version from 3 November 2026). Permit or notification conditions that may depart from these rules were not checked. What counts as an 'equivalent alternative' is not defined in the passage.","LR5 improvement 2026-12-25: split from lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10 by paragraph: the second paragraph of art. 5.53.6.1.4 derogates from art. 5.53.3.1 (what counts as a tapping point), not from the additional measurement of the first paragraph; this record states the second paragraph. The first paragraph is lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1.4, second paragraph (venting system not a tapping point)."},{"type":"EXCEPTION_TO","target":"lk-33691ffe-4944-446a-9ff3-45331b83ccfe","evidenceIds":["e3","e4"],"note":"'In afwijking van artikel 5.53.3.1': for subrubric 53.2 dewatering, a venting system of above-ground pumps is not a tapping point under the art. 5.53.3.1 meter rule."}]}
```

## lk-ed7cc86b-232b-4681-b7d5-4771d0411645

- inputSha256: `c2bdc9c7587df0cef6a0b2651966b1c1ba87c98a7dc49c15ec9727213bfb99d0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8341ff4854a270e65b9cc72 (context), flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (cited), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (context), flemish-vlarem-ii-1995/p-7d0aede89e6c264a85c17d66 (context), flemish-vlarem-ii-1995/p-84d4d6cac29cc2a747f53246 (cited), flemish-vlarem-ii-1995/p-47dc5c3f1c8d1821cb3ae67d (cited), flemish-vlarem-ii-1995/p-c97e85c9c4508de9503e3803 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed7cc86b-232b-4681-b7d5-4771d0411645","kind":"deadline","title":"VLAREM II art. 2.7.1.2, second paragraph (version from 1 August 2006): OVAM sends the yearly reports on art. 5.2.4.1.6 § 2 permits to the European Commission every three years through the appropriate channels, as part of the art. 2.7.1.1 report on the implementation of Directive 1999/31/EC, which is sent within nine months after the end of the three-year period it covers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-84d4d6cac29cc2a747f53246","versionStart":"2013-09-20","quote":"§ 1. Overeenkomstig artikel 15 van de EG-richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van deze EG-richtlijn"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47dc5c3f1c8d1821cb3ae67d","versionStart":"2013-09-20","quote":"§ 2. Het verslag wordt aan de Europese Commissie toegezonden, telkens binnen negen maanden na afloop van de periode van drie jaar waarop het betrekking heeft."}],"actor":{"text":"OVAM (Openbare Vlaamse Afvalstoffenmaatschappij).","evidenceIds":["e2"]},"action":{"text":"Sends the yearly reports on permits issued under art. 5.2.4.1.6 § 2 to the European Commission through the appropriate channels, as part of the reporting under art. 2.7.1.1.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Every three years.","evidenceIds":["e2"]},{"text":"The art. 2.7.1.1 report, of which these reports form part, is sent within nine months after the end of the three-year period it covers (art. 2.7.1.1 § 2).","evidenceIds":["e2","e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 2.7.1.2 only in its version from 1 August 2006, art. 2.7.1.1 in its version from 20 September 2013 and art. 5.2.4.1.6 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","EU law: art. 2.7.1.2 implements Council Decision 2003/33/EC (annex, point 2) and art. 2.7.1.1 implements art. 15 of Directive 1999/31/EC; neither EU text, nor any later amendment of them (such as by Directive (EU) 2018/850), is archived. Whether the EU reporting duty or its cadence has changed is therefore unknown; this record states only the Flemish rule as consolidated.","An internal duty of OVAM (the Flemish waste agency); it imposes nothing on a landfill operator or a construction company.","LR5 improvement 2026-12-25: split from lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03 by paragraph: the three-yearly forwarding to the European Commission (second paragraph of art. 2.7.1.2, tied to the art. 2.7.1.1 report) is a separate step from the yearly report of the first paragraph, which is lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03","evidenceIds":["e2"],"note":"Atomic successor: art. 2.7.1.2, second paragraph (three-yearly forwarding to the European Commission)."}]}
```

## lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4

- inputSha256: `e18289f349e6e51b99e1034190073d11f52fa376106c2d7872729083f3c76019`
- dependencyDigests: `{"lk-33691ffe-4944-446a-9ff3-45331b83ccfe": "1bd22ec3abc438603e6ea70bb8e81372e19a9218786c53314437b6d2d5193647"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (context), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (cited), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (context), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (context), flemish-vlarem-ii-1995/p-e134a9e5c214bd1d237095e7 (context), flemish-vlarem-ii-1995/p-7ee5286c659bd263c4a4e843 (cited), flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4","kind":"obligation","title":"VLAREM II art. 5.53.6.1.4, first paragraph (dewatering for works or utilities, subrubric 53.2, version from 8 April 2025): in addition to the art. 5.53.3.1 meter, a measuring device is provided so that, per aquifer, the volume of dewatering water that cannot be returned to the aquifer and the volume put to useful use can be determined; unless the environmental permit provides otherwise, it is a meter of a type listed in art. 5.53.3.2","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"ART 5.53.6.1.4. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ee5286c659bd263c4a4e843","versionStart":"2024-10-06","quote":"§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:\n1° een vleugelradmeter of meter met schroef van het Woltman type;\n2° een dynamische turbinemeter;\n3° een elektromagnetische meter;\n4° een ultrasone meter;\n5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°."}],"actor":{"text":"Operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or utilities).","evidenceIds":["e1","e6"]},"action":{"text":"Provides a measuring device so that, per aquifer, the volume of dewatering water that cannot be returned to the aquifer and the volume put to useful use can be determined.","evidenceIds":["e3"]},"conditions":[{"text":"Applies without prejudice to art. 5.53.3.1, which requires a measuring device before the first tapping point that totalises the pumped volume per aquifer.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Unless the environmental permit provides otherwise, the measuring device is one listed in art. 5.53.3.2 (Woltman-type vane or screw meter, dynamic turbine meter, electromagnetic, ultrasonic or combined meter).","evidenceIds":["e4","e7"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.53.6.1.1 and 5.53.6.1.4 only in their version from 8 April 2025 and art. 5.53.3.1 in its version from 26 November 2022, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1), that is dewatering technically necessary for carrying out works or laying utilities (VLAREM II annex 1, subrubric 53.2, archived version from 3 November 2026). Permit or notification conditions that may depart from these rules were not checked.","LR5 improvement 2026-12-25: split from lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10 by paragraph: the first paragraph of art. 5.53.6.1.4 (additional measurement per aquifer and the meter type) and the second paragraph (venting systems not treated as a tapping point, a derogation from art. 5.53.3.1) have separate objects; this record states the first paragraph. The venting rule is lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1.4, first paragraph (additional measurement per aquifer and meter type)."},{"type":"DEPENDS_ON","target":"lk-33691ffe-4944-446a-9ff3-45331b83ccfe","evidenceIds":["e3","e5"],"note":"The measurement applies without prejudice to the art. 5.53.3.1 meter duty ('Met behoud van de toepassing van artikel 5.53.3.1')."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-7f38329aab915112d57ae989 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a)

```text
ART. 5.2.3bis.1.37. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-101f5dba5413be6563c20ff9 (cited by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a)

```text
ART. 5.2.5.1.2. (vanaf 2009-03-01)
Kosten van het storten
De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats :
1° alle kosten voor de inrichting en de exploitatie van de stortplaats
2° de kosten voor het stellen van de financiële zekerheid;
3° de kosten voor het sluiten en de nazorg.
```

### flemish-vlarem-ii-1995 p-3d84d8dca872a099792e8b27 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a)

```text
ART. 5.2.5.2.3. (vanaf 2009-03-01)
Verificatie ter plaatse
```

### flemish-vlarem-ii-1995 p-a46850660d3fb5606a479aa3 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 10. Het proces-verbaal, vermeld in § 7, 8 en 9 dient door de toezichthoudende overheid te worden opgesteld binnen de 90 werkdagen na ontvangst van de vraag van de exploitant.
```

### flemish-vlarem-ii-1995 p-a141c62ce520c22f5603ea60 (cited by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
ART. 5.2.5.1.1. (vanaf 2017-02-23)
Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-1995 p-c4bb227662c871635a9bdb4b (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
ART. 5.2.5.5.1. (vanaf 2017-02-23)
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden opgelegd dat een installatie voor wielwassing, al of niet manueel te bedienen, aan de uitrit wordt geïnstalleerd. In bevestigend geval waakt de exploitant er over dat de wielwassing wordt uitgevoerd.
Het indringen van grondwater of afvloeiwater van naburige percelen wordt voorkomen. Dat kan gebeuren door het aanleggen van een kwelsloot rond de stortplaats of een drainagesysteem. De diepte en de plaats van de kwelsloot of de uitvoering van het drainagesysteem worden bepaald op basis van de hydrogeologische toestand van de vestigingsplaats zoals deze blijkt uit de hydrogeologische studie en/of het aanvraagdossier, en desgevallend nader in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is bepaald.
```

### flemish-vlarem-ii-1995 p-c608d367eeaccc16ad48542e (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
```

### flemish-vlarem-ii-1995 p-a0b74376fdcf3c78108c966e (cited by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
5.2.5.3.1.
5.2.5.3.1. (25/07/2009 - ...)
```

### flemish-vlarem-ii-1995 p-6eb424741a9f3027c662b231 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
5.2.5.3.2.
5.2.5.3.2. (08/04/2024 - ...)
5.2.5.3.3.
5.2.5.3.3. (01/10/2019 - ...)
Subafdeling 5.2.5.4. Werkplan
5.2.5.4.1.
5.2.5.4.1. (20/09/2013 - ...)
5.2.5.4.2.
5.2.5.4.2. (... - ...)
5.2.5.4.3.
5.2.5.4.3. (... - ...)
5.2.5.4.4.
5.2.5.4.4. (... - ...)
5.2.5.4.5.
5.2.5.4.5. (... - ...)
5.2.5.4.6.
5.2.5.4.6. (... - ...)
Subafdeling 5.2.5.5. Inrichting, infrastructuur en afwerking van de stortplaats
5.2.5.5.1.
5.2.5.5.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (context by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (cited by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-79a42471fc7c487230ef0303 (context by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART 5.53.6.1.5. (vanaf 2025-04-08)
De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.
Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-e8341ff4854a270e65b9cc72 (context by lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03, lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e, lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 7.3.0.4. (vanaf )
De Vlaamse minister is belast met de uit­voe­ring van dit be­sluit.
```

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (cited by lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03, lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e, lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (context by lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03, lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e, lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-f690caeffafc9e38df7d4dfd (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-1e20de52-7da9-406b-a457-2687c9e62d0c, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
Er is een diepgaand onderzoek naar de hydraulische eigenschappen nodig om het stroompatroon van het grondwater in de omringende lagen te beoordelen op basis van informatie over de hydraulische geleidbaarheid van de gesteentemassa, scheuren en de hydraulische gradiënten.
1.2.4. Geochemische beoordeling
Er is diepgaand onderzoek naar de samenstelling van het gesteente en het grondwater nodig voor een beoordeling van de huidige samenstelling van het grondwater en de mogelijke ontwikkeling daarvan in de tijd, de aard en hoeveelheid van scheuren opvullende mineralen, alsmede een kwantitatieve
mineralogische beschrijving van het opberggesteente. Het effect van variabiliteit op het geochemische systeem dient te worden beoordeeld.
1.2.5. Beoordeling van het effect op de biosfeer
Er is onderzoek nodig naar de biosfeer waarop de ondergrondse opslagplaats effect zou kunnen hebben. Er zijn referentiestudies nodig om plaatselijke natuurlijke achtergrondniveaus van relevante stoffen te definiëren.
1.2.6. Beoordeling van de operationele fase
Voor de operationele fase dient de analyse het volgende aan te tonen :
1. de stabiliteit van de onderaardse ruimten overeenkomstig punt 1.2.2;
2. er is geen onaanvaardbaar risico dat er een route ontstaat van de afvalstoffen naar de biosfeer;
3. er zijn geen onaanvaardbare risico's die van invloed zijn op de exploitatie van de opslagplaats.
Tegelijk met het aantonen van de operationele veiligheid moet een systematische analyse van de exploitatie van de opslagplaats worden gemaakt op basis van specifieke gegevens over de afvalboekhouding, het beheer van de voorziening en het exploitatieplan. Aangetoond dient te worden
dat de afvalstoffen niet op een zodanige chemische of fysische wijze met het gesteente zullen reageren dat de sterkte en dichtheid van het gesteente kunnen worden aangetast en de opslagplaats zelf in gevaar kan worden gebracht. Om deze redenen mogen, naast de krachtens artikel 5, lid 3, van de richtlijn afvalstoffen uitgesloten afvalstoffen, afvalstoffen die onder de opslagomstandigheden(temperatuur, vochtigheid) spontaan kunnen ontbranden, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels niet worden aanvaard.
Nagegaan dient te worden welke specifieke incidenten in de operationele fase kunnen leiden tot het ontstaan van een route tussen de afvalstoffen en de biosfeer. De verschillende typen potentiële operationele risico's dienen in specifieke categorieën te worden ondergebracht. De mogelijke effecten ervan dienen te worden beoordeeld. Aangetoond dient te worden dat er geen onaanvaardbaar risico bestaat dat de opslagplaats zodanig deformeert dat er een verbinding met de biosfeer kan ontstaan.
Er dient te worden gezorgd voor maatregelen voor noodsituaties.
1.2.7. Langetermijnbeoordeling
Teneinde aan de doelstellingen van duurzaam storten te voldoen, moet de risicobeoordeling ook betrekking hebben op de lange termijn. Er dient met zekerheid te worden vastgesteld dat er na beëindiging van de actieve exploitatie van de ondergrondse opslagplaats ook op lange termijn geen routes naar de biosfeer ontstaan.
Ten aanzien van de barrières van de ondergrondse opslaglocatie (bijvoorbeeld de kwaliteit van de afvalstoffen, aangelegde structuren, aanaarding en afdichting van schachten en boorgaten), het gedrag van het opberggesteente, de omringende lagen en de deklaag is een kwantitatieve langetermijnbeoordeling nodig op basis van voor de opslagplaats specifieke gegevens of voldoende voorzichtige veronderstellingen. Daarbij dient rekening te worden gehouden met de geochemische en geohydrologische omstandigheden zoals de grondwaterstroom (zie de punten 1.2.3 en 1.2.4), de doeltreffendheid van de barrière, de natuurlijke binding aan de grond alsmede de uitloging van de gestorte afvalstoffen.
De veiligheid op lange termijn van een ondergrondse opslagplaats dient te worden aangetoond door middel van een veiligheidsbeoordeling. Deze dient een beschrijving te omvatten van de begintoestand op een nauwkeurig omschreven tijdstip (bijvoorbeeld het tijdstip van sluiting) gevolgd door een scenario van belangrijke veranderingen die in de loop van de geologische tijd zijn te verwachten. Ten slotte moeten de gevolgen van het vrijkomen van relevante stoffen uit de ondergrondse opslagplaats worden beoordeeld voor verschillende scenario's waarin rekening wordt gehouden met de mogelijke langetermijnontwikkeling van de biosfeer, de geosfeer en de ondergrondse opslagplaats.
Bij de beoordeling van de langetermijnrisico's van afvalstortplaatsen dient geen rekening te worden gehouden met stutten en de bekleding van de onderaardse ruimten vanwege de beperkte levensduur ervan.
```

### flemish-vlarem-ii-1995 p-1e20de527da9e06bf4572687 (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-1e20de52-7da9-406b-a457-2687c9e62d0c, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
1.2.8. Milieueffectbeoordeling van de oppervlakte-ontvangstfaciliteiten
Hoewel de op de opslaglocatie aanvaarde afvalstoffen wellicht bestemd zijn voor ondergrondse verwijdering, dienen ze alvorens hun eindbestemming te bereiken aan het oppervlak te worden gelost, getest en mogelijk opgeslagen. De ontvangstfaciliteiten dienen zodanig te worden ontworpen en geëxploiteerd dat schade aan de gezondheid van de mens en het plaatselijke milieu wordt voorkomen. Ze moeten aan dezelfde eisen voldoen als alle andere ontvangstfaciliteiten voor afvalstoffen.
1.2.9. Beoordeling van overige risico's
Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten. Aanvaarding van afvalstoffen is niet toegestaan als deze gevaarlijke stoffen bevatten of kunnen doen ontstaan die de gezondheid van de mens kunnen schaden, zoals ziektekiemen van besmettelijke ziekten.
2. AANVAARDINGSCRITERIA VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
2.1. Uitgesloten afvalstoffen
In het licht van de punten 1.2.1-1.2.8 is het niet toegestaan afvalstoffen die na storting ongewenste fysische, chemische of biologische veranderingen kunnen ondergaan, in ondergrondse opslagplaatsen te aanvaarden. Hierbij gaat het om de volgende afvalstoffen :
a) afvalstoffen, genoemd in artikel 5, lid 3, van de richtlijn afvalstoffen;
b) afvalstoffen en houders die onder de opslagomstandigheden met water of met het opberggesteente kunnen reageren, wat kan leiden tot :
- een verandering in het volume;
- het ontstaan van ontvlambare of toxische of explosieve stoffen of gassen; of
- andere reacties die de operationele veiligheid en/of de integriteit van de geologische barrière kunnen aantasten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in verenigbaarheidsgroepen worden ingedeeld; de verschillende groepen moeten in de opslagplaats fysiek gescheiden blijven.
c) afvalstoffen die biologisch afbreekbaar zijn;
d) afvalstoffen die een penetrante geur hebben;
e) afvalstoffen die een gas-luchtmengsel kunnen voortbrengen dat toxisch of explosief is; dit geldt in het bijzonder voor afvalstoffen die :
- toxische gasconcentraties teweegbrengen vanwege de partiële druk van hun bestanddelen;
- bij verzadiging binnen een houder concentraties vormen die hoger zijn dan 10 % van de concentratie die met de onderste explosiegrens overeenkomt;
f) afvalstoffen met onvoldoende stabiliteit om aan de geomechanische omstandigheden te beantwoorden;
g) afvalstoffen die onder de opslagomstandigheden ontvlambaar zijn of ontvankelijk zijn voor zelfontbranding, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels;
```

### flemish-vlarem-ii-1995 p-fa2203a8e7942053626ee5ad (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-1e20de52-7da9-406b-a457-2687c9e62d0c, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
h) afvalstoffen die ziektekiemen van besmettelijke ziekten bevatten of kunnen doen ontstaan (reeds bepaald in artikel 5, lid 3, onder c), van de richtlijn afvalstoffen).
2.2. Lijsten van afvalstoffen die geschikt zijn voor ondergrondse opslagplaatsen
Inerte afvalstoffen, gevaarlijke en niet gevaarlijke afvalstoffen, die niet krachtens 2.1 en 2.2 zijn uitgesloten, kunnen geschikt zijn voor ondergrondse opslagplaatsen.
De lidstaten kunnen lijsten opstellen van afvalstoffen die aanvaardbaar zijn in ondergrondse opslaginstallaties in overeenstemming met de klassen, vermeld in artikel 4 van de richtlijn afvalstoffen.
2.3. Risicobeoordeling van specifieke opslagplaatsen
Aanvaarding van afval op een bepaalde opslagplaats moet worden onderworpen aan een voor die opslagplaats specifieke risicobeoordeling.
De in punt 1.2 beschreven beoordelingen voor de op een ondergrondse opslagplaats te aanvaarden afvalstoffen dienen aan te tonen dat de mate van isolering van de biosfeer aanvaardbaar is. Aan de criteria dient onder opslagomstandigheden te worden voldaan.
2.4. Aanvaardbaarheidsvoorwaarden
Afvalstoffen mogen alleen worden opgeborgen in een ondergrondse opslagplaats die volledig is gescheiden van mijnbouwactiviteiten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in categorieën worden ingedeeld; de verschillende categorieën moeten in de opslagplaats fysiek gescheiden blijven.
3. AANVULLENDE OVERWEGINGEN : ZOUTMIJNEN
3.1. Belang van de geologische barrière
In de veiligheidsfilosofie voor zoutmijnen vervult het gesteente dat de afvalstoffen omgeeft, een dubbele rol :
- het fungeert als opberggesteente waarin de afvalstoffen worden ingekapseld.
- samen met de boven- en onderliggende ondoordringbare gesteentelagen (bijvoorbeeld anhydriet) werkt het gesteente als een geologische barrière, die is bedoeld om te voorkomen dat grondwater in de stortplaats binnendringt en om waar nodig te voorkomen dat vloeistoffen of gassen uit het opslaggebied ontsnappen. Schachten of boorgaten die door de geologische barrière heen gaan, moeten tijdens de exploitatie zijn afgedicht om binnendringing van water te voorkomen en moeten na beëindiging van de exploitatie van de stortplaats hermetisch worden afgesloten. Als de winning van mineralen langer doorgaat dan de exploitatie van de stortplaats, moet het stortgebied na beëindiging van de exploitatie worden afgedicht met een hydraulisch ondoordringbare dam die dient te worden gebouwd aan de hand van de berekende hydraulische bedrijfsdruk die met de diepte overeenkomt, zodat water dat in de nog geëxploiteerde mijn sijpelt, niet in het stortgebied kan doordringen.
- bij opslag in zoutmijnen wordt ervan uitgegaan dat het zout volledige insluiting biedt. De afvalstoffen zullen alleen met de biosfeer in contact komen bij een calamiteit of een gebeurtenis in de geologische tijd, zoals een aardverschuiving of erosie (bijvoorbeeld ten gevolge van het stijgen van de zeespiegel).
De kans dat de afvalstoffen tijdens de opslag veranderen, moet gering zijn. De gevolgen van dergelijke rampscenario's moeten in aanmerking worden genomen.
3.2. Langetermijnbeoordeling
Het aantonen van de veiligheid op lange termijn van de ondergrondse opslag in zoutgesteente dient voornamelijk te geschieden door het aanwijzen van zoutgesteente als de barrière. Zoutgesteente voldoet aan de eis dat het ondoordringbaar is voor gassen en vloeistoffen, dat het in staat is de afvalstoffen vanwege zijn convergente gedrag te omsluiten en dat het de afvalstoffen aan het einde van het transformatieproces geheel afsluit.
Het convergente gedrag van het zoutgesteente is derhalve niet in tegenspraak met de eis dat de onderaardse ruimten tijdens de exploitatiefase stabiel moeten zijn. De stabiliteit is van belang om de operationele veiligheid te waarborgen en de integriteit van de geologische barrière voor onbepaalde tijd te handhaven, zodat de biosfeer blijvend wordt beschermd. De afvalstoffen moeten permanent van de biosfeer worden geïsoleerd. Gecontroleerde verzakking van de deklaag of andere defecten die na verloop van lange tijd optreden, zijn alleen aanvaardbaar als kan worden aangetoond dat zich uitsluitend breukvrije transformaties zullen voordoen, dat de integriteit van de geologische barrière gehandhaafd blijft en dat er geen routes ontstaan waarlangs water in contact kan komen met de afvalstoffen of waarlangs afvalstoffen of bestanddelen ervan naar de biosfeer kunnen migreren.
```

### flemish-vlarem-ii-1995 p-f771d7c29977bd6ad86e3028 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c; excerpt; retrieve the complete passage with source.passages)

```text
4. AANVULLENDE OVERWEGINGEN : HARD GESTEENTE
Diepe opslag in hard gesteente wordt hier gedefinieerd als ondergrondse opslag op een diepte van enkele honderden meters, waarbij hard gesteente verschillende soorten stollingsgesteenten omvat zoals graniet of gneis, en ook sedimentgesteente zoals kalksteen en zandsteen kan omvatten.
4.1. Veiligheidsfilosofie
Diepe opslag in hard gesteente is een geschikte manier om te voorkomen dat toekomstige generaties met de verantwoordelijkheid voor de afvalstoffen worden belast, aangezien de opslagplaats een zodanige constructie dient te hebben dat deze passief is en geen onderhoud behoeft. Bovendien mag de constructie terugwinning van de afvalstoffen of de mogelijkheid tot het nemen van corrigerende maatregelen in de toekomst niet in de weg staan. Voorts dient de opslagplaats zo te zijn ontworpen, dat negatieve milieueffecten of mogelijke problemen die het resultaat zijn van de activiteiten van de huidige generatie, niet op toekomstige generaties worden afgewenteld.
Het hoofduitgangspunt van de veiligheidsfilosofie ten aanzien van de ondergrondse opslag van afvalstoffen is isolatie van de afvalstoffen van de biosfeer, alsmede natuurlijke binding aan de grond van verontreinigende stoffen die uit het afval weglekken. Voor sommige typen gevaarlijke stoffen en afvalstoffen is de noodzaak gebleken om de samenleving en het milieu te beschermen tegen voortdurende blootstelling gedurende lange perioden. Een lange periode betekent enkele duizenden jaren. Diepe opslag van afvalstoffen in hard gesteente kan inderdaad zulk een beschermingsniveau bieden. Deze opslag kan plaatsvinden in een voormalige mijn, waar de mijnbouwactiviteiten zijn beëindigd, of in een nieuwe opslaginstallatie.
In geval van opslag in hard gesteente is totale insluiting niet mogelijk. In dat geval moet een ondergrondse opslagplaats zodanig worden geconstrueerd, dat natuurlijke binding aan de grond in de omringende lagen de effecten van verontreinigende stoffen dermate opvangt, dat deze geenonomkeerbare negatieve effecten hebben op het milieu. Dit betekent dat het vermogen van de directe omgeving om verontreinigende stoffen af te zwakken en af te breken de aanvaardbaarheid van het vrijkomen van stoffen uit een dergelijke installatie zal bepalen.
Aan de eisen van de waterkaderrichtlijn van de EU (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). De beoordeling van een systeem voor diepe opslag dient op holistische wijze te geschieden, rekening houdend met de coherente functie van verschillende onderdelen van het systeem. Bij diepe opslag in hard gesteente zullen de afvalstoffen onder de grondwaterspiegel liggen. Artikel 11, lid 3, onder j), van de richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen. Voor diepe opslag in hard gesteente wordt aan deze eis voldaan door te voorkomen dat lozingen van gevaarlijke stoffen uit de opslagplaats de biosfeer en de voor de biosfeer toegankelijke bovenste delen van het grondwatersysteem bereiken in hoeveelheden of concentraties die schadelijke effecten zullen hebben. Daarom is een beoordeling van de waterstroombanen naar en in de biosfeer nodig.
Het effect van variabiliteit op het geohydraulische systeem dient te worden beoordeeld.
Bij diepe opslag in hard gesteente kan gasvorming optreden ten gevolge van aantasting van afvalstoffen, verpakking en aangelegde structuren op lange termijn. Hiermee dient rekening te worden gehouden bij het ontwerpen van locaties voor diepe opslag in hard gesteente.
Bijlage B
OVERZICHT VAN DE OPTIESVOOR STORTPLAATSEN WAARIN DE RICHTLIJN STORTEN VAN AFVALSTOFFEN VOORZIET
(Subafdeling 5.2.4.1)
Inleiding
Figuur 1 geeft een overzicht van de opties voor stortplaatsen voor afvalstoffen zoals die in de richtlijn betreffende het storten van afvalstoffen zijn opgenomen, samen met enkele voorbeelden van subcategorieën van de voornaamste stortplaatsklassen. Het uitgangspunt (linkerbovenhoek) is een afvalstof die moet worden gestort. Overeenkomstig artikel 6, onder a), van de richtlijn afvalstoffen is vóór het storten van de meeste afvalstoffen enige vorm van behandeling vereist. De algemene definitie van « behandeling « is vrij ruim en de invulling ervan wordt grotendeels aan de bevoegde instanties in de lidstaten overgelaten. Er wordt van uitgegaan dat de afvalstoffen niet tot een van de in artikel 5, lid 3, van de richtlijn afvalstoffen genoemde categorieën behoren.
Stortplaats voor inerte afvalstoffen
De eerste vraag die een antwoord behoeft, zou kunnen zijn of de afvalstoffen al dan niet als gevaarlijk zijn ingedeeld. Als de afvalstoffen niet gevaarlijk zijn (overeenkomstig de richtlijn betreffende gevaarlijke afvalstoffen (91/689/EG) en de huidige lijst van afvalstoffen), zou de volgende vraag kunnen zijn of de afvalstoffen al dan niet inert zijn. Als de afvalstoffen aan de criteria voor op een inerte stortplaats te storten afvalstoffen voldoen (klasse A, zie figuur 1 en tabel 1), is het toegestaan ze op een stortplaats voor inerte afvalstoffen te storten.
Inerte afvalstoffen kunnen ook op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort, mits ze voldoen aan de daarvoor geldende criteria (wat in het algemeen het geval zal zijn).
Stortplaats voor niet gevaarlijke afvalstoffen, met inbegrip van subcategorieën
Als de afvalstoffen noch gevaarlijk noch inert zijn, zijn ze niet gevaarlijk en moeten ze op een stortplaats voor niet gevaarlijke afvalstoffen worden gestort. De lidstaten kunnen in overeenstemming met hun nationale afvalbeheersstrategieën subcategorieën van stortplaatsen voor niet gevaarlijke afvalstoffen definiëren, zolang aan de eisen van de richtlijn afvalstoffen wordt voldaan. In figuur 1 worden de dr
[... 1670 more characters]
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn.
BIJLAGE 5.2.6.2. (vanaf 2008-08-25)
1. Beleid ter voorkoming van zware ongevallen
Het beleid ter voorkoming van zware ongevallen en het veiligheidsbeheersysteem van de exploitant moeten in verhouding staan tot de gevaren voor zware ongevallen die de afvalvoorziening oplevert. Bij de uitvoering daarvan zal met de volgende elementen rekening worden gehouden :
1° het preventiebeleid voor zware ongevallen moet de algemene doelen en handelingsbeginselen van de exploitant bevatten met betrekking tot de beheersing van de gevaren voor zware ongevallen;
2° het veiligheidsbeheersysteem moet het deel van het algemene beheersysteem omvatten dat betrekking heeft op de organisatiestructuur, de verantwoordelijkheden, de praktijken, de procedures, de processen en de middelen voor de vaststelling en de uitvoering van het beleid ter voorkoming van zware ongevallen;
3° het veiligheidsbeheersysteem moet ingaan op de volgende zaken :
a) organisatie en personeel - de taken en verantwoordelijkheden van het personeel dat betrokken is bij het beheer van grote gevaren, op alle niveaus van de organisatie; de opleidingsbehoeften van het personeel bepalen en het aanbieden van de noodzakelijke opleidingen, en zorgen voor betrokkenheid van werknemers en, als dat van toepassing is, toeleveringsbedrijven;
b) in kaart brengen en evalueren van grote gevaren - de goedkeuring en uitvoering van procedures voor het systematisch in kaart brengen van grote gevaren die voortkomen uit normale of bijzondere werkzaamheden, en beoordeling van de waarschijnlijkheid en ernst ervan;
c) operationele controle - de goedkeuring en uitvoering van procedures en instructies voor een veilige exploitatie, met inbegrip van het onderhoud, van de inrichting, processen, apparatuur en tijdelijke stilleggingen;
d) management van verandering - de goedkeuring en toepassing van procedures voor de planning van aanpassingen aan of het ontwerp van nieuwe afvalvoorzieningen;
e) planning voor noodsituaties - de goedkeuring en toepassing van procedures voor het in kaart brengen van voorzienbare noodsituaties door middel van systematische analyse, en voor het opstellen, testen en beoordelen van noodplannen om op dergelijke noodsituaties te reageren;
f) monitoring van de prestaties - de goedkeuring en toepassing van procedures voor de doorlopende beoordeling van de overeenstemming met de doelstellingen van het preventiebeleid voor zware ongevallen en het veiligheidsbeheersysteem van de exploitant, en de mechanismen voor het onderzoeken en het treffen van corrigerende maatregelen in gevallen van niet-naleving. De procedures moeten het systeem van de exploitant voor de rapportage van zware ongevallen of bijna-ongevallen bestrijken, in het bijzonder de voorvallen die te maken hebben met het falen van beschermende maatregelen, alsook het onderzoek daarnaar en de follow-up op basis van de verworven kennis;
g) audit en toetsing - de goedkeuring en toepassing van procedures voor de periodieke systematische toetsing van het preventiebeleid voor zware ongevallen en de effectiviteit en geschiktheid van het veiligheidsbeheersysteem; de gedocumenteerde toetsing van de prestaties van het beleid en het veiligheidsbeheersysteem en de bijstelling daarvan door het hoger kader. »
2. Informatie die aan de door de federale overheid aangewezen instantie bevoegd voor civiele veiligheid moet worden bezorgd met oog op de kosteloze en automatische verstrekking van deze informatie aan het betrokken publiek.
1. De naam van de exploitant en het adres van de afvalvoorziening;
2. De identiteit, met vermelding van de beklede functie, van de persoon die de informatie verstrekt;
3. Een bevestiging dat de afvalvoorziening is onderworpen aan de afdeling 5.2.6 en bijlagen 5.2.6.1 tot 5.2.6.3 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne en, indien van toepassing, dat de informatie met betrekking tot de in artikel 5.2.6.3.2. bedoelde elementen bij de bevoegde autoriteit is ingediend;
4. Een uitleg in duidelijke en begrijpelijke woorden van de werkzaamheid of werkzaamheden die op het terrein worden verricht;
5. De gangbare namen of de generieke namen of de algemene gevarenclassificatie van de stoffen en preparaten die bij de afvalvoorziening zijn betrokken, alsook van het afval dat tot een zwaar ongeval zou kunnen leiden, met een indicatie van hun belangrijkste gevaarskenmerken;
```

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-0b8820aec7f0019b8e77124b (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
rekening houdend met het totaalsysteem van de afvalstoffen, de aangelegde structuren en onderaardse ruimten en het opberggesteente.
Uitvoering van de risicobeoordeling van de installatie dient te geschieden voor zowel de operationele als de postoperationele fase. Op grond van deze beoordelingen is het mogelijk de vereiste beheersings- en veiligheidsmaatregelen vast te stellen en de aanvaardingscriteria te formuleren.
Er wordt een geïntegreerde prestatiebeoordelingsanalyse gemaakt, bestaande uit de volgende onderdelen :
1. geologische beoordeling,
2. geomechanische beoordeling,
3. hydrogeologische beoordeling,
4. geochemische beoordeling,
5. beoordeling van het effect op de biosfeer,
6. beoordeling van de operationele fase,
7. langetermijnbeoordeling,
8. beoordeling van het effect van alle oppervlaktevoorzieningen ter plaatse.
1.2.1. Geologische beoordeling
Een diepgaand onderzoek naar of grondige kennis van de geologische gesteldheid van een stortplaats is vereist. Dit houdt in onderzoek naar en analyse van de soorten gesteenten, de bodem en de topografie. De geologische beoordeling dient aan te tonen of de stortplaats geschikt is voor ondergrondse opslag. De beoordeling dient ook de locatie, frequentie en structuur van breuken of scheuren in omringende geologische lagen en het mogelijke effect van seismische activiteit op deze structuren te betreffen. Ook dient onderzoek te worden gedaan naar alternatieve locaties voor ondergrondse opslag.
1.2.2. Geomechanische beoordeling
De stabiliteit van de onderaardse ruimten moet worden aangetoond door middel van passende onderzoeken en prognoses. Het gestorte afval dient deel uit te maken van deze beoordeling. De processen dienen op systematische wijze te worden geanalyseerd en gedocumenteerd.
Aangetoond dient te worden :
1. dat tijdens en na de vorming van de onderaardse ruimten geen vervorming in de ruimte zelf of aan het aardoppervlak is te verwachten die afbreuk kan doen aan de exploitatie van de ondergrondse opslagplaats of een weg naar de biosfeer kan verschaffen;
2. dat het draagvermogen van de onderaardse ruimte voldoende is om instorting ervan tijdens de exploitatie te voorkomen;
3. dat het gestorte materiaal de noodzakelijke stabiliteit moet hebben die verenigbaar is met de geomechanische eigenschappen van het opberggesteente.
1.2.3. Hydrogeologische beoordeling
```

### flemish-vlarem-ii-1995 p-16f0a978c65455df75aa2af3 (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
§ 2. In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden voor in dit punt vermelde specifieke parameters
(behalve opgeloste organische koolstof ( « Dissolved Organic Carbon « of « DOC « ) in artikel 5.2.4.1.7, § 4, 1°, artikel 5.2.4.1.8, § 5, artikel 5.2.4.1.9, § 3 en artikel 5.2.4.1.10, § 4, BTEX, PCB's en minerale olie in artikel 5.2.4.1.7, § 4, 2°, totaal organische koolstof ( « Total Organic Carbon « of « TOC « ) en pH in artikel 5.2.4.1.9, § 4 en gewichtsverlies bij gloeien ( « Loss on Ignition « « LOI « ) en/of TOC in artikel 5.2.4.1.10, § 5, en met beperking van de mogelijke verhoging van de grenswaarde voor TOC in artikel 5.2.4.1.7, § 4, 2° tot twee maal de grenswaarde) aanvaardbaar, indien :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving, en
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de in dit punt voor die specifieke parameters genoemde grenswaarden, op basis van een risicoanalyse geen extra risico voor het milieu zullen opleveren.
```

### flemish-vlarem-ii-1995 p-188d8e25c16e6961d869ba1a (cited by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
ART. 5.2.4.1.11. (vanaf 2014-10-04)
Criteria voor ondergrondse opslagplaatsen
Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling.
Op ondergrondse opslagplaatsen voor inerte afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.7 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor niet gevaarlijke afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.8 en artikel 5.2.4.1.9 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor gevaarlijke afvalstoffen is aanvaarding van afvalstoffen alleen toegestaan als ze in overeenstemming zijn met de veiligheidsbeoordeling voor deze specifieke opslagplaatsen. In dit geval zijn de onder artikel 5.2.4.1.10 vermelde criteria niet van toepassing. Wel dienen de afvalstoffen te worden onderworpen aan de in punt A beschreven aanvaardingsprocedure.
```

### flemish-vlarem-ii-1995 p-7f590c72c314921548115c99 (context by lk-18acbe6f-bf44-40eb-be35-50c557dffd72, lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
ART. 5.2.4.6.2. (vanaf 2014-10-04)
Water-, percolaat- en gascontrole
Monsters van percolaat en eventueel aanwezig opper­vlaktewater worden op representatieve plaatsen ver­gaard. Het bemonsteren en meten (volume en samen­stelling) van het percolaat gebeurt afzonderlijk op elk punt waar percolaat uit de stortplaats vrijkomt. De controle van het eventueel aanwezige oppervlakte­water wordt uitgevoerd op ten minste twee punten, één stroomopwaarts en één stroom­af­waarts van de stort­plaats.
De gascontrole moet representatief zijn voor elk gedeel­te van de stortplaats.
Voor percolaat en water wordt voor controle een mon­ster genomen dat representatief is voor de ge­middelde samenstelling.
Voor categorie 1 en 2 stortplaatsen wordt het perco­laatwater volgens de frequentie aangegeven in onder­staande tabel bemonsterd en geanalyseerd door een erkend laboratorium in de discipline water, deeldomein afvalwater als vermeld in artikel 6, 5°, a), van het VLAREL. Het gezuiverde percolaat dat wordt geloosd wordt minstens maandelijks bemon­sterd en geanalyseerd. Deze controle (bemonstering en ana­lyse) worden voortgezet gedurende de periode van nazorg tot zolang percolaatwater wordt gevormd. De te analyseren stoffen omvatten ten minste de algemene kwaliteitsparameters (temperatuur, pH, geleidbaarheid, normale kationen en anionen) aange­vuld met de rele­vante verontreinigingsparameters (zware metalen, orga­nische stoffen) die worden vast­gelegd op basis van de samenstelling van de gestorte afvalstoffen. De lijst van parameters die bij de ana­lyses bepaald worden, draagt de goedkeuring van de Openbare Vlaamse Afvalstoffenmaat­schappij .
Op stortplaatsen met een actieve ontgassing wordt de samenstelling van het stortgas bepaald volgens de fre­quentie aangegeven in onderstaande tabel:
| Exploitatiefase | Nazorgfase
1.1 Hoeveelheid percolaat | Maandelijks 1,3 | Halfjaarlijks 3
1.2 Samenstelling percolaat 2 | Driemaandelijks 3 | Halfjaarlijks
1.3 Hoeveelheid en samenstelling van het oppervlaktewater 7 | Driemaandelijks 3 | Halfjaarlijks
2.4 Potentiële gasuitstoot en atmosferische druk 4 (CH4, CO2, O2, H2S, H2 enz...) | Maandelijks 1, 5 | Halfjaarlijks 6
Nota's: (1) De frequentie kan worden aangepast aan de hand van de mofologie van het gestorte afval in tumulusvorm, bedolven, enz. Dit moet in de vergunning worden vermeld. (2) De te meten parameters en te analyseren stoffen variëren naargelang van de samenstelling van het gestorte afval. Ze worden vermeld in de vergunning en weerspiegelen de uitloogkenmerken van de afvalstoffen. (3) Als de evaluatie van de gegevens aangeeft dat langere tussenpozen even effectief zijn, kunnen deze tussenpozen worden aangepast. Voor percolaten wordt de geleidbaarheid minstens eenmaal per jaar bepaald. (4) Deze metingen hebben hoofdzakelijk betrekking op het gehalte organisch materiaal in de afvalstoffen. (5) Ch4, CO2, O2 regelmatig, andere gassen naar behoefte, afhankelijk van de samenstelling van de gestorte afvalstoffen, waarbij ernaar gestreefd wordt de uitloogeigenschappen te weerspiegelen. (6) De doelmatigheid van het gasopvangsysteem wordt regelmatig gecontroleerd. (7) Op grond van de kenmerken van het stortterrein mag de bevoegde instantie bepalen dat deze metingen niet vereist zijn.
| Exploitatiefase | Nazorgfase
1.1 Neerslaghoeveelheid | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.2 Temperatuur min. max., 14.00 h MET) | Dagelijks | Maandgemiddelde
1.3 Heersende windrichting en -kracht | Dagelijks | Niet vereist
1.4 Verdamping lysimeter (1) | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.5 Luchtvochtigheid 14.00 h MET | Dagelijks | Maandgemiddelde
(1) of met een ander geschikte methode
```

### flemish-vlarem-ii-1995 p-2e50cef0a6e66de6549382e1 (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
ART. 5.2.5.6.3. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-1a6cb9a1435e28069e6c1553 (cited by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 1. De periode van nazorg voor de monostortplaats bedraagt ten minste 30 jaar. De periode van nazorg vangt aan op datum van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de monostortplaats. De vergunningverlenende overheid kan de periode van nazorg verlengen op verzoek van de toezichthoudende overheid of van de Openbare Vlaamse Afvalstoffenmaatschappij en op basis van de evolutie van de grondwaterkwaliteit, het gedrag van de stortplaats, zettingen, de vorming van percolaat of stortgassen, of andere gebeurtenissen die een nadelige invloed op het milieu hebben.
```

### flemish-vlarem-ii-1995 p-126aea1bd03615119ea944ab (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 2. De nazorgactiviteiten omvatten minstens de volgende punten :
1° de instandhouding en het onderhoud van de volgende infrastructuur : de omheining en toegangspoorten; de wegenis op het afgewerkte terrein;
2° het beheer van de begroeiing;
3° de regelmatige controle van de toestand van de afwerkingslagen, stortdijken en taluds eventuele zettingen en erosie na te gaan, met inbegrip van eventuele herstelwerkzaamheden;
4° de instandhouding en het onderhoud van de drainagesystemen met inbegrip van het afpompen en het zuiveren van het nog gevormde percolaat;
5° de instandhouding, het onderhoud en de exploitatie van de ontgassingsinfrastructuur, met inbegrip van de gasfakkel;
6° de instandhouding en het onderhoud van de meetputten voor grondwater met inbegrip van het uitvoeren van de in de vergunning opgelegde controles en metingen;
7° de jaarlijkse rapportering zoals opgelegd in de vergunning.
```

### flemish-vlarem-ii-1995 p-ff90ccffbb3ed61b1ca7c94d (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 5. Een stortplaats of een gedeelte daarvan wordt pas als definitief afgewerkt beschouwd, wanneer de toezichthoudende overheid na het uitvoeren van een eindinspectie ter plaatse en na het beoordelen van alle verslagen die de exploitant heeft ter beschikking gesteld, een proces-verbaal houdende definitieve afwerking van de stortplaats opgesteld heeft.
De toezichthoudende overheid bezorgt de exploitant een kopie van dit proces-verbaal. Een en ander doet in geen geval af aan de verantwoordelijkheid van de exploitant uit hoofde van de vergunningsvoorwaarden.
```

### flemish-vlarem-ii-1995 p-8e03b3f10bf498a4c9662676 (cited by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 6. De exploitant blijft, nadat de stortplaats definitief is gesloten, verantwoordelijk voor onderhoud, toezicht en controle in de nazorgfase zolang de vergunningverlenende overheid zulks nodig acht, rekening houdend met de tijd gedurende welke de stortplaats gevaar kan opleveren. De exploitant van de stortplaats is verantwoordelijk voor toezicht op en analyse van het stortplaatsgas, het stortplaatspercolaat en het grondwater in de omgeving van de stortplaats, zolang de vergunningverlenende overheid van oordeel is dat een stortplaats gevaar voor het milieu kan opleveren en onverminderd eventuele andere wetgeving met betrekking tot de aansprakelijkheid van de houder van het afval. De exploitant stelt de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaatschappij in kennis van alle significante nadelige milieueffecten die bij de controleprocedures aan het licht zijn gekomen en geeft gevolg aan het besluit van de bevoegde autoriteit omtrent de aard en het tijdstip van de uit te voeren corrigerende maatregelen.
```

### flemish-vlarem-ii-1995 p-ebe24379e89b2e39ee7ecaa0 (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
ART. 5.2.5.6.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e7710e3981b3572eca59ec52 (context by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART 5.53.6.1/1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-4026e9f42b4fc21cec648144 (cited by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART 5.53.6.1/2.1. (vanaf 2024-10-06)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ea4f02aaa79d9a12b535ce6c (cited by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART 5.53.6.1/2.2. (vanaf 2024-10-06)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik.
Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
```

### flemish-vlarem-ii-1995 p-64c0d467e1dd4c0c24f6dcdb (cited by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART 5.53.6.1/2.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c8eb700680193220d0870d35 (context by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART. 5.53.6.2.1. (vanaf 2025-04-08)
Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, en rubriek 53.6, 2°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

### flemish-vlarem-ii-1995 p-68d1a37a8f3433d58c2298ae (context by lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e)

```text
§ 1. Dit punt B beschrijft de criteria voor het aanvaarden van afvalstoffen in elke stortplaatscategorie, met inbegrip van de criteria voor ondergrondse opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§ 2....
```

### flemish-vlarem-ii-1995 p-c6ae632584b3dad89292cb6d (cited by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.3.1. (vanaf 2022-11-26)
De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Indien zich tussen de debietmeter en de kop van de put enig verwijderbaar stuk bevindt kan dit door de met toezicht belaste ambtenaren verzegeld worden. Na elke debietmeter wordt een kraan geplaatst met een inwendige schroefdraad geschikt voor de aansluiting van een buis met uitwendige diameter van één duim.
```

### flemish-vlarem-ii-1995 p-57d5ade63fb89a6a55777762 (context by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.5.2. (vanaf 2022-11-26)
De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige grondwaterwinning en de bijbehorende peilputten, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (context by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | 1
2° andere bestaande drainering dan de drainering, vermeld in punt 1° | 3
3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | 3 | | N
4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | 2
5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
1° | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
| a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | 3
| b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | 2 | W
2° | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| 3° | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | 3
| | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
```

### flemish-vlarem-ii-1995 p-7d0aede89e6c264a85c17d66 (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 2.7.1.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-84d4d6cac29cc2a747f53246 (cited by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
§ 1. Overeenkomstig artikel 15 van de EG-richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van deze EG-richtlijn, waarin speciaal aandacht wordt geschonken aan de Vlaamse strategieën die krachtens artikel 5 van dezelfde richtlijn aangaande afvalstoffen en vormen van behandeling die niet op een stortplaats mogen worden aanvaard, moeten worden ontwikkeld. Dat verslag wordt opgesteld aan de hand van een vragenlijst of schema opgesteld door de Europese Commissie volgens de procedure van artikel 6 van EG-richtlijn 91/692/EEG.
```

### flemish-vlarem-ii-1995 p-47dc5c3f1c8d1821cb3ae67d (cited by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
§ 2. Het verslag wordt aan de Europese Commissie toegezonden, telkens binnen negen maanden na afloop van de periode van drie jaar waarop het betrekking heeft.
```

### flemish-vlarem-ii-1995 p-c97e85c9c4508de9503e3803 (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 2.7.1.3. (vanaf 2013-09-20)
Overeenkomstig artikel 72 van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van hoofdstuk IV van die EG-richtlijn.
Het verslag wordt elektronisch aan de Europese Commissie toegezonden.
Het verslag wordt door de OVAM gepubliceerd.
```

### flemish-vlarem-ii-1995 p-e134a9e5c214bd1d237095e7 (context by lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.3.2. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-7ee5286c659bd263c4a4e843 (cited by lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:
1° een vleugelradmeter of meter met schroef van het Woltman type;
2° een dynamische turbinemeter;
3° een elektromagnetische meter;
4° een ultrasone meter;
5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
```

### flemish-vlarem-ii-1995 p-f0d19b57d60b06f9c4398ba1 (context by lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§ 2. ...
```

