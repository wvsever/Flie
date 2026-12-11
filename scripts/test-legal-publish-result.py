#!/usr/bin/env python3
"""Synthetic tests for the no-overwrite publication primitive."""
import concurrent.futures
import importlib.util
import pathlib
import tempfile
import unittest
from unittest import mock

SPEC = importlib.util.spec_from_file_location("publisher", pathlib.Path(__file__).with_name("legal-publish-result.py"))
PUBLISHER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(PUBLISHER)


class PublishTest(unittest.TestCase):
    def test_rejects_mismatched_session_and_filename(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            staging = root / "draft.json"
            staging.write_text('{"packageId":"lp-example","phase":"INITIAL_REVIEW","actor":{"sessionId":"a"}}')
            with mock.patch.object(PUBLISHER.protocol, "validate_result", side_effect=lambda value: value):
                with self.assertRaises(ValueError):
                    PUBLISHER.publish_result(staging, root / "wrong.json", "lp-example", "INITIAL_REVIEW", "b")
                with self.assertRaises(ValueError):
                    PUBLISHER.publish_result(staging, root / "wrong.json", "lp-example", "INITIAL_REVIEW", "a")
                dest = root / "lp-example-INITIAL_REVIEW-a.json"
                PUBLISHER.publish_result(staging, dest, "lp-example", "INITIAL_REVIEW", "a")
                self.assertEqual(staging.read_bytes(), dest.read_bytes())

    def test_existing_destination_is_unchanged(self):
        with tempfile.TemporaryDirectory() as directory:
            dest = pathlib.Path(directory) / "result.json"
            PUBLISHER.publish_once(dest, b"first")
            with self.assertRaises(FileExistsError):
                PUBLISHER.publish_once(dest, b"second")
            self.assertEqual(dest.read_bytes(), b"first")
            self.assertEqual(list(dest.parent.iterdir()), [dest])

    def test_concurrent_publication_has_one_winner(self):
        with tempfile.TemporaryDirectory() as directory:
            dest = pathlib.Path(directory) / "result.json"

            def attempt(data):
                try:
                    PUBLISHER.publish_once(dest, data)
                    return data
                except FileExistsError:
                    return None

            with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
                winners = [value for value in pool.map(attempt, [str(i).encode() for i in range(8)]) if value is not None]
            self.assertEqual(len(winners), 1)
            self.assertEqual(dest.read_bytes(), winners[0])
            self.assertEqual(list(dest.parent.iterdir()), [dest])


if __name__ == "__main__":
    unittest.main()
