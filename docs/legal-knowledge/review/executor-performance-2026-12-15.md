# Factory executor baseline — 15 December 2026

Pre-change main: `afd81961c2632f9389409059da407f163406332d`. Actual Actions job timestamps from six successful runs containing a serialized job. Durations in seconds; zero work means the pending scan found nothing, not that a request completed instantly.

| Run | Route duration | Wait after route | Serialized job | Serialized checkout | Answer step |
| --- | ---: | ---: | ---: | ---: | ---: |
| [49622586611](https://github.com/wvsever/Flie/actions/runs/49622586611) | 41 | 4 | 116 | 21 | 44 |
| [49622528590](https://github.com/wvsever/Flie/actions/runs/49622528590) | 97 | 81 | 27 | 19 | 0 |
| [49621986538](https://github.com/wvsever/Flie/actions/runs/49621986538) | 62 | 3 | 43 | 19 | 10 |
| [49620420533](https://github.com/wvsever/Flie/actions/runs/49620420533) | 64 | 43 | 85 | 18 | 50 |
| [49619526682](https://github.com/wvsever/Flie/actions/runs/49619526682) | 147 | 44 | 22 | 17 | 0 |
| [49616231491](https://github.com/wvsever/Flie/actions/runs/49616231491) | 112 | 41 | 175 | 17 | 142 |

Nearest-rank median/P95/max wait after route: 41/81/81 seconds. This combines GitHub scheduling and concurrency-group waiting; the job timestamps alone cannot separate them. Median/P95/max serialized job duration: 43/175/175 seconds. Median/P95/max answer step among four nonempty jobs: 44/142/142 seconds. Request counts, individual latency, actual lock duration and publication-specific duration cannot be inferred from these job timestamps. The existing durable report provides sampled per-request latency; the new executor.report operation exposes it and adds per-operation execution distributions and responses/minute.

This change isolates publication from the claim/submission group. It is an incremental safety-first optimization, not the requested full concurrent executor. No fivefold improvement or after-change benchmark is claimed. Required follow-up: hosted 1/5/10/20/50-session benchmark with identical workload and the real claim ledger, staged submissions and publication checks; report contention/retries and compare request-level percentiles. Publication writers are still serialized until a crash-safe reservation protocol can prevent two publication branches from claiming the same submission. Claims and submission validation remain serialized until fence and staged-result atomicity are proven.
