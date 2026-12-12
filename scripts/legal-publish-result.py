#!/usr/bin/env python3
"""Publish a formatted session result once; never replace an existing result."""
import argparse
import json
import os
import pathlib
import tempfile

from legalfactory import protocol, results


def publish_once(destination, data):
    """Expose complete bytes atomically, failing even if another publisher wins."""
    destination = pathlib.Path(destination)
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(dir=destination.parent, prefix=".publish-", delete=False) as handle:
            temporary = pathlib.Path(handle.name)
            handle.write(data)
            handle.flush()
            os.fsync(handle.fileno())
        # Both files are on the same filesystem. Unlike rename/replace, link
        # fails if the destination already exists. Never fall back to overwrite.
        os.link(temporary, destination)
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


def publish_result(staging, destination, package, phase, session):
    data = pathlib.Path(staging).read_bytes()
    result = protocol.validate_result(json.loads(data))
    if (result["packageId"], result["phase"], result["actor"]["sessionId"]) != (package, phase, session):
        raise ValueError("result identity does not match the orchestrator assignment")
    expected = results.RESULT_NAME.format(package=package, phase=phase, session=session)
    destination = pathlib.Path(destination)
    if destination.name != expected:
        raise ValueError(f"destination must be named {expected}")
    publish_once(destination, data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("staging", type=pathlib.Path)
    parser.add_argument("destination", type=pathlib.Path)
    parser.add_argument("--package", required=True)
    parser.add_argument("--phase", required=True)
    parser.add_argument("--session", required=True)
    args = parser.parse_args()
    try:
        publish_result(args.staging, args.destination, args.package, args.phase, args.session)
    except (OSError, ValueError, TypeError, KeyError, protocol.ProtocolError) as error:
        parser.exit(1, f"Publication refused: {error}\n")


if __name__ == "__main__":
    main()
