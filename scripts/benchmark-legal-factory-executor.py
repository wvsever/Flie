#!/usr/bin/env python3
"""Compare the old single writer with the isolated publication writer on real local Git
claim/response/publication branches. Synthetic corpus and fixture evidence checks, no
GitHub scheduling, no model calls. Setup is excluded from timed operations."""
import argparse
import concurrent.futures
import importlib.util
import json
import pathlib
import time

HERE = pathlib.Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("factory_remote_fixture", HERE / "test-legal-factory-remote.py")
fixture = importlib.util.module_from_spec(spec)
spec.loader.exec_module(fixture)


def quantiles(values):
    values = sorted(values)
    return {name: round(values[(len(values) * rank + 99) // 100 - 1], 4)
            for name, rank in (("p50", 50), ("p95", 95), ("max", 100))}


def benchmark(sessions, publication_workers):
    isolated = publication_workers > 0
    f = fixture.Fixture()
    f.setUp()
    try:
        # Distinct publication packages; every fifth review shares the previous review's record.
        # Overlapping reviewer claims are permitted; exclusive improver conflicts are regression-tested.
        for n in range(4, 2 * sessions + 1):
            fixture.write_json(f.seed / fixture.queue.PROP_DIR / f"{fixture.pid(n)}.json", fixture.prop(n))
        fixture.git(f.seed, "add", "-A")
        fixture.git(f.seed, "commit", "--allow-empty", "-m", "benchmark corpus")
        fixture.git(f.seed, "push", "origin", "main")
        setup = f.runner()
        work = []
        for i in range(sessions):
            actor = f"bench-{i:03d}"
            n = i + 1
            package, fence = f.claim(setup, [n], session=actor)
            staged = f.ok(setup, "submit.result", {"fence": fence, "result": fixture.result(
                package["packageId"], "INITIAL_REVIEW", actor, [fixture.item(n, f.digest(n))])}, actor)
            next_n = sessions + n - (1 if i and i % 5 == 0 else 0)
            qid, next_package = f.define(setup, [next_n], actor)
            work.append((actor, staged["requestId"], qid, next_package["packageId"], next_n))
        core = f.runner()
        publishers = [f.runner() for _ in range(publication_workers)] if isolated else [core]
        # The unit-test fixture suppresses response-store retry sleeps. Restore the
        # production jittered backoff for contention benchmarks and count it in latency.
        for executor in [core, *publishers]:
            executor.store.sleep = time.sleep
        measurements = []
        started = time.monotonic()

        def call(ex, operation, parameters, actor, ready):
            begin = time.monotonic()
            response = f.ok(ex, operation, parameters, actor)
            end = time.monotonic()
            measurements.append({"operation": operation, "session": actor, "execution": end - begin,
                                 "queue": begin - ready, "latency": end - ready})
            return response, end

        def run_core(row):
            actor, _, qid, package, n = row
            claim, ready = call(core, "claims.claim", {"packageId": package, "role": "REVIEWER",
                                                      "queueRequestId": qid}, actor, started)
            # Submission becomes eligible only after its claim returned the actual fence.
            call(core, "submit.result", {"fence": claim["result"]["fence"], "result": fixture.result(
                package, "INITIAL_REVIEW", actor, [fixture.item(n, f.digest(n))])}, actor, ready)

        def run_publication(publication, row):
            actor, submission, _, _, _ = row
            call(publication, "publish.prepare", {"submissionRequestIds": [submission]}, actor, started)

        def lane(fn):
            for row in work:
                fn(row)

        if isolated:
            with concurrent.futures.ThreadPoolExecutor(max_workers=1 + publication_workers) as pool:
                futures = [pool.submit(lane, run_core)]
                # Assign a stable partition and one executor per worker, never share a mutable store.
                def publication_lane(ex, rows):
                    for row in rows:
                        run_publication(ex, row)
                futures.extend(pool.submit(publication_lane, ex, work[i::publication_workers])
                               for i, ex in enumerate(publishers))
                for future in futures:
                    future.result()
        else:
            for row in work:
                run_publication(core, row)
                run_core(row)
        elapsed = time.monotonic() - started
        return {"sessions": sessions, "scheduler": "single" if not isolated else f"isolated-{publication_workers}",
                "publicationWorkers": publication_workers,
                "completed": len(measurements), "elapsedSeconds": round(elapsed, 4),
                "responsesPerMinute": round(len(measurements) * 60 / elapsed, 3),
                "latencySeconds": quantiles([row["latency"] for row in measurements]),
                "byOperation": {operation: {
                    key + "Seconds": quantiles([row[key] for row in measurements if row["operation"] == operation])
                    for key in ("execution", "queue", "latency")}
                    for operation in ("claims.claim", "submit.result", "publish.prepare")}}
    finally:
        f.tearDown()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sessions", nargs="+", type=int, default=[1, 5, 10, 20, 50])
    parser.add_argument("--output", type=pathlib.Path, required=True)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    report = {"scope": "synthetic local Git factory handlers; excludes setup and GitHub scheduling", "workloads": []}
    lines = ["# Factory executor lane benchmark", "", report["scope"], "",
             "| Sessions | Single req/min | Isolated req/min | Parallel-3 req/min | Speedup vs single | Single P95 (s) | Isolated P95 (s) | Parallel P95 (s) |",
             "| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"]
    for sessions in args.sessions:
        if sessions < 1 or sessions > 50:
            parser.error("sessions must be 1..50")
        before, isolated, after = (benchmark(sessions, workers) for workers in (0, 1, 3))
        speedup = round(after["responsesPerMinute"] / before["responsesPerMinute"], 3)
        report["workloads"].append({"before": before, "isolated": isolated, "after": after,
                                    "throughputRatio": speedup})
        lines.append(f"| {sessions} | {before['responsesPerMinute']} | {isolated['responsesPerMinute']} | "
                     f"{after['responsesPerMinute']} | {speedup} | {before['latencySeconds']['p95']} | "
                     f"{isolated['latencySeconds']['p95']} | {after['latencySeconds']['p95']} |")
        # Save after each completed workload, so a failed larger run does not erase the earlier evidence.
        (args.output / "executor-benchmark.json").write_text(json.dumps(report, indent=2) + "\n")
        (args.output / "executor-benchmark.md").write_text("\n".join(lines) + "\n")
        print(lines[-1], flush=True)


if __name__ == "__main__":
    main()
