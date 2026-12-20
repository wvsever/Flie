# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 0c71c7cb5f0f7ae5bc61b7b5f72f090f9e9c2817"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 0c71c7cb5f0f7ae5bc61b7b5f72f090f9e9c2817"
 }
]
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003

- inputSha256: `3bb9a2ef2cfec65fbfe377428aadd3e946d5b58ad37bcd4fde81e62d9f7fddcd`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (context), fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (cited), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-86271f54fa3c25359dce8730 (context), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (cited), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003","kind":"reference","title":"Facade product reaction-to-fire requirements","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d947975155735b1b0def7a2","quote":"6.1.1 De vereisten inzake brandreactie die van toepassing zijn op de producten die worden gebruikt voor de bekleding van gevels worden vermeld in tabel V."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"en die voldeed aan de prestatiecriteria gedefinieerd in de volgende documenten:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"1 juli 2022 als het voldoet aan de volgende voorwaarden."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De gevelbekledingen van de lage gebouwen vertonen klasse D-s3, d1."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De gevelbekledingen van de middelhoge en hoge gebouwen vertonen klasse B-s3, d1."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste."}],"actor":{"text":"Building facade designer","evidenceIds":["e1"]},"action":{"text":"Consult Table V for applicable reaction-to-fire requirements for facade cladding products.","evidenceIds":["e1"]},"conditions":[{"text":"The applicable building or extension falls within the Royal Decree's Annex 5/1 scope, including the relevant Annex 2/1, 3/1 or 4/1 and Article 1 scope. Establish the applicable permit regime.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Point 6.1 does not apply to a facade tested under an eligible standard in point 6.2 and meeting the corresponding performance criteria for the applicable building height.","evidenceIds":["e6","e5"]},{"text":"Under point 6.4, for applications filed before 1 July 2022, points 6.1–6.3 do not apply if the alternative cladding requirements are met: low buildings D-s3,d1; medium and high buildings B-s3,d1; at most 5% of the visible facade area is exempt from that requirement.","evidenceIds":["e7","e8","e9","e10"]}],"limitations":["Annex 5/1 point 6.3 governs buildings of different heights. Table V footnotes (5) and (6) specify distinct exemptions; consult the complete table, including its conditions and type-solution references. This reference is not a universal material classification or approval.","Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Candidate revision; verify exact applicable annex, permit-date rules including Article 2, any derogation and source version before project use. Independent reviews of the revised digest remain required."]}
```

## lk-222ce3e8-f84f-4828-a605-1d25d3ba313a

- inputSha256: `76782858eed15df428bcd0c849be567472038815858f5f30e594145ffdafb080`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), rsz-withholding-overview/p-f4cb9a08f36715be585e07a5 (cited), rsz-withholding-overview/p-49530b685da9d5e9832473a1 (context), rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (cited), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-faq-invoice/p-7cd56ef9fff3f91ac7a313ec (context), rsz-withholding-contractors-clients-notice/p-1625af96d7713c7c1d20f6bb (cited), rsz-withholding-contractors-clients-notice/p-f65e2c724b361ed10522c2c9 (cited), rsz-withholding-contractors-clients-notice/p-f95d6ca468b7c394cc827a0a (cited), rsz-withholding-contractors-clients-notice/p-3f90f29074a4579c24f04cf0 (cited), rsz-withholding-contractors-clients-notice/p-10a64382f6f0dd09f0c3f5fc (cited), rsz-withholding-contractors-clients-notice/p-faf430ac29c89365f6b2adfa (context), rsz-withholding-contractors-clients-notice/p-8d14f69d7037e52330230aff (context), rsz-withholding-contractors-clients-notice/p-835cea407a08e525d4611153 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (cited), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), rsz-withholding-contractors-clients-notice/p-5db32d1792ae9049d88c4cdb (context), programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (context), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context), royal-decree-2007-12-27/p-5eb7ac79d1652da70fb81b89 (context), royal-decree-2007-12-27/p-e66fe06fdaeab2b70c6c0a6d (cited), royal-decree-2007-12-27/p-589fa99b71948c71da8ea551 (cited), royal-decree-2007-12-27/p-01d0268de2b5560e05ca3ee9 (cited), royal-decree-2007-12-27/p-c3c0428bd2f35442e56d5fdb (cited), royal-decree-2007-12-27/p-41af165001d1e59c1a43cf1a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-222ce3e8-f84f-4828-a605-1d25d3ba313a","kind":"definition","title":"Scope of invoice withholding: the works of art. 30bis, § 1, 1°, a) (VAT-decree works and ready-mix concrete), security and meat sectors; RSVZ part: the law reading and RSZ's narrower FAQ reading differ on ready-mix concrete","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"werken in onroerende staat, met uitzondering van bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied;"},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"de levering van stortklaar beton"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"werken die vallen onder het Paritair Comité voor de bewakings- en/of toezichtdiensten; en\nwerken in de vleessector."},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"Art.30bis/ter van de wet van 27 juni 1969;"},{"id":"e5","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat"},{"id":"e6","sourceId":"rsz-withholding-faq-invoice","passageId":"p-7e97c5d518e9031e741e504a","quote":"Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees."},{"id":"e7","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"werken in de vleessector."},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f65e2c724b361ed10522c2c9","quote":"belasting over de toegevoegde waarde (zie bijlage 1), hetzij elk onroerend werk."},{"id":"e9","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f65e2c724b361ed10522c2c9","quote":"beschikking stelt, toch zijn ze als dusdanig niet het voorwerp van inhoudingen op facturen of van de"},{"id":"e10","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f65e2c724b361ed10522c2c9","quote":"De levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje"},{"id":"e11","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-10a64382f6f0dd09f0c3f5fc","quote":"De levering van stortklaar beton als bedoeld in artikel 1, a, vijfde lid, achtentwintigste streepje"},{"id":"e12","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-10a64382f6f0dd09f0c3f5fc","quote":"33. landschapsverzorging."},{"id":"e13","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3f90f29074a4579c24f04cf0","quote":"1. teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;"},{"id":"e14","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-1625af96d7713c7c1d20f6bb","quote":"zelfstandigen te integreren in het begrip ‘sociale schuld’ voor werken geviseerd door artikel 30bis van de Wet van"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"de werkzaamheden die zijn vermeld in artikel 20,"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975"},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte"},{"id":"e19","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e20","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft"},{"id":"e21","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft"},{"id":"e22","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"Artikel 30bis van de Wet van 27 juni 1969, zoals gewijzigd bij artikel 45 van de Wet houdende diverse bepalingen inzake sociale zaken van 21 december 2018"},{"id":"e23","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e24","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"activiteiten en diensten beschreven in het koninklijk besluit van 7 november 1983"},{"id":"e25","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"het slachten van hoefdieren, gevogelte en konijnen"},{"id":"e26","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:"},{"id":"e27","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"werken: de werkzaamheden bedoeld in artikel 30bis"},{"id":"e28","sourceId":"royal-decree-2007-12-27","passageId":"p-e66fe06fdaeab2b70c6c0a6d","quote":"Voor de sector van de bewakings- en/of toezichtsdiensten zijn de"},{"id":"e29","sourceId":"royal-decree-2007-12-27","passageId":"p-589fa99b71948c71da8ea551","quote":"benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten"},{"id":"e30","sourceId":"royal-decree-2007-12-27","passageId":"p-01d0268de2b5560e05ca3ee9","quote":"Voor de vleessector zijnde"},{"id":"e31","sourceId":"royal-decree-2007-12-27","passageId":"p-01d0268de2b5560e05ca3ee9","quote":"1° Wat de uitsnijderijen betreft :"},{"id":"e32","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"3° Wat het slachten van hoefdieren, gevogelte en konijnen betreft :"},{"id":"e33","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden enkel beoogd indien deze"},{"id":"e34","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden niet beoogd indien deze"},{"id":"e35","sourceId":"royal-decree-2007-12-27","passageId":"p-589fa99b71948c71da8ea551","quote":"(1)<KB 2013-07-17/22, art. 3, 005; Inwerkingtreding : 01-09-2013>"},{"id":"e36","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"(1)<KB 2013-10-22/01, art. 2, 006; Inwerkingtreding : 01-11-2013>"}],"actor":{"text":"The scope below defines the works, not a sector test on the payer. The duty to withhold falls on a principal who pays part or all of the price to a contractor, and on a contractor who pays a subcontractor, where that payee has social debts at the moment of payment (art. 30bis, § 4). A natural person ordering the works exclusively for private purposes is outside art. 30bis (§ 10).","evidenceIds":["e19","e20","e21"]},"action":{"text":"Art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 defines the covered works as the activities listed in art. 20, § 2 of VAT royal decree no. 1 of 29 December 1992 and the delivery of ready-mix concrete as defined in art. 1, a, fourth paragraph, 28th indent of the PC 124 royal decree of 4 March 1975, minus the 33 listed agricultural, horticultural and forestry activities. RSZ's guidance words this as works in immovable property plus ready-mix concrete. Art. 30ter, § 1, 1° leaves the activities of the security and meat sectors to the King, and the royal decree of 27 December 2007 defines them (the binding instrument): art. 1 for the sector of the security and/or surveillance services, namely the activities and services described in the royal decree of 7 November 1983 on the Joint Committee for those services (annotated as in force from 1 September 2013); art. 2 for the meat sector, namely, for cutting plants, meat preparations and meat products, and the slaughter of ungulates, poultry and rabbits, the listed activities from receipt of raw materials or live animals to storage and distribution. The same articles define the sectors for art. 53, first paragraph, 1°, b) of the Recovery Code (the tax part). RSZ's notice describes the same sectors and corroborates them as guidance.","evidenceIds":["e1","e2","e3","e7","e8","e10","e11","e15","e16","e24","e25","e28","e29","e30","e31","e32"]},"conditions":[{"text":"The guidance names art. 30bis/30ter of the Act of 27 June 1969 among the legal bases.","evidenceIds":["e4"]},{"text":"Guidance wording of the actor: RSZ's FAQ describes the undertakings concerned as those carrying out works in the sectors construction, security or meat processing; the Act itself ties the duties to the works, not to the payer's sector.","evidenceIds":["e6"]},{"text":"RSVZ part (self-employed social debts), reading of the legal instrument, which is the default: art. 15/1, § 1, 1° of royal decree no. 38 of 27 July 1967 defines 'works' as the works of art. 30bis, § 1, 1°, a) of the Act, which include the delivery of ready-mix concrete. On this reading the RSVZ part covers the same works as the social part (not the art. 30ter sectors and not the declared 'other works' of point b)). RSZ's notice likewise says the self-employed social debts are integrated for works covered by art. 30bis.","evidenceIds":["e17","e15","e16","e14","e26","e27"]},{"text":"RSVZ part, reading of RSZ's FAQ (guidance, a different reading): 'the obligation applies only to works in immovable property'. On that reading ready-mix concrete deliveries would be outside the RSVZ part. The two readings differ only on ready-mix concrete deliveries. Guidance does not change the default; the company's administrator decides which value the company applies, after consulting its own advisor, and it is the company's own unvalidated choice. Alternative reading of the FAQ sentence: it may instead contrast works in immovable property with the art. 30ter sectors (security, meat), which are not works in immovable property, rather than excluding ready-mix concrete; on that reading the FAQ and art. 15/1, § 1, 1° of royal decree no. 38 do not conflict. The guidance does not settle which reading is meant.","evidenceIds":["e5"]},{"text":"Meat sector (royal decree of 27 December 2007, art. 2, as amended): the listed activities are covered only when carried out in a slaughterhouse, cutting plant or business for meat preparations and/or meat products that must obtain an approval from the Federal Agency for the Safety of the Food Chain; they are not covered when carried out in an establishment that needs approval 1.1.3 (slaughter on farms).","evidenceIds":["e33","e34"]}],"exceptions":[{"text":"Certain agricultural, horticultural and forestry activities explicitly excluded from the scope: the 33 activities, from cultivation of cereals to landscape care, listed in art. 30bis, § 1, 1°, a) as amended by art. 45 of the Act of 21 December 2018 (in force 1 April 2019); RSZ's notice lists the same 33 and cites that amendment.","evidenceIds":["e1","e13","e12","e22","e23"]},{"text":"The 'other works' (works that must be the subject of a prior declaration under the Act of 4 August 1996) are brought in by art. 30bis, § 1, 1°, b) only 'for the application of §§ 7 to 9' (declaration of works), so the joint liability of § 3 and the withholding of § 4 do not reach them; RSZ's notice states the same (INSTRUCTION).","evidenceIds":["e9","e18"]}],"timing":[{"text":"Royal decree of 27 December 2007, art. 1 (security sector): annotated as inserted by royal decree 2013-07-17/22, in force from 1 September 2013; art. 2 (meat sector) is annotated as inserted by royal decree 2013-10-22/01, in force from 1 November 2013. The annotation is not itself the legal instrument.","evidenceIds":["e35","e36"]}],"limitations":["Initial review (Fable and Opus): the proposition first stated only the guidance reading of the RSVZ scope ('only works in immovable property'). It now gives the reading of the legal instrument as the default (art. 15/1, § 1, 1° of royal decree no. 38 via art. 30bis, § 1, 1°, a) of the Act, which includes ready-mix concrete delivery) and RSZ's FAQ as a separate, narrower guidance reading, both cited. The conflict affects Flie's behaviour only for ready-mix concrete deliveries; it is recorded once in the open-question register as row 62 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d with both readings and their sources. The in-force date and first withholding date of the RSVZ part (30 October 2026 per RSVZ guidance) are not restated here; see lk-67bbe499-47ca-4496-aae6-fbfbfd282967, whose title speaks of immovable works and may need the same qualification. lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053 records the art. 30bis, § 1, 1°, a) definition.","RSZ's FAQ attributes its 'only works in immovable property' wording to the Act of 22/12/2023 amending royal decree no. 38. That Act is archived (programme-act-2023-12-22) and was read for this point: its art. 65 inserts art. 15/1 into royal decree no. 38 with the same definition, 'werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a)' (e26, e27), so the Act the FAQ names supports the default reading and not the narrower one. A search of the Act for 'onroerende staat' and 'stortklaar' found no provision limiting the RSVZ part to immovable works. If a later instrument narrows the RSVZ scope, the default changes only by that legal instrument, not by the FAQ; the open question is Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (row 62).","Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","RSZ's notice (`rsz-withholding-contractors-clients-notice`, INSTRUCTION, undated) gives the 33 excluded agricultural, horticultural and forestry activities, the description of 'works in immovable property' of art. 20, § 2 of VAT royal decree no. 1 (annex 1) and a practical list of 27 activities. The notice cites the ready-mix concrete definition once as art. 1, a, 'vierde lid' and once as 'vijfde lid', 28th indent, of the royal decree of 4 March 1975; that decree was not checked. The 33-item exclusion list in the notice was compared with art. 30bis, § 1, 1°, a) of the Act (archived, in force and future-law versions) and is identical; the Act and art. 53, 1°, a) of the Recovery Code say 'vierde lid', so the 'vijfde lid' in RSZ's overview page and the notice's section III is a discrepancy in guidance.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","Follow-up 2026-12-10: RSZ's notice was added as a second guidance source: immovable works by reference to art. 20, § 2 of VAT royal decree no. 1, the 33 excluded activities, ready-mix concrete, and a new exception for declared 'other works', which carry no withholding. The limitation that said the exclusion list was not available is corrected. The notice's internal 'vierde'/'vijfde lid' inconsistency for ready-mix concrete is noted; the Act's own text says 'vierde lid' (see above).","LR5 improvement 2026-12-10: the security and meat sectors of art. 30ter now rest on the royal decree of 27 December 2007, arts. 1 and 2 (royal-decree-2007-12-27, archived consolidation), with RSZ's notice kept as corroborating guidance; art. 1 is annotated as in force from 1 September 2013 and art. 2 from 1 November 2013 (amended from 1 July 2015 and 1 January 2020). The title covers the social part and, for the security and meat sectors, the tax part defined by the same articles; the definition of art. 53, first paragraph, 1°, a) of the Recovery Code for the other works is not cited as evidence here. The alternative reading of RSZ's FAQ sentence is added to the RSVZ conditions. This record stays one scope definition: the payer's withholding duties (art. 30bis, § 4; art. 30ter for its sectors; art. 15/1 of royal decree no. 38 for the RSVZ part, with its own trigger) are not restated or analysed here."]}
```

## lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1

- inputSha256: `402cb84dadce9f002a6a7bd512387547e021f3c8e9bc16a063d5495e65bffcf0`
- dependencyDigests: `{"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3": "bfa987dc9b9cf74e3698c160a1ae2309f0d9ee12d212254252eb051598b862f6", "lk-d82a33bc-7b72-448f-a085-2f9567c19907": "43fe1c32267b7ebc57615b87de4f724c214dc092da391161c8c9f9a18298ce35", "lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04": "f80d6df0caa54bf60d6dda99b5948fb22b68aa58763f468d8a7f9caaf10037bf"}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (cited), social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (context), royal-decree-2007-12-27/p-50922e6c6af405d324353960 (context), royal-decree-2007-12-27/p-6f180d02a8a4d740c76cd78a (cited), royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), royal-decree-2007-12-27-gazette/p-4c965ae89185548123f35deb (context), royal-decree-2007-12-27-gazette/p-7092b0b16fc1422e3b900667 (cited), royal-decree-2007-12-27-gazette/p-022b0220d004bc4ce915502a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1","kind":"financial","title":"5% of undeclared works excl. VAT owed by a contractor that does not comply with the declaration of works (art. 30bis, § 7, first paragraph) or by a subcontractor that does not comply with § 7, second paragraph (art. 30bis, § 8)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"die zich niet schikt naar de verplichtingen van "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De onderaannemer die zich niet schikt naar de bepalingen van "},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-af1069c8c6ad47cdba6ebd46","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en"},{"id":"e8","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van"},{"id":"e9","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten"},{"id":"e10","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"van die wet toegepaste som kan tot 50 pct. worden"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"kan worden verminderd of vrijstelling van betaling kan worden verleend"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing"},{"id":"e13","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"lager is dan 30.000,00 EUR"},{"id":"e14","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers"},{"id":"e17","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut"},{"id":"e18","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"être diminuée de 50 p.c. lorsque le non-respect de l’obligation de"}],"actor":{"text":"The contractor (or person treated as such) that does not comply with § 7, first paragraph; the subcontractor that does not comply with § 7, second paragraph.","evidenceIds":["e1","e4"]},"action":{"text":"Owes RSZ a sum proportional to the works not declared, or for a subcontractor, to the works it entrusted to its subcontractors.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The sum claimed from the contractor is reduced by the amount actually paid to RSZ by the subcontractor under the second paragraph.","evidenceIds":["e3"]}],"exceptions":[{"text":"Relief: the King may set the conditions under which the sum is reduced or waived (§ 9, fourth paragraph), and under royal decree of 27 December 2007 art. 29 RSZ may waive the sum where justified force majeure made timely compliance impossible, or for a first offence without a related infringement of social legislation, and may reduce it by 50% (French 'peut être diminuée de 50 p.c.'; Dutch 'kan tot 50 pct. worden verminderd', which gives the same amount if read as 'to 50%'; neither text states a range) where the non-compliance is exceptional and the other obligations are met. An appeal against the decision must be brought within three months of its notification, on pain of forfeiture. The relief is in lk-d82a33bc-7b72-448f-a085-2f9567c19907.","evidenceIds":["e7","e8","e9","e10","e11","e12","e17","e18"]},{"text":"No sum is owed where § 7 does not apply: contractors without a subcontractor for works below EUR 30,000.00 excluding VAT, and contractors with one single subcontractor for works below EUR 5,000.00 excluding VAT (royal decree art. 31), except the works of § 1, 1°, b) that require a prior safety notice (§ 9, third paragraph).","evidenceIds":["e13","e14","e15","e16"]}],"quantities":[{"text":"5% of the total amount of the undeclared works excluding VAT (subcontractor: 5% of the works it entrusted). The future-law version repeats this.","evidenceIds":["e2","e5","e6"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1. The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","The extent of the reduction: the French text of royal decree art. 29 (royal-decree-2007-12-27-gazette, p-7092b0b16fc1422e3b900667) says the sum 'peut être diminuée de 50 p.c.' (reduced by 50%); the Dutch 'kan tot 50 pct. worden verminderd' could be misread as a range ('up to 50%') but reads as 'to 50%', the same amount. Neither language version states a range, and this record states a reduction by 50%. lk-d47495fe-b508-4f65-9416-4c7abe7e7631 reads it the same way; the consolidated text archived for lk-d82a33bc-7b72-448f-a085-2f9567c19907 is Dutch only, and that record is aligned in the same round.","Contractor and subcontractor sums are distinct liabilities with different bases (works not notified; works entrusted to a subcontractor) and are kept in one record only because of the deduction clause; the subcontractor's breach is of § 7, second paragraph (duty to inform the contractor beforehand), not of the declaration to RSZ, which is the contractor's.","LR5 improvement 2026-12-10: split into lk-3dcb2224-a729-4056-852f-fdc1c60917f0 (contractor) and lk-7368c528-355c-4fa9-8f98-f4a73e8753d5 (subcontractor); this record is kept as history. The successors also correct the reduction wording (both readings of the Dutch 'tot 50 pct.' are given), add the future-law maintenance and cleaning sentence of § 9 and state that the effect of § 10 is left unknown."],"relationships":[{"type":"DEPENDS_ON","target":"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3","evidenceIds":["e1"],"note":"The contractor's sum is owed for failing to comply with § 7, first paragraph, which is held in lk-9f3491da-311e-4b14-8f67-4bf316ce87b3."},{"type":"DEPENDS_ON","target":"lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04","evidenceIds":["e4"],"note":"The subcontractor's sum is owed for failing to comply with § 7, second paragraph, which is held in lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04."},{"type":"DEPENDS_ON","target":"lk-d82a33bc-7b72-448f-a085-2f9567c19907","evidenceIds":["e7","e10","e11"],"note":"The amount owed can be waived or reduced by RSZ under royal decree of 27 December 2007 art. 29 (lk-d82a33bc-7b72-448f-a085-2f9567c19907); read the two records together."}],"lifecycle":{"state":"SPLIT","reason":"The record combined two separately amendable liabilities with different actors, breaches and bases (the contractor's sum of art. 30bis, § 8, first paragraph and the subcontractor's sum of § 8, second paragraph); each now has an atomic successor, linked by the deduction clause. This record is kept as history.","successorIds":["lk-3dcb2224-a729-4056-852f-fdc1c60917f0","lk-7368c528-355c-4fa9-8f98-f4a73e8753d5"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-e9ccac870a2f02cfa3aa0b3b (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
H.G./B.E. M.G./B.M.
type/type 1 2 en/et 3 2 3 2
Hor. Vert. Hor. Vert. Hor. Vert.
Verticale wanden
Parois verticales B-s1, d2 B-s1, d2 C-s1, d2 C-s2, d2 C-s2, d2 D-s2, d2 C-s1, d2 D-s3, d2 D-s3, d2
Plafonds en verlaagde plafonds
Plafonds et faux plafonds B-s1, d0 B-s1, d0 C-s1, d0 C-s2, d0 C-s2, d0 D-s2, d0 C-s1, d0 D-s3, d0 D-s3, d0
Vloeren/Sols BFl-s1 BFl-s1 CFl-s1 CFl-s1 CFl-s1 DFl-s1 CFl-s1 DFl-s2 DFl-s2
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
Hor. horizontal vluchtwegen met uitzondering van die op het gelijkvloers
Vert. verticale vluchtwegen (d.w.z. : de trapzalen met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. b�timents �lev�s B.M. b�timents moyens B.B. b�timents bas
Hor. Les chemins d`�vacuation qui ne sont pas situ�s au niveau d`�vacuation
Vert. les cages d`escalier, (c � d : les sas, les paliers et les escaliers) et le chemin d`�vacuation au niveau d`�vacuation, � partir des cages d`escalier jusqu`� l`ext�rieur du b�timent.
4.3 In de evacuatiewegen vertonen de blootgestelde oppervlakken boven de verlaagde plafonds klasse B-s1, d0. Deze vereiste is echter niet van toepassing wanneer deze ruimtes tussen het plafond en het verlaagd plafond onderbroken zijn door verticale scheidingen E30 zodanig dat ze volumes vormen waarvan de horizontale projectie kan ingeschreven worden in een vierkant van maximum 10 m zijde.
5. Vereisten met betrekking tot kleine oppervlakken
Een maximum van 10 % van de zichtbare oppervlakte van elke verticale wand, elk plafond of elke vloer is niet onderworpen aan de vereisten van tabellen I, II, III en IV voor deze verticale wand, plafond en vloer.
6. [2 GEVELS
6.1 Gevels van het gebouw
```

### fire-safety-royal-decree-1994 p-0d947975155735b1b0def7a2 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
6.1.1 De vereisten inzake brandreactie die van toepassing zijn op de producten die worden gebruikt voor de bekleding van gevels worden vermeld in tabel V.
TABEL V: GEVELS
type H.G. M.G. L.G.
1 2 en 3
Type van onderdelen van de gevel (5) Condities
Buitenbekleding (6) in uiteindelijke toepassings-voorwaarden (1) A2-s3, d0 B-s3, d1 C-s3, d1 D-s3, d1
Wezenlijke onderdelen (3) Alle, met uitzondering van de buitenbekleding en de stijlen van de draag-structuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A2-s3, d0 A2-s3, d0
OF
E indien type-oplossingen(7) E
Stijlen van de draagstructuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A1 A1
OF
Hout /
Alle, met uitzondering van de buitenbekleding Afzonderlijk beoordeeld (2)
Volledig beschermd ten opzichte van de brand (4) E indien type-oplossing(8) E /
Niet-wezenlijke onderdelen (3) - / / /
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen /geen eisen
```

### fire-safety-royal-decree-1994 p-4f002fb0ff14e78f12f87843 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
(1) met andere woorden met inbegrip van de onderliggende lagen en de uitvoeringswijze (cf. punt 3.4 van de bijlage 1). De onderliggende lagen moeten echter niet beoordeeld worden bij de bepaling van de reactie bij brand van de buitenbekleding, als zij van buitenaf beschermd worden door een bouwelement met:
- een brandbeschermingsvermogen K2 30 of een brandwerendheid EI 30 (hoge gebouwen);
- een brandbeschermingsvermogen K2 10 of een brandwerendheid EI 15 (lage en middelhoge gebouwen).
(2) dit wil zeggen van het product zoals dit in de handel wordt gebracht, de invloed van onderliggende lagen wordt niet mee beoordeeld;
(3) cf. definities opgenomen in punt 3.1 van bijlage 1;
(4) volledig beschermd ten opzichte van de brand: de wezenlijke onderdelen zijn volledig beschermd (langs alle zijden, zowel ten opzichte van een brand zowel van binnenuit als van buitenaf) door een bouwelement met:
- een brandbeschermingsvermogen K2 30 of een brandwerendheid EI 30 (hoge gebouwen);
- een brandbeschermingsvermogen K2 10 of een brandwerendheid EI 15 (middelhoge gebouwen).
(5) de raam- en deurprofielen en de beglazing van de gevel zijn niet onderworpen aan de eisen.
(6) de deuren, de gevelversieringen, de voegen en de technische uitrustingen in de gevel, zoals uithangborden, verlichtingstoestellen, verluchtingsroosters, afvoergoten, plantenbakken en muurdoorvoeren van verwarmingsinstallaties, zijn niet onderworpen aan de eisen voor zover de totale zichtbare oppervlakte ervan kleiner is dan 5 % van de zichtbare oppervlakte van de desbetreffende gevel.
(7) cf. punt 6.1.2 Typeoplossingen voor de middelhoge gebouwen.
(8) cf. punt 6.1.3 Typeoplossing voor de hoge gebouwen.
6.1.2 Typeoplossingen voor de middelhoge gebouwen
Voor de middelhoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien de gevel voldoet aan ��n van de volgende type-oplossingen.
6.1.2.1 Typeoplossing voor gevel met doorlopende luchtspouw
De isolatie mag niet van het type EPS (ge�xpandeerd polystyreen) of XPS (ge�xtrudeerd polystyreen) zijn.
Ter hoogte van de vloer tussen de 1ste verdieping en de 2de verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 8 m, moeten er om de 8 m ��n of meerdere brandwerende schermen worden toegevoegd. (plaat 5.1)
Na het vorige brandwerende scherm, moet een brandwerend scherm worden geplaatst:
- hetzij om de 2 bouwlagen;
- hetzij rondom elke opening.
```

### fire-safety-royal-decree-1994 p-a1371e72711b3bb31589b2f5 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
<KB 1996-12-18/31, art. 6; Inwerkingtreding : 31-12-1996, zie B.St. 31-12-1996, Ed. 2, p. 32400>
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 65 - 101>
<KB 2003-04-04/58, art. 13, 14, 15 en 16, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24032-24035>
<KB 2003-04-04/58, art. 17, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24035>
<KB 2012-07-12/38, art. 21, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58483>
<KB 2016-12-07/20, art. 64-65, 009; Inwerkingtreding : 01-04-2017>
Art. N4/1.[1 Bijlage 4/1. Hoge gebouwen.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
----------
(1)<KB 2022-05-20/16, art. 23, 010; Inwerkingtreding : 01-07-2022>
Art. N5.Bijlage 5. Reactie bij brand van de materialen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 121 - 127).
Gewijzigd bij :
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 103 - 110>
<KB 2003-04-04/58, art. 18 en 19, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24036>
<KB 2016-12-07/20, art. 90, 009; Inwerkingtreding : 01-04-2017>
Art. N5/1. Bijlage 5/1. Reactie bij brand.
<Ingevoegd bij KB 2012-07-12/38, art. 23, 008; Inwerkingtreding : 01-12-2012>
GEDRAG BIJ EEN BRAND VANAF DE BUITENZIJDE
0. [1 0 PLATEN [De platen zijn opgenomen bij de betreffende tekst]
Plaat 5.1 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing voor gevel met doorlopende luchtspouw
```

### fire-safety-royal-decree-1994 p-6db266901b33ad7e4380dbc3 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
Plaat 5.2 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing 2 voor gevel zonder doorlopende luchtspouw
Plaat 5.3 - Typeoplossing voor de hoge gebouwen
Plaat 5.4 - Gebouwen met meerdere delen van verschillende hoogten]1
1. Voorwerp
De vereisten inzake de reactie bij brand en het gedrag bij een brand vanaf de buitenzijde die vermeld zijn in deze bijlage, zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
2. Indeling van de gebouwen in functie van het risico verbonden aan de bezetting
De gebouwen worden onderverdeeld in klassen, in functie van het afnemend risico verbonden met het type bezetting :
type 1 : niet zelfredzame bezetters;
type 2 : zelfredzame en slapende bezetters;
type 3 : zelfredzame en wakende bezetters.
Wanneer een gebouw bestaat uit verschillende compartimenten, kan de bezetting of het overeenstemmende type voor elk compartiment afzonderlijk bepaald worden; de desbetreffende voorschriften worden slechts toegepast op het betrokken compartiment.
Op de gemeenschappelijke trappenhuizen en evacuatiewegen worden de voorschriften horende bij het zwaarste risico verbonden met de bezetting toegepast.
De bouwheer of de uitbater bepaalt de typebezetting van het gebouw en/of compartiment en deelt dit mee aan de vergunningverlenende of de controlerende overheid respectievelijk op het moment van de vergunningsaanvraag of op het moment van de controle.
Bij gebrek aan deze informatie wordt het gebouw ingedeeld in de klasse " type 1 ".
3. Lokalen
De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van lokalen met een verhoogd brandrisico omwille van hun gebruik, worden vermeld in tabel I.
TABEL I : RUIMTEN MET VERHOOGD BRANDRISICO INGEVOLGE GEBRUIK
H.G./B.E. M.G./B.M. L.G./B.B.
Technische ruimten, [1 parkings]1, machinekamers, technische schachten [1 , schachten van de liften of goederenliften]1 Locaux techniques, parkings, salles des machines, gaines techniques Verticale wanden
Parois verticales A2-s3, d2 A2-s3, d2 A2-s3, d2
```

### fire-safety-royal-decree-1994 p-89afcca1f93051bc633dba18 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
Plafonds en verlaagde plafonds
Plafonds et faux-plafonds A2-s3, d0** A2-s3, d0** A2-s3, d0**
Vloeren
Sols A2Fl-s2 [1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1
Thermische isolatie van de leidingen*
Isolation thermique des conduits* CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * *
Liftkooien
Cabines d'ascenseur Verticale wanden Parois verticales C-s2, d2 C-s2, d2 E-d2
Plafonds/Plafonds C-s2, d2 C-s2, d2 E-d2
Vloeren/Sols CFl-s2 CFl-s2 EFl
Keukens/Cuisines Verticale wanden Parois verticales
Plafonds/Plafonds
Vloeren/Sols A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend v��r 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend v��r 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-86271f54fa3c25359dce8730 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
De isolatie mag niet van het type EPS (ge�xpandeerd polystyreen) of XPS (ge�xtrudeerd polystyreen) zijn.
6.1.2.2.2 Typeoplossing 2 voor gevel zonder doorlopende luchtspouw
Ter hoogte van de vloer tussen de gelijkvloers en de 1ste verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 4 m, moeten er om de 4 m ��n of meerdere brandwerende schermen worden toegevoegd. (plaat 5.2)
Ter hoogte van de vloer tussen de 2de verdieping en de 3de verdieping moet er een brandwerend scherm worden geplaatst. Indien de afstand tussen dit brandwerend scherm en het vorige brandwerend scherm groter is dan 8 m, moeten er om de 8 m ��n of meerdere brandwerend schermen worden toegevoegd.
Na het vorige brandwerende scherm, moet een brandwerend scherm worden geplaatst:
- hetzij om de 2 bouwlagen;
- hetzij boven of rondom elke opening.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52253)
Een brandwerend scherm is een voorziening die het isolatiemateriaal onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken.
De hieronder beschreven type-oplossingen maken het mogelijk om aan deze vereiste te voldoen:
a) Een onderbreking over de volledige breedte van de gevel door een horizontale strook uit steenwol;
b) Een onderbreking boven elke gevelopening door een horizontale strook uit steenwol;
c) Een omkadering (boven- en zijkanten) rond van elke gevelopening door een horizontale en verticale strook uit steenwol.
De strook uit steenwol heeft ten minste de volgende kenmerken:
- Hoogte/Breedte: 20 cm
- Zijdelingse oversteek (voor de typeoplossing b): 30 cm
- Brandreactieklasse: A2-s3, d0
- Densiteit: 60 kg/m3
- Mechanisch bevestigd
6.1.3 Typeoplossing voor de hoge gebouwen
```

### fire-safety-royal-decree-1994 p-f9a8ad2f57d010c53215eb33 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
Voor de hoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien alle wezenlijke onderdelen, met uitzondering van de buitenbekleding, volledig zijn beschermd ten opzichte van de brand (cf. punt (4) van de tabel V van de punt 6.1.1), en indien de gevel voldoet aan de volgende type-oplossing.
Ter hoogte van de vloer tussen de 1ste verdieping en de 2de verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 8 m, moeten er om de 8 m ��n of meerdere brandwerende schermen worden toegevoegd. (plaat 5.3)
Na het vorige brandwerende scherm, moet een brandwerend scherm om de 2 bouwlagen worden geplaatst.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52254)
Een brandwerend scherm is een voorziening die het isolatiemateriaal en de eventuele luchtspouw onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken.
De hieronder beschreven type-oplossing maakt het mogelijk om aan deze vereiste te voldoen:
- Een onderbreking over de volledige breedte van de gevel door een horizontale strook uit steenwol.
De strook uit steenwol heeft ten minste de volgende kenmerken:
- Hoogte/Breedte: 20 cm
- Brandreactieklasse: A2-s3, d0
- Densiteit: 60 kg/m3
- Mechanisch bevestigd
Bovendien zijn verluchtingsopeningen toegestaan in de brandwerende schermen a rato van maximum 100 cm2 per lopende meter.
6.2 Grootschalige proef
Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens ��n van de volgende testnormen en die voldeed aan de prestatiecriteria gedefinieerd in de volgende documenten:
Testnorm Document waarin de prestatiecriteria worden vermeld
H.G. M.G. L.G.
BS 8414-1 LPS 1581 BRE 135
BS 8414-2 LPS 1582 BRE 135
DIN 4102-20 / Document HR 1882 van de Hoge Raad voor beveiliging tegen brand en ontploffing
```

### fire-safety-royal-decree-1994 p-4a78e8f2a68352b36815597f (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

```text
LEPIR 2 Arr�t� fran�ais du 10 septembre 1970 relatif � la classification des fa�ades vitr�es par rapport au danger d'incendie
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
6.3 Gebouwen met verschillende delen van verschillende hoogten
Voor de gebouwen die verschillende delen van verschillende hoogten bevatten is een verticale opdeling in functie van de conventionele hoogte van elk deel van het gebouw toegestaan.
De voorschriften van punten 6.1 en 6.2 die van toepassing zijn, zijn dan de voorschriften die overeenstemmen met de conventionele hoogte van het beschouwde deel, maar enkel vanaf een horizontale afstand van 5 m van de gevel die het beschouwde deel domineert. (plaat 5.4)
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52255)
6.4 Afwijkende bepalingen
De punten 6.1 tot 6.3 zijn niet van toepassing op de gevels van een gebouw waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022 als het voldoet aan de volgende voorwaarden.
De gevelbekledingen van de lage gebouwen vertonen klasse D-s3, d1.
De gevelbekledingen van de middelhoge en hoge gebouwen vertonen klasse B-s3, d1.
Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste.]2
7. Verhoogde vloeren
In de evacuatiewegen vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse B-s1, d2.
In de lokalen die geen evacuatieweg zijn, vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse C-s1, d2.
De in de twee eerste alinea's vermelde vereisten zijn niet van toepassing op de elektrische- en datakabels.
8. Daken
8.1. Daken van het gebouw
De producten voor de dakbekleding vertonen de kenmerken van de klasse BROOF (t1) of zijn dakbedekkingen bedoeld in punt 3bis3 van bijlage 1. [3 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]3
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003)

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
- daken onder het houten terras: alle platte daken (helling van 0 tot 20� ) die tot de klasse BROOF (t1) behoren.]4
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

### rsz-withholding-overview p-82748d2754e0597e53edb95b (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Het principe van de verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben.
Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden.
De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren.
Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren.
Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer.
```

### rsz-withholding-overview p-f4cb9a08f36715be585e07a5 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Toepassingsgebieden
De reglementering inzake de verplichting tot inhouding op factuur voor sociale en fiscale schulden heeft betrekking op:
werken in onroerende staat, met uitzondering van bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied;
de levering van stortklaar beton als bedoeld in artikel 1, a, vijfde lid, achtentwintigste streepje van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
werken die vallen onder het Paritair Comité voor de bewakings- en/of toezichtdiensten; en
werken in de vleessector.
Juridische bronnen:
Art.30bis/ter van de wet van 27 juni 1969;
```

### rsz-withholding-overview p-49530b685da9d5e9832473a1 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 30ter van de wet van 27 juni 1969 – Koninklijk Besluit van 07 november 1983;
```

### rsz-withholding-faq-invoice p-7e97c5d518e9031e741e504a (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
FAQ – Consultatie, voorbereiding en betaling van de inhouding op factuur
De basisbegrippen
Statuut: weergave van de beslissingen inzake de inhouding op factuur voor sociale en fiscale schulden van een onderneming die onder het toepassingsgebied valt.
Er zijn drie mogelijkheden: in orde (groen) / niet in orde (rood) / niet in het toepassingsgebied (grijs).
Maandelijkse publicatie: de statuten van ondernemingen worden maandelijks bijgewerkt. Dit gebeurt op elke vrijdag na de laatste donderdag van de maand.
Fiscale schuld: schuldentoestand van een onderneming bij de FOD Financiën.
Sociale schuld: schuldentoestand van een onderneming bij RSZ, PDOK/FBZB, of RSVZ. Het RSVZ verzamelt de verschillende schulden die bij de Sociale Verzekeringsfondsen voor zelfstandigen worden geregistreerd.
Neutralisatie: de inhouding op factuur van 15% omwille van het RSVZ-luik wordt niet weergegeven wanneer een algemene bovengrens van 50% inhouding op factuur voor zowel het fiscale als het sociale luik is bereikt.
Onderneming waarvoor er geen inhoudingsplicht geldt: een onderneming waarbij zowel het fiscale als het sociale luik in orde zijn voor alle instanties die betrokken zijn bij het stelsel van de inhouding op factuur (met name FOD Financiën, RSZ, PDOK/FBZB, en RSVZ).
Acroniemen:
FOD Financiën: Federale Overheidsdienst Financiën
RSZ: Rijksdienst voor Sociale Zekerheid
RSVZ: Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen
PDOK: Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidstelsels
FBZB: Fonds voor Bestaanszekerheid van de Bewaking
Wat houdt de inhoudingsplicht op factuur voor sociale en fiscale schulden in en voor wie geldt deze?
Opdrachtgevers, aannemers en onderaannemers die bepaalde geviseerde activiteiten uitvoeren (of laten uitvoeren), moeten nagaan of hun aannemers of onderaannemers sociale schulden (bij de RSZ, het PDOK/FBZB of het RSVZ) of fiscale schulden (bij de FOD Financiën) hebben. Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
Opmerking: opdrachtgevers die als natuurlijke persoon uitsluitend voor privédoeleinden werken laat uitvoeren, vallen niet onder deze verplichting.
Welke sectoren vallen onder de verplichting tot inhouding op factuur?
De verplichting tot inhouding op factuur geldt voor ondernemingen die onder het begrip ‘sociale schuld’ of ‘fiscale schuld’ vallen. Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees.
```

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat (Wet van 22/12/2023, wijziging Koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen).
Wat zijn de risico’s bij het niet toepassen van de inhouding op factuur voor sociale/fiscale schulden?
Opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve boete;
hoofdelijk aansprakelijk te worden gesteld voor het betalen van de fiscale en sociale schulden van hun medecontractant.
Hoe en wanneer moet het sociale en fiscale statuut van ondernemingen worden geconsulteerd?
De consultatie kan individueel worden uitgevoerd op checkinhoudingsplicht.be Nieuw venster, of via de webservice BillRetainment voor een groot aantal ondernemingen of op een geautomatiseerde manier, aan de hand van het identificatienummer van de onderneming (KBO-nummer, intracommunautair btw-nummer, of andere buitenlandse identificatiegegevens).
De consultatie moet zowel bij het aangaan van een contract als vóór elke betaling van een factuur worden uitgevoerd.
Wat betekenen de verschillende antwoorden die ik krijg wanneer ik de webapplicatie checkinhoudingsplicht.be of de webservice Billretainment consulteer?
Groen scherm/noObligation: de onderneming is in orde, dus er moet geen inhouding op de factuur worden toegepast.
Rood scherm/Obligation: de situatie van de onderneming is niet in orde, dus de inhouding op de factuur moet worden toegepast volgens het weergegeven percentage.
Grijs scherm/NotInDomain: de informatie wordt gevraagd voor een onderneming die niet onder het toepassingsgebied valt; er moet dus geen inhouding op de factuur worden toegepast.
Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens. Probeer het later opnieuw.
Welk percentage moet worden toegepast voor inhoudingen op facturen?
Het mechanisme van inhouding op factuur bestaat uit twee afzonderlijke luiken:
Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast.
Het sociale luik vermeldt het statuut inzake inhouding voor sociale schulden. Hier zijn meerdere toe te passen percentages mogelijk:
35%: statuut RSZ (en/of PDOK/FZBZ)
15%: statuut RSVZ
50%: som van bovengenoemde statuten
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### rsz-withholding-faq-invoice p-7cd56ef9fff3f91ac7a313ec (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-withholding-contractors-clients-notice p-1625af96d7713c7c1d20f6bb (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Het koninklijk besluit van 22 oktober 2013 integreert vanaf 1 november 2013 de activiteiten van de vleessector.
De programmawet van 22 december 2023 (wijziging Koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van
het sociaal statuut der zelfstandigen) biedt de mogelijkheid om de sociale schulden binnen het sociaal statuut der
zelfstandigen te integreren in het begrip ‘sociale schuld’ voor werken geviseerd door artikel 30bis van de Wet van
27 juni 1969.
I. Terminologie
1. Werken/activiteiten
Onder werken/activiteiten dient te worden verstaan:
```

### rsz-withholding-contractors-clients-notice p-f65e2c724b361ed10522c2c9 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
art. 30bis (L27/06/1969) :
• De uitvoering, voor een opdrachtgever (bouwheer), van activiteiten beoogd bij artikel 20, § 2 van het
koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de
belasting over de toegevoegde waarde (zie bijlage 1), hetzij elk onroerend werk.
• Voor de toepassing van de §§ 7 tot 9 van art. 30bis, de “andere werken die het voorwerp moeten zijn
van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid
van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers
bij de uitvoering van hun werk". Het begrip “andere werken” betreft gevaarlijke werken in niet-
onroerende staat. Ook al moeten ze gemeld worden via de informaticatoepassing die de RSZ ter
beschikking stelt, toch zijn ze als dusdanig niet het voorwerp van inhoudingen op facturen of van de
hoofdelijke aansprakelijkheid.1
• De levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje van het
koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de
bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden
ervan.
• Een aantal activiteiten uit de land- , tuin- en bosbouw worden expliciet uitgesloten van het
toepassingsgebied.2
```

### rsz-withholding-contractors-clients-notice p-f95d6ca468b7c394cc827a0a (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
art. 30ter (L27/06/1969):
• KB van 27/12/2007 zoals gewijzigd bij het KB van 17/07/2013: de uitvoering, voor een opdrachtgever,
van activiteiten en diensten beschreven in het koninklijk besluit van 7 november 1983 houdende
oprichting van het Paritair Comité voor de bewakingsdiensten.
• KB van 27/12/2007 zoals gewijzigd bij het KB van 22/10/2013: de uitvoering voor een opdrachtgever met
activiteiten in de vleessector in de uitsnijderijen, activiteiten i.v.m. vleesbereidingen en vleesproducten,
het slachten van hoefdieren, gevogelte en konijnen.
2. Opdrachtgever
Onder opdrachtgever dient te worden verstaan eenieder die opdracht geeft om tegen een prijs
werkzaamheden uit te voeren of te laten uitvoeren; in het algemeen valt de opdrachtgever die als
natuurlijke persoon uitsluitend voor privédoeleinden handelt noch onder de bepalingen van artikel 30bis
noch onder de bepalingen van artikel 30ter.
1 Wet van 8 december 2013 (BS van 20/12/2013).
2 Artikel 30bis van de Wet van 27 juni 1969, zoals gewijzigd bij artikel 45 van de Wet houdende diverse bepalingen inzake sociale zaken van 21 december 2018
(B.S. 17/01/2019): “(…) met uitzondering van de volgende werkzaamheden: 1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende
zaden; 2) teelt van rijst; 3) teelt van groenten, meloenen en wortel- en knolgewassen; 4) teelt van suikerriet; 5) teelt van tabak; 6) teelt van vezelgewassen; 7)
teelt van bloemen; 8) teelt van andere eenjarige gewassen; 9) teelt van druiven; 10) teelt van tropisch en subtropisch fruit; 11) teelt van citrusvruchten; 12) teelt
van pit- en steenvruchten; 13) teelt van andere boomvruchten, kleinfruit en noten; 14) teelt van oliehoudende vruchten; 15) teelt van gewassen bestemd voor
de vervaardiging van dranken; 16) teelt van specerijgewassen en van aromatische en medicinale gewassen; 17) teelt van andere meerjarige gewassen; 18)
boomkwekerijen, met uitzondering van bosboomkwekerijen; 19) overige plantenvermeerdering; 20) ondersteunende activiteiten in verband met de teelt van
```

### rsz-withholding-contractors-clients-notice p-3f90f29074a4579c24f04cf0 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
toepassingsgebied:
1. teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2. teelt van rijst;
3. teelt van groenten, meloenen en wortel- en knolgewassen;
4. teelt van suikerriet;
5. teelt van tabak;
6. teelt van vezelgewassen;
7. teelt van bloemen;
8. teelt van andere eenjarige gewassen;
9. teelt van druiven;
10. teelt van tropisch en subtropisch fruit;
11. teelt van citrusvruchten;
12. teelt van pit- en steenvruchten;
13. teelt van andere boomvruchten, kleinfruit en noten;
14. teelt van oliehoudende vruchten;
15. teelt van gewassen bestemd voor de vervaardiging van dranken;
16. teelt van specerijgewassen en van aromatische en medicinale gewassen;
17. teelt van andere meerjarige gewassen;
18. boomkwekerijen, met uitzondering van bosboomkwekerijen;
19. overige plantenvermeerdering;
```

### rsz-withholding-contractors-clients-notice p-10a64382f6f0dd09f0c3f5fc (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
20. ondersteunende activiteiten in verband met de teelt van gewassen;
21. voorbereiden van landbouwvelden;
22. opzetten van een teelt;
23. besproeien van gewassen ook vanuit de lucht;
24. snoeien van fruitbomen en van wijnstokken;
25. overplanten van rijst en uitdunnen van bieten;
26. verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27. ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28. exploitatie van irrigatiesystemen voor de landbouw;
29. bosbouw en andere bosbouwactiviteiten;
30. exploitatie van bossen;
31. verzamelen van in het wild groeiende producten met uitzondering van hout;
32. ondersteunende diensten in verband met de bosbouw;
33. landschapsverzorging.
III. Uitzondering enkel van toepassing op het toepassingsgebied van
het art. 30bis (en op de aanwezigheidsregistratie die eruit
voortvloeit)
De levering van stortklaar beton als bedoeld in artikel 1, a, vijfde lid, achtentwintigste streepje van het
koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de
bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan.
```

### rsz-withholding-contractors-clients-notice p-faf430ac29c89365f6b2adfa (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
IV. Praktische toepassing (art. 20, §2 van het KB nr. 1)
Om praktische redenen wordt een lijst van 27 activiteiten voorgesteld zodat de aannemers, die aangifte
doen, in staat zijn om gemakkelijk de werken te identificeren die worden uitgevoerd door de
onderaannemers waarop zij een beroep doen. Deze lijst wordt vervolledigd door niet exhaustieve
voorbeelden, details en toelichtingen. Er moet worden opgemerkt dat de activiteiten in kwestie worden
bedoeld in de context van de definitie van "alle werk in onroerende staat": bouw, onderhoud, herstelling,
enz.
10
Lijst van de activiteiten die behoren tot het toepassingsgebied van
```

### rsz-withholding-contractors-clients-notice p-8d14f69d7037e52330230aff (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
• van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van
brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
• van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen,
wastafels en meubels met ingebouwde washoek, zuigkappen, ventilators en luchtverversers
waarmee een keuken of badkamer is uitgerust;
• van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2. iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als
de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt
vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te
bedekken oppervlakte ;
3. ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het
reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in
onroerende staat of van een onder 1°, 2° of 3° hierboven bedoelde handelingen.
Voorbeelden van onroerende goederen uit hun aard : de vloer en de kelderverdieping ; de gebouwen : individuele woongelegenheden,
11
appartementsgebouwen, openbare gebouwen, fabrieken, bungalows, chalets, hoeven, garages.
9
II. Uitzondering op art. 20, §2 van het KB nr. 1
Een aantal activiteiten uit de land- , tuin- en bosbouw worden expliciet uitgesloten van het
```

### rsz-withholding-contractors-clients-notice p-835cea407a08e525d4611153 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
a. Verplichting tot inhouding op factuur ................................................................................................. 4
b. Sociale schulden .................................................................................................................................... 4
c. Fiscale schulden ..................................................................................................................................... 5
4. Praktische bepalingen .............................................................................................................................. 5
a. Consultatie .............................................................................................................................................. 5
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden ..................................... 5
c. Voorbereiding van de inhouding en betaling ................................................................................... 6
d. Geldigheidsduur en bijwerking van het statuut ................................................................................. 6
e. Attest voor het beperken van de inhouding op factuur .................................................................. 6
f. Sancties bij nalatigheid van betaling van de inhouding op factuur ................................................. 7
g. Tabel - praktische toepassing van de reglementering ..................................................................... 8
Inleiding
De verplichtingen die aan aannemers van bepaalde werken worden opgelegd door artikel 30bis van de wet van
27 juni 1969 betreffende de sociale zekerheid van de werknemers, zijn gewijzigd. De doorgevoerde wijzigingen
hebben betrekking op het toepassingsgebied van artikel 30bis.
De wet van 29 maart 2012 voert artikel 30ter opnieuw in. Dit artikel heeft dezelfde structuur en dezelfde gevolgen
als artikel 30bis, maar biedt de mogelijkheid om nieuwe activiteitensectoren te integreren in de principes van
hoofdelijke aansprakelijkheid, aangifte van contracten, en inhoudingen op facturen.
Het koninklijk besluit van 17 juli 2013 integreert vanaf 1 september 2013 de bewakings- of toezichtsector (voor de
aangifte van overeenkomsten is de inwerkingtreding op 1 november).
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, � 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, � 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> � 1. Voor de toepassing van dit artikel wordt verstaan onder :
1� [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit� voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de �� 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2� opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3� aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4� onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5� [4 ...]4
� 2. [4 ...]4
� 3. De opdrachtgever die voor de in � 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in � 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van �� 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in � 4, zesde lid, indien hij de ge�iste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is ge�dentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van �� 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in � 4, zesde lid, indien hij de ge�iste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opge�ist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, � 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 � 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle ge�iste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comit� voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a, lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
[9 De]9 aannemer die de in � 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
� 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
� 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in � 1, 1�, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in � 1, 1�, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, � 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in � 1, 1�, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financi�n.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1�, van het Sociaal Strafwetboek]2, die er om vragen.
� 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van � 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van � 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
� 9. [7 De Koning kan de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a, lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
De Koning kan eveneens de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op ��n enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in � 1, 1�, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge � 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
� 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in � 1 vermelde werken uitsluitend voor priv�-doeleinden laat uitvoeren.
� 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a, lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> � 1. Voor de toepassing van dit artikel wordt verstaan onder :
1� [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit� voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a, lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1; excerpt; retrieve the complete passage with source.passages)

```text
[... 566 characters before]
adat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 � 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in � 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in � 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van � 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
� 4. De opdrachtgever die voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in � 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in � 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de �� 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde 
[... 2365 characters after]
```

### rsz-withholding-contractors-clients-notice p-5db32d1792ae9049d88c4cdb (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
gewassen; 21) voorbereiden van landbouwvelden; 22) opzetten van een teelt; 23) besproeien van gewassen ook vanuit de lucht; 24) snoeien van fruitbomen
en van wijnstokken; 25) overplanten van rijst en uitdunnen van bieten; 26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel; 27)
ongediertebestrijding (ook konijnen) met betrekking tot de landbouw; 28) exploitatie van irrigatiesystemen voor de landbouw; 29) bosbouw en andere
bosbouwactiviteiten; 30) exploitatie van bossen; 31) verzamelen van in het wild groeiende producten met uitzondering van hout; 32) ondersteunende diensten
in verband met de bosbouw; 33) landschapsverzorging.”
1
3. Aannemer
Onder aannemer dient te worden verstaan:
a. eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een
opdrachtgever; het komt aan deze aannemer toe om de werkmeldingen te doen.
De Wet van 8 december 2013 (MB 20/12/2013) preciseert het volgende:
"wordt met de aannemer gelijkgesteld:
• Iedere aannemer die zijn eigen opdrachtgever is, m.a.w. die voor eigen rekening geviseerde werken
(werken in onroerende staat) zelf uitvoert of laat uitvoeren om daarna dat onroerend goed geheel of
gedeeltelijk te vervreemden;
• Iedere aannemer3 (uitgezonderd de Staat, federale instellingen van openbaar nut, de Gewesten, de
Gemeenschappen, de Provincies, de Gemeenten, de openbare instellingen voor sociale zekerheid en
andere publiekrechtelijke rechtspersonen die geen economische activiteit uitoefenen) die voor eigen
rekening geviseerde werken uitvoert, zoals bedoeld in § 1, 1°, a) met uitzondering van schoonmaak-
en/of onderhoudsactiviteiten in de zin van artikel 1, § 1, lid 6, van het koninklijk besluit van 9 februari
```

### programme-act-2023-12-22 p-23d186a4b7dc169a2794c7f9 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 64. Artikel 95 van de programmawet van 20 december 2020 wordt vervangen als volgt:
"Art. 95. Een bedrag van 103.205.655 (honderd en drie miljoen tweehonderdenvijfduizend zeshonderdvijfenvijftig) USD wordt verrekend ten laste van de vastleggingskredieten van de algemene uitgavenbegroting voor het begrotingsjaar 2020, sectie 14 - FOD Buitenlandse Zaken, Buitenlandse Handel en Ontwikkelingssamenwerking organisatieafdeling 54, activiteitenprogramma 33, basisallocatie 84.23.06.
Dit bedrag zal in 2020 worden vastgelegd en in 5 schijven uitbetaald gedurende de volgende begrotingsjaren:
2020: 20.641.131 USD
2021: 0
2022: 20.641.131 USD
2023: 20.641.131 USD
2024: 41.282.262 USD.".
TITEL 5. - Zelfstandigen
HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen
Afdeling 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
"Art. 15/1. � 1. Voor de toepassing van dit artikel wordt verstaan onder:
1� werken: de werkzaamheden bedoeld in artikel 30bis, � 1, 1�, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2� opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3� aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4� onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5� sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, � 1, derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, � 1, en wordt op 1 januari van ieder jaar aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5�, verhogen tot maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
� 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen, beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte van werken bedoeld in artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel te vatten.
```

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
� 3. Overeenkomstig artikel 20, � 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
� 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt. De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
� 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan de in � 4 bedoelde verplichting, kan de opdrachtgever of aannemer aan de hand van de gegevens bedoeld in paragraaf 2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit artikel.
� 6. De opdrachtgever die voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels.
De aannemer die voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen.
� 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in � 1 vermelde werken uitsluitend voor priv�doeleinden laat uitvoeren.
� 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### royal-decree-2007-12-27 p-5eb7ac79d1652da70fb81b89 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 43-44
Tekst
HOOFDSTUK I. [1 - Werkingssfeer van artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en
gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en artikel 30ter van de wet van 27 juni 1969
tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der
Pagina 2 van 9 Copyright Belgisch S taatsblad 18-02-2026
arbeiders]1
----------
(1)<KB 2019-12-20/02, art. 15, 010; Inwerkingtreding : 01-01-2020>
```

### royal-decree-2007-12-27 p-e66fe06fdaeab2b70c6c0a6d (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Artikel 1.[1 Voor de sector van de bewakings- en/of toezichtsdiensten zijn de [2 in artikel 53, eerste lid, 1°, b,
van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]2 en
```

### royal-decree-2007-12-27 p-589fa99b71948c71da8ea551 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
artikel 30ter, § 1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders, bedoelde werken of diensten de activiteiten en
diensten beschreven in het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot
vaststelling van het aantal leden ervan.]1
----------
(1)<KB 2013-07-17/22, art. 3, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2019-12-20/02, art. 16, 010; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
Afdeling 1.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
```

### royal-decree-2007-12-27 p-01d0268de2b5560e05ca3ee9 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 2.[1 Voor de vleessector zijnde [3 in artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en
gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]3 en artikel 30ter, § 1, 1°, van de wet van
27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid
der arbeiders, bedoelde werken of diensten :
1° Wat de uitsnijderijen betreft :
a) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b) Primaire opslag;
c) Productie;
d) Finale opslag;
e) Verpakken en etiketteren van het eindproduct;
f) Opslag (gekoeld)en distributie (logistiek).
2° Wat de vleesbereidingen en vleesproducten betreft :
a) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b) Primaire opslag;
c) Grondstofvoorbereiding;
d) Productie van (verse) vleesbereidingen;
e) Productie van vleesproducten;
f) Finale opslag;
g) Verpakken en etiketteren van het eindproduct;
h) Opslag(gekoeld) en distributie(logistiek).
```

### royal-decree-2007-12-27 p-c3c0428bd2f35442e56d5fdb (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
3° Wat het slachten van hoefdieren, gevogelte en konijnen betreft :
a) Ontvangst levende dieren, slachtingsaangifte, lossen en ante mortem-keuring;
b) Primaire opslag,wassen en ontsmetting van veewagens en kisten;
c) slachtproces (onreine deel);
d) Afwerking van het slachtproces (reine deel);
e) Enkel bij gevogelte of konijnen, verpakken en etiketteren van het eindproduct;
f) Opslag (gekoeld) en distributie (logistiek).]1
[2 De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden enkel beoogd indien deze
activiteiten worden uitgevoerd in een slachthuis, uitsnijderij of een bedrijf voor vleesbereidingen en/of bereidingen
van vleesproducten en die te dien einde een erkenning moeten verkrijgen van het Federaal Agentschap voor de
veiligheid van de voedselketen.
De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden niet beoogd indien deze
activiteiten worden uitgevoerd in een inrichting die een erkenning 1.1.3 (Slachting op landbouwbedrijven) moet
verkrijgen, zoals voorzien in bijlage 2 van het koninklijk besluit van 16 januari 2006 tot vaststelling van de nadere
regels van de erkenningen, toelatingen en voorafgaande registraties afgeleverd door het Federaal Agentschap
voor de Veiligheid van de Voedselketen.]2
----------
(1)<KB 2013-10-22/01, art. 2, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2015-12-16/09, art. 1, 008; Inwerkingtreding : 01-07-2015>
(3)<KB 2019-12-20/02, art. 17, 010; Inwerkingtreding : 01-01-2020>
```

### royal-decree-2007-12-27 p-41af165001d1e59c1a43cf1a (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Afdeling 2.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (context by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
� 5. [9 De]9 opdrachtgever die de in � 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[9 De]9 aannemer die de in � 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
� 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
� 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in � 1, 1�, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in � 1, 1�, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, � 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in � 1, 1�, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financi�n.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1�, van het Sociaal Strafwetboek]2, die er om vragen.
[16 � 7/1. De verwerking van gegevens, bedoeld in � 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be�indiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (cited by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
� 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van � 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van � 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
� 9. [7 De Koning kan de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer. [14 De mogelijke beperking van toepassing van � 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De Koning kan eveneens de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op ��n enkele onderaannemer. [14 De mogelijke beperking van toepassing van � 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in � 1, 1�, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge � 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
� 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in � 1 vermelde werken uitsluitend voor priv�-doeleinden laat uitvoeren.
� 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-2cb6eaeb3ed75a7ea7fd01ac (context by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald >
(15)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>
```

### royal-decree-2007-12-27 p-50922e6c6af405d324353960 (context by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
Art. 28.
<Opgeheven bij W 2022-02-28/04, art. 22, 011; Inwerkingtreding : 12-11-2020>
```

### royal-decree-2007-12-27 p-6f180d02a8a4d740c76cd78a (cited by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
Art. 29.De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en
de onderaannemers vrijstellen van betaling van de sommen die krachtens [1 de artikelen 30bis, § 8, en 30ter, §
8,]1 van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast, wanneer zij aantonen dat zij in de
onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van
verantwoorde overmacht.
De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten
name van de overtreders en voor zover geen enkele inbreuk op de wetgeving inzake sociale zekerheid of inzake
werkloosheid of op de sociale wetgeving werd vastgesteld die verband houdt met de werken die niet
overeenkomstig [1 de artikelen 30bis, § 7, en 30ter, § 7,]1 van de genoemde wet werden gemeld.
De krachtens [1 de artikelen 30bis, § 8, en 30ter, § 8, ]1 van die wet toegepaste som kan tot 50 pct. worden
verminderd wanneer de niet-naleving van de verplichting van de aannemer of diegene die met hem wordt
gelijkgesteld en de onderaannemer die een beroep heeft gedaan op een andere onderaannemer als uitzonderlijk
kan worden beschouwd en voor zover ze de verplichtingen naleven die zijn voorgeschreven door de wet van 27
juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de verplichtingen voorgeschreven door het koninklijk
besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van
```

### royal-decree-2007-12-27 p-f9d1a16d1e12ded46b5395e2 (context by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
----------
(1)<KB 2013-07-17/22, art. 8, 005; Inwerkingtreding : 01-09-2013>
HOOFDSTUK V. - Melding van werken aan de Rijksdienst voor Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (context by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en
de eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn
beëindigd, het materiaal en de werknemers van de betrokken aannemer(s) zich niet langer gerechtvaardigd op
de werf bevinden en de werf is opgekuist.
Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de
onderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de
aannemer een aanvang te nemen.
Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid
van de bedoelde onderaannemer op de werf niet langer gerechtvaardigd is omdat de bestelde werken zijn
beëindigd omdat de bestelde werken zijn beëindigd, het materiaal en de werknemers van de betrokken
aannemer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf is opgekuist.
----------
(1)<KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>
```

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (cited by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
Art. 31.Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een
onderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde
waarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1. [1 Artikel 30bis, § 7 is ook niet van
toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde
werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00
EUR.]1
----------
(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>
Pagina 7 van 9 Copyright Belgisch S taatsblad 18-02-2026
HOOFDSTUK VI. - Overgangsbepalingen.
```

### royal-decree-2007-12-27 p-51f7cd8e1176127c7ea6cd78 (context by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de aannemers de aanvragen tot registratie
rechtstreeks bij de bevoegde registratiecommissie of bij de centrale registratiecommissie indienen tot en met de
laatste dag van het trimester binnen hetwelk het in die bepaling vermelde centraal informaticaplatform
operationeel is geworden.
```

### royal-decree-2007-12-27-gazette p-4c965ae89185548123f35deb (context by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
Art. 28. L’Office national de Sécurité sociale peut accorder dispense Art. 28. De Rijksdienst voor Sociale Zekerheid kan gehele vrijstel-
totale de la majoration, qui vient s’ajouter à la retenue encore à verser, ling verlenen van de bijslag die komt bovenop de alsnog te betalen
prévue par l’article 30bis, § 5, de la loi du 27 juin 1969 précitée, lorsque inhouding, bepaald in artikel 30bis, § 5, van vermelde wet van
l’entrepreneur ou les sous-traitants ne sont pas débiteurs de cotisations 27 juni 1969, wanneer de aannemer en de onderaannemers geen
de sécurité sociale. schuldenaar zijn van bijdragen voor sociale zekerheid.
Dispense de 50 p.c. de ladite majoration peut être accordée lorsque le Vrijstelling van 50 pct. van deze opslag kan worden verleend
non-paiement est la conséquence de circonstances exceptionnelles. wanneer de niet-betaling het gevolg is van uitzonderlijke omstandig-
heden.
```

### royal-decree-2007-12-27-gazette p-7092b0b16fc1422e3b900667 (cited by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
Art. 29. L’Office national de Sécurité sociale peut exonérer l’entre- Art. 29. De Rijksdienst voor Sociale Zekerheid kan de aannemer of
preneur ou celui qui y est assimilé et les sous-traitants du paiement des diegene die met hem wordt gelijkgesteld en de onderaannemers
sommes appliquées en vertu de l’article 30bis, § 8, de la loi du vrijstellen van betaling van de sommen die krachtens artikel 30bis, § 8,
27 juin 1969 précitée à l’article 1er, lorsqu’ils établissent qu’ils ont été van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast,
dans l’impossibilité de remplir leurs obligations dans les délais en wanneer zij aantonen dat zij in de onmogelijkheid verkeerden hun
raison d’un cas de force majeure dûment justifié. verplichtingen binnen een redelijke termijn na te komen ingevolge een
geval van verantwoorde overmacht.
L’exonération peut également être accordée lorsqu’il s’agit d’une De vrijstelling kan ook worden toegekend wanneer het gaat om een
première infraction à cette disposition dans le chef du contrevenant et eerste overtreding op die bepalingen ten name van de overtreders en
pour autant qu’en rapport avec les travaux non renseignés conformé- voor zover geen enkele inbreuk op de wetgeving inzake sociale
ment au prescrit de l’article 30bis, § 7, de la loi précitée, aucune zekerheid of inzake werkloosheid of op de sociale wetgeving werd
infraction à la législation de la sécurité sociale ou du chômage ou à la vastgesteld die verband houdt met de werken die niet overeenkomstig
législation sociale n’a été constatée. artikel 30bis, § 7, van de genoemde wet werden gemeld.
La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut De krachtens artikel 30bis, § 8, van die wet toegepaste som kan tot
être diminuée de 50 p.c. lorsque le non-respect de l’obligation de 50 pct. worden verminderd wanneer de niet-naleving van de verplich-
l’entrepreneur ou celui qui y est assimilé et du sous-traitant qui a fait ting van de aannemer of diegene die met hem wordt gelijkgesteld en de
appel à un autre sous-traitant peut être considéré comme exceptionnel onderaannemer die een beroep heeft gedaan op een andere onderaan-
et qu’ils se sont conformés aux obligations prescrites par la loi du nemer als uitzonderlijk kan worden beschouwd en voor zover ze de
27 juin 1969 et ses arrêtés d’exécution, ainsi qu’aux obligations verplichtingen naleven die zijn voorgeschreven door de wet van
prescrites par l’arrêté royal du 5 novembre 2002 instaurant une 27 juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de
```

### royal-decree-2007-12-27-gazette p-022b0220d004bc4ce915502a (context by lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1)

```text
déclaration immédiate de l’emploi, en application de l’article 38 de la verplichtingen voorgeschreven door het koninklijk besluit van 5 novem-
loi du 26 juillet 1996 portant modernisation de la sécurité sociale et ber 2002 tot invoering van een onmiddellijke aangifte van tewerkstel-
assurant la viabilité des régimes légaux des pensions. ling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot
modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
CHAPITRE V. — Communication de travaux HOOFDSTUK V. — Melding van werken
à l’Office national de Sécurité sociale aan de Rijksdienst voor Sociale Zekerheid
```

