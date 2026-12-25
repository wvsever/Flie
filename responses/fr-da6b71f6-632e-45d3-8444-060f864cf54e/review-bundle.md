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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 }
]
```

## lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d

- inputSha256: `2aea5ccba396c6550263e55a98c9c4ef5d971fd2d51e3efdfbe5e8408a02862e`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a82c3bf9e1480eeaedcb3d04 (cited), ghent-infrastructure-works-regulation-2021/p-658c9df2648bbe28862d33cc (cited), ghent-infrastructure-works-regulation-2021/p-2c80f4f87d67fad0f638b61c (cited), ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (context), ghent-infrastructure-works-regulation-2021/p-64a74abaa1357db01a8d1188 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d","kind":"deadline","title":"Ghent NINF regulation, art. 17.1 (bundled digital request, which Ghent applies): the City of Ghent answers at the latest within 6 weeks from the day the request was filed, giving its answer to each client in the synergy work; where it co-invests and must provide budgets or must submit a decision to the council for other reasons under the Local Government Decree, it may extend this term, taking the legal terms into account and notifying the extension within the 6 weeks; if no answer is given when the term expires, the applicant contacts the City to decide the start date by mutual agreement; for customer requests in which the utility company invokes a legal term or urgency the City keeps the assessment period as short as possible; for utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree the answer is read as a consultation and, without agreement within a reasonable term, they may still communicate the start date to the City (art. 61, footnotes ** and ***)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"De Stad Gent antwoordt*** ten laatste binnen 6 weken vanaf de dag waarop de vraag* werd\ningediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om\nandere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de\ngemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"termijnen en ze meldt dit binnen de 6 weken.\nDe Stad Gent geeft op een gebundelde vraag* een antwoord*** dat ze bezorgt aan elke\nopdrachtgever die meegaat in het synergie-werk.\nAls na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact\nop met de Stad Gent om in onderling overleg te beslissen over de startdatum**."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en\nIII.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo\nkort mogelijk."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"De Stad Gent past het systeem van de gebundelde digitale aanvraag toe."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Elke gemeente kiest één van beide systemen"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"De Stad Gent antwoordt*** ten laatste binnen 2 maanden vanaf de dag waarop de vraag* werd"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"Onverminderd de ter zake geldende rechten en verplichtingen voor nutsmaatschappijen, behoudt de Stad Gent\nzich in het kader van het NINF-reglement en het minderhinder-beleid het recht voor om specifieke voorwaarden"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"verbinden aan de domeintoelating/reservatievergunning, alsook om te weigeren of bepalen dat de\naangevraagde werken in een bepaalde periode worden uitgevoerd."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"***“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt\nhet begrip “antwoord***/antwoordt***” in deze code gelezen als “overleg/treedt in overleg”."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"**“Bij gebreke aan een beslissing in onderling overleg binnen een redelijke termijn, hebben de\nnutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van 08.05.2009\n(Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) alsnog de\nmogelijkheid om de datum waarop de aangekondigde werken zullen starten over te maken aan de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"Stad Gent. Bij de bepaling van deze startdatum trachten zij zoveel als mogelijk rekening te houden\nmet de verzuchtingen van de Stad Gent.”"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City of Ghent, answering a bundled works request, and the applicant awaiting the answer.","evidenceIds":["e1","e2"]},"action":{"text":"The City answers the bundled request within the term and sends its answer to each client in the synergy work; without an answer in time the applicant contacts the City to agree the start date.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Ghent applies the bundled digital request; the Code's individual-request system (art. 17.2, answer within 2 months) is the other system a municipality may choose and is not the Ghent system.","evidenceIds":["e4","e5","e6"]},{"text":"The City may extend the term if it co-invests and must provide budgets, or must submit a decision to the council for other reasons under the Local Government Decree; it takes the legal terms into account and notifies the extension within the 6 weeks.","evidenceIds":["e1","e2"]},{"text":"For customer requests in which the utility company invokes a legal term (art. III.3.3.23 TRDG and III.3.3.29 TRDE) or urgency, the City keeps the assessment period as short as possible.","evidenceIds":["e3"]},{"text":"Without prejudice to the rights and obligations of utility companies, the City reserves the right to attach specific conditions to the domain permit (reservation permit), to refuse it or to decide that the requested works are carried out in a given period.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *). For those utility companies, 'antwoord'/'antwoordt' (answer) is read as 'overleg'/'treedt in overleg' (consultation), so for them the City's answer is a consultation (art. 61, footnote ***).","evidenceIds":["e10","e11","e9"]},{"text":"If no decision by mutual agreement is reached within a reasonable term, those utility companies may still communicate to the City the date on which the announced works will start, taking the City's wishes into account as far as possible (art. 61, footnote **).","evidenceIds":["e12","e13"]}],"timing":[{"text":"At the latest within 6 weeks from the day the request was filed; an extension is notified within the 6 weeks.","evidenceIds":["e1","e2"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e14"]}],"quantities":[{"text":"6 weeks.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Ghent also calls the answer a 'reservatievergunning' or 'domeintoelating' (art. 17 interpretative note).","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","The answer may include the items listed in art. 17.3 (for example a time window, phasing and specific conditions); they are not part of this record.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-09","evidenceIds":["e11","e14"],"note":"Latest start among the parts this record states: the archived version of Art. 4.1.27 § 1 of the Flemish Energy Decree of 8 May 2009, valid from 9 April 2022, which the record quotes for the special reading for certain network operators. The Ghent rule itself applies from 1 April 2021 (Art. 69 of the Ghent regulation), probably with the same special reading, as its footnotes already name Art. 4.1.27. Later amendments of the Ghent regulation were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-d95602e9-88c4-40d0-b289-8cebcf422c42

- inputSha256: `479bd52d1965cf1c4ee6e3d8c401ddf9ebd8788fd96b8876a148b02d54a26129`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-b1791cc18234c0bde984bcc9 (cited), ghent-infrastructure-works-regulation-2021/p-7dc7c2dcf124da8d3150385f (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d95602e9-88c4-40d0-b289-8cebcf422c42","kind":"prohibition","title":"Ghent NINF regulation, art. 32: pneumatic borings are prohibited at all times for works in the public domain, except in exceptional circumstances, after mutual consultation and with a risk analysis by the client (bouwheer)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"Pneumatische boringen zijn ten allen tijde verboden voor werken in het openbaar domein, tenzij in\nuitzonderlijke omstandigheden, na onderling overleg en mits risico-analyse van de bouwheer."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Whoever carries out works in the Ghent public domain; the risk analysis for the exception is the client's (bouwheer).","evidenceIds":["e1"]},"action":{"text":"Do not use pneumatic borings for works in the public domain.","evidenceIds":["e1"]},"exceptions":[{"text":"Allowed only in exceptional circumstances, after mutual consultation and with a risk analysis by the client (bouwheer).","evidenceIds":["e1"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e2"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-de8ffefa-90f8-4c80-a518-632270a82272

- inputSha256: `890bdf428bbb9937cdba32e93a8ee8d9ba6bc8ae6d12eced04d5bc0cc8f4a5ad`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de8ffefa-90f8-4c80-a518-632270a82272","kind":"deadline","title":"Ghent NINF regulation, art. 26.3 (category 3 and urgent works, Ghent partly derogating provision): for category 3 and urgent works that are not part of a wider project or development, the contractor puts a card in the letterboxes of the residents of the premises in the direct vicinity at the latest on the day the work starts, stating the client's name, a description of the work (including, where applicable, general information on temporary and final repair), the execution term, a contact of the utility company or client (at least a phone number) and, where applicable, that the phone number for questions about the site signalling is on a board along the site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van\nde panden in de directe omgeving van het werk met:"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Naam van de opdrachtgever"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Beschrijving van het werk (inclusief indien van toepassing: informatie (dit mag algemeen zijn) over\ntijdelijk en definitief herstel)"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• de uitvoeringstermijn"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Indien van toepassing: melding dat het telefoonnummer voor vragen over de werfsignalisatie\nterug te vinden is op een bord langs de werf"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in\nHoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating."}],"actor":{"text":"The contractor (aannemer) of the category 3 or urgent work in Ghent.","evidenceIds":["e4"]},"action":{"text":"Deliver a card to the letterboxes of the residents of the premises in the direct vicinity of the work.","evidenceIds":["e4"]},"conditions":[{"text":"The adapted rules of art. 26.3 apply to urgent works and category 3 works that are not part of a wider project or development (Ghent supplementary provision of art. 26); works that are part of one are not covered by this record (see the general art. 26 rules in lk-af5874ec-2555-4a6b-9dcd-179269958290).","evidenceIds":["e1"]},{"text":"The card states the client's name, a description of the work (including, where applicable, information, which may be general, on temporary and final repair), the execution term, a contact of the utility company or client (at least a phone number) and, where applicable, a note that the phone number for questions about the site signalling is on a board along the site.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Other or additional information and communication conditions may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e2"]}],"exceptions":[{"text":"For category 3 and urgent works executable under an annual authorisation (chapter III), the information duty is further regulated by that authorisation (art. 26.3); chapter III enters into force on a date the college sets (art. 69), which is unknown.","evidenceIds":["e10","e3"]}],"timing":[{"text":"At the latest on the day the work starts.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a checkbox on the work order could record that the card was delivered, if the company switches such a step on; nothing is added to the worker's screen by default.","LR5 improvement 2026-12-24: split from the compound record lk-5e377930-6684-40f9-baff-e1dc453e9cbb, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined four separately amendable rules of art. 26.3 with different triggers and addressees; this record states one of them, and adds the scope qualifier of the Ghent supplementary provision of art. 26 (works not part of a wider project or development). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e3"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), whose start the college sets and which is not archived. The quoted Art. 26 is in chapter II. Its exception for works under an annual authorisation can only take effect once chapter III has started. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-df0fb080-caac-4dc9-ad18-efe9bd944609

- inputSha256: `73a2340fcde71f5bdef70c08cd748b9ae15818892f39198504830df39a2e8fe9`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (context), ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df0fb080-caac-4dc9-ad18-efe9bd944609","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): after the paving is broken up and the utility lines are laid, the filling of the trench and the re-laying of the paving follow each other as closely as possible, and the open trench may never exceed 250 m unless the City has expressly allowed it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• Na het opbreken van de verharding en de aanleg van de nutsleidingen, volgen de aanvulling van\nde sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal\nopenliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk\ntoelating voor heeft gegeven."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e2"]},"action":{"text":"Fill the trench and re-lay the paving as soon as possible after the lines are laid, and keep the open trench at no more than 250 m unless the City has expressly allowed more.","evidenceIds":["e1"]},"conditions":[{"text":"After the paving is broken up and the utility lines are laid, the filling of the trench and the re-laying of the paving always follow each other as closely as possible.","evidenceIds":["e1"]},{"text":"The maximum open trench may never exceed 250 m, unless the City has expressly given permission for it.","evidenceIds":["e1"]},{"text":"These are among the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e2"]}],"exceptions":[{"text":"A longer open trench is allowed where the City has expressly given permission.","evidenceIds":["e1"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e3"]}],"quantities":[{"text":"250 m maximum open trench.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces this point as a measure that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients; the 250 m limit itself is worded as a firm limit ('mag nooit meer dan 250m bedragen'). The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 34.1 lets the City's contact person and the utility company or client agree an exception to 'these provisions' for technical reasons; in the archived PDF that paragraph is indented under the bullet on weekends and holiday periods (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5), and whether it also covers this measure is not stated.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","LR5 improvement 2026-12-24: split from the compound record lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately listed measures of art. 34.1 with different triggers, quantities and exceptions; this record states one of them (trench filling and re-paving following laying, with the 250 m open-trench limit). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e3"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-e19297b9-7290-4f18-b457-4e589bbb9d3d

- inputSha256: `18f6c430ec7dc6f95037f624e8c5412e5d540dd908fc995a7ab785e3c17ea6e4`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (cited), ghent-infrastructure-works-regulation-2021/p-42ddf2911ac1140e0c8f1c06 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e19297b9-7290-4f18-b457-4e589bbb9d3d","kind":"deadline","title":"Ghent regulation on infrastructure and utility works, art. 21: after notice, missing or non-compliant signalling is placed or corrected within 1 hour if safety is at stake, otherwise within 24 hours; the City may act itself, at once in acute safety problems, and recover the costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen\nwerd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"of binnen 24 u in andere gevallen na de\nmelding door de Stad Gent of de politie."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"Bij acute veiligheidsproblemen\nkan de Stad Gent ook onmiddellijk ambtshalve optreden."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs\nen kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de\nopdrachtgever."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"Als dit na 1 uur, respectievelijk 24 uur niet in orde werd\ngebracht, dan kan de Stad Gent of de politie de ontbrekende signalisatie ambtshalve\nplaatsen/verwijderen (eventueel door een gespecialiseerd bedrijf)."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The person responsible for the site signalling, whom the utility company or client has shown on the board.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Places or corrects the signalling as soon as possible after notice by the City or the police.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The signalling is missing, or was not placed according to the signalling permit or the additional directions.","evidenceIds":["e1"]}],"exceptions":[{"text":"In acute safety problems the City may also act ex officio at once, without waiting for these terms.","evidenceIds":["e6"]},{"text":"Consequence: if the signalling is not in order after 1 hour or 24 hours respectively, the City or the police may place or remove the missing signalling ex officio (possibly through a specialised company); when the City acts ex officio it provides clear photographs as proof and may recover the costs (including administrative and staff costs) from the utility company or the client.","evidenceIds":["e7","e8"]}],"timing":[{"text":"At the latest within 1 hour if safety is at stake, otherwise within 24 hours after the notice.","evidenceIds":["e2","e4","e5"]}],"quantities":[{"text":"1 hour; 24 hours.","evidenceIds":["e2","e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a site record could hold the approved signalling plan and permit dates entered by the office; a correction notice could be logged as a dated task. Flie does not apply for signalling permits.","The SB 250 provision behind the 1-hour term is not archived.","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only missing or non-compliant signalling in Ghent (art. 21).","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3), quantities keep only the 1-hour and 24-hour terms; the ex officio placement or removal after the term, the photographs and the cost recovery are stated as a consequence bound to the art. 21 text.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e9"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e1"],"note":"Atomic successor: missing or non-compliant signalling in Ghent (art. 21)."}]}
```

## lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd

- inputSha256: `750dea021914391ea95a976e7aeff850bffacff0e28a998bc153af20f30e4753`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-2c80f4f87d67fad0f638b61c (context), ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (cited), ghent-infrastructure-works-regulation-2021/p-b8372c142e7e0d48167e6889 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd","kind":"deadline","title":"Ghent NINF regulation, art. 17.3: for an incomplete works request (not everything filed as described in art. 19), the City of Ghent reports this as soon as possible (target 2 weeks), and the assessment term starts only when the request is complete","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4109fff44837f8ca864f4dcd","quote":"Bij onvolledige vragen* (niet alles is ingediend zoals beschreven in art. 19) meldt de Stad Gent dit zo\nsnel mogelijk (streeftermijn is 2 weken). De beoordelingstermijn start pas als de vraag* vervolledigd\nis."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City of Ghent, receiving an incomplete works request, and the applicant.","evidenceIds":["e1"]},"action":{"text":"The City reports an incomplete request as soon as possible; the assessment term starts only once the request is completed.","evidenceIds":["e1"]},"conditions":[{"text":"The request is incomplete when not everything was filed as described in art. 19.","evidenceIds":["e1"]}],"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *).","evidenceIds":["e2","e3"]}],"timing":[{"text":"As soon as possible, with a target of 2 weeks; the assessment term starts when the request is complete.","evidenceIds":["e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"quantities":[{"text":"2 weeks (target).","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-09","evidenceIds":["e3","e4"],"note":"Latest start among the parts this record states: the archived version of Art. 4.1.27 § 1 of the Flemish Energy Decree of 8 May 2009, valid from 9 April 2022, which the record quotes for the special reading for certain network operators. The Ghent rule itself applies from 1 April 2021 (Art. 69 of the Ghent regulation), probably with the same special reading, as its footnotes already name Art. 4.1.27. Later amendments of the Ghent regulation were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-e55e4392-f3e3-4ac0-9da4-046a446e476c

- inputSha256: `887e4d3675f0635036039cbde14ddb39c87adaf25cde197c90d050e536aac3dd`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e55e4392-f3e3-4ac0-9da4-046a446e476c","kind":"obligation","title":"Ghent NINF regulation, art. 26.3 (category 3 and urgent works, Ghent partly derogating provision): urgent works that are not part of a wider project or development are reported immediately, before execution starts, by phone and e-mail to the contact person of the roads department's public-space occupation section (IPR); for urgent works with serious traffic hindrance the police are also informed immediately","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld\nworden aan de contactpersoon bij de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte\n(IPR). Bij dringende werken met ernstige verkeershinder moet ook de politie onmiddellijk op de hoogte worden\ngebracht."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in\nHoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating."}],"actor":{"text":"The text does not name who reports (passive wording); the rule concerns urgent works on Ghent public domain that are not part of a wider project or development.","evidenceIds":["e4","e1"]},"action":{"text":"Report the urgent works by phone and by e-mail to the IPR contact person immediately, before execution starts, and inform the police immediately where the urgent works cause serious traffic hindrance.","evidenceIds":["e4"]},"conditions":[{"text":"The adapted rules of art. 26.3 apply to urgent works and category 3 works that are not part of a wider project or development (Ghent supplementary provision of art. 26); works that are part of one are not covered by this record (see the general art. 26 rules in lk-af5874ec-2555-4a6b-9dcd-179269958290).","evidenceIds":["e1"]},{"text":"Other or additional information and communication conditions may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e2"]}],"exceptions":[{"text":"For category 3 and urgent works executable under an annual authorisation (chapter III), art. 26.3 says the information duty is further regulated by that authorisation; whether that sentence reaches this report to the IPR and the police is not stated. Chapter III enters into force on a date the college sets (art. 69), which is unknown.","evidenceIds":["e5","e3"]}],"timing":[{"text":"Immediately, before execution starts.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","LR5 improvement 2026-12-24: split from the compound record lk-5e377930-6684-40f9-baff-e1dc453e9cbb, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined four separately amendable rules of art. 26.3 with different triggers and addressees; this record states one of them, and adds the scope qualifier of the Ghent supplementary provision of art. 26 (works not part of a wider project or development). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e3"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), whose start the college sets and which is not archived. The quoted Art. 26 is in chapter II. Its exception for works under an annual authorisation can only take effect once chapter III has started. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-e670c0a5-5660-4cfe-81fb-58f1db698a68

- inputSha256: `d36c881db3e70cbe0271951c04bfed304ce993d5fca18c8c1b59739c91036536`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-42ddf2911ac1140e0c8f1c06 (context), ghent-infrastructure-works-regulation-2021/p-e0ae1eb4b1aa82a148163679 (cited), ghent-infrastructure-works-regulation-2021/p-21bb3846f13cf40bf6396722 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e670c0a5-5660-4cfe-81fb-58f1db698a68","kind":"prohibition","title":"Ghent NINF regulation, art. 23: unless the City or police expressly allow it, it is prohibited during certain periods in certain zones (for example neighbourhood parties, markets, play streets and fairs) to carry out works (except urgent works), leave trenches and pits open, or bring in or store materials; the City draws up a non-exhaustive yearly list of dates and streets, preferably in GIPOD; the ban does not apply if the period or zone was not known and communicated when the signalling permit was granted or the work notified, although site securing can always be imposed; on breach the City may stop the works at once and require the site to be restored or secured, or do so itself at the client's cost","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Behoudens uitdrukkelijke toelating van de Stad Gent of de politie is het verboden tijdens bepaalde"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"periodes in bepaalde zones werken (met uitzondering van dringende werken) uit te voeren, sleuven"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"en putten open te laten liggen en materialen aan te voeren of te stockeren. Dit kan bijvoorbeeld gaan"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"om evenementen zoals buurtfeesten, markten, speelstraten, foren en dergelijke meer."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Jaarlijks wordt een lijst met data en straten opgemaakt. Deze lijst is niet limitatief en kan in de loop"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Dit tijdelijk verbod geldt niet als de afgebakende periode of zone nog niet gekend was en niet"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"materialen, …) kan de Stad Gent of de politie wel steeds opleggen."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Bij overtreding van dit tijdelijk verbod kan de Stad Gent de werken onmiddellijk laten stilleggen en"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"het nutsbedrijf/ de opdrachtgever verplichten om de werfzone te herstellen of te beveiligen. Als dit\nniet gebeurt binnen de termijn die de Stad Gent oplegt, dan kan de Stad Gent dit ambtshalve laten\nuitvoeren en de kosten (inclusief administratieve en personeelskosten) doorrekenen aan de\nopdrachtgever/ het nutsbedrijf."},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"gecommuniceerd werd op het moment van de toekenning van de signalisatievergunning of op het\nmoment van de melding van een werk (voor werken die onder de jaarvergunning voor signalisatie\nvallen)."}],"actor":{"text":"Utility companies, clients and their contractors working in Ghent.","evidenceIds":["e1","e2"]},"action":{"text":"Do not carry out works, leave trenches or pits open, or bring in or store materials in the banned periods and zones without express permission.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Periods and zones are for example neighbourhood parties, markets, play streets and fairs; the City makes a yearly, non-exhaustive list of dates and streets that may change during the year.","evidenceIds":["e3","e4","e5"]},{"text":"On breach, the City may stop the works immediately and require the utility company or client to restore or secure the site zone; if this is not done within the term the City sets, the City may have it done ex officio and charge the costs (including administrative and staff costs) to the client or utility company.","evidenceIds":["e8","e10"]}],"exceptions":[{"text":"Urgent works are excepted.","evidenceIds":["e2"]},{"text":"The ban does not apply if the period or zone was not yet known and communicated when the signalling permit was granted or, for works under the annual signalling licence ('jaarvergunning voor signalisatie'), when the work was notified; securing the site can still always be imposed.","evidenceIds":["e6","e7","e11"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see office-entered Ghent blackout dates for a site's street; Flie does not import the City's list or GIPOD data.","The notification branch of the exception concerns works under the annual signalling licence; chapter III (annual authorisation for certain utility and infrastructure works and signalling) enters into force on a date the college sets (art. 69), which is not archived, and whether chapter III is the scheme art. 23 means by 'jaarvergunning voor signalisatie' was not verified.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3), the breach consequence states 'within the term the City sets' and the utility company or client as cost debtor, and the notification branch of the exception is limited to works under the annual signalling licence.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e9"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), whose start the college sets and which is not archived. The quoted Art. 23 is in chapter II. Its exception also mentions works under an annual signalling licence; that part can only take effect once such licences exist in Ghent. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eff50574-7e9a-459e-aaac-defb1baf0ce1

- inputSha256: `c5da26888e1d5ca29e864ffa8be2a3e389570f3d73fe592d296229caff0b965a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eff50574-7e9a-459e-aaac-defb1baf0ce1","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): for projects requiring large logistic movements, the possibility of transport over water must always be considered","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid\nvan transport over water overwogen worden."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Consider the possibility of transport over water.","evidenceIds":["e1"]},"conditions":[{"text":"The project requires large logistic movements.","evidenceIds":["e1"]}],"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The archived regulation uses 'large logistic movements' (grote logistieke bewegingen) only in this provision and does not define it; it does not say who must consider water transport or how the consideration is shown; that stays unknown. The client's proof for a water-bound site is recorded in lk-f438df9f-53d0-40df-a12a-7260e61dddcb.","For Flie: a planner could see the company's own note of this Ghent site-transport principle; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from lk-306e2eb3-3238-4099-8f24-a636c58d4a90, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined three separately amendable rules of art. 28 (higher road network, water transport for large logistic projects, the client's proof for a water-bound site) with different triggers or actors; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e5"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f

- inputSha256: `2dc7acd156878b79d697840666b0f6c40be51cbf8633228f8196fa6b809cc0b2`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (context), ghent-infrastructure-works-regulation-2021/p-b8372c142e7e0d48167e6889 (cited), ghent-infrastructure-works-regulation-2021/p-95bfec469df38ba967146870 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f","kind":"deadline","title":"Ghent NINF regulation, art. 17.3: works must start within one year after a positive answer of the City of Ghent; otherwise the utility company requests an extension or files a new request within the first year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"De werken moeten starten binnen een jaar na een positief antwoord***. Zo niet moet het nutsbedrijf\nbinnen het eerste jaar een verlenging vragen* of een nieuwe vraag* indienen."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"***“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt\nhet begrip “antwoord***/antwoordt***” in deze code gelezen als “overleg/treedt in overleg”."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company that received a positive answer to its works request.","evidenceIds":["e1"]},"action":{"text":"Start the works within one year of the positive answer, or request an extension or file a new request within that first year.","evidenceIds":["e1"]},"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *). For those utility companies, 'antwoord'/'antwoordt' (answer) is read as 'overleg'/'treedt in overleg' (consultation), so for them the City's answer is a consultation (art. 61, footnote ***).","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Within one year after the positive answer; the extension or new request is filed within the first year.","evidenceIds":["e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"quantities":[{"text":"One year.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-09","evidenceIds":["e3","e5"],"note":"Latest start among the parts this record states: the archived version of Art. 4.1.27 § 1 of the Flemish Energy Decree of 8 May 2009, valid from 9 April 2022, which the record quotes for the special reading for certain network operators. The Ghent rule itself applies from 1 April 2021 (Art. 69 of the Ghent regulation), probably with the same special reading, as its footnotes already name Art. 4.1.27. Later amendments of the Ghent regulation were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2

- inputSha256: `d59e53e2a1072b5e5447de9bbc07b549d4acca1824e00815d609ffa248720140`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (cited), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2","kind":"deadline","title":"Ghent NINF regulation, art. 26.2 (category 1 and 2 and specific works, Ghent partly derogating provision): before the works start, the utility company or client sends the City of Ghent a digital copy of the written information letter to residents","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal\neen kopie van deze brief ."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken\ntenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"26.2. Werken van categorie 1 en 2 en specifieke werken"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of category 1 and 2 and specific works in Ghent.","evidenceIds":["e1","e3"]},"action":{"text":"Send the City a digital copy of the residents' letter before the works start.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to category 1 and 2 and specific works (art. 26.2).","evidenceIds":["e3"]},{"text":"The copy is of the written information that art. 26.2 requires the utility company or client to give the residents in the immediate surroundings at least 48 hours before the start (lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Before the works start.","evidenceIds":["e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The text sets no specific consequence for a missing copy; whether the City's power to refuse or stop the works when the information duty is not fulfilled (Ghent supplementary provision; art. 26.4) reaches it is not stated.","Art. 66, § 3 (chapter III, whose commencement date is unknown) applies the information duty of art. 26.2 to works under an annual authorisation unless the college sets other conditions (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the digital copy of the residents' letter to the City). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e4"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01

- inputSha256: `d912fbc07789a382b9cc6d93fe202bf4e43aee8709899b60a6c053e07640a671`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-9686ff7dfaaaa365ccb4d8e0 (context), ghent-infrastructure-works-regulation-2021/p-e789c99e46220ebdef239407 (cited), ghent-infrastructure-works-regulation-2021/p-c55944d99c0b7c38eedc2d60 (context), ghent-infrastructure-works-regulation-2021/p-3e05c363d627b5bdc7cbe6f5 (context), ghent-infrastructure-works-regulation-2021/p-fd1ebce99557eb0c366984ec (cited), ghent-infrastructure-works-regulation-2021/p-c914d788249cf4d83bbac424 (cited), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), road-works-signalling-ministerial-decree-1999/p-531bee79f0e545f0f4cac297 (context), road-works-signalling-ministerial-decree-1999/p-f700156632f75ea2e42c9cdd (cited), road-works-signalling-ministerial-decree-1999/p-b9f54714fe083f514e858f07 (context), road-works-signalling-ministerial-decree-1999/p-395ec86b3b08b527bf0b65e8 (context), road-works-signalling-ministerial-decree-1999/p-60f4bf01e0b014bb43515700 (cited), road-works-signalling-ministerial-decree-1999/p-a6c26dea559ef1f11c046861 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01","kind":"threshold","title":"Ghent NINF regulation, section 8 (definitions, Ghent supplementary provision) and art. 57 (traffic hindrance, with Ghent interpretative note): the site zone (werfzone) is the planned occupation needed for the works, storage and passage of materials and site vehicles, and safe passage of pedestrians and cyclists; along it a step-free corridor free of site manoeuvres is provided, keeping at least 1.2 m clear for pedestrians and 1 m for cyclists (one direction) unless a wider passage is needed; if not feasible the best alternative is studied beforehand in the permit application, and a diversion is allowed only if there is no other solution and with a permit; traffic hindrance includes occupying a lane or part of one requiring alternating priority or temporary lights, changing one-way traffic, closing a street, setting a diversion, and an insufficient passage for pedestrians and cyclists; the ministerial decree of 7 May 1999, to which the regulation refers, requires wider corridors where users must leave the footway or cycle path (at least 1.50 m for one user category, 2 m shared, exceptionally 1 m)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e789c99e46220ebdef239407","quote":"’Werfzone’ wordt gedefinieerd als een zone die de plaats aangeeft van de geplande inname die nodig is voor de"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e789c99e46220ebdef239407","quote":"een corridor wordt voorzien. De corridor moet drempelloos zijn en volledig gevrijwaard van werfmanoeuvres."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e789c99e46220ebdef239407","quote":"minstens 1,2 meter vrije doorgang behouden en fietsers minstens 1 meter (enkele rijrichting). Als dit niet"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e789c99e46220ebdef239407","quote":"De definities zijn van toepassing voor zover deze in overeenstemming zijn met het GIPOD-decreet en"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"overeenkomstig het STOP-principe enkel als er geen andere oplossing is en enkel met de nodige vergunning."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"In deze code wordt onder verkeershinder verstaan:"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"o een deel van een rijstrook waardoor er een beurtelingse voorrangsregeling moet voorzien"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"b. het opheffen van eenrichtingsverkeer of het instellen van eenrichtingsverkeer (met omleiding);"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"besproken worden in kader van de vergunningsaanvraag. Een omleiding voor voetgangers en/of fietsers kan"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c914d788249cf4d83bbac424","quote":"c. het afsluiten van een straat waarvoor eventueel een omleiding moet ingesteld worden;"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c914d788249cf4d83bbac424","quote":"Als de doorgang niet voldoet, dan is dit een overtreding tegen de wegcode en wordt dit beschouwd"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c914d788249cf4d83bbac424","quote":"Voor voetgangers en fietsers moet steeds doorgang voorzien worden zoals bepaald in het M.B."},{"id":"e14","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van :"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;"},{"id":"e16","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m."},{"id":"e17","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-60f4bf01e0b014bb43515700","quote":"5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen om het trottoir of fietspad te verlaten, zonder op de rijbaan te komen."}],"actor":{"text":"Clients and contractors setting up a site zone for utility or infrastructure works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Provide a safe, step-free corridor of minimum width along the site zone; treat the listed situations as traffic hindrance.","evidenceIds":["e2","e3","e6"]},"conditions":[{"text":"The Ghent definitions apply in so far as they are consistent with the GIPOD decree, its implementing decrees and other higher rules.","evidenceIds":["e4"]},{"text":"The site zone covers the planned occupation for the ground works or works, storage or passage of material, site vehicles and equipment, and safe passage of pedestrians and cyclists.","evidenceIds":["e1"]},{"text":"If the minimum width is not feasible, the best possible alternative is studied spatially and traffic-wise beforehand and discussed in the permit application; a diversion for pedestrians or cyclists is possible only if there is no other solution and with the necessary permit.","evidenceIds":["e9","e5"]},{"text":"Traffic hindrance includes occupying a lane or a part of a lane that requires alternating priority or temporary traffic lights, lifting or introducing one-way traffic, closing a street and setting up a diversion.","evidenceIds":["e6","e7","e8","e10"]},{"text":"A passage for pedestrians and cyclists that does not meet the ministerial decree of 7 May 1999 on signalling of works is an offence against the highway code and counts as traffic hindrance.","evidenceIds":["e11"]},{"text":"The regulation also requires passage for pedestrians and cyclists as set in the ministerial decree of 7 May 1999; where works force pedestrians, cyclists and moped riders off the footway or cycle path (onto the carriageway for second- and third-category works, or off it without reaching the carriageway for fourth-category works), that decree requires a corridor of at least 1.50 m for one category of users and at least 2 m where they share it, reducible to 1 m only in exceptional circumstances where the site does not allow more.","evidenceIds":["e13","e14","e15","e16","e17"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e12"]}],"quantities":[{"text":"At least 1.2 m clear passage for pedestrians and 1 m for cyclists (one direction), unless a wider passage is needed.","evidenceIds":["e3"]},{"text":"Ministerial decree of 7 May 1999: at least 1.50 m (one user category) or 2 m (shared), exceptionally 1 m.","evidenceIds":["e15","e16"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The Ghent definitions apply in so far as they agree with the GIPOD decree and higher rules, as the regulation itself says.","For Flie: documentation for planners; a site layout note could record the corridor widths the permit sets. Flie measures nothing on site.","Follow-up 2026-12-10: the ministerial decree of 7 May 1999 (`road-works-signalling-ministerial-decree-1999`) is now cited. Its corridor widths (1.50 m, 2 m, exceptionally 1 m) and Ghent's minimums (1.2 m pedestrians, 1 m cyclists) are both minimums, and the Ghent text itself defers to that decree and to higher rules, so they are not a conflict between legal sources: a corridor meets both by taking the larger width that applies. The widths change no Flie behaviour (Flie measures nothing), so nothing is recorded in the open-question register. The decree's art. 3.2.3 (second category) and 4.2.3 (third category) state the same widths; art. 2 (first category) requires at least 1.00 m.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from road-works-signalling-ministerial-decree-1999 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e12"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. The quoted Arts. 3 and 5 of the Ministerial Decree of 7 May 1999 are older: under its Art. 13 they started in the fifth month after publication on 21 May 1999, and the archived text shows no later change for Flanders. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f438df9f-53d0-40df-a12a-7260e61dddcb

- inputSha256: `ca2319b900fae1b53509ceccaa566d72f0fe7cff0d2a87a11cf94c9b37d90314`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f438df9f-53d0-40df-a12a-7260e61dddcb","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): for a water-bound site, the client (opdrachtgever) shows the factual impossibility of water transport (or site set-up)","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Als het om een watergebonden werf gaat, toont de opdrachtgever\nde feitelijke onmogelijkheid van watertransport (of werfinrichting) aan."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client (opdrachtgever) of the works; art. 28 states the site-transport principles, of which this is one.","evidenceIds":["e1","e2"]},"action":{"text":"Show the factual impossibility of water transport (or site set-up).","evidenceIds":["e1"]},"conditions":[{"text":"The site is a water-bound site (watergebonden werf).","evidenceIds":["e1"]}],"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The archived regulation uses 'water-bound site' (watergebonden werf) only in this provision and does not define it, nor does it say to whom, when or in what form the impossibility is shown; that stays unknown.","For Flie: a planner could see the company's own note of this Ghent proof requirement on a site; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from lk-306e2eb3-3238-4099-8f24-a636c58d4a90, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined three separately amendable rules of art. 28 (higher road network, water transport for large logistic projects, the client's proof for a water-bound site) with different triggers or actors; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e5"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-fc5dd063-d789-4b5c-b158-268183d4bd48

- inputSha256: `6d857c64c9885c9f56295011f4fe5f3cfc06dc5bdc3a02a9e62d3d885da48c9a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (context), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (cited), ghent-infrastructure-works-regulation-2021/p-62a490f95b10d816b2de4e54 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc5dd063-d789-4b5c-b158-268183d4bd48","kind":"obligation","title":"Ghent NINF regulation, art. 39.1: in unpaved or semi-paved verges, a founded edge strip at least 30 cm wide, supported at the outer edge and at the same level as the verge, is laid around the cover","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"In onverharde of halfverharde bermen wordt rond het deksel een gefundeerde randstrook van\nminimaal 30 cm breed, gestut aan de buitenrand, en op hetzelfde niveau van de berm aangebracht."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The text is passive; it concerns whoever carries out the works in the Ghent public domain (the client and its contractor).","evidenceIds":["e1"]},"action":{"text":"Lay a founded edge strip around the cover.","evidenceIds":["e1"]},"conditions":[{"text":"In unpaved or semi-paved verges; the strip is at least 30 cm wide, supported at the outer edge and at the same level as the verge.","evidenceIds":["e1"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e2"]}],"quantities":[{"text":"Edge strip at least 30 cm wide.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e2"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f

- inputSha256: `1e6fd131b7ccc5f6ac00562b42cb07c9de04df509d2417adba09294c36a98e2f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): site routes are kept as clean as possible, among other things by covering loads that can cause much dust, in accordance with art. 45 of the royal decree of 1 December 1975","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen\ngeven, conform artikel 45 van het KB van 1/12/1975."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Keep site routes as clean as possible, among other things by covering loads that can cause much dust.","evidenceIds":["e1"]},"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The rule refers to art. 45 of the royal decree of 1 December 1975 (road traffic regulation, archived as road-code-1975, which has regional versions of art. 45); that article was not analysed for this record and its content is not stated here.","Art. 28 also states a principle on loading and unloading on the carriageway (sufficient and safe passage for pedestrians and cyclists), which is not part of this record.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from the compound record lk-65b93859-8a85-4a37-b0c0-25dec156da2b, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 28 and 29 with different triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e5"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-1d190250-d87d-41f2-bc63-dd76a56889ab

- inputSha256: `671909de5c1d165543158f32d421b23f95eb72a39b03e42a538e7c3c9f555ff8`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-aeb6d04c65ad11b38b53632e (context), ghent-parking-annual-permit-regulation-2018/p-87a61582ff0d70f3d32f8146 (cited), ghent-parking-annual-permit-regulation-2018/p-db8ea65cd61397884b8ef613 (context), ghent-parking-annual-permit-regulation-2018/p-eace0a80a4f7287264615d4e (context), ghent-parking-annual-permit-regulation-2018/p-6c0735a29dc751647be276d3 (cited), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context), ghent-parking-annual-permit-regulation-2018/p-f8b481a49099b23e3bf852b0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1d190250-d87d-41f2-bc63-dd76a56889ab","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, § 8 and art. 7, § 4: the holder takes all reasonable measures to prevent damage to the public road and public domain, reports existing damage in writing before using the authorisation, and damage caused by its use can always be recovered from the holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-87a61582ff0d70f3d32f8146","quote":"§ 8. De houder van de jaartoelating neemt alle redelijke maatregelen ter voorkoming van schade\naan de openbare weg of aan het openbaar domein en aanhorigheden. Reeds aanwezige schade\nmoet vóór het gebruik van de jaartoelating schriftelijk gemeld worden."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-6c0735a29dc751647be276d3","quote":"§ 4. Schade aan de openbare weg, het openbaar domein of aanhorigheden, ten gevolge van het\ngebruik van een jaartoelating, kan steeds verhaald worden op de houder ervan."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-f8b481a49099b23e3bf852b0","quote":"Dit reglement treedt in werking op 1 januari 2019."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Takes all reasonable measures to prevent damage to the public road or the public domain and its appurtenances, and reports damage already present in writing. Consequence (art. 7, § 4): damage to the public road, public domain or appurtenances resulting from use of the authorisation can always be recovered from the holder.","evidenceIds":["e1","e2"]},"timing":[{"text":"Existing damage is reported before the authorisation is used.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","To whom the written report of existing damage is addressed is not stated in § 8.","Art. 5, § 9 adds that the City of Ghent can in no way be held liable for the use or misuse of annual authorisations or for damage the holder or third parties suffer from them.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3), the art. 7, § 4 recovery of damage is stated as a consequence in the action instead of as a condition of the art. 5, § 8 duty.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Art. 9 of the Ghent regulation on the annual authorisation for temporary occupation of parking places: in force from 1 January 2019. Art. 8 has a transitional rule for authorisations issued or renewed in 2018. The archived copy shows no amendment; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2dfcab48-a869-41a8-a859-2ad206e4be8b

- inputSha256: `fa43e79da0bb61427a42516ebab2ed7fc4fd680f5e0b4caa800858953c94d753`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-ded2717da3a1b1fafbbc20d8 (cited), ghent-parking-annual-permit-regulation-2018/p-b37bdc293b80726901d7c6b1 (cited), ghent-parking-annual-permit-regulation-2018/p-387b9ebd7903c0e80a923e3c (cited), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (context), ghent-parking-annual-permit-regulation-2018/p-b078f69a9b0a86064b2ad01e (context), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context), ghent-parking-annual-permit-regulation-2018/p-f8b481a49099b23e3bf852b0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2dfcab48-a869-41a8-a859-2ad206e4be8b","kind":"exception","title":"Ghent parking annual authorisation (2018), art. 4, § 3: an application may be refused if the company does not meet the conditions or made false or misleading statements; a renewal may also be refused for fewer than 50 notifications a year, fraud or other abuse, or repeated breaches of the conditions of use; after such a refusal the company or its legal successor cannot apply for the next calendar year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b37bdc293b80726901d7c6b1","quote":"§ 3. De aanvraag voor het bekomen van een jaartoelating kan geweigerd worden wanneer de\nonderneming niet beantwoordt aan de voorwaarden van dit reglement, of dienaangaande\nvalse of misleidende verklaringen heeft afgelegd."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b37bdc293b80726901d7c6b1","quote":"De aanvraag voor het verlengen van een jaartoelating kan geweigerd worden in de volgende\ngevallen:\n Vaststelling dat de onderneming niet meer beantwoordt aan de voorwaarden van dit\nreglement, of dienaangaande valse of misleidende verklaringen heeft afgelegd;\n Vaststelling dat de onderneming op jaarbasis minder dan 50 meldingen deed conform"},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-387b9ebd7903c0e80a923e3c","quote":"artikel 5,§3;\n Fraude of ander misbruik bij toepassing van de jaartoelating;\n Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.\nBij weigering in een van de hierboven beschreven gevallen, kan de onderneming of haar\nrechtsopvolger geen nieuwe aanvraag indienen voor het eerstvolgende kalenderjaar."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-ded2717da3a1b1fafbbc20d8","quote":"Bij de beoordeling van een verlengingsaanvraag wordt ook rekening gehouden met de naleving\nvan de voorwaarden in de voorbije periode, met inbegrip van het aantal meldingen zoals\nbedoeld in artikel 5,§3 van dit reglement."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-f8b481a49099b23e3bf852b0","quote":"Dit reglement treedt in werking op 1 januari 2019."}],"actor":{"text":"The college of mayor and aldermen (on the competent service's advice) deciding on an application or renewal.","evidenceIds":["e1","e4"]},"action":{"text":"May refuse a new authorisation where the company does not meet the conditions or made false or misleading statements, and a renewal for the same reasons or where the company made fewer than 50 notifications a year, committed fraud or other abuse, or repeatedly breached the conditions of use.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A renewal assessment also considers compliance in the past period, including the number of notifications under art. 5, § 3.","evidenceIds":["e4"]}],"timing":[{"text":"After refusal on one of these grounds, no new application for the next calendar year by the company or its legal successor.","evidenceIds":["e3"]}],"quantities":[{"text":"Fewer than 50 notifications a year is a refusal ground for renewal.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The bar on a new application for the next calendar year follows the list of renewal refusal grounds ('Bij weigering in een van de hierboven beschreven gevallen'); whether it also follows refusal of a first application under the first sentence of art. 4, § 3 is not explicit in the text. Art. 7, § 3 sets the same next-year bar after revocation of the authorisation for fraud, other abuse or repeated breaches.","LR5 improvement 2026-12-24: after claude-w25-rev-a (package lp-140d320578580442b110a2e3), added the limitation on the scope of the next-year bar and the related art. 7, § 3.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e5"],"note":"Art. 9 of the Ghent regulation on the annual authorisation for temporary occupation of parking places: in force from 1 January 2019. Art. 8 has a transitional rule for authorisations issued or renewed in 2018. The archived copy shows no amendment; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-a82c3bf9e1480eeaedcb3d04 (cited by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d)

```text
Artikel 17. Vraag* voor werken
Interpretatieve nota Stad Gent
De Stad Gent hanteert in het kader van de beslissing over de vraag voor werken, zoals bedoeld in de Code, ook
de termen ‘reservatievergunning’ of ’domeintoelating’. Het gaat dan over de beslissing van het college van
burgemeester en schepenen over de vraag om op het openbaar domein van de Stad Gent, in een bepaalde
periode, bepaalde nuts- of infrastructuurwerken te mogen uitvoeren. Afhankelijk van deze beslissing, kunnen de
werken vervolgens concreet ingepland worden en zal de uitvoerder de nodige
signalisatie/uitvoeringsvergunning aanvragen of eventueel gebruik maken van een jaartoelating, voor zover het
NINF-reglement dit toelaat.
De bevoegde dienst is de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte (IPR).
Aanvullende bepaling Stad Gent
De Stad Gent past het systeem van de gebundelde digitale aanvraag toe. Hierbij dient maximaal gestreefd te
worden naar synergie en coördinatie tussen verschillende nuts- en/of infrastructuurwerken. De redenen van een
vastgesteld gebrek aan synergie en coördinatie zijn op eenvoudig verzoek te motiveren door de betrokken
partij(en).
Onverminderd de ter zake geldende rechten en verplichtingen voor nutsmaatschappijen, behoudt de Stad Gent
zich in het kader van het NINF-reglement en het minderhinder-beleid het recht voor om specifieke voorwaarden
Reglement over infrastructuur- en nutswerken in Gent - pag 16 van 56
verbinden aan de domeintoelating/reservatievergunning, alsook om te weigeren of bepalen dat de
aangevraagde werken in een bepaalde periode worden uitgevoerd.
```

### ghent-infrastructure-works-regulation-2021 p-658c9df2648bbe28862d33cc (cited by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d)

```text
Vooraleer onderstaande werken uit te voeren op het openbaar domein of aan gemeentelijke
infrastructuur legt het nutsbedrijf de uitvoering van de werken voor aan de Stad Gent:
• Categorie 1 (inclusief overkoppelingen)
• Categorie 2 (inclusief overkoppelingen)
• Specifiek werk
De inhoud van de vraag* is beschreven in art. 19.
Er bestaan 2 systemen om een vraag* in te dienen: 1) ‘gebundelde digitale vraag*’ of 2) ‘individuele
vraag*’’. Elke gemeente kiest één van beide systemen
Het systeem van de ‘gebundelde digitale vraag*’ kan ingaan voor steden en gemeenten die voor dit
systeem kiezen.
17.1. Gebundelde digitale vraag*
De opdrachtgever dient de vraag* digitaal (bijvoorbeeld per mail) in ten vroegste na het verstrijken
van de antwoordtermijn (tien werkdagen – art.13.2) voor de synergie-aanvraag in GIPOD.
Als er andere opdrachtgevers positief reageerden op de synergie-aanvraag, dan dienen de
opdrachtgevers de vraag* digitaal en gebundeld in. De verschillende vragen* van elke opdrachtgever
in het synergiewerk worden in één bundel aan de Stad Gent overgemaakt.
De Stad Gent antwoordt*** ten laatste binnen 6 weken vanaf de dag waarop de vraag* werd
ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om
andere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de
gemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke
```

### ghent-infrastructure-works-regulation-2021 p-2c80f4f87d67fad0f638b61c (cited by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd)

```text
termijnen en ze meldt dit binnen de 6 weken.
De Stad Gent geeft op een gebundelde vraag* een antwoord*** dat ze bezorgt aan elke
opdrachtgever die meegaat in het synergie-werk.
Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact
op met de Stad Gent om in onderling overleg te beslissen over de startdatum**.
Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en
III.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo
kort mogelijk.
17.2. Individuele vraag*
Elke opdrachtgever dient de vraag* digitaal (of op papier als de Stad Gent dit vraagt) in zonder te
wachten op het resultaat van de synergie-aanvraag.
De Stad Gent antwoordt*** ten laatste binnen 2 maanden vanaf de dag waarop de vraag* werd
ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om
andere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de
gemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke
termijnen en ze meldt dit binnen de 6 weken.
Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact
op met de Stad Gent om in onderling overleg te beslissen over de startdatum**.
Reglement over infrastructuur- en nutswerken in Gent - pag 17 van 56
Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en
```

### ghent-infrastructure-works-regulation-2021 p-4109fff44837f8ca864f4dcd (cited by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
III.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo
kort mogelijk.
17.3. Afspraken die gelden voor beide systemen om vragen* voor werken in te dienen
Bij onvolledige vragen* (niet alles is ingediend zoals beschreven in art. 19) meldt de Stad Gent dit zo
snel mogelijk (streeftermijn is 2 weken). De beoordelingstermijn start pas als de vraag* vervolledigd
is.
In haar antwoord*** vermeldt de Stad Gent de coördinaten van haar contactpersoon en kan de Stad
Gent onder meer opnemen:
1. Een beoordeling of het werk al dan niet in een sperperiode valt en of het dus al dan niet mag
uitgevoerd worden (volgens art. 5)
2. Een tijdsvenster voor de uitvoering van de werken. Dit tijdsvenster en het tijdsvenster in de
signalisatievergunning (zodra gekend) worden op elkaar afgestemd.
3. Bijzondere voorwaarden voor de uitvoering van de werken voor zover bijzondere omstandigheden
dit vereisen.
4. Een tijdelijk verbod voor uitvoering van werken indien de uitvoering van het werk wordt gevraagd
in een periode of zone van de lijst die de Stad Gent hiervoor jaarlijks opmaakt (art. 23). Alle
antwoorden*** op de vraag* voor werken zijn onder voorbehoud van andere werken of periodes
of zones op deze lijst.
5. Afspraken rond de fasering van de werken
6. Specifieke voorwaarden inzake start van de werken
```

### ghent-infrastructure-works-regulation-2021 p-64a74abaa1357db01a8d1188 (context by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d)

```text
Artikel 16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan de Stad
Gent als (mede)opdrachtgever
Bij werken andere dan nutswerken met een andere instantie dan de Stad Gent als
(mede)opdrachtgever (De Lijn, Aquafin, rioolbeheerder, …) wordt een van de instanties aangesteld
als bouwheer. In regel trekt de bouwheer de coördinatie en studie. Art. 15 is van toepassing waarbij
de vermelding “de Stad Gent” moet vervangen worden door bouwheer. Tenzij anders geldende
afspraken werden gemaakt.
De nutsbedrijven worden in kennis gesteld van bepalingen in de samenwerkingsovereenkomst die
hierop zouden afwijken.
Afdeling 3. Vraag* voor werken, algemene toelating voor werken en melding van
werken
```

### ghent-infrastructure-works-regulation-2021 p-706c9ad9c6a09b1497361087 (context by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
kabels en leidingen (KLIP-decreet), Inforum 228349
K.B. 25.01.2001 betreffende de tijdelijke of mobiele bouwplaatsen, Inforum 167859
M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare
weg, Inforum 151617
Wet 04.08.1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, Inforum
103512
Wet 21.03.1991 betreffende de hervorming van sommige economische overheidsbedrijven, Inforum
13570, artikel 97 en volgende
K.B. 21.09.1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij
het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere
producten door middel van leidingen, Inforum 207046.
Wet 12.04.1965 betreffende het vervoer van gasachtige producten en andere door middel van
leidingen, Inforum 27510
Wet 06.04.1960 betreffende de uitvoering van bouwwerken, Inforum 299757
Wet 17.01.1938 tot regeling van het gebruik door de openbare besturen, de verenigingen van
gemeenten en concessiehouders van openbare diensten of van diensten van openbaar nut, van de
openbare domeinen van de Staat, van de provinciën en van de gemeenten, voor het aanleggen en
het onderhouden van leidingen en inzonderheid van gas- en waterleidingen, Inforum 27492
Wet 10.03.1925 op de elektriciteitsvoorziening, Inforum 27439
```

### ghent-infrastructure-works-regulation-2021 p-26deffcd2207b7c4970d34f8 (cited by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
Artikel 61. Voetnoten – relevante wetgeving met nood tot duiding
*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van
08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden
de begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”.
**“Bij gebreke aan een beslissing in onderling overleg binnen een redelijke termijn, hebben de
nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van 08.05.2009
(Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) alsnog de
mogelijkheid om de datum waarop de aangekondigde werken zullen starten over te maken aan de
Reglement over infrastructuur- en nutswerken in Gent - pag 48 van 56
Stad Gent. Bij de bepaling van deze startdatum trachten zij zoveel als mogelijk rekening te houden
met de verzuchtingen van de Stad Gent.”
***“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van
08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt
het begrip “antwoord***/antwoordt***” in deze code gelezen als “overleg/treedt in overleg”.
**** Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van
08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt dit
```

### ghent-infrastructure-works-regulation-2021 p-c58db03dfcea82ce068862cb (context by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
artikel 18.1 gelezen als volgt:
Om werken categorie 3 of dringende werken te mogen uitvoeren op het openbaar domein, beschikt
het nutsbedrijf over een algemene toelating**** voor dergelijke werken van de Stad Gent.
```

### flemish-energy-decree-2009 p-4b3641c70424770fe35bb2d6 (context by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
Met uitzondering van de uitoefening van de rechten, vermeld in artikel 4.1.23, § 3/1, kan de uitoefening door de netbeheerder van de rechten, vermeld in artikel 4.1.23, de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht, als vermeld in het eerste lid, wil uitoefenen, dan moet de netbeheerder de ondergrondse lijnen of leidingen, de bovengrondse lijnen en de steunen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen, voor zover deze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken netbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de betrokken netbeheerder.
De betrokken netbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (cited by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (context by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-d95602e9-88c4-40d0-b289-8cebcf422c42, lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-df0fb080-caac-4dc9-ad18-efe9bd944609, lk-e19297b9-7290-4f18-b457-4e589bbb9d3d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68, lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2, lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01, lk-f438df9f-53d0-40df-a12a-7260e61dddcb, lk-fc5dd063-d789-4b5c-b158-268183d4bd48, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-d95602e9-88c4-40d0-b289-8cebcf422c42, lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-df0fb080-caac-4dc9-ad18-efe9bd944609, lk-e19297b9-7290-4f18-b457-4e589bbb9d3d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68, lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2, lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01, lk-f438df9f-53d0-40df-a12a-7260e61dddcb, lk-fc5dd063-d789-4b5c-b158-268183d4bd48, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-d95602e9-88c4-40d0-b289-8cebcf422c42, lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-df0fb080-caac-4dc9-ad18-efe9bd944609, lk-e19297b9-7290-4f18-b457-4e589bbb9d3d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68, lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2, lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01, lk-f438df9f-53d0-40df-a12a-7260e61dddcb, lk-fc5dd063-d789-4b5c-b158-268183d4bd48, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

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

### ghent-infrastructure-works-regulation-2021 p-171393f550d1f238da220974 (context by lk-d95602e9-88c4-40d0-b289-8cebcf422c42)

```text
Artikel 31. Keuringen en beproevingen
Nutsbedrijven / opdrachtgevers moeten een systematiek hebben om alle werken van hun aannemers
in het openbaar domein steekproefsgewijs te controleren door middel van verdichtingsproeven. De
Stad Gent kan die systematiek opvragen en indien daar aanleiding toe is in overleg bijsturen.
De Stad Gent moet het toepassen van de systematiek steeds kunnen controleren onder meer met
beschikbare resultaten van proeven.
Als de Stad Gent dit vraagt voor werken van categorie 1 en 2 en specifieke werken die per
uitzondering worden toegestaan in de waarborgperiode en sperperiode van werken met nieuwe
bovenbouw, dan voert de opdrachtgever alle proeven zoals opgenomen in het SB 250 uit, op eigen
kosten. De opdrachtgever moet de Stad Gent uitnodigen voor proeven op werken zoals beschreven
in deze alinea.
De Stad Gent kan vragen om uitgenodigd te worden bij proeven op bepaalde werken. De
opdrachtgever kan hierop ingaan.
De Stad Gent kan beslissen om in eigen opdracht extra beproevingen te doen. Dan is de kost voor de
Stad Gent, tenzij de proef slecht herstel aan het licht brengt. In dat laatste geval is de kost voor de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-b1791cc18234c0bde984bcc9 (cited by lk-d95602e9-88c4-40d0-b289-8cebcf422c42)

```text
Artikel 32. Boringen
Boringen in langsrichting kunnen enkel worden toegestaan mits de Stad Gent toestemming geeft.
Pneumatische boringen zijn ten allen tijde verboden voor werken in het openbaar domein, tenzij in
uitzonderlijke omstandigheden, na onderling overleg en mits risico-analyse van de bouwheer.
```

### ghent-infrastructure-works-regulation-2021 p-7dc7c2dcf124da8d3150385f (context by lk-d95602e9-88c4-40d0-b289-8cebcf422c42)

```text
Artikel 33. Definitief buiten dienst gestelde leidingen
In het geval van werken met de Stad Gent als bouwheer of medeopdrachtgever voorziet de betrokken
kabel- en leidingbeheerder om alle bij de studiefase gekende definitief buiten dienst gestelde
leidingen, die door de werkzaamheden zichtbaar worden in een gegraven sleuf of ander grondwerk
van de geplande werken van de bouwheer of medeopdrachtgever te verwijderen. Dit geldt ook voor
Reglement over infrastructuur- en nutswerken in Gent - pag 31 van 56
loutere nutswerken met louter nutsbedrijven als opdrachtgever als door het verwijderen het
uitwijken naar de rijweg kan vermeden worden.
Het knippen en verwijderen gebeurt steeds in opdracht en op kosten van de betrokken kabel- en
leidingbeheerder.
Tijdens de uitvoering van de werken wordt nagegaan of de verwijdering effectief kan plaatsvinden.
Bijvoorbeeld: als een leiding vrijkomt omdat andere leidingen verplaatst moeten worden, dan kan
verwijdering wel. Als er echter leidingen louter en alleen verplaatst moeten worden om een definitief
buitendienst gestelde leiding te verwijderen, dan geldt deze regeling niet. Er kunnen specifieke
afspraken over gemaakt worden.
Dit geldt ook voor recent definitief buitendienst gestelde leidingen die vrij komen te liggen als er
omwille van het werk nog eens gegraven moet worden.
Ingeval van de aanwezigheid van leidingen waarvan de beheerder niet gekend is en indien deze
leidingen de werken hindert, dan nodigt de uitvoerder van de werken en de opdrachtgever van het
werk alle leidingenbeheerders die geregistreerd zijn in KLIP en KLIM in de werkzone uit om ten laatste
```

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (context by lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2)

```text
Artikel 26. Informatieplicht naar de bewoners
Aanvullende bepaling Stad Gent
Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en
infrastructuurwerken, de concrete omvang en de duur (begin- en einddatum) van de hinder, eventuele
omleidingen voor verschillende vervoersmodi, eventuele maatregelen en afspraken rond afvalinzameling,
belevering, … en de contactgegevens (naam, mail, telefoon) van de opdrachtgever/piloot, de uitvoerder
(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie.
Een bijkomende bewonersbrief moet bedeeld worden bij koppelingen, huisaansluitingen en andere werken die
tot dezelfde vergunde aanleg of project behoren maar in een latere fase volgen en daardoor als nieuwe werken
geïnterpreteerd kunnen worden.
Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de
bewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden..
Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-
voorzieningen, dan wel het vergund gebruik van aanpalend openbaar domein voor terrassen, uitstallingen e.d.
of bij werken die gepaard gaan met een onderbreking van de toelevering van nutsvoorzieningen, moet ten
laatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters
om de best mogelijke aanpak te bespreken
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
```

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2)

```text
Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of
project, gelden aangepaste regels.
De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is.
26.1. Algemene principes inzake communicatie met de bewoners
De Stad Gent en de nutsbedrijven / de opdrachtgevers streven ernaar om de burger, de
handelszaken, de bedrijven, … tijdig te informeren over de geplande werken via alle beschikbare
kanalen zodat deze zich maximaal kunnen voorbereiden op de voorziene hinder.
De opdrachtgever maakt voldoende afspraken over toegankelijkheid en beleveringen o.a. met de
handelaren.
26.2. Werken van categorie 1 en 2 en specifieke werken
Deels afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 26 van 56
De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde
termijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent.
Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken
tenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:
• Naam van de opdrachtgever(s)
• Beschrijving van de werken (inclusief indien van toepassing: overkoppelingen, informatie (dit mag
algemeen zijn) over tijdelijk en definitief herstel)
• Plaats
```

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (cited by lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2)

```text
• Vermoedelijke startdatum
• Uitvoeringstermijn
• Vermoedelijke hinder – standaard beschrijving mag
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Contact van de werfverantwoordelijke (minstens een telefoonnummer)
• Melding dat het telefoonnummer voor vragen over de werfsignalisatie terug te vinden is op een
bord langs de werf
• Fasering van de werken (standaard beschrijving mag)
• De specifieke afspraken met de diensten voor afvalinzameling (indien dit nodig is door de omvang
of door de aard van de werken)
Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal
een kopie van deze brief .
Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de
opdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn.
Elke opdrachtgever neemt het initiatief voor de informatieverstrekking over haar eigen werken,
behalve als tijdens het voorafgaandelijk overleg de Stad Gent hierover anders oordeelt. Als de Stad
Gent meer uitgebreide communicatie-initiatieven wenst te nemen, dan gebeurt dit in samenwerking
met de nutsbedrijven/ andere opdrachtgevers.
Aanzienlijke verlenging van de duurtijd van de werken of veranderingen in de fasering worden met
de Stad Gent besproken (volgens art. 41) en worden in overleg met de Stad Gent gemeld aan de
```

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (cited by lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2)

```text
inwoners.
26.3. Werken van categorie 3 en dringende werken
Deels afwijkende bepaling Stad Gent
Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in
Hoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating.
Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang
tot handels- en horecazaken, bedrijven of gemeenschapsvoorzieningen, dan wel het vergund gebruik van
aanpalend openbaar domein voor terrassen, uitstallingen e.d. of bij werken die gepaard gaan met een
onderbreking van de toelevering van nutsvoorzieningen, moet ten laatste 5 kalenderdagen vóór de start van de
werken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken.
Reglement over infrastructuur- en nutswerken in Gent - pag 27 van 56
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld
worden aan de contactpersoon bij de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte
(IPR). Bij dringende werken met ernstige verkeershinder moet ook de politie onmiddellijk op de hoogte worden
gebracht.
Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de
opdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke
```

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c)

```text
einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk.
Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van
de panden in de directe omgeving van het werk met:
• Naam van de opdrachtgever
• Beschrijving van het werk (inclusief indien van toepassing: informatie (dit mag algemeen zijn) over
tijdelijk en definitief herstel)
• de uitvoeringstermijn
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Indien van toepassing: melding dat het telefoonnummer voor vragen over de werfsignalisatie
terug te vinden is op een bord langs de werf
26.4. Niet naleving informatieplicht
Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie
aan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen
of de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de
start van het werk dat de info geleverd moest worden volgens art. 24-26.
Tijdens de stilstand van de werken kan de Stad Gent minder hinder maatregelen opleggen of deze
ambtshalve treffen en de kosten (inclusief administratieve en personeelskosten) verhalen op de
opdrachtgever.
De Stad Gent kan tevens de opdrachtgever aanmanen om de infoborden langs de werf te plaatsen of
om de noodzakelijke informatie/melding van de start alsnog te bezorgen.
```

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-de8ffefa-90f8-4c80-a518-632270a82272)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-011d392986bdc83267611a47 (cited by lk-df0fb080-caac-4dc9-ad18-efe9bd944609)

```text
(zoals het degelijk vastmaken van verkeersborden, palen en voeten).
De vergunde signalisatie wordt tijdig, duidelijk zichtbaar maar ook steeds op de minst hinderlijke wijze
opgesteld, en mag geen belemmering vormen voor het veilig en vlot verkeer op de rijweg, voet- en fietspaden.
De borden worden op of tegen de parkeerstrook of op de berm geplaatst, niet op het voet- of fietspad. De
veiligheid voor voetgangers en fietsers moet altijd worden gegarandeerd. Voor de plaatsing van de borden kan
enkel worden afgeweken als er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het vlot
verkeer van voetgangers en fietsers zo min mogelijk in het gedrag komt.
Borden ‘fietsers afstappen’ zijn in principe niet toegestaan.
Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering
van hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te
voorzien.
Hierbij moet rekening gehouden worden met o.a. volgende maatregelen :
• de openbare veiligheid garanderen (onder meer signalisatie);
• ervoor zorgen dat de verkeersafwikkeling gebeurt door toepassen van het STOP-beginsel (art. 4,
al. 2, 1° Mobiliteitsdecreet) met specifieke aandacht voor de zwakke weggebruiker en onder meer
door uitvoering in verschillende fasen
• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten
permanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd
met een personenbruggetje voorzien van zijdelingse steunen;
• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers
```

### ghent-infrastructure-works-regulation-2021 p-11fb3f72bd9ff76763bc360c (cited by lk-df0fb080-caac-4dc9-ad18-efe9bd944609)

```text
(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de
openbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als
het voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het
voetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds.
• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch
onvermijdbaar. Tenzij anders werd overeengekomen met de Stad Gent en gecommuniceerd aan
de betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen
specifieke afspraken gemaakt worden over deze termijnen.
• Na het opbreken van de verharding en de aanleg van de nutsleidingen, volgen de aanvulling van
de sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal
openliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk
toelating voor heeft gegeven.
• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,
gelden volgende regels:
(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het
niveau van de bestrating en
(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de
sleuflengte bedragen. Bij het nog te herbestraten gedeelte brengt het (nuts)bedrijf / de
opdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken.
Reglement over infrastructuur- en nutswerken in Gent - pag 33 van 56
```

### ghent-infrastructure-works-regulation-2021 p-89bbb28ec197e9f88cdaf21e (context by lk-df0fb080-caac-4dc9-ad18-efe9bd944609)

```text
In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan
op deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij
overkoppelingen i.k.v. een werk kan op de bepaling over herbestrating een uitzondering worden
toegestaan.
De Stad Gent kan, voor zover gemotiveerd door specifieke omstandigheden, specifieke ‘minder
hinder’ voorwaarden en voorwaarden inzake toegankelijkheid opleggen in haar antwoord*** op de
vraag* voor een werk of in een signalisatievergunning of in haar toelating voor inname openbaar
domein.
34.2. Veiligheid van de werf
Interpretatieve nota Stad Gent
Onder het begrip veiligheid van de werf worden ook in- en uitrijbewegingen en andere manoeuvres op of langs
de werf, die de veiligheid in het gedrang kunnen brengen, verstaan.
De werkzaamheden worden uitgevoerd rekening houdend met de openbare veiligheid en met
respect voor de privé-eigendom. Het nutsbedrijf / de opdrachtgever schikt zich naar de wetgeving
voor de signalisatie van werken en hindernissen op de openbare weg en zorgt ervoor dat alle vereiste
veiligheidsbepalingen in acht worden genomen zoals beschreven in de reglementen en wettelijke
bepalingen.
Deze bepalingen zijn van toepassing op de volledige duurtijd van de werken van bij de aanvang tot
het einde van de werken, ongeacht de opdrachtgever / aannemer / uitvoerder en ongeacht eventueel
tijdelijke onderbrekingen van de effectieve werken.
```

### ghent-infrastructure-works-regulation-2021 p-6c1e0f77a7e8085b245b8288 (context by lk-df0fb080-caac-4dc9-ad18-efe9bd944609)

```text
Artikel 34. Veiligheid van de werf, minderhinder maatregelen en toegankelijkheid
34.1. Minderhindermaatregelen en toegankelijkheid
Aanvullende bepaling Stad Gent
De Stad Gent kan in het kader van haar minderhinder-beleid steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Terzake wordt o.m. ook verwezen naar de aanvullende en afwijkende bepalingen bij artikel 26 (Informatieplicht
naar de bewoners), artikel 28 (Algemene bepalingen bij de uitvoering van de werken) en artikel 29 (Uren voor
de uitvoering van de werken).
Bij het plaatsen van vergunde signalisatie zijn de volgende principes strikt na te leven.
De signalisatie moet vóór de aanvang van de inname volledig conform de verkeersreglementering geplaatst
worden en is onmiddellijk erna te verwijderen.
Parkeer(verbods)borden moeten ten laatste 48u vóór de aanvang van de inname geplaatst worden, d.i. de
uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op dat moment tussen de borden
geparkeerd staan. Deze kennisgeving moet steeds gebeuren via het daartoe bestemde e-formulier op de website
van de Stad Gent.
Reglement over infrastructuur- en nutswerken in Gent - pag 32 van 56
De data en uren op het blauwe onderbord van parkeer(verbods)borden zijn zodanig in te vullen dat
parkeerplaatsen niet langer dan noodzakelijk onttrokken worden aan het publiek gebruik, desgevallend
overeenkomstig de vergunning
De vergunninghouder neemt alle redelijke maatregelen ter voorkoming van misbruiken, ongevallen of hinder
```

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
De signalisatie aanvraag mag parallel ingediend worden met de vraag* voor het werk. Voor
signalisatieaanvragen waarvoor de urgentie wordt vermeld in de vraag*, houdt de Stad Gent de
beoordelingsperiode zo kort mogelijk.
De aanvraag vermeldt o.a. ook:
• De naam van de opdrachtgever
• Het dossiernummer van de opdrachtgever
• de naam van de verantwoordelijke voor de aangebrachte signalisatie; een telefoonnummer dat
24 uur op 24 en 7 dagen op 7 bereikbaar is
• De aannemer en zijn/haar werfleider en hun coördinaten (naam, adres, telefoonnummer en/of
GSM nummer).
• de werfzone op plan met aanduiding van de laad- en loszones (in het geval van werken van
categorie 1 en 2 en specifieke werken)
• de aanduiding van de stapelruimte op plan (in het geval van werken van categorie 1 en 2 en
specifieke werken)
• voorstel van afspraken met de relevante diensten als de huisvuilophaling, het openbaar vervoer
of de noodhulp niet meer kan verzekerd worden door de omvang of door de aard van de werken
• hoe de signalisatie rekening houdt met het STOP-beginsel (art. 4, al. 2, 1° Mobiliteitsdecreet) en
voldoende duidelijk is voor de zwakke weggebruikers
• omleidingssignalisatie indien van toepassing. De aanvraag doet hiervoor een voorstel.
• Voorstel van startdatum en duur van de werken
```

### ghent-infrastructure-works-regulation-2021 p-e0ec7cd47883800fdc3d6590 (cited by lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
In de signalisatievergunning voor werken kan de Stad Gent onder meer opnemen:
• specifieke 'minder hinder' voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden,
• Een tijdsvenster voor de uitvoering van werken. Dit tijdsvenster en het tijdsvenster in het
antwoord*** op de vraag* (van zodra gekend) worden op elkaar afgestemd.
• Bijzondere voorwaarden voor de uitvoering van de werken.
De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd
signalisatieplan en nadat andere vereiste goedkeuringen (antwoord*** op vraag* voor werken
(art.17), …) en meldingen zijn gebeurd.
De signalisatievergunningverlener (of de contactpersoon van de Stad Gent na overleg met de
vergunningverlener) kan bijkomende richtlijnen geven omwille van de veiligheid of mobiliteit. Zij
bezorgt deze schriftelijk aan de aannemer (en in voorkomend geval aan de vergunningverlener) en
de aannemer past de signalisatie onmiddellijk aan.
Tijdens de duur van de werken zorgt het nutsbedrijf / de opdrachtgever ervoor dat het aanspreekpunt
werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het
werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende
het signaleren van werken en verkeersbelemmeringen op de openbare weg).
Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen
werd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de
Reglement over infrastructuur- en nutswerken in Gent - pag 23 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28039aa2de438ee5a6885df8 (cited by lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals
bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de
melding door de Stad Gent of de politie. Als dit na 1 uur, respectievelijk 24 uur niet in orde werd
gebracht, dan kan de Stad Gent of de politie de ontbrekende signalisatie ambtshalve
plaatsen/verwijderen (eventueel door een gespecialiseerd bedrijf). Bij acute veiligheidsproblemen
kan de Stad Gent ook onmiddellijk ambtshalve optreden.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs
en kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-42ddf2911ac1140e0c8f1c06 (context by lk-e19297b9-7290-4f18-b457-4e589bbb9d3d, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

```text
Artikel 22. Jaarvergunning voor signalisatie
Afwijkende bepaling Stad Gent
Dit artikel is niet van toepassing in de Stad Gent. De jaarvergunning voor signalisatie wordt geregeld in
Hoofdstuk III van dit reglement(Jaartoelating voor bepaalde nuts- en infrastructuurswerken en signalisatie).
(…)
```

### ghent-infrastructure-works-regulation-2021 p-b8372c142e7e0d48167e6889 (cited by lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
7. Afspraken over het al dan niet gelijktijdig werken aan één of beide zijden (pare en onpare zijde)
van de straat
8. Voorwaarden over herstel over de volledige breedte indien dit vereist is volgens het SB 250 of in
het geval van werken in de sperperiode van 5 jaar (art 37.1).
9. Specifieke voorwaarden voor (tijdelijk) herstel als een specifieke situatie dit vereist
10. In het geval van bestaande specifieke materialen: afspraken over gespecialiseerd herstel
11. Specifieke technische bepalingen voortbouwend op het SB 250 als een specifieke situatie dit
vereist (art. 3 en art 37.1)
12. Specifieke ‘minder hinder’ voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden (art. 34.1)
13. Specifieke voorwaarden naar communicatie in overleg (zie art. 26)
14. De afspraak om uitgenodigd te worden op de werfvergaderingen van een werk
De werken moeten starten binnen een jaar na een positief antwoord***. Zo niet moet het nutsbedrijf
binnen het eerste jaar een verlenging vragen* of een nieuwe vraag* indienen.
Het nutsbedrijf meldt iedere wijziging t.o.v. de oorspronkelijke vraag* aan de Stad Gent. De Stad Gent
kan verplichten dat het nutsbedrijf een nieuwe vraag* moet indienen.
```

### ghent-infrastructure-works-regulation-2021 p-e0ae1eb4b1aa82a148163679 (cited by lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

```text
Artikel 23. Tijdelijk verbod voor uitvoering van werken in bepaalde perioden en zones
Behoudens uitdrukkelijke toelating van de Stad Gent of de politie is het verboden tijdens bepaalde
periodes in bepaalde zones werken (met uitzondering van dringende werken) uit te voeren, sleuven
en putten open te laten liggen en materialen aan te voeren of te stockeren. Dit kan bijvoorbeeld gaan
om evenementen zoals buurtfeesten, markten, speelstraten, foren en dergelijke meer.
Jaarlijks wordt een lijst met data en straten opgemaakt. Deze lijst is niet limitatief en kan in de loop
van het jaar aangepast worden. De Stad Gent geeft deze informatie bij voorkeur in in GIPOD.
Dit tijdelijk verbod geldt niet als de afgebakende periode of zone nog niet gekend was en niet
gecommuniceerd werd op het moment van de toekenning van de signalisatievergunning of op het
moment van de melding van een werk (voor werken die onder de jaarvergunning voor signalisatie
vallen). Het beveiligen van de werf (afsluiten sleuven en putten, veilige aanvoer en stockage van
materialen, …) kan de Stad Gent of de politie wel steeds opleggen.
Bij overtreding van dit tijdelijk verbod kan de Stad Gent de werken onmiddellijk laten stilleggen en
het nutsbedrijf/ de opdrachtgever verplichten om de werfzone te herstellen of te beveiligen. Als dit
niet gebeurt binnen de termijn die de Stad Gent oplegt, dan kan de Stad Gent dit ambtshalve laten
uitvoeren en de kosten (inclusief administratieve en personeelskosten) doorrekenen aan de
opdrachtgever/ het nutsbedrijf.
```

### ghent-infrastructure-works-regulation-2021 p-21bb3846f13cf40bf6396722 (context by lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

```text
Artikel 24. Melding van de start van de werken
Deels afwijkende bepaling Stad Gent
In afwachting van een adequate oplossing via GIPOD, behoudt de Stad Gent zich recht voor om een eigen
systeem en termijn toe te passen voor de melding van werken categorie 3. Het college van burgemeester en
schepenen kan hiervoor nadere regels vaststellen.
Bij de melding van start van de werken moet duidelijk aangegeven worden op welke manier de informatieplicht
van artikel 26 vervuld werd, tenzij dit reeds op voorhand is gebeurd. De Stad Gent kan de start van de werken
weigeren of werken stilleggen als de informatieplicht niet vervuld is.
Reglement over infrastructuur- en nutswerken in Gent - pag 24 van 56
Bij de melding van de start van de werken van categorie 1 en 2 en specifieke werken, wordt zoveel
als mogelijk gebruik gemaakt van GIPOD.
Het nutsbedrijf/ de opdrachtgever (andere dan de Stad Gent) of zijn/haar aangestelde bezorgt de
Stad Gent, ten laatste vijf werkdagen voor de aanvang van (synergie)werken van categorie 1 of 2 of
specifieke werken of een nieuwe fase binnen zo’n werk (indien melding van de start van de fases
gevraagd door de Stad Gent) een ingevuld meldingsblad volgens het model in art. 25. Zodra GIPOD
dit toelaat, worden deze gegevens ingegeven in GIPOD.
Als door de omvang of door de aard van de werken de diensten van het openbaar vervoer, de
huisvuilinzameling, de noodhulp (de politie, brandweer, ambulance) het risico lopen te worden
gehinderd of een wegomlegging noodzakelijk is, dan worden zij eveneens ten laatste vijf werkdagen
voor de aanvang van werken van categorie 1 of categorie 2 of specifieke werken of een nieuwe fase
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

```text
Artikel 28. Algemene bepalingen bij de uitvoering van de werken
Aanvullende bepaling Stad Gent
Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor
de uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):
domeintoelating/reservatievergunning, signalisatievergunning/uitvoeringsvergunning, jaartoelating. In het
kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden.
Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op
schoolfietsroutes.
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen, zoals nader bepaald onder artikel 29. Het werftransport maakt zoveel mogelijk gebruik
van het hoger wegennet. Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid
van transport over water overwogen worden. Als het om een watergebonden werf gaat, toont de opdrachtgever
de feitelijke onmogelijkheid van watertransport (of werfinrichting) aan.
Bij laad- en losbewegingen op de rijweg wordt steeds maximaal aandacht gegeven aan een voldoende en veilige
doorgang voor voetgangers en fietsers;
Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen
geven, conform artikel 45 van het KB van 1/12/1975.
De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert
```

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (context by lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

```text
alle bepalingen van deze code. Deze bepalingen uit de code worden zoveel als mogelijk afgestemd
met de ‘Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare
domein in Vlaanderen’.
Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders
afgesproken.
De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor
een werk gestipuleerde uitvoeringsmodaliteiten en voorwaarden.
Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt.
Reglement over infrastructuur- en nutswerken in Gent - pag 29 van 56
Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf.
De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de
domeinbeheerder, van derden, …) en houdt deze intact.
Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het
verleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar
en/of beheerder.
Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan
laat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,
vermeld op de aanduidingsplaat, indien het voor de uitvoering van de werken noodzakelijk was ze
tijdelijk te verwijderen. De omkaderingen (ook onderkaders) en straatpotten worden zodanig
geplaatst, dat een normale bediening van de toestellen gewaarborgd is. Ontmoet hij problemen met
```

### ghent-infrastructure-works-regulation-2021 p-95bfec469df38ba967146870 (context by lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
Artikel 18. Algemene toelating voor en melding van werken
Afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 18 van 56
Dit artikel is niet van toepassing in de Stad Gent. De algemene toelating voor werken en het melden van werken
wordt geregeld in Hoofdstuk III van dit reglement (Jaartoelating voor bepaalde nuts- en infrastructuurwerken
en signalisatie).
18.1. Algemene toelating voor werken ****
(…)
18.2. Melding van werken die onder de algemene toelating vallen
(…)
```

### ghent-infrastructure-works-regulation-2021 p-9686ff7dfaaaa365ccb4d8e0 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Artikel 48. Procedure in geval een nutsbedrijf / opdrachtgever in gebreke blijft bij de
klachtenbehandeling over werken in het openbaar domein
Aanvullende bepaling Stad Gent
Indien er m.b.t. de klachtenbehandeling structurele problemen vastgesteld worden, behoudt de Stad Gent zich
het recht voor om desnoods zonder consensus passende maatregelen te treffen (bvb. het weigeren van een
vergunning tot er voldoende garanties zijn).
De melding door de Stad Gent van een niet binnen de gestelde termijnen opgeloste klacht gebeurt
via e-mail of website en geldt als aanmaning.
Als de Stad Gent structurele problemen vaststelt bij de behandeling van klachten over werken in het
openbaar domen, dan contacteert zij de opdrachtgever en wordt hiervoor in consensus met de
opdrachtgever een oplossing gezocht. Meetbare doelen en vaste evaluatiemomenten kunnen
hiervoor afgesproken worden.
Afdeling 7. Inwerkingtreding
```

### ghent-infrastructure-works-regulation-2021 p-e789c99e46220ebdef239407 (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Artikel 49. Inwerkingtreding
Afwijkende bepaling Stad Gent
Dit artikel is niet van toepassing in de Stad Gent. De inwerkingtreding wordt bepaald in Hoofdstuk IV
(Slotbepalingen).
(…)
Afdeling 8. Definities
Interpretatieve nota Stad Gent
De definities zijn van toepassing voor zover deze in overeenstemming zijn met het GIPOD-decreet en
uitvoeringsbesluiten of andere hogere regelgeving.
Aanvullende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 42 van 56
’Werfzone’ wordt gedefinieerd als een zone die de plaats aangeeft van de geplande inname die nodig is voor de
uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen
en de veilige doorgang van voetgangers en fietsers.
De veilige doorgang voor fietsers en voetgangers impliceert dat er minimaal langs de afgebakende werfzone
een corridor wordt voorzien. De corridor moet drempelloos zijn en volledig gevrijwaard van werfmanoeuvres.
Tenzij een bredere doorgang vereist is (bvb. op drukke voetgangers- of fietsassen), moeten voetgangers
minstens 1,2 meter vrije doorgang behouden en fietsers minstens 1 meter (enkele rijrichting). Als dit niet
haalbaar is, moet het best mogelijke alternatief op voorhand ruimtelijk en verkeerstechnisch onderzocht en
besproken worden in kader van de vergunningsaanvraag. Een omleiding voor voetgangers en/of fietsers kan
```

### ghent-infrastructure-works-regulation-2021 p-c55944d99c0b7c38eedc2d60 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
overeenkomstig het STOP-principe enkel als er geen andere oplossing is en enkel met de nodige vergunning.
```

### ghent-infrastructure-works-regulation-2021 p-3e05c363d627b5bdc7cbe6f5 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Artikel 56. Synergie-aanvraag
Een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel
het creëren van een synergie. [art. 3 10° GIPODdecreet]
```

### ghent-infrastructure-works-regulation-2021 p-fd1ebce99557eb0c366984ec (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Artikel 57. Verkeershinder
Interpretatieve nota Stad Gent
Bij de beoordeling van verkeershinder moet maximaal rekening gehouden worden met de regels en principes
van het minderhinder-beleid van de Stad Gent, waarbij het comfort en de veiligheid van voetgangers en fietsers
de hoogst mogelijke prioriteit krijgt. Hinder voor voetgangers en fietsers waarbij een veilige corridor moet
worden voorzien wordt ook steeds aanzien als verkeershinder.
De veilige doorgang voor fietsers en voetgangers impliceert dat er minimaal langs de afgebakende werfzone
een corridor wordt voorzien. De corridor moet drempelloos zijn en volledig gevrijwaard van werfmanoeuvres.
Reglement over infrastructuur- en nutswerken in Gent - pag 45 van 56
Tenzij een bredere doorgang vereist is (bvb. op drukke voetgangers- of fietsassen), moeten voetgangers
minstens 1,2 meter vrije doorgang behouden en fietsers minstens 1 meter (enkele rijrichting). Als dit niet
haalbaar is, moet het best mogelijke alternatief op voorhand ruimtelijk en verkeerstechnisch onderzocht en
besproken worden in kader van de vergunningsaanvraag. Een omleiding voor voetgangers en/of fietsers kan
overeenkomstig het STOP-principe enkel als er geen andere oplossing is en enkel met de nodige vergunning.
In deze code wordt onder verkeershinder verstaan:
a. het innemen (o.a. ook de inname door de verplichte gang voor fietsers en/of voetgangers) van:
o een rijstrook of
o een deel van een rijstrook waardoor er een beurtelingse voorrangsregeling moet voorzien
worden of het gebruik van tijdelijke verkeerslichten;
b. het opheffen van eenrichtingsverkeer of het instellen van eenrichtingsverkeer (met omleiding);
```

### ghent-infrastructure-works-regulation-2021 p-c914d788249cf4d83bbac424 (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
c. het afsluiten van een straat waarvoor eventueel een omleiding moet ingesteld worden;
d. het instellen van een omleiding;
Voor voetgangers en fietsers moet steeds doorgang voorzien worden zoals bepaald in het M.B.
07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
Als de doorgang niet voldoet, dan is dit een overtreding tegen de wegcode en wordt dit beschouwd
als verkeershinder.
```

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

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

### road-works-signalling-ministerial-decree-1999 p-531bee79f0e545f0f4cac297 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER", van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3° Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
3.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
3.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden.
3.2.1° Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf de inrichting geplaatst op de plaats waar het werk begint; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, mag onder het gevaarsbord aangebracht worden indien tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid vereiste.
Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31, of een beter aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2° Signalisatie ter plaatse aan het begin van het werk :
```

### road-works-signalling-ministerial-decree-1999 p-f700156632f75ea2e42c9cdd (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.2.3° Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
```

### road-works-signalling-ministerial-decree-1999 p-b9f54714fe083f514e858f07 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Art. 4. Werken van 3e categorie.
4.1. Werken die het verkeer sterk hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat ten minste een rijstrook of de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan.
4.1.1° Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dat geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h, geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.1.2° Signalisatie ter plaatse aan het begin van het werk :
a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, wordt geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal lichten mag niet kleiner zijn dan drie.
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de opstelling van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER" van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag vervangen worden door of aangevuld met de inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.1.3° Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
```

### road-works-signalling-ministerial-decree-1999 p-395ec86b3b08b527bf0b65e8 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt een gang aangebracht langsheen het volledige werk van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
```

### road-works-signalling-ministerial-decree-1999 p-60f4bf01e0b014bb43515700 (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Art. 5. Werken van 4e categorie.
5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen om het trottoir of fietspad te verlaten, zonder op de rijbaan te komen.
5.1.1° signalisatie op afstand :
een verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op 50 m vóór het begin van het werk.
5.1.2° signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit moet aan het begin van het werk geplaatst worden. Er moet ten minste één oranjegeel knipperlicht op de inrichting geplaatst worden.
5.1.3° zijdelingse signalisatie :
a) Langsheen het werk wordt een gang aangebracht van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
b) De zijdelingse afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt, wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit en op gepaste manier verlicht.
Wanneer verkeerskegels worden gebruikt, hebben zij een minimale hoogte van 0,40 m.
c) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
d) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of gele lampen.
5.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
```

### road-works-signalling-ministerial-decree-1999 p-a6c26dea559ef1f11c046861 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
5.2. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen niet om het trottoir of het fietspad te verlaten :
De hierna vermelde signalisatie mag slechts geplaatst worden voorzover de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen over een gang beschikken van ten minste 1,00 m breed.
Is dit niet het geval, dan wordt het werk gesignaleerd overeenkomstig artikel 5.1. van dit besluit.
5.2.1. Werken die ingeplant zijn over een afstand van meer dan ongeveer 20 m.
5.2.1.1° signalisatie op afstand :
het verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op ongeveer 50 m.
5.2.1.2° signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit wordt geplaatst over gans de breedte van het werk. Er wordt minstens één oranjegeel knipperlicht op de inrichting geplaatst.
5.2.1.3° zijdelingse signalisatie :
a) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers, en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
b) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of geelachtige lampen.
c) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
5.2.2. Werken die ingeplant zijn over een afstand van minder dan ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht met witte of geelachtige lampen.
5.3. Werken die uitgevoerd worden op de bermen die de voetgangers moeten volgen tengevolge van het ontbreken van trottoirs.
```

### ghent-infrastructure-works-regulation-2021 p-40ebc12a29a94fcbca3a6684 (context by lk-fc5dd063-d789-4b5c-b158-268183d4bd48)

```text
Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare
materialen van het openbaar domein, tenzij andersluidende afspraken werden gemaakt op het
voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes
vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld
in het centrum, of bij bepaalde gebeurtenissen of manifestaties, zoals bijvoorbeeld een markt of een
optreden, kan de Stad Gent verplichten dat de niet-herbruikbare materialen afkomstig van de
opbraak met een hogere frequentie, of zelfs dagelijks van het openbaar domein wordt verwijderd.
Bij vaststelling van stockage die niet voldoet aan de regels kan de Stad Gent de opdrachtgever
aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de
opgelegde termijn niet is verwijderd, dan kan de Stad Gent de stockage ambtshalve laten verwijderen
en de kosten (inclusief administratieve kosten) verhalen op de opdrachtgever. In het geval van een
acuut veiligheidsprobleem kan de Stad Gent de stockage onmiddellijk ambtshalve laten verwijderen.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (inclusief datum)
als bewijs.
```

### ghent-infrastructure-works-regulation-2021 p-b8cc7d3dc0d64284db57099c (cited by lk-fc5dd063-d789-4b5c-b158-268183d4bd48)

```text
Artikel 39. Schade
39.1. Preventie van schade
Interpretatieve nota Stad Gent
De regels van de kunst omvatten een te volgen werkwijze volgens Europese of Belgische wetgeving,
reglementering en normen, technische specificaties, technische voorlichtingen, referentiebestekken en/of
ambachtelijke gewoonten. Aannemers moeten zich regelmatig informeren omtrent de evolutie van de regels
van de kunst en de concrete verwoording ervan in referentiedocumenten.
Reglement over infrastructuur- en nutswerken in Gent - pag 38 van 56
De aannemer neemt gepaste maatregelen om schade te voorkomen. Hierbij wordt o.a. ook aandacht
besteed aan bomen, groenvoorzieningen en andere beplantingen, huisaansluitingen van de riolering,
verkeerslussen, …
Bij aanleg van ondergrondse kabels en leidingen wordt een dekking voorzien van minimaal 60 cm,
tenzij expliciete uitzondering voorzien is in de wetgeving of tenzij de Stad Gent na vraag* van de
opdrachtgever toestemming geeft voor uitzondering. Bij huisaansluitingen wordt er gewerkt volgens
de regels van de kunst.
In onverharde of halfverharde bermen wordt rond het deksel een gefundeerde randstrook van
minimaal 30 cm breed, gestut aan de buitenrand, en op hetzelfde niveau van de berm aangebracht.
39.2. Schade aan en in het openbaar domein
Alle schade aan het openbaar domein en aan gemeentelijke installaties, groenvoorzieningen,
meubilair, ondergrondse infrastructuur, … in het openbaar domein die wordt veroorzaakt door de
```

### ghent-infrastructure-works-regulation-2021 p-62a490f95b10d816b2de4e54 (context by lk-fc5dd063-d789-4b5c-b158-268183d4bd48)

```text
uitvoering van de werken vanaf de aanvang tot de voorlopige oplevering wordt onmiddellijk gemeld.
Ze wordt onmiddellijk ter plaatse beveiligd in afwachting van een herstelling door het nutsbedrijf /
de opdrachtgever in overleg met de Stad Gent.
Tijdens de kantooruren wordt de schade onmiddellijk gemeld aan de contactpersoon van de Stad
Gent voor het betreffende werk. Buiten de kantooruren en indien de veiligheid in het gedrang komt
gebeurt deze melding onmiddellijk bij de contactpersoon van de Stad Gent (indien bereikbaar) en bij
de wachtdienst van de politie. Ten laatste op de eerstvolgende werkdag contacteert het nutsbedrijf/
de opdrachtgever de contactpersoon van de Stad Gent.
Als de schade een gevaar vormt voor de openbare veiligheid, dan beveiligt de opdrachtgever (zijn
aangestelde) het werk onmiddellijk, wordt noodzakelijke signalisatie aangebracht binnen de
termijnen zoals beschreven in art. 21 en voert de opdrachtgever (zijn aangestelde) de herstelling in
overleg zo snel mogelijk uit. In de andere gevallen (indien geen gevaar voor de openbare veiligheid)
start de opdrachtgever de herstellingen binnen de vijf werkdagen. Bij ontstentenis van genomen
maatregelen en na ingebrekestelling kan de Stad Gent van ambtswege maatregelen treffen en de
kosten (incl. administratieve en personeelskosten) verhalen op het/de in gebreke gebleven
(nuts)bedrijf/ opdrachtgever
Het herstel van door de werken veroorzaakte schade en de vervanging van alle door de werken
beschadigde materialen gebeurt op kosten van de opdrachtgever.
In het geval van schade aan beplanting en bomen in het openbaar domein ten gevolge van de werken
wordt op vraag van de Stad Gent en op kosten van de opdrachtgever een waardebepaling gedaan
```

### ghent-parking-annual-permit-regulation-2018 p-aeb6d04c65ad11b38b53632e (context by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
§ 7. De houder van de jaartoelating neemt alle redelijke maatregelen ter voorkoming van
misbruiken, ongevallen of hinder (zoals het degelijk vastmaken van verkeersborden, palen en
voeten). De geplaatste signalisatie mag geen belemmering vormen voor het veilig en vlot
verkeer op de rijweg, voet- en fietspaden. De borden worden op of tegen de parkeerstrook of
op de berm geplaatst, niet op het voet- of fietspad. Hiervan mag enkel afgeweken worden als
er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het veilig en vlot verkeer
van voetgangers en fietsers zo min mogelijk in het gedrag komt.
```

### ghent-parking-annual-permit-regulation-2018 p-87a61582ff0d70f3d32f8146 (cited by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
§ 8. De houder van de jaartoelating neemt alle redelijke maatregelen ter voorkoming van schade
aan de openbare weg of aan het openbaar domein en aanhorigheden. Reeds aanwezige schade
moet vóór het gebruik van de jaartoelating schriftelijk gemeld worden.
```

### ghent-parking-annual-permit-regulation-2018 p-db8ea65cd61397884b8ef613 (context by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
§ 9. De Stad Gent kan op geen enkele wijze aansprakelijk gesteld worden voor het gebruik of
misbruik van jaartoelatingen die in het kader van dit reglement zijn toegekend, noch voor enige
schade die de houder van een jaartoelating of derden ten gevolge daarvan ondervinden.
```

### ghent-parking-annual-permit-regulation-2018 p-eace0a80a4f7287264615d4e (context by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
§ 3. De sanctie van artikel 7,§1,d kan toegepast worden na vaststelling van
 Fraude of ander misbruik bij toepassing van de jaartoelating;
 Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.
Na intrekking van de jaartoelating kan de onderneming of haar rechtsopvolger geen nieuwe
aanvraag indienen voor het eerstvolgende kalenderjaar.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 5 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-6c0735a29dc751647be276d3 (cited by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
§ 4. Schade aan de openbare weg, het openbaar domein of aanhorigheden, ten gevolge van het
gebruik van een jaartoelating, kan steeds verhaald worden op de houder ervan.
```

### ghent-parking-annual-permit-regulation-2018 p-aaad461ff3d546b9a951de56 (context by lk-1d190250-d87d-41f2-bc63-dd76a56889ab, lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
Artikel 8. Overgangsbepalingen
Jaartoelatingen die in 2018 zijn uitgereikt of verlengd, worden van rechtswege verlengd in 2019 tot
de datum van de kennisgeving van de beslissing over een nieuwe aanvraag onder dit reglement, op
voorwaarde dat de aanvraag ingediend is vóór het verstrijken van de eerste aanvraagperiode zoals
bepaald in artikel 4,§1,a. Zoniet vervalt de jaartoelating van rechtswege op 1 maart 2019.
```

### ghent-parking-annual-permit-regulation-2018 p-f8b481a49099b23e3bf852b0 (cited by lk-1d190250-d87d-41f2-bc63-dd76a56889ab, lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
Artikel 9. Inwerkingtreding
Dit reglement treedt in werking op 1 januari 2019. Tweejaarlijks wordt de werking van dit
reglement geëvalueerd.
(einde reglement)
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 6 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-ded2717da3a1b1fafbbc20d8 (cited by lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
§ 2. De aanvragen worden per aanvraagperiode in behandeling genomen, na het verstrijken van de
uiterste indieningsdatum.
De bevoegde dienst onderzoekt of de aanvraag volledig is en overeenstemt met de
voorwaarden van het reglement, en kan daarbij alle nuttige inlichtingen inwinnen bij de
aanvrager of derden.
Bij de beoordeling van een verlengingsaanvraag wordt ook rekening gehouden met de naleving
van de voorwaarden in de voorbije periode, met inbegrip van het aantal meldingen zoals
bedoeld in artikel 5,§3 van dit reglement.
De bevoegde dienst legt de aanvraag met een advies ten gronde voor aan het college van
burgemeester en schepenen.
```

### ghent-parking-annual-permit-regulation-2018 p-b37bdc293b80726901d7c6b1 (cited by lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
§ 3. De aanvraag voor het bekomen van een jaartoelating kan geweigerd worden wanneer de
onderneming niet beantwoordt aan de voorwaarden van dit reglement, of dienaangaande
valse of misleidende verklaringen heeft afgelegd.
De aanvraag voor het verlengen van een jaartoelating kan geweigerd worden in de volgende
gevallen:
 Vaststelling dat de onderneming niet meer beantwoordt aan de voorwaarden van dit
reglement, of dienaangaande valse of misleidende verklaringen heeft afgelegd;
 Vaststelling dat de onderneming op jaarbasis minder dan 50 meldingen deed conform
```

### ghent-parking-annual-permit-regulation-2018 p-387b9ebd7903c0e80a923e3c (cited by lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
artikel 5,§3;
 Fraude of ander misbruik bij toepassing van de jaartoelating;
 Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.
Bij weigering in een van de hierboven beschreven gevallen, kan de onderneming of haar
rechtsopvolger geen nieuwe aanvraag indienen voor het eerstvolgende kalenderjaar.
```

### ghent-parking-annual-permit-regulation-2018 p-c77c4476f52f0d834ba95b4f (context by lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
§ 4. De aanvrager ontvangt de nieuwe of verlengde jaartoelating binnen een termijn van 2 weken
na de gunstige beslissing van het college van burgemeester en schepenen, of wordt binnen
dezelfde termijn in kennis gesteld van de weigeringsbeslissing.
Indien het college van burgemeester en schepenen vóór 31 december niet beslist over een
tijdig ingediende verlengingsaanvraag, dan wordt de lopende jaartoelating van rechtswege
verlengd tot de datum van de kennisgeving van de beslissing over de verlengingsaanvraag.
```

### ghent-parking-annual-permit-regulation-2018 p-b078f69a9b0a86064b2ad01e (context by lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
Een onderneming die een jaartoelating wil verlengen, moet vóór 1 november van het jaar
van de lopende jaartoelating een verlengingsaanvraag indienen.
```

