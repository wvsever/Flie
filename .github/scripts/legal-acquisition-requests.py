"""Consume durable acquisition intents and publish metadata-only attempt receipts."""
import argparse
import json
import os
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from legalfactory import acquisition as a
from legalfactory.remotestore import AlreadyExists, Store


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def plan(output):
    store = Store(ROOT)
    data = a.pending(store)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_bytes(a.encode(data))
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as stream:
        stream.write(f"count={len(data['requests'])}\n")


def bind(path):
    path.write_bytes(a.encode(a.bind_plan(load(path), ROOT)))


def prepare(directory, candidates):
    data = a.receipts(load(directory / "request-plan.json"), load(directory / "backlog.json"),
                      load(candidates / "acquisition-report.json"), load(directory / "attempts.json"),
                      os.environ["GITHUB_RUN_ID"], os.environ.get("CANDIDATE_ARTIFACT_ID"))
    (directory / "request-receipts.json").write_bytes(a.encode(data))


def publish(directory):
    store = Store(ROOT)
    store.refresh()
    run_id = os.environ["GITHUB_RUN_ID"]
    for receipt in load(directory / "request-receipts.json"):
        ident = receipt["requestId"]
        if not a.REQUEST_ID.fullmatch(ident) or receipt["runId"] != run_id:
            raise ValueError("receipt is not from this acquisition run")
        intent = a.check_intent(json.loads(store.read(a.intent_path(ident))), ident)
        if [row["sourceId"] for row in receipt["sources"]] != intent["sourceIds"]:
            raise ValueError("receipt source IDs differ from durable intent")
        try:
            store.write({a.receipt_path(ident): a.encode(receipt)}, "record acquisition attempt " + ident)
        except AlreadyExists:
            # Scheduled recovery and concurrent sweeps must never overwrite receipts.
            store.refresh()
            if not store.exists(a.receipt_path(ident)):
                raise


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    p = sub.add_parser("plan")
    p.add_argument("output", type=pathlib.Path)
    p = sub.add_parser("bind")
    p.add_argument("path", type=pathlib.Path)
    p = sub.add_parser("prepare")
    p.add_argument("directory", type=pathlib.Path)
    p.add_argument("candidates", type=pathlib.Path)
    p = sub.add_parser("publish")
    p.add_argument("directory", type=pathlib.Path)
    args = parser.parse_args()
    if args.command == "plan":
        plan(args.output)
    elif args.command == "bind":
        bind(args.path)
    elif args.command == "prepare":
        prepare(args.directory, args.candidates)
    else:
        publish(args.directory)


if __name__ == "__main__":
    main()
