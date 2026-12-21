# ADR 0059 — Full legal context for proposition writers

Status: accepted by the agent on 2026-12-11 at the owner's request ("yes" to giving the writer the full article, its neighbouring articles and the texts that amend it). This is repository research tooling. It changes no application code, compliance rule, sign-in, session or personal-data handling, and it reverses no owner decision.

## Context

The LR5 review results (624 result files, 2026-12-11) show that 272 of the 1,660 propositions reviewed so far (16%) had a MAJOR or CRITICAL finding at their first review, and that the improver accepted all but 5 of 584 such findings. Most defects come from writing, not from review or improvement. The largest groups are missing exceptions (26% of MAJOR findings) and out-of-date versions (16%). By cause, the writer most often lacked text it was never shown: another archived instrument (an amendment, an implementing decree, a sector agreement) or other provisions of the same instrument (the next paragraph, a neighbouring article, a scope article).

A research package gives the writer the signal passages of one source. Of the passages that reviewers later cited as missing from the same instrument, the package had held 18 of 120.

## Decision

`scripts/legal-context.py` builds a context bundle for a research package (`--package`), for given passages (`--source`, `--passage`) or for an existing proposition (`--proposition`). It extracts every archived source once and caches the result under `.cache/legal-context/`, keyed by the source manifest. The bundle holds:

1. the whole article of each assigned passage, not only the assigned passage;
2. other articles of the same instrument that refer to the target article, derogations first;
3. the articles of the same instrument that the target cites;
4. articles of other instruments that the target cites, such as the binding article behind a guidance page;
5. other archived texts that cite the target article together with the instrument's date and type, derogations first and guidance last, marked as guidance;
6. the same article in other archived versions or copies of the instrument;
7. scope and definition articles, and the neighbouring articles;
8. the amending acts named in Justel markers, and whether they are archived;
9. a list of linked archived instruments, and the existing propositions that cite each part shown.

All links are mechanical: article labels, article references, and instrument dates preceded by a word of the right type. A bundle is a reading list, not a legal conclusion. It says that an empty section does not prove that no exception, amendment or derogation exists. Research assignment pages tell writers to run the command before writing.

## Evidence

Measured against the first-review MAJOR findings whose explanation names a passage missing from the record (150 findings, 242 passages still in the archive), with the bundle built from the passages the record cited:

| Missing passage | In the original research package | Shown in the bundle | Instrument named in the bundle's linked list |
|---|---:|---:|---:|
| Same instrument | 18 of 120 | 89 of 120 | — |
| Other instrument | 0 of 122 | 5 of 122 | 46 of 122 |

A blind regeneration check on 8 randomly drawn records whose first review found a MAJOR missing condition, exception or limit: separate Opus writers rewrote each record from the passages it cited (A) or from the bundle (B), and a separate grader compared both with the reviewer's finding without knowing which was which. The defect was avoided in 3 of 8 with the bundle and 1 of 8 without it; it was repeated in 0 of 8 with the bundle and 3 of 8 without it; the rest were partly fixed (5 with the bundle, 4 without). The partial cases mostly needed another instrument or a point the bundle did not show. The sample is small and the result is an indication, not a measurement.

Bundles take a few seconds after the first cached run (about 30 seconds) and are typically 20,000 to 70,000 characters.

## Consequences

Writers see most same-instrument exceptions and conditions. Cross-instrument text is found only when the other text cites the article with the instrument's date, so most cross-instrument defects remain a reading task; the linked list names the instrument in about a third of those cases. Mechanical article labels have known gaps: guidance pages that quote "artikel 50 van de wet ..." can be labelled as that article, and PDF text ranges without labels fall back to neighbouring passages. The cache is local and is not committed.

## Amendment — explicit context gaps (21 December 2026)

Reserve every assigned article before gathering supporting context, including when a proposition cites several instruments. Collection limits apply to displayed supporting articles, not to their retrieval locators: preserve omitted source, article and passage IDs, and report detected but unresolved internal and dated external article references. Additional linked instruments retain their source IDs even outside the preview. Prepared review passage discovery includes the omitted passage locators and reports incomplete context; reviewers must retrieve material passages and resolve missing references or retain explicit limitations and findings. The bundle remains a mechanical reading aid: these diagnostics neither establish exhaustive legislative coverage nor change independent review or acceptance gates. Existing assessments, claims and evidence remain immutable.
