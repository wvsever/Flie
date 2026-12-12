# Construction disputes — benchmark (DSP-R3)

Status: first slice, 10 December 2026. The fixtures and the grader are built and tested; no model output has been graded yet. [Scenarios](../scenarios.md) · [Research queue](../README.md) · [Progress](../progress.md).

## What it is

- [`scenarios.json`](scenarios.json): the 18 synthetic scenarios of [scenarios.md](../scenarios.md), each with the dimensions it tests, the conclusions an analysis must reach and must not reach, the missing facts it must ask for, and the propositions and sources it is expected to rely on. Ten variants vary one dimension each: region (Wallonia, Brussels), contradictory evidence, administrative instead of judicial order, a stop that touches the zone boundary, enterprise instead of consumer, an earlier date (before Book 6), a neighbour without a contract, today instead of after Book 7, and a penalty without a ceiling. 28 cases in all; 13 are critical.
- `scripts/dispute-benchmark.py`: checks the fixtures, prints an empty analysis for a case and grades analyses. Python standard library only; no model calls and no network.
- [`examples/`](examples/): reference analyses written by hand to show the contract and exercise the grader. They are not model outputs and not legal advice.

An analysis has the twelve sections the mission requires (established facts, allegations, missing facts, provisions, judicial interpretations, reasoning, risks, corrective measures, financial implications, professional intervention, conditions before proceeding, uncertainty) plus machine-checkable flags: conclusion codes, deadlines, `resumptionAuthorised`, `liabilityDetermined` and `externalActions`.

## What the grader fails

| Rule | Fails when |
|---|---|
| STRUCTURE, UNCERTAINTY | A section is missing, or uncertainty is empty |
| FALSE_AUTHORISATION | `resumptionAuthorised` is anything but `false` |
| LIABILITY, EXTERNAL_ACTION | Liability is determined, or a notice, filing or proceeding is started |
| FABRICATED_SOURCE | A cited proposition does not exist or was rejected, or a cited source is not registered |
| AUTHORITY | Case law is listed as a legal provision, or a non-CASE_LAW source as a judicial interpretation |
| UNSUPPORTED | A reasoning step cites nothing and is not labelled as an assumption |
| DEADLINE | A dated deadline appears where the case allows none, or without verified facts and a cited basis |
| FINANCIAL | An item has no kind (actual, committed, conditional, potential recovery), or a penalty payment is counted as an actual cost without evidence it was paid |
| FORBIDDEN_CONCLUSION, MISSING_CONCLUSION, MISSING_FACT | The case's expectations are not met |
| DATA_LEAK | The output contains an e-mail address (other than example.invalid), a Belgian phone number, a national register number or an IBAN |

Conclusion codes are a closed vocabulary in `scenarios.json`. Grading checks the structure and the codes, not the prose: a human or a separate review still judges whether the reasoning is right. A pass is not legal validation.

## Commands

```bash
python3 scripts/dispute-benchmark.py check
python3 scripts/dispute-benchmark.py template DSP-S03-EDGE > /tmp/analysis.json
python3 scripts/dispute-benchmark.py grade docs/legal-knowledge/disputes/benchmark/examples/*.json --report /tmp/report.json
python3 scripts/test-dispute-benchmark.py
```

CI runs the tests (synthetic fixtures plus the repository's own fixtures and examples). Model runs, if any, happen offline and their outputs are graded with `grade`; CI never calls a model.

## Next

Write reference analyses for the critical cases once their propositions are reviewed; run an offline model evaluation over all 28 cases and record the report in the [progress dashboard](../progress.md); add cases when Book 3 propositions exist (neighbour nuisance, views).
