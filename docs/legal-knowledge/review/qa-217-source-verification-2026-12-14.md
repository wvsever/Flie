# Issue #217 — primary-source verification, 14 December 2026

[Back to review index](README.md) · [Issue #217](https://github.com/wvsever/Flie/issues/217) · [ADR 0055](../../adr/0055-personal-data-in-archived-legal-sources.md)

Non-blind source QA by GPT-6.2, inspected main `79f0a5b6d0b54aa9662aa4672eb24f03dfd4100f`. This is a documentary handoff, not a Factory result, independent final-digest review, proposition mutation or readiness attestation.

## ASTRID original Gazette verification

For [lk-1a816371](../propositions/lk-1a816371-209e-4a16-9ce1-baeef27d87e8.json), the archived Justel extraction loses the squared unit in Article 1 § 2, 3° of the royal decree of 15 December 2013 (NUMAC 2013000848). Previous PRs #236 and #342 correctly retain this limitation and the original quotation.

The authentic [Belgian Official Gazette of 4 February 2014, edition 1, PDF page 28 (printed page 9264)](https://www.ejustice.just.fgov.be/mopdf/2014/02/04_1.pdf#page=28) was visually inspected, both parallel language columns, not just machine-extracted text. The act begins on printed page 9264; Article 5 and signature continue on PDF page 29 (printed page 9265), also visually inspected. The preceding report and Council of State opinion begin on printed page 9259; these are distinct from the operative articles.

| Question | Authentic operative text, printed p. 9264 | Consequence |
|---|---|---|
| Art. 1 § 2, 1° | More than 150 persons expected in publicly accessible works | Strict threshold, not 150 or more |
| Art. 1 § 2, 2° | Underground space greater than 25 m², open to the public or storing specified dangerous substances or preparations | Strict area threshold plus the qualifying use |
| Art. 1 § 2, 3° | Dutch and French columns visibly print 2,500 m², with a superscript 2 | Strict area threshold whether publicly accessible or not; not metres or a linear distance |
| Art. 1 § 1 and Art. 4 | Planning application after commencement; first day of third month following publication | 1 May 2014, not publication date |

The three size criteria are alternatives; the new-construction condition must also hold. These criteria determine referral to the commission, not an automatic obligation to install coverage. The commission's conditional dossier power and decision procedure remain separately governed by the 2008 decree and parent Act.

The official individual HTML endpoints could not be opened and a direct binary download failed in this session. The visual verification resolves the earlier uncertainty about the authentic printed unit; the repository still needs a hash-bound source excerpt. Acquire only PDF page 28 for Articles 1–4 using `scripts/legal-pdf-excerpt.py` (one-based range 28–28), retaining the original edition SHA-256 and exact excerpt SHA-256, page mapping and verified publisher URL. Do not retain or upload the whole 234-page edition. Verify the excerpt's visual fidelity, identity, reuse, personal-data screening and indexing before import. If the full act is needed, review the following page and document why the additional page is required. Do not silently repair archived quotations: keep the original and bind the new authentic excerpt through a genuine Factory improvement and independent final review.

## Other #217 work

- [#342](https://github.com/wvsever/Flie/pull/342) is merged; the stale draft #233 is closed. The historical GPSR split parent remains unchanged; six active successors contain the consumer-use/service scope qualification.
- [#317](https://github.com/wvsever/Flie/pull/317) is merged; the obsolete pesticide draft #235 is closed. Cross-instrument current legal force, additional aquatic-risk zones, federal drift reduction and independent final reviews remain outstanding.
- The authentic ASTRID visual check is not a qualifying independent semantic review, and no new proposition or executable rule is introduced. Reconcile all 29 corrected IDs and affected successors with current Factory results before closing #217.
