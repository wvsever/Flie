# P1-051 to P1-055 follow-up with newly archived texts — 2026-12-08

Follow-up of [P1-051](p1-051.md), [P1-052](p1-052.md), [P1-053](p1-053.md), [P1-054](p1-054.md) and [P1-055](p1-055.md). Those batches listed texts they could not read. The texts below were archived and indexed afterwards. This follow-up read the relevant articles, updated the propositions whose limitations said a text was missing or unverified, and wrote new propositions where a new text supports a distinct claim relevant to Flie. Every proposition stays PROPOSED with `review: null`. They are unreviewed research, not legal advice and not executable rules.

Validation: `python3 scripts/legal-review.py check > /dev/null` exits 0 after the last write (3845 propositions in the repository at that moment, all PROPOSED, including uncommitted files of the parallel P1-056 to P1-060 batches). Every new quote was checked programmatically as an exact substring of the re-extracted passage text (same loader and block join as `legal-review.py`) before the file was written, every evidence item is used by at least one claim, and no proposition ID changed. Each changed limitation starts "8 December 2026 follow-up:". The proposition files were formatted with `prettier --write`; the Markdown reports keep the compact table layout of the existing batch reports, because prettier would realign every table in the five batch reports. No registers, propositions README, sources or code were edited, and nothing was committed.

### 1. Texts consulted

| Source | What was read | Used for |
|---|---|---|
| `eidas-regulation-910-2014-consolidated-2024-05-20` | Arts. 2, 3 (points 10-12, 48-49), 24(2), 24 bis(10), 25, 26, 45 decies, 45 undecies; consolidation header | XII.15, XII.28, Book 8 arts. 8.1 and 8.25; two new propositions |
| `eu-gpsr-regulation-2023-988` | Arts. 1-3, 9, 12, 20, 50-52; recital on services | IX.8 §§ 1-5 |
| `eu-distance-financial-services-directive-2023-2673` | New art. 11 bis of Directive 2011/83/EU; art. 2 (transposition and application) | VI.61/2 |
| `eu-odr-repeal-regulation-2024-3228` | Arts. 1-2, 5 | XVI.4 § 4 |
| `eu-accessibility-act-directive-2019-882` | Arts. 2-4, 32 | VIII.58-VIII.59 |
| `price-indication-order-form-royal-decree-1996-06-30` | Whole decree (arts. 1-22, annex) | VI.4, VI.88; three new propositions |
| `email-advertising-royal-decree-2003-04-04` | Arts. 1-4, report to the King, Council of State opinion | XII.13; two new propositions |
| `qualified-archiving-standards-royal-decree-2019-03-29` | Arts. 1-3, preamble, annex table | Annex I to Book XII title 2 |
| `judicial-code-part-5-seizure-1967` | Arts. 1409-1412quinquies | VII.147/2; two new propositions |
| `fps-finance-late-payment-rate-page`, `fps-finance-legal-interest-rates-note-2026-h2` | Rate statement; information note (guidance, not law) | XIX.4 |
| `late-payment-act-2002` (already archived) | Art. 5 | XIX.4 cap |

`pc124-drivers-working-time-royal-decree-2009-07-12` was not linked to these batches and was not used.

### 2. Propositions changed (15) and created (9)

**Changed** (claims corrected or added, new evidence, limitation rewritten):

- [lk-a49141bb-7d26-480d-bab4-30cbac559f8d](../propositions/lk-a49141bb-7d26-480d-bab4-30cbac559f8d.json) (VI.61/2 withdrawal function): timing claim added from Directive (EU) 2023/2673 (art. 11 bis § 1; adopt by 19 December 2025, apply from 19 June 2026). The Belgian commencement (14 August 2026) is later than the directive's application date; the limitation records both dates.
- [lk-09ca9762-712a-4efc-8b99-92effc3af163](../propositions/lk-09ca9762-712a-4efc-8b99-92effc3af163.json) (IX.8 § 4 notification): three conditions added from the GPSR: consumer products notified through the Safety Business Gateway (arts. 9(8), 12(4)), accident reporting (art. 20), repeal of Directive 2001/95/EC from 13 December 2024 with references read as references to the Regulation, and services outside the Regulation.
- [lk-0002198c-1858-4b39-aae4-e1b225b203d6](../propositions/lk-0002198c-1858-4b39-aae4-e1b225b203d6.json) (IX.8 §§ 1-3): condition added on the GPSR's directly applicable manufacturer and distributor duties for consumer products (arts. 9, 12, 50).
- [lk-d96207e3-47d8-42da-b8e7-db575758c725](../propositions/lk-d96207e3-47d8-42da-b8e7-db575758c725.json) (XVI.4): condition added: the § 4 reference to Regulation (EU) 524/2013 points to a Regulation repealed from 20 July 2025 (complaint submission stopped 20 March 2025). The repeal is now verified.
- [lk-dd622376-ff6d-4f26-9bfd-058d765434db](../propositions/lk-dd622376-ff6d-4f26-9bfd-058d765434db.json) (VIII.58-VIII.59): exception added from Directive (EU) 2019/882 art. 4(5) (micro-enterprises providing services are exempt) and timing from art. 2(2). The limitation records two readings of the micro-enterprise rule.
- [lk-e6afc984-3f46-48ac-b91a-aa98793280b5](../propositions/lk-e6afc984-3f46-48ac-b91a-aa98793280b5.json) (VI.4 total price): the condition "no such royal decree was checked" was corrected. The 1996 decree requires a quotation on request for non-homogeneous services of a mainly non-intellectual nature (arts. 16-17) and sets how homogeneous service prices are shown (art. 13).
- [lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0](../propositions/lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0.json) (VI.88 order form): the condition "no royal decree was checked" was replaced by the art. 19 contents of the 1996 decree.
- [lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa](../propositions/lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa.json) (XII.13 e-mail advertising): the exception "the King may provide exceptions" now states the two exceptions of the 2003 decree (own customers under three cumulative conditions; impersonal addresses of legal persons).
- [lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6](../propositions/lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6.json) (Book 8 art. 8.25): condition added on EU-level qualified electronic archiving (eIDAS arts. 3(49), 45 decies). The limitation that Book XII title 2 was not read is replaced; it was read in P1-055.
- [lk-70f18cd8-da87-47a4-8275-6c86bba0512d](../propositions/lk-70f18cd8-da87-47a4-8275-6c86bba0512d.json) (XII.15): eIDAS art. 3(10) and 3(12) quoted. Both are unchanged original text in the 2024 consolidation, so the Code's cross-references still hold.
- [lk-a28c7b32-8402-48b8-84e7-77998113d30d](../propositions/lk-a28c7b32-8402-48b8-84e7-77998113d30d.json) (Book 8 art. 8.1): condition added from eIDAS art. 25: a qualified signature equals a handwritten one, and other signatures cannot be refused solely for being electronic or not qualified.
- [lk-e28fad42-2512-4d0b-b508-050150199e3f](../propositions/lk-e28fad42-2512-4d0b-b508-050150199e3f.json) (VII.147/2 wage assignment): quantity claim added from Judicial Code arts. 1409 and 1411 (net basis, protected floor, top ceiling, yearly indexation).
- [lk-b6a857d7-f312-4731-8db5-c5283006f198](../propositions/lk-b6a857d7-f312-4731-8db5-c5283006f198.json) (XIX.4 consumer late interest): quantity claim added from the Act of 2 August 2002 art. 5 and the FPS Finance guidance (10.5% for the second half of 2026). The limitation records two readings of the cap (see section 3).
- [lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607](../propositions/lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607.json) (XII.28 self-operated qualified archive): condition added. In the 2024 eIDAS text, points (a) and (d) of art. 24(2), which art. XII.28 cites, have new wording, (i) is a termination plan, and eIDAS now defines qualified archiving without a self-operated variant.
- [lk-8ea71f17-660b-49a7-a2eb-613aed6a00b9](../propositions/lk-8ea71f17-660b-49a7-a2eb-613aed6a00b9.json) (annex I qualified archiving): condition added from the royal decree of 29 March 2019. The listed standards give a presumption of compliance and are not compulsory.

**Created:**

- [Royal decree of 4 April 2003, art. 1: no prior consent for e-mail advertising to own customers (contact details obtained directly at a sale, similar own products or services, free objection offered at collection) or to impersonal addresses of legal persons](../propositions/lk-f3627c82-e3b5-4131-a008-7463bb6a3346.json) — `p-945a93915a0e24d5fe9c346b`, `p-2838eedf27730e3cd0555d29`, `p-b152d3bf230e14506917cb99`
- [Royal decree of 4 April 2003, art. 2: a free objection without reasons; the sender acknowledges by e-mail within a reasonable time, honours it and updates its lists](../propositions/lk-fb432fc6-c99b-4f85-aaeb-7d0461593354.json) — `p-861aea5805f23d9f547c7603`, `p-f22688c3f959cf6210d9d170`, `p-b152d3bf230e14506917cb99`
- [Royal decree of 30 June 1996, arts. 16-17: quotation on request for non-homogeneous services of a mainly non-intellectual nature, with identity and register number, services, lump-sum or determinable price, date and validity, estimated duration](../propositions/lk-af703a82-1ade-4da7-ab00-adeba4bf671a.json) — `p-5cc4279ed734633a916d50d7`, `p-28b496a9275d8c35bb4ad432`, `p-387ee705942ac2ca51014527`, `p-c85c45e6e662e31bd4d99e6c`, `p-3207ce69490222401948bf65`
- [Royal decree of 30 June 1996, art. 18: the consumer is told the price of a quotation before it is drawn up, unless it is free](../propositions/lk-9c1fbc4d-e946-425b-a240-44689505fa36.json) — `p-fccb047e2925b48aeefc69e7`, `p-5cc4279ed734633a916d50d7`, `p-c85c45e6e662e31bd4d99e6c`
- [Royal decree of 30 June 1996, art. 19: order-form contents (identity, date and serial number, description, unit price, quantity and total, deposit, balance, delivery date, signature)](../propositions/lk-e50cc514-7fc7-469a-96d2-f49651165cec.json) — `p-b3548b807026874df61e4b5b`, `p-9633cc39458e5ac7a79f5922`, `p-c85c45e6e662e31bd4d99e6c`
- [Judicial Code arts. 1409-1412: attachable and assignable part of wages in slices, child reduction, aggregation on net income, meal vouchers protected, yearly indexation, maintenance exception](../propositions/lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4.json) — `p-909881aa5c4c86e7ca8eabb9`, `p-f0e12d2f86d0b78adbeaa24c`, `p-fc12d8b5553c0fedae2f55b9`, `p-5c2fb5b5be282664ca75eeae`, `p-6f2e0a27b7c1424efe1e5e1f`, `p-c2d1848bb1cfd535734573e9`
- [Judicial Code art. 1411bis: a payer of wages into a current account gives its bank the special protected-income code; omission is a level-1 offence, fine up to EUR 40,000 (from 1 September 2026)](../propositions/lk-5d4005b8-410b-4fc2-af63-613b833769fa.json) — `p-a91bc3fc6b273bd6d843e301`, `p-fa421cbd0164e47cb298d7c8`
- eIDAS arts. 3, 25 and 26: legal effect of electronic signatures; qualified equals handwritten; requirements of an advanced signature (`lk-2627ad6d`, merged into [lk-06fbea06](../propositions/lk-06fbea06-e6de-4830-a49d-6fa645542488.json) on 9 December 2026) — `p-3318ae33ffca77bf31a5a82c`, `p-78c3b44df7da5ddc0de2e9da`, `p-31287c6048bc3d563ae7b3bd`, `p-78fab9a7c0806617578c78c7`, `p-6669363459f4dba858ecf99e`
- [eIDAS arts. 3(48)-(49), 45 decies and 45 undecies (Regulation (EU) 2024/1183): electronic archiving, presumption of integrity and origin only for qualified services](../propositions/lk-97e0f95e-dab7-45ba-9359-0bdf076a835d.json) — `p-bdf6fbf114d9c4903923cb55`, `p-bfcbf714b305cd30f6ed95c0`, `p-8b537aa1944dc6bd1a3b1ba9`, `p-f73bc961f64324137555f06d`, `p-6669363459f4dba858ecf99e`

Duplicates: before writing, `docs/legal-knowledge/propositions/` was searched for each new source ID and for arts. 1409-1412, e-mail exceptions, order-form contents and eIDAS arts. 25 and 45 decies. No proposition cited any of the new sources. The only related one is the circular on simplified tax garnishment (`lk-1bfd87fe-7b67-436b-8c60-d93733da988d`), which the wage-attachment proposition links to. Not changed: `lk-73cbd1d3-1ce1-4410-849a-882886e87268` (VI.89 proof document). The 1996 decree does not cover the proof document, so its royal decree is still unknown.

### 3. Contradictions, blockers, findings

- **Book IX against the GPSR.** Art. IX.8 § 4 tells producers and distributors to notify the Belgian Central Contact Point and still cites Directive 2001/95/EC. The GPSR repealed that directive from 13 December 2024 and, for consumer products, requires notification to the market surveillance authorities through the Safety Business Gateway. The archived Code (to 4 August 2026) shows no alignment. For services and for products used only by workers, Book IX remains on the Regulation's text.
- **VI.61/2 against Directive (EU) 2023/2673.** The directive required application from 19 June 2026; the Belgian article commenced on 14 August 2026. The directive does not itself bind a company. The Belgian date is the one the archived text gives.
- **XVI.4 § 4 cites a repealed Regulation.** Regulation (EU) 524/2013 was repealed from 20 July 2025, but the archived Code still cites its art. 14.
- **Micro-enterprises under the accessibility rules.** Directive (EU) 2019/882 art. 4(5) exempts micro-enterprises providing services. Code art. VIII.59 § 2 only lets the King exclude them, and no royal decree was found. This changes no Flie behaviour (Flie is not an in-scope consumer service), so it is documentation only and is not entered in the open-question register here.
- **XIX.4 cap: two readings.** (a) The cap is the rate published under art. 5, second paragraph, of the Act of 2 August 2002, which includes rounding up to the next half point: 10.5% for the second half of 2026 according to FPS Finance. (b) The cap is the reference rate plus eight points without rounding, which may be lower. The Gazette notice for the second half of 2026 is not archived (the FPS note leaves its date blank), so the applicable figure stays *unknown* and 10.5% is guidance only. If a Flie feature ever computes consumer late interest, this would need an open-question entry for the company to settle. That is not done here because registers were out of scope.
- **eIDAS 2024/1183 and Belgian qualified archiving.** The EU now defines a qualified electronic archiving service (QTSP only, with a presumption of integrity and origin). Art. XII.28 still cites the 2016 numbering of art. 24(2), whose points (a) and (d) were replaced and (j) deleted. How the Belgian self-operated qualified archive fits the EU regime is unverified.
- **Wage-attachment amounts are base amounts.** The euro amounts in art. 1409 are tied to the November 2022 index. The 2026 amounts come from the royal decree of 3 December 2025, which is not archived.
- **Legal basis of the 1996 and 2003 decrees.** Both were adopted under laws that the Code of Economic Law replaced (Act of 14 July 1991; Act of 11 March 2003). Their continued effect as implementing decrees of Code arts. VI.7, VI.88 and XII.13 is assumed, not verified. The 1996 Justel text is updated only to 1 October 2004.

**Blockers:** none.

### 4. Open points / remaining work

- Royal decree of 3 December 2025 (2026 attachable-wage amounts) and the royal decree defining the protected-income code of Judicial Code art. 1411bis § 3.
- Gazette notice of the late-payment rate for the second half of 2026, and the ECB reference rate it is based on.
- Whether Book IX (product safety) was amended after 4 August 2026 to align with the GPSR, and the current Belgian contact point behind the Safety Business Gateway.
- Whether Belgium adopted a royal decree under art. VIII.59 § 2 (micro-enterprises).
- Transitional provisions keeping the 1996 and 2003 decrees in force under the Code, and amendments to the 1996 decree after 2004.
- The amending Regulation (EU) 2024/1183 itself (application dates of its provisions) and the Commission implementing acts on reference standards (signatures, qualified archiving).
- Royal decree on the VI.89 proof document, Directive 2011/83/EU (recital 26 on "substantial conversion") and Wage Protection Act arts. 27-35 remain unread.
