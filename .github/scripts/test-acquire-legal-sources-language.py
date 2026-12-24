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

    def acquire_belgian(self, url, body, title="Justel databank"):
        response = FakeResponse("NL")
        response.data = (f"<html><head><title>{title}</title></head><body>{body}" + "<p>Tekst</p>" * 1500
                         + "</body></html>").encode("iso-8859-1")
        response.headers = type("Headers", (), {"get_content_type": lambda self: "text/html"})()
        response.geturl = lambda: url
        source = {"id": "test-decree", "mode": "fetch", "url": url}
        with tempfile.TemporaryDirectory() as folder, patch.object(acquire.urllib.request, "build_opener") as build:
            build.return_value.open.return_value = response
            output = pathlib.Path(folder)
            result = acquire.acquire(source, output, {"www.ejustice.just.fgov.be"})
            return result, list(output.iterdir())

    def test_belgian_page_must_show_its_document_number(self):
        base = "https://www.ejustice.just.fgov.be"
        for url in (base + "/eli/besluit/2022/01/02/2022000001/justel",
                    base + "/eli/besluit/2022/01/02/2022000001/staatsblad",
                    base + "/cgi/article_body.pl?language=nl&pub_date=2022-01-03&numac=2022000001",
                    base + "/cgi/article.pl?language=nl&numac_search=2022000001"):
            with self.subTest(url=url):
                result, saved = self.acquire_belgian(url, "<p>Nummer: 2022000001</p>")
                self.assertEqual(result["outcome"], "DOWNLOADED_UNREVIEWED")
                self.assertEqual(len(saved), 1)
                # The help page answers HTTP 200; the number in a link or script is not the text.
                result, saved = self.acquire_belgian(
                    url, f'<p>Sorry, de opzoeking heeft geen resultaat opgeleverd.</p><a href="{url}">{url}</a>'
                         '<script>var id = "2022000001"</script>', "ELI  - BELGIE")
                self.assertEqual(result["outcome"], "REJECTED")
                self.assertEqual(result["reason"], "publisher page does not show the requested document number")
                self.assertFalse(saved)

    def test_belgian_human_check_is_an_access_challenge(self):
        # No title, HTTP 200 and longer than the short error pages.
        check = '<script>window["bobcmn"] = "1"</script><b>What code is in the image?</b> Your support ID is: 1.'
        for url in ("https://www.ejustice.just.fgov.be/eli/wet/2022/01/02/2022000001/justel",
                    "https://www.ejustice.just.fgov.be/eli/wet/2022"):
            with self.subTest(url=url):
                result, saved = self.acquire_belgian(url, check, "")
                self.assertEqual((result["outcome"], result["reason"]),
                                 ("REJECTED", "access challenge or error page"))
                self.assertFalse(saved)

    def test_belgian_page_without_number_in_address_is_kept(self):
        result, saved = self.acquire_belgian("https://www.ejustice.just.fgov.be/eli/wet/2022", "<p>Lijst</p>")
        self.assertEqual(result["outcome"], "DOWNLOADED_UNREVIEWED")
        self.assertEqual(len(saved), 1)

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

    def test_federal_circuit_stops_after_access_denial(self):
        source = {"id":"test","mode":"fetch","url":"https://www.ejustice.just.fgov.be/eli/wet/2023/01/01/2023001234/moniteur"}
        eu = dict(source, id="eu", url="https://publications.europa.eu/resource/celex/32024L0869")
        with patch.object(acquire, "acquire", side_effect=[{"outcome":"NOT_DOWNLOADED","httpStatus":403},
                                                          {"outcome":"DOWNLOADED_UNREVIEWED"}]) as call:
            run = acquire.federal_batch_worker(pathlib.Path("."), set())
            self.assertEqual(run(source)["httpStatus"], 403)
            self.assertEqual(run(source)["outcome"], "PUBLISHER_DEFERRED")
            self.assertEqual(run(eu)["outcome"], "DOWNLOADED_UNREVIEWED")
            self.assertEqual(call.call_count, 2)

    def test_federal_circuit_after_three_transport_failures(self):
        source = {"id":"test","mode":"fetch","url":"https://www.ejustice.just.fgov.be/eli/wet/2023/01/01/2023001234/moniteur"}
        with patch.object(acquire, "acquire", return_value={"outcome":"NOT_DOWNLOADED","reason":"RemoteDisconnected"}) as call:
            run = acquire.federal_batch_worker(pathlib.Path("."), set())
            for _ in range(3):
                self.assertEqual(run(source)["outcome"], "NOT_DOWNLOADED")
            self.assertEqual(run(source)["outcome"], "PUBLISHER_DEFERRED")
            self.assertEqual(call.call_count, 3)


if __name__ == "__main__":
    unittest.main()
