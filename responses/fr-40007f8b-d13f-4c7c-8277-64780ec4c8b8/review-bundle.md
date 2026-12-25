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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at 010a59240a907d50a7af7e4a66282d3980285f7d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 010a59240a907d50a7af7e4a66282d3980285f7d"
 }
]
```

## lk-168338db-2e35-43b1-8915-bcb7091fa213

- inputSha256: `aaeba0e7b22bde0e79621f115b19103a8f7e660e6d9447a2b9e6412d8c9b031f`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (cited), ghent-lez-price-regulation-2025-12-17/p-63f3dd8d771ec335c9babee2 (cited), ghent-lez-price-regulation-2025-12-17/p-d86e2155567e28ac703e97e2 (context), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-168338db-2e35-43b1-8915-bcb7091fa213","kind":"financial","title":"Ghent LEZ fee regulation, art. 4 § 1 a: vehicles that pay the ordinary admission fee (Euro 4/IV diesels not eligible for the reduced tariff; specially equipped infrastructure vehicles and emergency vehicles with a Euro 3/III diesel; ceremonial vehicles); amounts for 2026 only (1 January to 31 December 2026), per 1 week / 1 month / 4 months / 1 year: class A EUR 30/60/160/420, class B EUR 45/105/350/1,010, class C EUR 55/140/475/1,405; from 1 January 2027 the yearly indexed amounts apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"Voor volgende voertuigen geldt er een gewoon tarief:\n- de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV en die niet onder b. vallen;\n- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan\nEuronorm 3 of III en die ofwel:\no blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust\nvoor toezicht, controle en onderhoud van infrastructuur en installaties van\nalgemeen belang;\no door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-63f3dd8d771ec335c9babee2","quote":"bescherming of de brandweer, gebruikt worden voor noodsituaties of voor\nreddingsoperaties (zie art. 2, Definities);\n- de motorvoertuigen die vallen onder categorie M of N en die bedoeld zijn voor ceremonieel\nvervoer (zie art. 2, Definities)."},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-63f3dd8d771ec335c9babee2","quote":"GEWOON TARIEF 1 week 1 maand 4 maand 1 jaar\n(basistarief 2026 in euro)\nTariefklasse A 30 60 160 420\nTariefklasse B 45 105 350 1010\nTariefklasse C 55 140 475 1405"},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"},{"id":"e5","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"§1 De tarieven in dit reglement, met uitzondering van het tarief laattijdige registratie, worden\njaarlijks geïndexeerd aan de hand van deze formule:"},{"id":"e6","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"Nieuw tarief: het tarief voor het komende kalenderjaar\nBasistarief: het tarief in dit reglement (het tarief van 2026)"}],"actor":{"text":"Applicant for a paid LEZ admission for a vehicle in the ordinary-tariff group (for example a contractor's Euro 4 diesel van, or a Euro 3 diesel vehicle specially equipped for infrastructure maintenance).","evidenceIds":["e1"]},"action":{"text":"Pays the ordinary tariff for the chosen admission period and tariff class: in 2026 the amounts of the 2026 table, in each later calendar year those amounts as indexed for that year.","evidenceIds":["e1","e3","e5","e6"]},"conditions":[{"text":"M or N diesel vehicles meeting Euro 4/IV that do not fall under the reduced tariff (b).","evidenceIds":["e1"]},{"text":"M or N diesel vehicles meeting Euro 3/III that are, by construction, equipment or other permanent features, specially equipped for supervision, inspection and maintenance of infrastructure and installations of general interest.","evidenceIds":["e1"]},{"text":"M or N diesel vehicles meeting Euro 3/III used by or for the army, police, road manager, civil protection or fire brigade for emergencies or rescue operations, and M or N vehicles intended for ceremonial transport.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The amounts in this record are the tariffs of calendar year 2026. The last day on which they are the tariff to pay is 31 December 2026.","evidenceIds":["e3","e6"]},{"text":"From 1 January 2027 other amounts can apply: every year the 2026 tariffs are indexed for the coming calendar year.","evidenceIds":["e5","e6"]},{"text":"The list of vehicles that pay this tariff applies from 1 January 2026 and has no end date in the text.","evidenceIds":["e4"]}],"quantities":[{"text":"Amounts in euro for 2026 (1 January up to and including 31 December 2026) for 1 week / 1 month / 4 months / 1 year: class A 30 / 60 / 160 / 420; class B 45 / 105 / 350 / 1,010; class C 55 / 140 / 475 / 1,405.","evidenceIds":["e3","e6"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 4 is marked as amended by the council in December 2025 with effect from 1 January 2026. The archived text is the version of December 2025; a later change by the council, also one for 2027, was not checked. The indexed amounts for 2027 are not in the archive: do not use the 2026 amounts for 2027.","Which vehicles need a paid admission at all, and the definitions (Euro norms, emergency use, ceremonial transport, ambulant trade) follow the Ghent LEZ regulation and the Flemish LEZ decree (other sources such as ghent-lez-regulation-2026), which were not re-read here; the fee regulation does not itself grant access.","The indexing formula is in lk-d4cfe5c0-bf72-402c-90e4-facda31f0350. The text does not say which year counts for an admission that is requested or paid in one calendar year and runs into the next: UNKNOWN. It does not say whether the amounts include VAT. The higher tariffs I and II for ambulant trade (art. 4 § 1 c), the LEZ day pass (EUR 45) and the late-registration fee (EUR 75) in p-d86e2155567e28ac703e97e2 and p-3336bf12d6708f70779b5713 were read and not claimed.","Whether a given construction vehicle is 'specially equipped for supervision, inspection and maintenance of infrastructure' is a matter for the LEZ regulation and the city; Flie must not decide it.","Research proposition only: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4"],"note":"Art. 4 of the fee regulation, as amended by the council in December 2025, applies from 1 January 2026. Earlier versions of art. 4 applied before that date and are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the list of vehicles, nor for the 2026 table as the basis for later years. As amounts to pay, the figures in this record end on 31 December 2026: from 1 January 2027 the indexed tariffs apply, which are not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-29bdf983-193c-40df-b0f2-19f0f3b24cde

- inputSha256: `42745fff6f55da6fd9cca1b36beaa75e675e8fe05ee40e5927be7985efede126`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f1f5bee5814e62d1fd64763c (context), brussels-lez-decree-2018-consolidated-2026-11/p-08b48fca1c29a01c1fee4e64 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-7fa82446d7246fa19a251258 (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context), brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-b40343b9edc2fcfa3c93f431 (context), brussels-lez-amendment-2026-09-17/p-12dd24cd3b3d42ecfe0dedd6 (context), brussels-lez-amendment-2026-09-17/p-40345026e13b47144db22bd4 (cited), brussels-lez-amendment-2026-09-17/p-b23871f36bee008d4aa44184 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29bdf983-193c-40df-b0f2-19f0f3b24cde","kind":"deadline","title":"Brussels LEZ decree of 25 January 2018 art. 8, third and fourth paragraphs: the Brussels tax authority (Brussel Fiscaliteit; from 1 January 2027 at the latest the tax department of Atlas.brussels) decides on a derogation request within 62 days counted from the seventh day after receipt; without a decision notified within that period the derogation counts as refused","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar."},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking."},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-08b48fca1c29a01c1fee4e64","quote":"gedaan via de eBox van de geadresseerde wanneer deze heeft ingestemd met de elektronische ontvangst van berichten via de eBox."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-08b48fca1c29a01c1fee4e64","quote":"(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°."},{"id":"e6","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit."},{"id":"e7","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;"},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-a4a349373cc0624f3992e882","quote":"(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e10","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-40345026e13b47144db22bd4","quote":"Overwegende dat de opdrachten uitgevoerd door de Gewestelijke Overheidsdienst Brussel Fiscaliteit ten laatste vanaf 1 januari 2027, zullen worden uitgevoerd door het departement Fiscale Diensten binnen Atlas.brussels"}],"actor":{"text":"The Brussels tax authority: Brussel Fiscaliteit until the change, the tax department of Atlas.brussels after it (1 January 2027 at the latest).","evidenceIds":["e1","e8","e7","e6"]},"action":{"text":"Decides on the derogation request and notifies the decision within the period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"From 15 July 2026 notifications by the authority go to the eBox of the addressee who has agreed to receive messages electronically through it.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The period does not concern the derogations that the authority grants without a request.","evidenceIds":["e5"]}],"timing":[{"text":"62 days, counted from the seventh day after receipt of the request. No decision notified within that period equals a refusal.","evidenceIds":["e1","e2"]},{"text":"Which authority: art. 8 speaks of 'Brussel Fiscaliteit', and art. 1, 2° says what that means. Until the change it is the regional public service Brussel Fiscaliteit (Gewestelijke Overheidsdienst Brussel Fiscaliteit). After the change it is the tax department of Atlas.brussels (het departement Fiscale Diensten van Atlas.brussels), which takes over the tasks. The change takes place on the date set by the competent minister or, without such a decision, on 1 January 2027, so on 1 January 2027 at the latest.","evidenceIds":["e8","e7","e6","e10","e9"]}],"quantities":[{"text":"62 days, starting from the seventh day after receipt.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the decree of the Brussels Government of 25 January 2018 on the low-emission zone, in Dutch (brussels-lez-decree-2018-consolidated-2026-11), text updated to 9 July 2026. The French text of art. 8 was not compared. No decision of a minister with an earlier date for the change to Atlas.brussels is archived, so before 1 January 2027 check which of the two is in charge. The new address, portal and form were not checked. The change itself is in lk-79580889-f2a1-4f41-9581-ad14854a4f64.","The same effect of silence is set by art. 3.2.23 § 1, second paragraph, of the Brussels Air, Climate and Energy Code (record lk-81aea9df-539a-4573-9f86-473fe6a61a75). This record states the rule of the Government decree, which also sets the period for deciding.","Whether the days are calendar days, and how the seventh day is counted, is not stated in art. 8: UNKNOWN.","The request is in record lk-0e109133-60be-467e-acc4-311aaf612c7a and the appeal against a refusal, also a silent one, in lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd.","Split on 25 December 2026 from lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee; this record states only the decision period and the refusal by silence.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-15","evidenceIds":["e4"],"note":"The eBox rule of art. 14/2, stated as a condition, started on this day; it is the latest start among the parts that apply today. The period of 62 days and the refusal by silence are older: they carry no amendment mark and their first start was not established. The replacement of the authority by the tax department of Atlas.brussels does not apply from this date but later, on 1 January 2027 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule in the archived text. Only the authority changes, on 1 January 2027 at the latest. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee","evidenceIds":["e1"],"note":"Atomic successor: the decision period and the refusal by silence."}]}
```

## lk-3b55890d-21e2-4d93-9178-207fb56cc615

- inputSha256: `7fd70c5ab1dd4f896713b7fa5e57e2a215be041f3ceb43c07feadc033d69b809`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-b0e5b2721f2481c544cd412b (context), brussels-renovation-premiums-decree-2022/p-0e29c3f7fb9eea31432ed2f8 (cited), brussels-renovation-premiums-decree-2022/p-fd5a135d2d3c7bd26bc6877e (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context), brussels-renolution-premiums-guidance-2026-12-nl/p-7d8e5f1409478d28b5b69290 (context), brussels-renolution-premiums-guidance-2026-12-nl/p-e69fbd0ab8948ae258fe7f29 (cited), brussels-renolution-premiums-guidance-2026-12-nl/p-7a559cd9fd765d19a7d03d1b (context), brussels-renolution-premiums-guidance-2026-12-fr/p-b00953f4fd2f6504b62d181a (context), brussels-renolution-premiums-guidance-2026-12-fr/p-a0438d2aed4a3e64ba6d84e2 (cited), brussels-renolution-premiums-guidance-2026-12-fr/p-b3c7eaa6b34345e3a7c4390e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b55890d-21e2-4d93-9178-207fb56cc615","kind":"deadline","title":"Brussels RENOLUTION premium decree of 31 March 2022 (at present no application possible with a final invoice of 2025 or 2026, says the regional site be.brussels, guidance read on 25 December 2026), art. 16: the competent administration makes its decision on a premium application known within ninety days of receiving it; if the application is incomplete it tells the applicant which documents or information are missing, these must be supplied within ninety days (the applicant may ask for thirty more days before that period ends), the decision period is suspended meanwhile, and otherwise the application is declared inadmissible","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"De beslissing over de premieaanvraag wordt door het bevoegd bestuur binnen negentig dagen na de ontvangst van de aanvraag, bekendgemaakt."},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"Indien de aanvraag onvolledig is, deelt het bevoegde bestuur dit mee aan de aanvrager met vermelding van de ontbrekende documenten of inlichtingen die binnen een termijn van negentig dagen dienen te worden ingediend."},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"Voor het verstrijken van de termijn, bedoeld in het eerste lid, kan de aanvrager een bijkomende termijn van dertig dagen vragen om zijn dossier te vervolledigen."},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"wordt opgeschort tijdens de termijn, bedoeld in het eerste lid, eventueel verlengd in overeenstemming met het tweede lid."},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"Indien het geheel van de documenten, gevraagd in overeenstemming met de eisen in dit besluit, niet binnen een termijn van negentig dagen, bedoeld in het eerste lid, die eventueel werd verlengd conform het tweede lid, werd bezorgd, wordt de aanvraag niet-ontvankelijk verklaard."},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."},{"id":"e13","sourceId":"brussels-renolution-premiums-guidance-2026-12-nl","passageId":"p-e69fbd0ab8948ae258fe7f29","quote":"Op dit moment is er nog geen regeringsbeslissing over eventuele RENOLUTION-premies in 2025 en/of 2026. Op dit moment kunnen er geen premie-aanvragen met eindfactuur 2025 of 2026 worden ingediend."},{"id":"e14","sourceId":"brussels-renolution-premiums-guidance-2026-12-fr","passageId":"p-a0438d2aed4a3e64ba6d84e2","quote":"A ce jour, il n’y a pas de décision gouvernementale concernant d’éventuelles Primes RENOLUTION 2025 et/ou 2026. À ce stade, aucune demande de prime ne peut être introduite pour des factures de solde datées de 2025 ou 2026."}],"actor":{"text":"The competent administration (decision and notice of incompleteness); the premium applicant (completion of the file).","evidenceIds":["e5","e6","e7"]},"action":{"text":"The competent administration makes its decision known within ninety days of receipt of the application; for an incomplete application it informs the applicant of the missing documents or information, which the applicant must supply within ninety days.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Guidance, not law: the page of the Brussels-Capital Region on be.brussels, read on 25 December 2026, says that at this moment there is no government decision on possible RENOLUTION premiums for 2025 and/or 2026, and that at this moment no premium application with a final invoice of 2025 or 2026 can be filed. The page does not mention applications that were already filed; for those the periods of art. 16 stand as stated here.","evidenceIds":["e13","e14"]},{"text":"The completion procedure applies when the application is incomplete.","evidenceIds":["e6"]}],"timing":[{"text":"Decision: made known (bekendgemaakt) within ninety days of receipt of the application; that initial period is suspended during the completion period, as extended.","evidenceIds":["e5","e10"]},{"text":"Completion: ninety days; before it ends the applicant may ask for an additional thirty days; if the requested documents are not all supplied within that (extended) period, the application is declared inadmissible.","evidenceIds":["e6","e7","e8"]}],"limitations":["Passages read: arts. 12, 13, 14 and 16 (p-b199b9e9b730f60da1ad9d9d, p-b615a1f53346bd45a10ce8a5, p-38995dfabb56c1b9aa0070b3, p-d7e8b69c236978988e8886e9, p-0e29c3f7fb9eea31432ed2f8).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. The archived guidance page gives no start date for the closure and no legal ground, and says that it describes the present moment; a later government decision can change it. No archived text repeals the decree. An invoice of 2024 or earlier is past the twelve months of art. 12, § 1 (lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a).","Art. 16 states no consequence if the administration does not decide within ninety days; none is assumed. An application lacking only the income elements of art. 13, 2°, c) and 3°, d) is deemed complete (art. 13, last paragraph; see lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a). Art. 14 lets the administration ask for further elements during the procedure; art. 16 suspends the decision period only during the completion period of § 2, first paragraph. Whether 'dagen' are calendar days is not stated in the passages read. The applicant's filing conditions and twelve-month deadline (art. 12, § 1) are stated in the sibling successor lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a.","For Flie: the office could note, as information only, that the customer's premium file may be returned as incomplete with a ninety-day completion period; Flie never applies for a premium or tells a customer that works qualify; the customer and the administration decide.","Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8","evidenceIds":["e5","e6","e7","e8"],"note":"Atomic successor: art. 16 (decision period, completion of an incomplete file, suspension, inadmissibility)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e11","e12"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. Art. 16, with the periods of ninety and thirty days, shows no later amendment."},"applicationUntil":{"status":"UNKNOWN","note":"No end date and no repeal in the archived text. be.brussels (guidance, read on 25 December 2026) says that no application with a final invoice of 2025 or 2026 can be filed at this moment; since when and until when is not known."},"verifiedOn":"2026-12-25"}}
```

## lk-516a2659-947d-49de-aeef-3ba7c7f3cbff

- inputSha256: `8bb3658f93711891e99f2dabb3c804727040a2b7f96ba8330ff675654ec4e367`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context), brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-b40343b9edc2fcfa3c93f431 (context), brussels-lez-amendment-2026-09-17/p-12dd24cd3b3d42ecfe0dedd6 (context), brussels-lez-amendment-2026-09-17/p-40345026e13b47144db22bd4 (cited), brussels-lez-amendment-2026-09-17/p-b23871f36bee008d4aa44184 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-516a2659-947d-49de-aeef-3ba7c7f3cbff","kind":"obligation","title":"Brussels LEZ decree of 25 January 2018 art. 8, ninth paragraph: the applicant must inform the Brussels tax authority (Brussel Fiscaliteit; from 1 January 2027 at the latest the tax department of Atlas.brussels) without delay when the conditions of the derogation are no longer met","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking."},{"id":"e2","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit."},{"id":"e3","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-a4a349373cc0624f3992e882","quote":"(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e6","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-40345026e13b47144db22bd4","quote":"Overwegende dat de opdrachten uitgevoerd door de Gewestelijke Overheidsdienst Brussel Fiscaliteit ten laatste vanaf 1 januari 2027, zullen worden uitgevoerd door het departement Fiscale Diensten binnen Atlas.brussels"}],"actor":{"text":"The applicant who holds a derogation.","evidenceIds":["e1"]},"action":{"text":"Informs the Brussels tax authority when the conditions of the derogation are no longer met: Brussel Fiscaliteit until the change, the tax department of Atlas.brussels after it (1 January 2027 at the latest).","evidenceIds":["e1","e4","e3","e2"]},"conditions":[{"text":"The applicant no longer meets the conditions of the derogation.","evidenceIds":["e1"]}],"timing":[{"text":"Without delay (onverwijld); no number of days is set.","evidenceIds":["e1"]},{"text":"Which authority: art. 8 speaks of 'Brussel Fiscaliteit', and art. 1, 2° says what that means. Until the change it is the regional public service Brussel Fiscaliteit (Gewestelijke Overheidsdienst Brussel Fiscaliteit). After the change it is the tax department of Atlas.brussels (het departement Fiscale Diensten van Atlas.brussels), which takes over the tasks. The change takes place on the date set by the competent minister or, without such a decision, on 1 January 2027, so on 1 January 2027 at the latest.","evidenceIds":["e4","e3","e2","e6"]}],"limitations":["Archived Justel consolidation of the decree of the Brussels Government of 25 January 2018 on the low-emission zone, in Dutch (brussels-lez-decree-2018-consolidated-2026-11), text updated to 9 July 2026. The French text of art. 8 was not compared. No decision of a minister with an earlier date for the change to Atlas.brussels is archived, so before 1 January 2027 check which of the two is in charge. The new address, portal and form were not checked. The change itself is in lk-79580889-f2a1-4f41-9581-ad14854a4f64.","Art. 8 does not prescribe the form of the report and names no separate sanction for a missed report. The validity of the derogation itself depends on the conditions being met (record lk-912f07ab-631d-4408-8d1a-902465e68cd0).","Fraud with a derogation is fined under art. 3.2.21 of the Code (art. 8, last paragraph); that rule is not stated here.","Split on 25 December 2026 from lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee; this record states only the duty to report that the conditions are no longer met.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e5"],"note":"On this day the present definition of 'Brussel Fiscaliteit' in art. 1, 2° started (decree of 30 June 2022, art. 1). The quoted paragraph of art. 8 carries no amendment mark and is older; its first start was not established. The replacement of the authority by the tax department of Atlas.brussels does not apply from this date but later, on 1 January 2027 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule in the archived text. Only the authority changes, on 1 January 2027 at the latest. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee","evidenceIds":["e1"],"note":"Atomic successor: the duty to report that the conditions are no longer met."}]}
```

## lk-52699fd6-9fa2-4721-ba48-77cb25549ed6

- inputSha256: `7ff208333eaeafc8d3e31073b942f66026cb6dad559ed81b465e2575fbac6a6c`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-d73d8c1abccf90ba661c9214 (context), brussels-renovation-premiums-decree-2022/p-5490fce5345c71c9d4b035cc (cited), brussels-renovation-premiums-decree-2022/p-93687573c08f9517076718b1 (cited), brussels-renovation-premiums-decree-2022/p-35ce44ffc205433413c358df (cited), brussels-renovation-premiums-decree-2022/p-aab62368f6258944dae64663 (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context), brussels-renolution-premiums-guidance-2026-12-nl/p-7d8e5f1409478d28b5b69290 (context), brussels-renolution-premiums-guidance-2026-12-nl/p-e69fbd0ab8948ae258fe7f29 (cited), brussels-renolution-premiums-guidance-2026-12-nl/p-7a559cd9fd765d19a7d03d1b (context), brussels-renolution-premiums-guidance-2026-12-fr/p-b00953f4fd2f6504b62d181a (context), brussels-renolution-premiums-guidance-2026-12-fr/p-a0438d2aed4a3e64ba6d84e2 (cited), brussels-renolution-premiums-guidance-2026-12-fr/p-b3c7eaa6b34345e3a7c4390e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52699fd6-9fa2-4721-ba48-77cb25549ed6","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022 (at present no application possible with a final invoice of 2025 or 2026, says the regional site be.brussels, guidance read on 25 December 2026), arts. 2 to 4: within the available budget the minister grants a premium for improving the housing environment; applicants are occupying owners or long-leaseholders, occupying incidental or voluntary co-owners, non-occupying owners or managers with a social rental agency contract of at least nine years, social rental agencies, and, for common parts, forced co-owners through their owners' association; social housing companies, the regional development company, land agencies, municipalities, public social welfare centres, collective residences and care homes, and public authorities may not apply","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-5490fce5345c71c9d4b035cc","quote":"Art. 2. Binnen de grenzen van de hiervoor beschikbare kredieten in de begroting van het Brussels Hoofdstedelijk Gewest, kent de Minister, in overeenstemming met de in dit besluit bepaalde voorwaarden, een premie ter verbetering van het woonmilieu en, desgevallend, een energiepremie toe."},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"Art. 3. In het Brussels Hoofdstedelijk Gewest, mogen een aanvraag indienen tot een premie voor renovatiewerken of voor gevelverfraaiingswerken betreffende een woning, een voor huisvesting bestemd gebouw of de gevel van een woning of van een voor huisvesting bestemd gebouw:"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"a) de eigenaar bewoner of de erfpachter bewoner;"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"b) de toevallige of vrijwillige mede-eigenaars bewoners;"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"c) de eigenaar niet-bewoner of de beheerder niet-bewoner die een huurcontract of een beheermandaat heeft gesloten met een sociaal verhuurkantoor (SVK), voor een minimumtermijn van negen jaar na de werken;"},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"d) het sociaal verhuurkantoor, dat ofwel eigenaar ofwel geregistreerd erfpachter is, of dat, overeenkomstig de reglementering, van toepassing in het Brussels Hoofdstedelijk Gewest, tot organisatie van de sociale verhuurkantoren, een geregistreerde huurovereenkomst of een mandaat van beheer heeft gesloten voor een minimumduur van negen jaar na het uitvoeren van werken."},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"Voor werken met betrekking tot gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, die, via hun vereniging van mede-eigenaars, desgevallend door de syndicus worden vertegenwoordigd."},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"Art. 4. Mogen geen aanvraag indienen tot een premie of geen premie genieten:"},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de huisvestingsmaatschappijen zoals bepaald in artikel 1, 17"},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest;"},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de gemeentelijke en gewestelijke grondregie"},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de gemeenten;"},{"id":"e13","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de openbare centra voor maatschappelijk welzijn;"},{"id":"e14","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de collectieve verblijven (zoals internaten en studentenkamers die eigendom zijn van een universiteit), behalve welke door een SVK voor studenten worden omkaderd, de bejaardentehuizen, rusthuizen, rust- en verzorgingstehuizen, evenals de homes en de gebouwen met een gelijkaardige functie;"},{"id":"e15","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de federale, gewestelijke, communautaire, Europese, internationale of supranationale overheidsdiensten."},{"id":"e16","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e17","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."},{"id":"e18","sourceId":"brussels-renolution-premiums-guidance-2026-12-nl","passageId":"p-e69fbd0ab8948ae258fe7f29","quote":"Op dit moment is er nog geen regeringsbeslissing over eventuele RENOLUTION-premies in 2025 en/of 2026. Op dit moment kunnen er geen premie-aanvragen met eindfactuur 2025 of 2026 worden ingediend."},{"id":"e19","sourceId":"brussels-renolution-premiums-guidance-2026-12-fr","passageId":"p-a0438d2aed4a3e64ba6d84e2","quote":"A ce jour, il n’y a pas de décision gouvernementale concernant d’éventuelles Primes RENOLUTION 2025 et/ou 2026. À ce stade, aucune demande de prime ne peut être introduite pour des factures de solde datées de 2025 ou 2026."}],"actor":{"text":"The minister grants the premium; the applicant is the customer of the contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Within the available budget, a premium for renovation or façade-embellishment works may be requested by the persons listed in art. 3 and not by those listed in art. 4.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Guidance, not law: the page of the Brussels-Capital Region on be.brussels, read on 25 December 2026, says that at this moment there is no government decision on possible RENOLUTION premiums for 2025 and/or 2026, and that at this moment no premium application with a final invoice of 2025 or 2026 can be filed. So the persons listed in art. 3 cannot use the possibility to apply for such invoices at this moment.","evidenceIds":["e18","e19"]},{"text":"Private parts: occupying owner or long-leaseholder; occupying incidental or voluntary co-owners; non-occupying owner or manager with a lease or management mandate with a social rental agency for at least nine years after the works; a social rental agency that owns, holds a registered long lease or has a registered lease or management mandate for at least nine years after the works.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Common parts of a building owned by forced co-owners: the co-owners through their owners' association, represented by the syndic where applicable.","evidenceIds":["e7"]}],"exceptions":[{"text":"Excluded: social housing companies, the regional development company, municipal and regional land agencies, municipalities, public social welfare centres, collective residences (except those supervised by a student social rental agency), elderly and care homes and similar homes, and federal, regional, community, European, international or supranational public services.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: arts. 2, 3 and 4 (p-5490fce5345c71c9d4b035cc, p-93687573c08f9517076718b1, p-35ce44ffc205433413c358df). Some quotes stop before a U+FFFD character the extractor put in place of a degree sign or accented letter.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. The archived guidance page gives no start date for the closure and no legal ground, and says that it describes the present moment; a later government decision can change it. No archived text repeals the decree. An invoice of 2024 or earlier is past the twelve months of art. 12, § 1 (lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a).","The premium depends on the available budget ('binnen de grenzen van de hiervoor beschikbare kredieten'); a correct file does not guarantee payment.","For Flie: A public-sector customer (municipality, public social welfare centre, social housing company) cannot apply under this decree; the office should not promise such a customer this premium. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition only, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e16","e17"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. Arts. 2 to 4 on who may apply show no later amendment."},"applicationUntil":{"status":"UNKNOWN","note":"No end date and no repeal in the archived text. be.brussels (guidance, read on 25 December 2026) says that no application with a final invoice of 2025 or 2026 can be filed at this moment; since when and until when is not known."},"verifiedOn":"2026-12-25"}}
```

## lk-6693ce8b-7e54-42a5-a7f9-6f165045c211

- inputSha256: `21555aef4e61e3241c36a39a2b831b8454863e5374719262e95489551bebcdc2`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context), brussels-air-climate-energy-code-2013/p-aa20eea70a592a6059ac9fba (context), brussels-air-climate-energy-code-2013/p-ec80f3dd519626048657ef42 (cited), brussels-air-climate-energy-code-2013/p-3d29ee0bf7de0bbc1e997d09 (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context), brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-b40343b9edc2fcfa3c93f431 (context), brussels-lez-amendment-2026-09-17/p-12dd24cd3b3d42ecfe0dedd6 (context), brussels-lez-amendment-2026-09-17/p-40345026e13b47144db22bd4 (cited), brussels-lez-amendment-2026-09-17/p-b23871f36bee008d4aa44184 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6693ce8b-7e54-42a5-a7f9-6f165045c211","kind":"financial","title":"Brussels LEZ decree of 25 January 2018 art. 8, fifth paragraph: until the Brussels tax authority (Brussel Fiscaliteit; from 1 January 2027 at the latest the tax department of Atlas.brussels) has taken a final decision on a derogation request, a fine under art. 3.4.1/1 of the Code can still be incurred; a derogation granted late can in one case apply with retroactive effect (Code art. 3.2.23 § 2, last paragraph)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"Er kan met terugwerkende kracht een afwijking vastgesteld worden die werd aangevraagd vóór of tijdens een overgangsperiode, in het geval deze laattijdig aanvaard zou zijn, om de betaling van de boete te doen uitdoven."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"(1)<Ingevoegd bij ORD 2017-12-07/03, art. 10, 006; Inwerkingtreding : 01-01-2018>"},{"id":"e4","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit."},{"id":"e5","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;"},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-a4a349373cc0624f3992e882","quote":"(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e8","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-40345026e13b47144db22bd4","quote":"Overwegende dat de opdrachten uitgevoerd door de Gewestelijke Overheidsdienst Brussel Fiscaliteit ten laatste vanaf 1 januari 2027, zullen worden uitgevoerd door het departement Fiscale Diensten binnen Atlas.brussels"}],"actor":{"text":"Whoever is liable for a low-emission-zone fine for a vehicle for which a derogation was requested. Art. 8 does not name this person.","evidenceIds":["e1"]},"action":{"text":"Can still incur a fine under art. 3.4.1/1 of the Code. The request alone gives no protection against it.","evidenceIds":["e1"]},"conditions":[{"text":"The Brussels tax authority (Brussel Fiscaliteit until the change, the tax department of Atlas.brussels after it) has not yet taken a final decision on the derogation request.","evidenceIds":["e1","e6","e5"]}],"exceptions":[{"text":"A derogation that was requested before or during a transition period and accepted late can be established with retroactive effect, so that payment of the fine lapses (Code, art. 3.2.23 § 2, last paragraph, in force since 1 January 2018).","evidenceIds":["e2","e3"]}],"timing":[{"text":"From the request until the final decision.","evidenceIds":["e1"]},{"text":"Which authority: art. 8 speaks of 'Brussel Fiscaliteit', and art. 1, 2° says what that means. Until the change it is the regional public service Brussel Fiscaliteit (Gewestelijke Overheidsdienst Brussel Fiscaliteit). After the change it is the tax department of Atlas.brussels (het departement Fiscale Diensten van Atlas.brussels), which takes over the tasks. The change takes place on the date set by the competent minister or, without such a decision, on 1 January 2027, so on 1 January 2027 at the latest.","evidenceIds":["e6","e5","e4","e8"]}],"limitations":["Archived Justel consolidation of the decree of the Brussels Government of 25 January 2018 on the low-emission zone, in Dutch (brussels-lez-decree-2018-consolidated-2026-11), text updated to 9 July 2026. The French text of art. 8 was not compared. No decision of a minister with an earlier date for the change to Atlas.brussels is archived, so before 1 January 2027 check which of the two is in charge. The new address, portal and form were not checked. The change itself is in lk-79580889-f2a1-4f41-9581-ad14854a4f64.","Which periods count as a transition period, and whether a decision on appeal is part of the final decision, is not stated in the quoted articles: UNKNOWN.","The amounts of the fines (art. 3.4.1/1 of the Code) are not stated here. The decision period is in record lk-29bdf983-193c-40df-b0f2-19f0f3b24cde.","Split on 25 December 2026 from lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee; this record states only the fine that can be incurred while a derogation request is pending.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e7"],"note":"On this day the present definition of 'Brussel Fiscaliteit' in art. 1, 2° started (decree of 30 June 2022, art. 1). The quoted paragraph of art. 8 carries no amendment mark and is older; its first start was not established. The replacement of the authority by the tax department of Atlas.brussels does not apply from this date but later, on 1 January 2027 at the latest. Art. 3.2.23 of the Code applies from 1 January 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule in the archived text. Only the authority changes, on 1 January 2027 at the latest. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee","evidenceIds":["e1"],"note":"Atomic successor: the fine that can be incurred while a derogation request is pending."}]}
```

## lk-66af3a45-2217-4cda-8790-87cf26131fa3

- inputSha256: `4586af3fe7337778350ff7d8c42cf60f5467bf9971591c4f3d929882898b4920`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-dec270cc35d161f21cc24e1c (context), brussels-renovation-premiums-decree-2022/p-e7e05102350ef088b88c1ff9 (cited), brussels-renovation-premiums-decree-2022/p-7fdcfab887664b4c16f24c37 (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context), brussels-renolution-premiums-guidance-2026-12-nl/p-7d8e5f1409478d28b5b69290 (context), brussels-renolution-premiums-guidance-2026-12-nl/p-e69fbd0ab8948ae258fe7f29 (cited), brussels-renolution-premiums-guidance-2026-12-nl/p-7a559cd9fd765d19a7d03d1b (context), brussels-renolution-premiums-guidance-2026-12-fr/p-b00953f4fd2f6504b62d181a (context), brussels-renolution-premiums-guidance-2026-12-fr/p-a0438d2aed4a3e64ba6d84e2 (cited), brussels-renolution-premiums-guidance-2026-12-fr/p-b3c7eaa6b34345e3a7c4390e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66af3a45-2217-4cda-8790-87cf26131fa3","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022 (at present no application possible with a final invoice of 2025 or 2026, says the regional site be.brussels, guidance read on 25 December 2026), art. 1, 7°: for the premium, the contractor must, at the latest when the works are carried out, be registered in the Crossroads Bank for Enterprises, be liable to VAT, have a works contract with the applicant acting as building owner, and have regulated access to the profession for the eligible works; the decree applies to applications from 31 March 2022 and invoices dated 2022 or later","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-e7e05102350ef088b88c1ff9","quote":"Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-e7e05102350ef088b88c1ff9","quote":"Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."},{"id":"e5","sourceId":"brussels-renolution-premiums-guidance-2026-12-nl","passageId":"p-e69fbd0ab8948ae258fe7f29","quote":"Op dit moment is er nog geen regeringsbeslissing over eventuele RENOLUTION-premies in 2025 en/of 2026. Op dit moment kunnen er geen premie-aanvragen met eindfactuur 2025 of 2026 worden ingediend."},{"id":"e6","sourceId":"brussels-renolution-premiums-guidance-2026-12-fr","passageId":"p-a0438d2aed4a3e64ba6d84e2","quote":"A ce jour, il n’y a pas de décision gouvernementale concernant d’éventuelles Primes RENOLUTION 2025 et/ou 2026. À ce stade, aucune demande de prime ne peut être introduite pour des factures de solde datées de 2025 ou 2026."}],"actor":{"text":"The contractor (aannemer) who carries out works for which a Brussels housing-improvement premium is requested.","evidenceIds":["e1"]},"action":{"text":"To count as a contractor for the premium, the company is registered in the Crossroads Bank for Enterprises, is liable to VAT, concludes a works contract with the applicant who acts as building owner, and has regulated access to the profession for the eligible works; the premium invoice must be drawn up by such a contractor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Guidance, not law: the page of the Brussels-Capital Region on be.brussels, read on 25 December 2026, says that at this moment there is no government decision on possible RENOLUTION premiums for 2025 and/or 2026, and that at this moment no premium application with a final invoice of 2025 or 2026 can be filed. So a contractor that meets the four elements does not make an application for such invoices possible at this moment.","evidenceIds":["e5","e6"]},{"text":"All four elements must be met at the latest when the works are carried out.","evidenceIds":["e1"]}],"timing":[{"text":"The decree is in force from 31 March 2022 and applies to applications filed from then and to invoices dated 2022 or later.","evidenceIds":["e3","e4"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: art. 1 (definitions, p-e7e05102350ef088b88c1ff9 and p-7fdcfab887664b4c16f24c37), arts. 12 and 13; art. 23 (p-100cea3e098f58bbbd34c650, outside the batch) read as context for the applicable period.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. The archived guidance page gives no start date for the closure and no legal ground, and says that it describes the present moment; a later government decision can change it. No archived text repeals the decree. An invoice of 2024 or earlier is past the twelve months of art. 12, § 1 (lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a).","'Gereglementeerde toegang tot het beroep' is not defined in the decree; which access rules apply to which works (federal establishment rules or regional rules) was not verified. Whether a subcontractor's registration counts when the main contractor invoices was not settled.","For Flie: Flie may show the office, as its own data, the company's enterprise number, VAT status and the professional-access evidence it holds, so that it can answer a customer's question; it does not certify eligibility. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition only, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e3","e4"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. The definitions of contractor and invoice in art. 1, 7° and 9°, show no later amendment."},"applicationUntil":{"status":"UNKNOWN","note":"No end date and no repeal in the archived text. be.brussels (guidance, read on 25 December 2026) says that no application with a final invoice of 2025 or 2026 can be filed at this moment; since when and until when is not known."},"verifiedOn":"2026-12-25"}}
```

## lk-71b9bfc5-791d-4171-8dd6-1290f4adb885

- inputSha256: `291c2671bb055273aa4b334af6ed39e86f832cfdcc3dfb7fb7eed280bd68732f`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (cited), ghent-lez-price-regulation-2025-12-17/p-63f3dd8d771ec335c9babee2 (cited), ghent-lez-price-regulation-2025-12-17/p-d86e2155567e28ac703e97e2 (cited), ghent-lez-price-regulation-2025-12-17/p-3336bf12d6708f70779b5713 (context), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context), ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-71b9bfc5-791d-4171-8dd6-1290f4adb885","kind":"financial","title":"Ghent LEZ fee regulation, art. 4 § 1 b: vehicles that pay the reduced admission fee (Euro 4/IV diesels whose plate holder is entitled to increased health-insurance reimbursement, specially equipped infrastructure vehicles and emergency vehicles); amounts for 2026 only (1 January to 31 December 2026), per 1 week / 1 month / 4 months / 1 year: class A EUR 15/25/65/170, class B EUR 20/45/140/405, class C EUR 25/60/195/560; from 1 January 2027 the yearly indexed amounts apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-63f3dd8d771ec335c9babee2","quote":"Voor volgende voertuigen geldt er een verlaagd tarief:\n- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan\nEuronorm 4 of IV en waarvan de titularis van de nummerplaat recht heeft op een\nverhoogde tegemoetkoming;\n- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan\nEuronorm 4 of IV en die ofwel:"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-63f3dd8d771ec335c9babee2","quote":"o blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust\nvoor toezicht, controle en onderhoud van infrastructuur en installaties van\nalgemeen belang;"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d86e2155567e28ac703e97e2","quote":"o door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele\nbescherming of de brandweer, gebruikt worden voor noodsituaties of voor\nreddingsoperaties (zie art. 2, Definities)."},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d86e2155567e28ac703e97e2","quote":"VERLAAGD TARIEF 1 week 1 maand 4 maand 1 jaar\n(basistarief 2026 in euro)\nTariefklasse A 15 25 65 170\nTariefklasse B 20 45 140 405\nTariefklasse C 25 60 195 560"},{"id":"e5","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"},{"id":"e6","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"§1 De tarieven in dit reglement, met uitzondering van het tarief laattijdige registratie, worden\njaarlijks geïndexeerd aan de hand van deze formule:"},{"id":"e7","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-efce293da44c093a358a71ea","quote":"Nieuw tarief: het tarief voor het komende kalenderjaar\nBasistarief: het tarief in dit reglement (het tarief van 2026)"}],"actor":{"text":"Applicant for a paid LEZ admission for a vehicle in the reduced-tariff group (for a construction or utility company: a Euro 4 diesel vehicle specially equipped for infrastructure maintenance).","evidenceIds":["e1","e2"]},"action":{"text":"Pays the reduced tariff for the chosen admission period and tariff class: in 2026 the amounts of the 2026 table, in each later calendar year those amounts as indexed for that year.","evidenceIds":["e1","e4","e6","e7"]},"conditions":[{"text":"M or N diesel vehicles meeting Euro 4/IV whose registration-plate holder is entitled to increased reimbursement (verhoogde tegemoetkoming).","evidenceIds":["e1"]},{"text":"M or N diesel vehicles meeting Euro 4/IV that are, by construction, equipment or other permanent features, specially equipped for supervision, inspection and maintenance of infrastructure and installations of general interest.","evidenceIds":["e1","e2"]},{"text":"M or N diesel vehicles meeting Euro 4/IV used by or for the army, police, road manager, civil protection or fire brigade for emergencies or rescue operations.","evidenceIds":["e1","e3"]}],"timing":[{"text":"The amounts in this record are the tariffs of calendar year 2026. The last day on which they are the tariff to pay is 31 December 2026.","evidenceIds":["e4","e7"]},{"text":"From 1 January 2027 other amounts can apply: every year the 2026 tariffs are indexed for the coming calendar year.","evidenceIds":["e6","e7"]},{"text":"The list of vehicles that pay this tariff applies from 1 January 2026 and has no end date in the text.","evidenceIds":["e5"]}],"quantities":[{"text":"Amounts in euro for 2026 (1 January up to and including 31 December 2026) for 1 week / 1 month / 4 months / 1 year: class A 15 / 25 / 65 / 170; class B 20 / 45 / 140 / 405; class C 25 / 60 / 195 / 560.","evidenceIds":["e4","e7"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 4 is marked as amended by the council in December 2025 with effect from 1 January 2026. The archived text is the version of December 2025; a later change by the council, also one for 2027, was not checked. The indexed amounts for 2027 are not in the archive: do not use the 2026 amounts for 2027.","Which vehicles need a paid admission at all, and the definitions (Euro norms, emergency use, ceremonial transport, ambulant trade) follow the Ghent LEZ regulation and the Flemish LEZ decree (other sources such as ghent-lez-regulation-2026), which were not re-read here; the fee regulation does not itself grant access.","The reduced-tariff table and the end of the list are in p-d86e2155567e28ac703e97e2, a context passage next to the assigned p-63f3dd8d771ec335c9babee2.","The indexing formula is in lk-d4cfe5c0-bf72-402c-90e4-facda31f0350. The text does not say which year counts for an admission that is requested or paid in one calendar year and runs into the next: UNKNOWN. Entitlement to increased reimbursement is a personal social status of the plate holder; Flie should not collect or infer it for company vehicles.","Research proposition only: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5"],"note":"Art. 4 of the fee regulation, as amended by the council in December 2025, applies from 1 January 2026. Earlier versions of art. 4 applied before that date and are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the list of vehicles, nor for the 2026 table as the basis for later years. As amounts to pay, the figures in this record end on 31 December 2026: from 1 January 2027 the indexed tariffs apply, which are not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6

- inputSha256: `f04aef57a266fd8d5aba2db2f020efd95bfa11f4fae89fe281c45fffb981983a`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (context), brussels-lez-gazette-2022-07-11/p-fda4b72ebe0f8709da855131 (context), brussels-lez-gazette-2022-07-11/p-57b2efd56d9d5898a3a8d4d8 (cited), brussels-lez-gazette-2022-07-11/p-ecc5b8da5380941236150bec (context), brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (context), brussels-lez-decree-2018-consolidated-2026-11/p-c92ddc9bf5e3fe842256af00 (context), brussels-lez-decree-2018-consolidated-2026-11/p-3929148ea663350266c4f04d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-9e929dac6f720da49792c7e7 (context), brussels-lez-decree-2018-consolidated-2026-11/p-94baebafd2c2700b70257f14 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-0201175b6ba69f80658a85c4 (context), brussels-lez-gazette-2022-07-11/p-552ef62876efbe071fb10edc (context), brussels-lez-gazette-2022-07-11/p-8f02280cdf7a8401bdcf1840 (cited), brussels-lez-gazette-2022-07-11/p-b1c9bfa02d1c00679ef716f3 (context), brussels-lez-gazette-2022-07-11/p-bcf31ec2d216e141ec7ea368 (context), brussels-lez-gazette-2022-07-11/p-2e5ec32683a601d3cbef204f (cited), brussels-lez-gazette-2022-07-11/p-d5d30d1a60d7e0c17e3f9be1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6","kind":"exception","title":"Ended on 31 December 2024: Brussels low-emission zone, derogation of art. 5 § 2, 18° of the decree of 25 January 2018 for motor vehicles outside categories M1, M2, M3 and N1 (such as lorries N2 and N3) and for N1 vehicles with body code BC","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"18° tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968."},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:"},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e4","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-57b2efd56d9d5898a3a8d4d8","quote":"18° tot en met 31 december 2024, de motorvoertuigen die niet"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"§ 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°."},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk besluit van 15 maart 1968;"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:"},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-94baebafd2c2700b70257f14","quote":"1° het repertorium van de voertuigen zoals vermeld in artikel 6 t.e.m. 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen;"},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-94baebafd2c2700b70257f14","quote":"5° de gegevens die worden bekomen ten gevolge van de registratie zoals bedoeld in artikel 3.2.16 § 2 en § 3 van het Wetboek;"},{"id":"e11","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-8f02280cdf7a8401bdcf1840","quote":"Art. 14. Het besluit treedt in werking op de dag van publicatie in het"},{"id":"e12","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55403"}],"actor":{"text":"Brussel Fiscaliteit, which granted the derogation for these vehicles.","evidenceIds":["e5","e6"]},"action":{"text":"Past rule: up to and including 31 December 2024 these vehicles could be allowed into the low-emission zone under a derogation. Brussel Fiscaliteit granted it on the basis of the vehicle register and the registration data.","evidenceIds":["e1","e2","e4","e5","e6","e9","e10"]},"conditions":[{"text":"The motor vehicle did not belong to categories M1, M2, M3 (classes I, II, III, A and B) or N1-I, N1-II and N1-III, or it was an N1 vehicle with body code BC. Lorries of categories N2 and N3 are outside the listed categories.","evidenceIds":["e1","e7"]}],"timing":[{"text":"From 11 July 2022 up to and including 31 December 2024.","evidenceIds":["e1","e3","e4","e11","e12"]},{"text":"Since 1 January 2025 access depends on category, fuel and Euro standard under the table of art. 5 § 1, 3°.","evidenceIds":["e8"]}],"limitations":["Do not use this derogation for access today. The criteria since 2025 are in lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d (lorries N2 and N3) and lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26 (cars and vans). Other derogations and the day pass are in separate records.","Whether an earlier version of art. 5 had the same derogation before 11 July 2022 was not established: that version is not archived.","Art. 8, tenth paragraph, of the decree still names point 18° in the Justel copy updated to 9 July 2026, but the derogation itself ends by its own words. The body code BC and the royal decree of 15 March 1968 were not read.","Archived Gazette issue of 11 July 2022 (brussels-lez-gazette-2022-07-11), extracted from the PDF. The Dutch and French columns are mixed line by line, so its quotes are short pieces of one column.","Split on 25 December 2026 from lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3; this record states only the ended derogation of point 18°.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e3","e11","e12"],"note":"Art. 5 in the wording of the decree of 30 June 2022, in force on publication, 11 July 2022."},"applicationUntil":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e4"],"note":"Exclusive: 31 December 2024 was the last day."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3","evidenceIds":["e1"],"note":"Atomic successor: the derogation that ended on 31 December 2024."}]}
```

## lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a

- inputSha256: `ffdf38be210dff5e6b688148d12a7f0c991c18f270748207c92c97c818bfb489`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-d513a628d35a72b06873c154 (context), brussels-renovation-premiums-decree-2022/p-b199b9e9b730f60da1ad9d9d (cited), brussels-renovation-premiums-decree-2022/p-b615a1f53346bd45a10ce8a5 (context), brussels-renovation-premiums-decree-2022/p-38995dfabb56c1b9aa0070b3 (cited), brussels-renovation-premiums-decree-2022/p-d7e8b69c236978988e8886e9 (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context), brussels-renolution-premiums-guidance-2026-12-nl/p-7d8e5f1409478d28b5b69290 (context), brussels-renolution-premiums-guidance-2026-12-nl/p-e69fbd0ab8948ae258fe7f29 (cited), brussels-renolution-premiums-guidance-2026-12-nl/p-7a559cd9fd765d19a7d03d1b (context), brussels-renolution-premiums-guidance-2026-12-fr/p-b00953f4fd2f6504b62d181a (context), brussels-renolution-premiums-guidance-2026-12-fr/p-a0438d2aed4a3e64ba6d84e2 (cited), brussels-renolution-premiums-guidance-2026-12-fr/p-b3c7eaa6b34345e3a7c4390e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a","kind":"deadline","title":"Brussels RENOLUTION premium decree of 31 March 2022 (at present no application possible with a final invoice of 2025 or 2026, says the regional site be.brussels, guidance read on 25 December 2026), art. 12, § 1: on pain of inadmissibility, the premium application is filed on the duly completed form of the regional online portal, with a complete file under art. 13, with the competent administration, within twelve months of the date of the invoice holding the final settlement of the eligible works carried out by the contractor","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;"},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- bij het bevoegde bestuur;"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd."},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-38995dfabb56c1b9aa0070b3","quote":"ontbreken, wordt de aanvraag geacht volledig te zijn en wordt de aanvrager beschouwd als behorend tot de inkomenscategorie I"},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."},{"id":"e13","sourceId":"brussels-renolution-premiums-guidance-2026-12-nl","passageId":"p-e69fbd0ab8948ae258fe7f29","quote":"Op dit moment is er nog geen regeringsbeslissing over eventuele RENOLUTION-premies in 2025 en/of 2026. Op dit moment kunnen er geen premie-aanvragen met eindfactuur 2025 of 2026 worden ingediend."},{"id":"e14","sourceId":"brussels-renolution-premiums-guidance-2026-12-fr","passageId":"p-a0438d2aed4a3e64ba6d84e2","quote":"A ce jour, il n’y a pas de décision gouvernementale concernant d’éventuelles Primes RENOLUTION 2025 et/ou 2026. À ce stade, aucune demande de prime ne peut être introduite pour des factures de solde datées de 2025 ou 2026."}],"actor":{"text":"The premium applicant (the contractor's customer).","evidenceIds":["e1"]},"action":{"text":"The applicant files the application on the duly completed form of the regional online portal, with a complete file under art. 13, with the competent administration, within twelve months of the date of the invoice holding the final settlement of the eligible works carried out by the contractor.","evidenceIds":["e1","e2","e3","e4","e9"]},"conditions":[{"text":"Guidance, not law: the page of the Brussels-Capital Region on be.brussels, read on 25 December 2026, says that at this moment there is no government decision on possible RENOLUTION premiums for 2025 and/or 2026, and that at this moment no premium application with a final invoice of 2025 or 2026 can be filed. So the filing rule of art. 12, § 1, cannot be used for such invoices at this moment.","evidenceIds":["e13","e14"]},{"text":"Each element of § 1 is required on pain of inadmissibility.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 13, last paragraph: when only the income elements of art. 13, 2°, c) and 3°, d) are missing, the application is deemed complete and the applicant is treated as belonging to income category I (art. 10, § 3, fourth paragraph).","evidenceIds":["e10"]}],"timing":[{"text":"Within twelve months of the date of the invoice holding the final settlement of the eligible works.","evidenceIds":["e4"]},{"text":"Effect on 25 December 2026: for a final invoice dated 2024 or earlier the twelve months ended on 31 December 2025 at the latest, and for a final invoice of 2025 or 2026 the regional site says that no application can be filed at this moment.","evidenceIds":["e4","e13","e14"]}],"limitations":["Passages read: arts. 12, 13, 14 and 16 (p-b199b9e9b730f60da1ad9d9d, p-b615a1f53346bd45a10ce8a5, p-38995dfabb56c1b9aa0070b3, p-d7e8b69c236978988e8886e9, p-0e29c3f7fb9eea31432ed2f8). Art. 10, § 3 (income categories) was not read.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. The archived guidance page gives no start date for the closure and no legal ground, and says that it describes the present moment; a later government decision can change it. No archived text repeals the decree.","The twelve months run from the date of the invoice with the final settlement, not from the end of the works; how an advance invoice or several partial invoices are treated was not settled. The handling of an incomplete file (art. 16, § 2: ninety days to complete, thirty more on request, otherwise inadmissible) is stated in the sibling successor lk-3b55890d-21e2-4d93-9178-207fb56cc615.","For Flie: The office could see, for a customer who said they will apply, the date of the final invoice and a reminder that the customer's twelve-month window runs from it, as information only. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8","evidenceIds":["e1","e2","e3","e4","e9"],"note":"Atomic successor: art. 12, § 1 (applicant's filing conditions and twelve-month deadline)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e11","e12"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. Art. 12 § 1 and the last paragraph of art. 13 show no later amendment."},"applicationUntil":{"status":"UNKNOWN","note":"No end date and no repeal in the archived text. be.brussels (guidance, read on 25 December 2026) says that no application with a final invoice of 2025 or 2026 can be filed at this moment; since when and until when is not known."},"verifiedOn":"2026-12-25"}}
```

## lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf

- inputSha256: `f8de3d1477f25c6cb74a2bfdb4132cc4d12d9d0ec4b065e516366ee249c98fbe`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-annex-1-2023/p-a5ff236877c8af4ef25ac4e4 (context), brussels-renovation-premiums-annex-1-2023/p-631839d06efe212727cee28f (cited), brussels-renovation-premiums-annex-1-2023/p-0384f160c3163b62e5988786 (cited), brussels-renovation-premiums-annex-1-2023/p-1127551080d00b8cf8c0a8c3 (cited), brussels-renovation-premiums-annex-1-2023/p-71ba1921667d3838641408db (context), brussels-renovation-premiums-annex-1-2023/p-5b10c5e73b3e44fbdb7d4f7c (context), brussels-renovation-premiums-annex-1-2023/p-8df80e29370d913567e38001 (cited), brussels-renovation-premiums-annex-1-2023/p-cf978dc7f890f115355f7493 (context), brussels-renolution-premiums-guidance-2026-12-nl/p-7d8e5f1409478d28b5b69290 (context), brussels-renolution-premiums-guidance-2026-12-nl/p-e69fbd0ab8948ae258fe7f29 (cited), brussels-renolution-premiums-guidance-2026-12-nl/p-7a559cd9fd765d19a7d03d1b (context), brussels-renolution-premiums-guidance-2026-12-fr/p-b00953f4fd2f6504b62d181a (context), brussels-renolution-premiums-guidance-2026-12-fr/p-a0438d2aed4a3e64ba6d84e2 (cited), brussels-renolution-premiums-guidance-2026-12-fr/p-b3c7eaa6b34345e3a7c4390e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf","kind":"amendment","title":"Brussels ministerial decree of 19 December 2022 (at present no application possible with a final invoice of 2025 or 2026, says the regional site be.brussels, guidance read on 25 December 2026): annex I (list of eligible works and regional contribution) of the ministerial decree implementing the Brussels renovation-premium decree of 31 March 2022 is replaced from 1 January 2023, to give more support to dwelling insulation and heat pumps instead of fossil-fuel installations; the new annex applies to applications filed from that date and to contractor final-account invoices for eligible works dated 2023 or later","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-631839d06efe212727cee28f","quote":"Considérant qu’il y a lieu de réactualiser l’annexe I au regard de la Overwegende dat bijlage I aan een update moet worden onderwor-\ncrise énergétique actuelle et à partir du 1er janvier 2023, de soutenir pen in het licht van de heersende energiecrisis om vanaf\ndavantage les travaux tendant à isoler les logements ou à l’installation 1 januari 2023 meer steun te verlenen aan werken voor woningisolatie\nde pompes à chaleur en lieu et place des interventions liées aux en voor de installatie van warmtepompen ter vervanging van tegemoet-\ninstallations fonctionnant aux énergies fossiles ; komingen voor installaties die werken op fossiele energie;"},{"id":"e2","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-0384f160c3163b62e5988786","quote":"Article 1er. Dans l’arrêté ministériel portant exécution de l’arrêté du Artikel 1. In het ministerieel besluit houdende uitvoering van het\nGouvernement de la Région de Bruxelles-Capitale du 31 mars 2022 rela- besluit van de Brusselse Hoofdstedelijke Regering van\ntif à l’octroi de primes à l’amélioration de l’habitat, l’annexe I est 31 maart 2022 betreffende de toekenning van premies voor de\nremplacée par l’annexe I jointe au présent arrêté. verbetering van het woonmilieu wordt bijlage I vervangen door de\nbijlage I in bijlage bij dit besluit."},{"id":"e3","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-1127551080d00b8cf8c0a8c3","quote":"Art. 2. 1° Le présent arrêté entre en vigueur le 1er janvier 2023. Art. 2. 1° Dit besluit treedt in werking op 1 januari 2023.\n2° Le présent arrêté s’applique aux demandes introduites à dater de 2° Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn\nson entrée en vigueur et aux factures contenant le décompte final des inwerkingtreding en op de facturen die voorzien in de eindafrekening\ntravaux éligibles réalisés par l’entrepreneur datées de 2023 ou plus. voor de in aanmerking komende werken uitgevoerd door de aannemer\nin 2023 of later."},{"id":"e4","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-8df80e29370d913567e38001","quote":"BIJLAGE I: Lijst van de subsidieerbare werken en van de gewestelijke tegemoetkoming"},{"id":"e5","sourceId":"brussels-renolution-premiums-guidance-2026-12-nl","passageId":"p-e69fbd0ab8948ae258fe7f29","quote":"Op dit moment is er nog geen regeringsbeslissing over eventuele RENOLUTION-premies in 2025 en/of 2026. Op dit moment kunnen er geen premie-aanvragen met eindfactuur 2025 of 2026 worden ingediend."},{"id":"e6","sourceId":"brussels-renolution-premiums-guidance-2026-12-fr","passageId":"p-a0438d2aed4a3e64ba6d84e2","quote":"A ce jour, il n’y a pas de décision gouvernementale concernant d’éventuelles Primes RENOLUTION 2025 et/ou 2026. À ce stade, aucune demande de prime ne peut être introduite pour des factures de solde datées de 2025 ou 2026."}],"actor":{"text":"Applicants for a Brussels housing-improvement (renovation) premium and the contractors whose final invoices support the application.","evidenceIds":["e3"]},"action":{"text":"The new annex I list of eligible works and regional contribution governs premium applications and final invoices within its scope; according to the recital, the update aims to give more support from 1 January 2023 to insulating dwellings and installing heat pumps instead of contributions for installations running on fossil fuels.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Guidance, not law: the page of the Brussels-Capital Region on be.brussels, read on 25 December 2026, says that at this moment there is no government decision on possible RENOLUTION premiums for 2025 and/or 2026, and that at this moment no premium application with a final invoice of 2025 or 2026 can be filed. So annex I, although its scope covers invoices dated 2023 or later, cannot be used for new applications with such invoices at this moment.","evidenceIds":["e5","e6"]},{"text":"The decree applies to applications filed from its entry into force (1 January 2023) and to invoices containing the final account of the eligible works carried out by the contractor, dated 2023 or later (French text).","evidenceIds":["e3"]}],"timing":[{"text":"Entry into force on 1 January 2023.","evidenceIds":["e3"]}],"limitations":["The archived source (SHA-256 d4957402…) is the whole Moniteur belge of 20 January 2023, edition 2, registered under the ID of the renovation-premium annex; the quoted act is one of several published in it. Extraction is Poppler layout text in which the French and Dutch columns are interleaved on the same lines, so quotations mix both languages; read the authentic publication.","The annex itself (pages 8558-8584) is not extractable: the archived PDF yields glyph sequences, not text, so the eligible works, amounts, technical conditions and invoice requirements could not be read or quoted. Use the authentic publication or Brussels Housing (Renolution) information.","No later replacement of annex I was found: the Justel list of implementing decrees archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source) names only the ministerial decrees of 31 March 2022 and 19 December 2022. A decree not yet linked by Justel cannot be ruled out. This proposition only shows what the 19 December 2022 decree did. The archived Justel consolidation of the ministerial decree of 31 March 2022 (brussels-renovation-premiums-ministerial-decree-2022) confirms the change ('MB 2022-12-19/12, art. 1, 002; Inwerkingtreding : 01-01-2023') and lists no later amendment, but it does not reproduce the annex either (image not included); that side is recorded in lk-782921fa, which this proposition complements with the scope rule of art. 2. The Government decree of 31 March 2022 (brussels-renovation-premiums-decree-2022) was not read here. The archived guidance page gives no start date for the closure and no legal ground, and says that it describes the present moment; a later government decision can change it. No archived text repeals the decree. An invoice of 2024 or earlier is past the twelve months of art. 12, § 1 (lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a).","The two language versions of art. 2, 2° do not read the same: the French text speaks of invoices 'datées de 2023 ou plus', the Dutch text of invoices for the final account of eligible works 'uitgevoerd door de aannemer in 2023 of later', which can also be read as works carried out in 2023 or later. The title and the condition follow the French wording. Whether the two criteria (application date, invoice date) are cumulative or alternative is not settled by the wording either.","Contractor relevance: the dating of the final invoice can decide which annex applies; this is the decree's wording, not a check of how the administration applies it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e3"],"note":"Art. 2 of the Brussels ministerial decree of 19 December 2022: in force on 1 January 2023, for applications filed from that day and for final-account invoices dated 2023 or later. The decree was published only on 20 January 2023. The earlier annex I applied before."},"applicationUntil":{"status":"UNKNOWN","note":"No end date and no repeal in the archived text. be.brussels (guidance, read on 25 December 2026) says that no application with a final invoice of 2025 or 2026 can be filed at this moment; since when and until when is not known."},"verifiedOn":"2026-12-25"}}
```

## lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf

- inputSha256: `876c8bc29363525b6cea04206194f3aaf287bc15b444c3c181cd6618a7d50c8e`
- dependencyDigests: `{}`
- passages: brussels-lez-gazette-2022-07-11/p-914ade3c3000af11d70957a8 (context), brussels-lez-gazette-2022-07-11/p-552ef62876efbe071fb10edc (cited), brussels-lez-gazette-2022-07-11/p-8f02280cdf7a8401bdcf1840 (cited), brussels-lez-gazette-2022-07-11/p-b1c9bfa02d1c00679ef716f3 (context), brussels-lez-gazette-2022-07-11/p-bcf31ec2d216e141ec7ea368 (context), brussels-lez-gazette-2022-07-11/p-2e5ec32683a601d3cbef204f (cited), brussels-lez-gazette-2022-07-11/p-d5d30d1a60d7e0c17e3f9be1 (context), brussels-lez-decree-2018-consolidated-2026-11/p-eab78c71211a6557868d0995 (context), brussels-lez-decree-2018-consolidated-2026-11/p-ee7d2ac626062c002db2286e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-6a4d1d8c7aa578680c469931 (context), brussels-lez-decree-2018-consolidated-2026-11/p-c28df3c770d3515c0e11235b (context), brussels-lez-decree-2018-consolidated-2026-11/p-c92ddc9bf5e3fe842256af00 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-3929148ea663350266c4f04d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf","kind":"amendment","title":"Brussels low-emission zone, annex 2 to the decree of 25 January 2018 (access roads that do not belong to the zone): the version of the decree of 30 June 2022 (art. 13) has effect from 1 April 2021","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-552ef62876efbe071fb10edc","quote":"Art. 13. Bijlage 2 van hetzelfde besluit wordt vervangen door de"},{"id":"e2","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-8f02280cdf7a8401bdcf1840","quote":"Belgisch Staatsblad, behalve wat betreft artikel 13, dat uitwerking heeft"},{"id":"e3","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-8f02280cdf7a8401bdcf1840","quote":"met ingang vanaf 1 april 2021."},{"id":"e4","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"30 JUNI 2022. — Besluit van de Brusselse Hoofdstedelijke Regering"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-ee7d2ac626062c002db2286e","quote":"<BESL 2022-06-30/02, art. 13, 008; Inwerkingtreding : 01-04-2021>"},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-c92ddc9bf5e3fe842256af00","quote":"De toegangswegen tot bepaalde overstapparkings, alsook deze die de bereikbaarheid verzekeren tot de Ring voor het vekeer dat van buiten de zone komt, zoals opgenomen in bijlage 2, zijn uitgesloten van de lage-emissiezone."},{"id":"e7","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55403"}],"actor":{"text":"Brussels-Capital Region Government, which replaced the annex.","evidenceIds":["e4"]},"action":{"text":"Replaces annex 2 to the decree of 25 January 2018. That annex lists the access roads to certain park-and-ride car parks and to the Ring that are excluded from the low-emission zone.","evidenceIds":["e1","e6"]},"timing":[{"text":"The new annex 2 has effect from 1 April 2021, although the decree was only published on 11 July 2022.","evidenceIds":["e2","e3","e5","e7"]}],"limitations":["The list of roads itself is not stated here: annex 2 cannot be read in the text layer of the Gazette PDF, and the Justel copy leaves the image out. Look at the pages of the Gazette of 11 July 2022 before deciding whether a road is outside the zone.","The rule that these roads are excluded is in art. 4 § 2 of the decree and in lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26.","Archived Gazette issue of 11 July 2022 (brussels-lez-gazette-2022-07-11), extracted from the PDF. The Dutch and French columns are mixed line by line, so its quotes are short pieces of one column.","The Justel copy updated to 9 July 2026 names no later change of annex 2. Changes after that date were not checked.","Split on 25 December 2026 from lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3; this record states only the replacement of annex 2 and its start.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e7"]},"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e3","e5"],"note":"Art. 14 of the decree of 30 June 2022 gives art. 13 effect from 1 April 2021; the Justel note on annex 2 says the same. Published on 11 July 2022, so with effect in the past."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; changes after 9 July 2026 not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3","evidenceIds":["e3"],"note":"Atomic successor: the replacement of annex 2, with its own start date."}]}
```

## lk-d4cec883-2b76-44c4-96ff-937adca08ba1

- inputSha256: `03edcef135e7a51624e23e3f28a31290aadbe4fe70937e3a1eaf27e19f0916c1`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-95fa2b1eada15e39b9acb75e (context), brussels-renovation-premiums-decree-2022/p-90771842a33077e81a298818 (cited), brussels-renovation-premiums-decree-2022/p-745e5400088b8dabce23ebfc (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context), brussels-renolution-premiums-guidance-2026-12-nl/p-7d8e5f1409478d28b5b69290 (context), brussels-renolution-premiums-guidance-2026-12-nl/p-e69fbd0ab8948ae258fe7f29 (cited), brussels-renolution-premiums-guidance-2026-12-nl/p-7a559cd9fd765d19a7d03d1b (context), brussels-renolution-premiums-guidance-2026-12-fr/p-b00953f4fd2f6504b62d181a (context), brussels-renolution-premiums-guidance-2026-12-fr/p-a0438d2aed4a3e64ba6d84e2 (cited), brussels-renolution-premiums-guidance-2026-12-fr/p-b3c7eaa6b34345e3a7c4390e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4cec883-2b76-44c4-96ff-937adca08ba1","kind":"obligation","title":"Brussels RENOLUTION premium decree of 31 March 2022 (at present no application possible with a final invoice of 2025 or 2026, says the regional site be.brussels, guidance read on 25 December 2026), art. 19: during the examination of the file the applicant must allow a visit by a delegate of the administration, who may check the state of the works and establish on site whether the conditions are met; refusing the visit leads to refusal of the premium","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-90771842a33077e81a298818","quote":"Art. 19. Gedurende het dossieronderzoek dient de aanvrager een bezoek toe te staan van de afgevaardigde van het bestuur die de staat van de werken kan komen controleren en ter plaatse dient vast te stellen of de voorwaarden vastgelegd in dit besluit, vervuld zijn."},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-90771842a33077e81a298818","quote":"Indien de aanvrager het bezoek aan de woning of aan het voor huisvesting bestemde gebouw niet toestaat, wordt de premieaanvraag geweigerd."},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."},{"id":"e5","sourceId":"brussels-renolution-premiums-guidance-2026-12-nl","passageId":"p-e69fbd0ab8948ae258fe7f29","quote":"Op dit moment is er nog geen regeringsbeslissing over eventuele RENOLUTION-premies in 2025 en/of 2026. Op dit moment kunnen er geen premie-aanvragen met eindfactuur 2025 of 2026 worden ingediend."},{"id":"e6","sourceId":"brussels-renolution-premiums-guidance-2026-12-fr","passageId":"p-a0438d2aed4a3e64ba6d84e2","quote":"A ce jour, il n’y a pas de décision gouvernementale concernant d’éventuelles Primes RENOLUTION 2025 et/ou 2026. À ce stade, aucune demande de prime ne peut être introduite pour des factures de solde datées de 2025 ou 2026."}],"actor":{"text":"The premium applicant; a delegate of the competent administration carries out the visit.","evidenceIds":["e1"]},"action":{"text":"The applicant allows the administration's delegate to visit, check the state of the works and establish on site whether the decree's conditions are met.","evidenceIds":["e1"]},"conditions":[{"text":"Guidance, not law: the page of the Brussels-Capital Region on be.brussels, read on 25 December 2026, says that at this moment there is no government decision on possible RENOLUTION premiums for 2025 and/or 2026, and that at this moment no premium application with a final invoice of 2025 or 2026 can be filed. The page does not mention applications that were already filed; the visit concerns only files under examination.","evidenceIds":["e5","e6"]},{"text":"The visit takes place during the examination of the file.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the applicant does not allow the visit, the application is refused.","evidenceIds":["e2"]}],"limitations":["Package rq-77a0c518def60a451818e405419284ef. Passages read: arts. 19 to 22 (p-90771842a33077e81a298818, p-745e5400088b8dabce23ebfc, p-b831b5c8586697cdca97fccc, p-bcac36058082b3e2378292b0).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. The archived guidance page gives no start date for the closure and no legal ground, and says that it describes the present moment; a later government decision can change it. No archived text repeals the decree. An invoice of 2024 or earlier is past the twelve months of art. 12, § 1 (lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a).","The contractor has no duty under this article; the visit may compare the works with the invoice and attestation, which is why consistent job records matter. No notice period for the visit is stated.","For Flie: Photos and quantities the company recorded on the job could help the customer if the inspector asks; Flie does not take part in the visit. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition only, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e3","e4"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. Art. 19 on the visit shows no later amendment."},"applicationUntil":{"status":"UNKNOWN","note":"No end date and no repeal in the archived text. be.brussels (guidance, read on 25 December 2026) says that no application with a final invoice of 2025 or 2026 can be filed at this moment; since when and until when is not known."},"verifiedOn":"2026-12-25"}}
```

## lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd

- inputSha256: `c1aa6c7c314e35af84179975b0f311776d655830ab8d227f47ed6dd189fba82f`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context), brussels-air-climate-energy-code-2013/p-aa20eea70a592a6059ac9fba (context), brussels-air-climate-energy-code-2013/p-ec80f3dd519626048657ef42 (cited), brussels-air-climate-energy-code-2013/p-3d29ee0bf7de0bbc1e997d09 (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context), brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-b40343b9edc2fcfa3c93f431 (context), brussels-lez-amendment-2026-09-17/p-12dd24cd3b3d42ecfe0dedd6 (context), brussels-lez-amendment-2026-09-17/p-40345026e13b47144db22bd4 (cited), brussels-lez-amendment-2026-09-17/p-b23871f36bee008d4aa44184 (context), brussels-lez-decree-2018-consolidated-2026-11/p-8633a477c4490babcdb9a76c (context), brussels-lez-decree-2018-consolidated-2026-11/p-b2a209fa64f2aa88915e76c2 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-f1f5bee5814e62d1fd64763c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd","kind":"deadline","title":"Brussels LEZ decree of 25 January 2018 art. 8, sixth paragraph, and Brussels Air, Climate and Energy Code art. 3.2.23 §§ 1-2: a refused derogation, also a silent refusal, can be contested by a reasoned written appeal to the director-general of the Brussels tax authority (Brussel Fiscaliteit; from 1 January 2027 at the latest the tax department of Atlas.brussels) within 30 days counted from the seventh day after the refusal, on pain of losing the right","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek."},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"De persoon wiens verzoek tot afwijking op basis van artikel 3.2.16, § 2 geweigerd werd, kan een schriftelijk bezwaar indienen tegen deze weigering bij de door de Regering aangestelde contractuele of statutaire ambtenaar."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"§ 2. De bezwaren moeten gemotiveerd zijn en, op straffe van verval, ingediend worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op :"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"3° de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"§ 5. Zolang er geen beslissing genomen is, kan de persoon die het bezwaar ingediend heeft zijn oorspronkelijke bezwaar aanvullen met nieuwe, schriftelijk opgemaakte grieven, zelfs indien voorgelegd buiten de in § 2 voorziene termijnen."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"(1)<Ingevoegd bij ORD 2017-12-07/03, art. 10, 006; Inwerkingtreding : 01-01-2018>"},{"id":"e8","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit."},{"id":"e9","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;"},{"id":"e11","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-a4a349373cc0624f3992e882","quote":"(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e12","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-40345026e13b47144db22bd4","quote":"Overwegende dat de opdrachten uitgevoerd door de Gewestelijke Overheidsdienst Brussel Fiscaliteit ten laatste vanaf 1 januari 2027, zullen worden uitgevoerd door het departement Fiscale Diensten binnen Atlas.brussels"},{"id":"e13","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-b2a209fa64f2aa88915e76c2","quote":"De in artikel 3.2.23 § 1, van het Wetboek bedoelde contractuele of statutaire ambtenaar is de Directeur-generaal van Brussel Fiscaliteit."}],"actor":{"text":"The applicant whose derogation request was refused.","evidenceIds":["e1","e3"]},"action":{"text":"May lodge a written appeal, stating reasons, with the director-general of the Brussels tax authority: until the change the director-general of Brussel Fiscaliteit; after it, read with the new definition, the director-general of the tax department of Atlas.brussels.","evidenceIds":["e1","e3","e4","e13","e10","e9"]},"conditions":[{"text":"The request was refused by a decision or by silence.","evidenceIds":["e1"]},{"text":"The appeal must state reasons (art. 3.2.23 § 2 of the Code).","evidenceIds":["e4","e7"]},{"text":"As long as no decision has been taken, the appellant can add new written grounds, even after the 30 days (art. 3.2.23 § 5 of the Code).","evidenceIds":["e6"]}],"timing":[{"text":"Within 30 days counted from the seventh day after the refusal decision. After that the right to appeal lapses.","evidenceIds":["e2","e4","e5"]},{"text":"Which authority: art. 8 speaks of 'Brussel Fiscaliteit', and art. 1, 2° says what that means. Until the change it is the regional public service Brussel Fiscaliteit (Gewestelijke Overheidsdienst Brussel Fiscaliteit). After the change it is the tax department of Atlas.brussels (het departement Fiscale Diensten van Atlas.brussels), which takes over the tasks. The change takes place on the date set by the competent minister or, without such a decision, on 1 January 2027, so on 1 January 2027 at the latest.","evidenceIds":["e10","e9","e8","e12"]}],"quantities":[{"text":"30 days, starting from the seventh day after the refusal.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the decree of the Brussels Government of 25 January 2018 on the low-emission zone, in Dutch (brussels-lez-decree-2018-consolidated-2026-11), text updated to 9 July 2026. The French text of art. 8 was not compared. No decision of a minister with an earlier date for the change to Atlas.brussels is archived, so before 1 January 2027 check which of the two is in charge. The new address, portal and form were not checked. The change itself is in lk-79580889-f2a1-4f41-9581-ad14854a4f64.","Arts. 8 and 14 of the decree keep the words 'director-general of Brussel Fiscaliteit' after the change; only the definition of Brussel Fiscaliteit is replaced. The archive does not say whether the tax department of Atlas.brussels has a director-general or who decides on appeals there: UNKNOWN. From the change on, follow the address in the refusal decision or ask the department in good time, because the text gives no extra time for the change. If the post is vacant or the director-general is absent, art. 14 names the replacements; they are not stated here.","The general objection rule of the Code, which also covers fines, is in record lk-209aa1f8-6c41-4eeb-b995-3de354e8ee61. This record states the appeal that the Government decree gives against a refused derogation, to the director-general.","For a silent refusal neither text says which day counts as the day of the refusal, so the exact start of the 30 days is UNKNOWN in that case.","Whether the days are calendar days is not stated in the quoted articles: UNKNOWN.","The hearing, the decision on the appeal and the claim before the police court (art. 3.2.23 §§ 4 and 6 to 8 of the Code) are not stated here.","Split on 25 December 2026 from lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee; this record states only the appeal against a refused derogation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e11"],"note":"On this day the present definition of 'Brussel Fiscaliteit' in art. 1, 2° started (decree of 30 June 2022, art. 1). The quoted paragraph of art. 8 carries no amendment mark and is older; its first start was not established. The replacement of the authority by the tax department of Atlas.brussels does not apply from this date but later, on 1 January 2027 at the latest. Art. 3.2.23 of the Code applies from 1 January 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule in the archived text. Only the authority changes, on 1 January 2027 at the latest. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee","evidenceIds":["e1"],"note":"Atomic successor: the appeal against a refused derogation."}]}
```

## lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc

- inputSha256: `aac7d4f81432ec51c3b945d66197f887f746bb85f86f4c1443322c07a7083f97`
- dependencyDigests: `{}`
- passages: brussels-lez-gazette-2022-07-11/p-bcf31ec2d216e141ec7ea368 (context), brussels-lez-gazette-2022-07-11/p-2e5ec32683a601d3cbef204f (cited), brussels-lez-gazette-2022-07-11/p-d5d30d1a60d7e0c17e3f9be1 (context), brussels-lez-gazette-2022-07-11/p-552ef62876efbe071fb10edc (context), brussels-lez-gazette-2022-07-11/p-8f02280cdf7a8401bdcf1840 (cited), brussels-lez-gazette-2022-07-11/p-b1c9bfa02d1c00679ef716f3 (context), brussels-lez-gazette-2022-07-11/p-7a58dd1f20aecd0a5df1cb47 (context), brussels-lez-gazette-2022-07-11/p-7a5f27bc7c30ebedddcf088f (cited), brussels-lez-gazette-2022-07-11/p-5af9e3e17b5bbba425d6626e (context), brussels-lez-gazette-2022-07-11/p-5f0ca26cfd5e1eefbc669d9e (context), brussels-lez-gazette-2022-07-11/p-ea878d9191ddf102690c80d1 (cited), brussels-lez-gazette-2022-07-11/p-346d6806cf8436039271cea5 (cited), brussels-lez-gazette-2022-07-11/p-fdbd9a0101ac056454001b02 (context), brussels-lez-gazette-2022-07-11/p-e0a32375f48ff0e21d6e0137 (cited), brussels-lez-gazette-2022-07-11/p-51296c12a5d7292f03f9eb8d (context), brussels-lez-gazette-2022-07-11/p-382b3c06d950bd1b9815bb93 (context), brussels-lez-gazette-2022-07-11/p-e77528766f491c72afbe4b29 (cited), brussels-lez-gazette-2022-07-11/p-14f03bb454ae41e3d0a41f91 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (context), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-b40343b9edc2fcfa3c93f431 (context), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context), brussels-lez-gazette-2022-07-11/p-d14b4cc1785c0b165de48666 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc","kind":"amendment","title":"Brussels Government decree of 30 June 2022 changing the low-emission-zone decree of 25 January 2018 (criteria for 2025-2036), art. 14: in force since its publication on 11 July 2022, except art. 13 on annex 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"30 JUNI 2022. — Besluit van de Brusselse Hoofdstedelijke Regering"},{"id":"e2","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"emissiezone gericht op de invoering van de criteria voor 2025 - 2036"},{"id":"e3","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55403"},{"id":"e4","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-8f02280cdf7a8401bdcf1840","quote":"Art. 14. Het besluit treedt in werking op de dag van publicatie in het"},{"id":"e5","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-8f02280cdf7a8401bdcf1840","quote":"Belgisch Staatsblad, behalve wat betreft artikel 13, dat uitwerking heeft"},{"id":"e6","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-7a5f27bc7c30ebedddcf088f","quote":"lage-emissiezone, gewijzigd bij de besluiten van de Brusselse Hoofd-"},{"id":"e7","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-ea878d9191ddf102690c80d1","quote":"Art. 3. Artikel 5 van hetzelfde besluit, gewijzigd bij de besluiten van"},{"id":"e8","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-ea878d9191ddf102690c80d1","quote":"ber 2020, wordt vervangen als volgt:"},{"id":"e9","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e0a32375f48ff0e21d6e0137","quote":"Art. 4. In artikel 6 van hetzelfde besluit worden de volgende"},{"id":"e10","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e77528766f491c72afbe4b29","quote":"Art. 11. Artikel 20, tweede lid van hetzelfde besluit, wordt vervan-"},{"id":"e11","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-a4a349373cc0624f3992e882","quote":"(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e13","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-346d6806cf8436039271cea5","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en"},{"id":"e14","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e0a32375f48ff0e21d6e0137","quote":"kalenderjaar vanaf 15 juli 2022.”;"}],"actor":{"text":"Brussels-Capital Region Government, which changed its decree of 25 January 2018.","evidenceIds":["e1"]},"action":{"text":"Changes the decree of 25 January 2018 on the low-emission zone, among others by replacing art. 1 (definitions) and art. 5 (access criteria, derogations, unknown or corrected Euro standard), changing art. 6 (day pass) and replacing the second paragraph of art. 20 (transition period).","evidenceIds":["e2","e6","e11","e7","e8","e9","e10"]},"exceptions":[{"text":"Art. 13, which replaces annex 2, has its own earlier start: 1 April 2021 (record lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf).","evidenceIds":["e5"]}],"timing":[{"text":"In force on the day of publication in the Belgian Official Gazette, 11 July 2022.","evidenceIds":["e4","e3","e12"]},{"text":"Two rules in the decree name a later first day themselves: the maximum of 24 day passes per calendar year runs from 15 July 2022, and the access table of art. 5 § 1, 3° from 1 January 2025.","evidenceIds":["e14","e13"]}],"limitations":["This is the changing decree as published. Use these records for the rules themselves: lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26 (access of cars and vans from 2025), lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d (lorries N2 and N3), lk-e37a76e9-f322-467a-ae17-b08807ba8367 (unknown Euro standard), lk-90655a58-4fe1-462d-983d-6c21a480df3f (correction with the certificate of conformity), lk-fb3fb308-4736-4574-9e61-cdf10a6faad0, lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8 and lk-563f7a9f-9df8-4dba-964e-b623db4183f5 (day pass, yearly maximum and fee) and lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b (transition period).","Later texts changed or concerned parts of this decree: the decree of 14 March 2024 (brussels-lez-decree-2024-03-14; among others the petrol cells for L1 and L2 in the table, one cell of annex 1 and the late purchase of a day pass), the ordinances of 17 October 2024 and 21 March 2025, Constitutional Court ruling 174/2025, which annulled the latter and holds that the 2025 timetable started on 1 January 2025, and the decree of 17 September 2026 on the change from Brussel Fiscaliteit to Atlas.brussels.","Archived Gazette issue of 11 July 2022 (brussels-lez-gazette-2022-07-11), extracted from the PDF. The Dutch and French columns are mixed line by line, so its quotes are short pieces of one column. Annexes 1 and 2 cannot be read in the text layer.","The decree also changes arts. 3, 8, 10, 11, 12, 18 and 19 and annex 1. These changes are not stated here.","Split on 25 December 2026 from lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3; this record states only what the decree changes and when it entered into force.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e3"]},"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e4","e3","e12"],"note":"Art. 14: the day of publication, 11 July 2022. Art. 13 (annex 2) is not covered by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text. Later decrees changed some of the replaced provisions."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3","evidenceIds":["e4"],"note":"Atomic successor: what the decree of 30 June 2022 changes and its entry into force."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-lez-price-regulation-2025-12-17 p-277c3e4ec3dd551f8d059b58 (cited by lk-168338db-2e35-43b1-8915-bcb7091fa213, lk-71b9bfc5-791d-4171-8dd6-1290f4adb885)

```text
Artikel 4. Tarieven LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]
```

### ghent-lez-price-regulation-2025-12-17 p-efce293da44c093a358a71ea (cited by lk-168338db-2e35-43b1-8915-bcb7091fa213, lk-71b9bfc5-791d-4171-8dd6-1290f4adb885)

```text
§1 De tarieven in dit reglement, met uitzondering van het tarief laattijdige registratie, worden
jaarlijks geïndexeerd aan de hand van deze formule:
Nieuw Tarief = Basistarief x Nieuwe index
Basisindex
Nieuw tarief: het tarief voor het komende kalenderjaar
Basistarief: het tarief in dit reglement (het tarief van 2026)
Basisindex: de gezondheidsindex van oktober 2025
Nieuwe index: de gezondheidsindex van oktober voorafgaand aan het kalenderjaar waarin het
tarief geldt
Het nieuwe tarief wordt telkens afgerond tot op 5 euro.
a. Gewoon tarief
Voor volgende voertuigen geldt er een gewoon tarief:
- de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die niet onder b. vallen;
- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan
Euronorm 3 of III en die ofwel:
o blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust
voor toezicht, controle en onderhoud van infrastructuur en installaties van
algemeen belang;
o door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele
```

### ghent-lez-price-regulation-2025-12-17 p-63f3dd8d771ec335c9babee2 (cited by lk-168338db-2e35-43b1-8915-bcb7091fa213, lk-71b9bfc5-791d-4171-8dd6-1290f4adb885)

```text
bescherming of de brandweer, gebruikt worden voor noodsituaties of voor
reddingsoperaties (zie art. 2, Definities);
- de motorvoertuigen die vallen onder categorie M of N en die bedoeld zijn voor ceremonieel
vervoer (zie art. 2, Definities).
GEWOON TARIEF 1 week 1 maand 4 maand 1 jaar
(basistarief 2026 in euro)
Tariefklasse A 30 60 160 420
Tariefklasse B 45 105 350 1010
Tariefklasse C 55 140 475 1405
b. Verlaagd tarief
Voor volgende voertuigen geldt er een verlaagd tarief:
- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan
Euronorm 4 of IV en waarvan de titularis van de nummerplaat recht heeft op een
verhoogde tegemoetkoming;
- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan
Euronorm 4 of IV en die ofwel:
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 2/4
o blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust
voor toezicht, controle en onderhoud van infrastructuur en installaties van
algemeen belang;
```

### ghent-lez-price-regulation-2025-12-17 p-d86e2155567e28ac703e97e2 (cited by lk-168338db-2e35-43b1-8915-bcb7091fa213, lk-71b9bfc5-791d-4171-8dd6-1290f4adb885)

```text
o door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele
bescherming of de brandweer, gebruikt worden voor noodsituaties of voor
reddingsoperaties (zie art. 2, Definities).
VERLAAGD TARIEF 1 week 1 maand 4 maand 1 jaar
(basistarief 2026 in euro)
Tariefklasse A 15 25 65 170
Tariefklasse B 20 45 140 405
Tariefklasse C 25 60 195 560
c. Verhoogd tarief I en II
Voor volgende voertuigen geldt er een verhoogd tarief I:
- de voertuigen voor ambulante handel en markten en voertuigen voor foren zoals
bepaald in het LEZ-reglement die behoren tot categorie M of N met een dieselmotor die
voldoet aan Euronorm 3 of III.
VERHOOGD TARIEF I 1 week 1 maand 4 maand 1 jaar
(basistarief 2026 in euro)
Tariefklasse A 40 75 195 525
Tariefklasse B 50 130 435 1260
Tariefklasse C 60 165 595 1755
Voor volgende voertuigen geldt er een verhoogd tarief II:
- de voertuigen voor ambulante handel en markten en voertuigen voor foren zoals
```

### ghent-lez-price-regulation-2025-12-17 p-2497b8ec86feffe2d3560de2 (context by lk-168338db-2e35-43b1-8915-bcb7091fa213, lk-71b9bfc5-791d-4171-8dd6-1290f4adb885)

```text
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 1/4
```

### brussels-lez-decree-2018-consolidated-2026-11 p-61ad6382c8ce2c216485d577 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 7. De in artikel 3.2.16 § 2, 3e lid van het Wetboek bedoelde contractuele of statutaire ambtenaar zijn de ambtenaren die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit.
Deze personen moeten de in artikel 3.2.19 van het Wetboek bedoelde eed hebben afgelegd in de handen van de Directeur-generaal van Gewestelijke Overheidsdienst Brussel Fiscaliteit.
Afdeling 2. - Afwijkingen
```

### brussels-lez-decree-2018-consolidated-2026-11 p-756546e065983f62f9a84f8a (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden vóór het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-376702a5e35ed2a1a0106489 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1° Het inschrijvingsbewijs;
2° [1 ...]1
3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f1f5bee5814e62d1fd64763c (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 14/1. [1 Elk statutair of contractueel personeelslid van Brussel Fiscaliteit kan de verschijning in persoon verzekeren in naam van het Brussels Hoofdstedelijk Gewest in het kader van:
1) betwistingen met betrekking tot de toepassing van de bepalingen van het Wetboek en dit besluit;
2) betwistingen met betrekking tot de dwangbevelen uitgevaardigd door het bevoegd personeelslid;
3) betwistingen met betrekking tot de uitvoering van door het bevoegd personeelslid uitgevaardigde dwangbevelen.
Het Brussels Hoofdstedelijk Gewest neemt de volledige aansprakelijkheid op zich van de in dit kader door deze personeelsleden uitgevoerde handelingen.]1
----------
(1)<Ingevoegd bij BESL 2020-12-17/21, art. 4, 005; Inwerkingtreding : 08-01-2021>
Hoofdstuk 5/1. [1 - Gebruik van de eBox]1
----------
(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-08b48fca1c29a01c1fee4e64 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 14/2. [1 Voor de toepassing van dit artikel wordt onder "eBox" verstaan de dienst bedoeld in artikel 2, 3°, van de wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.
Onverminderd de modaliteiten bedoeld in artikel 6, § 4, voor de uitreiking van LEZ-dagpassen, worden de kennisgevingen van Brussel Fiscaliteit, waarnaar in dit besluit wordt verwezen of ter uitvoering van de artikelen 3.2.16 tot en met 3.2.26 en 3.4.1/1 van het Wetboek, gedaan via de eBox van de geadresseerde wanneer deze heeft ingestemd met de elektronische ontvangst van berichten via de eBox.
Kennisgevingen via de eBox hebben dezelfde rechtsgevolgen als niet-elektronische kennisgevingen.
Kennisgevingen via de eBox eindigen wanneer de geadresseerde zijn toestemming voor de elektronische ontvangst van berichten via de eBox intrekt of wanneer zijn eBox wordt gedeactiveerd met toepassing van artikel 6, vijfde lid, van wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.]1
----------
(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-7fa82446d7246fa19a251258 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 14/2 TOEKOMSTIG RECHT.
[1 Voor de toepassing van dit artikel wordt onder "eBox" verstaan de dienst bedoeld in artikel 2, 3°, van de wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.
Onverminderd de modaliteiten bedoeld in artikel 6, § 4, voor de uitreiking van LEZ-dagpassen, worden de kennisgevingen van Brussel Fiscaliteit, waarnaar in dit besluit wordt verwezen of ter uitvoering van de artikelen 3.2.16 tot en met 3.2.26 en 3.4.1/1 van het Wetboek, gedaan via de eBox van de geadresseerde wanneer deze heeft ingestemd met de elektronische ontvangst van berichten via de eBox.
[2 Wanneer een bepaling waarnaar in dit besluit of in de artikelen 3.2.16 tot en met 3.2.26 en 3.4.1/1 van het Wetboek wordt verwezen, vereist dat een aangetekende postzending of een aangetekende brief per post wordt verzonden, voert de fiscale administratie de aangetekende zending uitsluitend uit door middel van een elektronische aangetekende zending via de eBox van de geadresseerde onder dezelfde voorwaarden als die waarnaar in het tweede lid wordt verwezen.]2
Kennisgevingen via de eBox hebben dezelfde rechtsgevolgen als niet-elektronische kennisgevingen.
Kennisgevingen via de eBox eindigen wanneer de geadresseerde zijn toestemming voor de elektronische ontvangst van berichten via de eBox intrekt of wanneer zijn eBox wordt gedeactiveerd met toepassing van artikel 6, vijfde lid, van wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.]1
----------
(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>
(2)<BESL 2026-06-25/04, art. 4,L3, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK 6. - Privéleven en persoonsgegevens
Afdeling 1. - Betrokken partijen
```

### brussels-lez-amendment-2026-09-17 p-aebe422b496f183e3712dfc0 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 47. In de artikelen 1 en 2 van het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen, gewijzigd bij het besluit van 7 mei 2026, worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 36. - Slotbepalingen
```

### brussels-lez-amendment-2026-09-17 p-3c0ca8afe16d6b981922df71 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 48. Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten bedoeld in artikel 8 van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels binnen het departement Fiscale Diensten van Atlas.brussels, die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit.
```

### brussels-lez-amendment-2026-09-17 p-2c4495a53d3f7230d872dda9 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 49. De minister bevoegd voor het Openbaar Ambt en de minister bevoegd voor de Financiën zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-amendment-2026-09-17 p-07cadd71f198a9ebb05dc3a7 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 28. In de artikelen 1, 2, 3, gewijzigd bij het besluit van 13 september 2018, 4, gewijzigd bij het besluit van 13 september 2018, 5, 6, gewijzigd bij het besluit van 7 mei 2026, 7, gewijzigd bij het besluit van 7 mei 2026, 8, 9, 10, 11 en 12 van het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018 worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 21. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
```

### brussels-lez-amendment-2026-09-17 p-c3c607b823e188b555f77704 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 29. In artikel 1, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone worden de woorden "Gewestelijke Overheidsdienst Brussel Fiscaliteit" vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
```

### brussels-lez-amendment-2026-09-17 p-f678d05191f5f7381ef98ead (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 30. In artikel 7, tweede lid, van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in de Franse versie worden de woorden "du Service public régional" vervangen door de woorden "de";
2° in de Nederlandse versie worden de woorden "Gewestelijke Overheidsdienst" opgeheven.
HOOFDSTUK 22. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest
```

### brussels-lez-decree-2018-consolidated-2026-11 p-fff56aae6c4aafceb5a2d174 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Tekst
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f2fc9059583bcdf96a96d108 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° Wetboek: de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;
3° CIBG: Het Centrum voor Informatica voor het Brusselse Gewest;
4° Motorvoertuigen van categorie M1: motorvoertuigen uit categorie M1, bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
5° Motorvoertuigen van categorie M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B: de motorvoertuigen uit deze categorieën zoals bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa minder is dan of gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I;
7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend met gewichtsklassen N1-II;
8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.760 kg, overeenstemmend met gewichtsklassen N1-III;
9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie; het betreft de massa van het voertuig in rijklare toestand, verminderd met een massa van 75 kg voor de bestuurder en vermeerderd met een massa van 100 kg;
10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk besluit van 15 maart 1968;
11° Motorvoertuigen van categorie L1, L2, L3, L4, L5, L6, L7: motorvoertuigen uit categorie L1, L2, L3, L4, L5, L6, L7, bedoeld in het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.;
12° Euronorm I, II, III, IV, V, EEV, VI, VId ou VIe: de norm die van toepassing is op de voertuigen uit de categorieën M3 die voldoen aan de emissienormen, bedoeld in de Europese richtlijnen 88/77/EEG en 2005/55/EG en in de verordening (EG) nr. 595/2009;
13° Euronorm 1, 2, 3, 4, 5, 6, 6d-TEMP of 6d: de norm die van toepassing is op de personenwagens en lichte bedrijfsvoertuigen die voldoen aan de corresponderende emissienormen, bedoeld in richtlijn 70/220/EEG en in de verordeningen (EG) nrs. 715/2007 en 136/2014;
14° Aardgas: vloeibaar of samengeperst aardgas;
15° Koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
16° Ring: openbare weg ingedeeld in de categorie van de autosnelwegen en "Ring om Brussel" genoemd in het koninklijk besluit van 15 mei 1981 waarbij de autosnelweg "Ring om Brussel" aan het stelsel van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen wordt onderworpen;
17° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, bedoeld bij artikel 37, § 19, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
18° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;
19° ANPR camera: camera die automatisch nummerplaten herkent;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a4a349373cc0624f3992e882 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
20° Elektrisch voertuig: voertuig dat uitsluitend aangedreven wordt door een elektromotor;
21° Voertuig dat werkt op waterstof: voertuig dat waterstof gebruikt als enige energiebron;
22° Brussel Mobiliteit: Administratie van de Gewestelijk Overheidsdienst Brussel belast met uitrustingen, infrastructuur en vervoer;
23° Brussel Preventie en Veiligheid: Brussel Preventie en Veiligheid zoals opgericht door de Ordonnantie van 28 mei 2015 tot oprichting van een instelling van openbaar nut waarin het beheer van het preventie- en veiligheidsbeleid in het Brussels Hoofdstedelijk Gewest is samengebracht;
24° Voertuig met plug-in hybride motorisatie: voertuig dat een dubbele motor combineert, een verbrandingsmotor enerzijds en een elektromotor anderzijds, waarvan de tractiebatterij ontworpen is om te worden opgeladen door aansluiting op een externe energiebron;
25° Geofencingtechnologie: geolokaliseringstechnologie waarmee gegarandeerd kan worden dat het plug-in hybride voertuig uitsluitend de elektromotor gebruikt binnen de Lage-emissiezone.
26° : Landbouwvoertuigen: voertuigen van categorie T en C zoals opgenomen in artikel 1, § 1, 5. en 6. van het Koninklijk Besluit van 15 maart 1968]1.
[2 27° mantelzorger met sociale rechten: de mantelzorger die erkend is voor de toekenning van sociale rechten in de zin van artikel 4/1 van de wet van 12 mei 2014 betreffende de erkenning van de mantelzorger;
28° mobiele controle: de controle op de openbare weg zoals bedoeld in artikel 3.2.19 van het Wetboek.]2
----------
(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 1, 009; Inwerkingtreding : 05-04-2024>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-b40343b9edc2fcfa3c93f431 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 2. Voor de toepassing van dit besluit worden met voertuigen die werken op een benzinemotor gelijkgesteld:
1° De voertuigen die werken op LPG;
2° De voertuigen die werken op bio-ethanol.
```

### brussels-lez-amendment-2026-09-17 p-12dd24cd3b3d42ecfe0dedd6 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 24 september 2015 betreffende de uitvoering van de ordonnantie van 29 juli 2015 tot invoering van een kilometerheffing in het Brussels Hoofdstedelijk Gewest voor zware voertuigen bedoeld of gebruikt voor het vervoer van goederen over de weg, ter vervanging van het Eurovignet;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 april 2016 houdende uitvoering van de ordonnantie van 8 oktober 2015 houdende algemene regels betreffende de inhouding, de terugvordering en de niet-vereffening van subsidies op het vlak van werkgelegenheid en economie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 juli 2016 tot uitvoering van de ordonnantie van 9 juli 2015 houdende geharmoniseerde regels betreffende de administratieve geldboeten bepaald bij de wetgeving op het vlak van werkgelegenheid en economie en van de ordonnantie van 8 oktober 2015 houdende algemene regels betreffende de inhouding, de terugvordering en de niet-vereffening van subsidies op het vlak van werkgelegenheid en economie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 24 november 2016 betreffende de duurzame wijkcontracten;
Gelet op het besluit van de Regering van het Brussels Hoofdstedelijk Gewest van 1 december 2016 betreffende het beheer van afvalstoffen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot vaststelling van de modaliteiten van het gunstregime toepasselijk op de successierechten bij overdracht van familiale ondernemingen en familiale vennootschappen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot vaststelling van de modaliteiten van het gunstregime toepasselijk op de schenkingsrechten bij overdracht van familiale ondernemingen en familiale vennootschappen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot aanwijzing van de ambtenaren bedoeld in de ordonnantie van 23 december 2016 betreffende de gewestbelasting op de inrichtingen van toeristisch logies;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 betreffende het Stadsbeleid;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot aanwijzing van de ambtenaren bedoeld in de ordonnantie van 23 december 2016 betreffende de gewestbelasting op de inrichtingen van toeristisch logies;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 23 maart 2017 betreffende de Stadsvernieuwingscontracten;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 20 september 2018 tot aanwijzing van de instanties bedoeld in artikel 28 derde lid van de ordonnantie van 9 juli 2015 houdende geharmoniseerde regels betreffende de administratieve geldboeten bepaald bij de wetgeving op het vlak van werkgelegenheid en economie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 3 mei 2019 tot aanwijzing van de statutaire of contractuele personeelsleden bevoegd voor de uitoefening van de activiteiten van de Comités tot aankoop van onroerende goederen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 september 2019 houdende de aanstelling van bevoegde ambtenaren in het kader van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 28 november 2019 houdende de aanstelling van de bevoegde dienst en agenten in het kader van de overname van de dienst van de verkeersbelasting op de autovoertuigen en van de belasting op de inverkeerstelling door het Brussels Hoofdstedelijk Gewest;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 433 tot 435 van het Wetboek van de inkomstenbelastingen 1992;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 433 tot 435 van het Wetboek van de inkomstenbelastingen 1992 betreffende de personen als bedoeld in artikel 439 van hetzelfde Wetboek;
```

### brussels-lez-amendment-2026-09-17 p-40345026e13b47144db22bd4 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd; excerpt; retrieve the complete passage with source.passages)

```text
[... 320 characters before]
 maart 2020 tot uitvoering van de artikelen 24 tot en met 26 van de ordonnantie van 21 december 2012 tot vaststelling van de fiscale procedure in het Brussels Hoofdstedelijk Gewest betreffende de personen als bedoeld in artikel 27/1 van dezelfde ordonnantie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 69 tot 71 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 69 tot 71 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure betreffende de personen als bedoeld in artikel 75, eerste lid, van dezelfde ordonnantie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 24 juni 2021 tot uitvoering van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen;
Overwegende dat vanaf 1 januari 2027 het besluit van de Brusselse Hoofdstedelijke Regering van 15 december 2016 betreffende de oprichting van de Gewestelijke Overheidsdienst Brussel Fiscaliteit wordt opgeheven door artikel 22, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels;
Overwegende dat de opdrachten uitgevoerd door de Gewestelijke Overheidsdienst Brussel Fiscaliteit ten laatste vanaf 1 januari 2027, zullen worden uitgevoerd door het departement Fiscale Diensten binnen Atlas.brussels in uitvoering van de artikelen 8 en 23, §§ 2 en 3, van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels.
Overwegende dat het bijgevolg aangewezen is om in de betrokken regelgevende teksten de bepalingen met de aanduiding van de Gewestelijke Overheidsdienst Brussel Fiscaliteit en van zijn ambtenaren of personeelsleden te vervangen;
Overwegende evenwel dat de aanwijzingen van de bevoegde ambtenaren om de kohieren van de milieubelasting uitvoerbaar te verklaren, de moeilijkheden op te lossen die kunnen rijzen met betrekking tot de inning van de milieubelasting en de ontvangst van de kennisgevingen van overdracht van het voorwerp van de milieubelasting, respectievelijk geregeld door de artikelen 1, 3 en 4 van het besluit van de Brusselse Hoofdstedelijke Regering van 11 juli 2013 tot aanwijzing van ambtenaren in het kader van de inkohiering, de inning en de invordering van de milieubelasting bedoeld in de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, moeten worden opgeheven aangezien de fiscale procedure die van toepassing is op deze milieubelasting sinds 1 januari 2023 wordt geregeld door de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure; dat voor de uitvoering van deze bepalingen, de ambtenaren die bevoegd zijn om de kohieren uitvoerbaar te verklaren, de bezwaren en de kennisgevingen van overdracht van de b
[... 2852 characters after]
```

### brussels-lez-amendment-2026-09-17 p-b23871f36bee008d4aa44184 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde, lk-516a2659-947d-49de-aeef-3ba7c7f3cbff, lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2026/09/17/2026007333/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### brussels-renovation-premiums-decree-2022 p-b0e5b2721f2481c544cd412b (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615)

```text
Art. 15. Teneinde toe te zien op de toepassing van de Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, brengt de aanvrager het bevoegde bestuur op de hoogte van alle staatssteun die hij heeft ontvangen gedurende de drie jaren die voorafgaan aan de datum van de aanvraag gedaan met toepassing van dit besluit.
Het bedrag van de premie wordt door het bevoegde bestuur aangepast indien blijkt dat de aanvrager de grens die door eerder genoemde regelgeving wordt bepaald, bereikt of heeft bereikt.
Afdeling 3. - Behandeling van de aanvraag
```

### brussels-renovation-premiums-decree-2022 p-0e29c3f7fb9eea31432ed2f8 (cited by lk-3b55890d-21e2-4d93-9178-207fb56cc615)

```text
Art. 16. � 1. De beslissing over de premieaanvraag wordt door het bevoegd bestuur binnen negentig dagen na de ontvangst van de aanvraag, bekendgemaakt.
� 2. Indien de aanvraag onvolledig is, deelt het bevoegde bestuur dit mee aan de aanvrager met vermelding van de ontbrekende documenten of inlichtingen die binnen een termijn van negentig dagen dienen te worden ingediend.
Voor het verstrijken van de termijn, bedoeld in het eerste lid, kan de aanvrager een bijkomende termijn van dertig dagen vragen om zijn dossier te vervolledigen.
De aanvankelijk beslissingstermijn, bedoeld in � 1, wordt opgeschort tijdens de termijn, bedoeld in het eerste lid, eventueel verlengd in overeenstemming met het tweede lid.
Indien het geheel van de documenten, gevraagd in overeenstemming met de eisen in dit besluit, niet binnen een termijn van negentig dagen, bedoeld in het eerste lid, die eventueel werd verlengd conform het tweede lid, werd bezorgd, wordt de aanvraag niet-ontvankelijk verklaard.
HOOFDSTUK VI. - Verplichtingen van de aanvrager/begunstigde van de premie
```

### brussels-renovation-premiums-decree-2022 p-fd5a135d2d3c7bd26bc6877e (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615)

```text
Art. 17. Indien de aanvraag werd ingediend door toevallige of vrijwillige mede-eigenaars, verbinden alle mede-eigenaren zich hoofdelijk en ondeelbaar tot het vervullen van de verplichtingen die het gevolg zijn van de indiening van een premieaanvraag.
Indien de aanvraag betrekking heeft op de gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, komen de verplichtingen ten laste van alle eigenaars van kavels waarop de aanvraag betrekking heeft.
```

### brussels-renovation-premiums-decree-2022 p-bcac36058082b3e2378292b0 (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 22. � 1. Onverminderd de bepalingen van het Strafwetboek of gerechtelijke vervolgingen met toepassing van het koninklijk besluit van 31 mei 1933 betreffende de verklaring af te leggen in verband met subsidies, vergoedingen en toelagen, is de begunstigde van de gestorte tegemoetkoming krachtens dit besluit verplicht de op basis van dit besluit ontvangen bedragen aan het Brussels Hoofdstedelijk Gewest terug te betalen:
1� in geval van onjuiste of bedrieglijke verklaring, afgelegd teneinde de bij dit besluit toegekende premie onterecht te verkrijgen;
2� in geval van niet-naleving van de verplichtingen ten laste van de aanvrager in overeenstemming met hoofdstuk VI van dit besluit;
3� in geval van niet-naleving van de toekenningsvoorwaarden van de premie.
� 2. Het bedrag van de aan het Gewest terug te betalen premie moet worden gestort aan het Fonds voor Stedenbouw en Grondbeheer, ingeschreven onder Titel III, afdeling 16 van de Middelenbegroting van het Brussels Hoofdstedelijk Gewest.
� 3. Bij het uitblijven van de terugbetaling binnen zestig dagen na de ingebrekestelling van de begunstigde, zijn medeschuldenaars of zijn rechthebbenden, wordt overgegaan tot de invordering via dwangmaatregelen, opgelegd, gevalideerd en uitvoerbaar gemaakt door de rekenplichtige van de ontvangsten, belast met fiscale zaken.
HOOFDSTUK VIII. - Overgangs- en slotbepalingen
```

### brussels-renovation-premiums-decree-2022 p-100cea3e098f58bbbd34c650 (cited by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 23. Dit besluit treedt in werking op 31 maart 2022.
Aanvragen met een datum van ontvangst van het desbetreffende aangetekende schrijven of een indieningsdatum v��r 1 januari 2022 blijven geregeld door de reglementering die op die datum van kracht was.
Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later.
```

### brussels-renovation-premiums-decree-2022 p-49d3b1b04519cce134fc817e (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 24. De Minister bevoegd voor Stadsvernieuwing wordt belast met de uitvoering van dit besluit.
```

### brussels-renolution-premiums-guidance-2026-12-nl p-7d8e5f1409478d28b5b69290 (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
RENOLUTION-premies
```

### brussels-renolution-premiums-guidance-2026-12-nl p-e69fbd0ab8948ae258fe7f29 (cited by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
RENOLUTION-premies in 2026?
Op dit moment is er nog geen regeringsbeslissing over eventuele RENOLUTION-premies in 2025 en/of 2026. Op dit moment kunnen er geen premie-aanvragen met eindfactuur 2025 of 2026 worden ingediend. Open a new vensterMeer weten
Sinds 1 januari 2022 zijn de RENOLUTION-premies de nieuwe naam van de fusie van de Energiepremie, de Premie voor de renovatie van het woonmilieu en de Premie voor de verfraaiing van gevels.
Er zijn RENOLUTION-premies voor alle soorten gebouwen: eengezinswoningen, appartementsgebouwen, kantoren, winkels, scholen, industrieën, enz. Alsook voor een verscheidenheid aan profielen van aanvragers: eigenaars, verhuurders, huurders, beheerders van gebouwen, enz.
Open a new vensterRenolution.brussels is het nieuwe platform voor alle informatie over de gewestelijke premies voor renovatie.
```

### brussels-renolution-premiums-guidance-2026-12-nl p-7a559cd9fd765d19a7d03d1b (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Downloads
Open a new vensterEen samenvatting van financiële stimulansen voor aankoop en renovatie van Homegrade
```

### brussels-renolution-premiums-guidance-2026-12-fr p-b00953f4fd2f6504b62d181a (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Primes RENOLUTION
```

### brussels-renolution-premiums-guidance-2026-12-fr p-a0438d2aed4a3e64ba6d84e2 (cited by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Des Primes RENOLUTION en 2026 ?
A ce jour, il n’y a pas de décision gouvernementale concernant d’éventuelles Primes RENOLUTION 2025 et/ou 2026. À ce stade, aucune demande de prime ne peut être introduite pour des factures de solde datées de 2025 ou 2026. Ouvrir dans une nouvelle fenêtreEn savoir plus
Depuis le 1er janvier 2022, les Primes RENOLUTION sont le nouveau dispositif de primes régionales qui fusionne les Primes Énergie, les Primes à la rénovation de l’habitat et à l’embellissement des façades.
Il existe des Primes RENOLUTION pour tout type de bâtiment : logements unifamiliaux, immeubles à appartements, bureaux, commerces, écoles, industries… Et pour des profils de demandeur variés : propriétaires occupants, bailleurs, locataires, syndics, gestionnaires de bâtiments…
Ouvrir dans une nouvelle fenêtreRenolution.brussels est la plateforme de référence qui regroupe toutes les informations utiles à l’obtention des primes et des différents soutiens financiers régionaux en matière de rénovation.
```

### brussels-renolution-premiums-guidance-2026-12-fr p-b3c7eaa6b34345e3a7c4390e (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Téléchargements
Ouvrir dans une nouvelle fenêtreSynthèse des incitants financiers à l’achat et à la rénovation de Homegrade
```

### brussels-renovation-premiums-decree-2022 p-d73d8c1abccf90ba661c9214 (context by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
- de werken met als doel de woning of het voor huisvesting bestemde gebouw aan te passen aan de normen bepaald in de gewestelijke stedenbouwkundige verordening;
- de werken met betrekking tot het betrekken van de woning of van het voor huisvesting bestemde gebouw en die de kwaliteitsverbetering ervan nastreven, met inbegrip van deze die beogen een oorspronkelijke toestand weg te werken die de kwaliteit van de woning of van het voor huisvesting bestemde gebouw aanzienlijk bezwaart;
- de energiebesparingswerken met betrekking tot een woning of een voor huisvesting bestemd gebouw;
```

### brussels-renovation-premiums-decree-2022 p-5490fce5345c71c9d4b035cc (cited by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 2. Binnen de grenzen van de hiervoor beschikbare kredieten in de begroting van het Brussels Hoofdstedelijk Gewest, kent de Minister, in overeenstemming met de in dit besluit bepaalde voorwaarden, een premie ter verbetering van het woonmilieu en, desgevallend, een energiepremie toe.
HOOFDSTUK II. - Hoedanigheden van de aanvrager
```

### brussels-renovation-premiums-decree-2022 p-93687573c08f9517076718b1 (cited by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 3. In het Brussels Hoofdstedelijk Gewest, mogen een aanvraag indienen tot een premie voor renovatiewerken of voor gevelverfraaiingswerken betreffende een woning, een voor huisvesting bestemd gebouw of de gevel van een woning of van een voor huisvesting bestemd gebouw:
1� Voor werken aan de private delen:
a) de eigenaar bewoner of de erfpachter bewoner;
b) de toevallige of vrijwillige mede-eigenaars bewoners;
c) de eigenaar niet-bewoner of de beheerder niet-bewoner die een huurcontract of een beheermandaat heeft gesloten met een sociaal verhuurkantoor (SVK), voor een minimumtermijn van negen jaar na de werken;
d) het sociaal verhuurkantoor, dat ofwel eigenaar ofwel geregistreerd erfpachter is, of dat, overeenkomstig de reglementering, van toepassing in het Brussels Hoofdstedelijk Gewest, tot organisatie van de sociale verhuurkantoren, een geregistreerde huurovereenkomst of een mandaat van beheer heeft gesloten voor een minimumduur van negen jaar na het uitvoeren van werken.
2� Voor werken met betrekking tot gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, die, via hun vereniging van mede-eigenaars, desgevallend door de syndicus worden vertegenwoordigd.
```

### brussels-renovation-premiums-decree-2022 p-35ce44ffc205433413c358df (cited by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 4. Mogen geen aanvraag indienen tot een premie of geen premie genieten:
1� de huisvestingsmaatschappijen zoals bepaald in artikel 1, 17� ;
2� de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest;
3� de gemeentelijke en gewestelijke grondregie�n;
4� de gemeenten;
5� de openbare centra voor maatschappelijk welzijn;
6� de collectieve verblijven (zoals internaten en studentenkamers die eigendom zijn van een universiteit), behalve welke door een SVK voor studenten worden omkaderd, de bejaardentehuizen, rusthuizen, rust- en verzorgingstehuizen, evenals de homes en de gebouwen met een gelijkaardige functie;
7� de federale, gewestelijke, communautaire, Europese, internationale of supranationale overheidsdiensten.
HOOFDSTUK III. - Subsidieerbare werken
```

### brussels-renovation-premiums-decree-2022 p-aab62368f6258944dae64663 (context by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 5. Kunnen worden gesubsidieerd:
- de werken zoals bedoeld in artikel 1, 19� en 20�, uitgevoerd aan een woning, een voor huisvesting bestemd gebouw of een gevel van een woning of van een voor huisvesting bestemd gebouw dat werd gebouwd minstens 10 jaar voor het jaar van indiening van de premieaanvraag, en
- de werken waarvoor de noodzakelijke toelatingen, waaronder de stedenbouwkundige vergunningen, werden verkregen voorafgaand aan hun uitvoering en aan de indiening van de premieaanvraag.
```

### brussels-air-climate-energy-code-2013 p-aa20eea70a592a6059ac9fba (context by lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
3° op de administratieve boetes ;
4° op de verschuldigde taksen en de opcentiemen of opdeciemen.
Het eventuele saldo wordt terugbetaald aan de persoon aan wie het voertuig toebehoorde.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 9, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-ec80f3dd519626048657ef42 (cited by lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 3.2.23.[1 § 1. De persoon aan wie een administratieve boete opgelegd werd op basis van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan, of desgevallend de persoon die hoofdelijk gehouden is tot betaling, kan een schriftelijke bezwaar indienen tegen het bedrag van de boete bij de door de Regering aangestelde contractuele of statutaire ambtenaar.
De persoon wiens verzoek tot afwijking op basis van artikel 3.2.16, § 2 geweigerd werd, kan een schriftelijk bezwaar indienen tegen deze weigering bij de door de Regering aangestelde contractuele of statutaire ambtenaar. In het geval dat geen antwoord of beslissing verkregen werd binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar, wordt het ontbreken van enige reactie gelijkgesteld aan een stilzwijgende weigering van de afwijking.
§ 2. De bezwaren moeten gemotiveerd zijn en, op straffe van verval, ingediend worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op :
1° het versturen van het betalingsverzoek bedoeld in artikel 3.2.21 ;
2° de vaststelling van de overtreding in geval van een controle op de openbare weg ;
3° de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
Er kan met terugwerkende kracht een afwijking vastgesteld worden die werd aangevraagd vóór of tijdens een overgangsperiode, in het geval deze laattijdig aanvaard zou zijn, om de betaling van de boete te doen uitdoven.
§ 3. Aan de personen die de bezwaren ingediend hebben, wordt een ontvangstbewijs afgeleverd, dat de datum van ontvangst van het administratief beroep vermeldt.
§ 4. Indien de persoon die het bezwaar indient of zijn raadsman hierom heeft verzocht, wordt hij gehoord. Daartoe wordt hij uitgenodigd om zich te melden binnen de aangegeven termijn.
§ 5. Zolang er geen beslissing genomen is, kan de persoon die het bezwaar ingediend heeft zijn oorspronkelijke bezwaar aanvullen met nieuwe, schriftelijk opgemaakte grieven, zelfs indien voorgelegd buiten de in § 2 voorziene termijnen.
§ 6. De ambtenaar bedoeld in § 1 doet als administratieve overheid een uitspraak over de grieven geformuleerd door de bezwaarindiener. Als hij de middelen van de bezwaarindiener ongegrond acht, deelt hij hem dit in een gemotiveerde beslissing mee.
§ 7. Het indienen van een administratief bezwaarschrift schorst de betalingstermijn van de boete niet, doch er mag geen enkele maatregel voor gedwongen invordering ten uitvoer gebracht worden vooraleer er een onherroepelijke beslissing is genomen.
§ 8. De beslissing met betrekking tot een bezwaarschrift is onherroepelijk bij ontstentenis van het inleiden van een vordering bij de politierechtbank uiterlijk binnen een termijn van drie maanden vanaf de kennisgeving ervan.
De beslissing wordt definitief en uitvoerbaar na het verstrijken van de gerechtelijke beroepstermijnen en wordt betekend per aangetekende zending per post of elektronisch aangetekende zending.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 10, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-03-07/16, art. 74, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-3d29ee0bf7de0bbc1e997d09 (context by lk-6693ce8b-7e54-42a5-a7f9-6f165045c211, lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 3.2.24. [1 § 1. De in artikel 3.4.1/1 bedoelde invordering van de boete, de interesten en de vermeerderingen verjaart na vijf jaar, te rekenen vanaf de dag waarop deze vastgelegd werd.
De invordering van de in het kader van de boete te veel ontvangen bedragen, verjaart binnen de vijf jaar, te rekenen vanaf het moment van de betaling van het niet-verschuldigde bedrag.
Indien de gegevens kunnen bijdragen aan het bewijs van een overtreding, zijn de verjaringstermijnen voor de invordering van de administratieve boete, zoals bepaald in dit artikel, van toepassing.
§ 2. Elke rechtsvordering betreffende de vestiging of de invordering van de boete en de vermeerderingen, ingesteld door het Gewest, door de schuldenaar van de boete of door enige andere persoon, schorst de verjaring. De schorsing vangt aan op het ogenblik van de inleidende akte en wordt beëindigd als de gerechtelijke beslissing in kracht van gewijsde is getreden.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 11, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-renovation-premiums-decree-2022 p-dec270cc35d161f21cc24e1c (context by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### brussels-renovation-premiums-decree-2022 p-e7e05102350ef088b88c1ff9 (cited by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1� Bevoegd bestuur: hetzij het bestuur dat bevoegd is voor Stadsvernieuwing, hetzij het bestuur dat bevoegd is voor Energie, afhankelijk van het type aanvrager en van het type premie zoals bepaald door de bevoegde Minister(s);
2� Sociaal verhuurkantoor (SVK): vereniging zoals bedoeld in de artikelen 120 en volgende van de Brusselse Huisvestingscode. Onder deze definitie vallen ook de Sociale verhuurkantoren voor studenten (SVKS);
3� Vereniging van mede-eigenaars: vereniging, bedoeld in artikel 3.86 van boek 3 van het burgerlijk wetboek, dit wil zeggen de rechtspersoonlijkheid die een geheel van gedwongen mede-eigenaars kan aannemen voor het beheer van het gebouw;
4� Attest van de aannemer: het attest opgemaakt door de aannemer zoals bepaald in 7�, waarvan een model door het bevoegd bestuur ter beschikking wordt gesteld, dat strekt tot de vervollediging van de informatie in de factuur zoals gedefinieerd in 9� en dat volgende inlichtingen bevat: de beschrijving van de technieken, van de methodes en van de gebruikte producten, evenals hun hoeveelheid en - per vertrek of per m2 - de details over de verschillende uitgevoerde werken;
5� Gedwongen mede-eigenaars: mede-eigenaars, bedoeld in artikel 3.78 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen die een kavel van een gebouw bezitten bestaande uit een privaat deel en een aandeel in het gemeenschappelijke deel van dit gebouw, geregeld door een basisakte en een reglement van mede-eigendom;
6� Toevallige en vrijwillige mede-eigenaars: de mede-eigenaars bedoeld door de ondertitels 1 en 2 van Titel 4 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen een gebouw in onverdeelde eigendom bezitten;
7� Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;
8� Staat van de eigendom: de inlichtingen over de eigendomstitel van het goed bedoeld door de premieaanvraag, afgegeven conform artikel 144 van het wetboek der successierechten door de bevoegde bureaus van de Algemene Administratie van de Patrimoniumdocumentatie in wiens rechtsgebied het goed is gelegen of, indien de akte dateert van minder dan 6 maanden voor de indiening van de aanvraag, een attest van de notaris die deze akte heeft opgesteld;
9� Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7�, met vermelding van het adres van de werf en van:
- de datum van de factuur,
- het factuurnummer,
- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,
- zijn btw- en ondernemingsnummer,
- zijn rekeningnummer,
- zijn adres,
- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,
- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,
- het btw-tarief, toegepast op elke maatstaf van heffing,
- het verschuldigde btw-bedrag,
```

### brussels-renovation-premiums-decree-2022 p-7fdcfab887664b4c16f24c37 (context by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
- de totaalprijs,
- de datum van levering of prestatie;
10� Woning of voor huisvesting bestemd gebouw: het huis, het appartement het gebouw of het deel van een gebouw, gelegen in het Brussels Hoofdstedelijk Gewest, gebouwd minstens tien jaar voor het jaar van de indiening van de premieaanvraag, na werken en in hoofdorde bestemd als hoofdverblijfplaats van een of meerdere personen. In het kader van een goed dat gedwongen mede-eigenaars toebehoort, dient het gebouw voor 80 % als woning te zijn bestemd;
11� Gezin: het gezin zoals bepaald in artikel 2, � 1, 6�, van de Brusselse Huisvestingscode;
12� Minister: de minister die bevoegd is voor Stadsvernieuwing;
13� Personen ten laste: de personen ten laste in de zin van artikel 136 van het wetboek van inkomstenbelastingen 1992 gedurende het jaar bedoeld in 16�, derde lid, van dit artikel;
13� bis: Erkende gehandicapte persoon: de persoon erkend als gehandicapte overeenkomstig artikel 135, eerste lid, van het Wetboek van de Inkomstenbelastingen. Bovendien wordt de persoon die voor meer dan 66 % als gehandicapte door de Federale Overheidsdienst Sociale Zekerheid op basis van feiten opgetreden na de leeftijd van 65 jaar erkend is, als erkende gehandicapte persoon beschouwd;
14� Premie: het financi�le voordeel dat overeenkomt met een deel van de aankoopprijs van een voorziening of van een studie, of van de kostprijs van een investering of een prestatie van diensten, met als doel renovatie- of gevelverfraaiingswerken uit te voeren of werken ter bevordering van rationeel energieverbruik, van de energieprestatie en van de luchtkwaliteit van een of meerdere gebouwen, het gebruik van hernieuwbare energiebronnen, inclusief de bevordering van het respect voor het milieu bij de keuze van technieken en materialen;
15� Eigenaar: houder van een zakelijk eigendomsrecht op een woning;
16� Inkomen: de som van de globaal belastbare inkomens van het gezin.
Worden eveneens in aanmerking genomen: de inkomsten van de personen, bedoeld in artikel 4 van het wetboek van inkomstenbelastingen van 1992, die niet aan de personenbelasting zijn onderworpen.
De inkomsten die in aanmerking worden genomen, zijn die welke worden vermeld op het laatst beschikbare aanslagbiljet, per persoon die in het vorige lid wordt bedoeld, op het ogenblik van de indiening van de aanvraag, of, bij het ontbreken van een dergelijk aanslagbiljet of in geval van een aanslagbiljet waaruit de re�le inkomsten niet blijken, op een equivalent fiscaal attest;
17� Huisvestingsmaatschappij: hetzij de openbare vastgoedmaatschappij erkend door de Brusselse Gewestelijke Huisvestingsmaatschappij, hetzij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
18� Syndicus: verantwoordelijke voor het dagelijks beheer van de mede-eigendom, aangeduid conform artikel 3.89 van boek 3 van het burgerlijk wetboek;
19� Gevelverfraaiingswerken: de werken, opgenomen in de lijst die de Minister samenstelt op grond van artikel 6 van dit besluit, meer bepaald werken om het goed in zijn oorspronkelijke staat te herstellen, de renovatie of de opwaardering van het geheel van de gevels, met betrekking tot een woning of een gebouw dat voor huisvesting is bestemd, dat:
a) hetzij vanaf de openbare ruimte zichtbaar is;
b) hetzij maximum twaalf meter inspringt ten opzichte van de grens tussen het private terrein en de openbare weg;
c) en dat, in beide gevallen, mandelig is.
20� Renovatiewerken: de werken, opgenomen in de lijst die de minister samenstelt op grond van artikel 6 van dit besluit. Het betreft meer bepaald volgende werken:
- de werken betreffende de bouwfysische toestand van de woning of van het voor huisvesting bestemde gebouw en die bijdragen tot het voldoen aan de minimumvoorwaarden op het vlak van gezondheid en veiligheid, overeenkomstig het besluit van de Brusselse Hoofdstedelijke Regering van 4 september 2003 tot bepaling van de elementaire verplichtingen inzake veiligheid, gezondheid en uitrusting van de woningen;
```

### ghent-lez-price-regulation-2025-12-17 p-3336bf12d6708f70779b5713 (context by lk-71b9bfc5-791d-4171-8dd6-1290f4adb885)

```text
bepaald in het LEZ-reglement die behoren tot categorie M of N met een dieselmotor die
voldoet aan Euronorm 2 of II of zonder gekende Euronorm (0), of een benzinemotor die
voldoet aan Euronorm 1 of I of zonder gekende Euronorm (0).
VERHOOGD TARIEF II 1 week 1 maand 4 maand 1 jaar
(basistarief 2026 in euro)
Tariefklasse A 40 85 235 625
Tariefklasse B 55 145 515 1505
Tariefklasse C 75 200 710 2100
d. Tarief LEZ-dagpas
Het basistarief voor de LEZ-dagpas, zoals bedoeld in artikel 4 van het gemeentelijk reglement op de
lage-emissiezone, bedraagt voor alle motorvoertuigen 45 euro per afgeleverde toelating.
e. Tarief laattijdige registratie [gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
De retributie voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van het LEZ-reglement van
een voertuig dat na registratie niet onderworpen is aan het tarief voorzien in punt a, b of c van dit
artikel bedraagt 75 euro per registratie.
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 3/4
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2870a172cbab2cf97a27f60d (cited by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
L3, L4, L5, L6, L7 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3** Minimum Euro 4 Minimum Euro 5 Verbod Interdiction Verbod Interdiction
*alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/
uniquement pour N2 dont la masse réf. > 2 610 kg et les N3
** alleen voor L3, L4, L5/
uniquement pour L3, L4, L5
(1)<BESL 2024-03-14/05, art. 2, 009; Inwerkingtreding : 05-04-2024>
§ 2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:
1° de voertuigen voor speciale doeleinden in de betekenis van het koninklijk besluit van 15 maart 1968 die voldoen aan de definitie van kampeerwagen;
2° [3 de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor één enkel voertuig worden gevraagd;]3
[3 2/1° de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor één enkel voertuig worden gevraagd;]3
3° de voertuigen waarvan de titularis van de nummerplaat of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, [3 ...]3 houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De afwijking kan per speciale kaart slechts voor één enkel voertuig worden gevraagd;
4° de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen en die niet zijn vermeld in punt 2°. Deze afwijking wordt niet toegekend aan de voertuigen van categorie M2 en M3, klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP, zoals bedoeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968 ;
5° de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen;
6° de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld [2 artikel 4, § 2]2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze meer dan dertig jaar in gebruik zijn genomen;
7° de voertuigen die sedert meer dan dertig jaar in gebruik zijn genomen en die gebruikt worden voor toeristische vrijetijdsdoeleinden of andere commerciële doeleinden waarvoor het "oldtimer voertuig" deel uitmaakt van het "businessconcept";
8° de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;
9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;
10° de voertuigen die speciaal aangepast zijn voor markten, kermissen, optochten en ambulante handel, evenals voor de productie van audiovisuele films;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-99d42a57000233a4893b95ad (cited by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
11° uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;
12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968;
13° de voertuigen van klasse M2 en M3 van klasse I, II en A met een plug-in hybride motorisatie die uitgerust zijn met geofencingtechnologie.
14° de voertuigen van categorie M1 met 8 zitplaatsen, die van de bestuurder niet meegerekend, van categorie M2, van categorie M3 en van categorie N1-I, N1-II en N1-III die exclusief worden ingezet voor het schoolvervoer en voor het collectief vervoer van personen met een handicap, in voorvallend geval, samen met hun materiaal of goederen,en die voor het eerst ingeschreven zijn voor 31 december 2025, en dit tot het voertuig in kwestie de levensduur van 11 jaar bereikt vanaf de eerste inschrijving;
15° de prioritaire voertuigen, bedoeld in artikel 37 van de Wegcode;
16° de voertuigen van de krijgsmacht;
17° de landbouwvoertuigen;
18° tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968.
§ 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8.
§ 4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.
De emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat.
§ 5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9.
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van buiten de lage-emissiezone verplicht wordt omgeleid via de lage-emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, zal er voor dit voertuig geen administratieve boete worden opgelegd ]1.
----------
(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 3, 009; Inwerkingtreding : 05-04-2024>
(3)<BESL 2024-03-14/05, art. 3,a,b,c, 009; Inwerkingtreding : 01-01-2025>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8aa4990fe358c97d792fb51a (context by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 6.§ 1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas.
§ 2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december.
Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:
1° de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
2° het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
3° de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
4° het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
5° land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
6° datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
7° de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
8° identiteit van de aanvrager.
§ 3 De LEZ-dagpas is geldig na betaling van het retributietarief bedoeld in § 4 van dit artikel en geeft aan het motorvoertuig waarvoor de LEZ-dagpas werd aangeschaft het recht op toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
[3 Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse]3.
De LEZ-dagpas wordt geacht betaald te zijn nadat de gebruikte betalingsinstantie bevestigt dat het retributietarief zoals bepaald in § 4 van dit artikel zal uitgevoerd worden.
§ 4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze.
§ 5 De aankoop van een LEZ-dagpas is onvoorwaardelijk en niet-restitueerbaar. In geen enkel geval kan er na de aankoop van een LEZ-dagpas terugbetaling worden gevraagd. De datum van de geldigheid van de LEZ-dagpas kan niet meer worden gewijzigd.
(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018 door MB 2018-09-13/06, art. 1)
----------
(1)<BESL 2019-12-12/22, art. 2, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2022-06-30/02, art. 4, 008; Inwerkingtreding : 11-07-2022>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2990ba9189feb9dae10cdd1e (context by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6)

```text
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
M3 van klasse I, II en A /
M3 de classe I, II, et A Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Verbod Interdiction
M3 van klasse III en B / M3 de classe III et B Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe
Benzine, LPG, CNG
Essence LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Minimum Euro VIe
N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
L1, L2 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG [1 Autorisé/Toegelaten]1 [1 Minimum Euro 5 ]1 Verbod Interdiction Verbod Interdiction Verbod Interdiction
```

### brussels-lez-gazette-2022-07-11 p-fda4b72ebe0f8709da855131 (context by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6)

```text
of andere commerciële doeleinden waarvoor het ″oldtimer voertuig″ les pour lesquels le véhicule « oldtimer » fait partie du « business
deel uitmaakt van het ″businessconcept″; concept » ;
8° de voertuigen die in noodsituaties of bij reddingswerken worden 8° les véhicules utilisés en situation d’urgence ou opération de
gebruikt op verzoek van de brandweer, de politie, het leger, de civiele sauvetage à la demande des pompiers, de la police, de l’armée, de la
bescherming of de wegenautoriteiten; protection civile ou des autorités routières ;
9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de 9° les véhicules spécialement équipés pour l’entretien et le contrôle
controle van infrastructuren en installaties van algemeen nut; d’infrastructures et d’installations d’intérêt général ;
10° de voertuigen die speciaal aangepast zijn voor markten, kermis- 10° les véhicules adaptés spécialement pour les marchés, les foires,
sen, optochten en ambulante handel, evenals voor de productie van les parades et les commerces ambulants ainsi que pour la production
audiovisuele films; des films ;
11° uitzonderlijk vervoer met een geldige vergunning voor uitzon- 11° les transports exceptionnels disposant d’une autorisation valide
derlijk vervoer afgeleverd door de bevoegde autoriteit; de transport exceptionnel délivrée par l’autorité compétente ;
12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het 12° les grues mobiles telles que visées à l’article 1er, § 1er, 9, de l’arrêté
koninklijk besluit van 15 maart 1968; royal du 15 mars 1968 ;
13° de voertuigen van klasse M2 en M3 van klasse I, II en A met een 13° les véhicules à motorisation plug-in hybride de la catégorie M2 et
plug-in hybride motorisatie die uitgerust zijn met geofencingtechnolo- M3 de Classe I, II et A équipés avec la technologie de geo-fencing ;
gie.
14° de voertuigen van categorie M1 met 8 zitplaatsen, die van de 14° les véhicules à moteur de la catégorie M1 comprenant, outre le
bestuurder niet meegerekend, van categorie M2, van categorie M3 en siège du conducteur, 8 places assises, ainsi que les véhicules à moteur
van categorie N1-I, N1-II en N1-III die exclusief worden ingezet voor de la catégorie M2, de la catégorie M3 et de la catégorie N1-I, N1-II et
```

### brussels-lez-gazette-2022-07-11 p-57b2efd56d9d5898a3a8d4d8 (cited by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6)

```text
het schoolvervoer en voor het collectief vervoer van personen met een N1-III qui sont exclusivement utilisés pour le transport scolaire ou pour
handicap, in voorvallend geval, samen met hun materiaal of goeder- le transport collectif de personnes avec un handicap, avec leur matériel
en,en die voor het eerst ingeschreven zijn voor 31 december 2025, en dit ou marchandises le cas échéant, et qui sont immatriculés pour la
tot het voertuig in kwestie de levensduur van 11 jaar bereikt vanaf de première fois avant le 31 décembre 2025, et ce jusqu’à ce que le véhicule
eerste inschrijving; en question atteigne l’âge de 11 ans à compter de la date de première
immatriculation ;
15° de prioritaire voertuigen, bedoeld in artikel 37 van de Wegcode; 15° les véhicules prioritaires visés à l’article 37 du Code de la route ;
16° de voertuigen van de krijgsmacht; 16° les véhicules des forces armées ;
17° de landbouwvoertuigen; 17° les véhicules agricoles ;
18° tot en met 31 december 2024, de motorvoertuigen die niet 18° jusqu’au 31 décembre 2024, les véhicules à moteur autres que
beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse ceux répondant des catégories M1, M2 et M3 de Classe I, Classe II,
III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen Classe III, Classe A, Classe B, N1-I, N1-II et N1-III, ainsi que les
van categorie N1 met carrosseriecode BC zoals opgenomen in arti- véhicules à moteur de la catégorie N1 avec le code carrosserie BC visé
kel 1.2. van het Koninklijk Besluit van 15 maart 1968. à l’article 1er, 2. de l’arrêté royal du 15 mars 1968.
```

### brussels-lez-gazette-2022-07-11 p-ecc5b8da5380941236150bec (context by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6)

```text
§ 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door § 3. Les dérogations visées au paragraphe 2 sont accordées par
Brussel Fiscaliteit volgens de procedure voorzien in artikel 8. Bruxelles-Fiscalité selon la procédure définie à l’article 8.
```

### brussels-lez-decree-2018-consolidated-2026-11 p-c92ddc9bf5e3fe842256af00 (cited by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf)

```text
Art. 4.§ 1 In uitvoering van artikel 3.2.16 van het Wetboek wordt op het grondgebied van het Brussels Hoofdstedelijk Gewest een lage-emissiezone in de zin van onderhavig besluit gecreëerd die het grondgebied van het administratief arrondissement "Brussel-Hoofdstad" omvat,[1 ...]1 afgezien van de weggedeelten die aangeduid zijn als "de Ring" in het Brussels Hoofdstedelijk Gewest.
§ 2 De toegangswegen tot bepaalde overstapparkings, alsook deze die de bereikbaarheid verzekeren tot de Ring voor het vekeer dat van buiten de zone komt, zoals opgenomen in bijlage 2, zijn uitgesloten van de lage-emissiezone.
§ 3 Zonder afbreuk te doen aan artikel 5, is deze lage-emissiezone overeenkomstig artikel 3.2.16, § 1 van het Wetboek, permanent en van toepassing op elk voertuig, ingeschreven in België of in het buitenland, dat de openbare weg in de voornoemde zone gebruikt.
----------
(1)<BESL 2018-09-27/04, art. 2, 002; Inwerkingtreding : 20-10-2018>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-3929148ea663350266c4f04d (cited by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf)

```text
Art. 5.[1 § 1. Zonder afbreuk te doen aan paragraaf 2, gezien de emissies van luchtverontreinigende stoffen van de gemotoriseerde voertuigen, is de toegang tot de lage-emissiezone enkel toegelaten voor:
1° de gemotoriseerde voertuigen waarvan de motor geen luchtverontreinigende stoffen uitstoot, zoals elektrische voertuigen en de voertuigen die werken op waterstof;
2° de motorvoertuigen van categorie M1, M2 en M3 van klasse I, klasse II, klasse III, klasse A, klasse B en N1-1, N1-II, en N1-III die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2018 tot en met 31 december 2018,:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm II of 2;
2) de voertuigen met een benzine- of aardgasmotor;
b) vanaf 1 januari 2019 tot en met 31 december 2019:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm III of 3;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
c) vanaf 1 januari 2020 tot en met 31 december 2021:
1) de voertuigen waarvan de dieselmotor ten minste voldoet aan de euronorm IV of 4;
2) de voertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
d) vanaf 1 januari 2022 tot en met 31 december 2024:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm V of 5, 5a of 5b;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:
Categorieën van voertuigen/
Catégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036
M1 Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
```

### brussels-lez-decree-2018-consolidated-2026-11 p-9e929dac6f720da49792c7e7 (context by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6)

```text
Art. 16. Het CIBG is aangesteld als gewestelijke dienstenintegrator voor de tenuitvoerlegging van de LEZ.
De databank waarin de persoonsgegevens worden verzameld is gehost op de servers van het CIBG.
Afdeling 2. - Gebruikte gegevens
```

### brussels-lez-decree-2018-consolidated-2026-11 p-94baebafd2c2700b70257f14 (cited by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6)

```text
Art. 17. Onderstaande databanken en gegevens zullen worden gebruikt in het kader van de tenuitvoerlegging van de LEZ :
1° het repertorium van de voertuigen zoals vermeld in artikel 6 t.e.m. 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen; of een vergelijkbare databank in het buitenland;
2° het rijksregister zoals ingesteld door de wet van 8 augustus 1983 tot regeling van een rijksregister van de natuurlijke personen; of een vergelijkbare databank in het buitenland;
3° kruispuntbank van de sociale zekerheid zoals opgericht door de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid; of een vergelijkbare databank in het buitenland;
4° de kruispuntbank van ondernemingen zoals opgericht door de bepalingen in boek III, titel 2 van het Wetboek van Economisch Recht van 28 februari 2013; of een vergelijkbare databank in het buitenland;
5° de gegevens die worden bekomen ten gevolge van de registratie zoals bedoeld in artikel 3.2.16 § 2 en § 3 van het Wetboek;
6° de gegevens die worden bekomen ten gevolge van de behandeling van het verzoek tot afwijking zoals bedoeld in artikel 3.2.16 van het Wetboek;
7° de gegevens die worden bekomen door het gebruik van de ANPR camera's of door andere controletechnieken;
8° de gegevens die worden bekomen door het aanvragen van een dagpass zoals bepaald in artikel 6.
Afdeling 3. - Gebruik van de gegevens
```

### brussels-lez-decree-2018-consolidated-2026-11 p-0201175b6ba69f80658a85c4 (context by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6)

```text
Art. 18.De gegevens zoals bedoeld in de nummers 1°, 2°, 4°, 5°, 7° en 8° van artikel 17 van dit besluit worden gedurende het gehele proces van de controle van de LEZ gebruikt ter identificatie van de voertuigen die zich in deze zone bevinden en hun bestuurders en/of eigenaars.
De gegevens worden gebruikt in het kader van de invordering van eventueel verschuldigde boetes ten gevolge van de overtreding van de LEZ-reglementering [2 , evenals voor het versturen van de waarschuwingen tijdens de overgangsperiode zoals voorzien in artikel 20]2.
De gegevens worden gebruikt om te beoordelen of een voertuig toegang heeft tot de LEZ;
De gegevens zoals bedoeld in de nummers 3° en 6° worden gebruikt in het kader van de toepassing van artikel 3.2.16 en 3.2.23 van het Wetboek om:
Een verzoek tot afwijking te beoordelen en te motiveren;
Controle uit te oefenen over een toegekende afwijking.
[1 De andere instellingen die deze gegevens kunnen ontvangen met oog op de latere verwerking voor historische, statistische enwetenschappelijke doeleinden zijn Brussel Mobiliteit, het CIBG en Brussel Preventie en Veiligheid]1.
In het kader van het latere gebruik van de gegevens zoals beschreven in artikel 3.2.17, § 2 van het Wetboek, doet Leefmilieu Brussel een analyse van de cijfergegevens die door Brussel Fiscaliteit worden aangeleverd, onder meer om de naleving, de impact en de pertinentie van de modaliteiten van de lage-emissiezones te evalueren. Een samenvattend rapport wordt éénmaal per jaar gecommuniceerd aan de bevolking via de website die gewijd is aan de lage-emissiezone.
Het hierboven omschreven gebruik van de gegevens wordt geïllustreerd in het schema in bijlage 3 bij dit besluit. Het in deze bijlage vervatte schema is niet exhaustief en moet derhalve dus beschouwd worden als loutere illustratie van de reële werking van de controlesystemen.
[2 Het jaarlijkse evaluatierapport van de LEZ wordt toegezonden aan het Comité van klimaatexperts dat is opgericht bij artikel 1.5.1, § 2 van het Wetboek. Op verzoek van de Brusselse Hoofdstedelijke Regering doet het Comité van klimaatexperts op deze basis aanbevelingen over de ontwikkeling en de geschiktheid van de toegangsbeperking tot de LEZ]2.
----------
(1)<BESL 2018-09-27/04, art. 4, 002; Inwerkingtreding : 20-10-2018>
(2)<BESL 2022-06-30/02, art. 9, 008; Inwerkingtreding : 11-07-2022>
HOOFDSTUK 6. - Inwerkingtreding
Afdeling 1. - Gedoogperiode
```

### brussels-lez-gazette-2022-07-11 p-552ef62876efbe071fb10edc (cited by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 13. Bijlage 2 van hetzelfde besluit wordt vervangen door de Art. 13. L’annexe 2 du même arrêté est remplacée par l’annexe 2 du
bijlage 2 van dit besluit. présent arrêté.
```

### brussels-lez-gazette-2022-07-11 p-8f02280cdf7a8401bdcf1840 (cited by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 14. Het besluit treedt in werking op de dag van publicatie in het Art. 14. Le présent arrêté entre en vigueur le jour de sa publication
Belgisch Staatsblad, behalve wat betreft artikel 13, dat uitwerking heeft au Moniteur belge, à l’exception de l’article 13 qui produit ses effets à
met ingang vanaf 1 april 2021. compter du 1er avril 2021.
```

### brussels-lez-gazette-2022-07-11 p-b1c9bfa02d1c00679ef716f3 (context by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 15. De minister bevoegd voor Leefmilieu, de minister bevoegd Art. 15. Le Ministre qui a l’Environnement dans ses attributions, le
voor Financiën en de minister bevoegd voor Mobiliteit worden, elk ministre qui a les Finances dans ses attributions et le ministre qui a la
voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering Mobilité dans ses attributions sont chargés, chacun en ce qui le
van dit besluit. concerne, de l’exécution du présent arrêté.
Brussel, 30 juni 2022. Bruxelles, le 30 juin 2022.
De Minister-President van de Le Ministre-Président du
Brusselse Hoofdstedelijke Regering, Gouvernement de la Région de Bruxelles-Capitale,
R. VERVOORT R. VERVOORT
De Minister van Mobiliteit, La Ministre de la Mobilité,
Openbare Werken en verkeersveiligheid, des Travaux publics et de la sécurité routière,
E. VAN DEN BRANDT E. VAN DEN BRANDT
De Minister van Klimaattransitie, Le Ministre de la Transition climatique,
Leefmilieu, Energie en Participatieve Democratie, de l’Environnement, de l’Énergie et de la Démocratie participative,
A. MARON A. MARON
De Minister van Financiën, Begroting, Openbaar Ambt, Le Ministre des Finances, du Budget, de la Fonction publique,
de Promotie van Meertaligheid en van het Imago van Brussel, de la Promotion du Multilinguisme et de l’Image de Bruxelles,
S. GATZ S. GATZ
De Minister belast met Werk en Beroepsopleiding, Le Ministre de l’Emploi et de la Formation professionnelle, de la
Digitalisering, de Plaatselijke Besturen en Dierenwelzijn, Transition numérique, des Pouvoirs locaux et du Bien-être animal,
B. CLERFAYT B. CLERFAYT
```

### brussels-lez-gazette-2022-07-11 p-bcf31ec2d216e141ec7ea368 (context by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 2. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad bekendgemaakt wordt.
Namen, 9 juni 2022.
Voor de Regering:
De Minister-President,
E. DI RUPO
De Minister van Economie, Buitenlandse Handel, Onderzoek, Innovatie, Digitale Technologieën,
Ruimtelijke Ordening, Landbouw, het ″IFAPME″, en de Vaardigheidscentra,
W. BORSUS
De Vice-Minister-President en Minister van Klimaat, Energie, Infrastructuren en Mobiliteit,
Ph. HENRY
De Minister van Werk, Vorming, Gezondheid, Sociale Actie en Sociale Economie,
Gelijke Kansen en Vrouwenrechten,
Ch. MORREALE
De Minister van Ambtenarenzaken, Informatica, Administratieve Vereenvoudiging, belast met Kinderbijslag,
Toerisme, Erfgoed en Verkeersveiligheid,
V. DE BUE
De Minister van Huisvesting, Plaatselijke Besturen, en Stedenbeleid,
Ch. COLLIGNON
De Minister van Begroting en Financiën, Luchthavens en Sportinfrastructuren,
A. DOLIMONT
```

### brussels-lez-gazette-2022-07-11 p-2e5ec32683a601d3cbef204f (cited by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
De Minister van Leefmilieu, Natuur, Bossen, Landelijke Aangelegenheden en Dierenwelzijn,
C. TELLIER
BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55403
BRUSSELS HOOFDSTEDELIJK GEWEST — REGION DE BRUXELLES-CAPITALE
BRUSSELS HOOFDSTEDELIJK GEWEST REGION DE BRUXELLES-CAPITALE
[C − 2022/15259] [C − 2022/15259]
30 JUNI 2022. — Besluit van de Brusselse Hoofdstedelijke Regering 30 JUIN 2022. — Arrêté du Gouvernement de la Région de Bruxelles-
tot wijziging van het besluit van de Brusselse Hoofdstedelijke Capitale modifiant l’arrêté du Gouvernement de la Région de
Regering van 25 januari 2018 betreffende het instellen van een lage- Bruxelles-Capitale du 25 janvier 2018 relatif à la création d’une
emissiezone gericht op de invoering van de criteria voor 2025 - 2036 zone de basses émissions visant à introduire les critères pour la
période 2025-2036
De Brusselse Hoofdstedelijke Regering, Le Gouvernement de la Région de Bruxelles-Capitale,
Gelet op de bijzondere wet van 8 augustus 1980 tot hervorming der Vu la loi spéciale du 8 août 1980 de réformes institutionnelles,
instellingen, artikel 87, het laatst gewijzigd bij de bijzondere wet l’article 87, modifié en dernier lieu par la loi spéciale du 6 janvier 2014;
van 6 januari 2014;
Gelet op de bijzondere wet van 12 januari 1989 met betrekking tot de Vu la loi spéciale du 12 janvier 1989 relative aux Institutions
Brusselse Instellingen, artikel 40, § 1; bruxelloises, l’article 40, § 1er
Gelet op het Brussels Wetboek van Lucht, Klimaat en Energiebeheer- Vu le Code bruxellois de l’Air, du Climat et de la Maîtrise de
sing, artikel 1.5.1, vervangen bij de ordonnantie van 17 juni 2021, l’Énergie, l’article 1.5.1, remplacé par l’ordonnance du 17 juin 2021,
```

### brussels-lez-gazette-2022-07-11 p-d5d30d1a60d7e0c17e3f9be1 (context by lk-86e2b09d-4c58-46c5-808c-d1cd8463d3b6, lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
artikel 3.2.16, vervangen bij de ordonnantie van 7 december 2017, en de l’article 3.2.16, remplacé par l’ordonnance du 7 décembre 2017, et les
artikelen 3.2.17, 3.2.19, en 3.4.1/1, ingevoegd bij de ordonnantie articles 3.2.17, 3.2.19, et 3.4.1/1, insérés par l’ordonnance du 7 décem-
van 7 december 2017; bre 2017 ;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering Vu l’arrêté du Gouvernement de la Région de Bruxelles-Capitale
van 25 januari 2018 betreffene het instellen van een lage-emissiezone; du 25 janvier 2018 relatif à la création d’une zone de basses émissions ;
Gelet op het advies van de Inspectie van Financiën van 27 mei 2021; Vu l’avis de l’Inspection des Finances donné le 27 mai 2021 ;
Gelet op de toestemming van de minister van Begroting, gegeven Vu l’accord du Ministre du Budget donné le 25 mai 2021 ;
op 25 mei 2021;
Gelet op de Gelijke kansentest zoals beoogd in artikel 2, § 1 van de Vu le test d’égalité des chances visé à l’article 2, § 1er de l’ordonnance
ordonnantie van 4 oktober 2018 tot invoering van de gelijke kansentest, du 4 octobre 2018 tendant à l’introduction du test d’égalité des chances,
uitgevoerd op 25/05/2021; réalisé le 25/05/2021 ;
Gelet op het advies van de Gewestelijke Mobiliteitscommissie van Vu l’avis de la Commission régionale de la Mobilité de la Région de
het Brussels Hoofdstedelijk Gewest gegeven op 06/09/2021; Bruxelles-Capitale donné le 06/09/2021 ;
Gelet op het advies van de Raad voor het Leefmilieu van het Brussels Vu l’avis du Conseil de l’environnement de la Région de Bruxelles-
Hoofdstedelijk Gewest, gegeven op 15/09/2021; Capitale donné le 15/09/2021 ;
Gelet op het advies van de Economische en Sociale Raad van het Vu l’avis du Conseil économique et social de la Région de Bruxelles-
Brussels Hoofdstedelijk Gewest, gegeven op 16/09/2021; Capitale, rendu le 16/09/2021
Gelet op het advies van de Gegevensbeschermingsautoriteit, gegeven Vu l’avis de l’Autorité de protection des données, donné
op 22/04/2022; le 22/04/ 2022 ;
Gelet op de mededeling aan de Europese Commissie, op 17 augus- Vu la notification auprès de la Commisison européenne du 17 août 2021
```

### brussels-renovation-premiums-decree-2022 p-d513a628d35a72b06873c154 (context by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
Art. 11. De bedragen van het inkomstenplafond vermeld in artikel 10, � 1, die voor de berekening van de premie in aanmerking worden genomen, worden vermeerderd:
1� met 15.000 EUR, hetzij indien de aanvrager deel uitmaakt van een gezin dat meerdere meerderjarigen telt, hetzij indien het gezin bestaat uit een alleenstaande persoon met personen ten laste;
2� met 5.000 EUR indien de aanvrager en zijn/haar echtgenoot/ote of de persoon met wie hij/zij doorgaans samenwoont en gewoonlijk samen zijn/haar huishoudelijke kwesties regelt, beiden jonger zijn dan vijfendertig op de datum van de indiening van de aanvraag;
3� € 5 000 voor elke persoon ten laste.
De verhoging van de plafonds van de inkomenscategorie�n die in artikel 10, � 1, worden bedoeld, wordt beperkt tot 15.000 EUR.
HOOFDSTUK V. - Indiening van de aanvraag, samenstelling van het aanvraagdossier en behandeling van de aanvraag
Afdeling 1. - Indiening van de aanvraag
```

### brussels-renovation-premiums-decree-2022 p-b199b9e9b730f60da1ad9d9d (cited by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
Art. 12. � 1. Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:
- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;
- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;
- bij het bevoegde bestuur;
- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd.
� 2. Het formulier dat op het gewestelijke onlineportaal beschikbaar is, vraagt de gegevens die noodzakelijk zijn voor de behandeling van de aanvragen die op grond van dit besluit worden ingediend, met name:
- De gegevens over de aanvrager, de samenstelling van zijn gezin en zijn inkomen;
- Het adres van het betreffende goed;
- Gegevens met betrekking tot de woning of het voor huisvesting bestemde gebouw;
- De bewoning van het goed;
- Het bestaan van een lening bij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
- De beschrijving van de uitgevoerde werken;
- De toelatingen van de (mede-)eigenaars zoals deze in het kader van artikel 13 worden gevraagd.
� 3. Het formulier stelt bovendien dat de aanvrager er door de indiening van zijn aanvraag mee instemt om in het kader van deze aanvraag op digitale wijze met het bevoegde bestuur te communiceren en dat deze uitwisselingen rechtsgevolgen hebben voor hem.
� 4. De persoonsgegevens die in dit kader worden verzameld, worden door het bestuur behandeld conform de Verordening (EU) 2016/679 van het Europees parlement en de Raad van 27 april 2016 betreffende de bescherming van de natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, en conform de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens.
� 5. Het bevoegde bestuur is verantwoordelijk voor de behandeling van de persoonsgegevens die noodzakelijk zijn voor de uitvoering van de opdrachten waartoe het krachtens dit besluit is gehouden.
� 6. De persoonsgegevens worden door het bevoegde bestuur tien jaar bewaard.
Afdeling 2. - Samenstelling van het aanvraagdossier
```

### brussels-renovation-premiums-decree-2022 p-b615a1f53346bd45a10ce8a5 (context by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
Art. 13.De aanvraag is volledig, als bij het aanvraagformulier volgende documenten werden gevoegd:
1� in ieder geval:
a) wanneer de handelingen en werken waarop de premieaanvraag betrekking heeft, een voorafgaande stedenbouwkundige vergunning vereisen, de aanwijzing dat de werken vereisen dat vooraf een stedenbouwkundige wordt verkregen en het nummer van de verkregen stedenbouwkundige vergunning. Indien de plannen aangehecht aan de stedenbouwkundige vergunning niet in het bezit zijn van de uitreikende overheid dient de aanvrager deze te verstrekken.;
b) een toestemming voor het bestuur om de kadastrale gegevens te gebruiken, met naleving van de wet van 30 juli 2018 tot bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een uittreksel van de kadastrale legger dat niet ouder is dan ��n jaar en waarin de einddatum van de bouwwerken aan de woning of aan het voor huisvesting bestemde gebouw vermeldt wordt;
c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend.
d) het bewijs van betaling van deze factuur/uren;
e) het attest van de aannemer;
f) met betrekking tot de gevelverfraaiingswerken, relevante foto's die de uitgevoerde werken aan de straatgevel illustreren;
g) wanneer de aanvraag wordt ingediend door een persoon met een erkende handicap, een toestemming voor het bestuur om de gegevens te gebruiken van de Federale Overheidsdienst Sociale Zekerheid, de directie-generaal Personen met een handicap met betrekking tot het statuut van de handicap van de aanvrager, of, bij gebrek hieraan, een attest van erkenning of een attest dat recht biedt op een uitkering voor personen met een erkende handicap;
2� wanneer de aanvraag wordt ingediend door een eigenaar, een erfpachter of toevallige of vrijwillige mede-eigenaars:
a) een staat van eigendom zoals bepaald in artikel 1, 8�, of de erfpachtovereenkomst;
b) een toestemming voor het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
c) een toestemming voor het bestuur om de gegevens van het ministerie van Financi�n met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegeven of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16� ;
d) indien de aanvraag door toevallige of vrijwillige mede-eigenaars wordt ingediend, een document dat de goedkeuring van alle mede-eigenaars garandeert met betrekking tot de uitvoering van de werken waarop de premieaanvraag betrekking heeft, tot de aanvraag van premies en tot het bankrekeningnummer waarop de premie dient te worden betaald;
3� Wanneer de aanvraag wordt ingediend voor gedwongen mede-eigenaars, via hun syndicus of hun vereniging van mede-eigenaars:
a) een kopie van de notulen van de algemene vergadering, of, bij gebrek hieraan, een kopie van het akkoord van alle mede-eigenaars waaruit de instemming van de mede-eigendom blijkt over:
- de uitvoering van de werken die het voorwerp van de premieaanvraag uitmaken,
- de premieaanvraag,
- de verplichtingen die eruit voortvloeien,
- het bankrekeningnummer waarop de premie dient te worden betaald;
```

### brussels-renovation-premiums-decree-2022 p-38995dfabb56c1b9aa0070b3 (cited by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
b) een afschrift van de basisakte;
c) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, � 3, vijfde lid, de staat van eigendom van de mede-eigenaar die de bijkomende premie aanvraagt;
d) Indien een van de mede-eigenaars een bijkomende premie aanvraagt, conform artikel 10, � 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het ministerie van Financi�n met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16� ;
e) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, � 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
4� Wanneer de aanvraag wordt ingediend door de aanvragers, bedoeld in artikel 3, 1� :
a) de staat van eigendom zoals bepaald in artikel 1, 8� ;
b) het afschrift van het eventuele beheermandaat, bedoeld in artikel 3 , 1� ;
c) het afschrift van eventuele huurcontracten, bedoeld in artikel 3, 1�, met de verbintenis tot registratie van de eventuele huurcontracten.
Wanneer enkel de elementen, bedoeld in artikel 13, 2�, c), en 3�, d), ontbreken, wordt de aanvraag geacht volledig te zijn en wordt de aanvrager beschouwd als behorend tot de inkomenscategorie I, conform artikel 10, � 3, vierde lid, van dit besluit.
```

### brussels-renovation-premiums-decree-2022 p-d7e8b69c236978988e8886e9 (context by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
Art. 14. In ieder geval kan het bestuur in de loop van de procedure bijkomende elementen vragen, zoals een aanvullend fotoverslag, zodat het met volledige kennis van zaken een uitspraak kan doen.
```

### brussels-renovation-premiums-annex-1-2023 p-a5ff236877c8af4ef25ac4e4 (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Art. 26. Le Ministre de l’Environnement est chargé de l’exécution du Art. 26. De minister van Leefmilieu is belast met de uitvoering van
présent arrêté. dit besluit.
Bruxelles, le 1er décembre 2022. Brussel, 1 december 2022.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président De Minister-President
du Gouvernement de la Région de Bruxelles-Capitale, van de Brusselse Hoofdstedelijke Regering,
R. VERVOORT R. VERVOORT
Le Ministre de la Transition climatique, de l’Environnement, de De Minister bevoegd voor Klimaattransitie, Leefmilieu, Energie en
l’Energie et de la Démocratie participative, Participatieve Democratie,
A. MARON A. MARON
*
REGION DE BRUXELLES-CAPITALE BRUSSELS HOOFDSTEDELIJK GEWEST
[C − 2023/30167] [C − 2023/30167]
19 DECEMBRE 2022. — Arrêté ministériel modifiant l’arrêté minis- 19 DECEMBER 2022. — Ministerieel besluit tot wijziging van het
tériel portant exécution de l’arrêté du Gouvernement de la Région ministerieel besluit houdende de uitvoering van het besluit van de
de Bruxelles-Capitale du 31 mars 2022 relatif à l’octroi de primes à Brusselse Hoofdstedelijke Regering van 31 maart 2022 betreffende
l’amélioration de l’habitat de toekenning van premies voor de verbetering van het woonmi-
lieu
Le Ministre-Président du Gouvernement de la Région de De Minister-President van de Brusselse Hoofdstedelijke Rege-
Bruxelles-Capitale chargé de la Rénovation urbaine, ring, bevoegd voor Stadsvernieuwing,
```

### brussels-renovation-premiums-annex-1-2023 p-631839d06efe212727cee28f (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Considérant qu’il y a lieu de réactualiser l’annexe I au regard de la Overwegende dat bijlage I aan een update moet worden onderwor-
crise énergétique actuelle et à partir du 1er janvier 2023, de soutenir pen in het licht van de heersende energiecrisis om vanaf
davantage les travaux tendant à isoler les logements ou à l’installation 1 januari 2023 meer steun te verlenen aan werken voor woningisolatie
de pompes à chaleur en lieu et place des interventions liées aux en voor de installatie van warmtepompen ter vervanging van tegemoet-
installations fonctionnant aux énergies fossiles ; komingen voor installaties die werken op fossiele energie;
Vu les articles 162, § 1er, 163, 169, 184, et 186 de l’ordonnance du Gelet op de artikelen 162, § 1, 163, 169, 184 en 186 van de ordonnantie
17 juillet 2003 portant le Code bruxellois du logement ; van 17 juli 2003 houdende de Brusselse Huisvestingscode;
Vu l’arrêté du Gouvernement de la Région de Bruxelles-Capitale du Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van
31 mars 2022 relatif à l’octroi de primes à l’amélioration de l’habitat, 31 maart 2022 betreffende de toekenning van premies voor de
notamment son article 6 ; verbetering van het woonmilieu, inzonderheid op artikel 6;
Vu l’arrêté ministériel portant exécution de l’arrêté du Gouverne- Gelet op het ministerieel besluit houdende uitvoering van het besluit
ment de la Région de Bruxelles-Capitale du 31 mars 2022 relatif à van de Brusselse Hoofdstedelijke Regering van 31 maart 2022 betref-
l’octroi de primes à l’amélioration de l’habitat ; fende de toekenning van premies voor de verbetering van het
woonmilieu;
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8557
Vu l’avis de l’Inspecteur des Finances du 30 novembre 2022 ; Gelet op het advies van de Inspecteur van Financiën van 30 novem-
ber 2022;
Vu l’accord du Ministre du Budget du 19 décembre 2022, Gelet op het akkoord van de Minister van Begroting van 19 decem-
ber 2022,
Arrête : Besluit :
```

### brussels-renovation-premiums-annex-1-2023 p-0384f160c3163b62e5988786 (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Article 1er. Dans l’arrêté ministériel portant exécution de l’arrêté du Artikel 1. In het ministerieel besluit houdende uitvoering van het
Gouvernement de la Région de Bruxelles-Capitale du 31 mars 2022 rela- besluit van de Brusselse Hoofdstedelijke Regering van
tif à l’octroi de primes à l’amélioration de l’habitat, l’annexe I est 31 maart 2022 betreffende de toekenning van premies voor de
remplacée par l’annexe I jointe au présent arrêté. verbetering van het woonmilieu wordt bijlage I vervangen door de
bijlage I in bijlage bij dit besluit.
```

### brussels-renovation-premiums-annex-1-2023 p-1127551080d00b8cf8c0a8c3 (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Art. 2. 1° Le présent arrêté entre en vigueur le 1er janvier 2023. Art. 2. 1° Dit besluit treedt in werking op 1 januari 2023.
2° Le présent arrêté s’applique aux demandes introduites à dater de 2° Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn
son entrée en vigueur et aux factures contenant le décompte final des inwerkingtreding en op de facturen die voorzien in de eindafrekening
travaux éligibles réalisés par l’entrepreneur datées de 2023 ou plus. voor de in aanmerking komende werken uitgevoerd door de aannemer
in 2023 of later.
```

### brussels-renovation-premiums-annex-1-2023 p-71ba1921667d3838641408db (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Art. 3. Le ministre ayant la rénovation urbaine dans ses attributions Art. 3. De Minister bevoegd voor Stadsvernieuwing, wordt belast
est chargé de l’exécution du présent arrêté. met de uitvoering van dit besluit.
Bruxelles, le 19 décembre 2022. Brussel, 19 december 2022.
R. VERVOORT R. VERVOORT
8558 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
ANNEXE I : Liste des travaux subsidiables et intervention régionale
5 212
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
8559
5 212 8560
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
```

### brussels-renovation-premiums-annex-1-2023 p-5b10c5e73b3e44fbdb7d4f7c (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
f

$
b
C
&
A

5 212
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
8567
5 212 8568
z 
E k$ i
C #E
```

### brussels-renovation-premiums-annex-1-2023 p-8df80e29370d913567e38001 (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
5 212
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
Bruxelles, le 19 décembre 2022.
R. VERVOORT
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
8569
8570 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
BIJLAGE I: Lijst van de subsidieerbare werken en van de gewestelijke tegemoetkoming
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8571
8572 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8573
8574
Zq5W56
```

### brussels-renovation-premiums-annex-1-2023 p-cf978dc7f890f115355f7493 (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text


!"#
2&+!!

-"*,-*!'
+
"

-
+2"
+!'
"
7&3"
,!
,
"


!"+6/
```

### brussels-lez-gazette-2022-07-11 p-914ade3c3000af11d70957a8 (context by lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf)

```text
Art. 12. Bijlage 1 van hetzelfde besluit wordt vervangen door de Art. 12. L’annexe 1 du même arrêté est remplacée par l’annexe 1 du
bijlage 1 van dit besluit. présent arrêté.
```

### brussels-lez-decree-2018-consolidated-2026-11 p-eab78c71211a6557868d0995 (context by lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf)

```text
Art. 22. Het besluit treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
HOOFDSTUK 7. - Slotbepalingen
```

### brussels-lez-decree-2018-consolidated-2026-11 p-ee7d2ac626062c002db2286e (cited by lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf)

```text
Art. 23. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - Gebruikte data om de norm te bepalen wanneer dit gegeven niet gekend is, in de zin van [1 artikel 5, § 4]1 van het besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-02-2018, p. 8016)
----------
(1)<BESL 2020-05-20/07, art. 4, 004; Inwerkingtreding : 28-05-2020>
Gewijzigdbdoor :
<BESL 2022-06-30/02, art. 12, 008; Inwerkingtreding : 11-07-2022>
<BESL 2024-03-14/05, art. 7, 009; Inwerkingtreding : 05-04-2024> Art. N2. Bijlage 2. - Toegangswegen tot bepaalde de overstapparkings alsook tot delen van wegen die naar de Ring leiden en die niet tot de Lage-Emissiezone behoren.
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-02-2018, p. 8020)
Gewijzigd door:
<BESL 2019-12-12/22, art. 4, 003; Inwerkingtreding : 01-01-2020>
<BESL 2022-06-30/02, art. 13, 008; Inwerkingtreding : 01-04-2021>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-6a4d1d8c7aa578680c469931 (context by lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf)

```text
Handtekening
Brussel, 25 januari 2018.
Voor de Brusselse Hoofdstedelijke Regering :
De Minister-President van de Brusselse Hoofdstedelijke Regering,
R. VERVOORT
De Minister van Financiën, Begroting, Externe betrekkingen, en Ontwikkelingssamenwerking,
G. VANHENGEL
De Minister van Mobiliteit en Openbare Werken,
P. SMET
De Minister van Huisvesting, Levenskwaliteit, Leefmilieu en Energie,
C. FREMAULT
De Staatsecretaris bevoegd voor Informaticabeleid, Digitalisering, Gelijke Kansen, Verkeersveiligheid,
B. DEBAETS
```

### brussels-lez-decree-2018-consolidated-2026-11 p-c28df3c770d3515c0e11235b (context by lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf)

```text
Art. 3.[1 Voor de toepassing van dit besluit worden hybride voertuigen op dezelfde wijze behandeld als de andere motorvoertuigen]1.
----------
(1)<BESL 2022-06-30/02, art. 2, 008; Inwerkingtreding : 11-07-2022>
HOOFDSTUK 2. - Bepaling van en toegang tot de lage-emissiezones
```

### brussels-renovation-premiums-decree-2022 p-95fa2b1eada15e39b9acb75e (context by lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 18. De aanvrager dient de regels na te komen die van toepassing zijn op de beperking van de betalingen met contant geld, zoals bepaald in de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten.
```

### brussels-renovation-premiums-decree-2022 p-90771842a33077e81a298818 (cited by lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 19. Gedurende het dossieronderzoek dient de aanvrager een bezoek toe te staan van de afgevaardigde van het bestuur die de staat van de werken kan komen controleren en ter plaatse dient vast te stellen of de voorwaarden vastgelegd in dit besluit, vervuld zijn.
Indien de aanvrager het bezoek aan de woning of aan het voor huisvesting bestemde gebouw niet toestaat, wordt de premieaanvraag geweigerd.
```

### brussels-renovation-premiums-decree-2022 p-745e5400088b8dabce23ebfc (context by lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 20. � 1. Wat de renovatiewerken aan private delen betreft, geldt voor de eigenaar, de erfpachter of de toevallige of vrijwillige mede-eigenaars het volgende:
1� zij dienen ingeschreven te zijn in het bevolkingsregister op het adres van de woning waarvoor een premie werd verkregen, en dit uiterlijk op het ogenblik van de aanvraag van de premie en, in het geval waarin het bedrag van de ontvangen premie hoger is dan 30.000 EUR, gedurende minstens vijf jaar, te rekenen vanaf de mededeling van de beslissing tot toekenning van de premie, of zij dienen, bij gebrek aan deze mededeling, het beheer van het goed af te staan aan een sociaal verhuurkantoor voor een periode van minstens vijf jaar, te rekenen vanaf de bekendmaking van de beslissing tot toekenning van de premie.
2� zij mogen het goed niet verkopen, uitwisselen, schenken, zakelijke of persoonlijke rechten op het goed toekennen of het in een maatschappij inbrengen gedurende de periode van vijf jaar, bedoeld onder 1�, in de veronderstelling dat het bedrag van de ontvangen premie hoger is dan 30.000 EUR.
� 2. In geval van overmacht kan de Minister de begunstigde van de premie op diens vraag ontlasten van de verplichtingen, bedoeld in 1� en 2� van � 1.
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8633a477c4490babcdb9a76c (context by lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 13. De rekenplichtige van de ontvangsten belast met fiscale zaken is belast met de invordering van de boeten zoals bedoeld in artikel 3.2.22, § 2, van het Wetboek. Hij is dus bevoegd voor het uitvaardigen, viseren en uitvoerbaar verklaren van een dwangschrift, overgaan tot de betekening van dwangbevel alsook eventueel overgaan tot het leggen van een uitvoerend roerend beslag op het voertuig of iedere andere uitvoeringsmaatregel zoals bedoeld in artikel 3.2.22, § 2 van het Wetboek, met inbegrip van het roerend bewarend beslag. Deze rekenplichtige is de statutaire of contractuele ambtenaar door de regering belast met de invordering van de administratieve boete, in de zin van artikel 3.4.1/1, § 1 van het Wetboek.
In geval van afwezigheid van de rekenplichtige van de ontvangsten belast met fiscale zaken, worden de bevoegdheden bedoeld in het vorige lid uitgeoefend door de plaatsvervangend rekenplichtige van ontvangsten belast met fiscale zaken.
Afdeling 2. - Bezwaar
```

### brussels-lez-decree-2018-consolidated-2026-11 p-b2a209fa64f2aa88915e76c2 (cited by lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd)

```text
Art. 14.De in artikel 3.2.23 § 1, van het Wetboek bedoelde contractuele of statutaire ambtenaar is de Directeur-generaal van Brussel Fiscaliteit. In geval de betrekking van Directeur-Generaal niet wordt bekleed, wordt deze bevoegdheid uitgeoefend door [1 de Adjunct-directeur-generaal van Brussel Fiscaliteit]1.
In geval van afwezigheid van de Directeur-Generaal wordt deze bevoegdheid uitgeoefend door [1 de Adjunct-directeur-generaal van Brussel Fiscaliteit]1.
[1 In geval de betrekking van Adjunct-directeur-generaal van Brussel Fiscaliteit niet wordt bekleed, worden de bevoegdheden van deze ambtenaar uitgeoefend door de Directeur Diensthoofd van Brussel Fiscaliteit die de grootste dienstanciënniteit heeft binnen Brussel Fiscaliteit van de Directeurs Diensthoofden die aanwezig zijn.
In geval van afwezigheid van de Adjunct-directeur-generaal van Brussel Fiscaliteit, worden de bevoegdheden van deze ambtenaar uitgeoefend door de Directeur Diensthoofd van Brussel Fiscaliteit die de grootste dienstanciënniteit heeft binnen Brussel Fiscaliteit van de Directeurs Diensthoofden die aanwezig zijn.
In geval er geen Directeur Diensthoofd van Brussel Fiscaliteit aanwezig is, dan wordt de bevoegdheid toegekend in de twee voorgaande leden uitgeoefend door de Directeur van Brussel Fiscaliteit met de grootste dienstanciënniteit binnen Brussel Fiscaliteit van de Directeurs die aanwezig zijn.
In geval er geen Directeur van Brussel Fiscaliteit aanwezig is, dan wordt de bevoegdheid toegekend in het voorgaande lid uitgeoefend door de eerste attaché van Brussel Fiscaliteit met de grootste dienstanciënniteit binnen Brussel Fiscaliteit van de eerste attachés die aanwezig zijn.
In geval er geen eerste attaché van Brussel Fiscaliteit aanwezig is, dan wordt de bevoegdheid toegekend in het voorgaande lid uitgeoefend door de attaché van Brussel Fiscaliteit met de grootste dienstanciënniteit binnen Brussel Fiscaliteit van de attachés die aanwezig zijn.]1
----------
(1)<BESL 2021-09-22/13, art. 6, 006; Inwerkingtreding : 01-09-2021>
```

### brussels-lez-gazette-2022-07-11 p-7a58dd1f20aecd0a5df1cb47 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Klimaatplan 2030 dat op 24 oktober 2019 door de Brusselse Hoofdste- adopté par le Gouvernement de la Région de Bruxelles-Capitale
delijke Regering werd aangenomen; le 24 octobre 2019 ;
Overwegende het Gewestelijke Mobiliteitsplan, maatregel D.5, dat Considérant le Plan Régional de Mobilité, mesure D.5, adopté par le
op 25 maart 2020 door de Brusselse Hoofdstedelijke Regering werd Gouvernement de la Région de Bruxelles-Capitale le 25 mars 2020 ;
goedgekeurd;
Overwegende de beslissing van 31 mei 2018 van de Brusselse Considérant la décision du 31 mai 2018 du Gouvernement de la
Hoofdstedelijke Regering betreffende de invoering van een verbod op Région de Bruxelles-Capitale relatif à l’interdiction des véhicules diesel
dieselvoertuigen tegen uiterlijk 2030, het verbod op benzinevoertuigen au plus tard en 2030, l’interdiction des véhicules essence dans une étape
in een volgende fase, de ontwikkeling op korte en middellange termijn suivante, le développement à court et moyen terme des technologies
van alternatieve technologieën, en met name de reeds beschikbare alternatives, et notamment celles déjà disponibles comme les véhicules
technologieën zoals elektrische, hybride en aardgasvoertuigen (CNG/ électriques, hybrides et roulant au gaz naturel (CNG/LNG) de laquelle
LNG) waaruit een raadpleging en de uitvoering van effectenstudies zijn à découlé une consultation et la réalisation d’études d’impacts ;
voortgevloeid;
55404 BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE
Op voordracht van de Minister van Leefmilieu; Sur la proposition du Ministre de l’Environnement ;
Na beraadslaging, Après délibération,
Besluit : Arrête :
```

### brussels-lez-gazette-2022-07-11 p-7a5f27bc7c30ebedddcf088f (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Artikel 1. Artikel 1 van het besluit van de Brusselse Hoofdstedelijke Article 1er. L’article 1er de l’arrêté du Gouvernement de la Région de
Regering van 25 januari 2018 betreffende het instellen van een Bruxelles-Capitale du 25 janvier 2018 relatif à la création d’une zone de
lage-emissiezone, gewijzigd bij de besluiten van de Brusselse Hoofd- basses émissions, modifié par les arrêtés du Gouvernement de la
stedelijke Regering van 27 september 2018 en 17 december 2020, wordt Région de Bruxelles-Capitale du 27 septembre 2018 et du 17 décem-
vervangen als volgt: bre 2020 est remplacé par ce qui suit’’’ :
“Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder: « Article 1er. Pour l’application du présent arrêté on entend par :
1° Wetboek: de ordonnantie van 2 mei 2013 houdende het Brussels 1° Code : l’ordonnance du 2 mai 2013 portant le Code bruxellois de
Wetboek van Lucht, Klimaat en Energiebeheersing; l’Air, du Climat et de la Maîtrise de l’Énergie ;
2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscali- 2° Bruxelles Fiscalité : Service public régional de Bruxelles Fiscalité ;
teit;
3° CIBG: Het Centrum voor Informatica voor het Brusselse Gewest; 3° CIRB : Centre d’Informatique pour la Région Bruxelloise ;
4° Motorvoertuigen van categorie M1: motorvoertuigen uit categorie 4° Véhicules à moteur de la catégorie M1 : les véhicules à moteur
M1, bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit relevant de la catégorie M1, visée à l’article 1er, § 1er, 1., de l’arrêté royal
van 15 maart 1968; du 15 mars 1968 ;
5° Motorvoertuigen van categorie M2 en M3 van Klasse I, Klasse II, 5° Véhicules à moteur de la catégorie M2 et M3 de Classe I, Classe II,
Klasse III, Klasse A, Klasse B: de motorvoertuigen uit deze categorieën Classe III, Classe A, Classe B : les véhicules à moteur relevant de ces
zoals bedoeld in artikel 1, §1, 1., van het Koninklijk besluit catégories telles que visées à l’article 1er, § 1er, 1., de l’arrêté royal
van 15 maart 1968; du 15 mars 1968 ;
6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit catego- 6° Véhicules à moteur de la catégorie N1-I : véhicules à moteur
rie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit relevant de la catégorie N1, visée à l’article 1er, § 1er, 2., de l’arrêté royal
```

### brussels-lez-gazette-2022-07-11 p-5af9e3e17b5bbba425d6626e (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
van 15 maart 1968 en waarvan de referentiemassa minder is dan of du 15 mars 1968 et dont la masse de référence est inférieure ou égale
gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I; à 1 305 kg, correspondant aux classes de poids N1-I ;
7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit catego- 7° Véhicules à moteur de la catégorie N1-II : véhicules à moteur
rie N1, bedoeld in artikel 1, §1, 2., van het koninklijk besluit relevant de la catégorie N1, visée à l’article 1er, § 1er, 2., de l’arrêté royal
van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan du 15 mars 1968 et dont la masse de référence est supérieure à 1 305 kg
1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend et inférieure ou égale à 1 760 kg, correspondant aux classes de poids
met gewichtsklassen N1-II; N1-II ;
8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit cate- 8° Véhicules à moteur de la catégorie N1-III : véhicules à moteur
gorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit relevant de la catégorie N1, visée à l’article 1er, § 1er, 2., de l’arrêté royal
van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan du 15 mars 1968 et dont la masse de référence est supérieure à 1 760 kg,
1.760 kg, overeenstemmend met gewichtsklassen N1-III; correspondant aux classes de poids N1-III ;
9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, 9° Masse de référence : la masse de référence, reprise dans
van Verordening (EG) nr. 715/2007 van het Europees Parlement en de l’article 3, 3, du Règlement (CE) n° 715/2007 du Parlement européen et
Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoer- du Conseil du 20 juin 2007 relatif à la réception des véhicules à moteur
tuigen met betrekking tot emissies van lichte personen- en bedrijfsvoer- au regard des émissions des véhicules particuliers et utilitaires légers
tuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoud- (Euro 5 et Euro 6) et aux informations sur la réparation et l’entretien des
sinformatie; het betreft de massa van het voertuig in rijklare toestand, véhicules ; il s’agit de la masse du véhicule en ordre de marche moins
verminderd met een massa van 75 kg voor de bestuurder en la masse uniforme du conducteur de 75 kg, augmentée d’une masse
vermeerderd met een massa van 100 kg; uniforme de 100 kg ;
10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit 10° Véhicules à moteur de la catégorie N2 et N3 : les véhicules à
```

### brussels-lez-gazette-2022-07-11 p-5f0ca26cfd5e1eefbc669d9e (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 2. Artikel 3 van hetzelfde besluit wordt vervangen als volgt: Art. 2. L’article 3 du même arrêté est remplacé par ce qui suit :
“Art. 3. Voor de toepassing van dit besluit worden hybride voertui- « Art. 3. Pour l’application du présent arrêté, les véhicules hybrides
gen op dezelfde wijze behandeld als de andere motorvoertuigen..” sont traités comme les autres véhicules ’à moteur. ».
```

### brussels-lez-gazette-2022-07-11 p-ea878d9191ddf102690c80d1 (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 3. Artikel 5 van hetzelfde besluit, gewijzigd bij de besluiten van Art. 3. L’article 5 du même arrêté, modifié par les arrêtés du
de Brusselse Hoofdstedelijke Regering van 20 mei 2020 en 17 decem- Gouvernement de la Région de Bruxelles-Capitale du 20 mai 2020 et
ber 2020, wordt vervangen als volgt: du 17 décembre 2020, est remplacé par ce qui suit :
« Art. 5. § 1. Zonder afbreuk te doen aan paragraaf 2, gezien de « Art. 5. § 1er. Sans préjudice du paragraphe 2, compte tenu des
emissies van luchtverontreinigende stoffen van de gemotoriseerde émissions de polluants atmosphériques du véhicule concerné, l’accès à
voertuigen, is de toegang tot de lage-emissiezone enkel toegelaten voor: la zone de basses émissions est uniquement autorisé pour :
1° de gemotoriseerde voertuigen waarvan de motor geen luchtver- 1° les véhicules dont le moteur n’émet aucun polluant atmosphéri-
ontreinigende stoffen uitstoot, zoals elektrische voertuigen en de que, tels que les véhicules électriques et les véhicules qui fonctionnent
voertuigen die werken op waterstof; à hydrogène ;
2° de motorvoertuigen van categorie M1, M2 en M3 van klasse I, 2° les véhicules à moteur de la catégorie M1, M2 et M3 de Classe I,
klasse II, klasse III, klasse A, klasse B en N1-1, N1-II, en N1-III die Classe II, Classe III, Classe A, Classe B, N1-I, N1-II et N1-III qui
voldoen aan de volgende voorwaarden: remplissent les conditions suivantes :
a) vanaf 1 januari 2018 tot en met 31 december 2018,: a) à partir du 1er janvier 2018 jusqu’au 31 décembre 2018 :
1) waarvan de dieselmotor ten minste voldoet aan de euronorm II 1) dont le moteur diesel répond au moins à l’euronorme II ou 2 ;
of 2;
2) de voertuigen met een benzine- of aardgasmotor; 2) avec moteur à essence ou au gaz naturel ;
b) vanaf 1 januari 2019 tot en met 31 december 2019: b) à partir du 1er janvier 2019 jusqu’au 31 décembre 2019 :
1) waarvan de dieselmotor ten minste voldoet aan de euronorm III 1) dont le moteur diesel répond au moins à l’euronorme III ou 3 ;
of 3;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de 2) dont le moteur à essence ou au gaz naturel répond au moins à
```

### brussels-lez-gazette-2022-07-11 p-346d6806cf8436039271cea5 (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
euronorm II of 2; l’euronorme II ou 2 ;
c) vanaf 1 januari 2020 tot en met 31 december 2021: c) à partir du 1er janvier 2020 jusqu’au 31 décembre 2021 :
1) de voertuigen waarvan de dieselmotor ten minste voldoet aan de 1) dont le moteur diesel répond au moins à l’euronorme IV ou 4 ;
euronorm IV of 4;
2) de voertuigen waarvan de benzine- of aardgasmotor ten minste 2) dont le moteur à essence ou au gaz naturel répond au moins à
voldoet aan de euronorm II of 2; l’euronorme II ou 2 ;
d) vanaf 1 januari 2022 tot en met 31 december 2024: d) à partir du 1er janvier 2022 jusqu’au 31 décembre 2024 :
1) waarvan de dieselmotor ten minste voldoet aan de euronorm V 1) dont le moteur diesel répond au moins à l’euronorme V ou 5, 5a
of 5, 5a of 5b; ou 5b ;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de 2) dont le moteur à essence ou au gaz naturel répond au moins à
euronorm II of 2; l’euronorme II ou 2 ;
55406 BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE
3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en 3° à partir du 1er janvier 2025, en fonction de leur catégorie, carburant
euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens et norme euro, les véhicules tels que mentionnés dans le tableau suivant
het tijdschema dat in diezelfde tabel is vastgesteld: selon l’échéancier déterminé par le même tableau :
Categorieën van voertuigen/ Brandstof/ 2025 2028 2030 2035 2036
Catégories de véhicules Carburant
M1 Diesel Minimum Minimum Verbod Verbod Verbod
Euro 6 Euro 6d Interdiction Interdiction Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
```

### brussels-lez-gazette-2022-07-11 p-fdbd9a0101ac056454001b02 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door § 6. Si, en cas de déviation ou contournement du trafic imposé par la
politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van police ou le gestionnaire de voirie, le trafic de transit de l’extérieur de
buiten de lage-emissiezone verplicht wordt omgeleid via de lage- la zone de basses émissions est obligatoirement dévié en passant à
emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet l’intérieur de la zone de basses émissions et que cette situation fait en
beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, sorte qu’un véhicule ne répondant pas aux critères d’accès circule dans
zal er voor dit voertuig geen administratieve boete worden opgelegd.” la zone de basses émissions, aucune amende administrative ne sera
infligée pour ce véhicule. ».
55408 BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE
```

### brussels-lez-gazette-2022-07-11 p-e0a32375f48ff0e21d6e0137 (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 4. In artikel 6 van hetzelfde besluit worden de volgende Art. 4. Dans l’article 6 du même arrêté, les modifications suivantes
wijzigingen aangebracht: sont apportées :
1° in §2, eerste lid wordt de zin “De LEZ-dagpas kan maximaal 8 keer 1° au paragraphe 2, alinéa 1er, la phrase « Le pass LEZ d’une journée
per kalenderjaar aangekocht en gebruikt worden door de betrokken peut être acheté au maximum 8 fois sur une année calendrier et utilisé
nummerplaat” aangevuld met de woorden “en maximaal 24 keer per par la plaque d’immatriculation concernée » est complétée par les mots
kalenderjaar vanaf 15 juli 2022.”; « et au maximum 24 fois par année à partir du 15 juillet 2022 » ;
2° in §4 wordt de zin “Het retributietarief wordt vastgesteld op 35 2° au paragraphe 4, la phrase « Le tarif de rétribution est fixé à 35
EUR.” vervangen door de volgende zin: “Het retributietarief wordt EUR. » est remplacée par la phrase « Le tarif de rétribution est fixé à 20
vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de EUR pour les véhicules à moteur des catégories L1, L2, L3, L4, L5, L6 et
categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die L7 ; à 50 EUR pour les véhicules à moteur des catégories N2 et N3 et à
vallen onder categorie N2 en N3 en op 35 EUR voor alle andere 35 euros pour tous les autres véhicules concernés. ».
betrokken voertuigen.”.
```

### brussels-lez-gazette-2022-07-11 p-51296c12a5d7292f03f9eb8d (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 5. In artikel 8 van hetzelfde besluit, gewijzigd bij de besluiten Art. 5. Dans l’article 8 du même arrêté, modifié par les arrêtés du
van de Brusselse Hoofdstedelijke Regering van 20 mei 2020 en Gouvernement de la Région de Bruxelles-Capitale du 20 mai 2020 et du
17 december 2020, worden de volgende wijzigingen aangebracht : 17 décembre 2020, les modifications suivantes sont apportées :
1° in het eerste lid, worden de woorden “zoals bedoeld in artikel 5, 1° à l’alinéa 1er, les mots « telle que visée à l’article 5, § 3 » sont
§3” vervangen door de woorden “met betrekking tot een voertuig remplacés par les mots « concernant un véhicule visé à l’article 5, § 2,
opgenomen in artikel 5, §2, 1° (indien het voertuig niet ingeschreven is 1° (si le véhicule n’est pas immatriculé en Belgique), 2°, 3°, 4° et 7° à
in België), 2°, 3°, 4° en 7° tot en met 14°”. 14 » ;
2° Tussen lid 9 en lid 10 wordt een volgend lid opgenomen: 2° un alinéa rédigé comme suit est inséré entre les alinéas 9 et 10 :
“ Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de « Bruxelles-Fiscalité accorde les dérogations concernant les véhicules
voertuigen opgenomen in artikel 5, §2, 1° (indien de voertuigen visés à l’article 5, § 2, 1° (si les véhicules sont immatriculés en Belgique),
ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de 5°, 6° et 15° à 18° sur la base des informations visées à l’article 17, 1° et
informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit 5°. Bruxelles-Fiscalité publie les dérogations sur son site internet. ».
publiceert de afwijkingen op zijn website.
```

### brussels-lez-gazette-2022-07-11 p-382b3c06d950bd1b9815bb93 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 10. In artikel 19, tweede lid van hetzelfde besluit worden de Art. 10. À l’article 19, alinéa 2 du même arrêté, les mots « ou
woorden “of een verwitting in het geval van een overgangsperiode in l’avertissement dans la situation d’une période de transition en
uitvoering van artikel 20 van dit besluit” ingevoegd tussen de woorden exécution de l’article 20 de cet arrêté » sont insérés entre les mots « pour
“waarvoor een boete” en “werd opgelegd”. laquelle l’amende » et « a été infliguée ».
BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55409
```

### brussels-lez-gazette-2022-07-11 p-e77528766f491c72afbe4b29 (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 11. Artikel 20, tweede lid van hetzelfde besluit, wordt vervan- Art. 11. Dans l’article 20, du même arrêté, l’alinéa 2 est remplacé par
gen als volgt: ce qui suit :
“Voor de voertuigen die door de verstrenging van de toegangscriteria « Pour les véhicules qui sont nouvellement exclus de la zone de
van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en basses émissions en vertu du renforcement de la réglementation lié à
2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een l’entrée en vigueur des phases de la zone de basses émissions pour les
overgangsperiode van 3 maanden voorzien. années 2019, 2020 et 2022, la période transitoire visée à l’article 3.4.1/1.,
```

### brussels-lez-gazette-2022-07-11 p-14f03bb454ae41e3d0a41f91 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
§ 3, du Code est de 3 mois.
Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging Pour les véhicules qui sont nouvellement exclus de la zone de basses
van de toegangscriteria in 2025 of latere jaren, eindigt de overgangspe- émissions en vertu du renforcement de la réglementation lié à l’entrée
riode, zoals voorzien in artikel 3.4.1/1, §3 van het Wetboek, per en vigueur de la phase de la zone de basses émissions pour l’année 2025
betrokken voertuig, de eerste dag dat een overtreding wordt vastge- et les années suivantes, la période transitoire, visée à l’article 3.4.1/1,
steld voor het voertuig.”. § 3, du Code se termine, par véhicule concerné, le jour où une première
infraction a été constatée pour le véhicule concerné. ».
```

### brussels-lez-gazette-2022-07-11 p-d14b4cc1785c0b165de48666 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Essence, LPG, CNG Euro 3 Euro 4 Euro 6d Interdiction Interdiction
N1-I Diesel Minimum Minimum Verbod Verbod Verbod
Euro 6 Euro 6d Interdiction Interdiction Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
Essence, LPG, CNG Euro 3 Euro 4 Euro 6d Interdiction Interdiction
N1-II; N1-III; M2 Diesel Minimum Minimum Minimum Verbod Verbod
Euro 6 Euro 6d- Euro 6d Interdiction Interdiction
TEMP
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
Essence, LPG, CNG Euro 3 Euro 4 Euro 6d Interdiction Interdiction
M3 van klasse I, II en A / Diesel Minimum Minimum Minimum Minimum Verbod
M3 de classe I, II, et A Euro VI Euro VI Euro VI Euro VId Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Minimum Verbod
Essence, LPG, CNG Euro III Euro IV Euro VI Euro VId Interdiction
M3 van klasse III en B / Diesel Minimum Minimum Minimum Minimum Minimum
M3 de classe III et B Euro VI Euro VI Euro VI Euro VId Euro VIe
Benzine, LPG, CNG Minimum Minimum Minimum Minimum Minimum
Essence LPG, CNG Euro III Euro IV Euro VI Euro VId Euro VIe
N2; N3 Diesel Minimum Minimum Minimum Minimum Minimum
Euro VI Euro VI Euro VId Euro VIe* Euro VIe*
```

