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
  "seconds": 15.3,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.5,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053

- inputSha256: `322def9e49d7758659eb4b9ae4b5820d73008e1a2e6149fb29e9ea5cf3fa13b7`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (context), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053","kind":"definition","title":"RSVZ withholding (art. 15/1 RD no. 38): 'works' are those of article 30bis, § 1, 1°, a) of the Act of 27 June 1969; principal, contractor and subcontractor are defined in article 15/1 itself","actor":{"text":"Principals (opdrachtgevers), contractors (aannemers) and subcontractors (onderaannemers) as defined for article 15/1 of Royal Decree no. 38 of 27 July 1967 on the social status of the self-employed.","evidenceIds":["e1","e2"]},"action":{"text":"Article 65 inserts article 15/1, whose scope is 'works' within the meaning of article 30bis, paragraph 1, 1°, a), of the Law of 27 June 1969; a principal is anyone ordering works for a price; a contractor is anyone undertaking works for a principal for a price and every subcontractor relative to subsequent subcontractors; a subcontractor is anyone undertaking for a price, directly or indirectly, at any stage, all or part of the contractor's work, or making workers available for it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The scope may be extended to self-employed persons in other sectors after advice of the High Council for the Self-Employed and SMEs, given within four months of the minister's request.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Cross-check 2026-12-08: social-security-act-1969 art. 30bis, § 1, 1°, a) (passage p-e912ae67d2080c9e4ec2ce1c) defines works as the activities in art. 20, § 2 of VAT royal decree no. 1 and the delivery of ready-mix concrete (with listed exclusions); vat-royal-decree-1-art-20 art. 20, § 2, 3° (p-832fa2b5680f41fcc33433a2) includes attaching, placing, repairing, maintaining and cleaning the goods listed there, so certain cleaning works fall within the definition. The Report to the King of royal-decree-2024-07-17 (p-6103db8a5140ebf49e5a18b8) describes the art. 15/1 duty as applying to the construction and cleaning sectors. No royal decree extending art. 15/1 to other sectors was found in the archive.","Preparatory works reportedly present the measure as targeting construction and cleaning (see the chamber-55-3697-010 propositions); the enacted text in this archive defines scope only by reference to article 30bis works and an extension power. Whether cleaning or other sectors were added later by royal decree is not verified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1 (passage p-2568cc1f49a6be9966f4b97e) keeps the same definitions after the Programme Act of 30 May 2026, which amended only §§ 4-6. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400) and securex-withholding-construction-cleaning-faq (p-ec2e3a49263535ba004866b3, p-efbb8b8c6e87af22d15b5728), both private-sector commentary and not law, describe the RSVZ withholding as applying to construction and cleaning (immovable works); DLPA adds that it binds every professional principal whatever its own sector, but not private principals having immovable works done exclusively for private purposes. This agrees with the RSVZ guidance and with royal-decree-38-1967 art. 15/1, § 7 (p-d12402609870d65fa559f543); neither source shows a royal decree extending art. 15/1 to other sectors.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-42e1640fab4bce60885bc4d4, p-ad29a8559e24bac338d3da2c) says the duty applies to every professional principal, also outside construction and cleaning, that has immovable works done by a (sub)contractor from those sectors (examples: a baker renovating its workshop; a builder using a tiler as subcontractor). oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-75f10bc3b4dd2d61f26c94d2, p-1e06bbb795c55c921178d249) says art. 15/1 takes its works from art. 30bis, § 1, 1°, a) of the Act of 27 June 1969; INASTI's activity list is non-exhaustive and the activity actually invoiced decides, not the supplier's KBO activity code (INASTI treats garden maintenance as excluded landscaping, but earthworks, demolition, terrace laying and in principle solar panel installation as included, and architects' or developers' intellectual services as excluded unless they carry out works themselves); the duty repeats at every level of the chain; and only a natural person having works done for strictly private purposes is excluded, never a legal person such as a non-profit association or a holding company. This matches royal-decree-38-1967 art. 15/1, §§ 1 and 7 (p-2568cc1f49a6be9966f4b97e, p-d12402609870d65fa559f543). Liantis frames scope by the contractor's sector, whereas the law text and OECCBB frame it by the works; the borderline examples are INASTI's administrative reading, not law.","Cross-check 2026-12-08: chamber-dossier-56k1378-programme-act-2026 (Chamber procedure page, not law; p-906b1be9578167fef9fab092) records the bill as DOC 56K1378/001, filed 23 February 2026, adopted by the Chamber on 28 May 2026, the Act dated 30 May 2026 and published in the Belgian Official Gazette of 1 June 2026 (no. 119). The dossier page lists documents and dates only; it does not show the content or numbering of the articles as enacted.","Cross-check 2026-12-08: rsz-catena-chain-declaration-faq (RSZ guidance, not law; p-85f26ca7ca897d3fea272a0f, p-b6db50a680cb8d09b84670a7) takes 'targeted works' to be the works within arts. 30bis and 30ter of the Act of 27 June 1969 and treats cleaning of immovable property covered by the Programme Act of 26 December 2022 as works in immovable state to be declared under art. 30bis. This concerns the declaration of works, not the RSVZ withholding; it is consistent with, but does not settle, the reading that such cleaning falls within art. 30bis, § 1, 1°, a).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:\n\"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:\n1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;\n3° aannemer:\n- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;\n- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;\n4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e4","e5"],"note":"Art. 65 of the Programme Act of 22 December 2023 inserted art. 15/1 in royal decree no. 38. Art. 77 sets 1 July 2024 as the latest start, and Justel gives 1 July 2024 under the article. The change of 11 June 2026 does not touch § 1, which holds this definition. RSVZ guidance (not law) says that the withholding is applied from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06568953-81fa-433e-a50f-d0e96f0af424

- inputSha256: `221fee969a71bc0036985c8378d4127a857dc93dea95dfe4d66c0e4106899f5e`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (context), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06568953-81fa-433e-a50f-d0e96f0af424","kind":"definition","title":"RSVZ withholding: which self-employed social debts count, and the indexed EUR 558.55 de minimis exclusion","actor":{"text":"Contractors and subcontractors whose self-employed social contribution position is assessed by RSVZ/INASTI under article 15/1.","evidenceIds":["e1"]},"action":{"text":"'Social debts' are due self-employed social contributions with accessories and administrative fines under Royal Decree no. 38, amounts owed as jointly liable under its article 15, paragraph 1, third paragraph, and the annual flat-rate company contribution under article 91 of the Law of 30 December 1992 with its increases and accessories.","evidenceIds":["e1"]},"exceptions":[{"text":"Not counted: amounts whose total does not exceed EUR 558.55; amounts not yet due when RSVZ checks; amounts covered by a correctly observed instalment plan with the social insurance fund or bailiff; amounts where the debtor already has both a debt under article 30bis or 30ter of the Law of 27 June 1969 and a debt under article 55 of the Code on amicable and forced recovery (the text joins them with \"en\").","evidenceIds":["e2"]}],"timing":[{"text":"The 'not yet due' exclusion is assessed at the moment RSVZ checks under paragraph 2.","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 558.55, linked to the index in article 14, paragraph 1, adjusted on 1 January each year.","evidenceIds":["e2"]},{"text":"The King may raise that amount by royal decree deliberated in the Council of Ministers up to a maximum of EUR 5,000.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Contradiction: the committee report's EUR 2,500 figure (lk-0b74a1da-3ade-4dc6-914c-f42eb924b493) is not in the enacted text. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5° (passages p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da) still excludes social debts whose sum does not exceed EUR 558.55, linked to the art. 14, § 1 index and adjusted each 1 January, and lets the King raise that amount to at most EUR 5,000. RSVZ guidance (rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd; rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) gives EUR 2,647.00 for 2026. The ratio 2,647/558.55 (about 4.739) equals the ratio of the 2026 fine cap 10,578.23 to the statutory 2,232.14, which suggests both guidance figures are the statutory base amounts times one index coefficient. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line); no royal decree using the King's power to raise the threshold was found in the archive. Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5°, last indent (passage p-598ed73ca5f65638c93131da) excludes the self-employed social debts 'voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 ... en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering'. The conjunction 'en' requires both a 30bis/30ter (social) debt and an art. 55 Recovery Code (tax) debt. Current force not certified. RSZ guidance on the 50% cap is in rsz-withholding-overview and rsz-withholding-faq-other (see lk-ca3582d9-7def-4827-9915-ddbf7c47c311).","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: two private-sector sources repeat the RSVZ guidance figure of EUR 2,647.00 for 2026: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) and securex-withholding-construction-cleaning-faq (p-85b28a80085a7b6b10d7bf4c, 'referentiejaar 2026'). They are commentary, not law, and carry less weight than the RSVZ guidance and the index computation recorded here; they confirm but do not establish the figure.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) lists as counted debts the due contributions with accessories, fines for not registering working partners and helpers in the KBO, fines for late and fictitious affiliation, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories. These match the categories in royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e), whose 'administratieve geldboeten zoals bedoeld in dit besluit' covers the KBO fines of art. 17bis, §§ 1ter-1quater. Its exclusions for an unexpired payment term, a correctly kept payment plan and a debtor also designated for RSZ and tax debts match § 1, 5° (p-598ed73ca5f65638c93131da). securex-withholding-construction-cleaning-faq (p-eae667f99d5893321037fcf8) adds that a company's joint liability for its active or helping partners' debts can be counted, which matches the 'hoofdelijke aansprakelijke' indent.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) lists amounts contested before a court as an exception to the RSVZ withholding and states the private-principal exception simply as 'de opdrachtgever is een particulier'. royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts, and § 7 (p-d12402609870d65fa559f543) excludes only a natural person having the works done exclusively for private purposes. DLPA is private commentary and does not add exceptions to the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (Liantis social insurance fund page; guidance, not law; p-ad29a8559e24bac338d3da2c) says a (sub)contractor shows red in 'Check Inhoudingsplicht' when its social debts exceed a set amount, EUR 2,647 in 2026. oeccbb-inasti-withholding-2026-10-26 (OECCBB article of 26 October 2026; guidance, not law; p-30d77c2f99fc61e4d60d94c2) cites INASTI for EUR 2,647 for reference year 2026, says the draft decree put to the General Management Committee for the social status of the self-employed (opinion 2024/03) expressed it as EUR 558.55 at index 142.75, a little over EUR 2,500 in 2024, and that the amount published for the year of payment applies rather than a recalculation from the index. Both match the RSVZ guidance and the index computation recorded above. OECCBB treats EUR 558.55 as a draft-decree figure that is not the normative basis, whereas the archived art. 15/1, § 1, 5° itself states EUR 558.55 (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the archived law text governs. Current force not certified.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-30d77c2f99fc61e4d60d94c2) puts EUR 558.55 at index 142.75 at a little over EUR 2,500 in 2024, which explains the committee report's EUR 2,500 as roughly the indexed value of the statutory EUR 558.55 at that time. The report and the enacted text may therefore state the same threshold at different index levels; the literal amounts still differ, as the contradiction line says.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338), citing INASTI, lists the counted debts as due contributions with principal and accessories, the administrative fines for not registering working partners and helpers in the KBO and for not withholding, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories, and says INASTI will take fines for late or fictitious affiliation and any costs into account only in a later phase. Excluded, though still owed to the fund: debts whose aggregate does not exceed EUR 2,647 (2026), amounts whose payment term has not expired, and amounts under a payment plan duly kept with the fund or the bailiff; introduction is phased, starting with the highest aggregated debts, so a co-contractor that is green now can be designated at a later update. liantis-rsvz-withholding (guidance; p-b1aa7e1fe726698981a2b1ab) lists unpaid contributions, administrative fines, amounts owed as jointly liable, the company contribution and surcharges. These fit royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da); the phasing by debt size and the deferral of affiliation fines are administrative choices with no archived legal basis.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) counts fines for late and fictitious affiliation now, whereas oeccbb-inasti-withholding-2026-10-26 (p-7cb872e1f76bcf256982e338) reports that INASTI will include them only in a later phase. Both are guidance; royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e) counts administrative fines under the decree without phasing, so neither source settles when RSVZ applies them in practice.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338) reports that INASTI's communication to enterprises adds debts under litigation before the courts to the excluded debts, while INASTI's reference page does not. DLPA's contested-debt exception therefore has an INASTI communication behind it, but still no basis in the archived art. 15/1, § 1, 5° (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the earlier contradiction line stands, now as a conflict between two INASTI texts as well as with the law text.","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-ea0c04345606c89efc2546b3) says a social debt mainly comprises unpaid self-employed contributions, certain administrative fines ('bepaalde administratieve geldboetes') and the annual company contribution; debts under a payment plan that is kept or under dispute before the courts do not count, and debts below 'de wettelijke drempel (2.647 euro voor 2026)' do not lead to withholding. The EUR 2,647 matches the index computation recorded above and the 'certain' fines fit the phased inclusion reported by OECCBB (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338). Current force not certified.","Contradiction: RSVZ's own press release (news-rsvz-withholding-2026-09-28 p-ea0c04345606c89efc2546b3; same text in rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) excludes debts under dispute before the courts, which is the INASTI communication to enterprises that OECCBB reports (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338), whereas royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts. The press release is guidance and does not add an exception to the law text; no archived legal text for the exclusion was found.","Cross-check 2026-12-09 (RSZ notice, undated, not law; rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0, footnote 6): RSZ also says the fines for late and false affiliation and any costs 'zullen in een latere fase worden behandeld'. Two administrations' guidance (RSVZ via OECCBB, and RSZ) now say 'later phase', against the DLPA commentary alone. This narrows the contradiction between guidance sources but does not settle it: art. 15/1, § 1, 5° counts administrative fines under the decree without phasing, and no text gives the date of the later phase.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: an outdated note on the wording of the exception was removed."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"5° sociale schulden:\n- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;\n- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;\n- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:\n- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;\n- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;\n- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;\n- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e4","e5"],"note":"Art. 65 of the Programme Act of 22 December 2023 inserted art. 15/1 in royal decree no. 38. Art. 77 sets 1 July 2024 as the latest start, and Justel gives 1 July 2024 under the article. The change of 11 June 2026 does not touch § 1, which holds this definition. RSVZ guidance (not law) says that the withholding is applied from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. EUR 558.55 is the basic amount; each indexed amount holds for one calendar year only."},"verifiedOn":"2026-12-24"}}
```

## lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c

- inputSha256: `535e5410d4e539e2c80df1b554e942d608141d23fe46e573a9a24592d2e24ab7`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-6cbe57703291f541a5c8d656 (context), programme-act-2022-12-26/p-cdfd0131c4ae392b9ffed651 (cited), programme-act-2022-12-26/p-65323a31d93eeb632cc4aae4 (context), programme-act-2022-12-26/p-80d6e3ecd930c43ba6de6095 (context), programme-act-2022-12-26/p-34491f5cc9fd694edf89628d (cited), programme-act-2022-12-26/p-ecc20bf4eccfa5b004f86539 (cited), programme-act-2022-12-26/p-41485d1ea713521fb3fb521e (context), programme-act-2022-12-26/p-0cf5d7630292047e0c476ded (cited), employment-rate-outplacement-act-2001-09-05/p-931a72c33a4f22214776389d (context), employment-rate-outplacement-act-2001-09-05/p-a3532b6ec0f3df77fdf1c391 (cited), employment-rate-outplacement-act-2001-09-05/p-c826e3a1f7771393c5d3c901 (context), programme-act-2022-12-26/p-ee90f917fa377fa168653501 (context), social-penal-code-2010/p-09dab29d8ebfbbd93a7f81fb (context), social-penal-code-2010/p-075cfbba322c9d3ced2f60ba (cited), social-penal-code-2010/p-b0fd380ac1b7eaa67331477e (context), health-insurance-royal-decree-1996-07-03/p-a427a1696dfdd300f9f143f9 (context), health-insurance-royal-decree-1996-07-03/p-27bc4fdca90248f020d0177b (cited), health-insurance-royal-decree-1996-07-03/p-05041b719fde4539e0abed36 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c","kind":"financial","title":"Employer ending a contract for medical force majeure must notify RIZIV and pay 1,800 EUR to the Back to Work Fund within 45 days (in force 1 April 2024)","actor":{"text":"An employer that invokes force majeure under article 34 section 1 of the Employment Contracts Act to end the contract of an incapacitated employee.","evidenceIds":["e5","e1"]},"action":{"text":"Notify the National Institute for Health and Disability Insurance (RIZIV/INAMI) of employer and employee identification data and pay a contribution to the Back to Work Fund (Terug Naar Werk-fonds).","evidenceIds":["e12","e7","e4"]},"timing":[{"text":"At the latest within 45 days after the contract ended: art. 10, § 1, first paragraph, of the Act of 5 September 2001 in its current consolidated wording, as amended by the Act of 16 October 2023, art. 5, in force 1 April 2024 (Justel annotation). The consolidated text says 'dagen' (days), not calendar days.","evidenceIds":["e6","e8"]},{"text":"Chapter III of the Act of 5 September 2001 (arts. 9 to 10/1, the Back to Work Fund contribution), inserted by art. 164 of the Programme Act of 26 December 2022, is in force from 1 April 2024 (Justel annotation). Art. 168 of that Programme Act, as replaced by the Act of 16 October 2023, art. 6 (in force 10 November 2023), let the King set the date, at the latest 1 April 2024. The obligation therefore applies to contracts ended for medical force majeure from 1 April 2024.","evidenceIds":["e9","e10","e11"]},{"text":"History only, never applied: art. 10 as inserted by the Programme Act of 26 December 2022 set a term of 'vijftien kalenderdagen' (fifteen calendar days). The Act of 16 October 2023, art. 5, replaced it by 45 days with effect from 1 April 2024, the same day chapter III entered into force, so the fifteen-day term never applied to any termination.","evidenceIds":["e1","e8","e9"]},{"text":"Manner of notification and payment (royal decree of 3 July 1996, art. 245quinquiesdecies, inserted by the royal decree of 28 March 2024, art. 2, in force 1 April 2024 per the Justel annotation): the employer notifies the art. 10, § 1, first paragraph, 1° data to RIZIV electronically, or on a paper form whose model RIZIV provides where electronic notification is not possible; after RIZIV receives the notification, the employer receives an invitation to pay the EUR 1,800 contribution to the Back to Work Fund under art. 10, § 1, first paragraph, 2°.","evidenceIds":["e15","e16","e17","e18"]}],"quantities":[{"text":"Contribution of 1,800 EUR; failure to notify or pay is punishable with a level 2 Social Penal Code sanction (art. 220/2, inserted by the Programme Act of 26 December 2022, art. 167, in force 1 April 2024).","evidenceIds":["e7","e2","e3","e13","e14"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Article 10 was originally quoted from the text inserted by the Programme Act of 26 December 2022 (e1, e2). The current consolidated Act of 5 September 2001 (Justel, text updated to 29 December 2025) is now archived and cited for the actor, action, amount and the 45-day term. Not verified: the Act of 16 October 2023 itself (not archived; its effect is read from the Justel annotations).","Cross-check 2026-12-09 (law and parliamentary documents): the level 2 sanction is, under Social Penal Code art. 101 as replaced by the Act of 16 March 2026 art. 21 (social-criminal-law-amendment-act-2026-03-16 passage p-5ed616d21d3cf9c0e780426d; in force with Books I and II of the Criminal Code under art. 64, passage p-439bc5a4d1330db3b847801d), a criminal fine of EUR 400 to 4,000 or an administrative fine of EUR 200 to 2,000, or another penalty listed there. These amounts are increased by the '2,5 opdecimes' of art. 1 of the Act of 5 March 1952 (art. 2 of the same Act, passage p-c5d5cfd0758a573963a998bf); the memorandum (chamber-doc-56-1373-001-social-penal-code-bill passage p-12fe0c0cad775cd933962218) reads that as times 1.25, which would give EUR 500 to 5,000 and EUR 250 to 2,500. The factor is stated only in parliamentary documents, not in an Act. Do not display a payable amount as settled. Current force not certified.","Cross-check 2026-12-10 (law; subcontracting-act-2024-05-15 art. 45, passage p-d65a1f4731be8238e6669c1e; Justel header p-1c1034a374b5e7dd7bf7ee48): the Act of 15 May 2024 art. 45 replaced Social Penal Code art. 101, and Justel gives that Act as in force on 1 July 2024 (published 21 June 2024). Its amounts, before surcharges, applied until art. 101 was replaced again from 1 September 2026: level 2 is a criminal fine of EUR 50 to 500 or an administrative fine of EUR 25 to 250. With seventy decimes (times 8, until 31 January 2026) that is EUR 400 to 4,000 or 200 to 2,000, and with ninety decimes (times 10, from 1 February to 31 August 2026) EUR 500 to 5,000 or 250 to 2,500 (own arithmetic), the same as the amounts from 1 September 2026 with 2,5 opdecimes if these are read as times 1.25, as the memorandum reads them (chamber-doc-56-1373-001-social-penal-code-bill passage p-12fe0c0cad775cd933962218); that factor too is stated only in parliamentary documents. Art. 220/2, second paragraph, multiplies the fine by the number of workers concerned ('wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers', programme-act-2022-12-26 passage p-34491f5cc9fd694edf89628d), so each range is per worker concerned. Multiplying by 8 and by 10 reads the decimes as tenths (1 + 70/10, 1 + 90/10), which the minister states in chamber-doc-56-1373-002-social-penal-code-report passages p-7c1eeb0c5b98255fac3af47f and p-974015060c968671e03cd479; no Act states the factor. Which version applies to a given infringement (the time of the facts or of the decision) is not settled by these texts. Do not display a payable amount as settled. Current force not certified. (Corrected after the Fable review of 10 December 2026.)","LR5 improvement 2026-12-11: corrected the term from fifteen calendar days to 45 days and re-based actor, action, amount and timing on the consolidated Act of 5 September 2001, art. 10 (employment-rate-outplacement-act-2001-09-05, p-a3532b6ec0f3df77fdf1c391), amended by the Act of 16 October 2023, art. 5, in force 1 April 2024; cited the consolidated Social Penal Code art. 220/2 (social-penal-code-2010, p-075cfbba322c9d3ced2f60ba, in force 1 April 2024) for the sanction; added the entry into force of chapter III on 1 April 2024 (Justel annotation; Programme Act 2022 art. 168 as replaced by the Act of 16 October 2023, art. 6). The fifteen-day wording of the Programme Act of 26 December 2022 is kept only as history; it never applied.","LR5 improvement 2026-12-11 (second round): the implementing royal decree is archived and was read: royal decree of 3 July 1996, art. 245quinquiesdecies (health-insurance-royal-decree-1996-07-03, p-27bc4fdca90248f020d0177b; inserted by the royal decree of 28 March 2024, in force 1 April 2024): the notification 'gebeurt via elektronische weg aan het Rijksinstituut voor ziekte- en invaliditeitsverzekering', a paper form is used only where electronic notification is not possible, and after receipt 'ontvangt de werkgever een uitnodiging' to pay the EUR 1,800 contribution. The stale note that this decree was not verified was removed; the 45-day term, actor and amount are unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-cdfd0131c4ae392b9ffed651","quote":"dient uiterlijk binnen een termijn van vijftien kalenderdagen nadat de arbeidsovereenkomst werd be�indigd:"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-cdfd0131c4ae392b9ffed651","quote":"een bijdrage van 1.800 euro te betalen aan het \"Terug Naar Werk-fonds\""},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-34491f5cc9fd694edf89628d","quote":"Met een sanctie van niveau 2 wordt bestraft"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-0cf5d7630292047e0c476ded","quote":"Dit fonds wordt gevormd door de bijdragen die de werkgevers naar aanleiding van de be�indiging van de arbeidsovereenkomst wegens overmacht"},{"id":"e5","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-a3532b6ec0f3df77fdf1c391","quote":"De werkgever die zich beroept op overmacht, als bedoeld in artikel 34, � 1, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e6","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-a3532b6ec0f3df77fdf1c391","quote":"dient uiterlijk binnen een termijn van [2 45 dagen]2 nadat de arbeidsovereenkomst werd be�indigd:"},{"id":"e7","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-a3532b6ec0f3df77fdf1c391","quote":"een bijdrage van 1.800 euro te betalen aan het \"Terug Naar Werk-fonds\""},{"id":"e8","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-a3532b6ec0f3df77fdf1c391","quote":"(2)<W 2023-10-16/03, art. 5, 025; Inwerkingtreding : 01-04-2024>"},{"id":"e9","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-a3532b6ec0f3df77fdf1c391","quote":"(1)<W 2022-12-26/01, art. 164, 026; Inwerkingtreding : 01-04-2024>"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-ecc20bf4eccfa5b004f86539","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum en uiterlijk op 1 april 2024."},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-ecc20bf4eccfa5b004f86539","quote":"(1)<W 2023-10-16/03, art. 6, 006; Inwerkingtreding : 10-11-2023>"},{"id":"e12","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-a3532b6ec0f3df77fdf1c391","quote":"het Rijksinstituut voor ziekte- en invaliditeitsverzekering in kennis te stellen van de volgende gegevens:"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-075cfbba322c9d3ced2f60ba","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-075cfbba322c9d3ced2f60ba","quote":"(1)<Ingevoegd bij W 2022-12-26/01, art. 167, 064; Inwerkingtreding : 01-04-2024>"},{"id":"e15","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-27bc4fdca90248f020d0177b","quote":"gebeurt via elektronische weg aan het Rijksinstituut voor ziekte- en invaliditeitsverzekering."},{"id":"e16","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-27bc4fdca90248f020d0177b","quote":"Indien deze kennisgeving niet op elektronische wijze mogelijk is, gebruikt de werkgever een papieren formulier waarvan het model ter beschikking wordt gesteld door het voormelde Instituut."},{"id":"e17","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-27bc4fdca90248f020d0177b","quote":"ontvangt de werkgever een uitnodiging om overeenkomstig artikel 10, � 1, eerste lid, 2�, van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers de bijdrage van 1.800 euro aan het \"Terug Naar Werk-fonds\" te betalen."},{"id":"e18","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-27bc4fdca90248f020d0177b","quote":"(1)<Ingevoegd bij KB 2024-03-28/03, art. 2, 322; Inwerkingtreding : 01-04-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e8","e9","e10","e14","e18"],"note":"All parts start on 1 April 2024: the contribution duty (Act of 5 September 2001, art. 10), the term of 45 days, the penalty (Social Penal Code, art. 220/2) and the way to notify and pay (royal decree of 3 July 1996). Art. 168 of the Programme Act of 26 December 2022 set 1 April 2024 as the latest date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107

- inputSha256: `aeaefeb80a98bf780d90c8a8a65235a33c80fc48c9647c4b45e39dfb5e56bb9e`
- dependencyDigests: `{"lk-32d255b2-eb78-4493-9f1a-b141ecd3166d": "c289d7730a39b9f582e498888d2e9de9265c00992ebeeba6977f425e7bc52dd9", "lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab": "9a704142d9988ab2e0b932d8c4dcfbd1d874a13e53aeb6793e85cfaa24b89f24"}`
- passages: programme-act-1989-12-22/p-1386ec570b0bed86431693ee (context), programme-act-1989-12-22/p-fb0d4c05eddcce966b496d2d (cited), programme-act-1989-12-22/p-f16afc7718a07d68bc23f3b5 (cited), programme-act-1989-12-22/p-8c02768f2ab12827b89b4a7c (context), programme-act-1989-12-22/p-2c7c33fffcafa04ef7ab1a00 (context), programme-act-1989-12-22/p-11de424793a96c35d55ab9a4 (cited), programme-act-1989-12-22/p-1e0a5dd658c4e4aac7e97b76 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (cited), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (cited), programme-act-2022-12-26/p-6c7148898fa1096b613572df (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107","kind":"exception","title":"A time-tracking system, the electronic presence registration for maintenance and/or cleaning activities of art. 24, § 1, of the Programme Act of 26 December 2022 with its data in the RSZ database, or a suitable register can replace the part-time deviation document under conditions (Programme Act of 22 December 1989, arts. 164, 165 and 169 § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"Een systeem van tijdsopvolging kan het bij artikel 160 bedoelde document vervangen, op voorwaarde :"},{"id":"e2","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"per dag het begin en einde van zijn prestaties en zijn rustpauzes; deze gegevens moeten respectievelijk worden opgetekend op het ogenblik dat de prestaties beginnen, dat ze eindigen en bij het begin en einde van elke rustpauze"},{"id":"e3","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"kan ook een aanwezigheidsregistratiesysteem in de zin van artikel 24"},{"id":"e4","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"1° de identiteit van de werknemer;"},{"id":"e5","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"3° de periode waarop de opgetekende gegevens betrekking hebben;"},{"id":"e6","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"b) dat het systeem van tijdsopvolging de opgetekende gegevens bijhoudt gedurende de betrokken periode en kan worden geraadpleegd door de deeltijdse werknemer, alsook door de ambtenaren die met het toezicht op de uitvoering van deze afdeling belast zijn, onder de voorwaarden voorgeschreven bij artikel 166;"},{"id":"e7","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"c) dat de opgetekende gegevens worden bewaard onder de voorwaarden voorgeschreven bij de artikelen 167 en 168;"},{"id":"e8","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"d) dat de vakbondsafvaardiging in de mogelijkheid gesteld wordt om, conform de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen, haar bevoegdheden uit te oefenen met betrekking tot het systeem van tijdsopvolging en de opgetekende gegevens.]1"},{"id":"e9","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"[2 Onder de hierboven bedoelde voorwaarden kan ook een aanwezigheidsregistratiesysteem in de zin van artikel 24, § 1, eerste lid, van de programmawet van 26 december 2022, het bij artikel 160 bedoelde document vervangen, indien de gegevens bedoeld in het eerste lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid bedoeld in artikel 24"},{"id":"e10","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"(2)<W 2022-12-26/01, art. 45, 031; Inwerkingtreding : 01-01-2024>"},{"id":"e11","sourceId":"programme-act-1989-12-22","passageId":"p-f16afc7718a07d68bc23f3b5","quote":"die over een geschikt register beschikt waarin het juiste uur waarop de werknemer het werk aanvangt en eindigt, alsmede het begin en het einde van de rustpauzen zijn vermeld, het in artikel 160 bedoelde document niet bijhouden"},{"id":"e12","sourceId":"programme-act-1989-12-22","passageId":"p-f16afc7718a07d68bc23f3b5","quote":"De in dit register ingeschreven gegevens moeten vermeld zijn op het tijdstip zelf van de aanvang en het einde van de arbeidsdag en van de rustpauzen."},{"id":"e13","sourceId":"programme-act-1989-12-22","passageId":"p-11de424793a96c35d55ab9a4","quote":"en de gegevensbank bedoeld in artikel 24, § 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160."},{"id":"e14","sourceId":"programme-act-1989-12-22","passageId":"p-11de424793a96c35d55ab9a4","quote":"(2)<W 2022-12-26/01, art. 46, 031; Inwerkingtreding : 01-01-2024>"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten"},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht."},{"id":"e18","sourceId":"programme-act-2022-12-26","passageId":"p-a6b08808d447b97ba370501e","quote":"Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd"},{"id":"e19","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"uiterlijk op 1 januari 2024"}],"actor":{"text":"Employers who employ part-time workers.","evidenceIds":["e11"]},"action":{"text":"May replace the art. 160 deviation document by a time-tracking system meeting art. 164 (in force in this wording since 1 October 2017), by the maintenance/cleaning electronic presence registration system under art. 24, § 1, first paragraph, of the Programme Act of 26 December 2022 under the same conditions (from 1 January 2024), or by keeping a suitable register under art. 165; art. 169 § 1 assimilates these systems and registers, and the RSZ database of art. 24, § 2, of the Programme Act of 26 December 2022, to the art. 160 document for the section.","evidenceIds":["e1","e3","e11","e13"]},"conditions":[{"text":"Art. 164, first paragraph: per worker concerned, the time-tracking system contains the worker's identity, per day the start and end of work and of each break, and the period the data relate to.","evidenceIds":["e1","e4","e2","e5"]},{"text":"Art. 164 b) to d): it keeps the recorded data for the period concerned and can be consulted by the part-time worker and by the supervising officials under art. 166; the data are kept under arts. 167 and 168; and the union delegation can exercise its powers under collective agreement no. 5 of 24 May 1971 with regard to the system and the data.","evidenceIds":["e6","e7","e8"]},{"text":"Art. 164, second paragraph (inserted by the Programme Act of 26 December 2022, art. 45, in force 1 January 2024): under the conditions above, a presence registration system under art. 24, § 1, first paragraph, of the Programme Act of 26 December 2022 can also replace the document, if the data of the first paragraph are stored in the RSZ database of art. 24, § 2. The art. 24, § 1, first paragraph, system is the electronic presence registration of Title 4, Chapter 1 of the Programme Act of 26 December 2022, which applies only to employers, contractors and subcontractors carrying out maintenance and/or cleaning activities (art. 22, 2°: activities within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that are also work on immovable property and subject to the art. 30bis, § 7, declaration of the Act of 27 June 1969, whatever the joint committee) and to the workplaces where those activities are carried out (art. 23); art. 24, § 1, requires the presence and rest breaks of each natural person at such a workplace to be registered (see lk-32d255b2-eb78-4493-9f1a-b141ecd3166d). Art. 164 names no other registration, such as construction-site attendance registration (Checkinatwork) under other provisions, and in any case the a) to d) conditions above (start, end and breaks per day recorded at the moment) must be met.","evidenceIds":["e3","e9","e10","e15","e16","e17","e18"]},{"text":"Art. 165: an employer with a suitable register showing the exact time work starts and ends and the start and end of breaks need not keep the art. 160 document.","evidenceIds":["e11"]},{"text":"Art. 169 § 1 (as replaced by the Programme Act of 26 December 2022, art. 46, in force 1 January 2024): the documents, control means, time-tracking systems and registers of arts. 162 to 165, and the database of art. 24, § 2, of the Programme Act of 26 December 2022, are assimilated to the art. 160 document for the application of this section.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Art. 164: start and end of work and of each break are recorded at the moment they occur.","evidenceIds":["e2"]},{"text":"Art. 165: the register entries are made at the very moment the working day and the breaks start and end.","evidenceIds":["e12"]}],"limitations":["Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Archived Justel consolidation of the Programme Act of 22 December 1989 (programme-act-1989-12-22, Justel numac 1989021231, recorded as updated to 30 December 2022; it shows amendments by the Programme Act of 26 December 2022 in force on 1 January 2024). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Guidance only (FOD WASO, fod-waso-part-time-monitoring, INSTRUCTION, not law; evidence e15 of lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8): the system need not be electronic, 'het gebruik van een klassieke, mechanische prikklok is bv. niet uitgesloten', but it must meet every condition. The Act does not say this expressly; it is not a condition here.","Whether a company's Checkinatwork registrations, or Flie used as an art. 164 time-tracking system (consultation by the worker and inspectors, retention under arts. 167-168, union delegation powers), satisfy these texts is not established and must not be claimed. Checkinatwork construction-site registration is not the maintenance/cleaning system of art. 24, § 1, of the Programme Act of 26 December 2022 named in art. 164, second paragraph. The retention period is recorded in lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a.","Flexi-jobs: art. 11 of the Act of 16 November 2015 (flexi-job-act-2015-11-16, p-aed1b12aafaf41b8b5c4a8df, Justel text updated to 2 July 2026) disapplies subsection 2 (arts. 160 to 169) of the Programme Act of 22 December 1989 for a flexi-job contract with a variable schedule, so for such workers neither the art. 160 document nor these substitutes are required; recorded as an exception in lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab. Whether flexi-jobs are allowed for a company's joint committee is not established here.","Relevant to Flie's time recording for part-time staff; not a basis for any automatic block.","LR5 improvement 2026-12-11: split from the compound record lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8, which two independent reviews found bundled the full-time presumption with separately amendable recording, substitute-system, publication and retention duties. This successor records the substitutes for the art. 160 document: the art. 164 time-tracking system, the presence registration system with data in the RSZ database, the art. 165 register and the art. 169 § 1 assimilation. Its legislative claims and quotations come from the original (evidence renumbered); guidance (FOD WASO, INSTRUCTION) and secondary material (Securex) set no obligation here and are cited only where they restate the law, otherwise kept as limitations; the original keeps all its evidence and history.","LR5 improvement 2026-12-12: after two full-context reviews, the title, action and art. 164, second paragraph, condition now name the art. 24 system as the electronic presence registration for maintenance and/or cleaning activities (Programme Act of 26 December 2022, arts. 22 to 24, evidence e15 to e18) and say that art. 164 names no construction-site registration; the flexi-job disapplication (art. 11, Act of 16 November 2015) is noted; DEPENDS_ON the art. 24 registration record added.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-1989-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8","evidenceIds":["e1","e13"],"note":"Atomic successor: the art. 164, 165 and 169 § 1 substitutes, which the original recorded as conditions of the presumption."},{"type":"EXCEPTION_TO","target":"lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab","evidenceIds":["e1","e11"],"note":"Art. 164 lets a time-tracking system 'het bij artikel 160 bedoelde document vervangen' and art. 165 relieves an employer with a suitable register from keeping it."},{"type":"DEPENDS_ON","target":"lk-32d255b2-eb78-4493-9f1a-b141ecd3166d","evidenceIds":["e9","e18"],"note":"Art. 164, second paragraph, admits only a presence registration system 'in de zin van artikel 24, § 1, eerste lid' of the Programme Act of 26 December 2022, the maintenance/cleaning registration recorded there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e10","e14","e19"],"note":"Programme Act of 22 December 1989: the present wording comes from the Programme Act of 26 December 2022 (arts. 45 and 46), in force on 1 January 2024 at the latest (art. 48). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-43d6e13a-6804-4c36-8dba-924f704aadf3

- inputSha256: `3e6bc11c7f1e1aa47be2fb6bbcc963bc8b43f437148e01d8a61025016f566f51`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-fbb7a9dd7aab92f4d7790515 (context), programme-act-2006-12-27/p-efa88c85d531298a25132d7e (cited), programme-act-2006-12-27/p-62ea9e1cfd2b743e1ff9543a (context), programme-act-2006-12-27/p-b107e101ff5aad96986d1305 (context), programme-act-2006-12-27/p-35080e5fd3af6b1dd9983fbb (cited), programme-act-2006-12-27/p-2542891bfe8e68a5d419cf3b (cited), programme-act-2006-12-27/p-736657f412beaebc455f0103 (cited), programme-act-2006-12-27/p-1a9152357ed0b70cc4e34ec4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43d6e13a-6804-4c36-8dba-924f704aadf3","kind":"definition","title":"Programme Act (I) 2006 arts. 328, 331-333 (Labour Relations Act): parties choose employee or self-employed status freely, within public order, morality and mandatory law, but actual performance prevails; the relationship is requalified either where its performance shows enough elements incompatible with the chosen qualification or where the chosen qualification does not match the nature presumed under chapter V/1 or V/2 and the presumption is not rebutted; general criteria for authority (will of the parties, freedom to organise working time and work, hierarchical control) and elements that alone do not qualify the relationship","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-efa88c85d531298a25132d7e","quote":"onder \" werknemer \" : de persoon die er zich in een arbeidsovereenkomst toe verbindt, tegen betaling van een loon, onder het gezag van de andere partij, de werkgever, arbeid te verrichten;"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-efa88c85d531298a25132d7e","quote":"onder \" zelfstandige \" : de natuurlijke persoon die, een beroepsactiviteit uitoefent buiten de onder a) bedoelde gezagsband en die niet verbonden is door een statuut."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-35080e5fd3af6b1dd9983fbb","quote":"kiezen de partijen vrij de aard van hun arbeidsrelatie waarbij de effectieve uitvoering van de overeenkomst moet overeenkomen met de aard van de arbeidsrelatie."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-35080e5fd3af6b1dd9983fbb","quote":"Er moet voorrang worden gegeven aan de kwalificatie die uit de feitelijke uitoefening blijkt indien deze de door de partijen gekozen juridische kwalificatie uitsluit."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-2542891bfe8e68a5d419cf3b","quote":"gebeurt er een herkwalificatie van de arbeidsrelatie en wordt er een overeenstemmend stelsel van sociale zekerheid toegepast"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-736657f412beaebc455f0103","quote":"de wil der partijen zoals die in hun overeenkomst werd uitgedrukt, voor zover deze laatste overeenkomstig de bepalingen van artikel 331 wordt uitgevoerd;"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-736657f412beaebc455f0103","quote":"- de vrijheid van organisatie van de werktijd;\n- de vrijheid van organisatie van het werk;"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-736657f412beaebc455f0103","quote":"de mogelijkheid een hi"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-736657f412beaebc455f0103","quote":"De volgende elementen zijn, op zichzelf genomen, niet bij machte om de arbeidsrelatie adequaat te kwalificeren :\n- de titel van de overeenkomst;\n- de inschrijving bij een instelling van sociale zekerheid;\n- de inschrijving bij de Kruispuntbank voor Ondernemingen;\n- de inschrijving bij de administratie van de BTW;\n- de wijze waarop de inkomsten bij de fiscale administratie worden aangegeven."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-736657f412beaebc455f0103","quote":"kunnen de verplichtingen die inherent zijn aan de uitoefening van een beroep en die door of krachtens een wet zijn opgelegd niet in overweging genomen worden om de aard van een arbeidsrelatie te beoordelen."},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-2542891bfe8e68a5d419cf3b","quote":"elke wettelijke of reglementaire bepaling die de uitoefening van een beroep of een bepaalde activiteit in de hoedanigheid van zelfstandige of werknemer in de zin van deze wet oplegt of onweerlegbaar vermoedt."},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-2542891bfe8e68a5d419cf3b","quote":"(1)<W 2012-08-25/07, art. 4, 015; Inwerkingtreding : 21-09-2012>"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-2542891bfe8e68a5d419cf3b","quote":"Hetzij wanneer de uitoefening van de arbeidsrelatie voldoende elementen naar voor brengt die, beoordeeld overeenkomstig de bepalingen van deze wet en haar uitvoeringsbesluiten, onverenigbaar zijn met de kwalificatie die door de partijen aan de arbeidsrelatie wordt gegeven"},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-2542891bfe8e68a5d419cf3b","quote":"hetzij wanneer de kwalificatie die door de partijen aan de arbeidsrelatie wordt gegeven niet overeenstemt met de aard van de arbeidsrelatie zoals deze wordt vermoed overeenkomstig het bepaalde in hoofdstuk V/1"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-2542891bfe8e68a5d419cf3b","quote":"en dit vermoeden niet wordt weerlegd"},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-2542891bfe8e68a5d419cf3b","quote":"(2)<W 2022-10-03/06, art. 13, 044; Inwerkingtreding : 01-01-2023>"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-35080e5fd3af6b1dd9983fbb","quote":"Zonder de openbare orde, de goede zeden en de dwingende wetten te kunnen overtreden"}],"actor":{"text":"The parties to a labour relationship (a person performing work and the other party), and the social security institutions and inspection services that assess it.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Choose freely, without infringing public order, morality or mandatory law, whether the relationship is an employment contract (work for pay under the other party's authority) or self-employment (outside that authority), but the actual performance must match the chosen nature, and the qualification shown by the actual performance prevails where it excludes the chosen one. The relationship is requalified, and the matching social security scheme applies, in either of two alternative cases: (1) its performance shows enough elements, assessed under this Act and its implementing decrees, that are incompatible with the parties' qualification; or (2) the parties' qualification does not match the nature of the relationship as presumed under chapter V/1 (or, since 1 January 2023, chapter V/2) and that presumption is not rebutted.","evidenceIds":["e1","e2","e3","e4","e5","e13","e14","e15","e17"]},"conditions":[{"text":"Authority is assessed on the general criteria: the parties' will as expressed in the agreement (if performed accordingly), freedom to organise working time, freedom to organise the work, and the possibility of hierarchical control, completed where applicable by specific criteria set by royal decree.","evidenceIds":["e6","e7","e8"]},{"text":"The title of the contract, registration with a social security institution, with the Crossroads Bank for Enterprises (KBO) or with the VAT administration, and the way income is declared for tax, are not on their own able to qualify the relationship; obligations inherent in a profession imposed by law are not taken into account.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Requalification does not affect legal provisions that impose or irrebuttably presume employee or self-employed status for a profession or activity, nor the extensions of the employee social security scheme referred to in art. 332, 1).","evidenceIds":["e11"]}],"timing":[{"text":"Art. 332 was replaced by the Act of 25 August 2012 (in force 21 September 2012) and amended by the Act of 3 October 2022, which inserted the reference to chapter V/2, in force 1 January 2023.","evidenceIds":["e12","e16"]}],"limitations":["LR5 improvement 2026-12-10: added the second, alternative requalification ground of art. 332 (the parties' qualification does not match the nature presumed under chapter V/1 or V/2 and the presumption is not rebutted), the art. 331 limit of public order, morality and mandatory law, and the 2022 amendment of art. 332 (in force 1 January 2023); the timing no longer calls the 2012 wording current. Chapter V/1 (arts. 337/1 and 337/2, the presumption for listed sectors, among them construction works) is stated in lk-6bb085be-f14a-4607-8377-04acd857dc07; chapter V/2 is headed as the presumption for digital platforms giving assignments (passage p-f5ea0ab9f4a550c0ddaf3a60) and is not stated here.","Research package rq-371ff573dd714cf19001db6c79edbbf5. Real articles: art. 328 (definitions), art. 331 (free choice, facts prevail), art. 332 (requalification) and art. 333 (general criteria) of Title XIII.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. Title XIII is the 'Labour Relations Act' (arbeidsrelatiewet); it is legislation, so no generally-binding royal decree is involved.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: Flie records engagements of employees and self-employed subcontractors; it must not classify a relationship itself. It can show the parties' chosen qualification and flag, for the office, facts the law treats as indicators (for example fixed working hours set by the company), without deciding.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e16","e12"],"note":"Labour Relations Act (Programme Act of 27 December 2006, title XIII), arts. 328 and 331 to 333: the latest change is by the Act of 3 October 2022 (art. 13), in force 1 January 2023. The rest has this wording since 21 September 2012 or earlier. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab

- inputSha256: `9a704142d9988ab2e0b932d8c4dcfbd1d874a13e53aeb6793e85cfaa24b89f24`
- dependencyDigests: `{}`
- passages: programme-act-1989-12-22/p-d576464589b61d45ed81a5d9 (context), programme-act-1989-12-22/p-16343b7e6194e6c086e5e005 (cited), programme-act-1989-12-22/p-b56a7c869561d0b95a480134 (cited), fod-waso-part-time-extra-hours-premium/p-64b9d6049c46ababd653dba1 (context), fod-waso-part-time-extra-hours-premium/p-3ca67550e626910c94c4ec46 (cited), fod-waso-part-time-extra-hours-premium/p-94dcb0b12bcec20116c7d896 (context), programme-act-1989-12-22/p-8af3efbb7c1b9bc6d7779620 (cited), programme-act-1989-12-22/p-2c7c33fffcafa04ef7ab1a00 (context), programme-act-1989-12-22/p-11de424793a96c35d55ab9a4 (cited), programme-act-1989-12-22/p-1e0a5dd658c4e4aac7e97b76 (context), part-time-deviation-control-royal-decree-1990-03-08/p-e77bfa70ebf74c7b94565aa7 (context), part-time-deviation-control-royal-decree-1990-03-08/p-2f8add3f869fffaa15981b2b (cited), part-time-deviation-control-royal-decree-1990-03-08/p-1146873f26f6b47ed1d35209 (context), part-time-deviation-control-royal-decree-1990-03-08/p-107d533577602a7ecfda704c (context), part-time-deviation-control-royal-decree-1990-03-08/p-98c8a2964647bc2ede0fc26c (cited), part-time-deviation-control-royal-decree-1990-03-08/p-ed37cc2cfc2edc2f7ea55857 (context), part-time-deviation-control-royal-decree-1990-03-08/p-a6ff9e61e705c876178de8ba (context), part-time-deviation-control-royal-decree-1990-03-08/p-0c087fb2bcbde7a45a78364f (cited), part-time-deviation-control-royal-decree-1990-03-08/p-cb28b60893a801687a8ef018 (context), fod-waso-part-time-monitoring/p-5ceb4151b5ad0114c7cb511b (context), fod-waso-part-time-monitoring/p-112feb6ac0e21ce7c5382e95 (cited), fod-waso-part-time-monitoring/p-1b11f553a101f4edecc6b58d (context), flexi-job-act-2015-11-16/p-38a6af6c8693b61a41b3aedb (context), flexi-job-act-2015-11-16/p-aed1b12aafaf41b8b5c4a8df (cited), flexi-job-act-2015-11-16/p-4ae4f9f693d3bea39d1ed126 (context), programme-act-1989-12-22/p-1386ec570b0bed86431693ee (cited), programme-act-1989-12-22/p-fb0d4c05eddcce966b496d2d (context), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context), temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (cited), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (context), temporary-work-act-1987/p-8f81190847ad6cfd750ffd4d (context), temporary-work-act-1987/p-598b965f8dfca25343727884 (cited), temporary-work-act-1987/p-85756fcbde62f72ba8d52384 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab","kind":"obligation","title":"Employers of part-time workers (and, for part-time agency workers during the placement, the user company) must keep a document recording every deviation from the published part-time schedules, with the art. 161 entries and the contents and signatures of the royal decree of 8 March 1990 (Programme Act of 22 December 1989, arts. 160, 161 and 169 § 2; Act of 24 July 1987, art. 19)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-1989-12-22","passageId":"p-16343b7e6194e6c086e5e005","quote":"moet de werkgever die deeltijdse werknemers tewerkstelt over een document beschikken waarin alle afwijkingen op de werkroosters bedoeld in de artikelen 157 tot 159 moeten worden opgetekend"},{"id":"e2","sourceId":"programme-act-1989-12-22","passageId":"p-16343b7e6194e6c086e5e005","quote":"Behoudens wanneer een systeem van tijdsopvolging als bedoeld bij artikel 164 wordt gebruikt"},{"id":"e3","sourceId":"programme-act-1989-12-22","passageId":"p-16343b7e6194e6c086e5e005","quote":"(1)<W 2017-03-05/03, art. 61, 028; Inwerkingtreding : 01-10-2017>"},{"id":"e4","sourceId":"fod-waso-part-time-extra-hours-premium","passageId":"p-3ca67550e626910c94c4ec46","quote":"moeten alle afwijkingen op het voorziene vast of variabel werkrooster, waaronder iedere prestatie van bijkomende uren, worden vastgesteld, hetzij via een betrouwbaar systeem van tijdopvolging, hetzij via de optekening in een document dat aan bepaalde voorwaarden voldoet."},{"id":"e5","sourceId":"programme-act-1989-12-22","passageId":"p-b56a7c869561d0b95a480134","quote":"naast de naam van de werknemer en de datum, worden aangeduid"},{"id":"e6","sourceId":"programme-act-1989-12-22","passageId":"p-b56a7c869561d0b95a480134","quote":"het beginuur en het einduur van het werk, wanneer de prestaties beginnen na of eindigen"},{"id":"e7","sourceId":"programme-act-1989-12-22","passageId":"p-b56a7c869561d0b95a480134","quote":"het begin van de prestaties, hun einde en de rustpauzes, in geval van prestaties uitgevoerd buiten de werkroosters bedoeld bij de artikelen 157 tot 159"},{"id":"e8","sourceId":"programme-act-1989-12-22","passageId":"p-11de424793a96c35d55ab9a4","quote":"De Koning bepaalt de vorm van de documenten bedoeld bij de artikelen 160, 162"},{"id":"e9","sourceId":"programme-act-1989-12-22","passageId":"p-b56a7c869561d0b95a480134","quote":"deze vermeldingen moeten aangeduid worden in het eerste geval bij het begin van de prestaties en in het tweede geval bij het einde van de prestaties"},{"id":"e10","sourceId":"programme-act-1989-12-22","passageId":"p-b56a7c869561d0b95a480134","quote":"deze vermeldingen moeten respectievelijk aangeduid worden op het ogenblik dat deze prestaties beginnen, op het ogenblik dat ze eindigen en bij het begin en het einde van elke rustpauze"},{"id":"e11","sourceId":"part-time-deviation-control-royal-decree-1990-03-08","passageId":"p-2f8add3f869fffaa15981b2b","quote":"moet het document bedoeld bij artikel 160 van dezelfde wet, volgens het model als bijlage bij dit besluit de volgende vermeldingen bevatten :- de toepassingsperiode van het document;- de dagtekening;- de naam en voornaam van de werknemer;- zijn inschrijvingsnummer in het personeelsregister;"},{"id":"e12","sourceId":"part-time-deviation-control-royal-decree-1990-03-08","passageId":"p-2f8add3f869fffaa15981b2b","quote":"de handtekening van de werknemer, gezet op hetzelfde ogenblik waarop elke vermelding bepaald bij artikel 161 genoteerd wordt;- de handtekening van de werkgever, zijn lasthebber of aangestelde, die ten minste"},{"id":"e13","sourceId":"part-time-deviation-control-royal-decree-1990-03-08","passageId":"p-2f8add3f869fffaa15981b2b","quote":"maal per week gezet wordt."},{"id":"e14","sourceId":"part-time-deviation-control-royal-decree-1990-03-08","passageId":"p-98c8a2964647bc2ede0fc26c","quote":"Inwerkingtreding : 1 mei 1990"},{"id":"e15","sourceId":"part-time-deviation-control-royal-decree-1990-03-08","passageId":"p-0c087fb2bcbde7a45a78364f","quote":"(Beeld niet opgenomen om technische redenen, zie B.St. van 16-03-90, p. 4843>"},{"id":"e16","sourceId":"part-time-deviation-control-royal-decree-1990-03-08","passageId":"p-98c8a2964647bc2ede0fc26c","quote":"tekstbijwerking tot 30-06-2017"},{"id":"e17","sourceId":"fod-waso-part-time-monitoring","passageId":"p-112feb6ac0e21ce7c5382e95","quote":"Het moet bovendien beantwoorden aan het model dat is opgelegd door het koninklijk besluit van 8 maart 1990."},{"id":"e18","sourceId":"flexi-job-act-2015-11-16","passageId":"p-aed1b12aafaf41b8b5c4a8df","quote":"In geval van een variabel werkrooster"},{"id":"e19","sourceId":"flexi-job-act-2015-11-16","passageId":"p-aed1b12aafaf41b8b5c4a8df","quote":"onderafdeling 2 van afdeling 2 van hoofdstuk 4 van titel II van de programmawet van 22 december 1989 en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing"},{"id":"e20","sourceId":"programme-act-1989-12-22","passageId":"p-1386ec570b0bed86431693ee","quote":"Wat de werknemers betreft die noch in de lokalen van de onderneming noch op een vaste werf zijn tewerkgesteld, bepaalt de Koning, in afwijking op de artikelen 160 tot 162, de bijzondere controlemaatregelen."},{"id":"e21","sourceId":"programme-act-1989-12-22","passageId":"p-8af3efbb7c1b9bc6d7779620","quote":"kan de Koning, op voorstel van dit orgaan, toelaten dat het bij artikel 160 bedoelde document vervangen wordt door een ander document of een ander controlemiddel die dezelfde waarborgen bieden"},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk."},{"id":"e23","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"de bepalingen inzake het toezicht op de prestaties van de deeltijdse werknemers zoals bepaald in de artikelen 157 tot 169 van de programmawet van 22 december 1989"},{"id":"e24","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"bepalen welke de verplichtingen van genoemde wetgevingen zijn die respectievelijk op de gebruiker en op het uitzendbureau rusten"},{"id":"e25","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"(1)<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>"},{"id":"e26","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"De verplichtingen bedoeld bij artikel 19, eerste en tweede lid, zijn eveneens van toepassing in geval van de terbeschikkingstelling van een werknemer ten behoeve van een gebruiker."},{"id":"e27","sourceId":"flexi-job-act-2015-11-16","passageId":"p-aed1b12aafaf41b8b5c4a8df","quote":"(1)<W 2022-10-07/09, art. 29, 010; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employers of part-time workers; for temporary agency workers (and workers made available under art. 32 of the Act of 24 July 1987), the user is responsible for applying arts. 157 to 169 of the Programme Act during the placement (art. 19, second paragraph, of that Act).","evidenceIds":["e1","e22","e23","e26"]},"action":{"text":"Unless a time-tracking system under art. 164 is used, the employer must have a document in which every deviation from the work schedules of arts. 157 to 159 is recorded (art. 160, as replaced by the Act of 5 March 2017, in force 1 October 2017). FOD WASO guidance on extra hours (INSTRUCTION, not law) restates that every deviation, including every extra hour, must be recorded through a reliable time-tracking system or a document that meets the conditions.","evidenceIds":["e2","e1","e3","e4"]},"conditions":[{"text":"Art. 161: for each deviation the document must show, besides the worker's name and the date, (a) the start and end time of work when work starts after or ends before the scheduled hour, and (b) the start, end and breaks of work done outside the schedules of arts. 157 to 159.","evidenceIds":["e5","e6","e7"]},{"text":"Art. 169 § 2: the King sets the form of the documents of arts. 160, 162 and 165, the entries they must contain and the other rules on keeping them.","evidenceIds":["e8"]},{"text":"Royal decree of 8 March 1990, art. 1 (in force 1 May 1990; Justel text updated to 30 June 2017): without prejudice to art. 161, the art. 160 document must follow the annexed model and contain: the period the document applies to; the date; the worker's surname and first name; the worker's number in the personnel register; the worker's signature, placed at the same moment as each art. 161 entry is written; and the signature of the employer, the employer's agent or appointee, placed at least once a week. The decree states these contents only for the art. 160 document. The annexed model is not reproduced in the Justel text, which refers to the Official Gazette of 16 March 1990, p. 4843. FOD WASO guidance (INSTRUCTION) restates that the document must follow the model of the decree.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]},{"text":"Art. 19, second paragraph, of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (inserted by the Act of 9 July 2012, in force 5 August 2012) counts the provisions on monitoring the performance of part-time workers in arts. 157 to 169 of the Programme Act of 22 December 1989 as provisions applying at the place of work; under its first paragraph, while a temporary agency worker works at the user, the user is responsible for applying them. Art. 32, § 4, of that Act applies the same to a worker made available to a user under art. 32. So for part-time agency workers (or workers made available) placed with a construction company, that company as user is responsible for these duties during the placement, although the agency remains the employer. Under art. 19, third paragraph, 2°, the King may set which obligations rest on the user and which on the agency; no such royal decree is archived, so any allocation is unknown.","evidenceIds":["e22","e23","e24","e25","e26"]}],"exceptions":[{"text":"Art. 160 does not apply when a time-tracking system under art. 164 is used; art. 165 and art. 169 § 1 provide further substitutes. These are recorded in lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107.","evidenceIds":["e2"]},{"text":"Flexi-jobs: art. 11 of the Act of 16 November 2015 (flexi-job chapter; Justel text updated to 2 July 2026): for a flexi-job contract with a variable schedule, subsection 2 of section 2 of chapter 4 of title II of the Programme Act of 22 December 1989 (arts. 160 to 169, 'Toezicht op de afwijkingen op het normale werkrooster van de deeltijdse werknemers') does not apply, so the art. 160 document, its art. 161 entries and the royal decree of 8 March 1990 contents are not required for those workers. This applies only where flexi-job employment is allowed for the company's joint committee, which is not established here; the flexi-job Act's own registration duties are not recorded in this record.","evidenceIds":["e18","e19"]},{"text":"Art. 162: where a joint body exists, the King may, on its proposal, allow the art. 160 document to be replaced by another document or control means offering the same guarantees. Art. 163: for workers employed neither in the company's premises nor on a fixed worksite, the King sets special control measures by way of derogation from arts. 160 to 162. No royal decree under art. 162 or art. 163 is archived, so whether one applies to a construction company's mobile staff is unknown.","evidenceIds":["e21","e20"]}],"timing":[{"text":"Art. 161: in case (a) the entry is made at the start or at the end of the work respectively; in case (b) at the moment the work starts, at the moment it ends and at the start and end of each break.","evidenceIds":["e9","e10"]},{"text":"Royal decree of 8 March 1990, art. 1: the worker signs at the same moment each art. 161 entry is written; the employer (or agent or appointee) signs at least once a week.","evidenceIds":["e12","e13"]}],"limitations":["Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Archived Justel consolidation of the Programme Act of 22 December 1989 (programme-act-1989-12-22, Justel numac 1989021231, recorded as updated to 30 December 2022; it shows amendments by the Programme Act of 26 December 2022 in force on 1 January 2024). The saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Now verified: part-time-deviation-control-royal-decree-1990-03-08 (royal decree of 8 March 1990, Justel numac 1990012105, published 16 March 1990, text updated to 30 June 2017, in force 1 May 1990) art. 1 sets the required entries of the art. 160 deviation document (see conditions); its art. 2 designates the supervising officials and was last amended with effect from 1 July 2017. 'At least once a week': the saved Justel page declares the ISO-8859-1 character set, and decoded that way the original file reads 'ten minste één maal per week'; the index extraction shows replacement characters for 'één', so evidence e13 of this record (e19 of the original record) quotes only 'maal per week gezet wordt.'. The Securex form (SECONDARY, not law) also says '1x per week'. This settles the reading of the consolidated text, but the authentic wording is the Gazette and a person should confirm it on the scan. The annexed model is now archived as gazette-1990-03-16-part-time-control-decree (LEGISLATION, registry VERIFIED; excerpt of the Belgian Official Gazette of 16 March 1990, PDF pages 1 to 3 of the excerpt = Gazette pages 4842 to 4844, i.e. pages 14 to 16 of the 88-page edition). It is a scan without text layer: the index has no passages, so nothing in it can be quoted as evidence and a person must compare the model with the scan. The agent's visual reading of the scan, not verified by any text layer: art. 1 (p. 4842) reads 'ten minste één maal per week' in Dutch and 'au moins une fois par semaine' in French; the Dutch annex is on p. 4843 and the French one on p. 4844, which would explain why Justel cites p. 4843 and the register row p. 4844; the Dutch model appears to have the heading 'Toepassingsperiode', columns for name, first names, registration number in the personnel register, date, deviation from the normal work schedules and the worker's signature, and below the table 'Handtekening van de werkgever (de lasthebber of de aangestelde)'. No further fields were seen, but this reading must be checked by a person. Any royal decree under art. 162 (replacement document for a joint committee) or art. 163 (workers outside fixed premises or worksites) is not archived.","SECONDARY (Securex fillable form for the control document, not law and not official guidance; evidence e27 to e32 of lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8): the form names the royal decree of 8 March 1990 ('(KB van 8 maart 1990 - BS van 16 maart 1990)'), provides a period ('Periode van _____/_____/_____ tot _____/_____/_____ (1)'), a registration-number column whose extracted text reads 'Inschrijvingsnr. in' and 'rijksregister', the deviation 'van ________ u tot _______ u _________________________', and footnote '(2) Dient 1x per week vermeld te worden' for the employer's signature. The extracted layout mixes columns, so the column wording is a reading of the extraction. The national-register alternative is not in art. 1 of the decree, which names the personnel register only; the decree governs. The form is not the legal model.","Guidance only (FOD WASO, fod-waso-part-time-monitoring, INSTRUCTION, not law; evidence e13 of lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8): 'is een tewerkstelling buiten dit normaal rooster slechts toegelaten indien de afwijkingen worden vastgesteld'. No archived legislative text states this as a prohibition; it is not a condition here.","Any royal decree under art. 162 (replacement document for a joint committee) or art. 163 (workers outside fixed premises or worksites) is not archived.","For Flie (what the texts require, not a compliance finding): a paper or equivalent art. 160 document must carry, per deviation, the worker's name and the date, the art. 161 start, end and break times entered when they occur, the application period, the worker's personnel-register number, the worker's signature at the moment of each entry and the employer's signature at least weekly, following the model (archived as a scan only; see above). The SECONDARY Securex form shows one practical paper layout of these fields; it is not the legal model. Flie's time records hold check-in and check-out times, but whether a record without those signatures, or Flie used as an art. 164 time-tracking system (consultation by the worker and inspectors, retention under arts. 167-168, union delegation powers), satisfies these texts is not established and must not be claimed.","Relevant to Flie's time recording for part-time staff; not a basis for any automatic block.","LR5 improvement 2026-12-11: split from the compound record lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8, which two independent reviews found bundled the full-time presumption with separately amendable recording, substitute-system, publication and retention duties. This successor records the art. 160 deviation document, its art. 161 entries and the contents and signatures of the royal decree of 8 March 1990. Its legislative claims and quotations come from the original (evidence renumbered); guidance (FOD WASO, INSTRUCTION) and secondary material (Securex) set no obligation here and are cited only where they restate the law, otherwise kept as limitations; the original keeps all its evidence and history.","LR5 improvement 2026-12-12: after two full-context reviews, added the exceptions for flexi-job contracts with a variable schedule (art. 11 of the Act of 16 November 2015 disapplies arts. 160 to 169; evidence e18, e19) and for replacement documents and special control measures under arts. 162 and 163 (decrees not archived; evidence e20, e21).","LR5 improvement 2026-12-12: after a further full-context review, the actor and a new condition add that art. 19 of the Act of 24 July 1987 makes the user responsible, during an agency worker's placement, for arts. 157 to 169 of the Programme Act of 22 December 1989 (so for the art. 160 deviation document), and art. 32, § 4, does the same for workers made available (evidence e22 to e26); no royal decree allocating the duties between user and agency is archived. Art. 39bis of that Act punishes a user who breaches the art. 19 provisions with the sanctions of the law concerned; it is not recorded as a rule here."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8","evidenceIds":["e1"],"note":"Atomic successor: the art. 160 document duty with arts. 161 and 169 § 2 and the royal decree of 8 March 1990, which the original recorded as conditions of the presumption."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e3","e14","e25","e27"],"note":"Latest start among the parts the record uses: art. 11 of the Act of 16 November 2015 (flexi-jobs) as changed by the Act of 7 October 2022 (art. 29), in force 10 November 2022. The basic duty to keep the document has its present wording since 1 October 2017, the royal decree on control is from 1 May 1990 and the user's liability from 5 August 2012, so most of the rule applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-711fc805-b672-4921-a249-07837543b912

- inputSha256: `5f1b2632329e7a8ac6e7e6519f5a3efe4a859028a01218b21ff07a40f2b9abba`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-73f552ae7e0c95023b28fbf8 (context), programme-act-2026/p-f77dbd677a25736631d407d1 (cited), programme-act-2026/p-12bd71bb5e282e08996dcfb9 (cited), programme-act-2026/p-52ca7d5b216d763eb9c04f6b (cited), programme-act-2026/p-b9814058d4def4008c22d110 (cited), programme-act-2026/p-e84c333db5af23e6f4aab6e7 (cited), programme-act-2026/p-dd0dc6844b499ac3b1b91071 (cited), programme-act-2026/p-7db90b6cf7cf296e77c7f072 (cited), programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (cited), programme-act-2026/p-c413117258a104c27d2b409b (context), programme-act-2026/p-47d7feba47298777e3270a3c (cited), programme-act-2026/p-06509bd0955d85b81fe7274b (cited), programme-act-2026/p-1d7830ef58e9d2cb961dceda (cited), programme-act-2026/p-440c8f5f0f2f56bcf876ff6c (cited), programme-act-2026/p-80b6e6ae0e60b094afa98b68 (cited), programme-act-2026/p-c9507229e47438d588fc3119 (cited), programme-act-2026/p-04e44736108e53ba39a575aa (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-711fc805-b672-4921-a249-07837543b912","kind":"financial","title":"Correction factor reducing exempted payroll withholding tax not paid over to the Treasury (Programme Act 2026, arts. 19 to 33)","actor":{"text":"Employers applying one of the partial exemptions from paying over withheld professional withholding tax (bedrijfsvoorheffing) in Title VI, chapter I, section 4, subsection 3 of the Income Tax Code 1992, including the shift and night work exemption of art. 275^5.","evidenceIds":["e1","e3"]},"action":{"text":"The amount of withholding tax that need not be paid over to the Treasury is reduced in proportion to the correction factor of new art. 275^0/2; arts. 20 to 32 add the same reduction sentence to each exemption article (arts. 275^1 to 275^12).","evidenceIds":["e1","e3","e4","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},"conditions":[{"text":"The King may adapt the percentages yearly, by decree deliberated in the Council of Ministers, at the latest on 31 December of the preceding year and at the latest on 31 December 2028, according to the evolution of non-paid-over amounts compared with calendar year 2026; the King may set how employers prove the correction factor was applied.","evidenceIds":["e17","e2"]}],"timing":[{"text":"Section 3 (arts. 19 to 33) enters into force on 1 January 2027; the factor applies to remuneration paid or attributed in each listed period.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"97% for remuneration paid or attributed between 1 January 2027 and 31 December 2027; 93.35% between 1 January 2028 and 31 December 2028; 95.9% from 1 January 2029.","evidenceIds":["e1"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","The percentages may be changed by royal decree; no such decree was found in the archive (search for '2750/2' and 'correctiefactor'). Cross-check 2026-12-08: the FisconetPlus income 2027 versions of art. 275/1 (income-tax-code-art-275-1-income-2027, p-813cbf9ad5acd7fb4020ffc9) and art. 275/5 (income-tax-code-art-275-5-income-2027, §§ 1, 2, 3, 4 and 5: p-e708ee3c0dc9ad5bb8633cef, p-f34896eaaf494faac37ad699, p-48fff13907a9a90434f252a9, p-260e749426cb893288df202a, p-42491392f68060728172f5e4) contain the inserted paragraph reducing the amount not paid over in proportion to the correction factor of art. 275/0/2, in force 1 January 2027 (Programme Act 2026 arts. 20, 24 and 33); the income 2026 versions do not. Consolidated art. 275/0/2 itself is not archived, and the royal decrees of 22 and 24 July 2026 (overtime-withholding-royal-decree-2026-07-22, withholding-rules-royal-decree-2026-07-24) do not mention the correction factor (search for 'correctiefactor'). Art. 24, 5° (p-b9814058d4def4008c22d110) applies the reduction also to § 5 of art. 275/5 (construction team work).","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 19 to 33; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm (FOD Financiën, 16 November 2021, not law), fisconet-faq-shift-night-work-one-third-norm (updated to 31 August 2015, not law) and fisconet-commentary-art-275-5-cit92 (list of circulars and case law, not law) do not mention the correction factor of art. 275^0/2 (searches for 'correctiefactor' and 'facteur de correction' found nothing). Circular 2021/C/99 (p-089f2921d45be64da64d31bd) describes the art. 275/5 § 5 exemption for team work on immovable works on location, from 1 January 2018, to which art. 24, 5° extends the reduction.","Cross-check 2026-12-09 (new text): the return side of the correction factor is now archived. Art. 95², § 1, first paragraph, and § 3/1 KB/WIB 92, as amended by the royal decree of 20 November 2026 (Gazette 1 December 2026) for pay from 1 January 2027 (itc-royal-decree-art-95-2-income-2027, FisconetPlus administrative publication, p-ed9f06387940ebb2ca22f7fd, p-f93b8491d5cb2174a6e1be9c), add a third withholding-tax return that pays back the part of the exemption the correction factor removes: code 92 for pay in 2027, 93 for 2028 and 94 from 2029, the total exemption of the second returns as taxable amount and that amount times 100 pct. minus the correction factor as tax due (p-1c7be6c8c7e228d5c82032b9, p-1a6940b9484865d0605f22d2). Flie neither files returns nor computes the exemption. Current force not certified.","LR5 improvement 2026-12-11: the King's power to adapt the percentages (new art. 275^0/2, second paragraph) was stated in the condition but only the proof-of-application sentence was quoted; the adaptation sentence is now quoted and cited. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-f77dbd677a25736631d407d1","quote":"- tussen 1 januari 2027 en 31 december 2027: 97 pct.;\n- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;\n- vanaf 1 januari 2029: 95,9 pct."},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-f77dbd677a25736631d407d1","quote":"De Koning kan de wijze bepalen waarop de werkgevers die een in dit hoofdstuk bedoelde vrijstelling vragen waarop de in dit artikel bedoelde correctiefactor van toepassing is, het bewijs leveren dat de correctiefactor correct in rekening werd gebracht"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-b9814058d4def4008c22d110","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-12bd71bb5e282e08996dcfb9","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-6ddb6a41b98cf86ba71cdfda","quote":"Art. 33. Deze afdeling treedt in werking op 1 januari 2027."},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-dd0dc6844b499ac3b1b91071","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-47d7feba47298777e3270a3c","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-52ca7d5b216d763eb9c04f6b","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-e84c333db5af23e6f4aab6e7","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctie-factor."},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-06509bd0955d85b81fe7274b","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-1d7830ef58e9d2cb961dceda","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-440c8f5f0f2f56bcf876ff6c","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-80b6e6ae0e60b094afa98b68","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-c9507229e47438d588fc3119","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-04e44736108e53ba39a575aa","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-7db90b6cf7cf296e77c7f072","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-f77dbd677a25736631d407d1","quote":"De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen in functie van de evolutie van de niet doorgestorte bedragen in de Schatkist ten opzichte van het kalenderjaar 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5","e1"],"note":"Future start: arts. 19 to 33 of the Programme Act of 30 May 2026 enter into force on 1 January 2027 (art. 33). The first percentage covers remuneration paid or granted from that same day; the record gives the later steps of 2028 and 2029."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the reduction in the archived text. The percentage changes on 1 January 2028 and 1 January 2029, and the King may adjust it by decree."},"verifiedOn":"2026-12-24"}}
```

## lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99

- inputSha256: `607ef3a4d95749d14818980ec794303c0392e6d05eb21d25d91fd013fb02d47b`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (context), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (cited), programme-act-2023-12-22/p-094699b71f8780533071e873 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), rsvz-withholding-press-release-2026-09-28/p-d4fe553620b0324611b8bafb (cited), rsvz-withholding-press-release-2026-09-28/p-9821f76d7f3ab432c9559aba (cited), rsvz-withholding-press-release-2026-09-28/p-0a19892e5d747a06f79f40d9 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99","kind":"obligation","title":"Principal or contractor paying for article 30bis works must withhold 15% (excl. VAT) and pay it to RSVZ when the payee is listed with self-employed social debts","actor":{"text":"A principal paying a contractor, and a contractor paying a subcontractor, all or part of the price for works within paragraph 1 (the principal: enacted and consolidated § 6, first paragraph; the contractor: second paragraph).","evidenceIds":["e1","e2","e6","e8"]},"action":{"text":"At the payment, withhold 15 percent of the amount owed, excluding VAT, and pay it to RSVZ according to rules set by the King. The article also continues to apply in bankruptcy or any other concurrence of creditors, and in case of assignment, garnishment, pledge, giving in payment or a direct claim under article 5.110 of the Civil Code (§ 8).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"At the moment of payment it has been established, on the basis of the publicly accessible database, that the payee has social debts (art. 15/1, § 6; since art. 142 of the Programme Act of 30 May 2026, in force 11 June 2026, the consolidated § 6 refers to the database of § 4). A (sub)contractor is listed in that database, which has evidential force for the § 6 duty, after RSVZ's notice and fifteen calendar days without settlement or a payment plan with the social insurance fund (consolidated § 4).","evidenceIds":["e1","e2","e6","e7","e8","e9"]},{"text":"The works are works within art. 15/1, § 1, 1°, that is the works of art. 30bis, § 1, 1°, a) of the Act of 27 June 1969, which include the delivery of ready-mix concrete. The RSVZ release of 28 September 2026 (guidance) speaks of a co-contractor performing works in immovable property; register Q-e694eb3e conflict 62 records the narrower guidance reading against the law, with the law reading as the default and any other value a company value.","evidenceIds":["e16","e17","e18"]}],"exceptions":[{"text":"Does not apply to a principal who is a natural person having the works carried out exclusively for private purposes.","evidenceIds":["e4","e10"]},{"text":"Not counted as social debts (§ 1, 5°): amounts totalling at most EUR 558.55, a base amount linked to the index of art. 14, § 1 and adjusted on 1 January each year, so not to be applied nominally (for 2026 the art. 14, § 1 fraction is 676.50/142.75 under the royal decree of 25 November 2025, art. 1, 2°, which applied to 558.55 gives EUR 2,647.00; the RSVZ press release of 28 September 2026, guidance and not law, states the same EUR 2,647), amounts not yet due when RSVZ checks, amounts under a correctly observed payment plan, and amounts where the debtor already has a debt under art. 30bis or 30ter of the Act of 27 June 1969 and under art. 55 of the Recovery Code (see lk-581d76b9 for the reading of 'en').","evidenceIds":["e11","e12","e13","e14","e15","e21","e22","e24","e25"]}],"timing":[{"text":"Assessed at the moment of each payment; the King sets the period within which the amount is imputed on the social debts and the period and rules for refunding any excess, and the transfer to the competent social insurance fund(s). The RSVZ release (guidance) words it as a check before payment of the invoice.","evidenceIds":["e1","e3","e18"]},{"text":"Art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023; the archived consolidation of royal decree no. 38 gives 1 July 2024 as its entry into force.","evidenceIds":["e23"]}],"quantities":[{"text":"15 percent of the amount owed, excluding value added tax. The RSVZ release (guidance), which attributes the duty to the Programme Act of 22 December 2023, says 15% of the invoice amount excluding VAT, paid to RSVZ.","evidenceIds":["e1","e2","e6","e19","e20"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; later amendments of Royal Decree no. 38 were checked on 2026-12-10: art. 142 of the Programme Act of 30 May 2026 (in force 11 June 2026) replaced § 4 and repointed §§ 5 and 6 to the § 4 database (e6, e7); the French text in the Belgian Official Gazette and the Code of Economic Law were not checked.","Cross-check 2026-12-08: royal-decree-2024-07-17 art. 2, inserting art. 53bis/2 in the general regulation of 19 December 1967 (passage p-b9d6773462014da9695788aa), requires the withheld amount to be paid at the same time as the payment to the (sub)contractor and exclusively by transfer to the bank account of the RSVZ ('het Rijksinstituut'), with the information needed for allocation; arts. 53bis/3-53bis/4 (p-443122627e71cf3172e5c7c5) govern allocation to funds within 10 working days and refunds. Art. 3 (p-f0991cc899676379ce52ffa8) and the Justel header (p-2dd29c1cbcebe8f1d9358d0a, in force 1 July 2024) tie its commencement to Title 5 chapter 1 of the Programme Act of 22 December 2023. Current force not certified. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified.","Flie does not process invoices or payments; any feature should at most surface an office-side reminder to check the official RSVZ service, never compute or claim a withholding as done.","The enacted article 15/1 text in this archive provides a withholding-and-transfer obligation and an administrative fine; it does not itself contain a joint and several liability of the principal for the contractor's self-employed social debts comparable to article 30bis of the Law of 27 June 1969. Do not infer such liability from this proposition; the only liability reference is to amounts owed as jointly liable under article 15, paragraph 1, third paragraph, of Royal Decree no. 38 (a pre-existing company liability for partners' contributions).","Contradiction: royal-decree-2024-07-17 art. 53bis/2 (passage p-b9d6773462014da9695788aa) says the withheld amount is paid exclusively by transfer to the RSVZ's bank account, whereas RSZ guidance (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b) says the social part, including the RSVZ part, must be paid to the RSZ account 'Retenue Sociale Inhoudingen' and cannot be paid directly to the RSVZ. No archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3), the FOD Financiën and RSZ check-service page (not law, undated), names only FOD Financiën and/or RSZ as recipients of withheld amounts and refers to RSZ and RSVZ websites for social debts (p-cdd7d06a747d6d00ebdd8a10); this fits the RSZ guidance that the RSVZ part is paid through RSZ, but does not settle the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account).","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) says the 15% is 'doorgestort aan het RSVZ', that the online check gives the account number and payment reference for a red status, and advises paying the withholding first and the balance afterwards; securex-withholding-construction-cleaning-faq (p-a1d5522ba97ace5ef7908e48) says only that the amount is paid 'rechtstreeks aan de administratie'. Neither names the account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (RSVZ account) and the RSZ guidance (RSZ account), and as private commentary they weigh less than the RSZ guidance. DLPA's 'withholding first, balance afterwards' is advice; art. 53bis/2 (p-b9d6773462014da9695788aa) requires payment at the same time as the payment to the (sub)contractor.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-f5c7e25726db037a69f898c1) says the principal withholds 15% of the invoice amount excluding VAT and pays it over to RSVZ, which passes it on to the (sub)contractor's social insurance fund, and that the application shows 15% (RSVZ debts only), 35% (RSZ debts) or 50% (both) in its 'Sociale zekerheid' section and computes the amount. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d082c6a7417e8b179ec0c412) says the base is 15% excluding VAT whether VAT is charged or reverse-charged (example: EUR 8,000 invoice, EUR 1,200 withheld, EUR 6,800 paid), paid at the same time as the invoice with the structured communication the online service generates, unique per withholding; INASTI then allocates the amounts among the funds and refunds any excess under chapter IIbis of the general regulation (royal-decree-2024-07-17). Neither names the bank account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account, p-b9d6773462014da9695788aa) and the RSZ guidance (payment through the RSZ account).","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-f90ddb39f1584f59a7917a9b) says principals, contractors and subcontractors check before paying the invoice whether the co-contractor has self-employed social debts and, if so, withhold 15% of the invoice amount excluding VAT and pay it 'aan het RSVZ'; for a red status the check platform gives the information needed to make the payment (p-e4615daee3c18eaa21b435ab). This fits royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ, p-b9d6773462014da9695788aa), but the press release names no bank account, so it does not settle the conflict with the RSZ guidance that the RSVZ part is paid through the RSZ account (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b); the law text governs. Current force not certified.","Note (2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start.","Cross-check 2026-12-09 (RSZ notice, web page and OpenAPI file; guidance and a technical contract, not law; rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560, p-3b47ea8befe15ace3cfdb5c0; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5; rsz-withholding-billretainment-rest-openapi-v2, no indexed passage, member 'billretainmentV2.1 extern.yaml'): RSZ counts RSVZ debts among the 'sociale schulden', returns one social percentage (0, 15, 35 or 50) and one structured communication, and has the whole social withholding paid to the RSZ account 'Retenue Sociale Inhoudingen' (BE76 6790 0001 9295). These are three further RSZ sources on the guidance side of the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment exclusively to the RSVZ account). Guidance against law: the conflict remains unsettled, and no archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266): RSZ states that 'De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking': the certificate that the same notice describes for limiting the RSZ withholding has no RSVZ counterpart. This matches art. 15/1, § 6 as enacted (programme-act-2023-12-22 p-79932ee0d71129741260fe12), which provides only for refund of any excess; the full 15% is withheld whatever the size of the debt.","Cross-check 2026-12-10 (Council of State advice 74.803 of 10 November 2023 on the preliminary draft, not law; council-of-state-advice-74803-programme-act-2023 passage p-ecee34de15814329a7994ff8): the Council describes the draft art. 15/1 as requiring the principal to withhold fifteen per cent 'en te storten aan het Rijksinstituut' (the RSVZ), and notes that, unlike arts. 30bis and 30ter of the Act of 27 June 1969, the withholding is 'niet beperkt tot het bedrag van de schulden' of the contractor. This only restates the draft wording that was enacted as art. 15/1, § 6 (payment to the RSVZ under rules set by the King); the advice predates the royal decree of 17 July 2024 and the RSZ guidance, says nothing about the bank account and takes no side in the account conflict, which stays unsettled.","The consolidated § 6 is quoted as e6: its first paragraph refers to the publicly accessible database 'bedoeld in paragraaf 4' (a database with evidential value in which a debtor is listed only after notice and fifteen calendar days; see lk-2927c93f-04ea-4a12-93be-570ac89d159b), whereas the enacted wording quoted as e1 refers to the database of paragraph 2. The second paragraph of § 6 (contractor paying a subcontractor, quoted as e2) says 'een voor het publiek toegankelijke gegevensbank' without a paragraph reference, in both versions.","Overlap: this record combines both payers; the consolidated text is also carried per payer by lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a (principal) and lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c (contractor), and the same duty as bill text by lk-6269f266-f26d-419c-bed4-074fe42cdc1a. The exclusions from 'social debts' (art. 15/1, § 1, 5°) are in lk-06568953-81fa-433e-a50f-d0e96f0af424 and lk-581d76b9-3466-41bc-acbe-1a7546151bda. No canonical record among them has been chosen.","LR5 improvement 2026-12-11: lk-e89abbb2-1201-48ea-80f7-3e1f67de779b, which stated the same § 6 duty from the consolidated royal decree no. 38 and the RSVZ press release of 28 September 2026, is superseded by this record (SUPERSEDES edge). Its evidence is merged as e8 to e20: the consolidated § 6 second paragraph (e8), § 4 listing (e9), consolidated § 7 (e10), the § 1, 5° exclusions (e11 to e15, added as an exception), the § 1, 1° definition of works with art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 (e16, e17, added as a condition with register Q-e694eb3e conflict 62) and the release's wording as guidance (e18 to e20). The RSVZ release's start ('end of October') and payee statements are covered by the limitations above.","LR5 improvement 2026-12-11: the exception called EUR 558.55 '(indexed)' only; it now says, from royal decree no. 38, that 558.55 is a base amount linked to the index and adjusted every 1 January, with the 2026 fraction of the royal decree of 25 November 2025 (rsvz-index-royal-decree-2025-11-25). That decree fixes the fraction for calculating the 2026 contributions and does not itself mention art. 15/1 or the resulting amount; EUR 2,647.00 is therefore a calculation, confirmed by the RSVZ press release (guidance, not law).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the entry into force shown in the consolidated text was added to the timing."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels."},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.\nDe Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.\"."},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\naannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek\ntoegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\nonderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek\ntoegankelijke gegevensbank, dat hij sociale schulden heeft"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving\nde sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de\nsociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het\npubliek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28\ndecember 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975"},{"id":"e18","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-d4fe553620b0324611b8bafb","quote":"Deze verplichting schrijft voor dat opdrachtgevers, aannemers en\nonderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in\nonroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen."},{"id":"e19","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-d4fe553620b0324611b8bafb","quote":"dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden\ngestort."},{"id":"e20","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-d4fe553620b0324611b8bafb","quote":"De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal\nstatuut van de zelfstandigen"},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar"},{"id":"e22","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Ook leiden schulden waarvan het bedrag onder de wettelijke drempel\nblijft (2.647 euro voor 2026) niet tot de toepassing van de regeling."},{"id":"e23","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e24","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75."},{"id":"e25","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."}],"relationships":[{"type":"SUPERSEDES","target":"lk-e89abbb2-1201-48ea-80f7-3e1f67de779b","evidenceIds":["e1","e2","e6","e8"],"note":"Same art. 15/1, § 6 duty of royal decree no. 38 (database listing at payment, 15% of the amount owed excluding VAT, payment to RSVZ); the duplicate's evidence and exceptions are merged here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e7"],"note":"Start of the latest wording of art. 15/1 of royal decree no. 38 of 27 July 1967 that the record relies on: footnote (2), amendment by art. 142 of the Act of 30 May 2026, in force 11 June 2026. Art. 15/1 itself has been in force since 1 July 2024, so an earlier wording applied from then. The RSVZ guidance that withholdings start on 30 October 2026 is not a legal start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed amounts that the record gives for 2026 hold for 2026 only; they are adjusted each 1 January."},"verifiedOn":"2026-12-24"}}
```

## lk-864b7114-818c-4e3b-afd6-127fb496bb51

- inputSha256: `b845137768c2194840ea48b1535d4899caa30dfddc439042b0b9dca1dd5ef54b`
- dependencyDigests: `{}`
- passages: pc200-royal-decree-1974/p-81d17dedcd2e98d565409452 (context), pc200-royal-decree-1974/p-8443a25f3d7b1a6e4f200f9d (cited), pc200-royal-decree-1974/p-22617f3cb9318807673f32d0 (context), pc200-royal-decree-1974/p-13f24e07445079b4f54be21f (context), pc200-royal-decree-1974/p-32ac78a13242cb35493a79c0 (cited), pc200-royal-decree-1974/p-7b7d34532a4caa2c08ab9533 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-864b7114-818c-4e3b-afd6-127fb496bb51","kind":"definition","title":"Royal decree of 4 November 1974 (Gazette 19 December 1974, in force 29 December 1974) sets up the auxiliary joint committee for white-collar workers (PC 200), competent for mainly intellectual-work employees not covered by their own joint committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-royal-decree-1974","passageId":"p-8443a25f3d7b1a6e4f200f9d","quote":"4 NOVEMBER 1974. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Aanvullend Paritair Comit"},{"id":"e2","sourceId":"pc200-royal-decree-1974","passageId":"p-8443a25f3d7b1a6e4f200f9d","quote":"Publicatie: 19 december 1974"},{"id":"e3","sourceId":"pc200-royal-decree-1974","passageId":"p-8443a25f3d7b1a6e4f200f9d","quote":"Inwerkingtreding : 29 december 1974"},{"id":"e4","sourceId":"pc200-royal-decree-1974","passageId":"p-32ac78a13242cb35493a79c0","quote":"bevoegd voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers, te weten voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en niet onder een eigen paritair comit"},{"id":"e5","sourceId":"pc200-royal-decree-1974","passageId":"p-32ac78a13242cb35493a79c0","quote":"noch onder het Aanvullend Paritair Comit"},{"id":"e6","sourceId":"pc200-royal-decree-1974","passageId":"p-32ac78a13242cb35493a79c0","quote":"is niet bevoegd voor de werknemers tewerkgesteld door :"},{"id":"e7","sourceId":"pc200-royal-decree-1974","passageId":"p-32ac78a13242cb35493a79c0","quote":"(1)<KB 2014-04-10/10, art. 1, 006; Inwerkingtreding : 17-04-2014>"},{"id":"e8","sourceId":"pc200-royal-decree-1974","passageId":"p-8443a25f3d7b1a6e4f200f9d","quote":"(NOTA : Raadpleging van vroegere versies vanaf 22-09-1999 en tekstbijwerking tot 25-04-2014)"},{"id":"e9","sourceId":"pc200-royal-decree-1974","passageId":"p-32ac78a13242cb35493a79c0","quote":"voor zover hun activiteiten bestaan uit het deelnemen aan het sociaal overleg"},{"id":"e10","sourceId":"pc200-royal-decree-1974","passageId":"p-32ac78a13242cb35493a79c0","quote":"alsook de leden van de hierin opgenomen interprofessionele werknemers- en werkgeversorganisaties"}],"actor":{"text":"Employees who mainly perform intellectual work (white-collar staff) and their employers.","evidenceIds":["e4"]},"action":{"text":"The royal decree of 4 November 1974 sets up the auxiliary joint committee for white-collar workers (PC 200) and, in its consolidated art. 1, makes it competent for employees who mainly perform intellectual work and their employers, where those employees fall neither under their own joint committee nor under the auxiliary joint committee for the non-profit sector.","evidenceIds":["e1","e4","e5"]},"exceptions":[{"text":"PC 200 is not competent for employees of: the representative employers' and workers' organisations of art. 3 of the Act of 5 December 1968 and the trade-union organisations affiliated with or part of them; their legally separate provincial, regional or local branches, in so far as their activities consist of taking part in social dialogue; the representative employers' organisations that are members of the regional economic and social councils; and the recognised European workers' and employers' organisations of art. 154 TFEU, as well as the members of the interprofessional workers' and employers' organisations included in them (art. 1, second paragraph).","evidenceIds":["e6","e9","e10"]}],"timing":[{"text":"Published in the Belgian Official Gazette on 19 December 1974; in force 29 December 1974. Art. 1 in its current wording was replaced by royal decree of 10 April 2014, in force 17 April 2014; Justel text updated to 25 April 2014.","evidenceIds":["e2","e3","e7","e8"]}],"limitations":["Research package rq-e8ae375108bdde254f61023db2931ea5. The assigned passage p-8443a25f3d7b1a6e4f200f9d is only the Justel title block (no article label); art. 1 (p-32ac78a13242cb35493a79c0) is context and carries the competence rule.","Instrument: royal decree under arts. 35-36 of the Act of 5 December 1968 (preamble, p-093984e9bcd86aa3da0d86ef), consolidated Justel text; it was amended on 13 June 1999, 30 November 1999, 27 January 2008, 7 December 2008 and 10 April 2014 (list of amendments on the archived page). Whether later changes after 25 April 2014 exist was not verified.","The exclusion list in art. 1, second paragraph, is summarised from the full passage text; its opening words and the two qualifiers (social-dialogue activities of branches; members of the European interprofessional organisations) are quoted.","For Flie, white-collar office staff of a construction company that are not covered by another joint committee typically fall under PC 200, while manual workers fall under PC 124; Flie's role and payroll exports should keep the joint committee as a per-employee setting chosen by the company, not inferred.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the two missing qualifiers of art. 1, second paragraph: branches are excluded only in so far as their activities consist of taking part in social dialogue, and the European exclusion also covers the members of the interprofessional organisations included there."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-17","evidenceIds":["e7"],"note":"Start of the current wording of art. 1 of the royal decree of 4 November 1974, replaced by the royal decree of 10 April 2014, according to Justel (published on 25 April 2014). The committee itself exists since 29 December 1974 with an earlier wording of its competence."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a

- inputSha256: `e1f5003b84fb91a2b346c047581cfaef2ec615f1f15112bdebbf8044eaf43a16`
- dependencyDigests: `{}`
- passages: programme-act-1989-12-22/p-8c02768f2ab12827b89b4a7c (context), programme-act-1989-12-22/p-a95b38a3de62b64ae057c0c7 (cited), programme-act-1989-12-22/p-2c7c33fffcafa04ef7ab1a00 (cited), programme-act-1989-12-22/p-11de424793a96c35d55ab9a4 (context), fod-waso-part-time-monitoring/p-8bc9791cbbe6012a7a7bcebb (context), fod-waso-part-time-monitoring/p-5ceb4151b5ad0114c7cb511b (cited), fod-waso-part-time-monitoring/p-112feb6ac0e21ce7c5382e95 (context), programme-act-1989-12-22/p-1386ec570b0bed86431693ee (context), programme-act-1989-12-22/p-fb0d4c05eddcce966b496d2d (cited), programme-act-1989-12-22/p-f16afc7718a07d68bc23f3b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a","kind":"obligation","title":"Employers must keep the part-time control documents from the last mandatory entry until five years after the end of the month following the quarter of that entry, at their registered social-security address or seat (Programme Act of 22 December 1989, arts. 167 and 168)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-1989-12-22","passageId":"p-a95b38a3de62b64ae057c0c7","quote":"eindigt vijf jaar na het einde van de maand die volgt op het kwartaal waarin die inschrijving is verricht"},{"id":"e2","sourceId":"programme-act-1989-12-22","passageId":"p-a95b38a3de62b64ae057c0c7","quote":"De werkgever moet de documenten bewaren tijdens de hele periode die aanvangt op de datum van inschrijving van de laatste verplichte vermelding"},{"id":"e3","sourceId":"programme-act-1989-12-22","passageId":"p-2c7c33fffcafa04ef7ab1a00","quote":"De werkgever bewaart de documenten :\n1° hetzij op het adres waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;\n2° hetzij in zijn woonplaats of op de maatschappelijke zetel, indien deze in België gevestigd zijn; bij ontstentenis hiervan, in de in België gelegen woonplaats van een natuurlijke persoon die ze in zijn hoedanigheid van lasthebber of aangestelde van de werkgever bewaart."},{"id":"e4","sourceId":"fod-waso-part-time-monitoring","passageId":"p-5ceb4151b5ad0114c7cb511b","quote":"de opgetekende gegevens gedurende vijf jaar worden bewaard (op papier of elektronisch);"},{"id":"e5","sourceId":"programme-act-1989-12-22","passageId":"p-fb0d4c05eddcce966b496d2d","quote":"(1)<W 2017-03-05/03, art. 62, 028; Inwerkingtreding : 01-10-2017>"}],"actor":{"text":"Employers who keep the documents of the part-time control section of the Programme Act of 22 December 1989.","evidenceIds":["e2"]},"action":{"text":"Keep the documents for the whole period from the date of entry of the last mandatory entry until five years after the end of the month following the quarter in which that entry was made (art. 167). Art. 164 c) applies arts. 167 and 168 to the data of a time-tracking system that replaces the art. 160 document.","evidenceIds":["e2","e1"]},"conditions":[{"text":"Art. 168: the employer keeps the documents either at the address under which it is registered in Belgium with a body collecting social security contributions, or at its domicile or registered office if in Belgium, failing which at the Belgian domicile of a natural person who keeps them as the employer's agent or appointee.","evidenceIds":["e3"]}],"quantities":[{"text":"Retention runs from the last mandatory entry until five years after the end of the month following the quarter of that entry (art. 167); FOD WASO guidance (INSTRUCTION, not law) summarises this for time-tracking data as five years ('de opgetekende gegevens gedurende vijf jaar worden bewaard').","evidenceIds":["e1","e4"]}],"limitations":["Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Archived Justel consolidation of the Programme Act of 22 December 1989 (programme-act-1989-12-22, Justel numac 1989021231, recorded as updated to 30 December 2022; it shows amendments by the Programme Act of 26 December 2022 in force on 1 January 2024). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Art. 167 says 'de documenten' without listing them; read with art. 169 § 1 (assimilation to the art. 160 document) and art. 164 c), it covers the art. 160 document and its substitutes (lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107). Whether it also covers the art. 157 and 159 publication documents is not stated; their own one-year retention is in lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5. Art. 166 (documents in an easily accessible place for the supervising officials) is not recorded here.","fod-waso-part-time-monitoring (INSTRUCTION, not law) simplifies the art. 167 period to 'five years'; the Act governs.","Relevant to Flie's retention of part-time time records; Flie's own retention settings must not be presented as meeting this rule without the company's check.","LR5 improvement 2026-12-11: split from the compound record lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8, which two independent reviews found bundled the full-time presumption with separately amendable recording, substitute-system, publication and retention duties. This successor records the retention period (art. 167) and place (art. 168) of the part-time control documents. Its legislative claims and quotations come from the original (evidence renumbered); guidance (FOD WASO, INSTRUCTION) and secondary material (Securex) set no obligation here and are cited only where they restate the law, otherwise kept as limitations; the original keeps all its evidence and history.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-1989-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8","evidenceIds":["e1"],"note":"Atomic successor: the art. 167 retention period, which the original recorded as a quantity of the presumption."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-10-01","evidenceIds":["e5"],"note":"Programme Act of 22 December 1989: the latest change to the quoted articles is in art. 164 (Act of 5 March 2017, art. 62), in force 1 October 2017. Arts. 167 and 168 show no change and are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9c245777-4bd8-40a0-b16b-6098eb3df50e

- inputSha256: `9a8edf6d4ac67ce96e77fe5ffff0b955d0ee110452cf23a138b5ac9e25c95741`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), programme-act-2026/p-587d581d25b32660052c249d (cited), programme-act-2026/p-4df8eb6e6b3ae8ca743eaf10 (context), programme-act-2026/p-74d8ff1a3571aa807755d5f4 (context), programme-act-2026/p-5769e094b53bee7945bbdfe1 (cited), programme-act-2026/p-d216b62af9b6c4206b22a63f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c245777-4bd8-40a0-b16b-6098eb3df50e","kind":"financial","title":"Wage index moderation: indexation of base wages for reference wages above EUR 4,000 has effect only up to 2 percent of the reference wage capped at EUR 4,000 until the moderation effect is reached (Programme Act 2026, arts. 56 to 63)","actor":{"text":"Employers and workers bound by an employment contract under the Act of 27 June 1969 (and listed public-sector and other persons), and sector or company wage scales within the Act of 5 December 1968, where the reference wage exceeds EUR 4,000.","evidenceIds":["e1","e2","e6"]},"action":{"text":"From 1 June 2026, legal, regulatory and contractual provisions linking scale and real base wages to an indexation mechanism have effect only up to 2 percent of the reference wage capped at EUR 4,000, until the moderation effect (cumulative index of 2% since the start of the period) is reached; afterwards indexation again has full effect and any index above 2% at that moment applies to the full reference wage. A second moderation period applies from 1 January 2028 on the same terms, with the EUR 4,000 limit then linked to the pivot index of 1 June 2026.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The reference wage is the indexed fixed monthly basic wage of the scale, on a full-time basis; it is the indexed contractual basic wage where no scale wage was set or where the contractual wage is higher than the scale wage (art. 56). For workers paid by the hour, the monthly reference wage is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three; for a daily wage in a five-day week it is the daily wage multiplied by sixty-five and divided by three; part-time wages are converted to full time.","evidenceIds":["e6","e10","e11","e12"]},{"text":"Whether the EUR 4,000 is exceeded is assessed at the moment the indexation mechanism is applied.","evidenceIds":["e2"]},{"text":"The reference wage of a person who enters service after the start of the first moderation period is deemed to have undergone the index adjustments since the start of that period (art. 59, § 6); the same applies, for the second period, to a person who enters service with the employer concerned after 1 January 2028 (art. 60, § 6; that date moves with a date set by the King under art. 60, § 7). The 2 percent count therefore does not start again at the hiring date.","evidenceIds":["e8","e9"]},{"text":"Employers are deemed to apply index clauses in laws, regulations and individual or collective agreements in accordance with these rules; any contrary clause is treated as non-existent (art. 61).","evidenceIds":["e13"]}],"timing":[{"text":"First moderation period from 1 June 2026; second from 1 January 2028 or a date set by the King under art. 60, § 7; chapter in force on the day of publication in the Gazette (art. 63). The first period ends on the day, set by royal decree, on which the moderation effect was reached for all wages with an index mechanism (art. 56, 4°); for the individual worker the limit already stops when the index percentages since the start of the period add up to 2 percent (art. 59, §§ 3 and 5).","evidenceIds":["e3","e5","e7","e14","e15","e4"]}],"quantities":[{"text":"Threshold and cap EUR 4,000 reference wage per month (full-time); moderation 2 percent per period.","evidenceIds":["e2","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","Wording 'slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro' is reproduced. No implementing royal decree (art. 62) or end-of-period decision of the King was found in the archive (search for 'loonmatiging', 'indexmatiging' and '4.000'). pc124-minimum-wages-2026 (FOD WASO page last edited 8 October 2026, p-f05d945692af1c368dbca72d) records a PC 124 indexation of 0.834833 pct. in October 2026 and says sector-CAO indexation applies only to minimum wages; it does not mention the moderation, so how PC 124 applies it to hourly scales remains not established.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 56 to 63; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (bill and supplementary committee report, not law; chamber-doc-56-1378-001-programme-act-bill passage p-0ff4819b44e85e12e7d67159, chamber-doc-56-1378-039-supplementary-report-social-affairs passages p-c84ea3ebbb0883e1a371b391 and p-075d8ca3be83e31b25820ed5): the index chapters were bill arts. 52 to 84 and are Act arts. 56 to 88 (bill art. 55 is Act art. 59). The bill already set the first moderation period from 1 June 2026. In the second reading of 21 May 2026 the committee adopted the articles and rejected the amendments. Wording not compared line by line.","LR5 improvement 2026-12-11: the title said indexation 'has effect only on 2% of a reference wage', which can be read as indexing 2% of the wage; art. 59, § 1 ('slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro') means effect only up to 2 percent of the reference wage capped at EUR 4,000. The title now follows the action. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-385220488e8a6cbcf6a31f8f","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen"},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-587d581d25b32660052c249d","quote":"Art. 63. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028."},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis."},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie."},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-5769e094b53bee7945bbdfe1","quote":"Publicatie: 1 juni 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e3","e14","e7","e16"],"note":"Start of the first moderation period, 1 June 2026 (Programme Act of 30 May 2026, art. 56, 4° and art. 59). The chapter entered into force on publication, also 1 June 2026 (art. 63). The rules for the second period start on 1 January 2028 or on a date set by the King."},"applicationUntil":{"status":"UNKNOWN","note":"No fixed calendar date: the first moderation period ends on a day set by royal decree (art. 56, 4°), and no such decree is archived. A second period starts on 1 January 2028 or on a date set by the King."},"verifiedOn":"2026-12-24"}}
```

## lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab

- inputSha256: `9fcc06b8df91da77a3271381e8c4015e101414c688ab8f85c1e6122e74a686b8`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-827740c8739e22977acf1fae (context), programme-act-2026/p-2e4f8b45a5558ad840c3b83c (cited), programme-act-2026/p-3d55dcc8a4346241fd3c2485 (cited), programme-act-2026/p-b17c1b122e772fb3a2ca20fe (context), programme-act-2026/p-7511aeba68caa1e34022c685 (context), programme-act-2026/p-821dbb1eaacf0e73a035722e (cited), programme-act-2026/p-78993d62a1de8d4d364c39c6 (cited), programme-act-2026/p-fe9d09387da200dce30b8a0c (context), programme-act-i-2002-12-24/p-878601fb1cddad1196ffaebf (context), programme-act-i-2002-12-24/p-bb9bc1137f65adfc612aeee3 (cited), programme-act-i-2002-12-24/p-e85f177c39b083f283a24b1d (context), programme-act-i-2002-12-24/p-bc16d7332da5307539568bb2 (context), programme-act-i-2002-12-24/p-1bad26eb9ac218f81124bb3d (cited), programme-act-i-2002-12-24/p-64668f457aabfce0fb7392b6 (context), programme-act-i-2002-12-24/p-cea72d2c8017e2047ea51f65 (context), programme-act-i-2002-12-24/p-dadb3e8409468677178e2c0b (cited), programme-act-i-2002-12-24/p-25dbef82668e7852605714f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab","kind":"amendment","title":"First-hire target group reductions amended: G21 set at EUR 2,000, 'three' replaced by 'five' in art. 342, in force 1 July 2026 (Programme Act 2026, arts. 103 to 108)","actor":{"text":"Employers using the target-group reduction of social security contributions for first hirings under the Programme Act (I) of 24 December 2002.","evidenceIds":["e1","e3"]},"action":{"text":"Art. 103 adds to art. 336, § 1, that 'G21 is gelijk aan 2000 euro'; art. 104 replaces the word 'drie' (three) by 'vijf' (five) in art. 342, first paragraph; arts. 105 and 106 correct the French text. The King sets the transitional regime for first, second and/or third hirings started under art. 342 before the chapter's entry into force.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Chapter 2 of Title 5 (arts. 103 to 108) enters into force on 1 July 2026.","evidenceIds":["e4"]},{"text":"The consolidated Programme Act (I) of 24 December 2002 (Justel, text updated to 12 October 2026) shows both amendments in force from 1 July 2026: art. 336, § 1, reads 'G21 is gelijk aan 2000 euro' (inserted by art. 103 of the Act of 30 May 2026) and art. 342, first paragraph, limits the reduction to at most five workers ('maximaal vijf werknemers', art. 104).","evidenceIds":["e5","e6","e7","e8","e9"]}],"quantities":[{"text":"G21 equals EUR 2,000.","evidenceIds":["e1"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","Cross-check 2026-12-08: the Programme Act (I) of 24 December 2002 (arts. 336 and 342) and the King's transitional decree (art. 107) are not archived. RSZ DmfA instructions 2026/4 (rsz-first-recruitment-reduction, not law; p-48c21a68a699fcd695096989, p-75fcdde9e0566e50485630a5, p-9841dcaecd625a5d18945c4a) explain that the reduction for a first worker is limited to a maximum flat-rate G21 of EUR 2,000 (also for running reductions, unlimited in time) and that from 1 July 2026 the reductions for a 4th and 5th worker return (12 quarters within 20 for the 2nd to 5th worker), with transitional rules by start date. This administrative reading is not the statute. [Corrected 2026-12-11: the Programme Act (I) of 24 December 2002 is now archived as programme-act-i-2002-12-24 and confirms arts. 336 and 342 as amended; the transitional royal decree under art. 107 is still not archived.]","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 103 to 108; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (guidance, not law): rsz-first-recruitment-reduction-2026-12-08 (the whole RSZ page with its tables, same wording as rsz-first-recruitment-reduction) gives the amounts: for rights starting from 1 July 2026, G21 of EUR 2,000 for the 1st worker, unlimited in time, and 12 x G1 of EUR 1,000 for each of the 2nd to 5th worker (p-75f1fbc983f5ce803d0189c2); for rights starting before 1 July 2026 the 1st worker also gets G21 of EUR 2,000 and the 2nd worker 5 x G14 (EUR 1,550), 4 x G15 (EUR 1,050) and 4 x G16 (EUR 450) (p-a79fc854257c30c550e364a7). Its DmfA table from 2026/3 shows code 3315 with G21 of EUR 2,000 for the 1st worker in place of G20 of EUR 3,100, and code 3324 with G1 of EUR 1,000 for 12 quarters for a 2nd worker whose right starts from 1 July 2026 (p-4988cb4e2c1ba3be62a65321). The page states that the Programme Act of 30 May 2026 reinstates the reductions for a 4th and 5th worker from 1 July 2026 (p-6ad243266aa20779b414a57b). This is consistent with the claim; it is an administrative reading, and the Programme Act (I) of 24 December 2002 is still not archived. [Corrected 2026-12-11: the Programme Act (I) is now archived; see the timing entry added on 2026-12-11.]","Cross-check 2026-12-09 (bill against adopted law; chamber-doc-56-1378-001-programme-act-bill passage p-be28d79192c05bf17b047a76): Programme Act arts. 103 to 108 were bill arts. 99 to 104. The bill set commencement on 1 April 2026; the adopted art. 108 says 1 July 2026, as stated here. Documents 003, 017 and 019 do not contain the change.","LR5 improvement 2026-12-11: the limitations said the Programme Act (I) of 24 December 2002 was not archived. It is archived as programme-act-i-2002-12-24 (Justel, text updated to 12 October 2026): art. 336, § 1, reads 'G21 is gelijk aan 2000 euro' and art. 342 'maximaal vijf werknemers', both annotated W 2026-05-30/01 (arts. 103 and 104), in force 1 July 2026. A timing entry quoting it was added and the stale lines were marked corrected. The royal decree under art. 107 remains unarchived."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-2e4f8b45a5558ad840c3b83c","quote":"\"G21 is gelijk aan 2000 euro.\""},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-3d55dcc8a4346241fd3c2485","quote":"wordt het woord \"drie\" vervangen door het woord \"vijf\"."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-821dbb1eaacf0e73a035722e","quote":"de overgangsregeling die geldt voor de toepassing van de doelgroepverminderingen voor de aanwervingen van een eerste, tweede en/of derde werknemer"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-78993d62a1de8d4d364c39c6","quote":"Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e5","sourceId":"programme-act-i-2002-12-24","passageId":"p-bb9bc1137f65adfc612aeee3","quote":"Raadpleging van vroegere versies vanaf 31-12-2002 en tekstbijwerking tot 12-10-2026"},{"id":"e6","sourceId":"programme-act-i-2002-12-24","passageId":"p-1bad26eb9ac218f81124bb3d","quote":"[3 G21 is gelijk aan 2000 euro.]3"},{"id":"e7","sourceId":"programme-act-i-2002-12-24","passageId":"p-1bad26eb9ac218f81124bb3d","quote":"(3)<W 2026-05-30/01, art. 103, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e8","sourceId":"programme-act-i-2002-12-24","passageId":"p-dadb3e8409468677178e2c0b","quote":"en met name voor maximaal [3 vijf]3 werknemers."},{"id":"e9","sourceId":"programme-act-i-2002-12-24","passageId":"p-dadb3e8409468677178e2c0b","quote":"(3)<W 2026-05-30/01, art. 104, 123; Inwerkingtreding : 01-07-2026>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e7","e9"],"note":"Programme Act of 30 May 2026, art. 108: the chapter is in force on 1 July 2026; the markers at arts. 336 and 342 of the Programme Act (I) of 24 December 2002 give the same date. The transitional royal decree (art. 107) is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8

- inputSha256: `96a747dfbc7a849a4d39958d24970e194db7af1d3184a32e4b6ccd6f7fbb3974`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-0a435abcce8474a14871713b (context), programme-act-2006-12-27/p-ae015b05e67ae1587cd732cb (cited), programme-act-2006-12-27/p-25bc857620e632a8490f3651 (context), programme-act-2006-12-27/p-685753d800d434167cdc1872 (context), programme-act-2006-12-27/p-d9fdfc4e1925d1945ef5e028 (cited), programme-act-2006-12-27/p-2a2d0363ae77470bf744394d (context), social-security-principles-act-1981/p-5bf438201134e4bdd5e648fc (context), social-security-principles-act-1981/p-ef22a1323e68ee2b45c96faf (cited), social-security-principles-act-1981/p-6a856e865636f15bfbaa0f8c (context), social-security-principles-act-1981/p-d48fdc9b893a024b32ece90c (context), social-security-principles-act-1981/p-98d4334e48577c8559e3f01d (cited), social-security-principles-act-1981/p-60fb0cad2dc58da9692e1136 (cited), social-security-principles-act-1981/p-ae364cf33bc4d22f12bb500e (context), annual-holidays-royal-decree-1967/p-b7ee548cc312a08296f8ac7e (context), annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (cited), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8","kind":"obligation","title":"Art. 23bis of the Act of 29 June 1981 (inserted by Programme Act (I) 2006 art. 176): single departure holiday pay of a white-collar worker is wages for social security contributions when paid and is declared by both the paying and the new employer (from 1 January 2007); temporary and agency workers and, from 1 January 2014, certain public-sector contract staff are excepted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"In de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, zoals laatst gewijzigd bij de wet van 28 juli 2006, wordt een artikel 23bis ingevoegd"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"wordt het normaal loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-d9fdfc4e1925d1945ef5e028","quote":"Dit hoofdstuk treedt in werking op 1 januari 2007 voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft."},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met"},{"id":"e9","sourceId":"social-security-principles-act-1981","passageId":"p-ef22a1323e68ee2b45c96faf","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e10","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007"},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten"},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;"},{"id":"e16","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;"},{"id":"e17","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986"},{"id":"e18","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de werknemers tewerkgesteld met toepassing van artikel 60"},{"id":"e19","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon."},{"id":"e20","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld"},{"id":"e21","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met"},{"id":"e22","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"die vallen onder de uitzonderingen vermeld in paragraaf 2"},{"id":"e23","sourceId":"social-security-principles-act-1981","passageId":"p-60fb0cad2dc58da9692e1136","quote":"(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>"},{"id":"e24","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967"},{"id":"e25","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001"},{"id":"e26","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek,"}],"actor":{"text":"The employer that pays departure holiday pay to a white-collar worker (bediende) under art. 46 of the royal decree of 30 March 1967, that is when the contract ends, but also when the worker is called up for military service or starts a career break under art. 100 of the Act of 22 January 1985 or a period of time credit referred to in art. 46 § 1 (art. 3, § 1, 1° of collective agreement no. 77bis); and the employer employing that worker when the covered holiday days are taken.","evidenceIds":["e1","e6","e20","e24","e25","e26"]},"action":{"text":"Treats the single departure holiday pay as wages for social security contributions at the moment it is paid, and declares it: both the paying employer and the employer employing the worker when the covered days are taken must declare it.","evidenceIds":["e3","e6","e11","e20"]},"conditions":[{"text":"Single departure holiday pay is the part of departure holiday pay corresponding to 7.67% of the pay referred to in art. 46 of the royal decree of 30 March 1967.","evidenceIds":["e2"]},{"text":"When the later employer has deducted the departure holiday pay from the holiday pay (arts. 48-49 of the 1967 decree), contributions are due on the normal pay for the holiday days, reduced by the deducted single departure holiday pay and by amounts on which contributions were already paid.","evidenceIds":["e8","e21"]}],"exceptions":[{"text":"Not for single departure holiday pay of white-collar workers employed under a temporary or agency work contract (Act of 24 July 1987) and, since 1 January 2014, of: subsidised contract staff under the Programme Act of 30 December 1988 and under royal decree No. 474 of 28 October 1986, replacements of civil servants on career break, staff referred to in arts. 9 § 1, 10quater § 1 and 12 § 1 of the Act of 10 April 1995 on work redistribution in the public sector, replacements under the Act of 19 July 2012 on the four-day week and part-time work from 50 or 55 in the public sector, and workers employed under art. 60 § 7 of the CPAS Act. For these workers the normal pay for the covered holiday days is wages when the holiday is taken, and the deduction rule of § 4 does not apply.","evidenceIds":["e4","e5","e12","e13","e14","e15","e16","e17","e18","e19","e22","e23"]}],"timing":[{"text":"From 1 January 2007, for departure holiday pay paid after 31 December 2006.","evidenceIds":["e7"]},{"text":"The consolidated text (updated to 1 June 2026) shows one amendment of art. 23bis: the Act of 20 July 2015 (art. 12), in force 1 January 2014, which extended the exceptions in § 2 and § 4. No change taking effect on 1 January 2024 or later appears.","evidenceIds":["e9","e10","e23"]}],"quantities":[{"text":"7.67% of the pay referred to in art. 46 of the royal decree of 30 March 1967 (single departure holiday pay).","evidenceIds":["e2"]}],"limitations":["Research package rq-961af47ce79863919bdd4fd6384f98d6. Real article: art. 176 (inserting art. 23bis §§ 1-4 in the Act of 29 June 1981), with art. 187 (entry into force).","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.","Current text read in the Justel consolidation of the Act of 29 June 1981 (social-security-principles-act-1981, text updated to 1 June 2026): art. 23bis §§ 1-6 match the 2006 insertion except that the Act of 20 July 2015, art. 12 (in force 1 January 2014, so with retroactive effect) replaced the single temporary/agency-work exception in § 2 by a list of seven categories (1° unchanged, 2° to 7° public-sector contract and replacement staff) and changed the § 4 exclusion to refer to those exceptions. No amendment taking effect on 1 January 2024 or later is annotated. § 6 lets the King change the article by decree after advice of the National Labour Council; none is annotated. Art. 46 § 1 of the royal decree of 30 March 1967 is cited here only for the cases in which departure holiday pay is due; changes to its calculation were not checked. That text still names collective agreement no. 77bis for time credit; how it applies to time credit under a later agreement was not checked.","Existing propositions lk-3d5b81a2, lk-1673d337 and lk-ba7a5c93 cover the calculation of departure holiday pay under art. 46 of the 1967 decree; this proposition covers only its contribution and declaration treatment.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: concerns white-collar office staff of a construction company (blue-collar holiday pay runs through the holiday fund). It is payroll and DmfA work for the social secretariat; Flie at most shows departure holiday pay as a payroll export item and must not calculate contributions.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e23","e10"],"note":"Latest amendment of art. 23bis of the Act of 29 June 1981 (Justel marker 1), which set the present list of exceptions. The main rule applies since 1 January 2007, for departure holiday pay paid after 31 December 2006. Arts. 48 and 49 of the royal decree of 30 March 1967, to which the record only refers for the deduction, were replaced with effect from 1 January 2023; art. 23bis was not changed then."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea

- inputSha256: `f6bc6ba78952c114af25e14b19885c02f570308c38ccff94d4a1b0d4369b87d7`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context), programme-act-2023-12-22/p-094699b71f8780533071e873 (cited), programme-act-2023-12-22/p-c4ef53d2a8c759701a341dd7 (cited), programme-act-2023-12-22/p-8e9d9e45ea7351d0d4b4997a (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-withholding/p-5f368046fac871b02eed15f9 (context), rsvz-withholding/p-cad576cd9653848a9dc1675c (cited), rsvz-withholding/p-58f81968a90bdee165ffc20f (context), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context), royal-decree-38-1967/p-c86bfa37bb258569bb146e84 (context), royal-decree-38-1967/p-c9843e905de211d1e55aaaf6 (cited), royal-decree-38-1967/p-6f73017ee65383cf65a7c6d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea","kind":"financial","title":"Administrative fine for a principal or contractor that fails to transfer the RSVZ withholding: the withholding amount, capped at indexed EUR 2,232.14","actor":{"text":"A principal or contractor that has not made the transfer required by article 15/1, paragraph 6, where the infringement is established by a competent RSVZ official; the competent social insurance fund is the one the principal or contractor is (or was last) affiliated to when the decision is served.","evidenceIds":["e1","e5"]},"action":{"text":"Incurs an administrative fine equal to the amount referred to in article 15/1, paragraph 6, per established infringement, capped at a base amount of EUR 2,232.14 that is indexed on 1 January each year (EUR 10,578.23 for 2026 according to RSVZ guidance).","evidenceIds":["e1","e7"]},"conditions":[{"text":"Where mitigating circumstances exist, the official may impose a fine below that amount but not below 40 percent of it.","evidenceIds":["e2"]}],"timing":[{"text":"Notice of the possible fine must be given at the latest within twelve months after the infringement is established.","evidenceIds":["e4"]},{"text":"On repetition within the year following notification of the fine decision, a fine of double the paragraph 6 amount may be imposed.","evidenceIds":["e3"]}],"quantities":[{"text":"Cap: base amount EUR 2,232.14, linked to the index in article 14, paragraph 1, adjusted on 1 January each year. For 2026 the article 14, paragraph 1 fraction is 676.50/142.75, which gives EUR 10,578.23, the cap stated by RSVZ guidance (INSTRUCTION, not law).","evidenceIds":["e1","e6","e7"]},{"text":"Mitigated minimum 40 percent; repetition double the paragraph 6 amount.","evidenceIds":["e2","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Competence: the social insurance fund to which the principal or contractor is affiliated when the decision is served, or was last affiliated, is competent (e5). Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17ter (passages p-1021c54531de4522bf34e157, p-18a048a20d4381df95883dd1, p-c86bfa37bb258569bb146e84) requires notice of the possible fine within twelve months after the infringement is established for §§ 1ter, 1quater and 1quinquies, a defence within thirty days, a reasoned decision by registered letter, collection by the social insurance funds (for § 1quinquies the fund of the principal or contractor at notification or last affiliation), and treats the fines as social contributions for collection; the Programme Act of 30 May 2026 art. 143 (programme-act-2026 p-68630e150f3dac5bd771768c) adds notice to the jointly liable person where no address is known. Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17bis, § 1quinquies (passage p-480d18105e50960318975559) sets the fine for not transferring the withholding at the amount referred to in art. 15/1, § 6 (15% of the amount owed, excluding VAT) per infringement, capped at EUR 2,232.14 linked to the art. 14, § 1 index; § 2 (p-072f5b1e24ca60449d04edec) allows a reduction to 40% for mitigating circumstances; § 2/1 (p-2f2ee966dc507a7bc4fe10a6) allows double the § 6 amount on repetition within a year. RSVZ guidance (rsvz-withholding p-cad576cd9653848a9dc1675c) states a cap of EUR 10,578.23 for 2026; 10,578.23/2,232.14 is about 4.739, the same ratio as the 2026 threshold to EUR 558.55, consistent with indexation of the statutory base amount. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line). Current force not certified.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-7c1d5dff22339172a4742dfb) gives the fine as 15% of the invoice amount, capped at EUR 10,578.23 for 2026, doubled without cap on repeated non-compliance, and a red status for a principal in the construction or cleaning sector that leaves the fine unpaid. The cap matches the RSVZ guidance and the index computation; the doubling matches royal-decree-38-1967 art. 17bis, § 2/1 (p-2f2ee966dc507a7bc4fe10a6: double the art. 15/1, § 6 amount on repetition within a year, no cap stated).","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-b8c2a48ad25602f8c4d9af8a) gives the fine as 15% of the invoice amount (with a cap), doubled without cap on repeated non-compliance, and warns that a principal in construction or cleaning that leaves the fine unpaid can itself show red. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d18d3bac23a17600b926177c, p-30d77c2f99fc61e4d60d94c2) cites INASTI for 15% of the total invoice amount capped at EUR 10,578.23 for 2026, indexed each year; it says the base (excluding or including VAT) must be checked against the consolidated art. 15/1, that the preliminary draft before the General Management Committee (opinion 2023/17) set the fine equal to the amount that should have been withheld, and that an unpaid fine is itself a counted social debt. The archived art. 17bis, § 1quinquies (royal-decree-38-1967 p-480d18105e50960318975559) answers OECCBB's open point: the fine is the art. 15/1, § 6 amount (15% excluding VAT) per infringement, capped at indexed EUR 2,232.14, and § 2/1 (p-2f2ee966dc507a7bc4fe10a6) doubles it on repetition within a year. Neither guidance source mentions joint liability of the principal, which supports the law text against DLPA's statement.","Cross-check 2026-12-08: chamber-dossier-56k1378-programme-act-2026 (Chamber procedure page, not law; p-906b1be9578167fef9fab092) records the bill as DOC 56K1378/001, filed 23 February 2026, adopted by the Chamber on 28 May 2026, the Act dated 30 May 2026 and published in the Belgian Official Gazette of 1 June 2026 (no. 119). The dossier page lists documents and dates only; it does not show the content or numbering of the articles as enacted.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c): RSZ confirms that the RSVZ fine for not withholding 'kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht', i.e. the fine counts as a social debt of the payer itself. For the self-employed part the notice names only this fine; it describes the equal surcharge and the joint liability under the RSZ regime. It gives no amount or cap.","Cross-check 2026-12-10 (Council of State advice 74.803, not law; council-of-state-advice-74803-programme-act-2023 passages p-086577b3c47f9ec9b3087019, p-6e5d74321a09477b0ccc47c0): the preliminary draft set the fine at the amount to be withheld 'waarbij niet in een maximumgrens voor het boetebedrag wordt voorzien'; the Council found the delegate's justification unconvincing and said that, if the fine stays linked to the withholding, 'zal in elk geval een maximumplafond moeten worden bepaald'. The enacted art. 17bis, § 1quinquies caps the fine at EUR 2,232.14, indexed (programme-act-2023-12-22 passage p-094699b71f8780533071e873). The cap is consistent with that remark, but no saved text states that it was added because of it; the advice adds no rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-094699b71f8780533071e873","quote":"\" § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast.\";"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-094699b71f8780533071e873","quote":"\"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in § 1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.\";"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-094699b71f8780533071e873","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.\"."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-c4ef53d2a8c759701a341dd7","quote":"\"De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren uiterlijk binnen een termijn van twaalf maanden na:\n- de effectieve aansluiting bij een sociale verzekeringsfonds voor zelfstandigen in de gevallen bedoeld in artikel 17bis, § 1, 1° ;\n- de kennisname van het feit door het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, voor wat betreft de gevallen bedoeld in artikel 17bis, § 1, 2° en 3° en § 1bis;\n- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of 1quinquies.\";"},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-c4ef53d2a8c759701a341dd7","quote":"In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt, of het laatst aangesloten was, bevoegd.\"."},{"id":"e6","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e7","sourceId":"rsvz-withholding","passageId":"p-cad576cd9653848a9dc1675c","quote":"met een plafond van 10.578,23 euro voor 2026 (jaarlijks te indexeren)."},{"id":"e8","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-c9843e905de211d1e55aaaf6","quote":"(5)<W 2023-12-22/06, art. 67, 098; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e8","e6","e9","e10","e11"],"note":"Start of the latest amount stated here: the indexed cap of EUR 10,578.23, which is for 2026 (index fraction in the royal decree of 25 November 2025). The fine itself is older: arts. 66 and 67 of the Programme Act of 22 December 2023 apply from 1 July 2024 (art. 77, latest date; Justel). RSVZ guidance (not law) says that the withholding is applied from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed cap of EUR 10,578.23 holds for 2026 only: a new amount applies from 1 January 2027."},"verifiedOn":"2026-12-24"}}
```

## lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5

- inputSha256: `af888138dd54cc168d83cfd615f337c3682bc09bf1b2187a37254973c411a1fe`
- dependencyDigests: `{"lk-32d255b2-eb78-4493-9f1a-b141ecd3166d": "c289d7730a39b9f582e498888d2e9de9265c00992ebeeba6977f425e7bc52dd9"}`
- passages: programme-act-1989-12-22/p-8fc8e1160c2896f9b32e7a4c (context), programme-act-1989-12-22/p-a2214e8810700ba60336c21a (cited), programme-act-1989-12-22/p-bcc93b11c789c17dbe682c18 (cited), programme-act-1989-12-22/p-9c57d7855b9ae9b715355012 (cited), programme-act-1989-12-22/p-d576464589b61d45ed81a5d9 (context), work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (context), fod-waso-part-time-variable-schedules/p-52ecca9e0677d6d371398d39 (context), fod-waso-part-time-variable-schedules/p-cd21a5fa7a2ac37c79e743db (cited), fod-waso-part-time-variable-schedules/p-4eda2cb0cd6dd4f0cd67202f (cited), fod-waso-part-time-variable-schedules/p-249f56800f0881ee0e68d495 (context), fod-waso-part-time-fixed-schedules/p-0ba637a7074793a6abef6637 (context), fod-waso-part-time-fixed-schedules/p-aefbbaaee2308de6d372b663 (cited), fod-waso-part-time-fixed-schedules/p-fa85b80f07ad349419c4bc99 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (cited), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (cited), programme-act-2022-12-26/p-6c7148898fa1096b613572df (context), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context), temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (cited), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (context), temporary-work-act-1987/p-8f81190847ad6cfd750ffd4d (context), temporary-work-act-1987/p-598b965f8dfca25343727884 (cited), temporary-work-act-1987/p-85756fcbde62f72ba8d52384 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5","kind":"obligation","title":"Employers (and, for part-time agency workers during the placement, the user company) must publish part-time work schedules: keep a copy or extract of the part-time contract where the work rules can be consulted, and give variable-schedule workers a written, dated notice at least seven working days in advance, kept there and for one year (Programme Act of 22 December 1989, arts. 157 to 159; Work Rules Act, art. 6; Act of 24 July 1987, art. 19); only the keeping duties, not the notice, lapse where the maintenance/cleaning presence registration system of art. 24 of the Programme Act of 26 December 2022 stores the data in the RSZ database","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-1989-12-22","passageId":"p-a2214e8810700ba60336c21a","quote":"of een uittreksel van die arbeidsovereenkomst met de werkroosters en met de identiteit van de deeltijdse werknemer waarop deze van toepassing zijn, alsmede zijn handtekening en die van de werkgever, moet worden bewaard"},{"id":"e2","sourceId":"programme-act-1989-12-22","passageId":"p-a2214e8810700ba60336c21a","quote":"Het eerste lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24"},{"id":"e3","sourceId":"programme-act-1989-12-22","passageId":"p-a2214e8810700ba60336c21a","quote":"bij controle onverwijld in elektronische vorm aan de sociale inspecteurs kan worden voorgelegd"},{"id":"e4","sourceId":"programme-act-1989-12-22","passageId":"p-a2214e8810700ba60336c21a","quote":"(2)<W 2022-12-26/01, art. 43, 031; Inwerkingtreding : 01-01-2024>"},{"id":"e5","sourceId":"programme-act-1989-12-22","passageId":"p-a2214e8810700ba60336c21a","quote":"moet worden bewaard [1 , hetzij in papieren vorm, hetzij in elektronische vorm,]1 op de plaats waar het arbeidsreglement kan geraadpleegd worden"},{"id":"e6","sourceId":"programme-act-1989-12-22","passageId":"p-bcc93b11c789c17dbe682c18","quote":"Wanneer de arbeidsregeling van de deeltijdse werknemer georganiseerd is volgens een cyclus die over meer dan een week is gespreid, moet op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint."},{"id":"e7","sourceId":"programme-act-1989-12-22","passageId":"p-bcc93b11c789c17dbe682c18","quote":"Bij ontstentenis ervan moet de werkgever de bij artikel 159 geregelde verplichtingen naleven."},{"id":"e8","sourceId":"programme-act-1989-12-22","passageId":"p-9c57d7855b9ae9b715355012","quote":"worden de werknemers vooraf in kennis gesteld van hun werkroosters middels een schriftelijk en door de werkgever, zijn lasthebbers of aangestelden gedateerd bericht dat de individuele werkroosters bepaalt, op de wijze en binnen de termijn bepaald bij het arbeidsreglement, zoals opgelegd bij artikel 6"},{"id":"e9","sourceId":"programme-act-1989-12-22","passageId":"p-9c57d7855b9ae9b715355012","quote":"Dit bericht moet ten minste zeven werkdagen vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de werknemer."},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers"},{"id":"e11","sourceId":"programme-act-1989-12-22","passageId":"p-9c57d7855b9ae9b715355012","quote":"De termijn van zeven werkdagen kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan drie werkdagen."},{"id":"e12","sourceId":"programme-act-1989-12-22","passageId":"p-9c57d7855b9ae9b715355012","quote":"Van zodra en zolang het werkrooster van kracht is, moet dit bericht met de individuele werkroosters of een afschrift ervan zich, hetzij in papieren vorm, hetzij in elektronische vorm, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voornoemde wet van 8 april 1965."},{"id":"e13","sourceId":"programme-act-1989-12-22","passageId":"p-9c57d7855b9ae9b715355012","quote":"Het moet gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop het werkrooster ophoudt van kracht te zijn."},{"id":"e14","sourceId":"programme-act-1989-12-22","passageId":"p-9c57d7855b9ae9b715355012","quote":"Het derde lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24"},{"id":"e15","sourceId":"programme-act-1989-12-22","passageId":"p-9c57d7855b9ae9b715355012","quote":"op voorwaarde dat de gegevens bedoeld in het tweede lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid"},{"id":"e16","sourceId":"programme-act-1989-12-22","passageId":"p-9c57d7855b9ae9b715355012","quote":"(3)<W 2022-12-26/01, art. 44, 031; Inwerkingtreding : 01-01-2024>"},{"id":"e17","sourceId":"fod-waso-part-time-variable-schedules","passageId":"p-cd21a5fa7a2ac37c79e743db","quote":"het moet om een schriftelijk en gedateerd bericht gaan dat voor iedere werknemer afzonderlijk het werkrooster bepaalt;"},{"id":"e18","sourceId":"fod-waso-part-time-variable-schedules","passageId":"p-cd21a5fa7a2ac37c79e743db","quote":"en dit minstens zeven werkdagen vooraf (behoudens wanneer deze termijn gewijzigd is via algemeen verbindend verklaarde collectieve arbeidsovereenkomst die een minimumtermijn van 3 werkdagen naleeft)."},{"id":"e19","sourceId":"fod-waso-part-time-variable-schedules","passageId":"p-4eda2cb0cd6dd4f0cd67202f","quote":"Nadien moet het gedurende een jaar worden bewaard."},{"id":"e20","sourceId":"fod-waso-part-time-fixed-schedules","passageId":"p-aefbbaaee2308de6d372b663","quote":"moet een kopie van zijn deeltijdse arbeidsovereenkomst of een uittreksel ervan met de werkroosters, zijn identiteit, zijn handtekening en die van de werkgever worden bewaard op de plaats waar het arbeidsreglement kan worden geraadpleegd. Dit afschrift of uittreksel kan zowel op papier, als elektronisch worden bewaard."},{"id":"e21","sourceId":"fod-waso-part-time-fixed-schedules","passageId":"p-aefbbaaee2308de6d372b663","quote":"Zo niet, dient de werkgever de verplichtingen inzake de bekendmaking van de variabele werkroosters na te leven."},{"id":"e22","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e23","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten"},{"id":"e24","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht."},{"id":"e25","sourceId":"programme-act-2022-12-26","passageId":"p-a6b08808d447b97ba370501e","quote":"Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd"},{"id":"e26","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk."},{"id":"e27","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"de bepalingen inzake het toezicht op de prestaties van de deeltijdse werknemers zoals bepaald in de artikelen 157 tot 169 van de programmawet van 22 december 1989"},{"id":"e28","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"bepalen welke de verplichtingen van genoemde wetgevingen zijn die respectievelijk op de gebruiker en op het uitzendbureau rusten"},{"id":"e29","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"(1)<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>"},{"id":"e30","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"De verplichtingen bedoeld bij artikel 19, eerste en tweede lid, zijn eveneens van toepassing in geval van de terbeschikkingstelling van een werknemer ten behoeve van een gebruiker."},{"id":"e31","sourceId":"programme-act-1989-12-22","passageId":"p-9c57d7855b9ae9b715355012","quote":"Het aldus door de werkgever ter kennis gebrachte werkrooster moet zich situeren binnen het door de werkgever voorafgaandelijk meegedeelde dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld en de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld."}],"actor":{"text":"Employers of part-time workers; for temporary agency workers (and workers made available under art. 32 of the Act of 24 July 1987), the user is responsible for applying arts. 157 to 169 of the Programme Act during the placement (art. 19, second paragraph, of that Act).","evidenceIds":["e1","e8","e26","e27","e30"]},"action":{"text":"Publish the part-time work schedules of arts. 157 to 159: keep a copy of the written part-time contract, or an extract with the schedules, the worker's identity and the signatures of worker and employer, on paper or electronically, where the work rules can be consulted (art. 157, first paragraph); and, for variable schedules, inform the workers in advance by a written notice dated by the employer (or agent or appointee) setting the individual schedules (art. 159). FOD WASO guidance (INSTRUCTION, not law) restates these duties.","evidenceIds":["e1","e5","e8","e20","e17"]},"conditions":[{"text":"Art. 158: where the part-time arrangement follows a cycle spread over more than one week, it must be possible to tell at any moment when the cycle starts; failing that, the employer must meet the variable-schedule duties of art. 159. FOD WASO guidance restates this.","evidenceIds":["e6","e7","e21"]},{"text":"Art. 159, first paragraph: for variable schedules within the meaning of art. 11bis, third paragraph, of the Act of 3 July 1978, the notice is given in the manner and term set by the work rules as required by art. 6, § 1, 1°, third paragraph, of the Work Rules Act of 8 April 1965, which requires the work rules to state a notice of at least seven working days. Art. 159, second paragraph, states the same seven-working-day term directly for workers outside the Work Rules Act.","evidenceIds":["e8","e10","e9"]},{"text":"Art. 159, second paragraph, last sentence (inserted by the Act of 7 October 2022, in force 10 November 2022): for a worker outside the Work Rules Act, the notified schedule must lie within the daily time window and the days of the week that the employer previously communicated as those in which work can be scheduled. For workers under the Work Rules Act the notice follows the manner and term set in the work rules (art. 6, § 1, 1°, third paragraph); what the work rules must state about that frame is not recorded here.","evidenceIds":["e31"]},{"text":"Art. 159, third paragraph: from the moment and for as long as the schedule applies, the notice with the individual schedules, or a copy, is kept on paper or electronically where the work rules can be consulted.","evidenceIds":["e12"]},{"text":"Art. 19, second paragraph, of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (inserted by the Act of 9 July 2012, in force 5 August 2012) counts the provisions on monitoring the performance of part-time workers in arts. 157 to 169 of the Programme Act of 22 December 1989 as provisions applying at the place of work; under its first paragraph, while a temporary agency worker works at the user, the user is responsible for applying them. Art. 32, § 4, of that Act applies the same to a worker made available to a user under art. 32. So for part-time agency workers (or workers made available) placed with a construction company, that company as user is responsible for these duties during the placement, although the agency remains the employer. Under art. 19, third paragraph, 2°, the King may set which obligations rest on the user and which on the agency; no such royal decree is archived, so any allocation is unknown.","evidenceIds":["e26","e27","e28","e29","e30"]}],"exceptions":[{"text":"Art. 157, second paragraph (inserted by the Programme Act of 26 December 2022, art. 43, in force 1 January 2024): the duty to keep the contract copy or extract where the work rules can be consulted does not apply when the company uses a presence registration system under art. 24, § 1, first paragraph, of the Programme Act of 26 December 2022, the data are stored in the RSZ database and the copy or extract can be shown electronically to the social inspectors without delay at an inspection. The art. 24, § 1, first paragraph, system is the electronic presence registration of Title 4, Chapter 1 of the Programme Act of 26 December 2022, which applies only to employers, contractors and subcontractors carrying out maintenance and/or cleaning activities (art. 22, 2°: activities within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that are also work on immovable property and subject to the art. 30bis, § 7, declaration of the Act of 27 June 1969, whatever the joint committee) and to the workplaces where those activities are carried out (art. 23); art. 24, § 1, requires the presence and rest breaks of each natural person at such a workplace to be registered (see lk-32d255b2-eb78-4493-9f1a-b141ecd3166d). Construction-site attendance registration (Checkinatwork) under other provisions is not shown to be such a system. The FOD WASO pages state the duty without this exception.","evidenceIds":["e2","e3","e4","e20","e22","e23","e24","e25"]},{"text":"Art. 159, fourth paragraph (inserted by the Programme Act of 26 December 2022, art. 44, in force 1 January 2024): the third paragraph (keeping the notice where the work rules can be consulted and for one year after it stops applying) does not apply when the company uses a presence registration system under art. 24, § 1, first paragraph, of the Programme Act of 26 December 2022 and the data of the second paragraph are stored in the RSZ database. It is the same maintenance/cleaning registration system as in the previous exception (arts. 22 to 24 of that Act). The written, dated advance notice of art. 159, first and second paragraphs, and art. 6 of the Work Rules Act still applies.","evidenceIds":["e14","e15","e16","e22","e23","e24","e25"]}],"timing":[{"text":"Variable schedules: the notice reaches the worker at least seven working days in advance in a reliable, suitable and accessible way; a collective agreement made generally binding by royal decree may change the term but not below three working days (art. 6, § 1, 1°, Work Rules Act; art. 159, second paragraph). FOD WASO guidance (INSTRUCTION) restates it.","evidenceIds":["e10","e9","e11","e18"]},{"text":"Variable-schedule notices are kept for one year from the day the schedule stops applying (art. 159, third paragraph); FOD WASO guidance (INSTRUCTION) says the same.","evidenceIds":["e13","e19"]}],"limitations":["Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Archived Justel consolidation of the Programme Act of 22 December 1989 (programme-act-1989-12-22, Justel numac 1989021231, recorded as updated to 30 December 2022; it shows amendments by the Programme Act of 26 December 2022 in force on 1 January 2024). The saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","The seven-working-day notice in art. 6, § 1, 1° of the Work Rules Act (work-rules-act-1965) is the minimum the work rules must state; art. 159 states the term directly only for workers outside the Work Rules Act; the guidance states it as one general rule. The result is the same.","Guidance only (FOD WASO, fod-waso-part-time-variable-schedules, INSTRUCTION, not law; evidence e41 of lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8): 'Ontbreekt het geschrift of voldoet het niet aan deze vereisten, dan zal de deeltijdse werknemer het uurrooster kunnen kiezen dat hem het meest gunstig is onder deze die in de onderneming worden toegepast.' This is a different consequence from the full-time presumption, said to rest on art. 11bis of the Employment Contracts Act, which is not cited here; it is not recorded as a rule.","The guidance does not mention the art. 157 and art. 159 exceptions for presence registration systems whose data sit in the RSZ database. Those exceptions concern only the maintenance/cleaning registration of art. 24 of the Programme Act of 26 December 2022; whether a company's Checkinatwork registrations qualify was not established, and they are not that system.","Relevant to Flie's schedules for part-time staff; not a basis for any automatic block.","LR5 improvement 2026-12-11: split from the compound record lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8, which two independent reviews found bundled the full-time presumption with separately amendable recording, substitute-system, publication and retention duties. This successor records the publication of part-time schedules (arts. 157 to 159 and the Work Rules Act notice term) with the 2024 presence-registration exceptions. Its legislative claims and quotations come from the original (evidence renumbered); guidance (FOD WASO, INSTRUCTION) and secondary material (Securex) set no obligation here and are cited only where they restate the law, otherwise kept as limitations; the original keeps all its evidence and history.","LR5 improvement 2026-12-12: after two full-context reviews, the title now limits the presence-registration exception to the keeping duties (art. 157, first paragraph; art. 159, third paragraph), not the advance notice, and both exceptions name the art. 24 system as the electronic presence registration for maintenance and/or cleaning activities (Programme Act of 26 December 2022, arts. 22 to 24, evidence e22 to e25); DEPENDS_ON the art. 24 registration record added.","LR5 improvement 2026-12-12: after a further full-context review, the actor and a new condition add that art. 19 of the Act of 24 July 1987 makes the user responsible, during an agency worker's placement, for arts. 157 to 169 of the Programme Act of 22 December 1989 (so for keeping the contract copy or extract and for the variable-schedule notice), and art. 32, § 4, does the same for workers made available (evidence e26 to e30); no royal decree allocating the duties between user and agency is archived. Whose work rules' place of consultation then applies (the user's or the agency's) is not stated in the texts read and is unknown. Also added the art. 159, second paragraph, requirement that the notified schedule lies within the previously communicated daily window and days (evidence e31)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c087439d-9bf1-4d4b-8691-f42f15b2cbe8","evidenceIds":["e1","e9"],"note":"Atomic successor: the art. 157 to 159 publication, notice-term and notice-retention duties, which the original recorded as conditions, exceptions and timing of the presumption."},{"type":"DEPENDS_ON","target":"lk-32d255b2-eb78-4493-9f1a-b141ecd3166d","evidenceIds":["e2","e14","e25"],"note":"Arts. 157, second paragraph, and 159, fourth paragraph, apply only to an undertaking using the presence registration system 'als bedoeld in artikel 24, § 1, eerste lid' of the Programme Act of 26 December 2022, the maintenance/cleaning registration recorded there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4","e16"],"note":"Programme Act of 22 December 1989: the present wording comes from the Programme Act of 26 December 2022 (arts. 43 and 44), in force 1 January 2024. The other parts, such as the seven working days in the Work Rules Act, are from November 2022 or earlier. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07

- inputSha256: `99ac2193feb66ec00faff2e27734f5b997f4a1d3ad9b138dfde37b011673a601`
- dependencyDigests: `{"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8": "5ec41511b04e02df6b996877a82c29e741d4bf4f3871506e58e0336638acb32e"}`
- passages: programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), social-criminal-law-amendment-act-2026-03-16/p-fe518561b9b366156288bdec (context), social-criminal-law-amendment-act-2026-03-16/p-635972b9950236b8a8a65ea2 (cited), social-criminal-law-amendment-act-2026-03-16/p-5e7e1850bf7d548cee05140b (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07","kind":"deadline","title":"Cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2°: workers must register start, end and breaks, and employers/contractors their arrival and departure, at the moment they occur","actor":{"text":"Each natural person under article 23, 1 (employees and assimilated persons) presenting at a cleaning/maintenance workplace; and, under the second paragraph (reworded in 2026), each natural person under article 23, 2 and 3 (employers, contractors, subcontractors) presenting there.","evidenceIds":["e1","e2"]},"action":{"text":"Article 23, 1 persons register the start and end of their activities and their rest breaks; article 23, 2 and 3 persons register their arrival at and departure from the workplace.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"At the moment activities begin and end (workers), or at the moment of arrival and departure (employers/contractors).","evidenceIds":["e1","e2"]},{"text":"The second paragraph was replaced (not inserted) by the Law of 16 March 2026, article 60, in force 11 April 2026 according to the archived annotation; its wording before that Act is not archived.","evidenceIds":["e3","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","The 2026 amendment annotation is from the archived consolidated text; the amending Act of 16 March 2026 is archived and was read (see the cross-check of 2026-12-09). No registration 'before' presence is required by this article; it requires registration at the moment of arrival/start.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) says that since 1 September 2024 the IN is registered when the person starts the work and the OUT at the end of the activity, and that rest breaks must also be registered, citing programme-act-2022-12-26 title 4, chapter 1 (passage p-bf2d5860fa9e4739d2bb0668). This matches the archived chapter and settles nothing beyond it. Current force not certified.","Cross-check 2026-12-09 (round L): the amending law named in the 2026 annotation is now archived. social-criminal-law-amendment-act-2026-03-16 (Act of 16 March 2026, Belgian Official Gazette of 1 April 2026, passage p-8e1f8f4f0c2455479839cf89) art. 60 (passage p-635972b9950236b8a8a65ea2) replaces art. 38, second paragraph, of the Programme Act of 26 December 2022 with the wording quoted in this proposition (registration of arrival and departure 'op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats'), and art. 36 (passage p-86b955e0403ba989e51f627b) aligns the level 1 offence of Social Penal Code art. 137/4. Art. 60 is not in the list of art. 64 (passage p-439bc5a4d1330db3b847801d) and the Act sets no date for it; the 11 April 2026 date is the Justel annotation only. Current force not certified.","The second paragraph of art. 38 existed before 2026: social-criminal-law-amendment-act-2026-03-16 art. 60 (passage p-635972b9950236b8a8a65ea2) reads 'Artikel 38, tweede lid, van de programmawet van 26 december 2022, wordt vervangen als volgt'. Art. 36 (passage p-86b955e0403ba989e51f627b) likewise replaces words already present in Social Penal Code art. 137/4, 2°, which the consolidated code annotates as inserted by the Programme Act of 26 December 2022, in force 1 January 2024 (social-penal-code-2010 passage p-4bf3b5a5ab08ff3195a6f141). The duty of employers, contractors and subcontractors to register arrival and departure therefore predates 2026; the Act of 16 March 2026 reworded it. The wording of art. 38, second paragraph, before that Act is not archived. Current force not certified.","Scope: the chapter applies only to cleaning and/or maintenance activities within the meaning of Programme Act art. 22, first paragraph, 2° (three cumulative elements, see the scope condition and lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); ordinary building maintenance outside that definition is not covered. Art. 23, 1° assimilates other persons to employees, so the workers' duty also reaches persons assimilated to them."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>"},{"id":"e4","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-635972b9950236b8a8a65ea2","quote":"Artikel 38, tweede lid, van de programmawet van 26 december 2022, wordt vervangen als volgt:"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"relationships":[{"type":"DEPENDS_ON","target":"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8","evidenceIds":["e1"],"note":"The duty applies only at workplaces and for persons within the scope of the chapter, recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-11","evidenceIds":["e3","e8"],"note":"Latest start among the parts: the second paragraph of art. 38 of the Programme Act of 26 December 2022 was replaced by art. 60 of the Act of 16 March 2026, in force on 11 April 2026. The definition of the activities stands in the version from 3 December 2023, and the duty of the workers in the first paragraph is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2023-12-22 p-23d186a4b7dc169a2794c7f9 (context by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-06568953-81fa-433e-a50f-d0e96f0af424)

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

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (cited by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-06568953-81fa-433e-a50f-d0e96f0af424, lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen, beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel te vatten.
```

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (cited by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-06568953-81fa-433e-a50f-d0e96f0af424, lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
§ 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt. De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan de in § 4 bedoelde verplichting, kan de opdrachtgever of aannemer aan de hand van de gegevens bedoeld in paragraaf 2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit artikel.
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen.
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-06568953-81fa-433e-a50f-d0e96f0af424, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-06568953-81fa-433e-a50f-d0e96f0af424, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-06568953-81fa-433e-a50f-d0e96f0af424, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-06568953-81fa-433e-a50f-d0e96f0af424, lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-06568953-81fa-433e-a50f-d0e96f0af424, lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-06568953-81fa-433e-a50f-d0e96f0af424, lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### programme-act-2022-12-26 p-6cbe57703291f541a5c8d656 (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 164. In de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers wordt hoofdstuk III, opgeheven bij de wet van 22 december 2003, hersteld als volgt:
"Hoofdstuk III. Verplichting tot financi�le bijdrage aan het "Terug Naar Werk-fonds" door de werkgever die zich beroept op medische overmacht om de arbeidsovereenkomst van een arbeidsongeschikte werknemer te be�indigen.
```

### programme-act-2022-12-26 p-cdfd0131c4ae392b9ffed651 (cited by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 10. � 1. De werkgever die zich beroept op overmacht, als bedoeld in artikel 34, � 1, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, om de arbeidsovereenkomst van een arbeidsongeschikte werknemer te be�indigen, dient uiterlijk binnen een termijn van vijftien kalenderdagen nadat de arbeidsovereenkomst werd be�indigd:
1� het Rijksinstituut voor ziekte- en invaliditeitsverzekering in kennis te stellen van de volgende gegevens:
a) de naam van de werkgever, het identificatienummer van de Kruispuntbank van ondernemingen, bedoeld in artikel III.17 van het Wetboek van economisch recht, het inschrijvingsnummer bij de Rijksdienst voor Sociale Zekerheid, bedoeld in artikel 33, � 1, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, het bankrekeningnummer en de contactgegevens van de werkgever;
b) de naam, de voornaam en het identificatienummer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, van de werknemer wiens arbeidsovereenkomst be�indigd werd;
2� een bijdrage van 1.800 euro te betalen aan het "Terug Naar Werk-fonds", bedoeld in artikel 110/2 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de wijze van kennisgeving en de wijze van betaling van de bijdrage door de werkgever, bedoeld in het vorige lid, evenals de nadere regels die hieraan verbonden zijn.
� 2. Het Rijksinstituut voor ziekte- en invaliditeitsverzekering is de verwerkingsverantwoordelijke van de persoonsgegevens in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens, en tot intrekking van Richtlijn 95/46/EG, bepaald in paragraaf 1, eerste lid, 1�.
De verwerking van deze gegevens heeft tot doel de betrokken werknemers wiens arbeidsovereenkomst werd be�indigd wegens overmacht om medische redenen toe te laten een beroep te doen op het "Terug Naar Werk-fonds" om gespecialiseerde dienstverlening op maat in te kopen met het oog op hun sociaalprofessionele re-integratie.
Het Rijksinstituut voor ziekte- en invaliditeitsverzekering kan deze gegevens meedelen aan de bevoegde inspectiediensten met het oog op de vaststelling, de vervolging en de bestraffing van de inbreuken op de bepalingen van paragraaf 1, en met het oog op de inning en invordering van de bedragen die tot hun respectieve bevoegdheden behoren.
Deze gegevens worden niet langer bewaard dan noodzakelijk voor de verwezenlijking van het doel van de verwerking ervan, met een maximale bewaartermijn van drie jaar te rekenen vanaf 1 januari van het jaar volgend op het jaar waarin de betaling, zoals bedoeld in paragraaf 1, eerste lid, 2�, is gebeurd.
```

### programme-act-2022-12-26 p-65323a31d93eeb632cc4aae4 (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 10/1. Onverminderd de bevoegdheden van de officieren van gerechtelijke politie, houden de door de Koning aangewezen ambtenaren toezicht op de naleving van dit hoofdstuk en de uitvoeringsbesluiten ervan.
Deze ambtenaren oefenen dit toezicht uit overeenkomstig de bepalingen van het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de bevoegdheden bedoeld in de artikelen 23 tot 39 van het Sociaal Strafwetboek wanneer zij, ambtshalve of op vraag, optreden in het kader van hun opdracht tot informatie en bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en de uitvoeringsbesluiten ervan.".
```

### programme-act-2022-12-26 p-80d6e3ecd930c43ba6de6095 (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 166. In boek 2, hoofdstuk 9, van het Sociaal Strafwetboek, wordt een afdeling 4/1 ingevoegd, luidende "Afdeling 4/1. Het "Terug Naar Werk-fonds"".
```

### programme-act-2022-12-26 p-34491f5cc9fd694edf89628d (cited by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 167. In afdeling 4/1, ingevoegd bij artikel 166, wordt een artikel 220/2 ingevoegd, luidende:
"Art. 220/2. Het "Terug-Naar-Werk-fonds"
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in overtreding met hoofdstuk 3 van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers en de uitvoeringsbesluiten ervan:
1� de in artikel 10, � 1, van voornoemde wet van 2001 bedoelde gegevens niet of niet binnen de bij de wet en de uitvoeringsbesluiten ervan bepaalde termijnen en nadere regels aan het Rijksinstituut voor ziekte- en invaliditeitsverzekering heeft meegedeeld;
2� het bedrag van 1.800 euro niet heeft betaald aan het "Terug Naar Werk-fonds" bedoeld in artikel 110/2 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994 of het bedrag niet heeft betaald volgens de nadere regels vastgesteld door de wet en de uitvoeringsbesluiten ervan.
Wat de in het eerste lid bedoelde inbreuken betreft, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.".
Afdeling 4. - Inwerkingtreding
```

### programme-act-2022-12-26 p-ecc20bf4eccfa5b004f86539 (cited by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 168.[1 Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum en uiterlijk op 1 april 2024.]1
----------
(1)<W 2023-10-16/03, art. 6, 006; Inwerkingtreding : 10-11-2023>
HOOFDSTUK 7. - Stelsel van werkloosheid met bedrijfstoeslag
```

### programme-act-2022-12-26 p-41485d1ea713521fb3fb521e (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 162. In titel IV van dezelfde wet, wordt een hoofdstuk V ingevoegd, luidende "Hoofdstuk V. Het "Terug Naar Werk-fonds"."
```

### programme-act-2022-12-26 p-0cf5d7630292047e0c476ded (cited by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 163. In hoofdstuk V, ingevoegd bij artikel 162, wordt een artikel 110/2 ingevoegd, luidende:
"Art. 110/2. � 1. In de schoot van de Dienst voor uitkeringen wordt een "Terug Naar Werk-fonds" opgericht dat door het Beheerscomit� bedoeld in artikel 79 wordt beheerd.
Dit fonds wordt gevormd door de bijdragen die de werkgevers naar aanleiding van de be�indiging van de arbeidsovereenkomst wegens overmacht, bedoeld in artikel 34, � 1, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten dienen te betalen overeenkomstig artikel 10, � 1, eerste lid, 2�, van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers.
� 2. Het "Terug Naar Werk-fonds", bedoeld in paragraaf 1, is bestemd voor de inkoop van gespecialiseerde dienstverlening op maat bij erkende dienstverleners met het oog op de sociaalprofessionele re-integratie van de gerechtigden die arbeidsongeschikt zijn erkend overeenkomstig artikel 100. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gespecialiseerde dienstverlening op maat, evenals de criteria waaraan deze erkende dienstverleners moeten voldoen.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de toekenningsvoorwaarden die de gerechtigden, bedoeld in het eerste lid, moeten vervullen om aanspraak te kunnen maken op een tussenkomst van het "Terug Naar Werk-fonds", evenals de door deze gerechtigden na te leven aanvraag- en betalingsvoorwaarden van deze tussenkomst die de leidend ambtenaar van de Dienst voor uitkeringen toekent binnen de perken van de financi�le middelen van dit fonds.
� 3. Gedurende het tijdvak waarin voor dezelfde gerechtigde al een tenlasteneming door de uitkeringsverzekering in het kader van een programma van beroepsherscholing, bedoeld in artikel 109bis is gebeurd, is geen tussenkomst van het "Terug Naar Werk-fonds" mogelijk.".
Afdeling 2. - Wijzigingen van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers
```

### employment-rate-outplacement-act-2001-09-05 p-931a72c33a4f22214776389d (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 9. De Koning bepaalt bij een besluit, vastgesteld na overleg in de Ministerraad :
1° ten voordele van welke jongeren, in welke gevallen, onder welke voorwaarden en volgens welke nadere regelen die bijdragen bedoeld in artikel 8, § 1, worden aangewend voor de begeleiding van jongeren op wie een inschakelingsparcours van toepassing is. Door de Koning kan worden voorzien in de toekenning van de voorschotten waarvan het bedrag door Hem wordt bepaald;
2° wat de begeleiding betreft van jongeren op wie een inschakelingsparcours van toepassing is, de nadere regelen voor de verdeling van de opbrengst van de bijdragen, bedoeld in artikel 8, § 1;
3° elke andere maatregel die nodig is om de uitvoering van deze maatregel te waarborgen.
HOOFDSTUK III. [1 - Verplichting tot financiële bijdrage aan het "Terug Naar Werk-fonds" door de werkgever die zich beroept op medische overmacht om de arbeidsovereenkomst van een arbeidsongeschikte werknemer te beëindigen]1
----------
(1)<W 2022-12-26/01, art. 164, 026; Inwerkingtreding : 01-04-2024>
```

### employment-rate-outplacement-act-2001-09-05 p-a3532b6ec0f3df77fdf1c391 (cited by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 10.[1 § 1. De werkgever die zich beroept op overmacht, als bedoeld in artikel 34, § 1, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, om de arbeidsovereenkomst van een arbeidsongeschikte werknemer te beëindigen, dient uiterlijk binnen een termijn van [2 45 dagen]2 nadat de arbeidsovereenkomst werd beëindigd:
1° het Rijksinstituut voor ziekte- en invaliditeitsverzekering in kennis te stellen van de volgende gegevens:
a) de naam van de werkgever, het identificatienummer van de Kruispuntbank van ondernemingen, bedoeld in artikel III.17 van het Wetboek van economisch recht, het inschrijvingsnummer bij de Rijksdienst voor Sociale Zekerheid, bedoeld in artikel 33, § 1, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, het bankrekeningnummer en de contactgegevens van de werkgever;
b) de naam, de voornaam en het identificatienummer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, van de werknemer wiens arbeidsovereenkomst beëindigd werd;
2° een bijdrage van 1.800 euro te betalen aan het "Terug Naar Werk-fonds", bedoeld in artikel 110/2 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de wijze van kennisgeving en de wijze van betaling van de bijdrage door de werkgever, bedoeld in het vorige lid, evenals de nadere regels die hieraan verbonden zijn.
§ 2. Het Rijksinstituut voor ziekte- en invaliditeitsverzekering is de verwerkingsverantwoordelijke van de persoonsgegevens in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens, en tot intrekking van Richtlijn 95/46/EG, bepaald in paragraaf 1, eerste lid, 1°.
De verwerking van deze gegevens heeft tot doel de betrokken werknemers wiens arbeidsovereenkomst werd beëindigd wegens overmacht om medische redenen toe te laten een beroep te doen op het "Terug Naar Werk-fonds" om gespecialiseerde dienstverlening op maat in te kopen met het oog op hun sociaalprofessionele re-integratie.
Het Rijksinstituut voor ziekte- en invaliditeitsverzekering kan deze gegevens meedelen aan de bevoegde inspectiediensten met het oog op de vaststelling, de vervolging en de bestraffing van de inbreuken op de bepalingen van paragraaf 1, en met het oog op de inning en invordering van de bedragen die tot hun respectieve bevoegdheden behoren.
Deze gegevens worden niet langer bewaard dan noodzakelijk voor de verwezenlijking van het doel van de verwerking ervan, met een maximale bewaartermijn van drie jaar te rekenen vanaf 1 januari van het jaar volgend op het jaar waarin de betaling, zoals bedoeld in paragraaf 1, eerste lid, 2°, is gebeurd.]1
----------
(1)<W 2022-12-26/01, art. 164, 026; Inwerkingtreding : 01-04-2024>
(2)<W 2023-10-16/03, art. 5, 025; Inwerkingtreding : 01-04-2024>
```

### employment-rate-outplacement-act-2001-09-05 p-c826e3a1f7771393c5d3c901 (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 10/1. [1 Onverminderd de bevoegdheden van de officieren van gerechtelijke politie, houden de door de Koning aangewezen ambtenaren toezicht op de naleving van dit hoofdstuk en de uitvoeringsbesluiten ervan.
Deze ambtenaren oefenen dit toezicht uit overeenkomstig de bepalingen van het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de bevoegdheden bedoeld in de artikelen 23 tot 39 van het Sociaal Strafwetboek wanneer zij, ambtshalve of op vraag, optreden in het kader van hun opdracht tot informatie en bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en de uitvoeringsbesluiten ervan.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 164, 026; Inwerkingtreding : 01-04-2024>
HOOFDSTUK IV. - Oudere werknemers.
```

### programme-act-2022-12-26 p-ee90f917fa377fa168653501 (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 169. In artikel 118 van de wet van 27 december 2006 houdende diverse bepalingen (I), laatstelijk gewijzigd bij de wet van 25 december 2016, wordt een paragraaf 2sexies ingevoegd, luidende:
" � 2sexies. De bijdragevoeten van de bijzondere werkgeversbijdragen, bedoeld in de �� 2, 2bis, 2quater en 2quinquies, worden vermenigvuldigd met co�ffici�nt 1,047 vanaf 1 januari 2023 tot 31 december 2023, en met co�ffici�nt 1,094 vanaf 1 januari 2024 tot 31 december 2024.".
HOOFDSTUK 8. - Bijzondere activeringsbijdrage
```

### social-penal-code-2010 p-09dab29d8ebfbbd93a7f81fb (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 220/1/1. [1 De inning van socialezekerheidsbijdragen
Met een sanctie van niveau 4 wordt bestraft eenieder die, al wie zonder erkend te zijn als sociaal secretariaat,
socialezekerheidsbijdragen int bij werkgevers.
Met een sanctie van niveau 4 wordt bestraft, het sociaal secretariaat, de aangestelde of de lasthebber ervan
dat werkgeversbijdragen anders dan in giraal geld int.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 121, 068; Inwerkingtreding : 01-07-2024>
Afdeling 4/1. [1 Het "Terug Naar Werk-fonds"]1
----------
(1)<W 2022-12-26/01, art. 166, 064; Inwerkingtreding : 01-04-2024>
```

### social-penal-code-2010 p-075cfbba322c9d3ced2f60ba (cited by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 220/2. [1 Het "Terug-Naar-Werk-fonds"
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in
overtreding met hoofdstuk 3 van de wet van 5 september 2001 tot de verbetering van de
werkgelegenheidsgraad van de werknemers en de uitvoeringsbesluiten ervan:
1° de in artikel 10, § 1, van voornoemde wet van 2001 bedoelde gegevens niet of niet binnen de bij de wet en
de uitvoeringsbesluiten ervan bepaalde termijnen en nadere regels aan het Rijksinstituut voor ziekte- en
invaliditeitsverzekering heeft meegedeeld;
2° het bedrag van 1.800 euro niet heeft betaald aan het "Terug Naar Werk-fonds" bedoeld in artikel 110/2 van
de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op
14 juli 1994 of het bedrag niet heeft betaald volgens de nadere regels vastgesteld door de wet en de
uitvoeringsbesluiten ervan.
Wat de in het eerste lid bedoelde inbreuken betreft, wordt de geldboete vermenigvuldigd met het aantal
betrokken werknemers.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 167, 064; Inwerkingtreding : 01-04-2024>
Afdeling 5. - Bedrieglijke onderwerping
```

### social-penal-code-2010 p-b0fd380ac1b7eaa67331477e (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 221. Bedrieglijke onderwerping
Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die :
1° een of meer personen bedrieglijk heeft onderworpen aan de toepassing van de wet van 27 juni 1969 tot
Pagina 123 van 130 Copyright Belgisch S taatsblad 10-09-2026
herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° een of meer personen bedrieglijk heeft onderworpen aan de toepassing van de besluitwet van 7 februari
1945 betreffende de maatschappelijke zekerheid van de zeelieden ter koopvaardij.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
Afdeling 6. - Betrekkingen tussen de verschillende instellingen voor sociale zekerheid
```

### health-insurance-royal-decree-1996-07-03 p-a427a1696dfdd300f9f143f9 (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 245quaterdecies TOEKOMSTIG RECHT.
[1 § 1. Om aanspraak te kunnen maken op de werkhervattingspremie, dient de werkgever na het verstrijken van de periode van drie maanden toegelaten arbeid bedoeld in artikel 245duodecies, eerste lid, 4°, via elektronische weg een ondertekende aanvraag in die wordt bezorgd aan de verzekeringsinstelling die bevoegd is voor haar betaling. [2 ...]2.
De aanvraag bedoeld in het eerste lid wordt, op straffe van verval, ingediend uiterlijk twee jaar na het verstrijken van de kalendermaand waarin de derde maand toegelaten arbeid bedoeld in artikel 245duodecies, eerste lid, 4° is verricht geweest.
§ 2. De verzekeringsinstelling waarbij de werknemer aangesloten of ingeschreven is op het einde van de periode van drie maanden van toegelaten arbeid bedoeld in artikel 245duodecies, eerste lid, 4°, onderzoekt de door de werkgever ingediende aanvraag en brengt hem zijn beslissing ter kennis. Deze verzekeringsinstelling gaat in dit opzicht na of de in dit hoofdstuk bepaalde voorwaarden zijn vervuld op basis van de informatie die de werkgever hem rechtstreeks of via de Kruispuntbank van de Sociale Zekerheid heeft verstrekt.
De verzekeringstelling bedoeld in het eerste lid betaalt de werkhervattingspremie aan de werkgever na te hebben vastgesteld dat de aanvraag van de werkgever volledig is en dat alle voorwaarden zijn vervuld om aanspraak te maken op deze werkhervattingspremie. Zij verricht deze betaling uiterlijk de laatste dag van de tweede kalendermaand volgend op de kalendermaand waarin het einde van de periode van drie maanden toegelaten arbeid bedoeld in artikel 245duodecies, eerste lid, 4° zich bevindt. Als de werkgever echter slechts een volledige aanvraag indient na de kalendermaand waarin het einde van de periode van drie maanden van toegelaten arbeid bedoeld in artikel 245duodecies, eerste lid, 4° zich bevindt, verricht de verzekeringsinstelling de betaling uiterlijk de laatste dag van de tweede kalendermaand die volgt op de kalendermaand waarin de werkgever de voormelde aanvraag heeft ingediend.]1
----------
(1)<Ingevoegd bij KB 2023-07-17/09, art. 1, 314; Inwerkingtreding : 01-04-2023>
(2)<KB 2025-09-28/05, art. 2, 336; Inwerkingtreding : 01-01-2026>
HOOFDSTUK VII. [1 Het "Terug Naar Werk-fonds"]1
----------
(1)<Ingevoegd bij KB 2024-03-28/03, art. 2, 322; Inwerkingtreding : 01-04-2024>
Afdeling I. [1 Kennisgeving en betaling van de bijdrage aan het "Terug Naar Werk-fonds" door de werkgever]1
----------
(1)<Ingevoegd bij KB 2024-03-28/03, art. 1, 322; Inwerkingtreding : 01-04-2024>
```

### health-insurance-royal-decree-1996-07-03 p-27bc4fdca90248f020d0177b (cited by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 245quinquiesdecies. [1 De kennisgeving door de werkgever van de gegevens bedoeld in artikel 10, § 1, eerste lid, 1°, van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers gebeurt via elektronische weg aan het Rijksinstituut voor ziekte- en invaliditeitsverzekering. Indien deze kennisgeving niet op elektronische wijze mogelijk is, gebruikt de werkgever een papieren formulier waarvan het model ter beschikking wordt gesteld door het voormelde Instituut.
Na de ontvangst van de kennisgeving bedoeld in het eerste lid door het Rijksinstituut voor ziekte- en invaliditeitsverzekering ontvangt de werkgever een uitnodiging om overeenkomstig artikel 10, § 1, eerste lid, 2°, van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers de bijdrage van 1.800 euro aan het "Terug Naar Werk-fonds" te betalen.]1
----------
(1)<Ingevoegd bij KB 2024-03-28/03, art. 2, 322; Inwerkingtreding : 01-04-2024>
Afdeling II. [1 Gespecialiseerde dienstverlening op maat en erkenning van de dienstverlener om de gespecialiseerde dienstverlening op maat te verstrekken ]1
----------
(1)<Ingevoegd bij KB 2024-03-28/03, art. 2, 322; Inwerkingtreding : 01-04-2024>
```

### health-insurance-royal-decree-1996-07-03 p-05041b719fde4539e0abed36 (context by lk-08bec99c-f91c-4f0d-8c1c-3bae8bc5648c)

```text
Art. 245sexiesdecies. [1 De gespecialiseerde dienstverlening op maat bedoeld in artikel 110/2, § 2, van de gecoördineerde wet en geleverd via een erkende dienstverlener beoogt de sociaalprofessionele re-integratie van de arbeidsongeschikt erkende gerechtigde die niet meer tewerkgesteld is of niet meer tewerkgesteld kan worden door zijn werkgever, door hem te begeleiden naar een functie bij een andere werkgever of in een andere bedrijfstak. Deze dienstverlening moet begeleidingssessies omvatten die fysiek of online kunnen worden gehouden en op een individuele wijze of in groep kunnen worden georganiseerd.]1
----------
(1)<Ingevoegd bij KB 2024-03-28/03, art. 2, 322; Inwerkingtreding : 01-04-2024>
```

### programme-act-1989-12-22 p-1386ec570b0bed86431693ee (cited by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Art. 163. Wat de werknemers betreft die noch in de lokalen van de onderneming noch op een vaste werf zijn tewerkgesteld, bepaalt de Koning, in afwijking op de artikelen 160 tot 162, de bijzondere controlemaatregelen.
```

### programme-act-1989-12-22 p-fb0d4c05eddcce966b496d2d (cited by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Art. 164.[1 Een systeem van tijdsopvolging kan het bij artikel 160 bedoelde document vervangen, op voorwaarde :
a) dat het systeem van tijdsopvolging voor elke betrokken werknemer de volgende gegevens bevat :
1° de identiteit van de werknemer;
2° per dag het begin en einde van zijn prestaties en zijn rustpauzes; deze gegevens moeten respectievelijk worden opgetekend op het ogenblik dat de prestaties beginnen, dat ze eindigen en bij het begin en einde van elke rustpauze;
3° de periode waarop de opgetekende gegevens betrekking hebben;
b) dat het systeem van tijdsopvolging de opgetekende gegevens bijhoudt gedurende de betrokken periode en kan worden geraadpleegd door de deeltijdse werknemer, alsook door de ambtenaren die met het toezicht op de uitvoering van deze afdeling belast zijn, onder de voorwaarden voorgeschreven bij artikel 166;
c) dat de opgetekende gegevens worden bewaard onder de voorwaarden voorgeschreven bij de artikelen 167 en 168;
d) dat de vakbondsafvaardiging in de mogelijkheid gesteld wordt om, conform de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen, haar bevoegdheden uit te oefenen met betrekking tot het systeem van tijdsopvolging en de opgetekende gegevens.]1
[2 Onder de hierboven bedoelde voorwaarden kan ook een aanwezigheidsregistratiesysteem in de zin van artikel 24, § 1, eerste lid, van de programmawet van 26 december 2022, het bij artikel 160 bedoelde document vervangen, indien de gegevens bedoeld in het eerste lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid bedoeld in artikel 24, § 2, van voormelde wet.]2
----------
(1)<W 2017-03-05/03, art. 62, 028; Inwerkingtreding : 01-10-2017>
(2)<W 2022-12-26/01, art. 45, 031; Inwerkingtreding : 01-01-2024>
```

### programme-act-1989-12-22 p-f16afc7718a07d68bc23f3b5 (cited by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Art. 165. In afwijking van artikel 160, moet de werkgever die deeltijdse werknemers tewerkstelt en die over een geschikt register beschikt waarin het juiste uur waarop de werknemer het werk aanvangt en eindigt, alsmede het begin en het einde van de rustpauzen zijn vermeld, het in artikel 160 bedoelde document niet bijhouden.
De in dit register ingeschreven gegevens moeten vermeld zijn op het tijdstip zelf van de aanvang en het einde van de arbeidsdag en van de rustpauzen.
```

### programme-act-1989-12-22 p-8c02768f2ab12827b89b4a7c (context by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Art. 166. De documenten moeten zich op een gemakkelijk toegankelijke plaats bevinden opdat de ambtenaren die met het toezicht op de uitvoering van deze afdeling zijn belast, er op ieder ogenblik kennis kunnen van nemen.
```

### programme-act-1989-12-22 p-2c7c33fffcafa04ef7ab1a00 (cited by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Art. 168. De werkgever bewaart de documenten :
1° hetzij op het adres waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
2° hetzij in zijn woonplaats of op de maatschappelijke zetel, indien deze in België gevestigd zijn; bij ontstentenis hiervan, in de in België gelegen woonplaats van een natuurlijke persoon die ze in zijn hoedanigheid van lasthebber of aangestelde van de werkgever bewaart.
```

### programme-act-1989-12-22 p-11de424793a96c35d55ab9a4 (cited by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Art. 169.§ 1. [2 De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, § 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.]2
§ 2. De Koning bepaalt de vorm van de documenten bedoeld bij de artikelen 160, 162 [1 ...]1 en 165, de vermeldingen die ze moeten bevatten en alle andere nadere regelen betreffende het bijhouden van de documenten en het functioneren van de apparaten.
----------
(1)<W 2017-03-05/03, art. 63, 028; Inwerkingtreding : 01-10-2017>
(2)<W 2022-12-26/01, art. 46, 031; Inwerkingtreding : 01-01-2024>
Afdeling 3. - Toezicht en strafbepalingen.
```

### programme-act-1989-12-22 p-1e0a5dd658c4e4aac7e97b76 (context by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 170. [1 De inbreuken op de bepalingen van dit hoofdstuk en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 74, 022; Inwerkingtreding : 01-07-2011>
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5, lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5, lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (cited by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5, lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (cited by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 24. � 1. Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:
1� door middel van een registratiesysteem; of
2� door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
� 2. Het registratiesysteem, bedoeld in � 1, eerste lid, 1�, omvat:
1� een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
Afdeling 4. - Registratiegegevens en verwerking ervan
Onderafdeling 1. - Registratiegegevens
```

### programme-act-2022-12-26 p-6c7148898fa1096b613572df (context by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 25. � 1. Het registratiesysteem bedoeld in artikel 24, � 1, eerste lid, 1�, en de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, geven de volgende gegevens weer:
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats;
3� de hoedanigheid waarin een natuurlijke persoon zich bevindt op de arbeidsplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;
6� het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats evenals rustpauzes.
� 2. De gegevens, bedoeld in � 1, zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
� 3. Na advies van de Gegevensbeschermingsautoriteit, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid:
1� de eigenschappen van het registratiesysteem;
2� de nadere regels betreffende het bijhouden van het registratiesysteem;
3� de inlichtingen die het registratiesysteem moet bevatten betreffende de op te nemen gegevens;
4� de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5� de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6� welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.
Onderafdeling 2. - Verwerkingsverantwoordelijke
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (context by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-361c2a69-2f26-43b9-a312-1ef2a1e6a107)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### programme-act-2006-12-27 p-fbb7a9dd7aab92f4d7790515 (context by lk-43d6e13a-6804-4c36-8dba-924f704aadf3)

```text
Art. 327. Deze titel treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL XIII. - Aard van de arbeidsrelaties.
HOOFDSTUK I. - Algemene bepalingen.
```

### programme-act-2006-12-27 p-efa88c85d531298a25132d7e (cited by lk-43d6e13a-6804-4c36-8dba-924f704aadf3)

```text
Art. 328. Voor de toepassing van deze titel dient te worden verstaan onder :
1� " wet van 27 juni 1969 " : wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2� " koninklijk besluit nr. 38 " : koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
3� " wet van 29 juni 1981 " : wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
4� " instellingen van sociale zekerheid " : instellingen die belast zijn met de toepassing van de wetgevingen inzake sociale zekerheid evenals alle diensten die belast zijn met de controle op deze toepassing;
5� " arbeidsrelatie " : professionele samenwerking betreffende het presteren van arbeid door een partij in de hoedanigheid van hetzij werknemer hetzij zelfstandige, waarbij moet worden verstaan :
a) onder " werknemer " : de persoon die er zich in een arbeidsovereenkomst toe verbindt, tegen betaling van een loon, onder het gezag van de andere partij, de werkgever, arbeid te verrichten;
b) onder " zelfstandige " : de natuurlijke persoon die, een beroepsactiviteit uitoefent buiten de onder a) bedoelde gezagsband en die niet verbonden is door een statuut.
HOOFDSTUK II. [1 - Administratieve commissie ter regeling van de arbeidsrelatie.]1
----------
(1)<W 2012-08-25/07, art. 2, 015; Inwerkingtreding : 21-09-2012>
```

### programme-act-2006-12-27 p-62ea9e1cfd2b743e1ff9543a (context by lk-43d6e13a-6804-4c36-8dba-924f704aadf3)

```text
Art. 329.[1 � 1. Er wordt een administratieve commissie ter regeling van de arbeidsrelatie ingesteld, met meerdere kamers.
� 2. De in de eerste paragraaf bedoelde kamers van de administratieve commissie zijn elk samengesteld uit een gelijk aantal leden aangewezen op voorstel van de Minister die [2 het sociaal statuut der zelfstandigen]2 onder zijn bevoegdheid heeft onder de personeelsleden van zijn administratie of van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen enerzijds, en van leden aangewezen op voorstel van de Ministers die Sociale Zaken en Werkgelegenheid onder hun bevoegdheid hebben onder de personeelsleden van hun administraties of van de Rijksdienst voor Sociale Zekerheid anderzijds.
Elke kamer wordt voorgezeten door een beroepsmagistraat [3 , benoemd bij een arbeidsgerecht bedoeld in het artikel 81 of 103 van het Gerechtelijk Wetboek. Een plaatsvervangende voorzitter, eveneens benoemd bij een arbeidsgerecht, heeft geen permanente opdrachten en wordt benoemd om de verhinderde voorzitters tijdelijk te vervangen]3.
� 3. Geen enkel lid van de kamers mag de functie uitoefenen van ambtenaar die onder het gezag valt van de Ministers die Sociale Zaken, [2 het sociaal statuut der zelfstandigen]2 en Werk in hun bevoegdheden hebben, en die ermee wordt belast de naleving van de toepassing van de wetgevingen inzake sociale zekerheid en arbeidsrecht te bewaken.
� 4. De leden van de kamers worden door de Koning benoemd.
� 5. De Koning bepaalt de samenstelling en de werking van de administratieve commissie.
� 6. De administratieve commissie kan beslissen om deskundigen van de betrokken sector of sectoren of van het betrokken beroep of beroepen te horen [3 alsmede experten van een andere betrokken overheidsinstelling]3.]1
----------
(1)<W 2012-08-25/07, art. 3, 015; Inwerkingtreding : 21-09-2012>
(2)<W 2019-05-07/07, art. 34, 036; Inwerkingtreding : 01-04-2019>
(3)<W 2022-10-03/06, art. 70, 044; Inwerkingtreding : 01-01-2023>
```

### programme-act-2006-12-27 p-b107e101ff5aad96986d1305 (context by lk-43d6e13a-6804-4c36-8dba-924f704aadf3)

```text
Art. 330.
<Opgeheven bij W 2012-08-25/07, art. 16, 015; Inwerkingtreding : 21-09-2012>
HOOFDSTUK III. - Principes.
```

### programme-act-2006-12-27 p-35080e5fd3af6b1dd9983fbb (cited by lk-43d6e13a-6804-4c36-8dba-924f704aadf3)

```text
Art. 331. Zonder de openbare orde, de goede zeden en de dwingende wetten te kunnen overtreden, kiezen de partijen vrij de aard van hun arbeidsrelatie waarbij de effectieve uitvoering van de overeenkomst moet overeenkomen met de aard van de arbeidsrelatie. Er moet voorrang worden gegeven aan de kwalificatie die uit de feitelijke uitoefening blijkt indien deze de door de partijen gekozen juridische kwalificatie uitsluit.
```

### programme-act-2006-12-27 p-2542891bfe8e68a5d419cf3b (cited by lk-43d6e13a-6804-4c36-8dba-924f704aadf3)

```text
Art. 332.[1 Hetzij wanneer de uitoefening van de arbeidsrelatie voldoende elementen naar voor brengt die, beoordeeld overeenkomstig de bepalingen van deze wet en haar uitvoeringsbesluiten, onverenigbaar zijn met de kwalificatie die door de partijen aan de arbeidsrelatie wordt gegeven, hetzij wanneer de kwalificatie die door de partijen aan de arbeidsrelatie wordt gegeven niet overeenstemt met de aard van de arbeidsrelatie zoals deze wordt vermoed overeenkomstig het bepaalde in hoofdstuk V/1 [2 of in hoofdstuk V/2]2 en dit vermoeden niet wordt weerlegd, gebeurt er een herkwalificatie van de arbeidsrelatie en wordt er een overeenstemmend stelsel van sociale zekerheid toegepast, zonder evenwel afbreuk te doen aan de volgende bepalingen :
1) artikel 2, � 1, 1� en 3�, van de wet van 27 juni 1969, artikel 2, � 1, 1� en 3�, van de wet van 29 juni 1981 en artikel 3, �� 1 en 2, van het koninklijk besluit nr. 38, alsook iedere bepaling die op basis van deze bepalingen genomen werd;
2) in algemene zin, elke wettelijke of reglementaire bepaling die de uitoefening van een beroep of een bepaalde activiteit in de hoedanigheid van zelfstandige of werknemer in de zin van deze wet oplegt of onweerlegbaar vermoedt.]1
De elementen die in het eerste lid worden bedoeld, worden beoordeeld op basis van de algemene criteria zoals gedefinieerd in artikel 333 en, desgevallend, van de specifieke criteria van juridische of socio-economische aard die overeenkomstig de adviesprocedure van hoofdstuk V worden vastgesteld.
----------
(1)<W 2012-08-25/07, art. 4, 015; Inwerkingtreding : 21-09-2012>
(2)<W 2022-10-03/06, art. 13, 044; Inwerkingtreding : 01-01-2023>
HOOFDSTUK IV. - De algemene criteria.
```

### programme-act-2006-12-27 p-736657f412beaebc455f0103 (cited by lk-43d6e13a-6804-4c36-8dba-924f704aadf3)

```text
Art. 333. � 1. De algemene criteria waarvan sprake in vorig artikel en die het mogelijk maken het bestaan of de afwezigheid van een gezagsband te beoordelen zijn :
- de wil der partijen zoals die in hun overeenkomst werd uitgedrukt, voor zover deze laatste overeenkomstig de bepalingen van artikel 331 wordt uitgevoerd;
- de vrijheid van organisatie van de werktijd;
- de vrijheid van organisatie van het werk;
- de mogelijkheid een hi�rarchische controle uit te oefenen.
� 2. Onverminderd de in artikel 332 beoogde bepalingen, kunnen de verplichtingen die inherent zijn aan de uitoefening van een beroep en die door of krachtens een wet zijn opgelegd niet in overweging genomen worden om de aard van een arbeidsrelatie te beoordelen.
� 3. De volgende elementen zijn, op zichzelf genomen, niet bij machte om de arbeidsrelatie adequaat te kwalificeren :
- de titel van de overeenkomst;
- de inschrijving bij een instelling van sociale zekerheid;
- de inschrijving bij de Kruispuntbank voor Ondernemingen;
- de inschrijving bij de administratie van de BTW;
- de wijze waarop de inkomsten bij de fiscale administratie worden aangegeven.
HOOFDSTUK V. - De specifieke criteria.
Afdeling 1.
<Opgeheven bij W 2012-08-25/07, art. 5, 015; Inwerkingtreding : 21-09-2012>
```

### programme-act-2006-12-27 p-1a9152357ed0b70cc4e34ec4 (context by lk-43d6e13a-6804-4c36-8dba-924f704aadf3)

```text
Art. 334.� 1. [1 � 1. De Koning kan een lijst opstellen met specifieke criteria die eigen zijn aan ��n of meerdere sectoren, ��n of meerdere beroepen, ��n of meerdere categorie�n van beroepen of ��n of meerdere beroepsactiviteiten die Hij bepaalt. Deze lijst vult de criteria aan die in artikel 333 worden beoogd.]1
� 2. Deze specifieke criteria kunnen enkel bestaan uit elementen die al dan niet op het bestaan van een gezag wijzen. Zij kunnen niet afwijken van de criteria bepaald in artikel 333 en moeten niet noodzakelijk bestaan uit een van de elementen van � 3.
� 3. Deze lijst met specifieke criteria kan onder meer volgende elementen van socio-economische en juridische aard bevatten :
- verantwoordelijkheid en beslissingsmacht over de financi�le middelen om de onderneming rendabel te houden;
- de vaste en/of gewaarborgde bezoldiging;
- persoonlijke en substanti�le investering in de onderneming met eigen middelen en persoonlijke en substanti�le deelname in de winsten en verliezen van de onderneming;
- de mogelijkheid personeel in dienst te nemen of zich te laten vervangen;
- zich manifesteren als onderneming ten overstaan van de medecontractant of van derden;
- in ruimtes en/of met materiaal werken die in eigen bezit zijn.
� 4. Ingeval van samenloop tussen criteria per sector, criteria per beroep, en/of criteria per beroepscategorie hebben de laatstgenoemde voorrang op de vorige.
----------
(1)<W 2012-08-25/07, art. 6, 015; Inwerkingtreding : 21-09-2012>
Afdeling 2.
<Opgeheven bij W 2012-08-25/07, art. 5, 015; Inwerkingtreding : 21-09-2012>
```

### programme-act-1989-12-22 p-d576464589b61d45ed81a5d9 (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 159/1. [1 De werknemer, die tewerkgesteld is op grond van een variabel uurrooster bedoeld in artikel 11bis, derde lid, van voornoemde wet van 3 juli 1978, kan zonder nadelige behandeling weigeren om een prestatie te verrichten wanneer:
- deze prestatie niet kadert binnen een werkrooster dat hem op tijd werd ter kennis gebracht en/of;
- deze prestatie niet kadert in het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld en de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 27, 030; Inwerkingtreding : 10-11-2022>
Onderafdeling 2. - Toezicht op de afwijkingen op het normale werkrooster van de deeltijdse werknemers.
```

### programme-act-1989-12-22 p-16343b7e6194e6c086e5e005 (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 160.[1 Behoudens wanneer een systeem van tijdsopvolging als bedoeld bij artikel 164 wordt gebruikt, moet de werkgever die deeltijdse werknemers tewerkstelt over een document beschikken waarin alle afwijkingen op de werkroosters bedoeld in de artikelen 157 tot 159 moeten worden opgetekend.]1
----------
(1)<W 2017-03-05/03, art. 61, 028; Inwerkingtreding : 01-10-2017>
```

### programme-act-1989-12-22 p-b56a7c869561d0b95a480134 (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 161. Telkens wordt afgeweken van de werkroosters bedoeld bij de artikelen 157 tot 159, moet in dit document, naast de naam van de werknemer en de datum, worden aangeduid :
a) het beginuur en het einduur van het werk, wanneer de prestaties beginnen na of eindigen vóór het uur voorzien in het werkrooster; deze vermeldingen moeten aangeduid worden in het eerste geval bij het begin van de prestaties en in het tweede geval bij het einde van de prestaties;
b) het begin van de prestaties, hun einde en de rustpauzes, in geval van prestaties uitgevoerd buiten de werkroosters bedoeld bij de artikelen 157 tot 159; deze vermeldingen moeten respectievelijk aangeduid worden op het ogenblik dat deze prestaties beginnen, op het ogenblik dat ze eindigen en bij het begin en het einde van elke rustpauze.
```

### fod-waso-part-time-extra-hours-premium p-64b9d6049c46ababd653dba1 (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Voorwaarden
De paritaire comités dienen bij collectieve arbeidsovereenkomst te bepalen onder welke voorwaarden en in welke mate bijkomende uren mogen worden verricht.
Wanneer dergelijke collectieve arbeidsovereenkomst ontbreekt op sectoraal niveau, is het presteren van bijkomende uren onderworpen aan volgende voorwaarden:
1. De bijkomende uren op vraag van de werkgever mogen enkel mits akkoord van de werknemer worden verricht
De bijkomende uren gepresteerd op vraag van de werkgever geven, wanneer het voorziene werkrooster gedurende een kwartaal ten minste één uur per week wordt overschreven, op verzoek van de werknemer aanleiding tot:
ofwel een aanpassing van de overeenkomst;
ofwel de toekenning van inhaalrust, op voorwaarde dat de duur van de tijdens het kwartaal gepresteerde bijkomende uren gemiddeld 20% van het overeengekomen werkrooster bereikt. Deze inhaalrust moet toegekend worden binnen de dertien weken volgend op het kwartaal.
2. de bijkomende uren gepresteerd op vraag van de werknemer geven aanleiding tot een aanpassing van de overeenkomst indien de werknemer hierom verzoekt en mits het voorziene uurrooster gedurende een kwartaal met ten minste één uur gemiddeld per week wordt overschreden.
```

### fod-waso-part-time-extra-hours-premium p-3ca67550e626910c94c4ec46 (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Optekening van de afwijkingen op het voorziene werkrooster
Teneinde het toezicht op de prestaties van de deeltijdse werknemers mogelijk te maken, moeten alle afwijkingen op het voorziene vast of variabel werkrooster, waaronder iedere prestatie van bijkomende uren, worden vastgesteld, hetzij via een betrouwbaar systeem van tijdopvolging, hetzij via de optekening in een document dat aan bepaalde voorwaarden voldoet.
```

### fod-waso-part-time-extra-hours-premium p-94dcb0b12bcec20116c7d896 (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Overloon
```

### programme-act-1989-12-22 p-8af3efbb7c1b9bc6d7779620 (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 162. Voor zover er een paritair orgaan is opgericht, kan de Koning, op voorstel van dit orgaan, toelaten dat het bij artikel 160 bedoelde document vervangen wordt door een ander document of een ander controlemiddel die dezelfde waarborgen bieden.
```

### part-time-deviation-control-royal-decree-1990-03-08 p-e77bfa70ebf74c7b94565aa7 (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Tekst
HOOFDSTUK I. - Bijhouden van het controledocument.
```

### part-time-deviation-control-royal-decree-1990-03-08 p-2f8add3f869fffaa15981b2b (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Artikel 1. Onverminderd de bepalingen van artikel 161 van de programmawet van 22 december 1989 moet het document bedoeld bij artikel 160 van dezelfde wet, volgens het model als bijlage bij dit besluit de volgende vermeldingen bevatten :- de toepassingsperiode van het document;- de dagtekening;- de naam en voornaam van de werknemer;- zijn inschrijvingsnummer in het personeelsregister;- de handtekening van de werknemer, gezet op hetzelfde ogenblik waarop elke vermelding bepaald bij artikel 161 genoteerd wordt;- de handtekening van de werkgever, zijn lasthebber of aangestelde, die ten minste één maal per week gezet wordt.
HOOFDSTUK II. - Toezicht op de bepalingen van Titel II, Hoofdstuk IV, Afdelingen 2 en 3 van de programmawet van 22 december 1989.
```

### part-time-deviation-control-royal-decree-1990-03-08 p-1146873f26f6b47ed1d35209 (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 2.Worden, onverminderd de plichten van de officieren van gerechtelijke politie, aangewezen als ambtenaren, belast met het toezicht op de uitvoering van Titel II, Hoofdstuk IV, Afdelingen 2 en 3 van de programmawet van 22 december 1989 en op de uitvoeringsbesluiten ervan binnen de grenzen die hun toegekend worden krachtens het koninklijk besluit van 23 december 1957 betreffende de verdeling van de bevoegdheden der ambtenaren en beambten van het Ministerie van Arbeid en Sociale Voorzorg en de Administratie der mijnen belast met de arbeidsinspectie, gewijzigd bij de koninklijke besluiten van 12 april 1965 en 9 maart 1976 :1° de ingenieurs van de Administratie van het Mijnwezen van het Ministerie van Economische Zaken;2° de inspecteurs en de adjunct-inspecteurs van de Administratie van de arbeidsbetrekkingen en -reglementering van het Ministerie van Tewerkstelling en Arbeid;3° [1 de sociale inspecteurs van de Rijksdienst voor Sociale Zekerheid]1;4° de sociaal-bemiddelaars die hun ambt uitoefenen bij het Ministerie van Tewerkstelling en Arbeid.
(5° de hoofdcontroleurs, de controleurs en de adjunct-controleurs van de Rijksdienst voor Arbeidsvoorziening alsmede de eerstaanwezend inspecteurs-hoofd van dienst, de eerstaanwezend inspecteurs, de inspecteurs, de eerstaanwezend adjunct-inspecteurs, de adjunct-inspecteurs 2e klasse en de adjunct-inspecteurs 1e klasse van de Algemene Inspectie van de Rijksdienst voor Arbeidsvoorziening.) <KB 1992-01-16/32, art. 5, 002; Inwerkingtreding : 28-01-1992>
----------
(1)<KB 2017-06-22/02, art. 11, 003; Inwerkingtreding : 01-07-2017>
HOOFDSTUK III. - Slotbepalingen.
```

### part-time-deviation-control-royal-decree-1990-03-08 p-107d533577602a7ecfda704c (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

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
Dossiernummer : 1990030830
Naar boven
Naar boven
```

### part-time-deviation-control-royal-decree-1990-03-08 p-98c8a2964647bc2ede0fc26c (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Titel
1990012105
8 MAART 1990. - Koninklijk besluit tot uitvoering van de bepalingen van de programmawet van 22 december 1989 die betrekking hebben op het toezicht op de afwijkingen van het normale werkrooster van de deeltijdse werknemers(NOTA : Raadpleging van vroegere versies vanaf 28-01-1992 en tekstbijwerking tot 30-06-2017)
Bron: Tewerkstelling en Arbeid
Publicatie: 16 maart 1990
Nummer: 1990012105
bladzijde: 4842
Dossiernummer: 1990-03-08/30
Inwerkingtreding : 1 mei 1990
2 gearchiveerde versies
```

### part-time-deviation-control-royal-decree-1990-03-08 p-ed37cc2cfc2edc2f7ea55857 (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Inhoudstafel
HOOFDSTUK I. - Bijhouden van het controledocument.
```

### part-time-deviation-control-royal-decree-1990-03-08 p-a6ff9e61e705c876178de8ba (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 3. Dit besluit treedt in werking de eerste dag van de tweede maand volgend op die gedurende welke het in het Belgisch Staatsblad is bekendgemaakt.
```

### part-time-deviation-control-royal-decree-1990-03-08 p-0c087fb2bcbde7a45a78364f (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 4. Onze Minister van Economische Zaken en van het Plan, Onze Minister van Sociale Zaken en Onze Minister van Tewerkstelling en Arbeid zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Bijlage.
Art. N. Toepassingsperiode.
(Beeld niet opgenomen om technische redenen, zie B.St. van 16-03-90, p. 4843>
```

### part-time-deviation-control-royal-decree-1990-03-08 p-cb28b60893a801687a8ef018 (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Aanhef
Gelet op de programmawet van 22 december 1989, inzonderheid op artikel 169, § 2;
.....
Gelet op de dringende noodzakelijkheid;
Overwegende dat de werkgevers die deeltijdse werknemers tewerkstellen, zonder verwijl op de hoogte moeten gesteld worden van de toepassingsmodaliteiten van de maatregelen van toezicht op de afwijkingen van het normaal werkrooster zodat zij de nodige schikkingen kunnen treffen om de toepassing van de wet te verzekeren en dat het eveneens van belang is de ambtenaren aan te wijzen die belast zijn met het toezicht op deze nieuwe bepalingen;
Op de voordracht van Onze Minister van Economische Zaken en het Plan, Onze Minister van Sociale Zaken en Onze Minister van Tewerkstelling en Arbeid,
.....
```

### fod-waso-part-time-monitoring p-5ceb4151b5ad0114c7cb511b (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Systeem van tijdsopvolging
Het toezicht op de afwijkingen van het normale werkrooster gebeurt via een systeem van tijdsopvolging, op voorwaarde dat:
het voor elke betrokken werknemer enerzijds melding maakt van zijn identiteit en de periode waarop de opgetekende gegevens betrekking hebben en anderzijds per dag het begin en einde van zijn prestaties en van zijn rustpauzes registreert op het moment dat ze beginnen of eindigen;
het de opgetekende gegevens bijhoudt gedurende deze periode en door de betrokken werknemers en de sociale inspectie kan worden geraadpleegd;
de opgetekende gegevens gedurende vijf jaar worden bewaard (op papier of elektronisch);
de vakbondsafvaardiging in de mogelijkheid wordt gesteld om, conform de cao nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardiging van het personeel der ondernemingen, haar bevoegdheden uit te oefenen met betrekking tot het systeem van tijdsopvolging en de opgetekende gegevens.
Het hoeft niet noodzakelijk om een elektronisch tijdsregistratiesysteem te gaan (het gebruik van een klassieke, mechanische prikklok is bv. niet uitgesloten), niettemin zal het gebruikte systeem moeten beantwoorden aan alle voorwaarden.
```

### fod-waso-part-time-monitoring p-112feb6ac0e21ce7c5382e95 (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Papieren document
Slechts bij afwezigheid van een dergelijk systeem, zal de werkgever over een document moeten beschikken waarin de afwijkingen worden opgetekend.
In dit document moet, naast de naam van de werknemer en de datum, worden aangeduid:
het beginuur en het einduur van de arbeid, wanneer de prestaties beginnen na of eindigen voor het in het werkrooster vastgestelde uur,. Deze vermeldingen moet aangebracht worden op het ogenblik van het begin van de prestaties in het eerste geval, en van het einde van de prestaties in het tweede geval;
het begin van de prestaties, het einde en de rustpauzes, in geval van prestaties uitgevoerd buiten de vastgestelde roosters. Deze vermeldingen moeten respectievelijk aangebracht worden op het ogenblik waarop deze prestaties beginnen, op het ogenblik waarop ze eindigen en bij het begin en het einde van elke rustpauze.
Het moet bovendien beantwoorden aan het model dat is opgelegd door het koninklijk besluit van 8 maart 1990.
Het afwijkingsdocument kan niet alleen worden vervangen door een betrouwbaar systeem van tijdsopvolging (zie hiervoor), maar ook door:
een ander type document of controlemiddel dat op voorstel van een paritair orgaan werd vastgelegd bij koninklijk besluit;
een geschikt aanwezigheidsregister;
Het document moet geraadpleegd kunnen worden op vraag van de bevoegde inspectiediensten. Het moet bewaard worden gedurende de hele periode die begint op de datum waarop de laatste verplichte vermelding werd ingeschreven en die eindigt vijf jaar na het einde van de maand die volgt op het kwartaal waarin de vermelding werd ingeschreven.
```

### fod-waso-part-time-monitoring p-1b11f553a101f4edecc6b58d (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Niet-naleving: vermoeden voltijdse prestaties
De deeltijdse werknemers worden vermoed, behoudens bewijs van het tegendeel, hun prestaties te hebben uitgevoerd in het kader van een arbeidsovereenkomst in de hoedanigheid van voltijds werknemer :
bij ontstentenis van bekendmaking van de deeltijdse werkroosters;
bij ontstentenis van inschrijving in de controledocumenten van de afwijkingen op het normaal rooster van de deeltijdse werknemers of van gebruik van een toegelaten systeem van tijdsopvolging.
```

### flexi-job-act-2015-11-16 p-38a6af6c8693b61a41b3aedb (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten.
```

### flexi-job-act-2015-11-16 p-aed1b12aafaf41b8b5c4a8df (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 11.In geval van een variabel werkrooster, zijn [1 ...]1 onderafdeling 2 van afdeling 2 van hoofdstuk 4 van titel II van de programmawet van 22 december 1989 en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing.
----------
(1)<W 2022-10-07/09, art. 29, 010; Inwerkingtreding : 10-11-2022>
Onderafdeling 3. - Gemeenschappelijke bepalingen
```

### flexi-job-act-2015-11-16 p-4ae4f9f693d3bea39d1ed126 (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab)

```text
Art. 12. De werkgever houdt de raamovereenkomst en de flexi-jobarbeidsovereenkomst bij op de plaats van de tewerkstelling van de flexi-jobwerknemer.
Afdeling 3/1. [1 - Overleg over de toepassing van de flexi-jobs]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 185, 014; Inwerkingtreding : 01-01-2024>
```

### temporary-work-act-1987 p-ec9736e0e062a0560d9ca04b (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 18.[1 Wanneer de uitzendkracht vanuit een ander land ter beschikking wordt gesteld aan een gebruiker gevestigd in Belgi�, informeert de gebruiker het uitzendkantoor, via geschrift op papier of op elektronische wijze, van de arbeids-, en tewerkstellingsvoorwaarden die van toepassing zijn in zijn onderneming en die betrekking hebben op de arbeidstijd, overwerk, pauze, rusttijden, nachtarbeid, vakantie, feestdagen, loon, bescherming van zwangere vrouwen en moeders tijdens de lactatie, bescherming van kinderen en jongeren, gelijke behandeling van mannen en vrouwen en alle maatregelen ter bestrijding van discriminatie op grond van geslacht, ras of etnische afstamming, godsdienst of overtuiging, handicap, leeftijd of seksuele geaardheid.]1
----------
(1)<W 2020-06-12/05, art. 13, 030; Inwerkingtreding : 30-07-2020>
Afdeling 3. - Verplichtingen van de gebruiker.
```

### temporary-work-act-1987 p-fc06f506f0299ed63b7d6473 (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 19.Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk.
[1 Voor de toepassing van het eerste lid, worden de bepalingen die betrekking hebben op de bestrijding van discriminatie, de gelijke behandeling van mannen en vrouwen, de arbeidsduur, de feestdagen, de zondagsrust, de vrouwenarbeid, de moederschapsbescherming, de bescherming van zogende moeders, de arbeid van jeugdige personen, de nachtarbeid, de arbeidsreglementen, de bepalingen inzake het toezicht op de prestaties van de deeltijdse werknemers zoals bepaald in de artikelen 157 tot 169 van de programmawet van 22 december 1989, [2 de bepalingen inzake het toezicht op de prestaties van de flexi-jobwerknemers zoals bepaald in artikel 24 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, de bepalingen inzake het bijhouden van een register voor werktijdregeling in de ondernemingen die onder het Paritair Comit� voor het hotelbedrijf ressorteren, de bepalingen inzake het bijhouden van de overeenkomst voor een tewerkstelling van student die men tewerkstelt op de plaats waar de student is tewerkgesteld en inzake het treffen van de nodige maatregelen opdat de overeenkomst voor tewerkstelling van deze student te allen tijde ter beschikking van de met het toezicht belaste ambtenaren en beambten wordt gehouden]2 de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen, beschouwd als bepalingen die gelden op de plaats van het werk.]1
De Koning kan, na advies van het Paritair Comit� voor de uitzendarbeid en voor wat de bepalingen betreft inzake de gezondheid en de veiligheid van de werknemers, evenals inzake de salubriteit van het werk en van de werkplaatsen na advies van de Hoge Raad voor veiligheid, gezondheid en verfraaiing van de werkplaatsen :
1� de in het tweede lid vermelde opsomming wijzigen of aanvullen;
2� bepalen welke de verplichtingen van genoemde wetgevingen zijn die respectievelijk op de gebruiker en op het uitzendbureau rusten.
----------
(1)<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>
(2)<W 2024-05-15/19, art. 133, 033; Inwerkingtreding : 01-07-2024>
```

### temporary-work-act-1987 p-e58adcbb4e3ad1f76b2dec2d (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 20.De gebruiker en de uitzendkracht worden beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd wanneer :
1� de gebruiker doorgaat met de tewerkstelling van een uitzendkracht terwijl het uitzendbureau hem kennis heeft gegeven van zijn beslissing die werknemer terug te trekken;
2� de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van de artikelen 21 en 23.
[1 3� de gebruiker foutieve informatie doorgeeft aan het uitzendbureau omtrent het aantal verschillende uitzendkrachten dat met toepassing van artikel 1, � 1bis te zijner beschikking werd gesteld voor de invulling van eenzelfde vacante betrekking, waardoor het maximaal aantal verschillende uitzendkrachten wordt overschreden dat krachtens artikel 1, � 5bis mag worden ter beschikking gesteld voor deze vacante betrekking.]1
----------
(1)<W 2013-06-26/04, art. 5, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987 p-8f81190847ad6cfd750ffd4d (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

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

### temporary-work-act-1987 p-598b965f8dfca25343727884 (cited by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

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

### temporary-work-act-1987 p-85756fcbde62f72ba8d52384 (context by lk-6ce41995-21dc-4c74-928d-dd8c5fe727ab, lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5; excerpt; retrieve the complete passage with source.passages)

```text
Art. 32bis.<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> � 1. In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt. De Koning kan het begrip beperkte tijd preciseren.
� 2. De werknemers die in het kader van � 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad. De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt. In de overeenkomst moet worden verduidelijkt dat zij gesloten wordt met het oog op het ter beschikking stellen van de werknemers ten behoeve van gebruikers.
� 3. De gebruiker die arbeid laat uitvoeren door werknemers die te zijner beschikking worden gesteld, verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de door de Koning aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis. Bij ontstentenis van die afvaardiging stelt de gebruiker de werknemersorganisaties in kennis die zijn vertegenwoordigd in het paritair comit� waaronder zijn onderneming ressorteert. De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft.
� 4. Gedurende de periode waarin de werknemer ter beschikking van de gebruiker wordt gesteld is de gebruiker verantwoordelijk voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid, die gelden op de plaats van het werk zoals bedoeld bij artikel 19.
� 5. De voorwaarden en de duur van de terbeschikkingstelling evenals de aard van de opdracht moeten worden vastgesteld in een geschrift, goedgekeurd door de gewestelijke bemiddelingsdienst en ondertekend door de werkgever, de gebruiker en de werknemer nog voor het begin van de terbeschikkingstelling.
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
� 3. De gebruiker die arbeid laat uitvoeren door werknemers die te zijner beschikking worden gesteld, verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de [1 door de Regering]1 aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis. Bij ontstentenis van die afvaardiging stelt de gebruiker de werknemersorganisaties in kennis die zijn vertegenwoordigd in het paritair comit� waaronder zijn onderneming ressorteert. De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft.
� 4. Gedurende
[... 1075 more characters]
```

### programme-act-2026 p-73f552ae7e0c95023b28fbf8 (context by lk-711fc805-b672-4921-a249-07837543b912)

```text
Artikel 13, 14, 1°, 15, 4°, en 16 treden in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op vanaf diezelfde datum toegekende of betaalbaar gestelde dividenden.
Voor dividenden zoals bedoeld in artikel 171, 3° septies, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 171, 3° septies, a), derde streepje, van hetzelfde Wetboek van toepassing.
Voor dividenden zoals bedoeld in artikel 269, § 1, 8°, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 269, § 1, 8°, a), derde streepje, van hetzelfde Wetboek, van toepassing.
Afdeling 3. - Vrijstelling doorstorting bedrijfsvoorheffing
```

### programme-act-2026 p-f77dbd677a25736631d407d1 (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 19. In titel VI, hoofdstuk I, afdeling 4, onderafdeling 3, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 2750/2 ingevoegd, luidende:
"Art. 2750/2. De correctiefactor die in rekening moet worden gebracht bij de bepaling van het in dit hoofdstuk vastgestelde bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden doorgestort, bedraagt voor de berekening van deze van doorstorting vrijgestelde bedrijfsvoorheffing die wordt ingehouden op de bezoldigingen die worden betaald of toegekend:
- tussen 1 januari 2027 en 31 december 2027: 97 pct.;
- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;
- vanaf 1 januari 2029: 95,9 pct.
De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen in functie van de evolutie van de niet doorgestorte bedragen in de Schatkist ten opzichte van het kalenderjaar 2026.
De Koning kan de wijze bepalen waarop de werkgevers die een in dit hoofdstuk bedoelde vrijstelling vragen waarop de in dit artikel bedoelde correctiefactor van toepassing is, het bewijs leveren dat de correctiefactor correct in rekening werd gebracht op het bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden gestort.".
```

### programme-act-2026 p-12bd71bb5e282e08996dcfb9 (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 20. Artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, en laatstelijk gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-52ca7d5b216d763eb9c04f6b (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 23. Artikel 2754, § 1, van hetzelfde Wetboek, ingevoegd bij de wet van 23 december 2005 en gewijzigd bij de wet van 11 februari 2019, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het vijfde lid van dit artikel niet in de Schatkist moet worden gestort en door de werkgever wordt doorgestort aan het "Zeevissersfonds", wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-b9814058d4def4008c22d110 (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 24. In artikel 2755 van hetzelfde Wetboek, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.";
2° paragraaf 2 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.";
3° paragraaf 3 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van de samenlezing van deze paragraaf en paragraaf 1 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.";
4° paragraaf 4 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van de samenlezing van deze paragraaf en paragraaf 1 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.";
5° paragraaf 5 wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-e84c333db5af23e6f4aab6e7 (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 25. Artikel 2756 van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007, en laatstelijk gewijzigd bij de wet van 28 maart 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat, op grond van het eerste of tweede lid, niet in de Schatkist moet worden gestort, evenals het bedrag dat overeenkomstig het tweede lid moet worden besteed, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctie-factor.".
```

### programme-act-2026 p-dd0dc6844b499ac3b1b91071 (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 21. Artikel 2752, § 2, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de wet van 28 maart 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-7db90b6cf7cf296e77c7f072 (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 32. Artikel 27512, § 5, van hetzelfde Wetboek, ingevoegd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat, op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-6ddb6a41b98cf86ba71cdfda (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026 p-c413117258a104c27d2b409b (context by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 34. In artikel 2755 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigen aangebracht:
1° paragraaf 1, zevende lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.";
2° in paragraaf 2, tweede lid, worden de woorden "prestaties verrichten tussen 20 uur en 6 uur" vervangen door de woorden "nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971";
3° paragraaf 2, zesde lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.".
```

### programme-act-2026 p-47d7feba47298777e3270a3c (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 22. Artikel 2753, § 1, van hetzelfde Wetboek, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 5 juli 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-06509bd0955d85b81fe7274b (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 26. Artikel 2757 van hetzelfde Wetboek, vervangen bij de wet van 26 december 2015, en laatstelijk gewijzigd bij de wet van 5 juli 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het eerste tot derde lid niet in de Schatkist moet worden gestort, evenals het bedrag dat overeenkomstig het derde lid, b), 3°, moet worden besteed, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-1d7830ef58e9d2cb961dceda (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 27. Artikel 2758, § 1, eerste lid, van hetzelfde Wetboek, hersteld bij de wet van 15 mei 2014, en laatstelijk gewijzigd bij de wet van 5 juli 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van deze paragraaf niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-440c8f5f0f2f56bcf876ff6c (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 28. In artikel 2759, § 1, van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2014, en laatstelijk gewijzigd bij de wet van 5 juli 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van deze paragraaf niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-80b6e6ae0e60b094afa98b68 (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 29. Artikel 2759/1, § 1, van hetzelfde Wetboek, ingevoegd bij de wet van 26 december 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het eerste lid, niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-c9507229e47438d588fc3119 (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 30. Artikel 27510 van hetzelfde Wetboek, ingevoegd bij de wet van 10 augustus 2015, en laatstelijk gewijzigd bij de wet van 5 juli 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-04e44736108e53ba39a575aa (cited by lk-711fc805-b672-4921-a249-07837543b912)

```text
Art. 31. Artikel 27511 van hetzelfde Wetboek, ingevoegd bij de wet van 26 maart 2018, en laatstelijk gewijzigd bij de wet van 28 december 2023, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het tweede lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2023-12-22 p-094699b71f8780533071e873 (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 66. In artikel 17bis van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009 en laatst gewijzigd bij de wet van 1 juli 2016, worden de volgende wijzigingen aangebracht:
1° een paragraaf 1ter wordt ingevoegd, luidende:
" § 1ter. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de vennootschap die de formaliteiten betreffende de werkend vennoot voorzien in artikel 23bis/1 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.
Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete, elke bestuurder of zaakvoerder van de vennootschap die de formaliteiten betreffende de werkend vennoot, waarvan sprake in het eerste lid, niet of niet correct heeft uitgevoerd";
2° een paragraaf 1quater wordt ingevoegd, luidende:
" § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.";
3° een paragraaf 1quinquies wordt ingevoegd, luidende:
" § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast.";
4° in paragraaf 2 wordt het eerste lid vervangen als volgt:
"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in § 1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.";
5° een paragraaf 2/1 wordt ingevoegd, luidende:
" § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.".
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 4. [2. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer
of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met
een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending
waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving
de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de
sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het
publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als
schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het
vorige lid ]2.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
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

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### rsvz-withholding-press-release-2026-09-28 p-d4fe553620b0324611b8bafb (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
1/3
28 sep 2026 -10:00
Inhoudingsplicht op facturen: het RSVZ begeleidt de ondernemingen voor de regeling
ingaat
Vanaf 1 oktober 2026 zal het RSVZ ondernemingen in de bouw- en schoonmaaksector informeren die
mogelijk aan de inhoudingsplicht op facturen in het kader van het sociaal statuut van de
zelfstandigen onderworpen zullen zijn. Deze voorbereidende fase moet hen de mogelijkheid bieden
hun situatie te beoordelen en deze, indien nodig, in orde te brengen voordat de regeling van kracht
wordt.
Wat is de inhoudingsplicht?
De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal
statuut van de zelfstandigen voor de ondernemingen die in bouw- en schoonmaaksector (onroerende
werkzaamheden) actief zijn. Deze verplichting schrijft voor dat opdrachtgevers, aannemers en
onderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in
onroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen. Is dat het
geval, dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden
gestort.
Deze maatregel sluit aan bij het al bestaand systeem van inhoudingen voor sociale schulden bij de RSZ en
voor ﬁscale schulden bij de FOD Financiën.
Wat is een sociale schuld?
```

### rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Een sociale schuld omvat voornamelijk onbetaalde sociale bijdragen als zelfstandige, bepaalde
administratieve geldboetes of de jaarlijkse vennootschapsbijdrage. Schulden die onder een nageleefd
afbetalingsplan vallen of waarover een geschil loopt voor de rechtbanken, tellen niet mee voor de
toepassing van de inhoudingsplicht. Ook leiden schulden waarvan het bedrag onder de wettelijke drempel
blijft (2.647 euro voor 2026) niet tot de toepassing van de regeling.
Waarschuwingsbrieven vanaf 1 oktober 2026
Om de regeling geleidelijk in te voeren, verstuurt het RSVZ vanaf 1 oktober 2026 waarschuwingsbrieven
naar ondernemingen die mogelijk onder de inhoudingsplicht zullen vallen. Deze brieven worden
maandelijks verstuurd, bij voorkeur via de e-Box, en informeren de ondernemingen over hun situatie
voordat de status van schuldenaar eventueel in werking treedt.
Het doel is duidelijk: de betrokken ondernemingen in staat stellen om tijdig de nodige maatregelen te
2/3
nemen en, waar mogelijk, de toepassing van de inhoudingsplicht te vermijden.
Controleer uw situatie in enkele muisklikken
De inhoudingsplicht treedt eind oktober in werking. Ondernemingen, opdrachtgevers, aannemers en
onderaannemers kunnen op elk moment de status van een onderneming raadplegen
via www.checkinhoudingsplicht.be. Er zijn drie mogelijke statussen:
Groen: er is geen inhouding verplicht;
Grijs: de onderneming valt niet onder het toepassingsgebied van de regelgeving;
Rood: er is een inhouding op facturen verplicht.
```

### rsvz-withholding-press-release-2026-09-28 p-0a19892e5d747a06f79f40d9 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Via het platform kan onmiddellijk worden nagegaan of een inhouding moet worden toegepast. Is dat het
geval is, dan wordt ook de nodige informatie gegeven om de betaling uit te voeren.
De rode status geldt alleen op het moment van raadpleging. De groene en grijze status blijven
daarentegen geldig tot de volgende maandelijkse update, tenzij de inhoudingplicht eindigt en de status
onmiddellijk wordt aangepast.
Het RSVZ ondersteunt de ondernemingen
Met deze voorafgaande communicatie wil het RSVZ de betrokken ondernemingen begeleiden bij het
begrijpen van deze nieuwe regelgeving en hen de mogelijkheid bieden hun situatie te regulariseren vóór
de daadwerkelijke inwerkingtreding van de maatregel.
Voor vragen over sociale schulden in het sociaal statuut van de zelfstandigen kunnen ondernemingen
terecht bij hun socialeverzekeringsfonds.
Voor alle vragen over de inhoudingsplicht in het sociaal statuut van de zelfstandigen kunnen
ondernemingen contact opnemen met de bevoegde dienst van het RSVZ via mailbox-ecl-ori@rsvz-
inasti.fgov.be of op 0800 12 018 (NL: code 4545).
Meer informatie over de inhoudingsplicht: www.rsvz.be
3/3
"Met deze voorafgaande informatiefase kiest het RSVZ
voor transparantie en begeleiding. Ons doel is om de
betrokken ondernemingen in staat te stellen te
anticiperen op deze nieuwe verplichting, hun situatie te
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### pc200-royal-decree-1974 p-81d17dedcd2e98d565409452 (context by lk-864b7114-818c-4e3b-afd6-127fb496bb51)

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
Dossiernummer : 1974110402
Naar boven
Naar boven
```

### pc200-royal-decree-1974 p-8443a25f3d7b1a6e4f200f9d (cited by lk-864b7114-818c-4e3b-afd6-127fb496bb51)

```text
Titel
1974110440
4 NOVEMBER 1974. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Aanvullend Paritair Comité voor de bedienden. (NOTA : Raadpleging van vroegere versies vanaf 22-09-1999 en tekstbijwerking tot 25-04-2014)
Publicatie: 19 december 1974
Nummer: 1974110440
bladzijde: 15163
Dossiernummer: 1974-11-04/02
Inwerkingtreding : 29 december 1974
5 gearchiveerde versies
6 uitvoeringbesluiten
```

### pc200-royal-decree-1974 p-22617f3cb9318807673f32d0 (context by lk-864b7114-818c-4e3b-afd6-127fb496bb51)

```text
Inhoudstafel
```

### pc200-royal-decree-1974 p-13f24e07445079b4f54be21f (context by lk-864b7114-818c-4e3b-afd6-127fb496bb51)

```text
Tekst
```

### pc200-royal-decree-1974 p-32ac78a13242cb35493a79c0 (cited by lk-864b7114-818c-4e3b-afd6-127fb496bb51)

```text
Artikel 1.[1 Er wordt een paritair comité opgericht, genaamd " Aanvullend Paritair Comité voor de bedienden ", bevoegd voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers, te weten voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en niet onder een eigen paritair comité en noch onder het Aanvullend Paritair Comité voor de non-profitsector ressorteren en voor hun werkgevers.
Het Aanvullend Paritair Comité voor de bedienden is niet bevoegd voor de werknemers tewerkgesteld door :
- de representatieve werknemers- en werkgeversorganisaties bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, alsook de vakorganisaties die aangesloten zijn bij of deel uitmaken van deze representatieve organisaties;
- de provinciale, regionale of lokale juridisch gescheiden afdelingen van bovenvermelde representatieve werknemers- en werkgeversorganisaties, voor zover hun activiteiten bestaan uit het deelnemen aan het sociaal overleg;
- de representatieve werkgeversorganisaties die lid zijn van de Sociaal-Economische Raad van Vlaanderen, de "Conseil Economique et Social de Wallonie", de Economische en Sociale Raad van het Brussels Hoofdstedelijk Gewest of de "Wirtschafts- und Sozialrat der Deutschsprachigen Gemeinschaft Belgiens";
- de erkende Europese werknemers- en werkgeversorganisaties bedoeld in artikel 154 van het Verdrag betreffende de werking van de Europese Unie, alsook de leden van de hierin opgenomen interprofessionele werknemers- en werkgeversorganisaties.]1
----------
(1)<KB 2014-04-10/10, art. 1, 006; Inwerkingtreding : 17-04-2014>
```

### pc200-royal-decree-1974 p-7b7d34532a4caa2c08ab9533 (context by lk-864b7114-818c-4e3b-afd6-127fb496bb51)

```text
Art. 2.[1 In het koninklijk besluit van 5 januari 1957 waarbij de benaming, de bevoegdheid en de samenstelling van de paritaire comités, opgericht in uitvoering van de besluitwet van 9 juni 1945 tot vaststelling van het statuut der paritaire comités, bepaald worden, wordt de bepaling van artikel 1, § 1, 62, opgeheven de dag van de inwerkingtreding van het besluit tot benoeming van de leden van het Aanvullend Paritair Comité voor de bedienden.]1
----------
(1)<KB 2014-04-10/10, art. 2, 006; Inwerkingtreding : 17-04-2014>
```

### programme-act-1989-12-22 p-a95b38a3de62b64ae057c0c7 (cited by lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Art. 167. De werkgever moet de documenten bewaren tijdens de hele periode die aanvangt op de datum van inschrijving van de laatste verplichte vermelding en die eindigt vijf jaar na het einde van de maand die volgt op het kwartaal waarin die inschrijving is verricht.
```

### fod-waso-part-time-monitoring p-8bc9791cbbe6012a7a7bcebb (context by lk-93aca0fd-b91d-4ec7-8e90-f3302597f91a)

```text
Maatregelen inzake toezicht
De deeltijdse werknemer verricht normaal zijn prestaties in het kader van het voorziene (vast of variabel) werkrooster, d.w.z. het bekendgemaakt werkrooster. Alhoewel het niet altijd mogelijk is om hem tewerk te stellen binnen het strikt kader van zijn (vast of vigerend variabel) werkrooster, is een tewerkstelling buiten dit normaal rooster slechts toegelaten indien de afwijkingen worden vastgesteld. Dit gebeurt in principe via een betrouwbaar systeem van tijdsopvolging. Beschikt de werkgever niet over dergelijk systeem dan moet er melding van gemaakt worden in een document dat aan bepaalde voorwaarden voldoet. Deze maatregelen moeten het toezicht door de inspectiediensten toelaten.
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### programme-act-2026 p-587d581d25b32660052c249d (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 63. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK 2. - Bijzondere loonmatigingsbijdrage verschuldigd tijdens de eerste en tweede matigingsperiode
```

### programme-act-2026 p-4df8eb6e6b3ae8ca743eaf10 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 64. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage, bedoeld in artikel 38, § 3bis, van dezelfde wet;
2° betalende derde: partij die in naam en voor rekening van de werkgever loon uitbetaalt waarop bijdragen verschuldigd zijn aan de Rijksdienst voor Sociale Zekerheid en dat het voorwerp uitmaakt van indexering, met inbegrip van de Fondsen voor bestaanszekerheid bedoeld bij de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
3° referteloon: het basisloon op voltijdse basis bedoeld in artikel 56, eerste lid, 1° :
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij besluit vastgesteld na overleg in de Ministerraad;
6° indexcijfer: de som van de sedert de aanvang van de betrokken matigingsperiode toegepaste indexeringspercentages overeenkomstig de wettelijke, reglementaire en statutaire bepalingen, de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen;
7° prestatiebreuk a de verhouding tussen de geleverde arbeidsprestaties van de werknemer (factor J) en die van een voltijdse referentiepersoon, bepaald als volgt:
- voor de voltijdse werknemers met onvolledige prestaties: a = J/D;
- voor de deeltijdse werknemers: a = H/U.
De prestatiebreuk a wordt afgerond tot het tweede cijfer na de komma, 0,005 wordt naar boven afgerond, en is steeds kleiner dan of gelijk aan 1;
8° J: het aantal arbeidsdagen bedoeld in artikel 24 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitsluiting van de vakantiedagen voor handarbeiders, en met uitsluiting van de in artikel 3, 5°, van de wet van 16 november 2015 houdende divere bepalingen inzake sociale zaken bedoelde overuren in de horeca-sector en met uitsluiting van de vakantiedagen opgenomen na het vakantiejaar in toepassing van artikel 64, 1° /1, van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
9° H: het aantal voor een deeltijdse werknemer aangegeven arbeidsuren overeenkomstig de factor J;
10° D: het maximumaantal arbeidsdagen voor de betrokken maand in de onderneming en in de betrokken werktijdregeling (werktijdregeling van 5 dagen per week en andere werktijdregeling voor werknemers die gemiddeld meer dan 5 dagen per week werken);
11° U: het aantal arbeidsuren voor de betrokken maand van een voltijdse werknemer die hetzelfde werk in dezelfde onderneming of, bij ontstentenis, in dezelfde sector verricht;
12° voltijdse werknemer met volledige prestaties: de voltijds tewerkgestelde werknemer voor wie J gelijk is aan D;
13° voltijdse werknemer met onvolledige prestaties: de voltijds tewerkgestelde werknemer voor wie J kleiner is dan D;
14° deeltijdse werknemer: de werknemer wiens wekelijkse arbeidsduur lager is dan bij een voltijdse werknemer van dezelfde categorie in dezelfde onderneming en de volgende werknemers, die voor de toepassing van de bepalingen van dit hoofdstuk met deeltijdse werknemers worden gelijkgesteld:
- de werknemers die bij een werkgever gedurende een maand gedeeltelijk voltijds en gedeeltelijk deeltijds zijn tewerkgesteld; en,
- de voltijdse werknemers voor wie de prestaties in uren moeten worden aangegeven bij de Rijksdienst voor Sociale Zekerheid.
```

### programme-act-2026 p-74d8ff1a3571aa807755d5f4 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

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
Dossiernummer : 2026053001
Naar boven
Naar boven
```

### programme-act-2026 p-5769e094b53bee7945bbdfe1 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Titel
2026003986
30 MEI 2026. - Programmawet
Bron: Kanselarij van de Eerste Minister
Publicatie: 1 juni 2026
Nummer: 2026003986
bladzijde: 29687
Dossiernummer: 2026-05-30/01
Inwerkingtreding : 1 juni 2026
Erratum :Publicatie van 19 juni 2026, nummer 2026201633, bladzijde 32763 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1981001048 1991003014 1996012650 2000022052 2008202687 2011009491 1927030201 2018040362 2006022888 1969062710 2010A09589 2002021488 1967072702 2004021170 2025005578 2003012302
3 uitvoeringbesluiten
```

### programme-act-2026 p-d216b62af9b6c4206b22a63f (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### programme-act-2026 p-827740c8739e22977acf1fae (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 102. Artikel 101 treedt in werking op 1 januari 2028.
HOOFDSTUK 2. - Eerste aanwervingen
```

### programme-act-2026 p-2e4f8b45a5558ad840c3b83c (cited by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 103. Artikel 336, § 1, van de programmawet (I) van 24 december 2002, gewijzigd bij de wetten van 26 december 2015 en van 16 oktober 2023, wordt aangevuld met een lid, luidende:
"G21 is gelijk aan 2000 euro."
```

### programme-act-2026 p-3d55dcc8a4346241fd3c2485 (cited by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 104. In artikel 342, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 27 december 2021 en de wet van 16 oktober 2023, wordt het woord "drie" vervangen door het woord "vijf".
```

### programme-act-2026 p-b17c1b122e772fb3a2ca20fe (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 105. In de Franse tekst van artikel 343, § 1, 3°, eerste lid, van dezelfde wet, vervangen bij de programmawet van 27 december 2021, worden de woorden "un engagement simultané" vervangen door de woorden "l'occupation simultanée".
```

### programme-act-2026 p-7511aeba68caa1e34022c685 (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 106. In de Franse tekst van artikel 353ter, tweede lid, van dezelfde wet, ingevoegd bij de wet van 27 december 2004 en vervangen bij de programmawet van 27 december 2021, worden de woorden "le transfert" vervangen door de woorden "l'opération".
```

### programme-act-2026 p-821dbb1eaacf0e73a035722e (cited by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 107. De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, de overgangsregeling die geldt voor de toepassing van de doelgroepverminderingen voor de aanwervingen van een eerste, tweede en/of derde werknemer die in toepassing van artikel 342 van de programmawet (I) van 24 december 2002, zijn aangevat voor de datum van inwerkingtreding van dit hoofdstuk.
```

### programme-act-2026 p-78993d62a1de8d4d364c39c6 (cited by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 3. - Beperking van de vrijstelling van socialezekerheidsbijdragen boven het RSZ-loonplafond
```

### programme-act-2026 p-fe9d09387da200dce30b8a0c (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 109. Artikel 38, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"De bepalingen van het tweede tot en met vierde lid zijn niet van toepassing op het loon van betaalde sportbeoefenaars of beroepswielrenners tewerkgesteld door de werkgevers bedoeld in artikel 353bis/16 van de programmawet (I) van 24 december 2002."
```

### programme-act-i-2002-12-24 p-878601fb1cddad1196ffaebf (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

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
Dossiernummer : 2002122431
Naar boven
Naar boven
```

### programme-act-i-2002-12-24 p-bb9bc1137f65adfc612aeee3 (cited by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Titel
2002021488
24 DECEMBER 2002. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 31-12-2002 en tekstbijwerking tot 12-10-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 31 december 2002
Nummer: 2002021488
bladzijde: 58686
Dossiernummer: 2002-12-24/31
Inwerkingtreding :
31 december 1983 (Art.413(426))
6 oktober 1996 (Art.92(108))
1 juli 1998 (Art.100,1°)
1 oktober 1998 (Art.104(108))
2 oktober 1998 (Art.104(108))
25 november 1998 (Art.438(450))
16 februari 1999 (Art.111(114))
1 oktober 2000 (Art.98(108))
1 januari 2001 (Art.109(114))
1 april 2001 (Art.110(114))
1 juli 2001 (Art.90(108))
```

### programme-act-i-2002-12-24 p-e85f177c39b083f283a24b1d (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
15 september 2001 (Art.318-Art.319(322)) A318 319
1 juli 2002 (Art.254(257)) (Art.309(310)) A254
1 augustus 2002 (Art.460-Art.461(462)) A461
1 oktober 2002 (Art.252(257)) A252
31 december 2002 (ART. 60 - ART. 61(82)) (Art.112-Art.114(114)) (Art.135-Art.136(148)) (Art.141-Art.147(148)) (Art.190-Art.194(194)) (Art.259-Art.299(300)) (Art.401(402)) (Art.414-Art.418(426)) (Art.420-Art.424(426)) (Art.485(487)) (Art.509(511)) A112 A113 A282 A283 A287 A288 A290 A291 A294 A295
1 januari 2003 (ART. 89(108)) (ART. 9 - ART. 14(36)) (ART. 91(108)) (Art.105-Art.107(108)) (Art.128(134)) (Art.149-Art.167(167)) (Art.204-Art.208(208)) (Art.213-Art.214(215)) (Art.221(222)) (Art.243-Art.244(245)) (Art.247-Art.248(249)) (Art.250-Art.251(257)) (Art.253(257)) (Art.255-Art.256(257)) (Art.312-Art.316(317)) (Art.320-Art.321(322)) (Art.355) (Art.360-Art.361) (Art.373(374)) (Art.376-Art.377(378)) (Art.396(397)) (Art.419(426)) (Art.425(426)) (Art.449(450)) (Art.472-Art.477(478)) (Art.479) (Art.93-Art.95(108)) (Art.99-Art.103(108)) A156 A157 A158 A159 A160 A161 A243 A244 A248 A250 A251 A253 A255 A256 A313 A355 A361 A449 A9
10 januari 2003 (ART. 1 - ART. 8) (ART. 36 - ART. 40) (Art.168-Art.169) (Art.185-Art.186) (Art.195-Art.203) (Art.211-Art.212) (Art.223-Art.232) (Art.239-Art.242) (Art.276-Art.277) (Art.301) (Art.302-Art.308) (Art.311) (Art.323) (Art.375-Art.376) (Art.379-Art.384) (Art.387-Art.393) (Art.403-Art.412) (Art.427-Art.437) (Art.439-Art.442) (Art.444) (Art.445-Art.446) (Art.448-Art.449) (Art.451-Art.452) (Art.457-Art.459) (Art.463-Art.471) (Art.480-Art.483) (Art.486) (Art.488-Art.508) (Art.83-Art.88) A212 A223 A224 A226 227 A228 A230 A231 A240 A302 A305 A306 A307 A323 A38 A39 A403 A404 A405 406 A407 A412 A432 A433 A440 A441 A442 A444 A446 A448 A457 A463 A464 A465 A466 A482 A488 A489 A490 A491 A506 A508 A6 A7
1 april 2003 (Art.209(210)) (Art.510(5811)) (Art.96-Art.97(108))
27 april 2003 A362
1 mei 2003 (Art.233-Art.235(236)) A233 A234 A235
1 juli 2003 (Art.115-Art.127(134)) (Art.123BIS) (Art.129-Art.133(134)) (Art.170-Art.184(184))
1 oktober 2003 (Art.187-Art.188(189)) (Art.385(386))
10 oktober 2003 A229
1 januari 2004 (ART. 15 - ART. 33(37)) (ART. 35(37)) (ART. 41 - ART. 59(82)) (ART. 62 - ART. 71(82)) (ART. 80 - ART. 81(82)) (Art.324-Art.353) (Art.354) (Art.356-Art.359) (Art.399(402)) A35 A356 A358 A359 A362 A71
1 februari 2004 (Art.292) A292
30 juni 2004 (Art.273)
1 juli 2004 (Art.133BIS) (Art.353BIS)
1 januari 2005 (ART. 34(37)) (ART. 72 - ART. 79(82)) (Art.216-Art.219(220)) (Art.398(402)) (Art.484) A34
22 juli 2006 (Art.137-Art.140(148))
2 juli 2007 (Art.447)
```

### programme-act-i-2002-12-24 p-bc16d7332da5307539568bb2 (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 336.[1 § 1. Voor de werknemers voor wie het geheel van de tewerkstellingen bij één en dezelfde werkgever gedurende het kwartaal overeenstemt met volledige kwartaalprestaties, is de doelgroepvermindering gelijk aan een bedrag G per kwartaal. Afhankelijk van de beoogde doelgroep, stemt dit bedrag overeen met een bedrag zoals bepaald in dit artikel en wordt het toegekend gedurende een aantal kwartalen dat bepaald wordt door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad.
G1 is gelijk aan 1 000 euro.
G2 is gelijk aan 400 euro.
G3 is gelijk aan 300 euro.
G4 is gelijk aan 600 euro.
G5 is gelijk aan 750 euro.
G6 is gelijk aan 1 150 euro.
G7 is gelijk aan het saldo van de verschuldigde bijdragen bedoeld in artikel 326, eerste lid, dat overblijft na toepassing van artikel 326, tweede, derde, vierde en vijfde lid. Artikel 337 is met uitzondering van de ondergrens inzake de globale arbeidsprestaties, niet van toepassing.
G8 is gelijk aan 1 500 euro.
G9 is gelijk aan 800 euro.
G10 is gelijk aan 500 euro.
G11 is gelijk aan 770 euro.
G12 is gelijk aan 726,50 euro.
G13 is gelijk aan het saldo van de verschuldigde bijdragen bedoeld in artikel 326, eerste lid, dat overblijft na toepassing van artikel 326, tweede, derde, vierde en vijfde lid. In dit geval wordt het bekomen bedrag verminderd met het bedrag van de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van de wet van 29 juni 1981. Artikel 337 is niet van toepassing.
G14 is gelijk aan 1 550 euro.
G15 is gelijk aan 1 050 euro.
G16 is gelijk aan 450 euro.
G17 is gelijk aan 2 400 euro.
G18 is gelijk aan 4 000 euro.
G19 is gelijk aan een percentage, door de Koning te bepalen bij een besluit vastgesteld na overleg in de Ministerraad, van het saldo van de verschuldigde bijdragen bedoeld in artikel 326, eerste lid, dat overblijft na toepassing van artikel 326, tweede, derde, vierde en vijfde lid. Artikel 337 is met uitzondering van de ondergrens inzake de globale arbeidsprestaties, niet van toepassing.
```

### programme-act-i-2002-12-24 p-1bad26eb9ac218f81124bb3d (cited by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
[2 G20 is gelijk aan 3.100 euro.]2
[3 G21 is gelijk aan 2000 euro.]3
§ 2. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat moet worden verstaan onder tewerkstelling en onder volledige kwartaalprestaties. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de bedragen van dit artikel wijzigen.]1
----------
(1)<W 2021-12-27/01, art. 124, 098; Inwerkingtreding : 01-01-2022>
(2)<W 2023-10-16/03, art. 8, 106; Inwerkingtreding : 01-01-2024>
(3)<W 2026-05-30/01, art. 103, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-64668f457aabfce0fb7392b6 (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 337.Voor de werknemers met onvolledige kwartaalprestaties, wordt de doelgroepvermindering proportioneel toegekend, voor zover er een ondergrens inzake de globale arbeidsprestaties van de verschillende tewerkstellingen van dezelfde werknemer bij dezelfde werkgever wordt bereikt. Voor de werknemers met onvolledige kwartaalprestaties, is het mogelijk om, volgens een vaste multiplicatiefactor en afhankelijk van de geleverde arbeidsprestaties, af te wijken van een strikt proportionele vermindering van de bijdragen, zonder dat echter het bedrag van de bijdragevermindering in het geval van volledige kwartaalprestaties mag worden overschreden.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat wordt verstaan onder werknemer met onvolledige kwartaalprestaties, ondergrens inzake de globale arbeidsprestaties van de verschillende tewerkstellingen en wat de waarde is van de vaste multiplicatiefactor. (De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, deze ondergrens afhankelijk maken van de contractuele arbeidsduur van de werknemer gedurende de tewerkstelling). <W 2003-12-22/42, art. 23, 006 ; Inwerkingtreding : 01-04-2004>
[1 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, met betrekking tot de werkgevers van werknemers bedoeld in de artikelen 353bis/9, 353bis/10, 353bis/13 en 353bis/14 van deze wet, bepalen dat een minimumdrempel met betrekking tot de globale prestaties van de verschillende tewerkstellingen van dezelfde werknemer bij dezelfde werkgever niet moet worden bereikt.]1
----------
(1)<W 2014-04-24/44, art. 8, 056; Inwerkingtreding : 01-01-2014>
```

### programme-act-i-2002-12-24 p-cea72d2c8017e2047ea51f65 (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 341bis. <Ingevoegd bij W 2003-04-08/33, art. 69; Inwerkingtreding : 27-04-2003> De werkgevers bedoeld in artikel 335 kunnen aanspraak maken op een doelgroepvermindering tijdens het kwartaal van indienstneming en tijdens een aantal kwartalen die erop volgen naar aanleiding van de aanwerving van een uitkeringsgerechtigde volledige werkloze, een gerechtigde op maatschappelijke integratie of een rechthebbende op financiële maatschappelijke hulp.
De Koning kan, bij een besluit vastgelegd na overleg in de Ministerraad, bepalen wat wordt verstaan onder uitkeringsgerechtigde volledige werkloze, gerechtigde op maatschappelijke integratie en rechthebbende op financiële maatschappelijke hulp.
Art. 341bis_VLAAMS_GEWEST.
<Ingevoegd bij W 2003-04-08/33, art. 69; Inwerkingtreding : 27-04-2003> De werkgevers bedoeld in artikel 335 kunnen aanspraak maken op een doelgroepvermindering tijdens het kwartaal van indienstneming en tijdens een aantal kwartalen die erop volgen naar aanleiding van de aanwerving van een uitkeringsgerechtigde volledige werkloze, een gerechtigde op maatschappelijke integratie of een rechthebbende op financiële maatschappelijke hulp.
De Koning kan, bij een besluit vastgelegd na overleg in de Ministerraad, bepalen wat wordt verstaan onder uitkeringsgerechtigde volledige werkloze, gerechtigde op maatschappelijke integratie en rechthebbende op financiële maatschappelijke hulp.
Art. 341bis_VLAAMS_GEWEST_(TOEKOMSTIG_RECHT).
<Opgeheven bij DVR 2022-01-14/24, art. 58, 103; Inwerkingtreding : 01-07-2025>
Onderafdeling 4. - Eerste aanwervingen.
```

### programme-act-i-2002-12-24 p-dadb3e8409468677178e2c0b (cited by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 342.Voor zover ze kunnen beschouwd worden als nieuwe werkgevers, kunnen de werkgevers bedoeld in artikel 335 aanspraak maken op een doelgroepvermindering tijdens een aantal kwartalen, die gespreid zijn over een periode van een aantal kwartalen, voor eerste aanwervingen van werknemers, en met name voor maximaal [3 vijf]3 werknemers.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de periode waarin de vermindering wordt toegekend en de periode waarin de vermindering moet worden uitgeput.
----------
(1)<W 2015-12-26/04, art. 14, 065; Inwerkingtreding : 01-01-2016>
(2)<W 2023-10-16/03, art. 9, 106; Inwerkingtreding : 01-01-2024>
(3)<W 2026-05-30/01, art. 104, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-25dbef82668e7852605714f1 (context by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab)

```text
Art. 343.<W 2003-12-22/42, art. 49, 006 ; Inwerkingtreding : 01-01-2004> § 1. [4 Voor de toepassing van deze onderafdeling wordt verstaan onder:
1° "datum van indiensttreding": de dag waarop de contractuele arbeidsrelatie aanvangt;
2° "nieuwe werkgever van een eerste werknemer": een werkgever die nooit onderworpen is geweest aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, voor de tewerkstelling van werknemers andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers of die, sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding voorafgaan, hieraan niet meer onderworpen was en die, op de datum van indiensttreding van de eerste werknemer, geen deel uitmaakt van een simultane technische bedrijfseenheid waar al een werknemer in dienst is; is evenwel geen nieuwe werkgever van een eerste werknemer, de werkgever die deel uitmaakt van een historische technische bedrijfseenheid, en bij wie op de datum van indiensttreding van de eerste werknemer, tevens één of meer werknemers die vervanger zijn in de zin van artikel 344, in dienst treden;
3° "nieuwe werkgever van een n-de werknemer": een werkgever die sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding van een n-de werknemer voorafgaan, niet onderworpen is geweest aan de voornoemde wet van 27 juni 1969 voor een gelijktijdige tewerkstelling van meer dan n-1 werknemers, andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers, en die op de datum van indiensttreding van een n-de werknemer geen deel uitmaakt van een simultane technische bedrijfseenheid waar al n werknemers in dienst zijn;
De Koning verduidelijkt, bij een besluit vastgesteld na overleg in de Ministerraad, hoe de telling van de n-de werknemer bedoeld in het eerste lid, 3°, dient te gebeuren in geval de werkgever deel uitmaakt van een technische bedrijfseenheid;
4° "technische bedrijfseenheid": de eenheid bestaande uit meerdere juridische entiteiten, met een aantoonbare sociale band door middel van minstens één gemeenschappelijk betrokken persoon, ongeacht zijn functie binnen die entiteiten, en met een gemeenschappelijkheid die zich uit in een simultane of historische socio-economische verwevenheid, respectievelijk simultane of historische technische bedrijfseenheid genoemd;
Voor het bepalen van de sociale band bedoeld in het eerste lid, 4°, worden de werknemers, overgenomen in toepassing van hoofdstuk III van CAO 32bis, niet in aanmerking genomen;
5° "simultane technische bedrijfseenheid": twee of meer ondernemingen die op de datum van indiensttreding van de nieuwe werknemer voor wie de werkgever de doelgroepvermindering, bedoeld in deze onderafdeling, wenst toe te passen, in de tijd naast elkaar actief zijn en een sociale band en een socio-economische verwevenheid met elkaar hebben;
6° "historische technische bedrijfseenheid": twee of meer ondernemingen die op de datum van indiensttreding van de nieuwe werknemer voor wie de werkgever de doelgroepvermindering, bedoeld in deze onderafdeling, wenst toe te passen, een sociale band en een voorafgaandelijke socio-economische verwevenheid met elkaar hebben. De verwevenheid van de verschillende entiteiten is beperkt tot een periode van 12 maanden.]4
§ 2. [4 ...]4
§ 3. [4 ...]4
[1 § 3/1. [4 ...]4
§ 3/2. [4 ...]4]1
[3 § 3/3. [4 ...]4]3
§ 4. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat wordt verstaan onder leerlingen, dienstboden [4 , deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers]4.
----------
(1)<W 2013-12-26/09, art. 19, 052; Inwerkingtreding : 01-01-2014>
(2)<W 2015-07-20/13, art. 18, 062; Inwerkingtreding : 01-09-2015>
(3)<W 2015-12-26/04, art. 15, 065; Inwerkingtreding : 01-01-2016>
(4)<W 2021-12-27/01, art. 126, 098; Inwerkingtreding : 01-01-2022>
```

### programme-act-2006-12-27 p-0a435abcce8474a14871713b (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 175. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK XI. - Onderwerping van het enkel vertrekvakantiegeld aan de gewone socialezekerheidsbijdragen.
Afdeling 1. - Wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
```

### programme-act-2006-12-27 p-ae015b05e67ae1587cd732cb (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 176. In de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, zoals laatst gewijzigd bij de wet van 28 juli 2006, wordt een artikel 23bis ingevoegd, luidende :
" Art. 23bis. - � 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1� bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, geco�rdineerd op 28 juni 1971;
2� vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3� enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4� dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
� 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Wanner de bij voormelde wet van 24 juli 1987 bedoelde bediende zijn vakantie neemt, wordt het normaal loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.
� 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
� 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers geco�rdineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1� het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2� het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, � 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
� 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in � 1, 4�, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
� 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen. ".
Afdeling 2. - Wijziging van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
```

### programme-act-2006-12-27 p-25bc857620e632a8490f3651 (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 177. Artikel 41 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers, vervangen bij het koninklijk besluit van 22 juni 2004 en gewijzigd bij het koninklijk besluit van 14 februari 2006, wordt aangevuld als volgt :
" 17� de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden. "
```

### programme-act-2006-12-27 p-685753d800d434167cdc1872 (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 186. De Koning kan de bepalingen van artikelen 183 en 185 wijzigen, aanvullen en opheffen.
```

### programme-act-2006-12-27 p-d9fdfc4e1925d1945ef5e028 (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 187. Dit hoofdstuk treedt in werking op 1 januari 2007 voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft.
HOOFDSTUK XII. - Wetenschappelijk onderzoek.
```

### programme-act-2006-12-27 p-2a2d0363ae77470bf744394d (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 188. In de zin van dit hoofdstuk, wordt verstaan onder :
1� " werkgevers actief in de sector van het fundamenteel onderzoek " : le Fonds national de la recherche scientifique (FNRS), het Fonds voor Wetenschappelijk Onderzoek - Vlaanderen (FWO);
2� " werknemers " : de onderzoekers in dienst genomen om fundamenteel onderzoek te doen. De onderzoekers moeten de begunstigde zijn van een mandaat van doctorandus of post-doctorandus;
3� " fundamenteel onderzoek " : een activiteit die het verleggen van de wetenschappelijke en technische kennis zonder industri�le of commerci�le doelstellingen beoogt.
```

### social-security-principles-act-1981 p-5bf438201134e4bdd5e648fc (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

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
Dossiernummer : 1981062902
Naar boven
Naar boven
```

### social-security-principles-act-1981 p-ef22a1323e68ee2b45c96faf (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Titel
1981001048
29 JUNI 1981. - Wet houdende de algemene beginselen van de sociale zekerheid voor werknemers. (NOTA : Raadpleging van vroegere versies vanaf 13-04-1984 en tekstbijwerking tot 01-06-2026)
Bron: Sociale Voorzorg
Publicatie: 2 juli 1981
Nummer: 1981001048
bladzijde: 8575
Dossiernummer: 1981-06-29/02
Inwerkingtreding :
1 juli 1981 (ART. 26) (ART. 35 - ART. 37)
1 januari 1982 (ART. 23) (ART. 38)
11 augustus 1996 (ART. 22) (ART. 29)
onbepaald (ART. (41))
Deze tekst wijzigt de volgende tekst:
1983021212
153 gearchiveerde versies
502 uitvoeringbesluiten
```

### social-security-principles-act-1981 p-6a856e865636f15bfbaa0f8c (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Inhoudstafel
HOOFDSTUK I. - Begripsbepalingen en toepassingsgebied.
```

### social-security-principles-act-1981 p-d48fdc9b893a024b32ece90c (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 23.De sociale zekerheidsbijdragen worden berekend op basis van het loon van de werknemer.
Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij een in Ministerraad overlegd besluit, verruimen of beperken. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het in artikel 38, § 3novies, bepaalde bedrag.) <W 2008-07-24/35, art. 165, 080; Inwerkingtreding : 01-01-2008>
[3 Het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]3
[4 De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever, kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover hij beschikt.]1
Bij wet kan het loon echter voor het geheel van de sociale zekerheid of voor één of meer regelingen ervan of voor bepaalde categorieën van werknemers worden aangepast door toepassing van een coëfficiënt, die rekening houdt met het belang van de factor arbeid in het geheel van de produktiekosten. Het loon kan ook geheel of gedeeltelijk worden vervangen door een andere basis van berekening op grond van de aangewende produktiefaktoren in de onderneming of de resultaten ervan.
(De bijdragen bedoeld in artikel 38, § 2, 1° tot 4° en [2 § 3, 1° of 2° of 3°]2 worden met het oog op de verdeling onder de regelingen en takken bedoeld in artikel 21, § 2 samengevoegd tot een globale bijdrage, met uitzondering van de patronale sociale zekerheidsbijdragen [6 , met uitzondering van de patronale sociale zekerheidsbijdragen, berekend op het tweede deel van de vergoeding bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]6. (...).) <KB 1997-08-08/42, art. 7, 037; Inwerkingtreding : 01-07-1997> <W 2002-12-24/31, art. 217, 059; Inwerkingtreding : 01-01-2005>
----------
(1)<W 2009-12-23/04, art. 65, 087; Inwerkingtreding : 01-01-2010>
(2)<W 2014-04-25/77, art. 50, 106; Inwerkingtreding : 01-01-2015>
(3)<W 2015-11-16/05, art. 15, 113; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 21, 128; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 21, 132; Inwerkingtreding : 01-03-2019>
(6)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-98d4334e48577c8559e3f01d (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 23bis.<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1° bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971;
2° vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3° enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4° dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
§ 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan [1 1° de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;
3° de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten, ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de bedienden bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de bedienden tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
7° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn onder de voorwaarden van het koninklijk besluit van 2 april 1998 tot uitvoering van artikel 33 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.]1
[1 Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.]1
§ 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1° het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2° het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, § 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers [1 die vallen onder de uitzonderingen vermeld in paragraaf 2]1.
§ 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in § 1, 4°, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
§ 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen.
```

### social-security-principles-act-1981 p-60fb0cad2dc58da9692e1136 (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
----------
(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-ae364cf33bc4d22f12bb500e (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8; excerpt; retrieve the complete passage with source.passages)

```text
Art. 24.<KB 1997-08-08/42, art. 8, 037; Inwerkingtreding : 01-07-1997> § 1. De opbrengst van de geglobaliseerde geldmiddelen, bedoeld in artikel 22, § 2, a) wordt, na voorafneming van de bestuurskosten van de Rijksdienst voor Sociale Zekerheid, met inbegrip van de leningslasten, verdeeld onder de regelingen en takken van het Globaal Beheer, opgesomd in artikel 21, § 2. Deze verdeling gebeurt op basis van de te financieren thesauriebehoeften van de hiervoor bedoelde regelingen en takken. Het bedrag van de te financieren thesauriebehoeften van deze regelingen en takken is gelijk aan het verschil op thesauriebasis tussen de uitgaven - lopende en kapitaalsverrichtingen met uitsluiting van de beleggingsverrichtingen - en de eigen inkomsten, bedoeld in artikel 22, § 2, b).
[2 Wanneer een deel of het geheel van een tak wordt onttrokken aan het toepassingsgebied van het globaal beheer, worden de te financieren behoeften overeenkomend met de rechten waarvan de betaling op vervaldag komt na de datum van de onttrekking, maar die krachtens de geldende boekhoudregels geboekt worden in de resultatenrekening van het jaar dat de onttrekking voorafgaat, in rekening gebracht om de te financieren behoeften van het jaar dat de onttrekking voorafgaat te bepalen.]2
(§ 1bis. Vanaf het boekjaar 2008, in afwijking van de bepalingen van § 1, onverminderd de dekking van de behoeften van de dagelijkse thesaurie, is het gedeelte van de geglobaliseerde geldmiddelen verschuldigd voor de financiering van de verplichte verzekering voor geneeskundige verzorging, voor het boekjaar, beperkt overeenkomstig de bepalingen van deze paragraaf.
Het bedrag verschuldigd voor een boekjaar N krachtens deze beperking is gelijk aan het bedrag verschuldigd, overeenkomstig deze paragraaf, voor het voorgaande boekjaar N-1, waarop het percentage van de stijging van de beschikbare effectieve inkomsten uit bijdragen tussen het boekjaar N-1 en het boekjaar N-2 wordt toegepast. Het boekjaar N is het lopende boekjaar, het boekjaar N-1 is het voorgaande boekjaar en het boekjaar N-2 is het boekjaar dat aan N-1 voorafgaat.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een gedeelte van het bedrag verschuldigd krachtens het vorige lid neutraliseren. De neutralisatie heeft tot doel de weerslag op het stijgingspercentage van de beschikbare effectieve inkomsten uit bijdragen van beslissingen genomen door de federale overheid en die hogere inkomsten uit bijdragen voor de financiering van nieuwe initiatieven beogen, teniet te doen.
De Koning kan ook bij een besluit vastgesteld na overleg in de Ministerraad het stijgingspercentage van de beschikbare effectieve inkomsten uit bijdragen voor de berekening van het in het tweede lid bedoelde bedrag corrigeren, en dit enkel met als doel de negatieve weerslag van een beleidswijziging op voormeld stijgingspercentage van de sociale bijdragen te beperken of te neutraliseren. Deze correctie kan bovendien slechts worden toegepast indien de weerslag van de beleidswijziging op de financiering van het globaal beheer volledig en bruto gecompenseerd werd.
Voor de toepassing van deze paragraaf zijn de beschikbare effectieve inkomsten uit bijdragen van een boekjaar de som van de volgende beschikbare effectieve opbrengsten van bijdragen :
- de opbrengst van de globale bijdrage bedoeld in artikel 23, vierde lid, en in artikel 1, § 5 van de wet van 1 augustus 1985 houdende sociale bepalingen, en in artikel 3, § 6 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij;
- de opbrengst van de bijdrage bedoeld in artikel 38, § 3, eerste lid, 9° en in artikel 3, § 3, eerste lid, 7°, van de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij;
- de opbrengst van de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis;
- de opbrengst van de bijzondere bijdrage bedoeld in artikel 38, § 3ter en in artikel 3, § 3ter van de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij;
- de opbrengst van de bijzondere bijdrage voor de sociale zekerheid, bedoeld in artikel 106 tot en met 112 van de wet van 30 maart 1994 houdende sociale bepalingen;
- de opbrengst van de bijzondere bijdrage ten laste van de werkgever op het conventioneel brugpensioen, bedoeld in artikel 141 van de wet van 29 december 1990 houdende sociale bepalingen;
- de opbrengst van de bijzondere compenserende maandelijkse werkgeversbijdrage, bedoeld in artikel 11 van de wet van 3 april 1995 houdende maatregelen tot bevordering van de tewerkstelling;
- de opbrengst van de bijzondere bijdrage bedoeld in artikel 2 van het koninklijk besluit van 27 november 1996 tot instelling van een bijzondere werkgeversbijdrage ter financiering van het stelsel van de tijdelijke werkloosheid en de anciënniteitstoeslag voor oudere werklozen, in toepassing van artikel 3, § 1, 4° van de wet van 26 juli 1996 strekkende tot realisatie van de budgettaire voorwaarden tot deelname van België aan de Europese Economische en Monetaire Unie;
- de opbrengst van de solidariteitsbijdrage voor het persoonlijk gebruik van een door de werkgever ter beschikking gesteld voertuig, bedoeld in artikel 38, § 3quater;
- de opbrengst van de solidariteitsbijdrage voor de tewerkstelling van studenten die niet onderworpen zijn aan het stelsel van sociale zekerheid van de werknemers, bedoeld in artikel 1 van het koninklijk besluit van 23 december 1996 houdende maatregelen met het oog op de invoering van een solidariteitsbijdrage op de tewerkstelling van studenten die niet onderworpen zijn aan het stelsel van sociale zekerheid van de werknemers;
[15 - de opbrengst van de solidariteitsbijdrage voor de tewerkstelling van werknemers die niet onderworpen zijn aan de sociale zekerheid voor werknemers, krachtens artikel 17sexies van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de b
[... 720 more characters]
```

### annual-holidays-royal-decree-1967 p-b7ee548cc312a08296f8ac7e (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 45. Behalve in de gevallen bedoeld bij de artikelen 46 en 47, betaalt de werkgever aan zijn bediende (of aan zijn leerling-bediende) : <KB 1995-05-15/48, art. 7, 019; Inwerkingtreding : 10-12-1995>
op de gewone datum het deel van het vakantiegeld beoogd bij artikel 38, 1°, en/of met de andere commissiegelden der maand waarin de hoofdvakantie ingaat, het deel bedoeld bij artikel 39, eerste lid;
wanneer de hoofdvakantie wordt verleend, het deel van het vakantiegeld bedoeld bij artikel 38, 2°, (en/of artikel 39, derde lid.) <KB 1993-12-23/46, art. 2, 017; Inwerkingtreding : 20-05-1990>
```

### annual-holidays-royal-decree-1967 p-774c94e04414badb26e18144 (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 46.<W 2006-12-27/30, art. 179, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
[6 § 1/1. Voor de betaalde voetbalspelers die gebonden zijn door een arbeidsovereenkomst volgens de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars wordt het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld als volgt berekend:
1° Het enkel vertrekvakantiegeld is gelijk aan de helft van:
- Voor het vast gedeelte van de wedde: per werkelijk gepresteerde of ermee gelijkgestelde maand in de loop van het vakantiejaar bij de huidige werkgever een toeslag gelijk aan 1/12 van 100 pct. van de normaal verdiende vaste brutowedde van de maand van vertrek;
- Voor het veranderlijk gedeelte van de wedde: per gepresteerde of daarmee gelijkgestelde maand tijdens het vakantiejaar bij de huidige werkgever een toeslag van 1/12 van de volledige contractuele of overeengekomen bruto winstpremie van de eerste ploeg in de Belgische nationale competitie van toepassing op de eerste competitiewedstrijd van het nieuwe seizoen in het vakantiedienstjaar, ongeacht het feit of de speler effectief aan deze wedstrijd heeft deelgenomen. In geval de betaalde voetbalspeler op dat ogenblik niet in dienst was van de huidige werkgever dient de berekening te gebeuren op de eerste normale verschuldigde winstpremie.
Het enkel vertrekvakantiegeld bedraagt echter minimum 1/12 van het minimumloon voor betaalde voetbalspelers.
In geval van onvolledige prestaties tijdens een maand gebeurt de berekening pro rata de werkelijke gepresteerde of gelijkgestelde dagen in de loop van die maand.
2° Het bedrag van het dubbel vertrekvakantiegeld is gelijk aan het bedrag van het enkel vertrekvakantiegeld.]6
§ 2. In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1° de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2° de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;
3° de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4° de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5° in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
[3 6° de brutobedragen van het uitbetaald aanvullend vakantiegeld;
7° het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;]3
[7 8° het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;]7
[8 9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.]8
```

### annual-holidays-royal-decree-1967 p-bd9b0845db93614fff882821 (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
§ 3. [5 Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden.
De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen. Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.
De werkgever betaalt eveneens met de uitbetaling van de maand december van het vakantiejaar, het dubbel vakantiegeld. Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.]5
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt.
[1 De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis [2 en op de maatregelen inzake arbeidsduurvermindering zoals [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4.]2]1
----------
(1)<KB 2009-12-30/06, art. 9, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2012-03-04/15, art. 3, 047; Inwerkingtreding : 01-02-2011>
(3)<KB 2012-06-19/03, art. 3, 048; Inwerkingtreding : 01-04-2012>
(4)<KB 2013-08-30/31, art. 7, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>
(6)<KB 2022-11-23/02, art. 1, 062; Inwerkingtreding : 01-01-2022; Opheffing : 01-01-2023>
(7)<KB 2023-02-08/08, art. 3, 063; Inwerkingtreding : 01-01-2023>
(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>
```

### programme-act-2023-12-22 p-c4ef53d2a8c759701a341dd7 (cited by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 67. In artikel 17ter van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009 en laatst gewijzigd bij de wet van 1 juli 2016, worden de volgende wijzigingen aangebracht:
1° in het derde lid wordt de tweede zin aangevuld met de woorden "of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend aan de betrokken vennootschap";
2° het vierde lid wordt vervangen als volgt:
"De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren uiterlijk binnen een termijn van twaalf maanden na:
- de effectieve aansluiting bij een sociale verzekeringsfonds voor zelfstandigen in de gevallen bedoeld in artikel 17bis, § 1, 1° ;
- de kennisname van het feit door het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, voor wat betreft de gevallen bedoeld in artikel 17bis, § 1, 2° en 3° en § 1bis;
- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of 1quinquies.";
3° tussen het vijfde en het zesde lid worden de volgende leden ingevoegd, luidende:
"In geval van een sanctie bedoeld in artikel 17bis, § 1, 1°, 2° en 3°, is het sociaal verzekeringsfonds waarbij de zelfstandige aangesloten is of was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1bis, is het sociaal verzekeringsfonds waarbij de betrokkene fictief aangesloten was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1ter, is het sociaal verzekeringsfonds waarbij de vennootschap, in toepassing van artikel 89, § 1, van de wet van 30 december 1992 houdende sociale en diverse bepalingen aangesloten is, op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quater, is het sociaal verzekeringsfonds waarbij de zelfstandige aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt, of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt, of het laatst aangesloten was, bevoegd.".
```

### programme-act-2023-12-22 p-8e9d9e45ea7351d0d4b4997a (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 68. In artikel 17quater, eerste lid, van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009, worden de woorden "of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend de betrokken vennootschap" ingevoegd tussen de woorden "de zelfstandige" en de woorden "die de beslissing".
```

### rsvz-withholding p-5f368046fac871b02eed15f9 (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Webservice Inhoudingsplicht
Wil je de beslissingen over de inhoudingsplicht voor sociale schulden voor een reeks ondernemingen nagaan? Dan bestaat er een beveiligde webservice Billretainment. Met die webservice kan je ook de betalingen voorbereiden als er een inhouding op een factuur van toepassing is.
Meer informatie?
Mail dan naar mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### rsvz-withholding p-cad576cd9653848a9dc1675c (cited by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Zijn er sancties als je de inhoudingsplicht niet naleeft?
Het RSVZ staat in voor het toezicht op de naleving van deze nieuwe verplichting.
Bij niet-naleving van de inhoudingsplicht, kan een administratieve geldboete van een bedrag dat gelijk is aan 15% van het totaalbedrag van de factuur opgelegd worden aan de opdrachtgever, aannemer of onderaannemer die de inhouding niet heeft toegepast op de factuur, met een plafond van 10.578,23 euro voor 2026 (jaarlijks te indexeren).
Deze boete kan er voor zorgen dat je onderneming in het rood verschijnt op de website www.checkinhoudingsplicht.be.
```

### rsvz-withholding p-58f81968a90bdee165ffc20f (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Wat moet ik doen als mijn medecontractant al sociale schulden heeft bij de RSZ en/of fiscale schulden bij de FOD Financiën?
Een onderneming kan niet als schuldenaar van sociale schulden in het sociaal statuut van de zelfstandigen aangeduid worden, indien zij al gelijktijdig is aangeduid als schuldenaar van sociale schulden ten aanzien van de RSZ en/of de fondsen (PDOK/FBZB) en fiscale schulden bij de FOD Financiën.
Als er al een inhoudingsplicht verschuldigd is bij de RSZ en bij de FOD Financiën, dan zal de inhoudingsplicht in het sociaal statuut van de zelfstandigen niet toegepast worden. Je kan in dat geval het ingehouden bedrag van de factuur enkel overmaken aan de RSZ en aan de FOD Financiën.
Opgelet! Als je medecontractant niet langer in het rood verschijnt voor de inhoudingsplicht bij de RSZ en/of bij de FOD FIN, dan kan de inhoudingsplicht in het sociaal statuut van de zelfstandigen worden geactiveerd.
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### royal-decree-38-1967 p-c287c94742d6a704410f9234 (cited by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
§ 4. De sanctie bedoeld in § 1, 2° en 3°, is niet van toepassing op de zelfstandigen die tegelijk een
vervangingsinkomen ontvangen en die ten gevolge van deze genoemde feiten tijdelijk het recht op dit
vervangingsinkomen verliezen of om die reden aan een andere administratieve of strafrechtelijke sanctie
onderworpen zijn.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 87, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 42, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-08-10/03, art. 20, 064; Inwerkingtreding : 28-08-2015>
(4)<W 2016-07-01/01, art. 14, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2025-07-18/06, art. 240, 099; Inwerkingtreding : 01-10-2025>
```

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### royal-decree-38-1967 p-c86bfa37bb258569bb146e84 (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
artikel 17bis, § 1bis of artikel 17bis, § 1ter.]6
De erkende sociale verzekeringskassen voor zelfstandigen worden belast met de inning en de invordering van
de administratieve geldboete.
[5 In geval van een sanctie bedoeld in artikel 17bis, § 1, 1°, 2° en 3°, is het sociaal verzekeringsfonds waarbij de
zelfstandige aangesloten is of was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1bis, is het sociaal verzekeringsfonds waarbij de betrokkene
fictief aangesloten was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1ter, is het sociaal verzekeringsfonds waarbij de
vennootschap, in toepassing van artikel 89, § 1, van de wet van 30 december 1992 houdende sociale en diverse
bepalingen aangesloten is, op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt
of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quater, is het sociaal verzekeringsfonds waarbij de
zelfstandige aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt,
of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de
opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete
betekend wordt, of het laatst aangesloten was, bevoegd.]5
[2 In de gevallen bedoeld in het artikel 17bis, § 1bis, [3 wordt het bedrag van de ten onrechte betaalde bijdragen
door het betrokken fonds aangewend, na aftrek van de bedragen bijkomend ontvangen]3 voor beheerskosten,
voor de betaling van de boete die door de betrokken persoon verschuldigd is.]2
```

### royal-decree-38-1967 p-c9843e905de211d1e55aaaf6 (cited by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
[4 Vanaf de datum waarop het fonds een administratieve geldboete vordert, wordt elke daaropvolgende
betaling, in afwijking van de artikelen 1253 en 1256 van het Burgerlijk Wetboek, prioritair door het betrokken
fonds aangewend voor de betaling van die administratieve geldboete.]4
Voor wat betreft de inning en de invordering ervan worden deze administratieve geldboeten gelijkgesteld met
verschuldigde sociale bijdragen.]1
----------
Pagina 19 van 38 Copyright Belgisch S taatsblad 09-06-2026
(1)<Ingevoegd bij W 2009-12-23/04, art. 88, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 43, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-12-16/28, art. 5, 067; Inwerkingtreding : 18-01-2016>
(4)<W 2016-07-01/01, art. 15, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 67, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2026-05-30/01, art. 143, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-6f73017ee65383cf65a7c6d6 (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 17quater.[1 De zelfstandige [2 of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies,
desgevallend de betrokken vennootschap]2 die de beslissing, waarbij de administratieve geldboete wordt
opgelegd, betwist, kan op straffe van verval binnen een termijn van twee maanden vanaf de kennisgeving van de
beslissing, bij wege van een verzoekschrift beroep instellen bij de arbeidsrechtbank. Dit beroep schorst de
uitvoering van de beslissing waarbij de administratieve geldboete wordt opgelegd.
De bepaling van het eerste lid wordt vermeld in de beslissing waarbij de administratieve geldboete wordt
opgelegd.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 89, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2023-12-22/06, art. 68, 098; Inwerkingtreding : 01-07-2024>
```

### programme-act-1989-12-22 p-8fc8e1160c2896f9b32e7a4c (context by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 156/1. [1 De werkgever die de bepalingen van de artikelen 153 of 154 niet naleeft voor een deeltijdse werknemer met behoud van rechten die een inkomensgarantie-uitkering geniet, is een responsabiliseringsbijdrage verschuldigd van 25 euro per deeltijdse werknemer met behoud van rechten die een inkomensgarantie-uitkering geniet per maand tijdens dewelke deze verplichting niet nageleefd werd. Deze responsabiliseringsbijdrage is voor de RSZ-Globaal Beheer van de werknemers.
Deze responsabiliseringsbijdrage is verschuldigd vanaf de maand waarin voor het eerst het niet aanbieden of het niet bezorgen, bij voorrang, van beschikbare bijkomende uren, werd vastgesteld.
Deze responsabiliseringsbijdrage is verschuldigd totdat de werkgever bijkomende beschikbare uren heeft aangeboden of bezorgd, bij voorrang aan de deeltijdse werknemer die daartoe een aanvraag heeft ingediend conform artikel 153.
Deze responsabiliseringsbijdrage is niet verschuldigd wanneer er gedurende een jaar, te rekenen vanaf de eerste aanvraag tot het bekomen van de inkomensgarantieuitkering door de betrokken deeltijdse werknemer met behoud van rechten, geen bijkomende uren beschikbaar waren in dezelfde functie als uitgeoefend door de betrokken deeltijdse werknemer met behoud van rechten.
De responsabiliseringsbijdrage is ook niet verschuldigd door de werkgevers die bijkomende uren hebben gegeven aan een andere werknemer door het feit dat het gaat om uren die betrekking hebben op prestaties tijdens dezelfde tijdblokken als de prestaties geleverd door de betrokken deeltijdse werknemer met behoud van rechten.
De Koning kan de voorwaarden en de nadere regels voor de vaststelling en de betaling van deze responsabiliseringsbijdrage bepalen.
De bepalingen van de algemene regeling van de sociale zekerheid der werknemers, als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en in de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.
Deze bepaling is van toepassing op de arbeidsovereenkomsten die afgesloten worden vanaf 1 januari 2018.]1
----------
(1)<Ingevoegd bij W 2017-12-25/01, art. 68, 029; Inwerkingtreding : 01-01-2018>
Afdeling 2. - Toezicht op de prestaties van de deeltijdse werknemers.
Onderafdeling 1. - Bekendmaking van de werkroosters van de deeltijdse werknemers.
```

### programme-act-1989-12-22 p-a2214e8810700ba60336c21a (cited by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 157.Een afschrift van de arbeidsovereenkomst van de deeltijdse werknemer, schriftelijk vastgesteld overeenkomstig artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, of een uittreksel van die arbeidsovereenkomst met de werkroosters en met de identiteit van de deeltijdse werknemer waarop deze van toepassing zijn, alsmede zijn handtekening en die van de werkgever, moet worden bewaard [1 , hetzij in papieren vorm, hetzij in elektronische vorm,]1 op de plaats waar het arbeidsreglement kan geraadpleegd worden met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. (De Koning kan in andere gelijkwaardige modaliteiten voorzien). <W 1996-07-26/32, art. 43, 012; Inwerkingtreding : onbepaald >
[2 Het eerste lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24, § 1, eerste lid, van de programmawet van 26 december 2022, op voorwaarde dat de gegevens bedoeld in het eerste lid, zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid, bedoeld in artikel 24, § 2, van voormelde wet en dat het afschrift van de arbeidsovereenkomst van de deeltijdse werknemer of het uittreksel van deze arbeidsovereenkomst, bedoeld in het eerste lid, bij controle onverwijld in elektronische vorm aan de sociale inspecteurs kan worden voorgelegd.]2
----------
(1)<W 2017-03-05/03, art. 58, 028; Inwerkingtreding : 01-10-2017>
(2)<W 2022-12-26/01, art. 43, 031; Inwerkingtreding : 01-01-2024>
```

### programme-act-1989-12-22 p-bcc93b11c789c17dbe682c18 (cited by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 158.[1 Wanneer de arbeidsregeling van de deeltijdse werknemer georganiseerd is volgens een cyclus die over meer dan een week is gespreid, moet op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint.
Onder "cyclus" moet worden verstaan de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt door de arbeidsovereenkomst van de deeltijdse werknemer, schriftelijk vastgesteld overeenkomstig artikel 11bis van voornoemde wet van 3 juli 1978.]1
Bij ontstentenis ervan moet de werkgever de bij artikel 159 geregelde verplichtingen naleven.
----------
(1)<W 2017-03-05/03, art. 59, 028; Inwerkingtreding : 01-10-2017>
```

### programme-act-1989-12-22 p-9c57d7855b9ae9b715355012 (cited by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 159.[1 Wanneer het werkrooster variabel is, in de zin van artikel 11bis, derde lid, van voornoemde wet van 3 juli 1978, worden de werknemers vooraf in kennis gesteld van hun werkroosters middels een schriftelijk en door de werkgever, zijn lasthebbers of aangestelden gedateerd bericht dat de individuele werkroosters bepaalt, op de wijze en binnen de termijn bepaald bij het arbeidsreglement, zoals opgelegd bij artikel 6, § 1, 1°, derde lid, van voornoemde wet van 8 april 1965.
[2 De werknemer die tewerkgesteld is op grond van een variabel werkrooster bedoeld in artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en die niet valt onder het toepassingsgebied van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, moet vooraf in kennis worden gesteld van zijn werkrooster middels een schriftelijk en door de werkgever, zijn lasthebbers of aangestelden gedateerd bericht dat het individuele werkrooster bepaalt. Dit bericht moet ten minste zeven werkdagen vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de werknemer. De termijn van zeven werkdagen kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan drie werkdagen. Het aldus door de werkgever ter kennis gebrachte werkrooster moet zich situeren binnen het door de werkgever voorafgaandelijk meegedeelde dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld en de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld.]2
Van zodra en zolang het werkrooster van kracht is, moet dit bericht met de individuele werkroosters of een afschrift ervan zich, hetzij in papieren vorm, hetzij in elektronische vorm, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voornoemde wet van 8 april 1965. Het moet gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop het werkrooster ophoudt van kracht te zijn.]1
[3 Het derde lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24, § 1, eerste lid, van de programmawet van 26 december 2022, op voorwaarde dat de gegevens bedoeld in het tweede lid zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid, bedoeld in 24, § 2, van dezelfde wet.]3
----------
(1)<W 2017-03-05/03, art. 60, 028; Inwerkingtreding : 01-10-2017>
(2)<W 2022-10-07/09, art. 26, 030; Inwerkingtreding : 10-11-2022>
(3)<W 2022-12-26/01, art. 44, 031; Inwerkingtreding : 01-01-2024>
```

### work-rules-act-1965 p-b849f16b65bd55ee87954a50 (context by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 5. Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorieën van werknemers en voor de verschillende afdelingen van de inrichting.
Afdeling 2. _ Inhoud.
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (cited by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Art. 6.(§ 1.) Het arbeidsreglement moet vermelden: <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
1° [8 hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur.]8
Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven.
[1 Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster, in de zin van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden vermeld :
a) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
b) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur; wanneer ook de deeltijdse arbeidsregeling variabel is, wordt bovendien de minimale en maximale wekelijkse arbeidsduur vermeld;
d) de wijze waarop en de termijn waarbinnen de deeltijdse werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters. Dit bericht bepaalt de individuele werkroosters en moet schriftelijk worden vastgesteld en gedateerd door de werkgever, zijn lasthebbers of aangestelden; het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers. De termijn van [5 zeven werkdagen]5 kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan [5 drie werkdagen]5.]1
(In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van :
a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd; <W 1994-12-21/31, art. 80, 008; Inwerkingtreding : 02-01-1995>
b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;
c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid.) <W 1985-01-22/30, art. 86, 003>
Wat de ondergrondse werken in de mijnen, graverijen en groeven betreft, wordt de vermelding van de aanvang en van de gewone arbeidsdag vervangen door de vermelding van de uren waarop het afdalen en het opstijgen van elke ploeg een aanvang respectievelijk een einde neemt.
Met betrekking tot de werknemers die in de lokalen van de onderneming slechts aanwezig zijn om er grondstoffen en alle andere voorwerpen of documenten betreffende hun arbeid te nemen of om er de opbrengst van hun arbeid of enig ander document dienaangaande te brengen wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;
(Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst die niet onder de toepassing valt van Hoofdstuk III, afdelingen 1 en 2, van de arbeidswet van 16 maart 1971 : de in voorkomend geval geldende variabele uurroosters met vermelding van de vastgestelde grenzen in dit verband en met verwijzing naar de betrokken teksten.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
2° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;
```

### work-rules-act-1965 p-b02ac756b6b83d0db22bbfa4 (context by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
3° de wijze, het tijdstip en de plaats van betaling van het loon;
4° a) [2 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijn waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]2
b) de dringende redenen die de verbreking van de overeenkomst door de ene of de andere partij zonder opzegging rechtvaardigen, onder voorbehoud van de beoordelingsbevoegdheid van de rechtbanken;) <W 2000-08-12/62, art. 197, 013; Inwerkingtreding : 10-09-2000>
5° de rechten en plichten van het toezichthoudend personeel;
6° de straffen, het bedrag en de bestemming van de geldboeten en de tekortkomingen die zij bestraffen;
7° het beroep dat openstaat voor de werknemers die een klacht in te dienen of een opmerking te maken hebben in verband met de hun betekende straffen of die deze laatste betwisten;
8° de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
9° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
10° (a) de duur van de jaarlijkse vakantie evenals de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake;
b) de data van de jaarlijkse collectieve vakantie;) <W 2000-08-12/62, art. 198, 013; Inwerkingtreding : 10-09-2000>
[6 c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;"]6
11° de namen van de leden van de ondernemingsraad;
12° de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
13° de namen van de leden van de syndicale afvaardiging;
14° de namen van de geneesheren, aangewezen buiten degenen die behoren tot een medische, farmaceutische of verplegingsdienst, tot wie de door een arbeidsongeval getroffene zich kan wenden, wanneer deze zijn verblijfplaats heeft buiten de streek waar de medische, farmaceutische en verplegingsdienst of de als vast erkende dokter gevestigd is;
15° het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers.
(16° [3 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]3
(17° de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie;) <W 2007-06-03/81, art. 24, 020; Inwerkingtreding : 02-08-2007>
[4 18° het door de werkgever geboden recht op opleiding of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die dit regelen;
19° de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt;]4
```

### fod-waso-part-time-variable-schedules p-52ecca9e0677d6d371398d39 (context by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Arbeidsovereenkomst
Om met zekerheid te kunnen vaststellen dat de arbeidsovereenkomst werd gesloten voor het verrichten van deeltijdse arbeid en welke de proportionele rechten zijn die eruit voortvloeien, moet de deeltijdse arbeidsovereenkomst voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
Bij toepassing van een variabel werkrooster moet dit geschrift de overeengekomen deeltijdse arbeidsregeling bevatten (d.w.z. uitdrukkelijk melding maken van hetzij de vaste wekelijkse arbeidsduur, hetzij de gemiddelde wekelijkse arbeidsduur en de referteperiode) en zal uit het contract tevens moeten blijken dat het een variabel werkrooster betreft dat wordt vastgesteld volgens de regels in het arbeidsreglement.
Ontbreekt het geschrift of voldoet het niet aan deze vereisten, dan zal de deeltijdse werknemer het uurrooster kunnen kiezen dat hem het meest gunstig is onder deze die in de onderneming worden toegepast.
```

### fod-waso-part-time-variable-schedules p-cd21a5fa7a2ac37c79e743db (cited by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Arbeidsreglement
Om de deeltijdse werknemers met een variabel werkrooster toe te laten zich vooraf een concreter beeld te vormen van hun mogelijke werkroosters, moet het arbeidsreglement een specifiek kader vastleggen voor de toepassing van variabele deeltijdse werkroosters. Dit kader heeft zowel betrekking op de grenzen van de variabiliteit, als op de voorwaarden voor het ter kennis brengen van de variabele werkroosters aan de betrokken deeltijdse werknemers.
Het arbeidsreglement moet voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster met name melding maken van:
het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
de minimale en maximale dagelijkse arbeidsduur en de minimale en maximale wekelijkse arbeidsduur als ook de deeltijdse arbeidsregeling variabel is;
de wijze waarop en de termijn waarbinnen de werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters.
De werkgevers en werknemers krijgen bijgevolg de mogelijkheid om de wijze en termijn van kennisgeving van de werkroosters af te stemmen op hun specifieke noden en kunnen daarbij gebruik maken van moderne technologieën, voor zover cumulatief aan de volgende voorwaarden is voldaan:
het moet om een schriftelijk en gedateerd bericht gaan dat voor iedere werknemer afzonderlijk het werkrooster bepaalt;
het bericht met de werkroosters moet op betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de werknemers;
en dit minstens zeven werkdagen vooraf (behoudens wanneer deze termijn gewijzigd is via algemeen verbindend verklaarde collectieve arbeidsovereenkomst die een minimumtermijn van 3 werkdagen naleeft).
(!) Opgelet: In bepaalde situaties en voor bepaalde sectoren gelden er afwijkende regels en zal er daarbij dus rekening moeten worden gehouden met een andere minimale bekendmakingstermijn.
Dit kader voor de toepassing van variabele deeltijdse werkroosters moet worden onderscheiden van het kader van de gewone arbeidstijd dat in het arbeidsreglement kan worden opgenomen in de plaats van of naast de gewone (voltijdse) uurroosters. Ook wanneer het arbeidsreglement zo’n kader van de gewone arbeidstijd bevat, zal er bij toepassing van variabele deeltijdse werkroosters in de onderneming een specifiek kader voor de deeltijdse werknemers met een variabel werkrooster moeten worden opgenomen in het arbeidsreglement.
```

### fod-waso-part-time-variable-schedules p-4eda2cb0cd6dd4f0cd67202f (cited by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Bekendmaking van de variabele werkroosters
De werkroosters moeten worden bekendgemaakt om de deeltijdse werknemer in te lichten over de uit te voeren prestaties en een controle tegen misbruiken mogelijk te maken.
Net zoals voor een vast werkrooster, moet ook bij toepassing van een variabel werkrooster een kopie van de arbeidsovereenkomst van de deeltijdse werknemer of een uittreksel ervan met de werkroosters, zijn identiteit, zijn handtekening en die van de werkgever worden bewaard op de plaats waar het arbeidsreglement kan worden geraadpleegd. Dit afschrift of uittreksel kan zowel op papier, als elektronisch worden bewaard.
Vervolgens moet de deeltijdse werknemer met een variabel werkrooster vooraf worden ingelicht over de prestaties die hij moet verrichten. Het toepasselijke werkrooster dient meer bepaald ter kennis worden gebracht aan de betrokken deeltijdse werknemers door middel van een schriftelijke en gedateerde kennisgeving volgens de modaliteiten die worden vastgesteld in het arbeidsreglement.
Van zodra en zolang het werkrooster van kracht is, moet het bericht met de werkroosters of een afschrift ervan zich met het oog op de controle in papieren of elektronische vorm bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd. Nadien moet het gedurende een jaar worden bewaard.
```

### fod-waso-part-time-variable-schedules p-249f56800f0881ee0e68d495 (context by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Toezicht op de afwijkingen op de normale werkroosters
Om het toezicht op de deeltijdse prestaties door de sociale inspectie toe te laten, moeten de afwijkingen op het voorziene variabel werkrooster, d.w.z. het bekendgemaakte werkrooster, worden vastgesteld, hetzij via een betrouwbaar systeem van tijdopvolging, hetzij via de optekening in een document dat aan bepaalde voorwaarden voldoet.
Meer informatie over de maatregelen inzake het toezicht op de afwijkingen op de voorziene werkroosters van de deeltijdse werknemers is terug te vinden in de rubriek Toezicht op de prestaties van de deeltijdse werknemers.
```

### fod-waso-part-time-fixed-schedules p-0ba637a7074793a6abef6637 (context by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Arbeidsreglement
Bij toepassing van een vast werkrooster blijken de rechten en plichten van de deeltijdse werknemer in dit verband uit de deeltijdse arbeidsovereenkomst die melding moet maken van de overeengekomen deeltijdse arbeidsregeling en werkrooster. Vandaar dat het arbeidsreglement geen melding hoeft te maken van elk afzonderlijk vast deeltijds werkrooster dat in de onderneming wordt toegepast.
Dit betekent echter niet dat het arbeidsreglement geen enkel vast deeltijds werkrooster zal (moeten) bevatten.
Enerzijds is het niet verboden om vaste deeltijdse werkroosters in het arbeidsreglement te vermelden. Aangezien het arbeidsreglement naast de verplichte vermeldingen ook andere bepalingen mag bevatten waarover de werkgever en werknemer het eens zijn, is het mogelijk om vaste deeltijdse werkroosters in het arbeidsreglement op te nemen.
Anderzijds zal het arbeidsreglement melding moeten maken van welbepaalde vaste deeltijdse werkroosters. Dit is het geval voor de vaste werkroosters die zich niet volledig situeren binnen een voltijds uurrooster of het kader van de gewone arbeidstijd dat in het arbeidsreglement is opgenomen. Het is immers verboden om werknemers tewerk te stellen buiten de arbeidstijd vastgesteld in het arbeidsreglement.
Voorbeeld:
De voltijdse werknemers van een onderneming werken overeenkomstig het uurrooster dat in het arbeidsreglement is opgenomen van maandag tot en met donderdag van 8u-12u en van 13u-17u en op vrijdag van 9u-12u en van 13u-16u.
Indien een deeltijdse werknemer in deze onderneming steeds van maandag tot en met donderdag van 9u-12u en van 13-16u werkt, dan zal dit vast werkrooster niet afzonderlijk moeten worden opgenomen in het arbeidsreglement. Het vast deeltijds werkrooster situeert zich immers volledig binnen het voltijds uurrooster dat in het arbeidsreglement wordt vermeld.
Indien een deeltijdse werknemer in deze onderneming daarentegen niet enkel van maandag tot en met donderdag van 9u-12u en van 13-16u werkt, maar ook op zaterdag van 8u-12u, dan zal dit vast deeltijdse werkrooster wél in het arbeidsreglement moeten worden vermeld. Het voltijds uurrooster dat in het arbeidsreglement is vastgesteld voorziet immers geen prestaties op zaterdag.
```

### fod-waso-part-time-fixed-schedules p-aefbbaaee2308de6d372b663 (cited by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Bekendmaking van de vaste werkroosters
Om een zicht te krijgen op de normale prestaties van de deeltijdse werknemer met een vast werkrooster, moet een kopie van zijn deeltijdse arbeidsovereenkomst of een uittreksel ervan met de werkroosters, zijn identiteit, zijn handtekening en die van de werkgever worden bewaard op de plaats waar het arbeidsreglement kan worden geraadpleegd. Dit afschrift of uittreksel kan zowel op papier, als elektronisch worden bewaard.
Deze verplichting geldt zowel voor de vaste werkroosters met een vaste wekelijkse arbeidsduur, als voor de vaste werkroosters georganiseerd volgens een cyclus gespreid over meer dan een week.
Is de arbeidsregeling georganiseerd volgens een cyclus gespreid over meer dan een week, dan moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint. Zo niet, dient de werkgever de verplichtingen inzake de bekendmaking van de variabele werkroosters na te leven.
```

### fod-waso-part-time-fixed-schedules p-fa85b80f07ad349419c4bc99 (context by lk-f7c2908a-5cb4-44cf-9d7c-944567e369f5)

```text
Toezicht op de afwijkingen op de normale werkroosters
Om het toezicht op de deeltijdse prestaties door de sociale inspectie toe te laten, moeten de afwijkingen op het voorziene vast werkrooster : worden vastgesteld, hetzij via een betrouwbaar systeem van tijdopvolging, hetzij via de optekening in een document dat aan bepaalde voorwaarden voldoet.
Meer informatie over de maatregelen inzake het toezicht op de afwijkingen op de voorziene werkroosters van de deeltijdse werknemers is terug te vinden in de rubriek Toezicht op de prestaties van de deeltijdse werknemers.
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (context by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (cited by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (context by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### social-criminal-law-amendment-act-2026-03-16 p-fe518561b9b366156288bdec (context by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 59. In artikel 237 van hetzelfde Wetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "wetens en willens" vervangen door de woorden "opzettelijk".
HOOFDSTUK 7. - Wijziging van de programmawet van 26 december 2022
```

### social-criminal-law-amendment-act-2026-03-16 p-635972b9950236b8a8a65ea2 (cited by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 60. Artikel 38, tweede lid, van de programmawet van 26 december 2022, wordt vervangen als volgt:
"Elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats.".
HOOFDSTUK 8. - Wijzigingen van de wet van 3 mei 2024 houdende bepalingen betreffende sekswerk onder arbeidsovereenkomst
```

### social-criminal-law-amendment-act-2026-03-16 p-5e7e1850bf7d548cee05140b (context by lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07)

```text
Art. 61. In artikel 12 van de wet van 3 mei 2024 houdende bepalingen betreffende sekswerk onder arbeidsovereenkomst worden de woorden "artikel 433quater/1, eerste lid, eerste streepje," vervangen door de woorden "artikel 265, eerste lid, eerste streepje,".
```

