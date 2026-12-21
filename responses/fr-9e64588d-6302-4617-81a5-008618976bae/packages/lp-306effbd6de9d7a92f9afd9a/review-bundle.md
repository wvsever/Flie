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
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 }
]
```

## lk-12652118-1aff-4fa8-9e1b-4f04c856b794

- inputSha256: `324911b605c13449fa378b89b0f0149be4f75c91a062b7de9b39b1be098748dd`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-e1cd8d157d07028de53eb471 (context), collective-agreements-act-1968/p-530ea54b11f6643ccc3e97ba (cited), collective-agreements-act-1968/p-efcec0a5b4db6b97220a8525 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-12652118-1aff-4fa8-9e1b-4f04c856b794","kind":"threshold","title":"Quorum and unanimity for joint committee deliberations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"De paritaire comit�s en subcomit�s beraadslagen en beslissen alleen dan geldig"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>"}],"actor":{"text":"Joint committees and subcommittees.","evidenceIds":["e1"]},"action":{"text":"Deliberate and decide validly only when at least half of the employer members and half of the employee members (full or substitute) are present; decisions are unanimous among members present unless a special law provides otherwise.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"With agreement of all organisations at the start and a chair's decision, one member per represented organisation on each side suffices.","evidenceIds":["e3"]}],"timing":[{"text":"Current wording in force 3 July 2020 per footnote.","evidenceIds":["e5"]}],"quantities":[{"text":"At least half of each side present.","evidenceIds":["e2"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Internal procedure of joint bodies; no direct effect on Flie's behaviour.","No executable rule; empty collections do not imply absence."]}
```

## lk-222ce3e8-f84f-4828-a605-1d25d3ba313a

- inputSha256: `76782858eed15df428bcd0c849be567472038815858f5f30e594145ffdafb080`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), rsz-withholding-overview/p-f4cb9a08f36715be585e07a5 (cited), rsz-withholding-overview/p-49530b685da9d5e9832473a1 (context), rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (cited), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-faq-invoice/p-7cd56ef9fff3f91ac7a313ec (context), rsz-withholding-contractors-clients-notice/p-1625af96d7713c7c1d20f6bb (cited), rsz-withholding-contractors-clients-notice/p-f65e2c724b361ed10522c2c9 (cited), rsz-withholding-contractors-clients-notice/p-f95d6ca468b7c394cc827a0a (cited), rsz-withholding-contractors-clients-notice/p-3f90f29074a4579c24f04cf0 (cited), rsz-withholding-contractors-clients-notice/p-10a64382f6f0dd09f0c3f5fc (cited), rsz-withholding-contractors-clients-notice/p-faf430ac29c89365f6b2adfa (context), rsz-withholding-contractors-clients-notice/p-8d14f69d7037e52330230aff (context), rsz-withholding-contractors-clients-notice/p-835cea407a08e525d4611153 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (cited), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), rsz-withholding-contractors-clients-notice/p-5db32d1792ae9049d88c4cdb (context), programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (context), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context), royal-decree-2007-12-27/p-5eb7ac79d1652da70fb81b89 (context), royal-decree-2007-12-27/p-e66fe06fdaeab2b70c6c0a6d (cited), royal-decree-2007-12-27/p-589fa99b71948c71da8ea551 (cited), royal-decree-2007-12-27/p-01d0268de2b5560e05ca3ee9 (cited), royal-decree-2007-12-27/p-c3c0428bd2f35442e56d5fdb (cited), royal-decree-2007-12-27/p-41af165001d1e59c1a43cf1a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-222ce3e8-f84f-4828-a605-1d25d3ba313a","kind":"definition","title":"Scope of invoice withholding: the works of art. 30bis, § 1, 1°, a) (VAT-decree works and ready-mix concrete), security and meat sectors; RSVZ part: the law reading and RSZ's narrower FAQ reading differ on ready-mix concrete","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"werken in onroerende staat, met uitzondering van bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied;"},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"de levering van stortklaar beton"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"werken die vallen onder het Paritair Comité voor de bewakings- en/of toezichtdiensten; en\nwerken in de vleessector."},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"Art.30bis/ter van de wet van 27 juni 1969;"},{"id":"e5","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat"},{"id":"e6","sourceId":"rsz-withholding-faq-invoice","passageId":"p-7e97c5d518e9031e741e504a","quote":"Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees."},{"id":"e7","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"werken in de vleessector."},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f65e2c724b361ed10522c2c9","quote":"belasting over de toegevoegde waarde (zie bijlage 1), hetzij elk onroerend werk."},{"id":"e9","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f65e2c724b361ed10522c2c9","quote":"beschikking stelt, toch zijn ze als dusdanig niet het voorwerp van inhoudingen op facturen of van de"},{"id":"e10","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f65e2c724b361ed10522c2c9","quote":"De levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje"},{"id":"e11","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-10a64382f6f0dd09f0c3f5fc","quote":"De levering van stortklaar beton als bedoeld in artikel 1, a, vijfde lid, achtentwintigste streepje"},{"id":"e12","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-10a64382f6f0dd09f0c3f5fc","quote":"33. landschapsverzorging."},{"id":"e13","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3f90f29074a4579c24f04cf0","quote":"1. teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;"},{"id":"e14","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-1625af96d7713c7c1d20f6bb","quote":"zelfstandigen te integreren in het begrip ‘sociale schuld’ voor werken geviseerd door artikel 30bis van de Wet van"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"de werkzaamheden die zijn vermeld in artikel 20,"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975"},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte"},{"id":"e19","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e20","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft"},{"id":"e21","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft"},{"id":"e22","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"Artikel 30bis van de Wet van 27 juni 1969, zoals gewijzigd bij artikel 45 van de Wet houdende diverse bepalingen inzake sociale zaken van 21 december 2018"},{"id":"e23","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e24","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"activiteiten en diensten beschreven in het koninklijk besluit van 7 november 1983"},{"id":"e25","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"het slachten van hoefdieren, gevogelte en konijnen"},{"id":"e26","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:"},{"id":"e27","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"werken: de werkzaamheden bedoeld in artikel 30bis"},{"id":"e28","sourceId":"royal-decree-2007-12-27","passageId":"p-e66fe06fdaeab2b70c6c0a6d","quote":"Voor de sector van de bewakings- en/of toezichtsdiensten zijn de"},{"id":"e29","sourceId":"royal-decree-2007-12-27","passageId":"p-589fa99b71948c71da8ea551","quote":"benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten"},{"id":"e30","sourceId":"royal-decree-2007-12-27","passageId":"p-01d0268de2b5560e05ca3ee9","quote":"Voor de vleessector zijnde"},{"id":"e31","sourceId":"royal-decree-2007-12-27","passageId":"p-01d0268de2b5560e05ca3ee9","quote":"1° Wat de uitsnijderijen betreft :"},{"id":"e32","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"3° Wat het slachten van hoefdieren, gevogelte en konijnen betreft :"},{"id":"e33","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden enkel beoogd indien deze"},{"id":"e34","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden niet beoogd indien deze"},{"id":"e35","sourceId":"royal-decree-2007-12-27","passageId":"p-589fa99b71948c71da8ea551","quote":"(1)<KB 2013-07-17/22, art. 3, 005; Inwerkingtreding : 01-09-2013>"},{"id":"e36","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"(1)<KB 2013-10-22/01, art. 2, 006; Inwerkingtreding : 01-11-2013>"}],"actor":{"text":"The scope below defines the works, not a sector test on the payer. The duty to withhold falls on a principal who pays part or all of the price to a contractor, and on a contractor who pays a subcontractor, where that payee has social debts at the moment of payment (art. 30bis, § 4). A natural person ordering the works exclusively for private purposes is outside art. 30bis (§ 10).","evidenceIds":["e19","e20","e21"]},"action":{"text":"Art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 defines the covered works as the activities listed in art. 20, § 2 of VAT royal decree no. 1 of 29 December 1992 and the delivery of ready-mix concrete as defined in art. 1, a, fourth paragraph, 28th indent of the PC 124 royal decree of 4 March 1975, minus the 33 listed agricultural, horticultural and forestry activities. RSZ's guidance words this as works in immovable property plus ready-mix concrete. Art. 30ter, § 1, 1° leaves the activities of the security and meat sectors to the King, and the royal decree of 27 December 2007 defines them (the binding instrument): art. 1 for the sector of the security and/or surveillance services, namely the activities and services described in the royal decree of 7 November 1983 on the Joint Committee for those services (annotated as in force from 1 September 2013); art. 2 for the meat sector, namely, for cutting plants, meat preparations and meat products, and the slaughter of ungulates, poultry and rabbits, the listed activities from receipt of raw materials or live animals to storage and distribution. The same articles define the sectors for art. 53, first paragraph, 1°, b) of the Recovery Code (the tax part). RSZ's notice describes the same sectors and corroborates them as guidance.","evidenceIds":["e1","e2","e3","e7","e8","e10","e11","e15","e16","e24","e25","e28","e29","e30","e31","e32"]},"conditions":[{"text":"The guidance names art. 30bis/30ter of the Act of 27 June 1969 among the legal bases.","evidenceIds":["e4"]},{"text":"Guidance wording of the actor: RSZ's FAQ describes the undertakings concerned as those carrying out works in the sectors construction, security or meat processing; the Act itself ties the duties to the works, not to the payer's sector.","evidenceIds":["e6"]},{"text":"RSVZ part (self-employed social debts), reading of the legal instrument, which is the default: art. 15/1, § 1, 1° of royal decree no. 38 of 27 July 1967 defines 'works' as the works of art. 30bis, § 1, 1°, a) of the Act, which include the delivery of ready-mix concrete. On this reading the RSVZ part covers the same works as the social part (not the art. 30ter sectors and not the declared 'other works' of point b)). RSZ's notice likewise says the self-employed social debts are integrated for works covered by art. 30bis.","evidenceIds":["e17","e15","e16","e14","e26","e27"]},{"text":"RSVZ part, reading of RSZ's FAQ (guidance, a different reading): 'the obligation applies only to works in immovable property'. On that reading ready-mix concrete deliveries would be outside the RSVZ part. The two readings differ only on ready-mix concrete deliveries. Guidance does not change the default; the company's administrator decides which value the company applies, after consulting its own advisor, and it is the company's own unvalidated choice. Alternative reading of the FAQ sentence: it may instead contrast works in immovable property with the art. 30ter sectors (security, meat), which are not works in immovable property, rather than excluding ready-mix concrete; on that reading the FAQ and art. 15/1, § 1, 1° of royal decree no. 38 do not conflict. The guidance does not settle which reading is meant.","evidenceIds":["e5"]},{"text":"Meat sector (royal decree of 27 December 2007, art. 2, as amended): the listed activities are covered only when carried out in a slaughterhouse, cutting plant or business for meat preparations and/or meat products that must obtain an approval from the Federal Agency for the Safety of the Food Chain; they are not covered when carried out in an establishment that needs approval 1.1.3 (slaughter on farms).","evidenceIds":["e33","e34"]}],"exceptions":[{"text":"Certain agricultural, horticultural and forestry activities explicitly excluded from the scope: the 33 activities, from cultivation of cereals to landscape care, listed in art. 30bis, § 1, 1°, a) as amended by art. 45 of the Act of 21 December 2018 (in force 1 April 2019); RSZ's notice lists the same 33 and cites that amendment.","evidenceIds":["e1","e13","e12","e22","e23"]},{"text":"The 'other works' (works that must be the subject of a prior declaration under the Act of 4 August 1996) are brought in by art. 30bis, § 1, 1°, b) only 'for the application of §§ 7 to 9' (declaration of works), so the joint liability of § 3 and the withholding of § 4 do not reach them; RSZ's notice states the same (INSTRUCTION).","evidenceIds":["e9","e18"]}],"timing":[{"text":"Royal decree of 27 December 2007, art. 1 (security sector): annotated as inserted by royal decree 2013-07-17/22, in force from 1 September 2013; art. 2 (meat sector) is annotated as inserted by royal decree 2013-10-22/01, in force from 1 November 2013. The annotation is not itself the legal instrument.","evidenceIds":["e35","e36"]}],"limitations":["Initial review (Fable and Opus): the proposition first stated only the guidance reading of the RSVZ scope ('only works in immovable property'). It now gives the reading of the legal instrument as the default (art. 15/1, § 1, 1° of royal decree no. 38 via art. 30bis, § 1, 1°, a) of the Act, which includes ready-mix concrete delivery) and RSZ's FAQ as a separate, narrower guidance reading, both cited. The conflict affects Flie's behaviour only for ready-mix concrete deliveries; it is recorded once in the open-question register as row 62 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d with both readings and their sources. The in-force date and first withholding date of the RSVZ part (30 October 2026 per RSVZ guidance) are not restated here; see lk-67bbe499-47ca-4496-aae6-fbfbfd282967, whose title speaks of immovable works and may need the same qualification. lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053 records the art. 30bis, § 1, 1°, a) definition.","RSZ's FAQ attributes its 'only works in immovable property' wording to the Act of 22/12/2023 amending royal decree no. 38. That Act is archived (programme-act-2023-12-22) and was read for this point: its art. 65 inserts art. 15/1 into royal decree no. 38 with the same definition, 'werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a)' (e26, e27), so the Act the FAQ names supports the default reading and not the narrower one. A search of the Act for 'onroerende staat' and 'stortklaar' found no provision limiting the RSVZ part to immovable works. If a later instrument narrows the RSVZ scope, the default changes only by that legal instrument, not by the FAQ; the open question is Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (row 62).","Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","RSZ's notice (`rsz-withholding-contractors-clients-notice`, INSTRUCTION, undated) gives the 33 excluded agricultural, horticultural and forestry activities, the description of 'works in immovable property' of art. 20, § 2 of VAT royal decree no. 1 (annex 1) and a practical list of 27 activities. The notice cites the ready-mix concrete definition once as art. 1, a, 'vierde lid' and once as 'vijfde lid', 28th indent, of the royal decree of 4 March 1975; that decree was not checked. The 33-item exclusion list in the notice was compared with art. 30bis, § 1, 1°, a) of the Act (archived, in force and future-law versions) and is identical; the Act and art. 53, 1°, a) of the Recovery Code say 'vierde lid', so the 'vijfde lid' in RSZ's overview page and the notice's section III is a discrepancy in guidance.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","Follow-up 2026-12-10: RSZ's notice was added as a second guidance source: immovable works by reference to art. 20, § 2 of VAT royal decree no. 1, the 33 excluded activities, ready-mix concrete, and a new exception for declared 'other works', which carry no withholding. The limitation that said the exclusion list was not available is corrected. The notice's internal 'vierde'/'vijfde lid' inconsistency for ready-mix concrete is noted; the Act's own text says 'vierde lid' (see above).","LR5 improvement 2026-12-10: the security and meat sectors of art. 30ter now rest on the royal decree of 27 December 2007, arts. 1 and 2 (royal-decree-2007-12-27, archived consolidation), with RSZ's notice kept as corroborating guidance; art. 1 is annotated as in force from 1 September 2013 and art. 2 from 1 November 2013 (amended from 1 July 2015 and 1 January 2020). The title covers the social part and, for the security and meat sectors, the tax part defined by the same articles; the definition of art. 53, first paragraph, 1°, a) of the Recovery Code for the other works is not cited as evidence here. The alternative reading of RSZ's FAQ sentence is added to the RSVZ conditions. This record stays one scope definition: the payer's withholding duties (art. 30bis, § 4; art. 30ter for its sectors; art. 15/1 of royal decree no. 38 for the RSVZ part, with its own trigger) are not restated or analysed here."]}
```

## lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912

- inputSha256: `22abc83be341c3225d01cc0586d5b5b85aef021b2afb14a0e01206866035c6b9`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (cited), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912","kind":"obligation","title":"Collective agreement in a joint body must be concluded by all organisations represented in it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"Organisations represented in a joint body (joint committee or subcommittee).","evidenceIds":["e1"]},"action":{"text":"An agreement in a joint body must be concluded by all represented organisations.","evidenceIds":["e1"]},"exceptions":[{"text":"Without prejudice to art. 5bis, third para., of the Act of 29 May 1952 on the National Labour Council (not archived here).","evidenceIds":["e2"]}],"timing":[{"text":"Current wording in force 1 January 2010 per footnote.","evidenceIds":["e3"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Art. 5bis of the 1952 Act is not read.","No executable rule; empty collections do not imply absence."]}
```

## lk-4eb3cba7-761a-4a2d-a955-ec9241decc84

- inputSha256: `97f46d71400295ca941cf4ae2cc076240fe7d1af5be25109326dd7793a2a0d5e`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-b3925d9ea981598bb7f2e7c6 (context), cao-deposit-notice-2023-12-15/p-c6ac3e865a8e15f790beaacb (cited), cao-deposit-notice-2023-12-15/p-b08aee5500dc9b1635cadc07 (context), cao-deposit-notice-2023-12-15/p-f9f8901cc7b1b4620a98716d (cited), cao-deposit-notice-2023-12-15/p-2e4de1cbc0aa83b344503ef5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4eb3cba7-761a-4a2d-a955-ec9241decc84","kind":"reference","title":"Deposit notices can list a final act (slotakte) bundling several agreements, whose own registration numbers lack the committee suffix","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-c6ac3e865a8e15f790beaacb","quote":"- onderwerp : Slotakte van 7 collectieve arbeidsovereenkomsten d.d. 19/09/2023\n- registratienummer : 183444/CS/1020200."},{"id":"e2","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-c6ac3e865a8e15f790beaacb","quote":"- registratienummer : 183437/CO/ ."},{"id":"e3","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-f9f8901cc7b1b4620a98716d","quote":"- onderwerp : Slotakte van 7 cao's van 19 september 2023\n- registratienummer : 183480/CS/1020400."},{"id":"e4","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-f9f8901cc7b1b4620a98716d","quote":"1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023."}],"actor":{"text":"Anyone parsing or recording Gazette deposit notices (for Flie: an administrator recording which agreements apply).","evidenceIds":["e1"]},"action":{"text":"Recognise that a notice entry may be a final act registered with a \"/CS/\" number and followed by numbered agreements whose registration numbers end in \"/CO/ .\" without the committee code.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research package rq-44f353feb20972b07ed4793fec1931a6; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Format observation from two quarry subcommittee entries (PSC 102.02 and 102.04), not construction rules. All other entries in this package (jute bags, tailoring, technical inspection bodies, leather, printing, recovery of products, tile and brick works, quarries) are outside Flie's construction scope and were not turned into claims. Whether the CS number or the CO number is the authoritative identifier for each agreement is not verified.","No executable rule; empty collections do not imply absence."]}
```

## lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02

- inputSha256: `df436fabee5f28087948a1b19d7edbe5c15716557eba7b867a1d2c32b8a2308e`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-df4c734ca63acd00e608a170 (context), cao-deposit-notice-2023-12-15/p-2b9f5b42008d2435eb0ce256 (cited), cao-deposit-notice-2023-12-15/p-a7470766299776fe83ff3631 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02","kind":"reference","title":"Deposit notice (2023) identifies PSC 106.02 (concrete industry) agreement 183476 on a supplementary allowance for landing-job time credit","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-2b9f5b42008d2435eb0ce256","quote":"PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE\nCollectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.\n- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan\n- uitvoering van overeenkomst nummer 110211 van 27/06/2012\n- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen\n- registratienummer : 183476/CO/1060200."}],"actor":{"text":"PSC 106.02 joint subcommittee for the concrete industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 183476 of 22 September 2023 on a supplementary allowance for landing-job time credit, implementing agreement 110211.","evidenceIds":["e1"]},"timing":[{"text":"Valid 1 July 2023 to 30 June 2025 with termination clause (expired per stated validity).","evidenceIds":["e1"]}],"limitations":["Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Concrete products industry, not PC 124 construction. Expired per stated validity.","No executable rule; empty collections do not imply absence."]}
```

## lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29

- inputSha256: `1b6faa2fb3309a28167e5cfba9825c597a0c0d70f65f236e1d52df749a549e81`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2022-08-05/p-b02e0e80c41dec76a8f3cfec (context), cao-deposit-notice-2022-08-05/p-d10f75546f2641921ece1ff6 (cited), cao-deposit-notice-2022-08-05/p-37d9ace0c1876636354b51a3 (cited), cao-deposit-notice-2022-08-05/p-8f8c34828de33aa57d48b576 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29","kind":"reference","title":"Deposit notice 5 August 2022: PSC 106.02 (concrete industry) agreement of 25 March 2022 on transport costs, registered 174156, valid 1 February 2022 to 31 January 2023","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2022-08-05","passageId":"p-d10f75546f2641921ece1ff6","quote":"PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE\nCollectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.\n- onderwerp : Vervoerkosten\n- geldigheidsduur : van 01/02/2022 tot 31/01/2023, met opzeggingsbeding"},{"id":"e2","sourceId":"cao-deposit-notice-2022-08-05","passageId":"p-37d9ace0c1876636354b51a3","quote":"- registratienummer : 174156/CO/1060200."}],"actor":{"text":"Joint subcommittee for the concrete industry (registration suffix 1060200, i.e. PSC 106.02).","evidenceIds":["e1","e2"]},"action":{"text":"Concluded a collective agreement on transport costs on 25 March 2022 (deposited 5 April 2022, registered 15 July 2022).","evidenceIds":["e1"]},"timing":[{"text":"Valid from 1 February 2022 to 31 January 2023, with a termination clause.","evidenceIds":["e1"]}],"quantities":[{"text":"Registration number 174156/CO/1060200.","evidenceIds":["e2"]}],"limitations":["Belgian Official Gazette notice of 5 August 2022 listing deposited collective agreements (archived web page). A deposit notice only records registration of an agreement; it does not reproduce its content, does not show whether it was made generally binding by royal decree, and is not itself the agreement. Content, scope and binding status were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The registration number is in the next passage; pairing it with this entry follows the notice's layout. The PSC number 106.02 is inferred from the registration suffix, not stated. The concrete products industry is distinct from PC 124 construction; relevant only to companies under that subcommittee. The agreement has expired per its stated term; successors were not checked."]}
```

## lk-d8f14ba0-6748-48a0-bc0d-83084afa2366

- inputSha256: `28a36a420816f8d6573dca3baffdf10c5fcf01260884d8af058d86b48a593ac0`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-773bce9afb1625f27c693bdb (context), collective-agreements-act-1968/p-8c81dd1adf933828e5de2bb8 (cited), collective-agreements-act-1968/p-5cca8d4f7dd38725d79fb648 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d8f14ba0-6748-48a0-bc0d-83084afa2366","kind":"reference","title":"Organisations may litigate on collective agreements; damages from organisations only where the agreement expressly provides","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-8c81dd1adf933828e5de2bb8","quote":"De organisaties mogen in rechte optreden in alle geschillen die uit de toepassing van deze wet kunnen ontstaan en ter verdediging van de rechten welke haar leden putten in de door haar gesloten overeenkomsten."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-8c81dd1adf933828e5de2bb8","quote":"Het optreden van de organisaties laat het recht van de leden onverkort om zelf op te treden"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-8c81dd1adf933828e5de2bb8","quote":"Van de organisaties kan evenwel maar schadevergoeding wegens niet-naleving van de uit een overeenkomst voortvloeiende verplichtingen worden gevorderd in de mate waarin zulks door de overeenkomst uitdrukkelijk is geregeld."}],"actor":{"text":"Representative organisations (employer and employee organisations) and their members.","evidenceIds":["e1","e2"]},"action":{"text":"Organisations may act in court in disputes on the Act and to defend members' rights under agreements they concluded; members keep their own right to act. Damages for non-performance may be claimed from an organisation only to the extent the agreement expressly provides.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Litigation standing only; little direct effect on payroll or time recording.","No executable rule; empty collections do not imply absence."]}
```

## lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669

- inputSha256: `f98ff1f3f21b1a3849a3bcf132bf9544e483ae1c6142a106ae47ee240e7fe814`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669","kind":"reference","title":"Act of 5 December 1968 on collective labour agreements: publication, entry into force and consolidation date of the archived copy","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Publicatie: 15 januari 1969"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023"}],"actor":{"text":"Researchers and reviewers using this archived copy as the source for collective-agreement rules.","evidenceIds":["e1"]},"action":{"text":"Treat the archived text as the Act of 5 December 1968 published 15 January 1969, in force 15 July 1969, consolidated by Justel with text updates up to 27 January 2023.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Publication 15 January 1969; entry into force 15 July 1969; consolidation up to 27 January 2023.","evidenceIds":["e2","e3","e4"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Navigation metadata only, not a substantive rule. Check whether Justel has published amendments after 27 January 2023 before relying on any article.","No executable rule; empty collections do not imply absence."]}
```

## lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7

- inputSha256: `1846cef4c0cf7e831cd54b3b85b994b0d0300e202d516721a15eba973c60ab48`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (context), royal-decree-2007-12-27-gazette/p-1d90a79dc6ea6073883c4dc6 (cited), royal-decree-2007-12-27-gazette/p-8e3ad3ac1300f77695d06d6e (cited), royal-decree-2007-12-27-gazette/p-e3850be47fa7c1f7de2bd9a2 (cited), royal-decree-2007-12-27-gazette/p-d5ce6fb1c3431e5e1f2d78b9 (cited), royal-decree-2007-12-27-gazette/p-25aae485c36a402d9a2cc375 (cited), royal-decree-2007-12-27-gazette/p-d42e2a95c16ac8cc4e8234f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7","kind":"obligation","title":"Royal decree of 27 December 2007 (as first published), article 2 § 1: conditions an entrepreneur had to meet to be registered as contractor","actor":{"text":"Registration commission deciding on registration as contractor; applicant entrepreneur.","evidenceIds":["e1","e2"]},"action":{"text":"Registration as contractor is granted only to entrepreneurs meeting the article 2 § 1 conditions at the time of the commission's decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Enrolment in the Crossroads Bank for Enterprises as commercial or craft enterprise (or equivalent EEA register); enterprise number activated for VAT (or EEA VAT number for foreign applicants); identified as employer where applicable.","evidenceIds":["e3","e4","e5"]},{"text":"Not bankrupt (save excusability or rehabilitation), not banned, no liability for debts of a bankrupt company in the previous five years, no serious or repeated infringements.","evidenceIds":["e6","e7"]},{"text":"No arrears of wages, taxes, prepayments, social security or subsistence-fund contributions; sufficient financial, administrative and technical means.","evidenceIds":["e8","e10"]}],"exceptions":[{"text":"Sums covered by a duly respected repayment plan are not arrears.","evidenceIds":["e9"]}],"timing":[{"text":"Conditions assessed at the time of the registration commission's decision; several look back five years.","evidenceIds":["e2","e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Contractor registration (enregistrement / registratie) was later abolished; verify current law before any use. This proposition describes the text as first published only.","Cross-check 2026-12-08: in the consolidated copy royal-decree-2007-12-27 art. 2 now designates meat-sector activities (text inserted by the royal decree of 22.10.2013, in force 1 November 2013, p-01d0268de2b5560e05ca3ee9, p-c3c0428bd2f35442e56d5fdb), so the original registration text of art. 2 survives only in the gazette copy. Article 2 §§ 2-4 extend registration to temporary/internal/civil partnerships, approved social-economy enterprises and approved temporary-work agencies (neighbouring passages, not cited). Conditions 1°, 6°, 7°, 9°, 10° and 13° are summarised but only partly quoted.","Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"qu’aux entrepreneurs qui, au moment de la décision de la commission"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"2° pour une activité visée à l’article 1er, être inscrit, soit dans la"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8e3ad3ac1300f77695d06d6e","quote":"3° a. soit disposer d’un numéro d’entreprise attribué par la Banque-"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8e3ad3ac1300f77695d06d6e","quote":"4° le cas échéant, être identifié comme employeur conformément aux"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e3850be47fa7c1f7de2bd9a2","quote":"5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e3850be47fa7c1f7de2bd9a2","quote":"8° durant la période de cinq ans précédant la décision de la"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d5ce6fb1c3431e5e1f2d78b9","quote":"11° ne pas être redevable d’arriérés de salaires, d’impôts, de"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d5ce6fb1c3431e5e1f2d78b9","quote":"sommes pour lesquelles il existe un plan d’apurement dûment respecté;"},{"id":"e10","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-25aae485c36a402d9a2cc375","quote":"12° avoir les moyens financiers, administratifs et techniques suffi-"}]}
```

## lk-ff882596-407a-477e-9f85-2c5ba683ca3f

- inputSha256: `8b11c971c3018d8d259d53adbb6609310b15eff0030dbd9e44910f07b8cdfc39`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (context), royal-decree-2007-12-27-gazette/p-b04df1aafecf56af98f92134 (cited), royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (cited), royal-decree-2007-12-27-gazette/p-a2c384e0d588b4b090f12f96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ff882596-407a-477e-9f85-2c5ba683ca3f","kind":"deadline","title":"Royal decree 27 December 2007 art. 5 §1, last paragraphs: enterprise counter requests missing documents and sets the deadline","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"In voorkomend geval vraagt het ondernemingsloket aan de aanvra-"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"Het ondernemingsloket bepaalt de termijn binnen dewelke de"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8eac12a61656e65e57edb4c5","quote":"stukken moeten worden voorgelegd."}],"actor":{"text":"Enterprise counter (ondernemingsloket) filing a contractor registration application.","evidenceIds":["e1"]},"action":{"text":"Request missing documents, or documents for which no useful data is in the Crossroads Bank for Enterprises or another accessible public database, from the applicant.","evidenceIds":["e1"]},"timing":[{"text":"The counter sets the period within which the documents must be produced; no fixed number of days is stated.","evidenceIds":["e2","e3"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 5 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-81f50f6e86ef4be7f3769694); there is no current registration rule in this decree, so no proposition states one."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### collective-agreements-act-1968 p-e1cd8d157d07028de53eb471 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 46. De Koning bepaalt de toekenningsvoorwaarden en het bedrag van de vergoedingen die worden toegekend aan de voorzitters, ondervoorzitters, leden en secretarissen van de paritaire comit�s en subcomit�s.
AFDELING III. _ WERKING.
```

### collective-agreements-act-1968 p-530ea54b11f6643ccc3e97ba (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 47.[1 � 1. De paritaire comit�s en subcomit�s beraadslagen en beslissen alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn.
Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter kunnen de leden van de paritaire comit�s en subcomit�s ook geldig beraadslagen en beslissen, wanneer minstens ��n gewoon of plaatsvervangend lid van elke organisatie die de werkgevers vertegenwoordigt en ��n gewoon of plaatsvervangend lid van elke organisatie die de werknemers vertegenwoordigt, aanwezig is, ongeacht het aantal aanwezige gewone of plaatsvervangende leden.
� 2. Alleen de bij artikel 39, 2, bedoelde leden hebben een beslissende stem.
De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald.]1
----------
(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>
```

### collective-agreements-act-1968 p-efcec0a5b4db6b97220a8525 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 48. De plaatsvervangende leden kunnen alleen zitting hebben ter vervanging van de gewone leden, die verhinderd zijn.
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

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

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

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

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

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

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

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a; excerpt; retrieve the complete passage with source.passages)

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

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (cited by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### cao-deposit-notice-2023-12-15 p-b3925d9ea981598bb7f2e7c6 (context by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 18/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183715/CO/1130400.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Toekenning en wijze van uitkering van aanvullende sociale voordelen en vaststelling van het bedrag en de wijze van inning van de bijdragen van de werkgevers
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183716/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Meldingsplicht van de arbeidsovereenkomsten voor een bepaalde tijd en contracten van uitzendarbeid
- uitvoering van overeenkomst nummer 116317 van 16/07/2013
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183717/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Opleiding van risicogroepen
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
```

### cao-deposit-notice-2023-12-15 p-c6ac3e865a8e15f790beaacb (cited by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
- registratienummer : 183718/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Arbeidsvoorwaarden, tewerkstelling en arbeidsomstandigheden 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183719/CO/1140000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIES LUIK EN NAMEN
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Slotakte van 7 collectieve arbeidsovereenkomsten d.d. 19/09/2023
- registratienummer : 183444/CS/1020200.
1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183437/CO/ .
2 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2023-2024
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183438/CO/ .
3 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
```

### cao-deposit-notice-2023-12-15 p-b08aee5500dc9b1635cadc07 (context by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183439/CO/ .
4 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183440/CO/ .
5 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183441/CO/ .
6 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183442/CO/ .
7 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183443/CO/.
PARITAIR SUBCOMITE VOOR HET BEDRIJF VAN DE ZANDSTEEN- EN KWARTSIETGROEVEN OP HET GEHELE GRONDGEBIED VAN HET RIJK, UITGEZONDERD DE KWARTSIETGROEVEN VAN DE PROVINCIE WAALS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
```

### cao-deposit-notice-2023-12-15 p-f9f8901cc7b1b4620a98716d (cited by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
- onderwerp : Slotakte van 7 cao's van 19 september 2023
- registratienummer : 183480/CS/1020400.
1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183481/CO/ .
2 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2023-2024
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183482/CO/ .
3 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183483/CO/ .
4 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183484/CO/ .
5 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
```

### cao-deposit-notice-2023-12-15 p-2e4de1cbc0aa83b344503ef5 (context by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183485/CO/ .
6 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183486/CO/ .
7 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183487/CO/.
```

### cao-deposit-notice-2023-12-15 p-df4c734ca63acd00e608a170 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
- geldigheidsduur : van 01/01/2023 tot 30/06/2025
- registratienummer : 183472/CO/1280000.
PARITAIR COMITE VOOR HET HUIDEN- EN LEDERBEDRIJF EN VERVANGINGSPRODUCTEN
Collectieve arbeidsovereenkomst gesloten op 18/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep 35 jaar
- uitvoering van overeenkomst nummer 059603 van 02/10/2001
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183473/CO/1280000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Syndicale telling, syndicale premie en syndicaal vormingsfonds
- uitvoering van overeenkomst nummer 110237 van 28/06/2012
- geldigheidsduur : m.i.v. 28/09/2023, voor onbepaalde duur
- registratienummer : 183474/CO/3260000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183475/CO/3260000.
```

### cao-deposit-notice-2023-12-15 p-2b9f5b42008d2435eb0ce256 (cited by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 183476/CO/1060200.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183477/CO/2200000.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Sociale programmatie 2023/2024
- geldigheidsduur : m.i.v. 01/10/2023, voor onbepaalde duur
- registratienummer : 183478/CO/2200000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF VAN DE ZANDSTEEN- EN KWARTSIETGROEVEN OP HET GEHELE GRONDGEBIED VAN HET RIJK, UITGEZONDERD DE KWARTSIETGROEVEN VAN DE PROVINCIE WAALS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Protocolakkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen
```

### cao-deposit-notice-2023-12-15 p-a7470766299776fe83ff3631 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
- registratienummer : 183479/CO/1020400.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : m.i.v. 01/07/2023, voor onbepaalde duur
- registratienummer : 183488/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183489/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183490/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
```

### cao-deposit-notice-2022-08-05 p-b02e0e80c41dec76a8f3cfec (context by lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29)

```text
- onderwerp : Functieclassificatie
- vervanging van overeenkomst nummer 125906 van 22/01/2015
- vervanging van overeenkomst nummer 151588 van 25/04/2019
- geldigheidsduur : m.i.v. 01/04/2022, voor onbepaalde duur
- registratienummer : 174150/CO/1400400.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE KLEINHANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 13/01/2022, neergelegd op 01/04/2022 en geregistreerd op 15/07/2022.
- niet van toepassing op :
- Paritair subcomit� voor de middelgrote levensmiddelenbedrijven (PSC 202.01)
- onderwerp : Lonen
- opheffing van overeenkomst nummer 154920 van 23/09/2019
- geldigheidsduur : m.i.v. 01/12/2021, voor onbepaalde duur
- registratienummer : 174151/CO/2020000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2023
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174152/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 29/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### cao-deposit-notice-2022-08-05 p-d10f75546f2641921ece1ff6 (cited by lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29)

```text
- onderwerp : Cao van 29 maart 2022 in uitvoering van het protocolakkoord 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174153/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022
- registratienummer : 174154/CO/2170000.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 30/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerskosten
- vervanging van overeenkomst nummer 142852 van 27/09/2017
- uitvoering van overeenkomst nummer 151392 van 23/04/2019
- uitvoering van overeenkomst nummer 171523 van 02/12/2021
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 174155/CO/1490100.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerkosten
- geldigheidsduur : van 01/02/2022 tot 31/01/2023, met opzeggingsbeding
```

### cao-deposit-notice-2022-08-05 p-37d9ace0c1876636354b51a3 (cited by lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29)

```text
- registratienummer : 174156/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- geldigheidsduur : van 01/01/2022 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174157/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2021-2022
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2022 tot 31/12/2022
- registratienummer : 174158/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2023
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174159/CO/1060200.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### cao-deposit-notice-2022-08-05 p-8f8c34828de33aa57d48b576 (context by lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29)

```text
- toepassingsgebied :
- Havenarbeiders van het algemeen contingent
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de havenarbeiders van het algemeen contingent van 6 december 2004, "Codex algemeen contingent" genaamd
- wijziging van overeenkomst nummer 073552 van 06/12/2004
- uitvoering van overeenkomst nummer 173756 van 09/03/2022
- geldigheidsduur : m.i.v. 09/03/2022, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 174160/CO/3010100.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- toepassingsgebied :
- Logistieke werknemers met veiligheidscertificaat
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de havenarbeiders van de logistieke werknemers met veiligheidscertificaat van 12 december 2017, "Codex logistiek" genaamd
- wijziging van overeenkomst nummer 145932 van 12/12/2017
- geldigheidsduur : m.i.v. 09/03/2022, voor onbepaalde duur
- registratienummer : 174161/CO/3010100.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- toepassingsgebied :
- Vaklui
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de vaklui van 12 december 2017, "Codex vaklui" genaamd
```

### collective-agreements-act-1968 p-773bce9afb1625f27c693bdb (context by lk-d8f14ba0-6748-48a0-bc0d-83084afa2366)

```text
Art. 3.Voor de toepassing van deze wet worden als representatieve werknemers- en werkgeversorganisaties aangemerkt :
1. de interprofessionele organisaties van werknemers en van werkgevers, die voor het gehele land zijn opgericht en die in de Centrale Raad voor het bedrijfsleven en in de Nationale Arbeidsraad vertegenwoordigd zijn; [1 ...]1;
2. de vakorganisaties die aangesloten zijn bij of deel uitmaken van een onder 1 genoemde interprofessionele organisatie;
3. de vakorganisaties van werkgevers die de Koning, op advies van de Nationale Arbeidsraad, als representatief in een bepaalde bedrijfstak erkent.
[2 Worden bovendien als representatieve werkgeversorganisaties aangemerkt de overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegenwoordiging van de zelfstandigen en de kmo's erkende interprofessionele organisaties en beroepsorganisaties die representatief zijn voor de zelfstandigen, de kleine en middelgrote ondernemingen, het ambachtswezen en de vrije en intellectuele beroepen.]2
----------
(1)<W 2009-12-30/01, art. 93, 022; Inwerkingtreding : 01-01-2010>
(2)<W 2018-01-15/02, art. 3, 028; Inwerkingtreding : 15-02-2018>
```

### collective-agreements-act-1968 p-8c81dd1adf933828e5de2bb8 (cited by lk-d8f14ba0-6748-48a0-bc0d-83084afa2366)

```text
Art. 4. De organisaties mogen in rechte optreden in alle geschillen die uit de toepassing van deze wet kunnen ontstaan en ter verdediging van de rechten welke haar leden putten in de door haar gesloten overeenkomsten. Het optreden van de organisaties laat het recht van de leden onverkort om zelf op te treden, zich bij een vordering aan te sluiten of in het geding tussen te komen.
Van de organisaties kan evenwel maar schadevergoeding wegens niet-naleving van de uit een overeenkomst voortvloeiende verplichtingen worden gevorderd in de mate waarin zulks door de overeenkomst uitdrukkelijk is geregeld.
Tenzij de statuten het anders bepalen, worden de organisaties in rechte vertegenwoordigd door de persoon die met het dagelijks beheer van de organisatie is belast.
HOOFDSTUK II. _ COLLECTIEVE ARBEIDSOVEREENKOMST.
AFDELING I. _ BEGRIPSOMSCHRIJVING EN INHOUD.
```

### collective-agreements-act-1968 p-5cca8d4f7dd38725d79fb648 (context by lk-d8f14ba0-6748-48a0-bc0d-83084afa2366)

```text
Art. 5. De collectieve arbeidsovereenkomst is een akkoord dat gesloten wordt tussen ��n of meer werknemersorganisaties en ��n of meer werkgeversorganisaties of ��n of meer werkgevers en waarbij individuele en collectieve betrekkingen tussen werkgevers en werknemers in ondernemingen of in een bedrijfstak worden vastgesteld en de rechten en verplichtingen van de contracterende partijen worden geregeld.
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (context by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé Art. 2. § 1. De registratie als aannemer wordt slechts verleend aan
qu’aux entrepreneurs qui, au moment de la décision de la commission aannemers die op het ogenblik van de beslissing van de in afdeling 5
d’enregistrement visée à la section 5, remplissent les conditions hierna bedoelde registratiecommissie voldoen aan de navolgende
suivantes : voorwaarden :
1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,
un autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een
Etat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord
tional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de
belges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-
conformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van
de l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die
doivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal
Belgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de
social, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-
d’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die
Europese Economische Ruimte of in die staat hebben;
2° pour une activité visée à l’article 1er, être inscrit, soit dans la 2° voor een in artikel 1 bedoelde werkzaamheid, ofwel ingeschreven
Banque-carrefour des Entreprises en qualité d’entreprise commerciale zijn in de Kruispuntbank van Ondernemingen in de hoedanigheid van
ou artisanale, soit au registre du commerce ou au registre professionnel een handels- of ambachtonderneming, ofwel in het handelsregister of
conformément aux exigences de la législation de l’Etat membre de in het beroepsregister volgens de eisen van de wetgeving van de
```

### royal-decree-2007-12-27-gazette p-8e3ad3ac1300f77695d06d6e (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
l’Espace économique européen où ils sont établis ou de l’Etat dont les lidstaat van de Europese Economische Ruimte of van de staat waarvan
entreprises doivent, conformément à un accord international, être de ondernemingen ingevolge een internationaal akkoord in België op
traitées en Belgique de la même façon que les entreprises belges; dezelfde manier moeten worden behandeld als de Belgische onderne-
mingen, waar zij zijn gevestigd;
3° a. soit disposer d’un numéro d’entreprise attribué par la Banque- 3° a. ofwel, beschikken over een ondernemingsnummer toegekend
carrefour des Entreprises qui est activé comme numéro d’identification door de Kruispuntbank van Ondernemingen dat als inschrijvingsnum-
à la taxe sur la valeur ajoutée; mer inzake de belasting over de toegevoegde waarde is geactiveerd;
b. soit, pour un demandeur visé au § 5, qui ne dispose pas d’un b. ofwel, voor een in § 5 vermelde aanvrager, die niet beschikt over
numéro d’identification attribué par la Banque-carrefour des Entrepri- een identificatienummer toegekend door de Kruispuntbank van Onder-
ses qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée, disposer, pour autant qu’il existe, d’un numéro d’identification toegevoegde waarde is geactiveerd, beschikken, voorzover het bestaat,
à la taxe sur la valeur ajoutée dans l’Etat membre de l’Espace over een inschrijvingsnummer inzake de belasting over de toegevoegde
économique européen dans lequel il est établi ou dans l’Etat dont les waarde in de lidstaat van de Europese Economische Ruimte of in de
entreprises doivent, conformément à un accord international, être staat waarvan de ondernemingen ingevolge een internationaal akkoord
traitées en Belgique de la même façon que les entreprises belges; in België op dezelfde manier moeten worden behandeld als de
Belgische ondernemingen, waar hij is gevestigd;
4° le cas échéant, être identifié comme employeur conformément aux 4° in voorkomend geval, geïdentificeerd zijn als werkgever volgens
exigences de la législation de l’Etat membre de l’Espace économique de eisen van de wetgeving van de lidstaat van de Europese Economi-
européen où ils sont établis ou de l’Etat dont les entreprises doivent, sche Ruimte of van de staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
```

### royal-decree-2007-12-27-gazette p-e3850be47fa7c1f7de2bd9a2 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
même façon que les entreprises belges; behandeld als de Belgische ondernemingen, waar zij zijn gevestigd;
5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de 5° niet in staat van faillissement verkeren, tenzij in geval van
réhabilitation, ni faire l’objet d’une procédure de déclaration de faillite verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
6° ne pas être l’objet d’une interdiction d’exercer, personnellement ou 6° niet het voorwerp zijn van een verbod om persoonlijk of door een
par interposition de personne, toute activité commerciale, en vertu de tussenpersoon enig koopmansbedrijf uit te oefenen, krachtens het
l’arrêté royal n° 22 du 24 octobre 1934, relatif à l’interdiction judiciaire koninklijk besluit nr. 22 van 24 oktober 1934, betreffende het rechterlijk
faite à certains condamnés et faillis d’exercer certaines fonctions, verbod aan bepaalde veroordeelden en gefailleerden om bepaalde
professions ou activités; ambten, beroepen of werkzaamheden uit te oefenen;
7° s’il s’agit d’une société, les administrateurs, les gérants ou les 7° indien het gaat om een vennootschap, mogen de bestuurders,
personnes ayant le pouvoir d’engager la société, ne peuvent pas être : zaakvoerders of personen die bevoegd zijn om de onderneming te
verbinden :
- des personnes à qui l’exercice de telles fonctions est défendu en - geen personen zijn aan wie het uitoefenen van dergelijke functies
vertu de l’arrêté royal n° 22 du 24 octobre 1934 cité au 6°; verboden is krachtens het in 6° genoemd koninklijk besluit nr. 22 van
24 oktober 1934;
- des personnes qui se trouvent en état de faillite, sauf en cas - niet in staat van faillissement verkeren, tenzij in geval van
d’excusabilité ou de réhabilitation, ou qui font l’objet d’une procédure verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
de déclaration de faillite ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
8° durant la période de cinq ans précédant la décision de la 8° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir été déclaré obligé des de registratiecommissie niet aansprakelijk gesteld zijn voor de verbin-
```

### royal-decree-2007-12-27-gazette p-d5ce6fb1c3431e5e1f2d78b9 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
engagements ou dettes d’une société faillie, en application des arti- tenissen of schulden van een gefailleerde vennootschap, bij toepassing
cles 229, 5°, 265, 456, 4°, ou 530 du Code des sociétés; van de artikelen 229, 5°, 265, 456, 4°, of 530 van het Wetboek van
vennootschappen;
9° ne pas être en état d’infraction grave dans le domaine des 9° niet op ernstige wijze in overtreding zijn met de wettelijke en
dispositions légales et réglementaires relatives à l’exercice d’activités reglementaire bepalingen in verband met de uitoefening van in artikel 1
visées à l’article 1er; bedoelde werkzaamheden;
10° durant la période de cinq ans précédant la décision de la 10° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir commis des infractions de registratiecommissie, niet herhaaldelijk of op ernstige wijze in
répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 sur l’accès au territoire ou dans le domaine des 15 december 1980 betreffende de toegang tot het grondgebied of met
dispositions légales et réglementaires relatives à l’exercice d’activités betrekking tot de wettelijke en reglementaire bepalingen in verband
visées à l’article 1er; met de uitoefening van in artikel 1 bedoelde werkzaamheden;
66278 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
11° ne pas être redevable d’arriérés de salaires, d’impôts, de 11° geen achterstallige bedragen verschuldigd zijn als lonen, belas-
précomptes, de cotisations à percevoir par un organisme de sécurité tingen, voorheffingen, bijdragen te innen door een instelling van sociale
sociale ou de cotisations à percevoir par ou pour un fonds de sécurité zekerheid, of als bijdragen te innen door of voor een fonds voor
d’existence en vertu de la loi du 7 janvier 1958 concernant les fonds de bestaanszekerheid krachtens de wet van 7 januari 1958 betreffende de
sécurité d’existence; ne sont pas considérées comme arriérés les fondsen voor bestaanszekerheid; de bedragen waarvoor een afbetalings-
sommes pour lesquelles il existe un plan d’apurement dûment respecté; plan bestaat en wordt nageleefd, worden niet als achterstallige
```

### royal-decree-2007-12-27-gazette p-25aae485c36a402d9a2cc375 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
bedragen aangemerkt;
12° avoir les moyens financiers, administratifs et techniques suffi- 12° voldoende financiële, administratieve en technische middelen
santspour garantir l’observation des obligations fiscales, sociales et hebben om het naleven van fiscale, sociale en loonverplichtingen te
salariales. Les critères pour déterminer s’il y a suffisamment de moyens waarborgen. De criteria om te bepalen of er voldoende financiële
financiers sont fixés par arrêté ministériel cosigné par les trois Ministres middelen zijn, worden vastgelegd bij ministerieel besluit, medeonder-
qui ont les Finances, l’Emploi et les Affaires sociales dans leurs tekend door de drie Ministers die bevoegd zijn voor Financiën, Werk en
attributions; Sociale Zaken;
13° ne pas compter parmi les administrateurs, les gérants ou les 13° onder de bestuurders, zaakvoerders of personen die bevoegd zijn
personnes ayant le pouvoir d’engager la société, des personnes om de vennootschap te verbinden, geen natuurlijke of rechtspersonen
physiques ou morales qui, durant la période de cinq ans précédant la tellen die tijdens de periode van vijf jaar voorafgaand aan de beslissing
décision de la commission d’enregistrement, ont commis des infrac- van de registratiecommissie, herhaaldelijk of op ernstige wijze in
tions répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 ou dans le domaine des dispositions légales et 15 december 1980 betreffende de toegang tot het grondgebied of met
réglementaires relatives à l’exercice d’activités visées à l’article 1er. betrekking tot de wettelijke en reglementaire bepalingen in verband
Le fait d’avoir commis ces infractions lors de l’exercice d’une activité à met de uitoefening van in artikel 1 bedoelde werkzaamheden.
titre personnel ou lors de l’exercice de responsabilités dans une société Het speelt daarbij geen rol of deze overtredingen gepleegd zijn ten
quelconque ne joue aucun rôle; persoonlijken titel of bij de uitoefening van verantwoordelijkheden in
één of andere vennootschap;
```

### royal-decree-2007-12-27-gazette p-d42e2a95c16ac8cc4e8234f4 (context by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
§ 2. L’enregistrement comme entrepreneur est également accordé aux § 2. De registratie als aannemer wordt eveneens verleend aan
sociétés momentanées, aux sociétés internes et aux sociétés de droit tijdelijke handelsvennootschappen, aan stille handelsvennootschappen
commun dont les associés qui exercent une activité visée à l’article 1er of aan maatschappen waarvan de deelgenoten, die een in artikel 1
remplissent les conditions fixées au § 1er. vermelde werkzaamheid verrichten, voldoen aan de in § 1 gestelde
voorwaarden.
```

### royal-decree-2007-12-27-gazette p-6dbd796f4e58768db2d5db8b (context by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
tigd is;
3° par chaque demandeur : une copie de l’inscription au registre 3° door iedere aanvrager : een afschrift van de inschrijving in het
professionnel dans les conditions prévues par la législation du pays où beroepsregister volgens de eisen van de wetgeving van het land waar
il est établi; hij gevestigd is;
4° par le demandeur-employeur : 4° door de aanvrager-werkgever :
a) une attestation certifiant son inscription en tant qu’employeur a) een bewijs van de inschrijving als werkgever bij de bevoegde
auprès de l’autorité compétente, suivant les prescriptions de la overheid volgens de eisen van de wetgeving van het land waar hij
législation du pays où il est établi; gevestigd is;
b) une attestation certifiant son affiliation à un organisme d’assuran- b) een bewijs van aansluiting bij een verzekeringsorganisme voor de
ces sur la responsabilité de l’employeur en matière d’accidents de aansprakelijkheid van de werkgever inzake arbeidsongevallen;
travail;
5° par le demandeur visé à l’article 2, § 5, des attestations délivrées 5° door de in artikel 2, § 5, bedoelde aanvrager : attesten afgeleverd
par l’autorité compétente de l’Etat membre de l’Espace économique door de bevoegde overheid van de lidstaat van de Europese Economi-
européen ou de l’Etat dont les entreprises doivent, conformément à un sche Ruimte of van een staat waarvan de ondernemingen ingevolge een
accord international, être traitées en Belgique de la même façon que les internationaal akkoord in België op dezelfde manier moeten worden
entreprises belges dans lequel il est établi et certifiant qu’il n’est pas behandeld als de Belgische ondernemingen, waar hij gevestigd is en
redevable d’arriérés d’impôts ou de cotisations sociales dans cet Etat waaruit blijkt dat hij in die lidstaat geen achterstallige belastingen of
membre; sociale bijdragen verschuldigd is;
6° par les entreprises d’économie sociale agréées : la preuve de leur 6° door erkende sociale economie-ondernemingen : het bewijs van
agrément par les instances compétentes; hun erkenning door de bevoegde instanties;
```

### royal-decree-2007-12-27-gazette p-b04df1aafecf56af98f92134 (cited by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
7° par le demandeur visé à l’article 2, § 5, qui ne dispose pas d’un 7° door de in artikel 2, § 5, vermelde aanvrager die niet beschikt over
numéro d’entreprise attribué par la Banque-Carrefour des Entreprises een identificatienummer toegekend door de Kruispuntbank van Onder-
qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée : une attestation d’assujettissement à la taxe sur la valeur toegevoegde waarde is geactiveerd : een attest afgeleverd door de
ajoutée délivrée par l’administration fiscale de l’Etat membre de fiscale administratie van de lidstaat van de Europese Economische
l’Espace économique européen ou de l’Etat dont les entreprises doivent, Ruimte of van een staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
même façon que les entreprises belges dans lequel il est établi et behandeld als de Belgische ondernemingen, waar hij is gevestigd,
reprenant son numéro d’identification à cette taxe; waaruit blijkt dat hij de hoedanigheid van belastingplichtige inzake de
66280 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
belastingoverdetoegevoegdewaardebezitenwaaropzijninschrijvingsnum-
mer inzake die belasting voorkomt;
8° par les agences d’intérim construction agréées : la preuve de leur 8° door de uitzendkantoren erkend voor activiteiten in de bouwsec-
agrément par les instances compétentes. tor : het bewijs van hun erkenning door de bevoegde instanties.
Le cas échéant, le guichet d’entreprises réclame au demandeur les In voorkomend geval vraagt het ondernemingsloket aan de aanvra-
pièces manquantes ou celles pour lesquelles aucune information utile ger de ontbrekende stukken of de stukken waarvoor geen enkele
ne figure dans la Banque-Carrefour des Entreprises ou d’autres bases de nuttige informatie beschikbaar is in de Kruispuntbank van Onderne-
données de services publics accessibles pour ce guichet. mingen of in enige andere voor het loket toegankelijke gegevensbank
van openbare diensten.
Le guichet d’entreprises fixe le délai endéans lequel les pièces Het ondernemingsloket bepaalt de termijn binnen dewelke de
```

### royal-decree-2007-12-27-gazette p-8eac12a61656e65e57edb4c5 (cited by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
doivent être produites. stukken moeten worden voorgelegd.
```

### royal-decree-2007-12-27-gazette p-a2c384e0d588b4b090f12f96 (context by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
§ 2. Lorsque le document exigé au § 1er, 1°, b, ou 2°, d et e, n’est pas § 2. Wanneer het overeenkomstig § 1, 1°, b, of 2°, d en e, gevraagde
délivré dans l’Etat membre ou l’Etat concerné, il peut être remplacé par document niet wordt uitgereikt in de betrokken lidstaat of Staat, kan
une déclaration sous serment ou par une déclaration solennelle faite het worden vervangen door een verklaring onder eed of een plechtige
par l’intéressé devant une autorité judiciaire ou administrative, un verklaring van de betrokkene vóór een gerechtelijke of overheidsinstan-
notaire ou un organisme professionnel qualifié de cet Etat membre ou tie, een notaris of een bevoegde beroepsorganisatie van die lidstaat of
Etat. Staat.
Section 3. — Devoirs de communication Afdeling 3. — Mededelingsplicht van de geregistreerde aannemers
incombant aux entrepreneurs enregistrés
```

