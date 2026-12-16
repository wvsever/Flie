"""Offline regression for official EU source language negotiation."""
import importlib.util
import pathlib
import tempfile
import unittest
import io
import urllib.error
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("acquire", pathlib.Path(__file__).with_name("acquire-legal-sources.py"))
acquire = importlib.util.module_from_spec(spec)
spec.loader.exec_module(acquire)


class FakeResponse:
    status = 200

    class Headers:
        def get_content_type(self):
            return "application/xhtml+xml"

    headers = Headers()

    def __init__(self, language):
        self.data = (f'<html><head><title>Official act</title></head><body><p class="oj-hd-lg">{language}</p>'
                     + "Official text " * 50 + "</body></html>").encode()

    def geturl(self):
        return "https://publications.europa.eu/resource/cellar/example"

    def read(self, _limit):
        return self.data

    def __enter__(self):
        return self

    def __exit__(self, *_args):
        return False


class LanguageTests(unittest.TestCase):
    def acquire_language(self, query, actual):
        source = {"id": "test-regulation", "mode": "fetch",
                  "url": "https://publications.europa.eu/resource/celex/32024R2865" + query}
        with tempfile.TemporaryDirectory() as folder, patch.object(acquire.urllib.request, "build_opener") as build:
            build.return_value.open.return_value = FakeResponse(actual)
            output = pathlib.Path(folder)
            result = acquire.acquire(source, output, {"publications.europa.eu"})
            request = build.return_value.open.call_args
            header = request.args[0].get_header("Accept-language") if request else None
            return result, header, bool(list(output.iterdir()))

    def test_belgian_original_route(self):
        url = "https://www.ejustice.just.fgov.be/eli/wet/2023/11/23/2023047474/staatsblad"
        self.assertEqual(acquire.publisher_url(url), url.replace("staatsblad", "moniteur"))
        self.assertEqual(acquire.publisher_url(url.replace("staatsblad", "justel")), url.replace("staatsblad", "justel"))
        other = url.replace("www.ejustice.just.fgov.be", "example.org")
        self.assertEqual(acquire.publisher_url(other), other)

    def test_pdf_fallback_on_unavailable_format(self):
        class PdfResponse(FakeResponse):
            class Headers:
                def get_content_type(self):
                    return "application/pdf"
            headers = Headers()
            def __init__(self):
                self.data = b"%PDF-1.4\n" + b"test " * 100 + b"\n%%EOF"
        url = "https://publications.europa.eu/resource/celex/31992L0057?language=nld"
        source = {"id": "test-regulation", "mode": "fetch", "url": url}
        with tempfile.TemporaryDirectory() as folder, patch.object(acquire.urllib.request, "build_opener") as build:
            build.return_value.open.side_effect = [urllib.error.HTTPError(url, 406, "format unavailable", {}, io.BytesIO()), PdfResponse()]
            result = acquire.acquire(source, pathlib.Path(folder), {"publications.europa.eu"})
            self.assertEqual(result["outcome"], "DOWNLOADED_UNREVIEWED")
            self.assertEqual(result["documentLanguage"], "UNVERIFIED")
            self.assertEqual(result["formatFallback"]["httpStatus"], 406)
            self.assertEqual(build.return_value.open.call_args.args[0].get_header("Accept"), "application/pdf")
            self.assertTrue((pathlib.Path(folder) / "test-regulation.pdf").exists())

    def test_no_fallback_after_access_denial_or_rate_limit(self):
        url = "https://publications.europa.eu/resource/celex/31992L0057?language=nld"
        source = {"id": "test-regulation", "mode": "fetch", "url": url}
        for code in (401, 403, 429):
            with tempfile.TemporaryDirectory() as folder, patch.object(acquire.urllib.request, "build_opener") as build:
                build.return_value.open.side_effect = urllib.error.HTTPError(url, code, "blocked", {}, io.BytesIO())
                result = acquire.acquire(source, pathlib.Path(folder), {"publications.europa.eu"})
                self.assertEqual(result["httpStatus"], code)
                self.assertEqual(build.return_value.open.call_count, 1)
                self.assertFalse(list(pathlib.Path(folder).iterdir()))

    def test_requested_dutch(self):
        result, header, saved = self.acquire_language("?language=nld", "NL")
        self.assertEqual(header, "nld")
        self.assertEqual(result["outcome"], "DOWNLOADED_UNREVIEWED")
        self.assertTrue(saved)

    def test_mismatch_refused(self):
        result, header, saved = self.acquire_language("?language=nld", "EN")
        self.assertEqual(header, "nld")
        self.assertEqual(result["outcome"], "REJECTED")
        self.assertFalse(saved)

    def test_default_english(self):
        result, header, saved = self.acquire_language("", "EN")
        self.assertEqual(header, "eng")
        self.assertEqual(result["outcome"], "DOWNLOADED_UNREVIEWED")
        self.assertTrue(saved)

    def test_ambiguous_language_refused(self):
        result, header, saved = self.acquire_language("?language=nld&language=eng", "NL")
        self.assertIsNone(header)
        self.assertEqual(result["outcome"], "NOT_DOWNLOADED")
        self.assertFalse(saved)


if __name__ == "__main__":
    unittest.main()
