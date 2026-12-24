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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 }
]
```

## lk-06568953-81fa-433e-a50f-d0e96f0af424

- inputSha256: `72c11622ddbb64968148fa3afabf55feec1fe04cb553d789cd4246e76c7d535e`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (context), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-06568953-81fa-433e-a50f-d0e96f0af424","kind":"definition","title":"RSVZ withholding: which self-employed social debts count, and the indexed EUR 558.55 de minimis exclusion","actor":{"text":"Contractors and subcontractors whose self-employed social contribution position is assessed by RSVZ/INASTI under article 15/1.","evidenceIds":["e1"]},"action":{"text":"'Social debts' are due self-employed social contributions with accessories and administrative fines under Royal Decree no. 38, amounts owed as jointly liable under its article 15, paragraph 1, third paragraph, and the annual flat-rate company contribution under article 91 of the Law of 30 December 1992 with its increases and accessories.","evidenceIds":["e1"]},"exceptions":[{"text":"Not counted: amounts whose total does not exceed EUR 558.55; amounts not yet due when RSVZ checks; amounts covered by a correctly observed instalment plan with the social insurance fund or bailiff; amounts where the debtor already has both a debt under article 30bis or 30ter of the Law of 27 June 1969 and a debt under article 55 of the Code on amicable and forced recovery (the text joins them with \"en\").","evidenceIds":["e2"]}],"timing":[{"text":"The 'not yet due' exclusion is assessed at the moment RSVZ checks under paragraph 2.","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 558.55, linked to the index in article 14, paragraph 1, adjusted on 1 January each year.","evidenceIds":["e2"]},{"text":"The King may raise that amount by royal decree deliberated in the Council of Ministers up to a maximum of EUR 5,000.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Contradiction: the committee report's EUR 2,500 figure (lk-0b74a1da-3ade-4dc6-914c-f42eb924b493) is not in the enacted text. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5° (passages p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da) still excludes social debts whose sum does not exceed EUR 558.55, linked to the art. 14, § 1 index and adjusted each 1 January, and lets the King raise that amount to at most EUR 5,000. RSVZ guidance (rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd; rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) gives EUR 2,647.00 for 2026. The ratio 2,647/558.55 (about 4.739) equals the ratio of the 2026 fine cap 10,578.23 to the statutory 2,232.14, which suggests both guidance figures are the statutory base amounts times one index coefficient. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line); no royal decree using the King's power to raise the threshold was found in the archive. Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5°, last indent (passage p-598ed73ca5f65638c93131da) excludes the self-employed social debts 'voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 ... en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering'. The conjunction 'en' requires both a 30bis/30ter (social) debt and an art. 55 Recovery Code (tax) debt. Current force not certified. RSZ guidance on the 50% cap is in rsz-withholding-overview and rsz-withholding-faq-other (see lk-ca3582d9-7def-4827-9915-ddbf7c47c311).","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: two private-sector sources repeat the RSVZ guidance figure of EUR 2,647.00 for 2026: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) and securex-withholding-construction-cleaning-faq (p-85b28a80085a7b6b10d7bf4c, 'referentiejaar 2026'). They are commentary, not law, and carry less weight than the RSVZ guidance and the index computation recorded here; they confirm but do not establish the figure.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) lists as counted debts the due contributions with accessories, fines for not registering working partners and helpers in the KBO, fines for late and fictitious affiliation, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories. These match the categories in royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e), whose 'administratieve geldboeten zoals bedoeld in dit besluit' covers the KBO fines of art. 17bis, §§ 1ter-1quater. Its exclusions for an unexpired payment term, a correctly kept payment plan and a debtor also designated for RSZ and tax debts match § 1, 5° (p-598ed73ca5f65638c93131da). securex-withholding-construction-cleaning-faq (p-eae667f99d5893321037fcf8) adds that a company's joint liability for its active or helping partners' debts can be counted, which matches the 'hoofdelijke aansprakelijke' indent.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) lists amounts contested before a court as an exception to the RSVZ withholding and states the private-principal exception simply as 'de opdrachtgever is een particulier'. royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts, and § 7 (p-d12402609870d65fa559f543) excludes only a natural person having the works done exclusively for private purposes. DLPA is private commentary and does not add exceptions to the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (Liantis social insurance fund page; guidance, not law; p-ad29a8559e24bac338d3da2c) says a (sub)contractor shows red in 'Check Inhoudingsplicht' when its social debts exceed a set amount, EUR 2,647 in 2026. oeccbb-inasti-withholding-2026-10-26 (OECCBB article of 26 October 2026; guidance, not law; p-30d77c2f99fc61e4d60d94c2) cites INASTI for EUR 2,647 for reference year 2026, says the draft decree put to the General Management Committee for the social status of the self-employed (opinion 2024/03) expressed it as EUR 558.55 at index 142.75, a little over EUR 2,500 in 2024, and that the amount published for the year of payment applies rather than a recalculation from the index. Both match the RSVZ guidance and the index computation recorded above. OECCBB treats EUR 558.55 as a draft-decree figure that is not the normative basis, whereas the archived art. 15/1, § 1, 5° itself states EUR 558.55 (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the archived law text governs. Current force not certified.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-30d77c2f99fc61e4d60d94c2) puts EUR 558.55 at index 142.75 at a little over EUR 2,500 in 2024, which explains the committee report's EUR 2,500 as roughly the indexed value of the statutory EUR 558.55 at that time. The report and the enacted text may therefore state the same threshold at different index levels; the literal amounts still differ, as the contradiction line says.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338), citing INASTI, lists the counted debts as due contributions with principal and accessories, the administrative fines for not registering working partners and helpers in the KBO and for not withholding, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories, and says INASTI will take fines for late or fictitious affiliation and any costs into account only in a later phase. Excluded, though still owed to the fund: debts whose aggregate does not exceed EUR 2,647 (2026), amounts whose payment term has not expired, and amounts under a payment plan duly kept with the fund or the bailiff; introduction is phased, starting with the highest aggregated debts, so a co-contractor that is green now can be designated at a later update. liantis-rsvz-withholding (guidance; p-b1aa7e1fe726698981a2b1ab) lists unpaid contributions, administrative fines, amounts owed as jointly liable, the company contribution and surcharges. These fit royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da); the phasing by debt size and the deferral of affiliation fines are administrative choices with no archived legal basis.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) counts fines for late and fictitious affiliation now, whereas oeccbb-inasti-withholding-2026-10-26 (p-7cb872e1f76bcf256982e338) reports that INASTI will include them only in a later phase. Both are guidance; royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e) counts administrative fines under the decree without phasing, so neither source settles when RSVZ applies them in practice.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338) reports that INASTI's communication to enterprises adds debts under litigation before the courts to the excluded debts, while INASTI's reference page does not. DLPA's contested-debt exception therefore has an INASTI communication behind it, but still no basis in the archived art. 15/1, § 1, 5° (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the earlier contradiction line stands, now as a conflict between two INASTI texts as well as with the law text.","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-ea0c04345606c89efc2546b3) says a social debt mainly comprises unpaid self-employed contributions, certain administrative fines ('bepaalde administratieve geldboetes') and the annual company contribution; debts under a payment plan that is kept or under dispute before the courts do not count, and debts below 'de wettelijke drempel (2.647 euro voor 2026)' do not lead to withholding. The EUR 2,647 matches the index computation recorded above and the 'certain' fines fit the phased inclusion reported by OECCBB (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338). Current force not certified.","Contradiction: RSVZ's own press release (news-rsvz-withholding-2026-09-28 p-ea0c04345606c89efc2546b3; same text in rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) excludes debts under dispute before the courts, which is the INASTI communication to enterprises that OECCBB reports (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338), whereas royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts. The press release is guidance and does not add an exception to the law text; no archived legal text for the exclusion was found.","Cross-check 2026-12-09 (RSZ notice, undated, not law; rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0, footnote 6): RSZ also says the fines for late and false affiliation and any costs 'zullen in een latere fase worden behandeld'. Two administrations' guidance (RSVZ via OECCBB, and RSZ) now say 'later phase', against the DLPA commentary alone. This narrows the contradiction between guidance sources but does not settle it: art. 15/1, § 1, 5° counts administrative fines under the decree without phasing, and no text gives the date of the later phase.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: an outdated note on the wording of the exception was removed."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"5° sociale schulden:\n- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;\n- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;\n- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:\n- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;\n- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;\n- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;\n- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro."}]}
```

## lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a

- inputSha256: `04ea226390fb03cb0d2cf4d0ab450aa8b8b1c4b5640fa94df96760c65108dedd`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-9456c4936951d8bfa76902fd (context), social-penal-code-2010/p-e88ae434c4427dac8975636b (cited), social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-30f7408518c075f230eb2b24 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (cited), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-1bce43449a6eb63f8a16f497 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-2234b6e075b7b51a1fe55cc3 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a","kind":"prohibition","title":"Social Penal Code art. 233 §§ 2-3: intentionally failing to declare that one is no longer (fully) entitled to a social benefit is a level 3 offence, unless the institution already excluded the person","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"in paragraaf 2 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e24","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e27","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e28","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e29","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-2234b6e075b7b51a1fe55cc3","quote":"Dit artikel wijzigt artikel 233 van het Sociaal Straf-"},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-4e777d6e08874120257c81d8","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"},{"id":"e38","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e39","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"}],"actor":{"text":"Anyone receiving a social benefit, for example a worker receiving unemployment benefits.","evidenceIds":["e1","e2"]},"action":{"text":"Commits a level 3 offence by intentionally failing to declare that he is no longer, even partly, entitled to a social benefit, in order to keep it wrongly.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e18","e19","e20","e21","e22","e33","e34","e35","e36","e37"]}],"exceptions":[{"text":"§§ 1 and 2 do not apply to a social insured person whom the granting institution has already excluded from the benefit for those reasons and also excluded from entitlement for a set period.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"§ 3 was inserted with effect from 1 July 2024. Until 31 August 2026 the § 2 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e6","e7","e10","e11","e12","e23","e24"]},{"text":"For offences from 1 July 2024 to 31 August 2026 art. 101 applies as replaced by art. 45 of the Act of 15 May 2024, in force 1 July 2024, subject to the rule on the most favourable provision in the next claim: level 3 was a criminal fine of EUR 200 to 2,000 or an administrative fine of EUR 100 to 1,000, before surcharge. The Act of 16 March 2026 replaced that article. The wording of art. 101 before 1 July 2024 is not archived, so the amounts for earlier offences are UNKNOWN here; § 3 of art. 233 also dates from 1 July 2024.","evidenceIds":["e13","e14","e39","e38"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e25","e26","e22","e31","e32"]}],"quantities":[{"text":"Level 3 fines: criminal EUR 1,600-16,000 or administrative EUR 800-8,000 (probation, community service or benefit-based fines are alternatives).","evidenceIds":["e8","e9"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts from 1 July 2024 to 31 January 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e15","e16","e17","e27","e28","e29","e30","e38"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-e88ae434c4427dac8975636b). Context passages: p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","The archived Act of 15 May 2024 delays only art. 101/1 (art. 138); art. 101 itself follows the general start of 1 July 2024 in the Justel header.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the earlier amounts and the factor 8 now start on 1 July 2024, and the rule on the most favourable provision is named."]}
```

## lk-285fa024-8cda-420a-af41-42a764199370

- inputSha256: `4e6153403316ed995e4984ab870f465bc30a432575232d7c143c1b22bc1eb1c5`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-7b0d5fd79f5cf80f1d7f60d0 (context), civil-code-book-7-act-2026/p-5d007007a379f99b36dc1eac (cited), civil-code-book-7-act-2026/p-19362ad67a902b1805972439 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-book-7-act-2026/p-cb6141fe96a7257d486fdc6a (context), civil-code-book-7-act-2026/p-1b35cec6ae35d9c988f066a9 (cited), civil-code-book-7-act-2026/p-8a747b8d9707845449cb1048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-285fa024-8cda-420a-af41-42a764199370","kind":"deadline","title":"Civil Code Book 7, from 1 September 2027: a consumer must notify a conformity defect in consumer goods within two months of finding it, unless a longer period was agreed","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Bij een conformiteitsgebrek van een consumptiegoed is de redelijke termijn bedoeld in artikel 7.2.33 twee maanden vanaf de dag waarop de consument het conformiteitsgebrek heeft vastgesteld, tenzij een langere kennisgevingstermijn is overeengekomen."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Bij een conformiteitsgebrek in een contract tot levering van een digitaal product vindt artikel 7.2.33, § 1, geen toepassing."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-1b35cec6ae35d9c988f066a9","quote":"De koper geeft de verkoper kennis van het conformiteitsgebrek binnen een redelijke termijn nadat hij het heeft ontdekt of behoorde te ontdekken."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-1b35cec6ae35d9c988f066a9","quote":"Als de koper binnen deze termijn geen kennisgeving doet, vervalt zijn recht om zich op het conformiteitsgebrek te beroepen."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-1b35cec6ae35d9c988f066a9","quote":"De verkoper kan zich niet beroepen op het verval van recht bedoeld in het tweede lid, indien hij het conformiteitsgebrek kende en hij dat conformiteitsgebrek niet aan de koper heeft bekendgemaakt."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Artikel 7.2.33, § 1, is van overeenkomstige toepassing op deze afdeling."}],"actor":{"text":"Consumer invoking a conformity defect in consumer goods.","evidenceIds":["e1"]},"action":{"text":"The reasonable notification period referred to in article 7.2.33 is two months from the consumer's detection of the defect, unless a longer period was agreed.","evidenceIds":["e1"]},"conditions":[{"text":"The period specifies the 'reasonable period' of art. 7.2.33 § 1, which applies by analogy to consumer sales: a buyer who does not notify within it loses the right to rely on the defect.","evidenceIds":["e7","e8","e10"]}],"exceptions":[{"text":"A longer notification period may be agreed.","evidenceIds":["e1"]},{"text":"Art. 7.2.33 § 1 does not apply to a conformity defect in a contract for the supply of a digital product.","evidenceIds":["e2"]},{"text":"The seller cannot rely on the loss of the right if he knew of the defect and did not disclose it to the buyer.","evidenceIds":["e9"]}],"timing":[{"text":"Applies from 1 September 2027: the Act enters into force on the first day of the twelfth month after the month of its publication (art. 50), and it was published on 23 September 2026. Book 7 then applies to legal acts and facts that take place after that date (art. 49, first paragraph).","evidenceIds":["e3","e4","e5"]},{"text":"Unless the parties agreed otherwise, the previous rules keep applying to the future effects of legal acts and facts from before that date, and to later legal acts and facts that relate to an obligation arising from an earlier legal act or fact, such as an earlier contract (art. 49, second paragraph).","evidenceIds":["e6"]}],"quantities":[{"text":"Two months from actual detection, unless longer period agreed.","evidenceIds":["e1"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. The commencement and the transitional rule are also recorded in lk-da6beb95-651e-4239-aba9-508160a27430 (art. 50) and lk-497125e0-792d-49f8-a72c-2a30b604658e (art. 49). Later amendments and the authentic Gazette text were not checked.","Read article 7.2.33 and the specific consumer regime together, including exceptions to forfeiture.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the date of application, the transitional rule and the general notification rule of art. 7.2.33 § 1 are now stated."]}
```

## lk-4421df67-6388-4c90-95e2-cfb3adb380be

- inputSha256: `907c8ce9bfeedd2f34696a56ea43fb9d0e52b20acb4ffab5b187a52fb9b4b5ac`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-08fd3f6067e56df769ad8ca4 (context), brussels-brudalex-2016/p-2a3d5502e353c6a8e3f4d0b6 (cited), brussels-brudalex-2016/p-d053e19d5764c719369389d9 (cited), brussels-brudalex-2016/p-e50e30cbadc796f4e7707316 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4421df67-6388-4c90-95e2-cfb3adb380be","kind":"obligation","title":"Brudalex arts. 2.4.3 and 2.4.4: every holder of waste portable, industrial or automotive batteries and accumulators hands them to a collector licensed for hazardous waste or brings them to a collection point set up by the producer (for portable batteries also by the municipal waste bodies)","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-2a3d5502e353c6a8e3f4d0b6","quote":"Art. 2.4.3. Elke houder van afgedankte draagbare batterijen en -accu's is ertoe gehouden om ze hetzij aan een inzamelaar, vergund voor de inzameling van gevaarlijk afvalstoffen af te geven, hetzij te brengen naar één van de inzamelpunten die hiertoe werden ingericht door de producent en de publiekrechtelijke rechtspersonen die territoriaal verantwoordelijk zijn voor het beheer van huishoudelijke afvalstoffen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-d053e19d5764c719369389d9","quote":"Iedere houder van afgedankte industriële of autobatterijen en -accu's moet deze afvalstoffen hetzij aan een voor de inzameling van gevaarlijke afvalstoffen vergunde inzamelaar afgeven, hetzij het brengen naar één van de inzamelpunten die de producent hiertoe heeft ingericht."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-d053e19d5764c719369389d9","quote":"De producent is verplicht afgedankte industriële batterijen en accu's, ongeacht hun chemische samenstelling en herkomst, die hem door de consumenten worden aangeboden, terug te nemen."}],"actor":{"text":"Every holder of waste portable, industrial or automotive batteries and accumulators in the Brussels-Capital Region, including a construction company with spent tool, machine or vehicle batteries.","evidenceIds":["e1","e2"]},"action":{"text":"Hand the waste batteries to a collector licensed for the collection of hazardous waste, or bring them to a collection point set up for that purpose.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Portable batteries: collection points set up by the producer and the public bodies responsible for household waste. Industrial or automotive batteries: collection points set up by the producer.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"The producer must take back waste industrial batteries offered to it by consumers, whatever their chemistry or origin. The text says 'consumers'; whether a company can use this route is not decided here.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, arts. 2.4.3 and 2.4.4. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","Regulation (EU) 2023/1542 on batteries applies in stages from 18 February 2024 and may have displaced parts of these rules. It is not archived and was not read; its effect on this rule is UNKNOWN.","Other producer, distributor and retailer take-back duties in the same articles are left out; the definitions of portable, industrial and automotive batteries are in art. 2.4.2.","Split on 23 December 2026 from lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a; this record states only the holder's duty to hand over waste batteries (arts. 2.4.3 and 2.4.4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a","evidenceIds":["e1"],"note":"Atomic successor: the holder's duty to hand over waste batteries (arts. 2.4.3 and 2.4.4)."}]}
```

## lk-466e3159-65c2-42ba-98e3-7bfc553d166a

- inputSha256: `19979fd3c3cc48a40a8636e379c74ec79feae2842677f5a854e54d8ef0e95833`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-2adfa98631eea0f9c49a610b (context), civil-code-book-7-act-2026/p-471ef16c342d590e9bf8c2af (cited), civil-code-book-7-act-2026/p-f83c490f687b0bcb32f8ecca (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-466e3159-65c2-42ba-98e3-7bfc553d166a","kind":"obligation","title":"Civil Code Book 7, from 1 September 2027: repair or replacement of an installed consumer good includes removing it and installing the repaired or replacement good, or paying those costs","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-471ef16c342d590e9bf8c2af","quote":"Wanneer een herstelling of een vervanging de verwijdering vereist van het consumptiegoed dat in overeenstemming met zijn aard en doel was geïnstalleerd voordat het conformiteitsgebrek aan het licht kwam, omvat de verbintenis tot herstelling of vervanging van het consumptiegoed de verwijdering van het niet-conforme consumptiegoed en de installatie van een vervangend of hersteld consumptiegoed of het betalen van de kosten van de verwijdering en installatie."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"Undertaking responsible for repair or replacement of a consumer good.","evidenceIds":["e1"]},"action":{"text":"Where necessary to remove a consumer good installed consistently with its nature and purpose before the defect emerged, repair or replacement includes removal and installation of the repaired or replacement good, or payment of those costs.","evidenceIds":["e1"]},"timing":[{"text":"Applies from 1 September 2027: the Act enters into force on the first day of the twelfth month after the month of its publication (art. 50), and it was published on 23 September 2026. Book 7 then applies to legal acts and facts that take place after that date (art. 49, first paragraph).","evidenceIds":["e2","e3","e4"]},{"text":"Unless the parties agreed otherwise, the previous rules keep applying to the future effects of legal acts and facts from before that date, and to later legal acts and facts that relate to an obligation arising from an earlier legal act or fact, such as an earlier contract (art. 49, second paragraph).","evidenceIds":["e5"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. The commencement and the transitional rule are also recorded in lk-da6beb95-651e-4239-aba9-508160a27430 (art. 50) and lk-497125e0-792d-49f8-a72c-2a30b604658e (art. 49). Later amendments and the authentic Gazette text were not checked.","The rule for contracts from before 1 September 2027 is recorded in lk-8be934ec-c61b-4500-b155-87346c701919 (old Civil Code, art. 1649quinquies).","Article 7.2.55 concerns consumer goods, not automatically every construction service or immovable work.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the date of application and the transitional rule are now stated."]}
```

## lk-4dc44abd-3c08-42b0-8132-5d2065b715b3

- inputSha256: `c9e0b6c33c65d9e70ae11f145834d80c35dcb49a7e0aee2f8c095d7704445553`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (context), construction-liability-insurance-act-2019/p-893d9d1ad9451b3191a4c9f1 (cited), construction-liability-insurance-act-2019/p-1bfecd6ae9e1585825b27295 (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4dc44abd-3c08-42b0-8132-5d2065b715b3","kind":"financial","title":"Professional insurance criminal fine for specified non-architect professionals","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-893d9d1ad9451b3191a4c9f1","quote":"De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro."},{"id":"e2","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1."},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e7","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e8","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e9","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e10","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e11","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"}],"actor":{"text":"Surveyor-expert, safety and health coordinator or other construction service provider within the provision.","evidenceIds":["e1"]},"action":{"text":"Infringements of the Act or its implementing decrees are punishable by a criminal fine; since the Criminal Code of 29 February 2024 took effect on 1 September 2026, that penalty is read as a level 1 penalty.","evidenceIds":["e1"]},"timing":[{"text":"Criminal Code Book I reading applies from 1 September 2026; for facts before that date the base fine is increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e2","e4","e6"]}],"quantities":[{"text":"Statutory base fine in article 15, section 5: EUR 26 to EUR 10,000.","evidenceIds":["e1"]},{"text":"For facts from 1 September 2026: the minimum and maximum fine are the special-law amounts multiplied by 8 (EUR 208 to EUR 80,000), and the court imposes no heavier penalty than the special law provides (Criminal Code, art. 78, § 1 and § 6). Art. 1, first paragraph, of the Act of 5 March 1952 then increases criminal fines imposed under the Criminal Code and special laws by '2,5 opdecimes'.","evidenceIds":["e1","e3","e5","e6","e7","e8","e9"]},{"text":"Arithmetic only: read as a factor 1.25, the surcharge brings EUR 208 to EUR 80,000 to EUR 260 to EUR 100,000, ten times the base fine. The explanatory memorandum of the bill (Chamber document 56 1373/001; a parliamentary document, not law) gives the multiplication by 8 and the factor 1.25; the Act states only the number of opdecimes.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-16: added the conversion by article 78, section 1, first paragraph, 9, and second paragraph, of the Criminal Code of 29 February 2024 (archived as criminal-code-book-1-introduction-act-2024-02-29, in force 1 September 2026 under article 38 of that Act) and the transitional rule for earlier facts. The Act of 5 March 1952 as amended by the Act of 16 March 2026 (from 1 September 2026) refers special laws without a penalty level to article 78, section 1, second paragraph; its first paragraph adds the 2.5 surcharges on top of the amounts multiplied by 8, as the explanatory memorandum confirms, and the surcharge rate for earlier facts must be read in the version in force at the time of the facts. The settlement sum under article 15, section 4, is capped at the maximum criminal fine increased by the surcharges, at tariffs set by royal decree (not archived). Architects fall under article 16 (criminal or, since 31 March 2024, administrative fine of 26 to 10,000 euro), not this record.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the surcharge of 2.5 opdecimes on top of the multiplied amounts from 1 September 2026 was added."]}
```

## lk-5113d183-3bf4-4a92-9c2b-4339fda0173b

- inputSha256: `e9cb928c0d62bc11d608b9088bd54460dc2a9e0236218fdf9cba811177f134c3`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (context), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-roadworks-decree-2019-gazette-annexes/p-027859691d3dfda1f6eec6e3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-003b5b8aba936478aae85743 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c1f72e7d5fb1b595a39cfb23 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-aa884ea9980ebb2b80c09cff (context), brussels-public-road-works-ordinance-2018/p-62803eb56b32de6f839c90c6 (context), brussels-public-road-works-ordinance-2018/p-94b97f2d540930087f62017f (cited), brussels-public-road-works-ordinance-2018/p-f2a90b4dc1681f077459cdb6 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-c44ba7ecb023e84fdf00ac30 (context), brussels-road-works-implementing-decree-2019-04-04/p-e5ddd191bd54c475d2df97c3 (cited), brussels-road-works-implementing-decree-2019-04-04/p-b7bb492d87aa2ebb3570b4a6 (context), brussels-public-road-works-ordinance-2018/p-4e72f7354ff8b3edf0f098b9 (context), brussels-public-road-works-ordinance-2018/p-9c7ea8d64fbe4baa0db53cc9 (cited), brussels-public-road-works-ordinance-2018/p-07b5cb1361b4a5b469b7ede9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5113d183-3bf4-4a92-9c2b-4339fda0173b","kind":"prohibition","title":"Brussels road-works decree of 4 April 2019, art. 37: the site footprint is permanently separated from the spaces for road users by fence barriers meeting annex 4, title I; no display of any kind is allowed on a site fence, unless a derogation is used for information on the site or accessibility or for art, on mainly recycled materials that are recovered afterwards, without commercial advertising and without departing from annex 4 or endangering legibility, safety or adding nuisance; otherwise the administrator may require immediate compliance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier."},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) Majoritairement composés de matériaux recyclés;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"3° La publicité commerciale est interdite;"},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"4° Les clôtures dérogatoires ne peuvent pas :"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Mettre en péril la lisibilité de la situation en voirie;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"d) Mettre en péril la sécurité des usagers de la voirie;"},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I."},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;"},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.)."},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-003b5b8aba936478aae85743","quote":"§ 2. Behoudens de bepalingen van de ordonnantie en dit besluit of"},{"id":"e19","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-003b5b8aba936478aae85743","quote":"toegestaan op de omheining van een bouwplaats."},{"id":"e20","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c1f72e7d5fb1b595a39cfb23","quote":"3° Commerciële reclame is verboden;"},{"id":"e21","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-94b97f2d540930087f62017f","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e22","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e23","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :"},{"id":"e24","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"1° aux usagers actifs ;"},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"2° aux véhicules de transport en commun;"},{"id":"e26","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;"},{"id":"e27","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"4° aux autres véhicules à moteur."},{"id":"e28","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-9c7ea8d64fbe4baa0db53cc9","quote":"Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren."},{"id":"e29","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-9c7ea8d64fbe4baa0db53cc9","quote":"het terrein van de bouwplaats afsluiten met afsluitingen"}],"actor":{"text":"The impétrant (Dutch text 'verzoeker') of a site on the Brussels public road, who must close off the site with fences under art. 63, § 1, 1°, of the ordinance of 3 May 2018; art. 37 of the decree itself is written in the passive. The administrator (road manager) enforces.","evidenceIds":["e28","e29","e14"]},"action":{"text":"The footprint is permanently isolated from the spaces for road users by fence barriers that meet annex 4, title I, and no display of any kind is placed on the fence unless the ordinance, the decree, another legal rule or the derogation of § 3 allows it.","evidenceIds":["e1","e2","e3","e18","e19"]},"conditions":[{"text":"Under the derogation, commercial advertising is prohibited; derogating fences may not depart from annex 4, title I, on fence size, rigidity or logo dimensions, nor endanger the legibility of the road situation or road-user safety, nor cause a problem of contrast, light reflection or use of colours in the urban context, nor add nuisance of any kind (noise, vibration and so on).","evidenceIds":["e10","e11","e15","e12","e16","e13","e17","e20"]},{"text":"If the derogation conditions are not all met, the administrator may require immediate compliance with all requirements of annex 4, title I.","evidenceIds":["e14"]}],"exceptions":[{"text":"Derogation: the fences may carry information on the site and its objectives or on accessibility in and around the footprint, or art works or reproductions, provided the devices are mainly made of recycled materials and are managed for recovery after use.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Unless stated otherwise, the Book of the ordinance of 3 May 2018 on carrying out a site does not apply to sites exempt from both the execution permit and the special execution conditions (ordinance, art. 53); art. 24 of the decree lists the sites exempt from special conditions.","evidenceIds":["e21","e22"]},{"text":"Where the road or the site does not leave the space needed for all types of road users, the road managers may grant derogations from the requirements of the decree in the site-execution authorisation, provided priority is given in this order: active users, public transport vehicles, emergency and household-waste vehicles, other motor vehicles (decree, art. 3).","evidenceIds":["e23","e24","e25","e26","e27"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 37 (p-29bb94a4656a6e71b33425b4). Read as context, outside the batch: art. 33 (p-48a8634d1a6752187a0a1c4d, a QR code on each fence and safety element), deferred by art. 49, § 2, 2°, c) and, on Justel's list of implementing decrees read on 10 December 2026 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list), not yet brought into force by any decree; and art. 34 (p-8d2c1ee0dd387a23467869be, footbridges to adjoining properties under annex 4, title II).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Art. 53 speaks of the provisions of the Book of the ordinance; that the limit also reaches the articles of the decree that implement this Book is a reading, not a sentence in the decree.","Annex 4, title I (fence dimensions, rigidity, logos) is an image in the Gazette and was not read; this proposition gives no fence specification. The relation to the Brussels planning rules for signs on hoardings (permit-exempt under the decree of 13 November 2008, art. 4/1/1) was not examined.","For Flie: No feature is proposed beyond a site checklist item; the company decides what it displays. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-e462f5fa-c156-40ee-9b85-e30cf32270c8 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: the panels the decree itself requires (art. 27, annex 5) are read as not being the 'affichage' banned by § 2 (a reading, not stated in the text); company logos on fences are dealt with only through the annex 4 limit on logo dimensions, which was not read.","LR5 improvement 2026-12-11: the first limitation, in which the clause on art. 33 not yet being in force was spliced into the art. 34 remark, rewritten so that it is clear the deferral concerns art. 33; no claim changed.","Research proposition, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of art. 53 of the ordinance and art. 3 of the decree were added, and the duty-holder is supported by art. 63 of the ordinance."]}
```

## lk-5bdff624-04c8-4105-89c1-6797e8f580dc

- inputSha256: `b29a5d8e7286d90b960d72ae266c18bd8c491030c92bce0c479e006191eccda9`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (cited), brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5bdff624-04c8-4105-89c1-6797e8f580dc","kind":"deadline","title":"Brudalex art. 4.9.3 § 1, first paragraph (from 1 August 2025): an irregularity under chapter 9 found by a soil-pollution expert is reported to a registered management organisation within five working days","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"§ 1. Een door een bodemverontreinigings-deskundige vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan een geregistreerde beheerorganisatie."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"The soil-pollution expert who finds the irregularity (read from 'vastgestelde'; the sentence is in the passive).","evidenceIds":["e1"]},"action":{"text":"Report the irregularity to a registered management organisation.","evidenceIds":["e1"]},"timing":[{"text":"Within five working days. The text does not state the starting point; the finding of the irregularity is the natural reading.","evidenceIds":["e1"]},{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.3 § 1, first paragraph. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Split on 23 December 2026 from lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9; this record states only the soil-pollution expert's report of an irregularity (art. 4.9.3 § 1, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9","evidenceIds":["e1"],"note":"Atomic successor: the soil-pollution expert's report of an irregularity (art. 4.9.3 § 1, first paragraph)."}]}
```

## lk-5f1676d3-256b-46be-a49b-90427d0fef67

- inputSha256: `87a5273cbdb842c3f62587194ea0c5cdddaa0669370c8630011b60c5f2b2b9a8`
- dependencyDigests: `{}`
- passages: road-works-signalling-ministerial-decree-1999/p-531bee79f0e545f0f4cac297 (context), road-works-signalling-ministerial-decree-1999/p-f700156632f75ea2e42c9cdd (cited), road-works-signalling-ministerial-decree-1999/p-b9f54714fe083f514e858f07 (context), road-works-signalling-ministerial-decree-1999/p-09163eaf5d12d26e7e46c833 (context), road-works-signalling-ministerial-decree-1999/p-395ec86b3b08b527bf0b65e8 (cited), road-works-signalling-ministerial-decree-1999/p-60f4bf01e0b014bb43515700 (context), ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f1676d3-256b-46be-a49b-90427d0fef67","kind":"obligation","title":"Ministerial decree of 7 May 1999, arts. 3 and 4: past the works the contractor places a black board showing in yellow the name and telephone number of the person responsible for the signalling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-395ec86b3b08b527bf0b65e8","quote":"b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende"},{"id":"e5","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m."},{"id":"e6","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-395ec86b3b08b527bf0b65e8","quote":"De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m."}],"actor":{"text":"The contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Places past the works a board that shows, in yellow on a black background, the name and telephone number of the person responsible for the signalling.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 21 of the Ghent regulation on infrastructure and utility works also has the utility company or client show this contact on such a board during the works, with a reference to the ministerial decree.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Second-category works (art. 3): between 50 m and 100 m past the work, letters and figures at least 0.12 m high. Third-category works (art. 4): at most 30 m past the work, letters and figures at least 0.06 m high.","evidenceIds":["e1","e5","e2","e6"]}],"limitations":["Source: ministerial decree of 7 May 1999 on the signalling of works and traffic obstacles on the public road (`road-works-signalling-ministerial-decree-1999`, Justel consolidation; repealed for the Walloon Region from 1 March 2021). Second category: roads above 50 km/h up to 90 km/h; third category: roads up to 50 km/h; the rules for other categories are not stated here.","Whether the decree stays in force in Flanders once the Road Code of 1975 is repealed there (1 June 2027), and whether a Flemish implementing decree replaces it, was not verified (Justel lists no implementing decree of the Flemish regulation).","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only the board with the signalling contact's name and telephone number.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e1"],"note":"Atomic successor: the board with the signalling contact's name and telephone number."}]}
```

## lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb

- inputSha256: `1ae7c80e241eececb4d98e6c8e1be35922324367d76f778ff43dd95d41f1ce63`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-a272e4b4b423b2940a3ca0ee (context), civil-code-book-7-act-2026/p-00287c2f0a90f40f5fbb8765 (cited), civil-code-book-7-act-2026/p-75b24971ea3317c65b08bd7c (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb","kind":"financial","title":"Civil Code Book 7, art. 7.3.18, from 1 September 2027: rent of immovable property may be indexed to the cost of living only if agreed, once per rental year, on written request, up to base rent x new index / starting index","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Deze aanpassing wordt alleen gedaan als de belanghebbende partij daar schriftelijk om verzoekt."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Als partijen bij de huur van een onroerend goed een indexering van de huurprijs overeenkomen op basis van de kosten van levensonderhoud, is de indexering maar een keer per huurjaar toegelaten en ten vroegste op de verjaardag van de inwerkingtreding van het huurcontract."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"De geïndexeerde huurprijs mag niet hoger zijn dan de basishuurprijs vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Het nieuwe indexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan die van de verjaardag van de inwerkingtreding van de huur."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Het aanvangsindexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan de maand tijdens welke het contract is gesloten of van de maand waarop de huurprijsherziening is in werking getreden."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Deze paragraaf is van dwingend recht ten voordele van de huurder."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"De basishuurprijs is de prijs die volgt uit het contract of uit een vonnis, met uitsluiting van alle kosten en lasten die het contract uitdrukkelijk ten laste van de huurder legt."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"De huurprijs wordt aan de kosten van levensonderhoud aangepast op basis van de schommelingen van het indexcijfer dat daartoe berekend en benoemd wordt, hierna het gezondheidsindexcijfer genoemd."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"De vordering van de verhuurder tot betaling van het bedrag dat volgt uit de indexering van de huurprijs aan de kosten van levensonderhoud verjaart na een jaar vanaf de opeisbaarheid."},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Wanneer de contractuele bepalingen zouden leiden tot een hogere huurprijs dan diegene die berekend is volgens deze paragraaf, dan kan de huurprijs worden ingekort tot de prijs berekend volgens deze paragraaf."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"§ 1. De huurprijs wordt niet geïndexeerd."}],"actor":{"text":"Parties to immovable lease agreeing cost-of-living indexation.","evidenceIds":["e1"]},"action":{"text":"Rent is not indexed unless the parties agree it. If they agree indexation of the rent of immovable property to the cost of living, it is allowed only once per rental year, at the earliest on the anniversary of the entry into force of the lease, and only if the party concerned asks for it in writing. The indexed rent may not exceed the base rent multiplied by the new index and divided by the starting index.","evidenceIds":["e15","e1","e2","e3"]},"conditions":[{"text":"Base rent: the price that follows from the contract or from a judgment, excluding all costs and charges that the contract expressly puts on the tenant.","evidenceIds":["e11"]},{"text":"Index: the health index.","evidenceIds":["e12"]},{"text":"New index: the health index of the month before the month of the anniversary of the entry into force of the lease.","evidenceIds":["e4"]},{"text":"Starting index: the health index of the month before the month in which the contract was concluded, or of the month in which the rent revision took effect.","evidenceIds":["e5"]},{"text":"The paragraph is mandatory in favour of the tenant: if the contract leads to a higher rent, the rent can be reduced to the amount calculated under this paragraph.","evidenceIds":["e6","e14"]}],"timing":[{"text":"Applies from 1 September 2027: the Act enters into force on the first day of the twelfth month after the month of its publication (art. 50), and it was published on 23 September 2026. Book 7 then applies to legal acts and facts that take place after that date (art. 49, first paragraph).","evidenceIds":["e7","e8","e9"]},{"text":"Unless the parties agreed otherwise, the previous rules keep applying to the future effects of legal acts and facts from before that date, and to later legal acts and facts that relate to an obligation arising from an earlier legal act or fact, such as an earlier contract (art. 49, second paragraph).","evidenceIds":["e10"]},{"text":"The landlord's claim for the amount resulting from the indexation is time-barred one year after it falls due.","evidenceIds":["e13"]}],"quantities":[{"text":"Maximum indexed rent = base rent x new index / starting index.","evidenceIds":["e3"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. The commencement and the transitional rule are also recorded in lk-da6beb95-651e-4239-aba9-508160a27430 (art. 50) and lk-497125e0-792d-49f8-a72c-2a30b604658e (art. 49). Later amendments and the authentic Gazette text were not checked.","Special lease regimes (regional rules on residential, student and commercial leases) and energy-related limits on indexation were not read; whether they set other rules is not stated here. The official index figures are not in the record. The words on the starting index after a rent revision ('van de maand waarop de huurprijsherziening is in werking getreden') are given as written.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the date of application, the definitions of base rent and index, the one-year limitation period and the mandatory character are now stated."]}
```

## lk-7cf34716-000a-41f7-89d3-638e066372a6

- inputSha256: `bd9263b7e957c946ab7975899bace2fb1b1071daa715e8dc5688613ff800e656`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a16320018968adeabedc8c48 (context), social-penal-code-2010/p-9456c4936951d8bfa76902fd (cited), social-penal-code-2010/p-e88ae434c4427dac8975636b (cited), social-penal-code-2010/p-c8dc74f40e8243c3b57e74a7 (context), social-penal-code-2010/p-4c3bdc6889985bcf36129f53 (cited), social-penal-code-2010/p-7ce9a3031f0ce58a2010394a (context), social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-30f7408518c075f230eb2b24 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (cited), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-1bce43449a6eb63f8a16f497 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-2234b6e075b7b51a1fe55cc3 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context), social-penal-code-2010/p-3f91a00b79a77682a359f6b3 (context), social-penal-code-2010/p-e883483edb6eb643587bd161 (cited), social-penal-code-2010/p-ccdc2aa03a0518de161c4b2a (context), social-penal-code-2010/p-d5a23f2f5a12f32e12046dec (context), social-penal-code-2010/p-90ffbba0fe38bf8907e94c54 (cited), social-penal-code-2010/p-ea0f0eb783e909530305d0ec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cf34716-000a-41f7-89d3-638e066372a6","kind":"prohibition","title":"Social Penal Code art. 233 § 1: intentionally false, incomplete or withheld declarations to obtain or keep a social benefit are a level 4 offence; fine multiplied per worker when the employer acts for its workers; not for an insured person already excluded from the benefit (§ 3)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"die vallen onder de bevoegdheid van de arbeidsgerechten;"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e13","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e18","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e27","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e28","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e29","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e30","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e31","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e38","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-2234b6e075b7b51a1fe55cc3","quote":"Dit artikel wijzigt artikel 233 van het Sociaal Straf-"},{"id":"e39","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-4e777d6e08874120257c81d8","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e40","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze\nvan de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties."},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het\nmaximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e44","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e45","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet\nnemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4."},{"id":"e46","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het\nmaximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e47","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e48","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e49","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e50","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e51","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken\nwerden gepleegd door een sociaal verzekerde die, om die redenen, door de instelling die hem een voordeel\ntoekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd\nuitgesloten van het recht op dat voordeel gedurende een bepaalde periode."},{"id":"e52","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Anyone, including an employer, its appointees or agents acting so that a worker obtains or keeps a social benefit to which the worker has no right.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Commits a level 4 offence by intentionally making a false or incomplete declaration, or omitting or refusing a mandatory declaration or information, to wrongly obtain or keep a social benefit, or by obtaining a benefit not (fully) due as a result.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"'Social benefit' (art. 230, 1°) means a subsidy, allowance, benefit or other financial support granted under the laws and decrees on one of the matters within the competence of the labour courts; which benefits that covers (for example unemployment benefits such as temporary unemployment) depends on that competence, which was not read.","evidenceIds":["e8","e9"]},{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e21","e22","e23","e24","e25","e36","e37","e38","e39","e40"]},{"text":"Aggravating factor for level 4 offences (arts. 110/1 and 115/1, since 1 July 2024): that the offence was committed intentionally is an aggravating factor that the court must consider when choosing the level 4 penalty and the special penalties, and the administration when setting the administrative fine. Art. 233 already makes intent an element of the offence; the text does not say how the factor works in that case, so its effect on art. 233 is UNKNOWN.","evidenceIds":["e41","e43","e45","e47","e11","e12","e1"]}],"exceptions":[{"text":"Art. 233 § 3 (since 1 July 2024): §§ 1 and 2 do not apply where the offences were committed by a socially insured person whom the institution granting the benefit has, for those reasons, already excluded from the benefit to which the person has no right and has also excluded from the right to that benefit for a certain period. The exception names the insured person, not the employer.","evidenceIds":["e51","e52"]},{"text":"Arts. 110/1 and 115/1 (the aggravating factor and the minimum fines) do not apply to offences where the fact that they were committed knowingly and wilfully was already taken into account as an aggravating element to raise the penalty from a lower level to level 4. Whether an offence under art. 233 falls under this exclusion is not stated and is UNKNOWN.","evidenceIds":["e49","e50"]}],"timing":[{"text":"Until 31 August 2026 the introductory sentence of § 1 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e10","e13","e14","e26","e27"]},{"text":"For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 4 was imprisonment of six months to three years and a criminal fine of EUR 600-7,000, or one of those penalties alone, or an administrative fine of EUR 300-3,500, before surcharge. The Act of 16 March 2026 replaced that article.","evidenceIds":["e15","e16","e17"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e28","e29","e25","e34","e35"]}],"quantities":[{"text":"When the employer, its appointee or agent commits the offence so that a worker obtains or keeps an undue benefit, the fine is multiplied by the number of workers concerned.","evidenceIds":["e5","e6","e7"]},{"text":"Level 4 fines: criminal EUR 4,800-56,000 or administrative EUR 2,400-28,000 (other level 4 penalties exist).","evidenceIds":["e11","e12"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e18","e19","e20","e30","e31","e32","e33"]},{"text":"Minimum fines since 1 February 2026 (Act of 19 December 2025, arts. 3 and 4), where arts. 110/1 and 115/1 apply: a criminal fine may not be lower than half of the level 4 maximum of art. 101, and an administrative fine not lower than half of its level 4 maximum. On the ranges in force from 1 September 2026 that is EUR 28,000 (half of EUR 56,000) and EUR 14,000 (half of EUR 28,000), before the surcharge.","evidenceIds":["e42","e44","e46","e48","e11","e12","e1"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-9456c4936951d8bfa76902fd, p-4c3bdc6889985bcf36129f53, p-e88ae434c4427dac8975636b). Context passage: p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","Whether a particular employer statement (for example temporary-unemployment communications or forms) is a 'declaration' under art. 233 was not analysed. For Flie, records feeding such declarations should match actual attendance.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exception of art. 233 § 3 and the rules of arts. 110/1 and 115/1 on intentional level 4 offences were added."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2023-12-22 p-23d186a4b7dc169a2794c7f9 (context by lk-06568953-81fa-433e-a50f-d0e96f0af424)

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

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (cited by lk-06568953-81fa-433e-a50f-d0e96f0af424)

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

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (context by lk-06568953-81fa-433e-a50f-d0e96f0af424)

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

### social-penal-code-2010 p-9456c4936951d8bfa76902fd (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :
1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te
doen bekomen, te behouden of te doen behouden;
2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die
hij gehouden is te verstrekken om ten onrechte een sociaal voordeel te bekomen of te doen bekomen, te
behouden of te doen behouden;
3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een
verklaring bedoeld bij het eerste lid, 1°, het nalaten of het weigeren van het afleggen van een verklaring of van
het verstrekken van inlichtingen bedoeld bij het eerste lid, 2°, of met een akte bedoeld bij de artikelen 232 en 235.
Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn
lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen
behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.
Pagina 127 van 130 Copyright Belgisch S taatsblad 10-09-2026
```

### social-penal-code-2010 p-e88ae434c4427dac8975636b (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij
niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal
voordeel te behouden.
[1 § 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken
werden gepleegd door een sociaal verzekerde die, om die redenen, door de instelling die hem een voordeel
toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd
uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1
----------
(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-849d25b0853d5228ebf286ab (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 234. Onjuiste of onvolledige verklaringen betreffende de bijdragen
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### social-criminal-law-amendment-act-2026-03-16 p-30f7408518c075f230eb2b24 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 55. In artikel 231 van hetzelfde Wetboek, worden de woorden "de artikelen 196, 197, 210bis en 496 van het Strafwetboek en van de bepalingen van het koninklijk besluit van 31 mei 1933 betreffende de verklaringen af te leggen in verband met subsidies, vergoedingen en toelagen" vervangen door de woorden "de artikelen 451, 479, 480 en 691 van het Strafwetboek".
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 7. Moreel bestanddeel
§ 1. Elk misdrijf vereist het bestaan van een moreel bestanddeel bij de dader. Dit moreel bestanddeel houdt voor alle misdrijven in, het in staat zijn bewust en uit vrije wil te handelen.
Het in staat zijn van de dader om bewust en uit vrije wil te handelen, wordt vermoed zolang dit het bestaan van een schuldontheffingsgrond, zoals bedoeld in artikel 21, niet aannemelijk maakt.
Naast de vereisten bedoeld in het eerste lid kan de wet voor een bepaald misdrijf volgende bijkomende vereisten stellen opdat aan het moreel bestanddeel zou zijn voldaan:
1° opzet, voor de opzettelijke misdrijven;
2° zware fout, voor de onopzettelijke misdrijven.
§ 2. Het opzet kan bestaan uit een algemeen opzet of een bijzonder opzet.
Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen. Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken of dat een gevolg zich zal voordoen of zou kunnen voordoen binnen het normale verloop van de gebeurtenissen.
Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader. Indien het bijzonder opzet bestaat uit het voornemen om een bepaald resultaat te bereiken, wordt dit resultaat geacht te zijn nagestreefd door de dader wanneer hij dit resultaat als doel van zijn gedrag had of wanneer hij dit heeft aanvaard als een gevolg dat zich zou voordoen binnen het normale verloop van de gebeurtenissen.
§ 3. De zware fout bestaat uit een ernstig gebrek aan voorzorg of voorzichtigheid.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 78, § 1, tweede lid, van het nieuwe Strafwetboek nouveau Code pénal s’applique. Or, cet article distingue
van toepassing is. Dit artikel maakt echter een onder- selon que les faits sont antérieurs ou postérieurs à
scheid naargelang de feiten vóór of na de inwerkingtreding l’entrée en vigueur du nouveau Code pénal. L’exposé
van het nieuwe Strafwetboek hebben plaatsgevonden. des motifs indique pourtant que les amendes doivent
De memorie van toelichting geeft nochtans aan dat de être augmentées de nonante décimes additionnels,
geldboeten moeten worden verhoogd met negentig sans modifier l’article 78 précité. Le Conseil d’État
opdecimes, zonder artikel 78 zelf te wijzigen. De Raad recommande d’adapter directement l’article 78, § 1er,
van State beveelt aan artikel 78, § 1, tweede lid, van het alinéa 2, du nouveau Code pénal en prévoyant une
nieuwe Strafwetboek rechtstreeks aan te passen door multiplication par dix.
een vermenigvuldiging met tien te voorzien.
De opmerking van de Raad van State kan als volgt Il peut être répondu à la remarque du Conseil d’État
worden beantwoord: De aanpassing van artikel 78 van comme suit: L’adaptation de l’article 78 du nouveau Code
het nieuwe Strafwetboek is niet opgenomen in het huidige pénal ne figure pas dans le présent projet, dès lors qu’elle
ontwerp, aangezien zij zal worden uitgevoerd via een sera réalisée par voie d’amendement au projet de la loi
amendement op het wetsontwerp tot wijziging van de modifiant la loi du 29 février 2024 introduisant le livre Ier
wet van 29 februari 2024 tot invoering van Boek I van du Code pénal et la loi du 29 février 2024 introduisant
het Strafwetboek en de wet van 29 februari 2024 tot le livre II du Code pénal (Doc. parl., DOC 56 1160/002).
invoering van Boek II van het Strafwetboek (Parl. St.,
DOC 56 1160/002).
Volgens het derde lid in ontwerp blijven de feiten die Selon l’alinéa 3 en projet, les faits antérieurs à l’entrée
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
dateren van vóór de inwerkingtreding van het nieuwe en vigueur du nouveau Code pénal restent soumis à
Strafwetboek onderworpen aan het oude Strafwetboek l’ancien Code pénal et aux lois applicables au moment
en aan de wetten die van toepassing waren op het des faits. Pour le Conseil d’État, cette approche n’est pas
moment van de feiten. Voor de Raad van State is deze correcte: “Les règles énoncées au Livre Ier du nouveau
aanpak niet correct: “De regels van Boek I van het nieuw Code pénal s’appliquent aux faits commis à partir de
Strafwetboek zijn van toepassing op feiten gepleegd vanaf l’entrée en vigueur de ce nouveau code, ainsi qu’aux
de inwerkingtreding van dit nieuwe wetboek, alsook voor faits antérieurs à cette entrée en vigueur si le nouveau
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 13
feiten die dateren van voor deze inwerkingtreding indien dispositif donne concrètement lieu à une peine moins
het nieuwe systeem in concreto tot een mildere straf leidt. sévère. Ni les mécanismes de conversion du nouveau
De conversiemechanismes uit het nieuw Strafwetboek Code pénal ni les dispositions de la loi du 5 mars 1952 ne
noch de bepalingen in de wet van 5 maart 1952, kunnen peuvent porter atteinte au principe de la non-rétroactivité
afbreuk doen aan het in artikel 2 nieuw Sw. bevestigde de la loi pénale, consacré par l’article 2 du nouveau C.
principe van de niet-retroactiveit van de strafwet, onder pén., sous réserve de l’application rétroactive des lois
voorbehoud van de retroactieve toepassing van de mil- pénales plus clémentes. (point 9)”.
dere strafwetten” (punt 9).
Deze opmerking van de Raad van State kan als Il peut être répondu à cette observation du Conseil
volgt worden beantwoord: De voorgestelde bepalingen d’État de la manière suivante: Les dispositions proposées
combineren zowel de regels inzake de toepassing van combinent à la fois les règles relatives à l’application des
```

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 31 Art. 31
Deze bepaling wijzigt artikel 110/1 van het Sociaal Cette disposition modifie l’article 110/1 du Code pénal
Strafwetboek. Het moreel bestanddeel wordt in dit social. La composante morale est adaptée dans cet
artikel aangepast. Overeenkomstig het opzet van het article. Conformément à l’économie du nouveau Code
nieuwe Strafwetboek moet het algemeen opzet worden pénal, l’intention générale doit être mentionnée dans
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
36 DOC 56 1373/001
vermeld in de beschrijving van de inbreukdoor de huidige la description de l’infraction par le remplacement de la
terminologie (wetens en willens) te vervangen door het terminologie actuelle (sciemment et volontairement) par
woord “opzettelijk”. le mot “délibérément”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 32 Art. 32
Deze bepaling wijzigt artikel 113 van het Sociaal Cette disposition modifie l’article 113 du Code pénal
Strafwetboek. Het nieuwe Strafwetboek maakt een social. Le nouveau Code pénal met fin à la division
einde aan de driedeling tussen overtreding/wanbedrijf/ tripartite entre contravention/délit/crime. Dès lors, les
misdaad. Daarom worden de verwijzingen naar deze références à ces notions sont remplacées. Pour être en
begrippen vervangen. Om in overeenstemming te zijn concordance avec le nouveau Code pénal, il est proposé
met het nieuwe Strafwetboek, wordt voorgesteld om het de supprimer le mot “délictueuse” dans l’article 113.
woord “misdadig” in artikel 113 te schrappen.
Overeenkomstig advies nr. 78.472/16 van 24 decem- Conformément à l’avis n° 78.472/16 du 24 dé-
ber 2025 (punt 23) van de Raad van State worden de cembre 2025 (point 23) du Conseil d’État, les mots “à
woorden “driemaal” vervangen door de woorden “telkens”. trois reprises” sont remplacés par les mots “chaque fois”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-1bce43449a6eb63f8a16f497 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 9, eerste lid van het wetsontwerp betreffende de de loi relatif à la numérotation du nouveau Code pénal.
nummering van het nieuwe Strafwetboek.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
46 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-2234b6e075b7b51a1fe55cc3 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 56 Art. 56
Dit artikel wijzigt artikel 233 van het Sociaal Straf- Cet article modifie l’article 233 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
maken van het ondoorzichtige systeem van opdeciemen.
12. In dezelfde geest valt niet te begrijpen dat de artikelen 19 12. Dans le même ordre d’idées, il est incompréhensible que
en 20 van het voorontwerp voorzien in een actualisering van de les articles 19 et 20 de l’avant-projet prévoient une actualisa-
bedragen van de geldboeten (strafrechtelijk en administratief) tion des montants des amendes (pénales et administratives)
in het Sociaal Strafwetboek, gelijk aan de actualisering in het dans le Code pénal social, équivalente à l’actualisation dans
Strafwetboek (namelijk een vermenigvuldiging met acht) en le Code pénal (à savoir une multiplication par huit) et que les
de stellers tegelijkertijd uitgaan van een bijkomende actua- auteurs se fondent en même temps sur une actualisation
lisering aan de hand van de wet van 5 maart 1952 (namelijk supplémentaire en s’appuyant sur la loi du 5 mars 1952 (à
de verhoging met 2,5 deciemen, zoals opgenomen in artikel 2 savoir une majoration de 2,5 décimes, telle qu’elle est inscrite
van het voorontwerp). à l’article 2 de l’avant-projet).
Het ligt immers voor de hand de bedragen van de sanctie- Il va en effet de soi qu’il faut multiplier par dix (plutôt que
niveaus in de artikelen 101 en 101/1 Soc.Sw. onmiddellijk in par huit), immédiatement dans l’avant-projet, les montants des
het voorontwerp te vermenigvuldigen met tien (in de plaats niveaux de peine fixés aux articles 101 et 101/1 du C. pén.
van met acht), en dit met ingang van de datum van inwer- soc., et ce à partir de la date d’entrée en vigueur du nouveau
kingtreding van het nieuw Strafwetboek (namelijk de datum Code pénal (à savoir la date d’entrée en vigueur de la loi dont
van inwerkingtreding van de thans aan te nemen wet). Dit l’adoption est actuellement envisagée). Cela suppose l’abro-
veronderstelt de opheffing van artikel 102 Soc.Sw. Ook hier gation de l’article 102 du C. pén. soc. Sur ce point également,
staat het aan de toekomstige wetgever om te beslissen of hij il appartiendra au législateur futur de décider s’il procédera à
een actualisering van de geldboeten zal doorvoeren door een une actualisation des amendes en adaptant les articles 101 et
aanpassing van de artikelen 101 en 101/1 Soc.Sw., of door 101/1 du C. pén. soc. ou en recourant à nouveau au système
```

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
opnieuw gebruik te maken van het ondoorzichtige systeem opaque des décimes additionnels.
van opdeciemen.
HOOFDSTUK 3 - WIJZIGING VAN DE WET VAN 2 JUNI 2010 CHAPITRE 3 - MODIFICATION DE LA LOI DU 2 JUIN 2010
HOUDENDE BEPALINGEN VAN HET SOCIAAL STRAFRECHT COMPORTANT DES DISPOSITIONS DE DROIT PÉNAL
SOCIAL
13. Bij dit hoofdstuk worden geen opmerkingen gemaakt. 13. Ce chapitre n’appelle aucune observation.
HOOFDSTUK 4 - WIJZIGINGEN VAN HET SOCIAAL CHAPITRE 4 - MODIFICATIONS DU CODE PÉNAL SOCIAL
STRAFWETBOEK
Algemene opmerking Observation générale
14. In het nieuw Strafwetboek wordt het begrip “wetens 14. Dans le nouveau Code pénal, la notion de “sciemment
en willens” vervangen door het begrip “opzettelijk” om aan te et volontairement” est remplacée par la notion de “délibéré-
duiden dat voor die misdrijven een algemeen opzet volstaat ment” pour indiquer qu’en ce qui concerne ces infractions,
voor de strafbaarstelling. Eenzelfde werkwijze wordt gevolgd une intention générale suffit pour leur incrimination. Un même
voor onder andere het ontworpen artikel 110/1 Soc.Sw. (arti- procédé est suivi, entre autres, pour l’article 110/1, en projet,
kel 28 van het voorontwerp). du C. pén. soc. (article 28 de l’avant-projet).
Het voorontwerp brengt deze wijziging evenwel niet aan in L’avant-projet n’apporte toutefois pas cette modification
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

### subcontracting-act-2024-05-15 p-70b20d3fbbe2e189be1bd630 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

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
Dossiernummer : 2024051519
Naar boven
Naar boven
```

### subcontracting-act-2024-05-15 p-1c1034a374b5e7dd7bf7ee48 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Titel
2024202958
15 MEI 2024. - Wet houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 juni 2024
Nummer: 2024202958
bladzijde: 77739
Dossiernummer: 2024-05-15/19
Inwerkingtreding : 1 juli 2024
Erratum :Publicatie van 19 juli 2024, nummer 2024007195, bladzijde 86567, Erratum. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2002012847 1981001359 2007002098 2007002099 1967070305 2010009590 1965041207 1981001048 1987012597 1944122850 1978070303 1969062710 2015205102 2010A09589
2 uitvoeringbesluiten
```

### subcontracting-act-2024-05-15 p-c4b939e401c34ba675154bfe (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### civil-code-book-7-act-2026 p-7b0d5fd79f5cf80f1d7f60d0 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.51. Kennisgevingstermijn
```

### civil-code-book-7-act-2026 p-5d007007a379f99b36dc1eac (cited by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Artikel 7.2.33, § 1, is van overeenkomstige toepassing op deze afdeling.
Bij een conformiteitsgebrek van een consumptiegoed is de redelijke termijn bedoeld in artikel 7.2.33 twee maanden vanaf de dag waarop de consument het conformiteitsgebrek heeft vastgesteld, tenzij een langere kennisgevingstermijn is overeengekomen.
Bij een conformiteitsgebrek in een contract tot levering van een digitaal product vindt artikel 7.2.33, § 1, geen toepassing.
```

### civil-code-book-7-act-2026 p-19362ad67a902b1805972439 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.52. Verjaringstermijn
De vordering wegens een conformiteitsgebrek verjaart overeenkomstig artikel 7.2.34.
Bij een contract tot levering van een digitaal product verjaart de vordering wegens een conformiteitsgebrek twee jaar te rekenen vanaf het moment dat de consument kennis had of redelijkerwijze moest hebben van het conformiteitsgebrek.
Onderafdeling 4. Sancties
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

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
Dossiernummer : 2026072212
Naar boven
Naar boven
```

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Titel
2026005775
22 JULI 2026. - Wet tot invoeging van boek 7 "Bijzondere contracten" in het Burgerlijk Wetboek en tot wijziging van de boeken 1, 5, 8 en 9 van hetzelfde Wetboek en diverse andere wetten (Inwerkingtreding: 01-09-2027)
Bron: Justitie
Publicatie: 23 september 2026
Nummer: 2026005775
bladzijde: 51210
Dossiernummer: 2026-07-22/12
Inwerkingtreding : 1 september 2027
Deze tekst heeft de volgende teksten gewijzigd:
1971070904 2017030353 2019012168 2019013002 1804032154 1804032155 2019A12168 2022A32057 2022A32058 2025A05089 2019A12565 1804032150 2019A40586
```

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-7-act-2026 p-cb6141fe96a7257d486fdc6a (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.32. Vrijwaringstermijn
De vrijwaring voor conformiteit is beperkt tot de gebreken die aan het licht komen binnen een periode van tien jaar te rekenen vanaf de dag van de levering.
```

### civil-code-book-7-act-2026 p-1b35cec6ae35d9c988f066a9 (cited by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.33. Kennisgevingstermijn
§ 1. De koper geeft de verkoper kennis van het conformiteitsgebrek binnen een redelijke termijn nadat hij het heeft ontdekt of behoorde te ontdekken. De redelijke termijn wordt beoordeeld aan de hand van alle relevante omstandigheden en in het bijzonder de aard van het goed, de aard van het conformiteitsgebrek, de hoedanigheid van de partijen en de gebruiken.
Als de koper binnen deze termijn geen kennisgeving doet, vervalt zijn recht om zich op het conformiteitsgebrek te beroepen. Hij kan er ook met kennis van zaken afstand van doen.
De verkoper kan zich niet beroepen op het verval van recht bedoeld in het tweede lid, indien hij het conformiteitsgebrek kende en hij dat conformiteitsgebrek niet aan de koper heeft bekendgemaakt.
§ 2. Bij de verkoop van een dier bepaalt de Koning de kennisgevingstermijn van de conformiteitsgebreken die Hij overeenkomstig artikel 7.2.31, tweede lid, bepaalt gelet op de aard van de conformiteitsgebreken. Deze termijn mag niet langer zijn dan dertig dagen vanaf de levering.
```

### civil-code-book-7-act-2026 p-8a747b8d9707845449cb1048 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.34. Verjarings- en vervaltermijn
De vordering wegens een conformiteitsgebrek verjaart na twee jaar vanaf de kennisgeving van dit gebrek.
Deze termijn wordt geschorst gedurende de voldoende ernstige onderhandelingen tussen de partijen of het gerechtelijk of tegensprekelijk buitengerechtelijk deskundigenonderzoek.
In elk geval vervalt het recht van de koper na tien jaar en drie maanden vanaf de levering.
```

### brussels-brudalex-2016 p-08fd3f6067e56df769ad8ca4 (context by lk-4421df67-6388-4c90-95e2-cfb3adb380be)

```text
Art. 2.4.2. § 1. In deze afdeling zijn de volgende definities van toepassing:
1° "knoopcel": elke kleine ronde draagbare batterij of accu met een diameter die groter is dan de hoogte en die wordt gebruikt voor speciale doeleinden zoals gehoorapparaten, horloges, kleine draagbare apparatuur of als back-upstroomvoorziening;
2° "draagbare batterij of accu": elke batterij, knoopcel, batterijpak of accu die/dat:
a) afgedicht is, en
b) met de hand kan worden gedragen, en
c) geen industriële batterij of accu, noch een autobatterij of -accu is;
3° "autobatterij of -accu": elke batterij of accu gebruikt voor het starten, de verlichting of het ontstekingsvermogen van een voertuig;
4° "industriële batterij of -accu": elke batterij of accu die uitsluitend voor gebruik voor industriële of professionele doeleinden is ontworpen of in elk type elektrisch voertuig wordt gebruikt;
5° "batterijpak" elke set batterijen of accu's die onderling verbonden zijn en/of van een buitenverpakking voorzien zijn, die één volledige eenheid vormt en niet is bedoeld om door de eindgebruiker te worden opgedeeld of geopend;
6° "inzamelingspercentage": het percentage dat wordt verkregen door het gewicht van de tijdens één kalenderjaar ingezamelde afgedankte draagbare batterijen en accu's te delen door het gemiddelde gewicht van draagbare batterijen en accu's die producenten hetzij rechtstreeks verkopen aan de consument, hetzij leveren aan derde partijen om ze te verkopen aan de consument, gedurende dat kalenderjaar en de voorafgaande twee kalenderjaren.
§ 2. Voor de batterijen en accu's die in nieuwe EEA's of voertuigen geïntegreerd zijn, is de producent van deze EEA's of voertuigen de producent.
§ 3. In afwijking van artikel 2.1.1 van deze titel is het stelsel van de uitgebreide producentenverantwoordelijkheid niet van toepassing op:
1° batterijen en accu's in apparatuur die wordt aangewend in samenhang met de bescherming van wezenlijke belangen in verband met de veiligheid van België, wapens, munitie en oorlogsmateriaal, met uitzondering van producten die niet voor specifieke militaire doeleinden zijn bestemd;
2° apparatuur die bestemd is om in de ruimte gelanceerd te worden.
Onderafdeling 2. - Terugnameplicht
```

### brussels-brudalex-2016 p-2a3d5502e353c6a8e3f4d0b6 (cited by lk-4421df67-6388-4c90-95e2-cfb3adb380be)

```text
Art. 2.4.3. Elke houder van afgedankte draagbare batterijen en -accu's is ertoe gehouden om ze hetzij aan een inzamelaar, vergund voor de inzameling van gevaarlijk afvalstoffen af te geven, hetzij te brengen naar één van de inzamelpunten die hiertoe werden ingericht door de producent en de publiekrechtelijke rechtspersonen die territoriaal verantwoordelijk zijn voor het beheer van huishoudelijke afvalstoffen.
Het inzamelnetwerk moet zo opgevat zijn dat de inzamelpunten, rekening houdend met de bevolkingsdichtheid, dichtbijgelegen en goed bereikbaar zijn.
De kleinhandelaar moet kosteloos alle afgedankte draagbare batterijen en accu's, afkomstig van de producten die hij in de handel aanbiedt, van de consumenten terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen.
De producent moet op eigen kosten regelmatig alle afgedankte draagbare batterijen en accu's inzamelen die bij de kleinhandelaars, distributeurs, publiekrechtelijke rechtspersonen en andere inzamelpunten teruggenomen worden, ten einde die afvalstoffen op zijn kosten te laten verwerken in een daartoe vergunde inrichting. In dat geval mogen de inzamelaars geen verwerkingskosten factureren aan de eindgebruikers.
Daarenboven is de producent gehouden tot terugname van alle afgedankte draagbare batterijen en accu's afkomstig van de installaties voor de ontmanteling en de depollutie van afgedankte elektrische of elektronische apparatuur, en van afgedankte voertuigen.
```

### brussels-brudalex-2016 p-d053e19d5764c719369389d9 (cited by lk-4421df67-6388-4c90-95e2-cfb3adb380be)

```text
Art. 2.4.4. De producent zorgt ervoor dat alle afgedankte industriële of autobatterijen of -accu's gescheiden van de andere afvalstromen kunnen worden ingezameld, ongeacht hun chemische samenstelling en herkomst.
Iedere houder van afgedankte industriële of autobatterijen en -accu's moet deze afvalstoffen hetzij aan een voor de inzameling van gevaarlijke afvalstoffen vergunde inzamelaar afgeven, hetzij het brengen naar één van de inzamelpunten die de producent hiertoe heeft ingericht.
De kleinhandelaar moet alle afgedankte industriële of autobatterijen of -accu's, afkomstig van de producten die hij op de markt aanbiedt, kosteloos van de consumenten terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen. Kleinhandelaars die zorgen voor het onderhoud, de herstelling en de vervanging van autobatterijen en -accu's, moeten alle autobatterijen en -accu's die hen door de consumenten worden gebracht, kosteloos terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen.
De distributeur moet op eigen kosten, regelmatig en ter plaatse bij de kleinhandelaars alle, overeenkomstig de vorige leden ontvangen afgedankte industriële of autobatterijen en -accu's, terugnemen en aan de producent overmaken.
De producent moet op eigen kosten regelmatig alle afgedankte industriële of autobatterijen en -accu's die bij de in de vorige leden bedoelde distributeurs of eventueel kleinhandelaars worden teruggenomen, ongeacht hun chemische samenstelling en oorsprong, inzamelen om ze in een hiertoe vergunde inrichting te laten verwerken.
Daarenboven dient de producent alle afgedankte industriële of autobatterijen en -accu's afkomstig van de installaties voor de ontmanteling en depollutie van afgedankte elektrische of elektronische apparatuur en afgedankte voertuigen terug te nemen.
De producent is verplicht afgedankte industriële batterijen en accu's, ongeacht hun chemische samenstelling en herkomst, die hem door de consumenten worden aangeboden, terug te nemen.
Overeenkomstig artikel 2.2.3 § 4 kan er, voor wat betreft autobatterijen, van de afgifteplicht van de distributeurs en de kleinhandelaars bedoeld in leden 3 en 4 van dit artikel worden afgeweken in een milieuovereenkomst.
Onderafdeling 3. - Verwerking
```

### brussels-brudalex-2016 p-e50e30cbadc796f4e7707316 (context by lk-4421df67-6388-4c90-95e2-cfb3adb380be)

```text
Art. 2.4.5. § 1. De batterijen en accu's worden verwerkt in een vergunde verwerkingsinstallatie. Afgedankte batterijen en accu's mogen niet verwijderd worden zonder voorafgaande behandeling met het oog op gehele of gedeeltelijke recyclage ervan. Het is verboden het zuur buiten een vergunde verwerkingsinstallatie te verwijderen uit de loodaccu's.
§ 2. De verwerking houdt minimaal het verwijderen van alle vloeistoffen en zuren in.
§ 3. De verwerking en de opslag, met inbegrip van tijdelijke opslag, in verwerkingsinstallaties vinden plaats op locaties met ondoorlaatbare oppervlakken en passende weerbestendige afdekkingen of in hiertoe geschikte containers.
Onderafdeling 4. - Financiering
```

### civil-code-book-7-act-2026 p-2adfa98631eea0f9c49a610b (context by lk-466e3159-65c2-42ba-98e3-7bfc553d166a)

```text
Art. 7.2.54. Primaire sancties
Bij een conformiteitsgebrek heeft de consument in eerste instantie recht op herstelling of vervanging van het goed.
Bij een conformiteitsgebrek van een consumptiegoed of huisdier komt de keuze tussen deze sancties toe aan de consument. Voordat de onderneming de goederen in conformiteit brengt, informeert zij de consument over zijn recht om te kiezen tussen herstelling en vervanging. Bij een contract tot levering van een digitaal product komt deze keuze toe aan de onderneming.
De consument kan zich niet beroepen op deze sancties als die onmogelijk zijn of rechtsmisbruik uitmaken.
```

### civil-code-book-7-act-2026 p-471ef16c342d590e9bf8c2af (cited by lk-466e3159-65c2-42ba-98e3-7bfc553d166a)

```text
Art. 7.2.55. Primaire sancties bij een consumptiegoed of digitaal product
De herstelling of de vervanging van een consumptiegoed of digitaal product wordt verricht:
1° zonder dat de consument gehouden is de noodzakelijke kosten te dragen om het consumptiegoed of het digitale product conform te maken, met name de kosten van verzending, vervoer, werkuren of materiaal;
2° binnen een redelijke termijn vanaf de kennisname door de onderneming van het conformiteitsgebrek; en
3° zonder ernstige overlast voor de consument, rekening houdend met de aard van het consumptiegoed of het digitale product en het doel waarvoor de consument het nodig heeft.
Wanneer een herstelling of een vervanging de verwijdering vereist van het consumptiegoed dat in overeenstemming met zijn aard en doel was geïnstalleerd voordat het conformiteitsgebrek aan het licht kwam, omvat de verbintenis tot herstelling of vervanging van het consumptiegoed de verwijdering van het niet-conforme consumptiegoed en de installatie van een vervangend of hersteld consumptiegoed of het betalen van de kosten van de verwijdering en installatie.
De onderneming neemt het te vervangen consumptiegoed op haar kosten terug. De consument is niet gehouden te betalen voor het normaal gebruik of genot van het vervangen consumptiegoed in de periode voorafgaand aan de vervanging.
Tijdens de herstelling kan de onderneming, afhankelijk van de specifieke kenmerken van de desbetreffende categorie goederen, met name de noodzaak van de consument om dergelijke goederen permanent beschikbaar te hebben, aan de consument kosteloos een vervangend goed, met inbegrip van een opgeknapt goed, uitlenen.
De onderneming kan op uitdrukkelijk verzoek van de consument een opgeknapt goed verstrekken om aan zijn verbintenis tot vervanging van het goed te voldoen.
```

### civil-code-book-7-act-2026 p-f83c490f687b0bcb32f8ecca (context by lk-466e3159-65c2-42ba-98e3-7bfc553d166a)

```text
Art. 7.2.56. Primaire sancties bij een huisdier
§ 1. De herstelling, inclusief de behandeling door een dierenarts, of de vervanging van een huisdier wordt verricht:
1° zonder dat de consument de noodzakelijke kosten moet dragen om het huisdier conform te maken, met dien verstande dat de kosten die de onderneming in voorkomend geval moet dragen om het huisdier te genezen, niet meer kunnen bedragen dan:
- driehonderd procent op de schijf van de aankoopprijs van het huisdier tussen 0,01 euro en 500 euro;
- tweehonderd procent op de schijf van de aankoopprijs van het huisdier tussen 500,01 euro en 1500 euro; en
- honderd procent op de schijf van de aankoopprijs van het huisdier die meer bedraagt dan 1500 euro.
De Koning kan, bij een besluit vastgelegd na overleg in de ministerraad, deze bedragen of percentages aanpassen.
De onderneming wijst de consument zowel in het contract als bij de uitoefening van het recht op herstelling van het huisdier op deze beperking.
Deze beperking is niet van toepassing als de onderneming te kwader trouw was of als deze de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine- of kwekerijvoorwaarden niet heeft gerespecteerd;
2° binnen een redelijke termijn na het tijdstip waarop de onderneming door de consument in kennis is gesteld van het conformiteitsgebrek, met dien verstande dat de onderneming in voorkomend geval zo snel als mogelijk de nodige maatregelen moet nemen met het oog op de behandeling van het huisdier door een dierenarts; en
3° zonder ernstige overlast voor de consument of het huisdier. De onderneming kan de herstelling als sanctie weigeren als dit manifest in strijd is met het belang van het huisdier.
§ 2. Tenzij het huisdier is overleden als gevolg van een conformiteitsgebrek, stelt de consument het huisdier bij een herstelling of vervanging onverwijld ter beschikking van de onderneming. De onderneming neemt het te vervangen huisdier op haar kosten terug. In afwijking hiervan kan de consument, indien voor de gezondheid van het huisdier een onmiddellijke behandeling door een dierenarts redelijkerwijze noodzakelijk is, het huisdier voor genezing aanbieden aan een dierenarts naar zijn keuze. In voorkomend geval heeft de consument recht op een schadevergoeding ten belope van de kosten die de onderneming redelijkerwijze zelf had moeten dragen met het oog op de genezing van het huisdier indien het huisdier bij hem zou zijn aangeboden. Het komt aan de onderneming toe om, in voorkomend geval, de onredelijke aard van de ingeroepen kosten aan te tonen.
De beperking en de uitzondering van de kosten voor genezing uit paragraaf 1 zijn onverkort van toepassing. De consument die zich op het recht op behandeling door een eigen dierenarts wenst te beroepen, maakt aannemelijk dat voor de gezondheid van het huisdier een onmiddellijke behandeling door een dierenarts redelijkerwijze noodzakelijk was. Hij stelt de onderneming onverwijld op de hoogte van de behandeling door de dierenarts. Op vraag van de onderneming, bezorgt de consument de relevante bewijsstukken die de gemaakte kosten staven.
De consument is niet gehouden om te betalen voor het normaal gebruik of genot van het vervangen huisdier tijdens de periode die aan de vervanging voorafgaat.
§ 3. De vervanging van een huisdier verleent de consument een nieuwe conformiteitsgarantie op het nieuwe huisdier.
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 14. § 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverleners in de bouwsector vermelden:
1° de naam en het ondernemingsnummer van de verzekeringsonderneming;
2° het nummer van de verzekeringsovereenkomst.
§ 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector
```

### construction-liability-insurance-act-2019 p-893d9d1ad9451b3191a4c9f1 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 15. § 1. Onverminderd de bevoegdheden van de politieambtenaren van de lokale en federale politie, zijn de door de Koning aangestelde ambtenaren gemachtigd om toezicht te houden op de toepassing van deze wet en haar uitvoeringsbesluiten.
§ 2. Aan elke natuurlijke of rechtspersoon, die de bepalingen van deze wet of haar uitvoeringsbesluiten niet naleeft, kan door deze ambtenaren een waarschuwing worden gericht.
De waarschuwing vermeldt:
1° de ten laste gelegde feiten en de geschonden bepalingen;
2° het gevolg dat aan de waarschuwing wordt gegeven en de termijn waarbinnen dit gebeurt;
3° dat, indien aan de waarschuwing geen gevolg wordt gegeven, ofwel de procureur des Konings ingelicht zal worden ofwel de transactieprocedure bedoeld in paragraaf 4 toegepast zal worden. De waarschuwing vermeldt de gekozen actie.
§ 3. Het door deze ambtenaren opgestelde proces-verbaal heeft bewijskracht tot bewijs van het tegendeel.
Een afschrift van het proces-verbaal wordt binnen vijftien dagen na vaststelling van de inbreuk aan de overtreder bij aangetekende zending toegestuurd.
§ 4. Op basis van het proces-verbaal bedoeld in paragraaf 3, kunnen de door de Koning aangestelde ambtenaren een som voorstellen, waarvan de vrijwillige betaling door de overtreder de strafvordering doet vervallen.
De tarieven alsook de betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.
De geldsom bedoeld in het tweede lid mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
In geval van toepassing van het eerste lid wordt het proces-verbaal pas toegezonden aan de procureur des Konings als de overtreder niet is ingegaan op het voorstel tot transactie of de voorgestelde geldsom niet heeft betaald binnen de daarvoor bepaalde termijn.
De binnen de aangegeven termijn uitgevoerde betaling doet de strafvordering vervallen, behalve indien tevoren een klacht gericht werd aan de procureur des Konings, de onderzoeksrechter verzocht werd een onderzoek in te stellen of indien het feit bij een rechtbank aanhangig gemaakt werd. In deze gevallen worden de betaalde bedragen aan de overtreder teruggestort.
§ 5. De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro.
HOOFDSTUK 7. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de architect
```

### construction-liability-insurance-act-2019 p-1bfecd6ae9e1585825b27295 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 16.De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten worden bestraft met [1 hetzij]1 een strafrechtelijke geldboete van 26 tot 10 000 euro [1 , hetzij met een administratieve geldboete van 26 tot 10.000 euro]1.
----------
(1)<W 2024-02-09/19, art. 189, 002; Inwerkingtreding : 31-03-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-road-works-implementing-decree-2019-04-04 p-29bb94a4656a6e71b33425b4 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 37. Clôture du chantier
§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie.
Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté.
§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier.
§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :
1° La dérogation vise à utiliser les clôtures :
a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;
b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;
c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;
2° Les dispositifs mentionnés au 1° sont :
a) Majoritairement composés de matériaux recyclés;
b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;
3° La publicité commerciale est interdite;
4° Les clôtures dérogatoires ne peuvent pas :
a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;
b) Mettre en péril la lisibilité de la situation en voirie;
c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;
d) Mettre en péril la sécurité des usagers de la voirie;
e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.).
§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I.
```

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-roadworks-decree-2019-gazette-annexes p-027859691d3dfda1f6eec6e3 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 1er. L’emprise du chantier est isolée, en permanence, des espaces § 1. Het terrein van de bouwplaats wordt voortdurend afgesloten van
réservés à la circulation des usagers de la voirie. de voor weggebruikers voorbehouden ruimten.
Cet isolement est effectué par des barrières de clôture conformes aux Deze afsluiting gebeurt via omheiningen die voldoen aan de eisen
exigences listées à l’annexe 4, titre I, du présent arrêté. van bijlage 4, titel I, van dit besluit.
```

### brussels-roadworks-decree-2019-gazette-annexes p-003b5b8aba936478aae85743 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 2. Sous réserve de ce que prévoient l’ordonnance et le présent arrêté § 2. Behoudens de bepalingen van de ordonnantie en dit besluit of
ou de ce qu’impose une autre disposition légale ou réglementaire, een andere wettelijke of regelgevende bepaling, is geen aanplakking
aucun affichage, de quelque nature que ce soit, n’est autorisé sur la toegestaan op de omheining van een bouwplaats.
clôture d’un chantier.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c1f72e7d5fb1b595a39cfb23 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 3. Il peut être dérogé à l’interdiction énoncée au § 2 aux conditions § 3. Er kan van het in § 2 genoemde verbod worden afgeweken onder
suivantes : de volgende voorwaarden:
1° La dérogation vise à utiliser les clôtures : 1° De afwijking is bedoeld om de omheiningen te gebruiken:
a) Comme dispositif d’information pouvant concerner le chantier a) Als inrichting voor informatie die betrekking kan hebben op de
et les objectifs poursuivis par celui-ci; bouwplaats en de doelstellingen ervan;
b) Comme dispositif d’information pouvant concerner l’accessibi- b) Als inrichting voor informatie die betrekking kan hebben op de
lité au sein et aux alentours de l’emprise du chantier; toegankelijkheid in en rond het terrein van de bouwplaats;
c) Comme support pour des œuvres d’art ou des reproductions c) Als drager voor kunstwerken of reproducties van kunstwerken;
d’œuvres d’art;
2° Les dispositifs mentionnés au 1° sont : 2° De in 1° vermelde inrichtingen zijn:
a) Majoritairement composés de matériaux recyclés; a) Grotendeels samengesteld uit gerecycleerde materialen;
b) Gérés afin d’être revalorisés après utilisation (réutilisation, b) Revaloriseerbaar na gebruik (hergebruik, recyclage, ...);
recyclage, ...) ;
3° La publicité commerciale est interdite; 3° Commerciële reclame is verboden;
4° Les clôtures dérogatoires ne peuvent pas : 4° De afwijkende omheiningen mogen:
a) S’écarter des exigences de l’annexe 4, titre I, relatives à la a) Niet afwijken van de eisen van bijlage 4, titel I, betreffende de
dimension des clôtures, à leur rigidité ou aux dimensions des dimensionering van de omheiningen, de stijfheid ervan en
logos; afmetingen van de logo’s;
b) Mettre en péril la lisibilité de la situation en voirie; b) De herkenbaarheid van de wegsituatie niet in gevaar brengen;
c) Causer un problème avec le contraste, la réflexion de la lumière, c) Geen probleem veroorzaken met het contrast, lichtreflectie, het
```

### brussels-roadworks-decree-2019-gazette-annexes p-aa884ea9980ebb2b80c09cff (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
l’usage des couleurs des dispositifs dérogatoires dans le contexte gebruik van kleuren van de afwijkende inrichtingen in de
urbain; stedelijke context;
d) Mettre en péril la sécurité des usagers de la voirie; d) De veiligheid van de weggebruikers niet in het gedrang
brengen;
e) Entraîner des nuisances complémentaires de quelque ordre que e) Geen extra overlast van welke aard dan ook met zich meebren-
ce soit (sonores, vibratoires, etc.). gen (lawaai, trillingen, enz.).
```

### brussels-public-road-works-ordinance-2018 p-62803eb56b32de6f839c90c6 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018 p-94b97f2d540930087f62017f (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018 p-f2a90b4dc1681f077459cdb6 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van geco�rdineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 23. Contenu de la déclaration d'exécution de chantier
§ 1er. Le dossier de déclaration d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° La période d'exécution envisagée;
La durée estimée du chantier.
§ 2. Le cas échéant, le dossier de déclaration d'exécution de chantier contient les informations complémentaires suivantes :
1° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement ou de l'arrêt de substitution temporaire éventuellement proposé par l'impétrant et l'avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée;
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant.
```

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 24. Dispense de conditions particulières d'exécution
§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :
1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;
2° Etre exécuté en vingt-quatre heures maximum;
3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.
Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre.
§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition.
LIVRE III. - EXECUTION D'UN CHANTIER
TITRE 1er. . - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-road-works-implementing-decree-2019-04-04 p-c44ba7ecb023e84fdf00ac30 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 2. Habilitation
Les missions d'administrateur qui incombent à la Région de Bruxelles-Capitale sont exercées par la Direction Coordination des Chantiers de Bruxelles Mobilité.
```

### brussels-road-works-implementing-decree-2019-04-04 p-e5ddd191bd54c475d2df97c3 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 3. Ordre de priorité et dérogation
Les impétrants et les administrateurs conçoivent, organisent, gèrent, autorisent et contrôlent les chantiers de manière à préserver autant que possible, autour du chantier, la viabilité de la voirie, dans le respect du présent arrêté et de ses annexes 3 et 4.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :
1° aux usagers actifs ;
2° aux véhicules de transport en commun;
3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;
4° aux autres véhicules à moteur.
TITRE 3. - LA COMMISSION DE COORDINATION DES CHANTIERS
```

### brussels-road-works-implementing-decree-2019-04-04 p-b7bb492d87aa2ebb3570b4a6 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 4. Organisation et fonctionnement
§ 1er. La Commission adopte et soumet à l'approbation du Gouvernement un règlement d'ordre intérieur, qui règle notamment :
1° le mode de convocation aux réunions;
2° la présentation des ordres du jour et des procès-verbaux des réunions;
3° le mode de remplacement du président en l'absence de celui-ci;
4° les modalités de calcul des jetons de présence et du remboursement des frais visés au § 3;
5° les modalités de la désignation éventuelle d'experts indépendants.
§ 2. Lorsqu'un membre effectif est empêché, il se fait remplacer par son suppléant et en avise le Secrétariat permanent.
En cas de vacance du mandat d'un membre ayant voix délibérative, pour quelque cause que ce soit, le membre suppléant siège jusqu'à ce qu'un remplaçant soit nommé.
Les membres de la Commission de coordination des chantiers ayant voix délibérative peuvent être révoqués par le Gouvernement soit en cas de manquements graves dans l'exercice de leur mission soit en cas d'absence sans juste motif à plus de trois séances consécutives de la Commission.
§ 3. Les membres de la Commission ayant voix délibérative, ainsi que ceux représentant les zones de police, perçoivent des jetons de présence chaque fois qu'ils participent à une réunion d'une durée d'au moins une heure et demie. Ils ont droit, en outre, au remboursement des frais exposés pour l'exercice de leur fonction.
Le total des jetons de présence que peut percevoir chaque membre est limité à 12.000 euros bruts par an. La valeur du jeton de présence est fixée à 60 euros bruts maximum pour chaque membre, à l'exception de celui qui préside la réunion de la Commission ou de la sous-commission, pour lequel cette valeur est fixée à 300 euros bruts maximum.
Les montants mentionnés à l'alinéa précédent suivent l'évolution de l'indice santé, conformément à la loi du 1er mars 1977 organisant un régime de liaison à l'indice des prix à la consommation du Royaume de certaines dépenses dans le secteur public.
Le remboursement des frais exposés pour l'exercice de leur fonction est limité, pour chaque membre, à 25 % du montant annuel de ses jetons de présence, après présentation de la preuve.
```

### brussels-public-road-works-ordinance-2018 p-4e72f7354ff8b3edf0f098b9 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 62. Alle afsluitings- en signalisatiematerieel alsook alle elementen die toelaten de verplaatsingen van de actieve gebruikers te verzekeren moeten voorzien zijn van een inrichting die toelaat hun eigenaar of de verantwoordelijke persoon te identificeren.
De Regering kan deze verplichting uitbreiden tot ander materieel dat op de bouwplaats aanwezig is.
Afdeling 3. - Bouwplaatsbeheer
Bouwplaatsbeheer
```

### brussels-public-road-works-ordinance-2018 p-9c7ea8d64fbe4baa0db53cc9 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 63. � 1. Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren.
Te dien einde moet de verzoeker :
1� het terrein van de bouwplaats afsluiten met afsluitingen ;
2� de aanhorigheden van de openbare weg gelegen op het terrein van de bouwplaats en in de onmiddellijke omgeving, beschermen ;
3� het terrein van de bouwplaats en de onmiddellijke omgeving in goede staat houden wat betreft orde en netheid ;
4� signalisatie aanbrengen op zijn terrein en in de omgeving ;
5� verlichting aanbrengen op zijn terrein en in de onmiddellijke omgeving ;
6� indien nodig, de bouwplaats in fasen uitvoeren ;
7� het verkeer van de bouwplaatsvoertuigen over vastgestelde routes regelen ;
8� langs het terrein van de bouwplaats, op de openbare weg, de ruimte aangeven die is voorbehouden voor de verplaatsingen van de actieve gebruikers ;
9� langs het terrein van de bouwplaats en de onmiddellijke omgeving, het verkeer verzekeren van voertuigen die een openbare dienst verzekeren ;
10� de toegang tot de naburige gebouwen verzekeren ;
11� zorgen voor de toegang tot de ingangen van metrostations, haltes van het openbaar vervoer, taxistandplaatsen, zones voor het laden en lossen van goederen en plaatsen en installaties voor personen met beperkte mobiliteit ;
12� geen enkel materiaal, materieel, toestel of voertuig van de bouwplaats buiten zijn terrein plaatsen.
De Regering kan de bovenstaande voorschriften nader bepalen en eender welk ander voorschrift vaststellen dat van aard is de leefbaarheid van de openbare weg te verzekeren en de afsluitingen en de omgeving van de bouwplaats te verfraaien.
� 2. Tijdens de werken en voor zover de leefbaarheid van de openbare weg dit vereist, mag de bestuurder, mits gegronde motivering, aan een verzoeker bevelen zijn werken stil te leggen en ze, in voorkomend geval, te hervatten op de door hem bepaalde datum.
Werfuren
```

### brussels-public-road-works-ordinance-2018 p-07b5cb1361b4a5b469b7ede9 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 64. � 1. De verzoeker is gehouden op alle werven werken te organiseren op een manier waardoor de duur van de werken wordt beperkt ; in dit verband moet hij gebruik maken van de meest uitgebreid mogelijke werfuren waarbinnen hij geautoriseerd is te werken. De Regering kan bepaalde werven vrijstellen van deze verplichting wegens van hun miniem belang of wegens van het gebrek aan pertinentie van deze vereiste voor de betrokken werf.
De wegbestuurder kan op elk moment aan de verzoeker vragen om het voorgaande lid te rechtvaardigen.
� 2. Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden.
Binnen dit kader, kan een onderscheid gemaakt worden tussen verschillende categorie�n van werken, zoals :
- de werken die plaatsvinden in een tunnel ;
- de werken in open lucht met betrekking tot tramlijnen ;
- andere werken in open lucht ;
- onafhankelijk van de omgeving waarin ze plaatsvinden, de werken die geen geluidsoverlast en/of trillingen veroorzaken.
� 3. De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van � 2.
In dit kader, dient de verzoeker :
- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;
- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan.
HOOFDSTUK 3. - Aan het einde van de bouwplaats
Einde van de bouwplaats
```

### brussels-brudalex-2016 p-ef5ecd1f1d70991cfc21d3e0 (context by lk-5bdff624-04c8-4105-89c1-6797e8f580dc)

```text
Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan.
§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef9d29db7e7167192a2b30fb (cited by lk-5bdff624-04c8-4105-89c1-6797e8f580dc)

```text
Art. 4.9.3. [1 § 1. Een door een bodemverontreinigings-deskundige vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan een geregistreerde beheerorganisatie.
Een door een geregistreerde beheerorganisatie vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan Leefmilieu Brussel.
§ 2. Indien gronden of gerecycleerde granulaten in of op de bodem gebruikt worden in tegenstrijd met de bepalingen van dit hoofdstuk, wordt het betrokken perceel ingeschreven in categorie 0 van de inventaris van de bodemtoestand, tenzij het reeds ingeschreven is in categorie 4.
Het verwijderen van deze gronden of gerecycleerde granulaten gebeurt overeenkomstig de bepalingen van de ordonnantie bodem.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 2. [1 - Algemeen gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-7b1bebdb0842629d66cd451d (context by lk-5bdff624-04c8-4105-89c1-6797e8f580dc)

```text
Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### road-works-signalling-ministerial-decree-1999 p-531bee79f0e545f0f4cac297 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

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

### road-works-signalling-ministerial-decree-1999 p-f700156632f75ea2e42c9cdd (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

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

### road-works-signalling-ministerial-decree-1999 p-b9f54714fe083f514e858f07 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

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

### road-works-signalling-ministerial-decree-1999 p-09163eaf5d12d26e7e46c833 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
4.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk, of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
4.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden.
4.2.1° Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting, aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dit geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.2.2° Signalisatie ter plaatse aan het begin van het werk :
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag vervangen worden door of aangevuld met een inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.2.3° Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
```

### road-works-signalling-ministerial-decree-1999 p-395ec86b3b08b527bf0b65e8 (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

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

### road-works-signalling-ministerial-decree-1999 p-60f4bf01e0b014bb43515700 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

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

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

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

### ghent-infrastructure-works-regulation-2021 p-e0ec7cd47883800fdc3d6590 (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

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

### ghent-infrastructure-works-regulation-2021 p-28039aa2de438ee5a6885df8 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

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

### civil-code-book-7-act-2026 p-a272e4b4b423b2940a3ca0ee (context by lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 7.3.17. Beginsel
De huurder betaalt de huurprijs en de kosten te zijnen laste.
```

### civil-code-book-7-act-2026 p-00287c2f0a90f40f5fbb8765 (cited by lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 7.3.18. Indexering van de huurprijs
§ 1. De huurprijs wordt niet geïndexeerd.
Wanneer partijen overeenkomen dat de huurprijs kan worden geïndexeerd, staat het hen vrij de index en de wijze van indexering van de prijs te bepalen. Deze aanpassing wordt alleen gedaan als de belanghebbende partij daar schriftelijk om verzoekt.
§ 2. Als partijen bij de huur van een onroerend goed een indexering van de huurprijs overeenkomen op basis van de kosten van levensonderhoud, is de indexering maar een keer per huurjaar toegelaten en ten vroegste op de verjaardag van de inwerkingtreding van het huurcontract. De huurprijs wordt aan de kosten van levensonderhoud aangepast op basis van de schommelingen van het indexcijfer dat daartoe berekend en benoemd wordt, hierna het gezondheidsindexcijfer genoemd.
De geïndexeerde huurprijs mag niet hoger zijn dan de basishuurprijs vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
De basishuurprijs is de prijs die volgt uit het contract of uit een vonnis, met uitsluiting van alle kosten en lasten die het contract uitdrukkelijk ten laste van de huurder legt.
Het nieuwe indexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan die van de verjaardag van de inwerkingtreding van de huur.
Het aanvangsindexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan de maand tijdens welke het contract is gesloten of van de maand waarop de huurprijsherziening is in werking getreden.
De vordering van de verhuurder tot betaling van het bedrag dat volgt uit de indexering van de huurprijs aan de kosten van levensonderhoud verjaart na een jaar vanaf de opeisbaarheid.
Deze paragraaf is van dwingend recht ten voordele van de huurder. Wanneer de contractuele bepalingen zouden leiden tot een hogere huurprijs dan diegene die berekend is volgens deze paragraaf, dan kan de huurprijs worden ingekort tot de prijs berekend volgens deze paragraaf.
```

### civil-code-book-7-act-2026 p-75b24971ea3317c65b08bd7c (context by lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 7.3.19. Kosten
§ 1. De huurder draagt de kosten om het goed te gebruiken en het genot ervan te hebben.
De Koning kan een lijst vaststellen van de kosten om het goed te gebruiken en het genot ervan te hebben voor de huur van een onroerend goed.
§ 2. Bij de huur van een onroerend goed komen alle aan de huurder opgelegde kosten en belastingen overeen met de werkelijke uitgaven, tenzij wordt overeengekomen dat deze forfaitair worden bepaald.
De kosten en belastingen worden in een afzonderlijke rekening opgenomen. De stukken die van deze uitgaven doen blijken, worden fysiek of digitaal ter beschikking gesteld.
Bij de huur van een onroerend goed bestaande uit meerdere eenheden waarvan het beheer wordt waargenomen door een persoon, wordt aan de verplichting bedoeld in het tweede lid voldaan zodra de verhuurder aan de huurder een opgave van de kosten en belastingen doet toekomen en aan de huurder de mogelijkheid biedt de stukken in te zien zonder verplaatsing.
Deze paragraaf is van dwingend recht ten voordele van de huurder.
```

### social-penal-code-2010 p-a16320018968adeabedc8c48 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 233. Onjuiste of onvolledige verklaringen betreffende de sociale voordelen
```

### social-penal-code-2010 p-c8dc74f40e8243c3b57e74a7 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 229. Tewerkstelling van een werkloze of van een persoon die een uitkeringsverzekering geniet
Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die een persoon
doet werken of laat werken van wie hij weet dat deze uitkeringen wegens primaire ongeschiktheid of invaliditeit
geniet krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen,
gecoördineerd op 14 juli 1994, of dat die werkloosheidsuitkeringen geniet waarop hij geen recht heeft uit hoofde
van die tewerkstelling.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
HOOFDSTUK 10. - De inbreuken van valsheid, van het gebruik van valse stukken, van onjuiste of onvolledige
verklaringen en van oplichting in het sociaal strafrecht
```

### social-penal-code-2010 p-4c3bdc6889985bcf36129f53 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 230. Definities
Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° " sociaal voordeel " : een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming
die verleend of toegekend wordt op grond van de wetten en besluiten betreffende één van de aangelegenheden
die vallen onder de bevoegdheid van de arbeidsgerechten;
2° " bijdrage " : een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten betreffende één
van de aangelegenheden die vallen onder de bevoegdheid van de arbeidsgerechten.
```

### social-penal-code-2010 p-7ce9a3031f0ce58a2010394a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 231. Uitsluitingen
De in de artikelen 232 tot 235 bedoelde sancties worden toegepast met uitsluiting van de toepassing van [1 de
artikelen 451, 479, 480 en 691 van het Strafwetboek]1.
----------
(1)<W 2026-03-16/16, art. 55, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-3f91a00b79a77682a359f6b3 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
, loon- en tewerkstellingsvoorwaarden, wordt er rekening gehouden met dit gebrek aan informatie bij het bepalen
van de sanctie overeenkomstig het eerste en derde lid van dit artikel.]1
Pagina 62 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2020-06-12/05, art. 18, 046; Inwerkingtreding : 30-07-2020>
(2)<W 2026-03-16/16, art. 1, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-e883483edb6eb643587bd161 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 110/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze
van de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties.]1
[2 Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het
maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 31, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 4. - De op de administratieve geldboeten toepasselijke regels
```

### social-penal-code-2010 p-ccdc2aa03a0518de161c4b2a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 111.Herhaling
[1 In geval van herhaling binnen de drie jaar die volgen op een administratieve of gerechtelijke beslissing tot
schuldigverklaring, op een administratieve beslissing tot oplegging van een administratieve geldboete van niveau
1, 2, 3 of 4 of op een gerechtelijke beslissing tot veroordeling tot een sanctie van niveau 1, 2, 3 of 4, kan het
bedrag van de administratieve geldboete op het dubbele van het maximum worden gebracht.
Deze termijn van drie jaar gaat in op de dag waarop de administratieve beslissing niet meer vatbaar is voor
beroep of op de dag waarop de gerechtelijke beslissing in kracht van gewijsde is gegaan.
De termijn wordt van de zoveelste tot de dag vóór de zoveelste berekend, vanaf de dag na de handeling of
gebeurtenis die er aanleiding toe geeft.
Deze regels zijn ook van toepassing in geval van herhaling binnen de voormelde termijn van drie jaar die volgt
op een administratieve beslissing tot schuldigverklaring of tot het opleggen van een administratieve geldboete
van een overheid die afhangt van de gefedereerde entiteiten, voor inbreuken van sociaal strafrecht, of op
gerechtelijke beslissingen tot veroordeling of tot schuldigverklaring met betrekking tot deze inbreuken.]1
----------
(1)<W 2024-05-15/19, art. 53, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-d5a23f2f5a12f32e12046dec (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
----------
(1)<W 2020-06-12/05, art. 19, 046; Inwerkingtreding : 30-07-2020>
```

### social-penal-code-2010 p-90ffbba0fe38bf8907e94c54 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 115/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet
nemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4.]1
[2 Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het
maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 33, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-ea0f0eb783e909530305d0ec (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 116. Uitstel
```

