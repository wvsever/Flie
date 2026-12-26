# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 16.2,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.7,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 }
]
```

## lk-7b940a3b-d70e-4225-92d9-29eb66c0892e

- inputSha256: `0d0f2418ab03bdf12975c6f29151c29f4ab45d8f692c39d4f99a1004cc56a698`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e97fbcab68be4500a9040df6 (context), flemish-vlarem-ii-1995/p-27ddae99831f2ceaf0d166c7 (cited), flemish-vlarem-ii-1995/p-9fa488ce669974468b0ae124 (context), flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (cited), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (context), flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-17b20f96be145fbbbf2d5eaf (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-822db08c92b0ec348d5a46bc (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0b1044a25c32b00e726f689d (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d4396a3fdaa7e9fac50b3c3c (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-485165e911da62258f8a7326 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0927fee846853838b956c29c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c53f779b0b9e2a8d918c1732 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (cited), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b940a3b-d70e-4225-92d9-29eb66c0892e","kind":"threshold","title":"VLAREM II art. 6.2.2.1.2 § 5 (part 6, version from 8 April 2025): dewatering water may only be discharged when the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allows it; dewatering water not classified for its discharge must have a pH between 6.5 and 9 (or the natural groundwater pH), BOD5 at most 25 mg/l and suspended solids at most 60 mg/l; more than 10 m³ per hour may go into the public sewer only if it is connected to a sewage treatment plant and with that plant operator's express consent; discharges that started before 8 April 2025 stay under the earlier wording of § 5","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27ddae99831f2ceaf0d166c7","versionStart":"2025-04-08","quote":"ART. 6.2.2.1.2. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:\n1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;\n2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;\n3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"4° niet-verontreinigd bemalingswater;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-822db08c92b0ec348d5a46bc","versionStart":"2024-10-06","quote":"ART 67. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0b1044a25c32b00e726f689d","versionStart":"2024-10-06","quote":"Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit."},{"id":"e9","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0927fee846853838b956c29c","versionStart":"2025-09-26","quote":"wordt paragraaf 5 vervangen door wat volgt:"},{"id":"e10","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"artikel 44 tot en met 47"},{"id":"e11","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;\n4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."}],"actor":{"text":"Party discharging dewatering water whose discharge is not itself a classified activity.","evidenceIds":["e3"]},"action":{"text":"Discharges dewatering water only as far as the dewatering cascade allows and within the listed limits.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section 6.2.2 covers the discharge of non-polluted dewatering water in municipalities whose municipal zoning plan is definitively adopted (art. 6.2.2.1.1 § 1; see lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","evidenceIds":["e5","e6"]},{"text":"The pH, BOD5 and suspended-solids limits apply to dewatering water whose discharge is not classified. Which discharges those are is described in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac.","evidenceIds":["e3"]}],"exceptions":[{"text":"Discharges of dewatering water that started before 8 April 2025: art. 6.2.2.1.2 § 5 keeps applying to them in its earlier wording (art. 67 of the Flemish government decree of 21 June 2024). The cascade condition, the limits and the 10 m³ rule of the present § 5 do not apply to them. What counts is when the discharge started, not when a permit or notification was filed.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"Where the natural groundwater pH (annex 2.4.1, art. 2) is above 9 or below 6.5, that pH may be used to set the limits.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"pH not above 9 and not below 6.5; BOD (5 days, 20 °C) at most 25 mg O2/l; suspended solids at most 60 mg/l.","evidenceIds":["e3"]},{"text":"More than 10 m³ an hour may be discharged into the public sewer only if that sewer is connected to a sewage treatment plant, and after the express consent of that plant's operator. This is a condition for using the public sewer, not a ban on discharging more than 10 m³ an hour into surface water or a rainwater drain: the cascade puts those before the public sewer, and art. 5.53.6.1.3 § 5 has the same rule among its conditions for the public sewer.","evidenceIds":["e4","e2","e12","e13"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), art. 6.2.2.1.2 in its version from 8 April 2025. The archived copy with the versions in force on 13 December 2026 has the same text of § 5. Later amendments and the Belgian Official Gazette text were not checked.","Earlier wording of § 5 (for discharges that started before 8 April 2025): the text is not archived, so this record does not state it as a rule. The archived code of good practice for sewer systems of 2012 (ciw-sewer-systems-code-of-good-practice-2012, passage p-2641f7abb2457d2e19267fb6; guidance, not the law) summarises the rule of that time: non-polluted dewatering water is preferably returned to the soil; where that is not possible it is discharged into surface water, an artificial rainwater drain or a rainwater pipe; the public sewer is allowed only where, under best available techniques, there is no other way to dispose of the water. Codex Vlaanderen open data, read on 25 December 2026 but not archived, shows the same content in art. 32 of the Flemish government decree of 9 May 2008 (article version 1109099), without pH, BOD5 or suspended-solids limits and without a 10 m³ rule. The archived amendments of art. 6.2.2.1.2 from 2014, 2015 and 2019 change only §§ 1 to 4. Archive the decree of 9 May 2008 before relying on this.","Art. 67 keeps only the earlier § 5 in force. It does not say whether the cascade articles themselves (such as arts. 5.53.6.1.3 and 6.9.1.4) apply to a dewatering that was already running on 8 April 2025; that is not decided here.","The 10 m³ sentence of § 5, read on its own, could also mean that larger volumes may go only to the public sewer. It is read here as a condition for the public sewer because of the order of the cascade and the place of the same sentence in art. 5.53.6.1.3 § 5. No official explanation of the sentence was found in the texts read.","The Codex text of the decree of 21 June 2024 dates its art. 47 from 26 September 2025, but the ministerial decree of 30 September 2024 sets 8 April 2025, and the consolidated article gives the same date.","Part 6 of VLAREM II holds the general conditions for non-classified installations; that this paragraph applies only to non-classified dewatering is read from its wording ('dat voor de lozing niet ingedeeld is') and the part it sits in, and was not verified against the authentic text.","The rules of art. 6.9.1.4 on dewatering that is not classified (recognised drilling company, cascade, maximum of fourteen days) are not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e10","e11","e9","e1","e2","e8","e6"],"note":"Art. 47 of the Flemish government decree of 21 June 2024 replaced § 5, and the ministerial decree of 30 September 2024 set the start at 8 April 2025. Discharges of dewatering water that started before that day stay under the earlier § 5, also after it (art. 67 of the decree of 21 June 2024). The scope article 6.2.2.1.1 is archived in its version from 4 October 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex texts, the latest with the versions in force on 13 December 2026, show no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-89cb50ab-75fa-4001-ae1b-076790a38d5b

- inputSha256: `e1d44de8a3412de7feaec673f6ddcca5de6a8eae9e975026d9f69c9666f1aeff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ada0f334b0bfda3e43f2c72b (context), flemish-vlarem-ii-1995/p-1d79e3cfab5097dc64ab6660 (cited), flemish-vlarem-ii-1995/p-39d07117689ee416171611be (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context), flemish-vlarem-ii-1995/p-e791fc1461d7638bbbc49cf2 (context), flemish-vlarem-ii-1995/p-a04747077dacd459c98c6ed1 (cited), flemish-vlarem-ii-1995/p-e2bccd6c7890baa89f5a9dab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89cb50ab-75fa-4001-ae1b-076790a38d5b","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 9 (LPG refuelling stations, version from 1 October 2019): it is prohibited to fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d79e3cfab5097dc64ab6660","versionStart":"2019-10-01","quote":"Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.0. (vanaf 2019-10-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a04747077dacd459c98c6ed1","versionStart":"2019-10-01","quote":"§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling."}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's appointee.","evidenceIds":["e6","e7"]},"action":{"text":"Does not fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time.","evidenceIds":["e6"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]}],"exceptions":[{"text":"Art. 5.16.4.4.0, 6° (general conditions of subsection 5.16.4.4, version from 1 October 2019): for refuelling motor vehicles that stay within the company and are refuelled on site with LPG, the environmental permit for the classified installation may impose conditions that deviate from subsection 5.16.4.4, which includes art. 5.16.4.4.7. Art. 5.16.4.4.10 § 2 (same version date, in the article on buried tanks and underground pipes) has a similar clause allowing permit conditions that deviate from 'onderhavige afdeling'. Whether a given permit uses this, and what it then requires, is not known.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Art. 5.6.2.1.3 § 3 (fuel dispensing installations for motor vehicles, rubric 6.5, version from 1 June 2015) states the same prohibition for those installations; it is not claimed here.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 9 only.","LR5 improvement 2026-12-25: added the permit derogation of art. 5.16.4.4.0, 6° (and the similar clause of art. 5.16.4.4.10 § 2) for company-own LPG refuelling of vehicles that stay within the company. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.16.4.4.0 and art. 5.16.4.4.10 only as '01/10/2019 - ...' and has the same wording; the reach of 'onderhavige afdeling' in art. 5.16.4.4.10 § 2 (the whole section 5.16.4 or the article's own subject) is not settled here.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e6"],"note":"Atomic successor: art. 5.16.4.4.7 § 9 (no simultaneous filling of LPG and diesel or petrol tanks)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e8","e9","e11"],"note":"Start of the archived versions of arts. 5.16.4.4.7, 5.16.4.4.0 and 5.16.4.4.10 of VLAREM II (from 1 October 2019). The archive also holds an undated copy of art. 5.16.4.4.7 with the same wording, so § 9 may have applied earlier. The scope article 5.16.4.1.1 is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5

- inputSha256: `0397672267b386e0237f18624a772cc3cbfac78a8feba799d79b35acc81bd625`
- dependencyDigests: `{"lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07": "d725c01ca42de0a8458dfa4875d320db991b330c954a29aa4c6c9ba939b190a1"}`
- passages: flemish-vlarem-ii-1995/p-572f98e7f93f53e03073c68a (cited), flemish-vlarem-ii-1995/p-b9f61c82ddf76f187b9da439 (cited), flemish-vlarem-ii-1995/p-c2299fb3f49a03d011abafa7 (cited), flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (context), flemish-vlarem-ii-1995/p-9cb6be9a58efa360ed48daf1 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-vlarem-ii-1995/p-74a5f7c63978ac49c1dd2210 (context), flemish-vlarem-ii-1995/p-6ed2c2c1a5ff86665f3982d6 (cited), flemish-vlarem-ii-1995/p-2f725a91dfe35a4f57c26d2e (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5","kind":"obligation","title":"Flemish VLAREM II art. 5.6.1.1.7 (storage of flammable liquids, rubric 6.4): the operator of a class 1 installation keeps a register or alternative information carrier with at least the nature and quantities of the stored flammable liquids, kept so that the quantities present can be determined at any moment, and holds it on site for the supervisor for at least one month","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2299fb3f49a03d011abafa7","versionStart":"2015-06-01","quote":"§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-572f98e7f93f53e03073c68a","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.7. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6ed2c2c1a5ff86665f3982d6","versionStart":"2017-02-23","quote":"De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6ed2c2c1a5ff86665f3982d6","versionStart":"2017-02-23","quote":"ART. 4.1.4.2. (vanaf 2017-02-23)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a class 1 installation storing flammable liquids.","evidenceIds":["e1","e4"]},"action":{"text":"Keeps a register or alternative information carrier of the nature and quantities of stored flammable liquids and keeps it on site available to the supervisor.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Only for an installation classified in class 1; whether this is the class of the rubric 6.4 store itself or of the classified installation as a whole is not settled (see limitations).","evidenceIds":["e1"]},{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e13"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading and unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree's rules (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards intended for regular short-term storage of such liquids are subject to them.","evidenceIds":["e14","e15"]}],"timing":[{"text":"The data must allow the quantities present to be determined at any moment; the register is held available on site to the supervisor for at least one month (art. 5.6.1.1.7 § 2).","evidenceIds":["e2","e3"]},{"text":"Art. 4.1.4.2 (version from 23 February 2017) requires the operator to keep the data of the registration duties imposed by VLAREM II or the environmental permit, registers included, available to the supervisor and to retain them for at least 5 years.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"On-site availability to the supervisor: at least 1 month (art. 5.6.1.1.7 § 2); retention of the register data: at least 5 years (art. 4.1.4.2).","evidenceIds":["e3","e11"]},{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-572f98e7f93f53e03073c68a, p-c2299fb3f49a03d011abafa7; context passage p-b9f61c82ddf76f187b9da439.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.7 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Whether the one-month period means the register covers at least the last month or must be kept for one month after each entry is not stated; the reading was not checked against guidance. The one month concerns availability on site to the supervisor; the general retention of at least 5 years of art. 4.1.4.2 for data of registration duties imposed by VLAREM II also covers this register, and the text does not otherwise settle how the two periods relate.","The text says 'een inrichting, die ingedeeld is in klasse 1' and does not say whether that is the class of the rubric 6.4 store alone (more than 5,000,000 l, which is unusual for a small construction company) or the class of the classified installation as a whole, which can be class 1 because of another rubric; this was not settled. For Flie: if a company keeps a fuel stock list in Flie it remains the company's own record; Flie must not claim it satisfies this article.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same.","LR5 improvement 2026-12-25: added the 5-year retention of art. 4.1.4.2 (with a DEPENDS_ON link to lk-ad3e1b94), the scope of art. 5.6.1.1.1 § 1 as a quoted condition, the transport-storage exclusion of art. 5.6.1.1.1 § 2, and the open class-1 question in the condition. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.6.1.1.7 and art. 5.6.1.1.1 only as '01/06/2015 - ...' and art. 4.1.4.2 only as '23/02/2017 - ...', with the same wording."],"relationships":[{"type":"DEPENDS_ON","target":"lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07","evidenceIds":["e11"],"note":"The register is a registration duty imposed by VLAREM II; its retention for at least 5 years and availability to the supervisor follow from art. 4.1.4.2, stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e7","e5","e6","e8","e9","e10","e1","e3","e4","e11","e12","e13","e14"],"note":"Later than strictly necessary. Latest start among the quoted parts: the definition of flammable liquids in art. 1.1.2 of VLAREM II is quoted from the version from 12 December 2026; rubrics 6.4 and 17.3 are quoted from the version from 3 November 2026. The register duty of art. 5.6.1.1.7 itself starts on 1 June 2015 and the 5-year retention of art. 4.1.4.2 stands in the version from 23 February 2017, so the duty applied before 12 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c222253d-cf7f-44b2-bc62-b358df08778e

- inputSha256: `828980ba0d745f90060dadcb7ecb9b618bb2985c6eee36189fae64792dcc5e6b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-f50a3374425bce14aea75a4d (cited), flemish-vlarem-ii-1995/p-21a789b4f2f0ea78fa7f8745 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c222253d-cf7f-44b2-bc62-b358df08778e","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 2 (LPG refuelling stations, version from 1 October 2019): only LPG containers on board motor vehicles that serve as fuel tank may be filled; LPG containers of at most 120 litres may nevertheless be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for maximum filling, and are filled not by self-service but only by the operator or an informed appointee after checking the fittings, the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tank shows no evident leak or other abnormality indicating increased risk; for motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that derogate from subsection 5.16.4.4, including this paragraph (art. 5.16.4.4.0, 6°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:\n1° boven de toegelaten lading te vullen;\n2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's informed appointee.","evidenceIds":["e3","e5","e7"]},"action":{"text":"Fills only LPG containers on board motor vehicles that serve as their fuel tank, except containers of at most 120 litres that meet the conditions.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]},{"text":"The check of the test date and stamp refers to art. 5.16.4.2.1, whose archived text states no test date or stamp.","evidenceIds":["e5","e10"]}],"exceptions":[{"text":"LPG containers of 120 litres or less may be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for checking maximum filling; they are not filled by self-service, only by the operator or a duly informed appointee, after checking the fittings, that the tanks bear the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tanks show no evident leak or other abnormality indicating increased risk.","evidenceIds":["e4","e5","e9"]},{"text":"For refuelling motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that derogate from subsection 5.16.4.4, to which art. 5.16.4.4.7 and this paragraph belong (art. 5.16.4.4.0, opening words and 6°, version from 1 October 2019); where the permit does so, its conditions govern that refuelling. Whether a given permit contains such conditions is not known here.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"quantities":[{"text":"120 litres maximum capacity for the container exception.","evidenceIds":["e4"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Cross-reference not resolved: § 2, 2° refers to the test date and stamp 'prescribed in art. 5.16.4.2.1', but the archived art. 5.16.4.2.1 (undated version, the only one in both archived consolidations, e10) prohibits filling portable receptacles for gases above the permitted load or when they do not meet their product rules and states no test date, stamp or retest term. Which marks and which retest term are meant is not established here; the reference is quoted as written.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 2 only, with the 1° fittings quoted (e9) and the unresolved cross-reference to art. 5.16.4.2.1 (e10) disclosed.","LR5 improvement 2026-12-25: the permit derogation of art. 5.16.4.4.0, 6° (e11, e12) for in-company motor vehicles refuelled with LPG on site is added as an exception. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.16.4.4.0 in its table of contents only as '01/10/2019 - ...'. Whether a company's own LPG fuelling point is a subrubric 16.4 installation, and what its permit says, was not checked.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: art. 5.16.4.4.7 § 2 (only on-board fuel tanks, with the 120-litre container exception)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e8","e11"],"note":"Start of the archived versions of arts. 5.16.4.4.7 and 5.16.4.4.0 of VLAREM II (from 1 October 2019). The archive also holds an undated copy of art. 5.16.4.4.7 with the same wording, so § 2 may have applied earlier. The scope article 5.16.4.1.1 is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac

- inputSha256: `fa13c405184f22d06004a3e6485349ea910751de9b4d6e361d13a555ab09c22c`
- dependencyDigests: `{"lk-7b940a3b-d70e-4225-92d9-29eb66c0892e": "0d0f2418ab03bdf12975c6f29151c29f4ab45d8f692c39d4f99a1004cc56a698"}`
- passages: flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (cited), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (context), flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (cited), flemish-integral-water-policy-decree-2018-codified/p-1d07296aa7072abb39b834fb (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-17b20f96be145fbbbf2d5eaf (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-822db08c92b0ec348d5a46bc (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0b1044a25c32b00e726f689d (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d4396a3fdaa7e9fac50b3c3c (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-485165e911da62258f8a7326 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0927fee846853838b956c29c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c53f779b0b9e2a8d918c1732 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (cited), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac","kind":"reference","title":"Scope and context of VLAREM II art. 6.2.2.1.2 § 5 (version from 8 April 2025) on discharging dewatering water, whose cascade condition and discharge limits are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e: the limits bind dewatering water whose discharge is not classified; discharges that started before 8 April 2025 stay under the earlier wording of § 5 (art. 67 of the Flemish government decree of 21 June 2024); section 6.2.2 covers the discharge of non-polluted dewatering water in municipalities whose municipal zoning plan is definitively adopted; rubric 3 leaves unclassified the discharge of dewatering water exempted in rubric 53, which outside protection zone type III exempts, among others, a dewatering technically necessary for works or utilities pumping less than 1,000 m³ a day and less than 10,000 m³ a year with a lowering of at most four metres for at most fourteen days, the flows of all extractions of one environmental-technical unit counted together; rubric 3.8 classifies the discharge of dewatering water from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5 but does not classify in that rubric four cases (no annex 2C hazardous substances above the assessment values; none above ten times those values at most 1,000 m³ a day for at most six months; water other than potentially polluted water at most 1,000 m³ a day for at most six months or for public line infrastructure for the duration of the works), which are therefore reached by the limits unless another subrubric classifies them or the discharge started before 8 April 2025, while a discharge classified under rubric 3.8 is not; the express consent of the sewage plant operator for discharging more than 10 m³ an hour into the public sewer is set by § 5, while the integral water policy decree ties the sanitation contract for water from a bronbemaling to a written permission of the Vennootschap under a VLAREM II provision that the current text no longer has","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"4° niet-verontreinigd bemalingswater;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e14","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e15","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5."},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"De volgende inrichtingen zijn niet ingedeeld in deze rubriek:"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit;"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden;"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden;"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken."},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e23","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-822db08c92b0ec348d5a46bc","versionStart":"2024-10-06","quote":"ART 67. (vanaf 2024-10-06)"},{"id":"e24","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0b1044a25c32b00e726f689d","versionStart":"2024-10-06","quote":"Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit."},{"id":"e25","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0927fee846853838b956c29c","versionStart":"2025-09-26","quote":"wordt paragraaf 5 vervangen door wat volgt:"},{"id":"e26","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"artikel 44 tot en met 47"},{"id":"e27","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025"},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;\n4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."}],"actor":{"text":"Whoever discharges dewatering water whose discharge is not classified; the paragraph names no specific person (on a building site this may be the contractor, a specialised dewatering company or the client, depending on who runs the dewatering).","evidenceIds":["e1","e2"]},"action":{"text":"Reads the cascade condition and discharge limits of art. 6.2.2.1.2 § 5, stated in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, together with the scope and context below: which dewatering discharges they reach, where section 6.2.2 applies, and how the plant operator's consent relates to the sanitation contract of the water policy decree.","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"The rule itself (stated in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e): dewatering water may be discharged only when the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allow it.","evidenceIds":["e1"]},{"text":"The limits of § 5 bind dewatering water whose discharge is not classified and did not start before 8 April 2025 (see the exception); the limits themselves (pH between 6.5 and 9 or the natural groundwater pH, BOD5 at most 25 mg/l, suspended solids at most 60 mg/l) are quoted here only to fix what the scope statements refer to and are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e.","evidenceIds":["e2","e3","e4","e5","e6","e24","e26","e27"]},{"text":"The rule itself (stated in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e): more than 10 m³ an hour may be discharged into the public sewer only if that sewer is connected to a sewage treatment plant, and after the express consent of that plant's operator. This is a condition for using the public sewer, not a ban on discharging more than 10 m³ an hour into surface water or a rainwater drain: the cascade puts those before the public sewer, and art. 5.53.6.1.3 § 5 has the same rule among its conditions for the public sewer.","evidenceIds":["e7","e1","e28","e29"]},{"text":"Section 6.2.2 covers the discharge of non-polluted dewatering water in municipalities whose municipal zoning plan is definitively adopted (this scope is stated as a rule in lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","evidenceIds":["e8","e9"]},{"text":"Context from the classification list: rubric 3 leaves unclassified the discharge of dewatering water exempted in rubric 53 (note 2 h), also stated in lk-a0aeede0-3e44-43cd-99b8-f90a41631124), and rubric 53 does not classify, outside protection zone type III, a dewatering technically necessary for works or utilities pumping less than 1,000 m³ a day and less than 10,000 m³ a year with a lowering of at most four metres below ground level for at most fourteen days after start-up. These flow limits are not counted per extraction: the flows of all groundwater extractions that belong to one environmental-technical unit are added together. Several dewaterings in one unit that each stay below a limit but together exceed it are therefore classified; whether their discharge is classified then follows from rubric 3.8.","evidenceIds":["e10","e11","e12","e13","e22"]},{"text":"Context from the classification list, rubric 3.8 (version from 3 November 2026; its classes are stated in lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506): rubric 3.8 classifies the discharge of dewatering water from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5, but does not classify in that rubric the discharge, with or without a treatment installation, of dewatering water that a) contains no annex 2C hazardous substances in concentrations above the assessment values of art. 4.2.9.1 § 3, 4°; b) contains none above ten times those values, at most 1,000 m³ a day for a dewatering of at most six months; c) is other than potentially polluted dewatering water, at most 1,000 m³ a day for a dewatering of at most six months; or d) is other than potentially polluted dewatering water, at most 1,000 m³ a day for a dewatering for public line infrastructure for the duration of the works. Such a discharge, unless another subrubric of rubric 3 classifies it, is dewatering water whose discharge is not classified and is reached by the limits of § 5 if it did not start before 8 April 2025; a discharge classified under rubric 3.8 is not.","evidenceIds":["e2","e16","e17","e18","e19","e20","e21","e24","e26","e27"]},{"text":"Context from the integral water policy decree (art. 2.6.2.1 §§ 1 and 2, 3°, stated as a rule in lk-84133a1c-d40c-4a0c-886d-54385754537d): the sanitation contract the Vennootschap concludes covers waste water from a bronbemaling for which its written permission was obtained under VLAREM II art. 5.53.6.1.1 § 2, and that water must be covered by a permit or by such a permission; the permission precedes the contract and is not the contract itself.","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Discharges of dewatering water that started before 8 April 2025: art. 6.2.2.1.2 § 5 keeps applying to them in its earlier wording (art. 67 of the Flemish government decree of 21 June 2024). The cascade condition, the limits and the 10 m³ rule of the present § 5 do not apply to them. What counts is when the discharge started, not when a permit or notification was filed.","evidenceIds":["e23","e24","e25","e26","e27"]}],"quantities":[{"text":"Rubric 53 exception d (context): less than 1,000 m³ a day, less than 10,000 m³ a year, lowering at most 4 m, at most 14 days. The flows are the total of all extractions of one environmental-technical unit.","evidenceIds":["e13","e22"]},{"text":"Rubric 3.8 exceptions (context): b) to d) at most 1,000 m³ a day; b) and c) for a dewatering of at most six months.","evidenceIds":["e19","e20","e21"]}],"limitations":["Force: the archive shows this version of art. 6.2.2.1.2 (from 8 April 2025) as current, also in the archived copy with the versions in force on 13 December 2026. The authentic Belgian Official Gazette text was not checked. None of three later amending decrees in the archive (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends this article.","Rubric 3 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, from 3 November 2026, current on 9 December 2026). That version follows the industrial emissions decree of 1 October 2026 (art. 41, from 3 November 2026), which in rubric 3 changes column 6 of 3.4, 3° and 3.5, 3° and replaces 3.6 (41° to 43°, passage p-3c778e731f9b934ca7954a82), besides the column changes for the whole list (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007); it does not name note 2 h) on dewatering water. Rubric 53 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 'Rubriek 46 tot 56.2', from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); until round 3 (10 December 2026) it was read from the old plain-text copy of VLAREM II (p-e81a5ebb6b77c37ef6410193), whose quoted wording is the same. The following version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex article version 1517813, FUTURE_EFFECTIVE, passages p-2401220003f4a1da2fe91e35 and p-f912e455fc910fd6a3557208), the only future version Codex listed on 10 December 2026, was compared line by line with the current one: it changes only subrubric 53.3 (drainage: 3° split into a) near a habitat directive area, class 2, and b) other, class 3; 4° covers all other drainage near the protected areas it names instead of only new drainage), and every rubric 53 quote here occurs unchanged in it, so the rubric 53 exceptions and the subrubric 53.2 thresholds read the same from 26 September 2027 unless a later amendment changes them. The version from 3 November 2026 follows the Flemish government decree of 1 October 2026 on industrial emissions (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, art. 41, from 3 November 2026): in rubric 53 it only removes ', 53.9' from 53.3, repeals 53.9 and removes the letter P from column 6 of 53.11 (198° to 200°, passage p-02e49d3263ad2bafba30f754), and for the whole list it renames column 6 and repeals column 7 (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007, with art. 40 for the legend); rubric 53's exceptions and subrubric 53.2 are not named in it.","Earlier wording of § 5 (for discharges that started before 8 April 2025): the text is not archived, so this record does not state it as a rule. The archived code of good practice for sewer systems of 2012 (ciw-sewer-systems-code-of-good-practice-2012, passage p-2641f7abb2457d2e19267fb6; guidance, not the law) summarises the rule of that time: non-polluted dewatering water is preferably returned to the soil; where that is not possible it is discharged into surface water, an artificial rainwater drain or a rainwater pipe; the public sewer is allowed only where, under best available techniques, there is no other way to dispose of the water. Codex Vlaanderen open data, read on 25 December 2026 but not archived, shows the same content in art. 32 of the Flemish government decree of 9 May 2008 (article version 1109099), without pH, BOD5 or suspended-solids limits and without a 10 m³ rule. The archived amendments of art. 6.2.2.1.2 from 2014, 2015 and 2019 change only §§ 1 to 4. Archive the decree of 9 May 2008 before relying on this.","Art. 67 keeps only the earlier § 5 in force. It does not say whether the cascade articles themselves (such as arts. 5.53.6.1.3 and 6.9.1.4) apply to a dewatering that was already running on 8 April 2025; that is not decided here.","The 10 m³ sentence of § 5, read on its own, could also mean that larger volumes may go only to the public sewer. It is read here as a condition for the public sewer because of the order of the cascade and the place of the same sentence in art. 5.53.6.1.3 § 5. No official explanation of the sentence was found in the texts read.","The Codex text of the decree of 21 June 2024 dates its art. 47 from 26 September 2025, but the ministerial decree of 30 September 2024 sets 8 April 2025, and the consolidated article gives the same date.","Scope of the limits: § 5 binds dewatering water 'dat voor de lozing niet ingedeeld is'. In the rubric 3 text read (version from 3 November 2026), two provisions leave such a discharge unclassified: note 2 h) (dewatering water exempted in rubric 53) and the four cases a) to d) that rubric 3.8 does not classify 'in deze rubriek' (p-038ce67f10dff6c94c3455a6). A discharge classified under rubric 3.8 (class 3, 2 or 1 according to flow, duration and hazardous-substance content; see lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506) is outside these limits; its own conditions were not analysed here. What stays open: whether another subrubric of rubric 3 (such as 3.4 on industrial waste water) can classify a discharge that rubric 3.8 leaves unclassified, which the texts read do not state; whether dewatering water within exception a) or b) is 'niet-verontreinigd bemalingswater' within section 6.2.2 (art. 6.2.2.1.1 § 1, 4°), a term not defined in the texts read; and how a given dewatering is assessed as 'potentieel verontreinigd bemalingswater', which art. 1.1.2 defines (read in the Codex copy flemish-vlarem-ii-1995-codex-2026-12-13, not quoted here) by reference to extraction points on or within twenty metres of a parcel that is risk land, has had a decree soil investigation or a damage case, or is under official groundwater-use restrictions. Rubric 53 exception d applies only outside protection zone type III; in water-catchment areas and protection zones the 1985 decrees (archived as flemish-water-catchment-activities-decree-1985 and flemish-water-catchment-delineation-decree-1985) apply and were not analysed for dewatering.","The cascade itself is stated for subrubric 53.2 in lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c; arts. 5.53.6.1/1.3 (subrubric 53.5, dewatering of constructions and grounds) and 5.53.6.5.2 (pumping tests) are only named here. Whether several dewaterings on or around a site form one environmental-technical unit depends on the facts and is not decided here; the definition in art. 1.1.2 is not quoted.","Plant operator's consent and the sanitation contract (round 3, 10 December 2026): art. 2.6.2.1 of the integral water policy decree as coordinated on 15 June 2018 (flemish-integral-water-policy-decree-2018-codified, version from 23 January 2023, passages p-638b4e6340bf9254e701d353 and p-e00d013f49a9c02a4fff279b) has the Vennootschap of art. 2.6.1.1.1 (which the 2014 decree names as nv Aquafin) conclude a sanitation contract with the operator at the operator's request or where the permit imposes one; the contract covers the treatment of waste water from a 'bronbemaling' for which a written permission (schriftelijke toelating) of the Vennootschap was obtained under VLAREM II art. 5.53.6.1.1 § 2, and § 2, 3° requires the water to be covered by a permit or by such a permission. What the text shows: the permission and the contract are two different things, the permission coming first and the contract covering the treatment of the water discharged under it, so the consent is not itself the sanitation contract. What it does not show: the current art. 5.53.6.1.1 (version from 8 April 2025, quoted as e1 in lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c) has a single paragraph on scope and no § 2; the consent is now in art. 5.53.6.1.3 § 5 and art. 6.2.2.1.2 § 5 as the 'uitdrukkelijke toelating van de exploitant van die installatie'. The water-decree version predates that change, so whether its reference now means that express consent, and whether the plant operator is always the Vennootschap, is not stated in the texts read. The 2014 decree on discharging industrial wastewater onto a public sewage treatment plant (flemish-sewage-plant-discharge-decree-2014) defines 'bronbemaling' as subrubric 53.2 dewatering (art. 1, 18°, p-c19928d3461a2b074766f8d5) and lists what an application to nv Aquafin for a sanitation contract for a bronbemaling contains: the operator's identification, location, estimated flow, make and serial number of the flow meters, start and end date and the acknowledgement of the notification (art. 22, p-e37d94f053dd73f3715687cc).","Section 6.2.2 applies only where the municipal zoning plan is definitively adopted (lk-a0aeede0-3e44-43cd-99b8-f90a41631124). Whether water is 'non-polluted' is not defined here.","The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 (another batch) differs from the current cascade and is repealed: art. 197 of the Flemish government decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, passage p-44b50ab7535ae4b0a658377d) repeals section 6.2.1, from 31 March 2012 according to Codex; see the limitations of lk-a0aeede0-3e44-43cd-99b8-f90a41631124.","For Flie: a site that uses dewatering could carry company-entered data on the discharge point (surface water, rainwater drain, separate rainwater sewer or public sewer), the start and end dates and the reference of the plant operator's consent where the sewer receives more than 10 m³ an hour. Flie must not decide that water is non-polluted, that a step of the cascade was impossible, that a discharge meets the limits or that consent was obtained; it may keep what the company enters and show the text as unvalidated research.","The cascade condition and the discharge limits are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e. This record is a reference record and holds only the scope of the section, the classification context of rubrics 3 and 53 and the context of the integral water policy decree.","The table of contents of the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists 'Rubriek 2.3.4.2. tot 3.7.' (which holds rubric 3.8) as 03/11/2026 - ..., art. 6.2.2.1.1 as 04/10/2014 - ... and art. 6.2.2.1.2 as 08/04/2025 - ..., with no later or future version.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-7b940a3b-d70e-4225-92d9-29eb66c0892e","evidenceIds":["e1","e2"],"note":"The cascade condition and discharge limits of art. 6.2.2.1.2 § 5 are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e; this record holds only their scope and context."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e11","e16","e1","e8","e14","e22","e26","e27","e24"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubrics 3 and 53) is quoted in its version from 3 November 2026. Art. 6.2.2.1.2 stands in the archived Codex Vlaanderen in its version from 8 April 2025, so for the main rule the date is later than strictly necessary. The scope article 6.2.2.1.1 dates from 4 October 2014 and the quoted Art. 2.6.2.1 of the integral water policy decree from 23 January 2023. The present § 5 started on 8 April 2025 (art. 47 of the Flemish government decree of 21 June 2024, start set by the ministerial decree of 30 September 2024). Discharges of dewatering water that started before that day stay under the earlier § 5, also after it (art. 67 of the decree of 21 June 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of rubrics 46 to 56 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-e97fbcab68be4500a9040df6 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 5.65.1. (vanaf 2025-04-08)
Voor inrichtingen als vermeld in rubriek 65 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-27ddae99831f2ceaf0d166c7 (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART. 6.2.2.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9fa488ce669974468b0ae124 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§1. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden wanneer de openbare weg van openbare riolering is voorzien met uitzondering van lozingen gelegen in het individueel te optimaliseren buitengebied. Voor woningen gelegen in het centrale gebied, collectief geoptimaliseerd buitengebied of collectief te optimaliseren buitengebied kan hiervan worden afgeweken als de afstand tussen de woongelegenheid of het lozingspunt en de openbare riolering meer dan 250 meter bedraagt, of als de aansluiting moet uitgevoerd worden via een of meerdere percelen van derden. Bij afwijking worden de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 6.2.2.4, nageleefd.
```

### flemish-vlarem-ii-1995 p-09787f3f20b4f9d28d51b5c5 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b34b3832274f2c53aba4cbe1 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-6faa975d393413120da213da (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```

### flemish-vlarem-ii-1995 p-bd925775a03119aa2c496c7f (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§2. Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied. In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-17b20f96be145fbbbf2d5eaf (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
Artikel 5.54.2, §1, derde lid, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals gewijzigd bij artikel 38, 1°, van dit besluit, is alleen van toepassing op peilputten die aangelegd zijn na de inwerkingtreding van artikel 38, 1°, van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-822db08c92b0ec348d5a46bc (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 67. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0b1044a25c32b00e726f689d (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d4396a3fdaa7e9fac50b3c3c (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 68. (vanaf 2024-10-06)
Een aanvraag van een omgevingsvergunning of een melding die ingediend is voor de datum van de inwerkingtreding van een relevante wijzigingsbepaling van dit besluit, wordt behandeld en beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals die geldig was op het tijdstip waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-485165e911da62258f8a7326 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 46. (vanaf 2025-09-26)
In het opschrift van afdeling 6.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “Lozing van niet-verontreinigd hemelwater en of bemalingswater” vervangen door de zinsnede “Niet-ingedeelde lozingen van hemelwater, van bemalingswater”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0927fee846853838b956c29c (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 47. (vanaf 2025-09-26)
In artikel 6.2.2.1.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014, 27 november 2015 en 3 mei 2019, wordt paragraaf 5 vervangen door wat volgt:
“§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-c53f779b0b9e2a8d918c1732 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 48. (vanaf 2024-10-06)
In artikel 6.9.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 november 2009 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, worden de volgende wijzigingen aangebracht:
1° de zinsnede “, met uitzondering van grondwaterwinningen voor handpompen,” wordt telkens opgeheven;
2° de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning en het uitvoeren en buiten dienst stellen van een boring” wordt vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring”;
3° er wordt een derde lid toegevoegd, dat luidt als volgt:
“De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.”.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-ada0f334b0bfda3e43f2c72b (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 8. Geen enkele bedrijfsbewerking mag worden uitgevoerd zo de installatie niet in volmaakte staat van werking is.
```

### flemish-vlarem-ii-1995 p-1d79e3cfab5097dc64ab6660 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§9. Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-vlarem-ii-1995 p-39d07117689ee416171611be (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.7. (vanaf )
Vuloperaties
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b, lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-e791fc1461d7638bbbc49cf2 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 1. Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:
1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;
2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;
3° de nodige voorzieningen worden getroffen om de houder en de onder­grond­se leidin­gen, tegen corrosie te beschermen; de aard en de omvang van deze voorzieningen worden bepaald door de exploitant in overleg met en op basis van het advies van een bevoegd deskundi­ge of van een milieudes­kundige erkend in de discipline bodem­cor­rosie; dit advies steunt ondermeer op een onder­zoek van de bodem­gesteld­heid, dat tenminste betrek­king heeft op de soort­ge­lijke weerstand en de zuurte­graad (pH) van de bodem, alsook het al dan niet aanwezig zijn van zwerf­stromen en sulfaat­reduceren­de bacteri­ën; in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;
4° de sub 3° bedoelde kathodische beschermingen dienen tenmin­ste aan volgen­de regels te voldoen:
a) de bekleding van de houder en de ondergrondse leidin­gen heeft een diëlektrische weerstand van ten­min­ste 3 kV/mm;
b) de kathodische bescherming is zodanig dat het te be­scher­men opper­vlak een polarisatiepotentiaal heeft van -850 mV of een meer negatieve waarde, geme­ten ten op­zichte van een Cu/Cu SO4-referen­tieëlek­tro­de; het potentiaal be­draagt -950 mV of een meer negatieve waarde, wanneer sul­faatredu­ce­rende bacte­riën in de bodem aanwezig zijn;
5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len; in­dien andere methoden van ver­ankering een gelijk­waardige waarborg verzeke­ren zijn deze eveneens toegelaten;
6° de houder is elektrisch geïsoleerd van het boven­grondse deel van de installatie; het geheel van de bo­vengrondse lei­din­gen wordt stroomop­waarts van deze isolatie elektrisch geaard;
7° het attest van goedkeuring dat de erkende milieu­deskundige afle­vert na kennis genomen te hebben van het onderzoek van de bodemge­steld­heid vermeldt eveneens:
a) de goedkeuring van de bekleding van de houder en van de onder­grondse leidingen, rekening hou­dend met de bodem­ge­steld­heid;
b) de goedkeuring van de keuze van de kathodi­sche be­scher­ming;
c) het resultaat van de sub 5° vermelde meting van de di­ëlek­tri­sche weerstand van de bekleding;
d) de polarisatiepotentiaal van het te beschermen opper­vlak gemeten ten opzichte van de Cu/CuSO4 referentie­lek­tro­de;
8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet; indien de milieudes­kundige vaststelt dat de kathodische be­scher­ming niet meer voldoet aan de bepalingen van sub 4° of indien hij twijfels heeft over de goede werking van de katho­di­sche be­scher­ming, gaat hij na of de diëlek­tri­sche weer­stand van de bekleding nog voldoet aan de in sub 4° gestelde eisen; bij vaststel­ling van bescha­diging van de bekle­ding wordt de houder ultrasoon onderzocht om na te gaan of er geen uitwen­dige corrosie is opge­tre­den; in voorko­mend geval dienen pas­sende maatre­gelen getroffen;
9° de exploitant houdt de installatie in goede staat;
10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;
11° de exploitant is verplicht de houder te verwijde­ren, wanneer deze definitief buiten dienst gesteld wordt of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft, bijvoor­beeld door de houder op te vullen met zand.
```

### flemish-vlarem-ii-1995 p-a04747077dacd459c98c6ed1 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling.
```

### flemish-vlarem-ii-1995 p-e2bccd6c7890baa89f5a9dab (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.11. (vanaf 2019-10-01)
Risico-afstandsregels
```

### flemish-vlarem-ii-1995 p-572f98e7f93f53e03073c68a (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b9f61c82ddf76f187b9da439 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld.
Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-c2299fb3f49a03d011abafa7 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand.
```

### flemish-vlarem-ii-1995 p-0757740560e4a7619726e12c (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.8. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-9cb6be9a58efa360ed48daf1 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§3. Voor installaties waarop het Algemeen Reglement op de Elektrische Installaties nog niet van toepassing is, geschiedt de zone-indeling overeenkomstig artikel 105 van dit Algemeen Reglement.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-74a5f7c63978ac49c1dd2210 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§ 2. Deze voorzieningen en hun toegangswegen zijn steeds gemakkelijk en veilig toegankelijk en maken het mogelijk de metingen en monsternames op veilige wijze te verrichten.
```

### flemish-vlarem-ii-1995 p-6ed2c2c1a5ff86665f3982d6 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 4.1.4.2. (vanaf 2017-02-23)
De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
```

### flemish-vlarem-ii-1995 p-2f725a91dfe35a4f57c26d2e (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 4.1.5.2. (vanaf 2017-02-23)
Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherming op het werk. Bij ontstentenis van deze beide organen worden de documenten en gegevens ter beschikking gesteld van de syndicale delegatie van de onderneming.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-f50a3374425bce14aea75a4d (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 2. Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld.
LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:
1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;
2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen.
```

### flemish-vlarem-ii-1995 p-21a789b4f2f0ea78fa7f8745 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 3. De exploitant van het bevoorradingsstation moet een bevoegd persoon zijn, volledig op de hoogte van de exploitatie van het bevoorradingsstation en van de maatregelen die te nemen zijn, in geval er zich een incident voordoet. De exploitant moet zich ervan verzekeren dat zijn aangestelde eveneens aan deze eisen beantwoordt.
Bij een lpg-station moet de exploitant of zijn aangestelde tijdens de bedrijfsuren in het bevoorradingsstation bestendig aanwezig zijn en zelf de vuloperaties verrichten of toezicht houden vanuit de controlecabine.
Bij een niet publiek toegankelijk bevoorradingsstation moet de exploitant of zijn aangestelde tijdens de bedrijfsuren van het bevoorradingsstation aanwezig zijn in de ingedeelde inrichting of activiteit en zelf de vuloperaties verrichten of toezicht hierop houden, maar de aanwezigheid van een controlecabine is niet verplicht. Toezicht tijdens de vuloperaties is niet vereist als werknemers een gepaste opleiding hebben genoten.
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
3.5. | 1° | tot en met 2 m3/h | | | | | | 3
3.5. | 2° | van meer dan 2 m3/h tot en met 100 m3/h | | | | | | 2 | M,T
3.5. | 3° | van meer dan 100 m3/h | | | | | | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3
3.6. | 2. | […]
3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.6. | 3. | 1° | | tot en met 5 m3/h:
3.6. | 3. | a) | | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.6. | 3. | b) | | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.6. | 3. | 2° | | van meer dan 5 m3/h tot en met 50 m3/h | | | | 2 | M,T | | | A
3.6. | 3. | 3° | | van meer dan 50 m3/h | | | | 1 | M | A | M2 | B
3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
3.6. | 4. | 1° | | […]
3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T
3.6. | 4. | 3° | | met een capaciteit van 500 tot 100.000 inwonerequivalenten | | | | 1 | M | A | M2 | O
3.6. | 4. | 4° | | met een capaciteit van 100.000 inwonerequivalenten of meer | | | | 1 | M | A | M1 | A
3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3
3.6. | 6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | | | | | | 1 | M,X | A | M1 | A,S
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-integral-water-policy-decree-2018-codified p-1d07296aa7072abb39b834fb (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§3. De Vlaamse Regering legt nadere regels vast inzake:
1° de vorm van de saneringscontracten, dit op voorstel van de Vlaamse Milieumaatschappij;
2° de voorwaarden voor het sluiten van een contract indien dit niet verplicht is in de lozings- of omgevingsvergunning;
3° de te volgen procedure voor het sluiten van een saneringscontract;
4° de inhoudelijke vermeldingen van het contract;
5° de verwerkbaarheid van het afvalwater op een rioolwaterzuiveringsinstallatie.
Hierbij zullen de bepalingen van het contract inhoudelijk minstens bevatten:
1° in hoofde van de Vennootschap, een opsomming en de berekeningswijze van de specifieke investeringskosten of exploitatiekosten, noodzakelijk voor de verwerking van het afvalwater;
2° de meldingsprocedure voor de lozing;
3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;
4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-038ce67f10dff6c94c3455a6 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
3.7. | 1° | tot en met 2 m3/h | | | | | | 3
3.7. | 2° | van meer dan 2 m3/h tot 100 m3/h | | | | | | 2 | M
3.7. | 3° | van meer dan 100 m3/h | | | | | | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | | | | | | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | | | | | | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | | | | | | 1 | M, T
```

