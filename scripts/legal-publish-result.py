#!/usr/bin/env python3
"""Publish one validated review result without overwriting an existing run.

Write and format the result in a session-private scratch path first. The destination
is the orchestrator-assigned final path, not an editable working file.
"""
import argparse
import json
import os
import pathlib
import tempfile

from legalfactory import protocol, results


def publish(source, destination):
    source, destination = pathlib.Path(source), pathlib.Path(destination)
    raw = source.read_bytes()
    record = protocol.validate_result(json.loads(raw))
    expected = results.RESULT_NAME.format(package=record["packageId"],
                                          phase=record["phase"],
                                          session=record["actor"]["sessionId"])
    if destination.name != expected:
        raise ValueError(f"destination file name must be {expected}")
    if results._future(record):
        raise ValueError("startedAt or completedAt lies in the future")
    # Complete the file in the same directory, then link it atomically under its
    # final name. Unlike replace(), link() fails if another writer already won.
    fd, temp = tempfile.mkstemp(prefix=".publish-", suffix=".tmp", dir=destination.parent)
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(raw)
            stream.flush()
            os.fsync(stream.fileno())
        os.link(temp, destination)
    finally:
        pathlib.Path(temp).unlink()
    return destination


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", help="formatted, session-private scratch JSON")
    parser.add_argument("destination", help="assigned final result path")
    args = parser.parse_args()
    try:
        print(publish(args.source, args.destination))
    except (OSError, ValueError, TypeError, KeyError, protocol.ProtocolError) as error:
        parser.exit(1, f"publish refused: {error}\n")


if __name__ == "__main__":
    main()
