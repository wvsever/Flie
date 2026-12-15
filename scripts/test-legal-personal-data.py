"""Synthetic tests for the archived-source personal data check (ADR 0055). Invented values only."""
import importlib.util
import pathlib
import sys
import unittest

path = pathlib.Path(__file__).with_name("legal-personal-data.py")
spec = importlib.util.spec_from_file_location("legal_personal_data", path)
check = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = check
spec.loader.exec_module(check)


def invented_nrn(yy, mm, dd, serial, after_2000=False):
    base = int(f"{yy:02d}{mm:02d}{dd:02d}{serial:03d}")
    digit = 97 - ((2000000000 + base) if after_2000 else base) % 97
    return f"{yy:02d}.{mm:02d}.{dd:02d}-{serial:03d}.{digit:02d}"


class PersonalDataTests(unittest.TestCase):
    def test_valid_national_register_numbers_are_counted(self):
        text = f"Example person, {invented_nrn(80, 1, 2, 123)}; other {invented_nrn(5, 3, 4, 56, True)}."
        self.assertEqual(check.findings(text), (2, 0))
        self.assertTrue(check.flagged(*check.findings(text)))

    def test_unformatted_number_needs_its_label(self):
        digits = invented_nrn(80, 1, 2, 123).replace(".", "").replace("-", "")
        self.assertEqual(check.findings("Rijksregisternummer: " + digits)[0], 1)
        self.assertEqual(check.findings("Project code: E TR 1 " + digits)[0], 0)

    def test_wrong_check_digit_and_other_numbers_are_ignored(self):
        good = invented_nrn(80, 1, 2, 123)
        bad = good[:-2] + f"{(int(good[-2:]) + 1) % 100:02d}"
        self.assertEqual(check.findings(f"{bad} 0758.867.919 51.443 12.05.2026"), (0, 0))

    def test_notice_wording_is_counted_but_legislation_wording_is_not(self):
        notices = "Datum faillissement: 1 januari 2026. Curator: Example. Juge-commissaire : Example."
        self.assertTrue(check.flagged(*check.findings(notices)))
        law = "De curatoren leggen na de datum van het vonnis van faillietverklaring een verslag neer."
        self.assertFalse(check.flagged(*check.findings(law)))


if __name__ == "__main__":
    unittest.main()
