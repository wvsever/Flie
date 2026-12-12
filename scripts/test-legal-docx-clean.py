"""Synthetic tests for the DOCX property cleaner (ADR 0055). Invented values only."""
import importlib.util
import io
import pathlib
import sys
import tempfile
import unittest
import zipfile
from contextlib import redirect_stdout

path = pathlib.Path(__file__).with_name("legal-docx-clean.py")
spec = importlib.util.spec_from_file_location("legal_docx_clean", path)
cleaner = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = cleaner
spec.loader.exec_module(cleaner)

CORE = ('<cp:coreProperties xmlns:cp="c" xmlns:dc="d"><dc:title>Model</dc:title>'
        "<dc:creator>Invented Author</dc:creator><cp:lastModifiedBy>Invented Editor</cp:lastModifiedBy>"
        "</cp:coreProperties>")
APP = "<Properties><Company>Invented Company</Company><Pages>1</Pages></Properties>"
DOCUMENT = ('<w:document xmlns:w="w"><w:body><w:p><w:r><w:t>Text</w:t></w:r></w:p>'
            '<w:ins w:id="1" w:author="Invented Author" w:initials="IA"/></w:body></w:document>')


class DocxCleanTests(unittest.TestCase):
    def run_cleaner(self, folder):
        source, first, second = (pathlib.Path(folder) / n for n in ("in.docx", "a.docx", "b.docx"))
        with zipfile.ZipFile(source, "w") as archive:
            archive.writestr("docProps/core.xml", CORE)
            archive.writestr("docProps/app.xml", APP)
            archive.writestr("word/document.xml", DOCUMENT)
        output = io.StringIO()
        with redirect_stdout(output):
            cleaner.main(str(source), str(first))
            cleaner.main(str(source), str(second))
        return first, second, output.getvalue()

    def test_person_names_are_cleared_and_text_kept(self):
        with tempfile.TemporaryDirectory() as folder:
            first, _, output = self.run_cleaner(folder)
            with zipfile.ZipFile(first) as archive:
                text = "".join(archive.read(n).decode() for n in archive.namelist())
            self.assertNotIn("Invented", text)
            self.assertIn("<dc:title>Model</dc:title>", text)
            self.assertIn("<w:t>Text</w:t>", text)
            self.assertNotIn("Invented", output)
            self.assertIn("dc:creator", output)

    def test_same_input_gives_same_bytes(self):
        with tempfile.TemporaryDirectory() as folder:
            first, second, _ = self.run_cleaner(folder)
            self.assertEqual(first.read_bytes(), second.read_bytes())


if __name__ == "__main__":
    unittest.main()
