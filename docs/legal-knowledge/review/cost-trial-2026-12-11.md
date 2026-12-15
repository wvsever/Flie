# LR5 cost trial, 11 December 2026

[Back to review index](README.md) · [Tooling](tooling.md) · [Reviewer brief](briefs/reviewer.md)

Status: one small trial, 5 reviewer runs, 1,004,249 tokens in total. Nothing was switched. The trial results sit in [trials/2026-12-11/](trials/2026-12-11/), outside `results/`, so they do not count toward any gate.

## Result

The lean set-up used 28% fewer tokens than the standard one on the same 20 records. In that one package it missed one of the two defects the earlier reviewers agreed on. Packages of 10 records cost 8 to 17% more per record than packages of 20. The Sonnet reviewer used about as many tokens as Opus and found 1 of the 3 agreed defects, so it is not ready for a gate slot.

## Set-up

Two P1 packages of 20 records, both reviewed blind by two Opus sessions in the P1 wave at base commit `f229cd59` and not yet improved, so every trial run saw the same digests:

- `lp-4a0c0e7c` (earlier runs `run-lr5-opus-p117-a` and `-b`, standard bundle)
- `lp-8f70c804` (earlier runs `run-lr5-opus-p116-a` and `-b`, standard bundle)

| Run | Family | Records | Set-up | Tokens | Tool uses | Tokens per record |
|---|---|---:|---|---:|---:|---:|
| `run-lr5-opus-p117-a` (earlier) | Opus | 20 | standard | 258,235 | 69 | 12,912 |
| `run-lr5-opus-p117-b` (earlier) | Opus | 20 | standard | 285,715 | 77 | 14,286 |
| `run-trial-opus-lean-4a0c` | Opus | 20 | lean bundle, orchestrator checks | 195,571 | 26 | 9,779 |
| `run-trial-sonnet-lean-4a0c` | Sonnet | 20 | lean bundle, orchestrator checks | 187,318 | 32 | 9,366 |
| `run-lr5-opus-p116-a` (earlier) | Opus | 20 | standard | 358,791 | 81 | 17,940 |
| `run-lr5-opus-p116-b` (earlier) | Opus | 20 | standard | 332,034 | 73 | 16,602 |
| `run-trial-opus-size-h1` + `-h2` | Opus | 2 × 10 | standard | 387,771 | 63 | 19,389 |
| `run-trial-sonnet-lean-8f70` | Sonnet | 20 | lean bundle, orchestrator checks | 233,789 | 47 | 11,689 |

The lean set-up: `legal-review-package.py --lean --checks` (each passage once, compact records; the bundle was 269 KB instead of 429 KB) and `legal-factory.py precheck` run once by the orchestrator. Tokens are the totals the platform reported per run; the split into input, output and cache is not reported. The trial run records are in [trials/2026-12-11/runs.jsonl](trials/2026-12-11/runs.jsonl).

## Findings

Records with a MAJOR finding in any review. "Agreed" means both earlier Opus reviews raised one.

| Record | Earlier A | Earlier B | Opus lean or 2 × 10 | Sonnet lean |
|---|---|---|---|---|
| lk-32225c9f (agreed) | EXCEPTIONS | EXCEPTIONS | none | none |
| lk-f9a7bb47 (agreed) | SCOPE | SCOPE | AUTHORITY | AUTHORITY |
| lk-62a7f441 (agreed) | EXCEPTIONS | EXCEPTIONS | EXCEPTIONS | none |
| lk-09ca9762 | none | SCOPE | none | none |
| lk-7548eb83 | none | MODALITY | none | none |
| lk-860a999c | none | MODALITY | none | none |
| lk-1a816371 | ACTOR | none | none | none |
| lk-46b2da9b | TIME | none | none | LOGIC |
| lk-b42ab5b7 | none | none | EXCEPTIONS | ATOMICITY, CONDITIONS, QUANTITY |
| lk-0002198c | none | none | none | SCOPE |
| lk-5cb88eea | none | none | none (MINOR) | EXCEPTIONS |
| lk-1240fad8, lk-37518647, lk-a3b1430c | none | none | none | ATOMICITY |
| lk-370dc726 | none | none | none | ATOMICITY, LOGIC |
| lk-bc2a72d8 | none | none | none | MODALITY |

- **Lean set-up:** the Opus lean run found the agreed lk-f9a7bb47 defect and missed lk-32225c9f, although the passages that show the chimney-sweep derogation were in its bundle. One package cannot separate the set-up from the usual difference between two reviewers.
- **Package size:** the two 10-record runs found the agreed lk-62a7f441 defect and one new one (lk-b42ab5b7, the art. 9 derogation conditions, which Sonnet also raised). Neither 10-record run reproduced the single-reviewer findings on lk-1a816371 or lk-46b2da9b.
- **Sonnet:** found 1 of 3 agreed defects and raised MAJOR findings on 7 records that no Opus review flagged, 4 of them ATOMICITY splits. Each such split would mean improver work.

## Incident

The Sonnet result file for `lp-4a0c0e7c` was overwritten at 10:22:52Z with the content of the Opus lean result of the same package. The cause is unknown. If the Sonnet session read the Opus file, that review was not blind. The file was removed. Its row in the findings table comes from the session's final report, and its token count from the platform.

## Recommendation

Proposition correctness comes before token savings (owner, 11 December 2026). No change below may replace a gate review until it has shown no loss of defects found.

1. **Lean set-up:** do not adopt it yet. Test it further only as an extra third review, so that both gate reviews stay standard. Adopt it only if it finds the defects both standard reviewers agree on at least as often as a standard review does. Expected saving: about 28% of reviewer tokens.
2. **Package size:** keep 20 records per package, as the P1 wave already does. Ten-record packages cost more and did not find more of the agreed defects.
3. **Sonnet:** do not give it a gate slot. Repeat the calibration only after a prompt change aimed at fewer ATOMICITY splits.
4. **Trial findings:** the trial raised MAJOR findings that are not in `results/`, among them lk-b42ab5b7 (the art. 9 derogation conditions, raised by Opus and by Sonnet) and lk-f9a7bb47 (authority rather than scope). Pass them to the improvers of `lp-4a0c0e7c` and `lp-8f70c804` as follow-ups to verify.
5. **Improver bundles:** `--with-findings` is built but no improver ran in this trial. In the LR5 log, 423 of 1,055 improver items had no review finding and came back unchanged.
