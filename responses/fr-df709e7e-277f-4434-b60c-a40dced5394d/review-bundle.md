# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b

- inputSha256: `ad1db7ef81132c59feb9a82bb2943b11cb00bb47ea0afbc9fb4c0f0da0347b4e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-69e9b2cb1999c7f1260ef6d6 (context), wellbeing-at-work-code-2017/p-46ea56786f99c24dd80e85a9 (cited), wellbeing-at-work-code-2017/p-cf5ef35f1200c6b1839999de (cited), wellbeing-at-work-code-2017/p-078125df03800fbb177ac49e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b","kind":"obligation","title":"Codex on well-being at work arts. VII.1-59 and VII.1-60: before vaccinating or testing, the vaccinating doctor asks whether the worker was recently vaccinated (asking for a medical statement of type and date) and checks contra-indications, and schedules vaccinations according to each vaccine's timetable so immunisation is valid","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"zich ervan vergewissen of er geen contra-indicaties zijn."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cf5ef35f1200c6b1839999de","quote":"voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema"}],"actor":{"text":"The vaccinating doctor.","evidenceIds":["e1"]},"action":{"text":"Ask about recent vaccinations, check contra-indications and follow each vaccine's timetable.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-46ea56786f99c24dd80e85a9, p-cf5ef35f1200c6b1839999de.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Medical matter; no Flie feature.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c

- inputSha256: `e4352844851e2948a950d2270f5dd30b67925902f1bc3b52a9e5a10c1b1a0839`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (cited), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (cited), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (cited), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","kind":"threshold","title":"Codex on well-being at work arts. VII.1-20 to VII.1-22: isolation units with patients or animals infected with group 3 or 4 agents use containment measures from annex VII.1-2 column A; laboratories and animal rooms work with a group 2, 3 or 4 agent only in zones of at least containment level 2, 3 or 4 respectively (the highest group for several agents), with at least level 2 where it is uncertain whether pathogens are present; industrial processes using group 2 to 4 agents apply the same principles with annex VII.1-3","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5ebf4230e5610c2c0e0eaf06","quote":"moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"dient ten minste beheersingsniveau 2 in aanmerking te worden genomen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"}],"actor":{"text":"Employers running isolation units, laboratories, animal rooms or industrial processes with biological agents.","evidenceIds":["e1","e2"]},"action":{"text":"Match the containment level to the agent group.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"At least level 2 where pathogens may be present but are not deliberately handled.","evidenceIds":["e4"]}],"quantities":[{"text":"Group 2, 3 or 4 agent: containment level at least 2, 3 or 4.","evidenceIds":["e2"]}],"limitations":["Research package rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-0ecf1865ee92b2d5d6d85987, p-44781ddc99bef33ea9477538, p-5ebf4230e5610c2c0e0eaf06.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Not a typical construction situation; recorded for completeness (for example construction work inside a hospital isolation unit or laboratory may need to respect the operator's containment). Annexes VII.1-2 and VII.1-3 were not read.","Art. VII.1-26 (assigned, no proposition) concerns sharp medical instruments in health care and is not relevant to construction.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4957b17a-810f-436a-8b11-9a31ba667785

- inputSha256: `93fbf5c7f9cc5d64ec3a46ee893d4cd405a15ed405e3961f8045db2a526a5480`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-09-14-basic-safety/p-7442816d555ebd4f062826e5 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (cited), pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (context), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (context), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-4957b17a-810f-436a-8b11-9a31ba667785","kind":"obligation","title":"PC 124 basic safety training centres must apply a quality assurance system (art. 4 CAO 12 May 2022, supplemented 2023)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"Artikel 3. Artikei 4 van de cao van 12 mei 2022"},{"id":"e2","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"wordt door volgende bepaling vervolledigd:"},{"id":"e3","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"\"Conform artikel 50quater van het koninklijk"},{"id":"e4","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"besluit van 25 januari 2001, moeten de door vorige"},{"id":"e5","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"lid geviseerde opleidingscentra een"},{"id":"e6","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"kwaliteitsborgingssysteem toepassen.\""},{"id":"e7","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"Artikel7. Deze overeenkomst wordt gesloten voor"},{"id":"e8","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april"}],"actor":{"text":"Training centres referred to in the preceding paragraph of art. 4 of the PC 124 basic safety training CAO of 12 May 2022.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Must apply a quality assurance system, in accordance with art. 50quater of the royal decree of 25 January 2001 on temporary or mobile construction sites.","evidenceIds":["e2","e3","e4","e6"]},"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 15 April 2023.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-be91b64ef67cfcf8cd15135bf9d16194 (p-50257cbc9555c43d957381b9). The preceding paragraph of art. 4 of the 2022 CAO was not quoted here: it concerns the training centres recognised by the Constructiv management committee (art. 23 of the Constructiv statutes) that give the basic VCA or equivalent training required on sites where a safety coordinator is mandatory. Overlap: proposition lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c states art. 4 as a whole and already records this 2023 supplement as a condition.","The underlying duty comes from art. 50quater of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023, which was not read. For Flie this only matters when validating whether a worker's basic safety certificate comes from an acceptable centre.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 14 September 2023 (183496/CO/124) was declared generally binding by royal decree of 21 February 2024 (archived as pc124-basic-safety-cao-binding-2024-02-21, Official Gazette 6 March 2024); the amended CAO of 12 May 2022 by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17). Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4eb3cba7-761a-4a2d-a955-ec9241decc84

- inputSha256: `97f46d71400295ca941cf4ae2cc076240fe7d1af5be25109326dd7793a2a0d5e`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-b3925d9ea981598bb7f2e7c6 (context), cao-deposit-notice-2023-12-15/p-c6ac3e865a8e15f790beaacb (cited), cao-deposit-notice-2023-12-15/p-b08aee5500dc9b1635cadc07 (context), cao-deposit-notice-2023-12-15/p-f9f8901cc7b1b4620a98716d (cited), cao-deposit-notice-2023-12-15/p-2e4de1cbc0aa83b344503ef5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4eb3cba7-761a-4a2d-a955-ec9241decc84","kind":"reference","title":"Deposit notices can list a final act (slotakte) bundling several agreements, whose own registration numbers lack the committee suffix","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-c6ac3e865a8e15f790beaacb","quote":"- onderwerp : Slotakte van 7 collectieve arbeidsovereenkomsten d.d. 19/09/2023\n- registratienummer : 183444/CS/1020200."},{"id":"e2","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-c6ac3e865a8e15f790beaacb","quote":"- registratienummer : 183437/CO/ ."},{"id":"e3","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-f9f8901cc7b1b4620a98716d","quote":"- onderwerp : Slotakte van 7 cao's van 19 september 2023\n- registratienummer : 183480/CS/1020400."},{"id":"e4","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-f9f8901cc7b1b4620a98716d","quote":"1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023."}],"actor":{"text":"Anyone parsing or recording Gazette deposit notices (for Flie: an administrator recording which agreements apply).","evidenceIds":["e1"]},"action":{"text":"Recognise that a notice entry may be a final act registered with a \"/CS/\" number and followed by numbered agreements whose registration numbers end in \"/CO/ .\" without the committee code.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research package rq-44f353feb20972b07ed4793fec1931a6; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Format observation from two quarry subcommittee entries (PSC 102.02 and 102.04), not construction rules. All other entries in this package (jute bags, tailoring, technical inspection bodies, leather, printing, recovery of products, tile and brick works, quarries) are outside Flie's construction scope and were not turned into claims. Whether the CS number or the CO number is the authoritative identifier for each agreement is not verified.","No executable rule; empty collections do not imply absence."]}
```

## lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02

- inputSha256: `df436fabee5f28087948a1b19d7edbe5c15716557eba7b867a1d2c32b8a2308e`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-df4c734ca63acd00e608a170 (context), cao-deposit-notice-2023-12-15/p-2b9f5b42008d2435eb0ce256 (cited), cao-deposit-notice-2023-12-15/p-a7470766299776fe83ff3631 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02","kind":"reference","title":"Deposit notice (2023) identifies PSC 106.02 (concrete industry) agreement 183476 on a supplementary allowance for landing-job time credit","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-2b9f5b42008d2435eb0ce256","quote":"PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE\nCollectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.\n- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan\n- uitvoering van overeenkomst nummer 110211 van 27/06/2012\n- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen\n- registratienummer : 183476/CO/1060200."}],"actor":{"text":"PSC 106.02 joint subcommittee for the concrete industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 183476 of 22 September 2023 on a supplementary allowance for landing-job time credit, implementing agreement 110211.","evidenceIds":["e1"]},"timing":[{"text":"Valid 1 July 2023 to 30 June 2025 with termination clause (expired per stated validity).","evidenceIds":["e1"]}],"limitations":["Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Concrete products industry, not PC 124 construction. Expired per stated validity.","No executable rule; empty collections do not imply absence."]}
```

## lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29

- inputSha256: `1b6faa2fb3309a28167e5cfba9825c597a0c0d70f65f236e1d52df749a549e81`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2022-08-05/p-b02e0e80c41dec76a8f3cfec (context), cao-deposit-notice-2022-08-05/p-d10f75546f2641921ece1ff6 (cited), cao-deposit-notice-2022-08-05/p-37d9ace0c1876636354b51a3 (cited), cao-deposit-notice-2022-08-05/p-8f8c34828de33aa57d48b576 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29","kind":"reference","title":"Deposit notice 5 August 2022: PSC 106.02 (concrete industry) agreement of 25 March 2022 on transport costs, registered 174156, valid 1 February 2022 to 31 January 2023","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2022-08-05","passageId":"p-d10f75546f2641921ece1ff6","quote":"PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE\nCollectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.\n- onderwerp : Vervoerkosten\n- geldigheidsduur : van 01/02/2022 tot 31/01/2023, met opzeggingsbeding"},{"id":"e2","sourceId":"cao-deposit-notice-2022-08-05","passageId":"p-37d9ace0c1876636354b51a3","quote":"- registratienummer : 174156/CO/1060200."}],"actor":{"text":"Joint subcommittee for the concrete industry (registration suffix 1060200, i.e. PSC 106.02).","evidenceIds":["e1","e2"]},"action":{"text":"Concluded a collective agreement on transport costs on 25 March 2022 (deposited 5 April 2022, registered 15 July 2022).","evidenceIds":["e1"]},"timing":[{"text":"Valid from 1 February 2022 to 31 January 2023, with a termination clause.","evidenceIds":["e1"]}],"quantities":[{"text":"Registration number 174156/CO/1060200.","evidenceIds":["e2"]}],"limitations":["Belgian Official Gazette notice of 5 August 2022 listing deposited collective agreements (archived web page). A deposit notice only records registration of an agreement; it does not reproduce its content, does not show whether it was made generally binding by royal decree, and is not itself the agreement. Content, scope and binding status were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The registration number is in the next passage; pairing it with this entry follows the notice's layout. The PSC number 106.02 is inferred from the registration suffix, not stated. The concrete products industry is distinct from PC 124 construction; relevant only to companies under that subcommittee. The agreement has expired per its stated term; successors were not checked."]}
```

## lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4

- inputSha256: `6949911e062ee6327893ea2fa12a0ac69e50acda82fb79a62441567d88dfd266`
- dependencyDigests: `{}`
- passages: joint-subcommittees-royal-decree-1985-03-13/p-6ed01121a9eb340ab3b83468 (context), joint-subcommittees-royal-decree-1985-03-13/p-246b381e39651e662f3c8490 (cited), joint-subcommittees-royal-decree-1985-03-13/p-5e291e932b6dd5fbb5179260 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4","kind":"reference","title":"Agreements of the metal-related sub-committees need no approval by the parent joint committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-246b381e39651e662f3c8490","quote":"De collectieve arbeidsovereenkomsten, gesloten in de bij artikel 1 opgerichte paritaire subcomit"},{"id":"e2","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-246b381e39651e662f3c8490","quote":"moeten door het Paritair Comit"},{"id":"e3","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-246b381e39651e662f3c8490","quote":"voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn, niet worden goedgekeurd."}],"actor":{"text":"Collective agreements concluded in the sub-committees set up by art. 1.","evidenceIds":["e1"]},"action":{"text":"Do not need to be approved by the Joint Committee for sectors related to metal, machine and electrical construction.","evidenceIds":["e2","e3"]},"limitations":["Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.","Archived metadata: entry into force 26 April 1985; latest amendment shown in force 23 December 2012. Later changes not verified; current applicability is unverified. Sub-committee numbers (such as 149.01) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Whether and when such agreements bind employers (Act of 5 December 1968, arts. 26 and 32) is outside this text.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-69e9b2cb1999c7f1260ef6d6 (context by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-58. De keuzemogelijkheid bedoeld in artikel VII.1-57 is evenwel afhankelijk van de voorwaarde dat de andere arts zich volkomen richt naar de in dit hoofdstuk opgelegde verplichtingen en formaliteiten.
Wanneer de werknemers van deze mogelijkheid gebruik maken, moeten zij zelf de kosten van bovengenoemde handelingen dragen en mag de tijd die zij er gedurende de werktijd aan besteden, worden afgetrokken van hun effectieve werkuren en moet die geenszins worden bezoldigd of vergoed.
```

### wellbeing-at-work-code-2017 p-46ea56786f99c24dd80e85a9 (cited by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-59. Vooraleer zij de inentingen of testen verrichten, moeten de artsen-inenters:
1� de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan en, zo ja, hen om een geneeskundige verklaring verzoeken waarin de aard en de datum van die inenting is vermeld;
2� zich ervan vergewissen of er geen contra-indicaties zijn.
```

### wellbeing-at-work-code-2017 p-cf5ef35f1200c6b1839999de (cited by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-60. Wanneer de werknemers onlangs een inenting hebben ondergaan of wanneer zij aan verplichte inentingen of hernieuwde inentingen tegen verschillende ziekten moeten worden onderworpen, voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema, zodat de verwerving van immunisatie geldig is.
```

### wellbeing-at-work-code-2017 p-078125df03800fbb177ac49e (context by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-61. Werknemers aan wie wordt ontraden een inenting of test te ondergaan, mogen, zolang die tijdelijke contra-indicatie er is, het in dit hoofdstuk bedoelde werk verrichten of blijven verrichten zonder zich aan die medische handelingen te moeten onderwerpen.
De arts-inenter moet de betrokken werknemer te gepasten tijde opnieuw ontbieden om hem zo spoedig mogelijk de gewenste immuniteit te verstrekken.
Art. VII.[2 Zodra hij de gevraagde handelingen heeft verricht, bezorgt de door de werknemer gekozen arts-inenter die niet de preventieadviseur-arbeidsarts is het "Bewijs van inenting en tuberculinetest" aan de preventieadviseur-arbeidsarts, op een manier die de vertrouwelijkheid van de medische en persoonsgegevens waarborgt.]2
Bij contra-indicatie geeft hij in het vak "Opmerkingen" van dat document, de reden van zijn beslissing. Hij vermeldt eveneens de datum waarop hij de betrokken werknemer zal weerzien.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 122, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (cited by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (cited by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-21. In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:
1� op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3.
Activiteiten waarbij wordt gewerkt met een biologisch agens mogen slechts worden uitgevoerd:
- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;
- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;
- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4.
Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;
2� in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;
3� in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen. Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is, tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt.
```

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (cited by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (context by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

### pc124-cao-2023-09-14-basic-safety p-7442816d555ebd4f062826e5 (context by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
174204/CO/124) om haar in overeenstemming te 174204/CO/124) afin de la mettre en conformité
brengen met de artikelen 50bis t.e.m. 50septies aux articles 50bis à 50septies de l'arrêté royal du
van het koninklijk besluit van 25 januari 2001 25 janvier 2001 concernant les chantiers
betreffende de tijdelijke of mobiele bouwplaatsen, temporaires ou mobiles, tels qu'ajoutés par
zoals toegevoegd door het koninklijk besluit van 7 l'arrêté royal du 7 avril 2023 fixant une formation
april 2023 tot vaststelling van een de base en sécurité concernant les chantiers
basisveiligheidsopleiding met betrekking tot temporaires ou mobiles et visant l'amélioration
tijdelijke of mobiele bouwplaatsen en tot de la communication sur les chantiers
verbetering van de communicatie op tijdelijke of temporaires ou mobiles (Moniteur du 14 avril
mobiele bouwplaatsen (Staatsblad van 14 april 2023).
2023).
```

### pc124-cao-2023-09-14-basic-safety p-50257cbc9555c43d957381b9 (cited by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
Artikel 3. Artikei 4 van de cao van 12 mei 2022 Article 3. L'article 4 de la cet du 12 mai 2022 est
wordt door volgende bepaling vervolledigd: complété par l'alinéa suivant:
"Conform artikel 50quater van het koninklijk "Conformément à l'article 50quater de l'arrêté
besluit van 25 januari 2001, moeten de door vorige royal du 25 janvier 2001, les centres de formation
lid geviseerde opleidingscentra een visés à l'alinéa précédent doivent aussi appliquer
kwaliteitsborgingssysteem toepassen." un système de contrôle de la qualité."
```

### pc124-cao-2023-09-14-basic-safety p-99c5c84c755036d3a3a3e8ba (context by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
Artikel 4. § 1. In artikel 6 van de cao van 12 mei Article 4. § 1. La 3ème boule de l'article 6 de la cet
2022 wordt 3de bullet vervangen door volgende du 12 mai 2022 est remplacé par la disposition
bepaling: suivante:
.. "ze in de afgelopen 10 jaar ten minste 5 jaar Il "qu'ils ont au moins 5 ans d'expérience dans
ervaring in de bouwsector hebben opgedaan, le secteur de la construction dans les 10
of". dernières années, ou".
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 1
```

### pc124-cao-2023-09-14-basic-safety p-2726273ffb67ef35f507dc50 (context by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
§ 2. Eerste lid van artikel8 vervalt op 15 april 2023. § 2. L'alinéa premier de l'article 8 cesse d'être en
vigueur le 15 avril 2023.
```

### pc124-cao-2023-09-14-basic-safety p-4e9883341f0130ad1473d921 (cited by lk-4957b17a-810f-436a-8b11-9a31ba667785)

```text
Artikel 6. Artikel 14 van de voormelde cao van 12 Article 6. L'article 14 de la CCT du 12 mai 2022
mei 2002 wordt vervangen door de volgende précitée est remplacé par la disposition suivante:
bepaling:
"Het Beheerscomité bedoeld in artikel 23 van de "Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv wordt belast met een statuts de Constructiv est chargé d'une évaluation
evaluatie om de 2 jaar van de toepassing van deze tous les 2 ans de l'application de cette convention
overeenkomst en van de opleidingen die door deze et des formations organisées par cette
overeenkomst worden georganiseerd." convention."
Artikel7. Deze overeenkomst wordt gesloten voor Article 7. Cette convention est conclue pour une
onbepaalde duur. Zij treedt in werking op 15 april durée indéterminée. Elle entre en vigueur le 15
2023 Zij is onderworpen aan dezelfde avril 2023. Elle est soumise aux mêmes modalités
opzeggingsmodaliteiten als de cao die zij wijzigt. de dénonciation que la cet qu'elle modifie.
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 2
```

### cao-deposit-notice-2023-12-15 p-b3925d9ea981598bb7f2e7c6 (context by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 18/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183715/CO/1130400.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Toekenning en wijze van uitkering van aanvullende sociale voordelen en vaststelling van het bedrag en de wijze van inning van de bijdragen van de werkgevers
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183716/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Meldingsplicht van de arbeidsovereenkomsten voor een bepaalde tijd en contracten van uitzendarbeid
- uitvoering van overeenkomst nummer 116317 van 16/07/2013
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183717/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Opleiding van risicogroepen
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
```

### cao-deposit-notice-2023-12-15 p-c6ac3e865a8e15f790beaacb (cited by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
- registratienummer : 183718/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Arbeidsvoorwaarden, tewerkstelling en arbeidsomstandigheden 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183719/CO/1140000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIES LUIK EN NAMEN
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Slotakte van 7 collectieve arbeidsovereenkomsten d.d. 19/09/2023
- registratienummer : 183444/CS/1020200.
1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183437/CO/ .
2 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2023-2024
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183438/CO/ .
3 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
```

### cao-deposit-notice-2023-12-15 p-b08aee5500dc9b1635cadc07 (context by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183439/CO/ .
4 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183440/CO/ .
5 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183441/CO/ .
6 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183442/CO/ .
7 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183443/CO/.
PARITAIR SUBCOMITE VOOR HET BEDRIJF VAN DE ZANDSTEEN- EN KWARTSIETGROEVEN OP HET GEHELE GRONDGEBIED VAN HET RIJK, UITGEZONDERD DE KWARTSIETGROEVEN VAN DE PROVINCIE WAALS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
```

### cao-deposit-notice-2023-12-15 p-f9f8901cc7b1b4620a98716d (cited by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
- onderwerp : Slotakte van 7 cao's van 19 september 2023
- registratienummer : 183480/CS/1020400.
1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183481/CO/ .
2 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2023-2024
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183482/CO/ .
3 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183483/CO/ .
4 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183484/CO/ .
5 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
```

### cao-deposit-notice-2023-12-15 p-2e4de1cbc0aa83b344503ef5 (context by lk-4eb3cba7-761a-4a2d-a955-ec9241decc84)

```text
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183485/CO/ .
6 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183486/CO/ .
7 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183487/CO/.
```

### cao-deposit-notice-2023-12-15 p-df4c734ca63acd00e608a170 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
- geldigheidsduur : van 01/01/2023 tot 30/06/2025
- registratienummer : 183472/CO/1280000.
PARITAIR COMITE VOOR HET HUIDEN- EN LEDERBEDRIJF EN VERVANGINGSPRODUCTEN
Collectieve arbeidsovereenkomst gesloten op 18/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep 35 jaar
- uitvoering van overeenkomst nummer 059603 van 02/10/2001
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183473/CO/1280000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Syndicale telling, syndicale premie en syndicaal vormingsfonds
- uitvoering van overeenkomst nummer 110237 van 28/06/2012
- geldigheidsduur : m.i.v. 28/09/2023, voor onbepaalde duur
- registratienummer : 183474/CO/3260000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183475/CO/3260000.
```

### cao-deposit-notice-2023-12-15 p-2b9f5b42008d2435eb0ce256 (cited by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 183476/CO/1060200.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183477/CO/2200000.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Sociale programmatie 2023/2024
- geldigheidsduur : m.i.v. 01/10/2023, voor onbepaalde duur
- registratienummer : 183478/CO/2200000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF VAN DE ZANDSTEEN- EN KWARTSIETGROEVEN OP HET GEHELE GRONDGEBIED VAN HET RIJK, UITGEZONDERD DE KWARTSIETGROEVEN VAN DE PROVINCIE WAALS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Protocolakkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen
```

### cao-deposit-notice-2023-12-15 p-a7470766299776fe83ff3631 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
- registratienummer : 183479/CO/1020400.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : m.i.v. 01/07/2023, voor onbepaalde duur
- registratienummer : 183488/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183489/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183490/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
```

### cao-deposit-notice-2022-08-05 p-b02e0e80c41dec76a8f3cfec (context by lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29)

```text
- onderwerp : Functieclassificatie
- vervanging van overeenkomst nummer 125906 van 22/01/2015
- vervanging van overeenkomst nummer 151588 van 25/04/2019
- geldigheidsduur : m.i.v. 01/04/2022, voor onbepaalde duur
- registratienummer : 174150/CO/1400400.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE KLEINHANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 13/01/2022, neergelegd op 01/04/2022 en geregistreerd op 15/07/2022.
- niet van toepassing op :
- Paritair subcomit� voor de middelgrote levensmiddelenbedrijven (PSC 202.01)
- onderwerp : Lonen
- opheffing van overeenkomst nummer 154920 van 23/09/2019
- geldigheidsduur : m.i.v. 01/12/2021, voor onbepaalde duur
- registratienummer : 174151/CO/2020000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2023
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174152/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 29/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### cao-deposit-notice-2022-08-05 p-d10f75546f2641921ece1ff6 (cited by lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29)

```text
- onderwerp : Cao van 29 maart 2022 in uitvoering van het protocolakkoord 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174153/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022
- registratienummer : 174154/CO/2170000.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 30/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerskosten
- vervanging van overeenkomst nummer 142852 van 27/09/2017
- uitvoering van overeenkomst nummer 151392 van 23/04/2019
- uitvoering van overeenkomst nummer 171523 van 02/12/2021
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 174155/CO/1490100.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerkosten
- geldigheidsduur : van 01/02/2022 tot 31/01/2023, met opzeggingsbeding
```

### cao-deposit-notice-2022-08-05 p-37d9ace0c1876636354b51a3 (cited by lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29)

```text
- registratienummer : 174156/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- geldigheidsduur : van 01/01/2022 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174157/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2021-2022
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2022 tot 31/12/2022
- registratienummer : 174158/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2023
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174159/CO/1060200.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### cao-deposit-notice-2022-08-05 p-8f8c34828de33aa57d48b576 (context by lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29)

```text
- toepassingsgebied :
- Havenarbeiders van het algemeen contingent
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de havenarbeiders van het algemeen contingent van 6 december 2004, "Codex algemeen contingent" genaamd
- wijziging van overeenkomst nummer 073552 van 06/12/2004
- uitvoering van overeenkomst nummer 173756 van 09/03/2022
- geldigheidsduur : m.i.v. 09/03/2022, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 174160/CO/3010100.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- toepassingsgebied :
- Logistieke werknemers met veiligheidscertificaat
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de havenarbeiders van de logistieke werknemers met veiligheidscertificaat van 12 december 2017, "Codex logistiek" genaamd
- wijziging van overeenkomst nummer 145932 van 12/12/2017
- geldigheidsduur : m.i.v. 09/03/2022, voor onbepaalde duur
- registratienummer : 174161/CO/3010100.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- toepassingsgebied :
- Vaklui
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de vaklui van 12 december 2017, "Codex vaklui" genaamd
```

### joint-subcommittees-royal-decree-1985-03-13 p-6ed01121a9eb340ab3b83468 (context by lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4)

```text
Art. 2. <KB 1985-09-05/34, art. 1, 002> Het aantal leden van de bij artikel 1 opgerichte paritaire subcomit�s wordt als volgt vastgesteld :
1. (het Paritair Subcomit� voor de elektriciens : installatie en distributie bestaat uit achttien gewone en achttien plaatsvervangende leden;) <KB 2000-03-01/34, art. 1, 005; Inwerkingtreding : 5555-55-55>
2. het Paritair Subcomit� voor het koetswerk bestaat uit veertien gewone en veertien plaatsvervangende leden;
(3. het Paritair Subcomit� voor de edele metalen bestaat uit tien gewone en tien plaatsvervangende leden;) <KB 1999-06-21/49, art. 1, 004; Inwerkingtreding : 1999-09-25>
4. het Paritair Subcomit� voor de metaalhandel bestaat uit achttien gewone en achttien plaatsvervangende leden.
```

### joint-subcommittees-royal-decree-1985-03-13 p-246b381e39651e662f3c8490 (cited by lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4)

```text
Art. 3. De collectieve arbeidsovereenkomsten, gesloten in de bij artikel 1 opgerichte paritaire subcomit�s, moeten door het Paritair Comit� voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn, niet worden goedgekeurd.
```

### joint-subcommittees-royal-decree-1985-03-13 p-5e291e932b6dd5fbb5179260 (context by lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

