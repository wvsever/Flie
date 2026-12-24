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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 }
]
```

## lk-8be934ec-c61b-4500-b155-87346c701919

- inputSha256: `ca75567c62ac15d8a8ff09455a98c4eadffe4f05d2a5a89d3263e6badbed952d`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (context), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (cited), civil-code-1804-contracts-part/p-b8d00bb785363e3cfaffbe1c (cited), civil-code-1804-contracts-part/p-1eba7a8f4c67539d13ecf396 (cited), civil-code-1804-contracts-part/p-1855ebf89754737472468b26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8be934ec-c61b-4500-b155-87346c701919","kind":"obligation","title":"Consumer remedies for non-conforming goods (old Civil Code art. 1649quinquies §§ 1 to 4): a seller liable under art. 1649quater must, at the consumer's first choice, repair or replace the goods free of charge, within a reasonable time after notification and without serious inconvenience, including removing installed goods and installing the repaired or replacement goods or paying those costs, and take back replaced goods at its own cost, unless the chosen remedy is impossible or disproportionately costly compared with the other; it may refuse both if both are impossible or disproportionately costly","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"Naast desgevallend schadevergoeding, heeft de consument het recht van de verkoper die met toepassing van artikel 1649quater aansprakelijk is voor een [1 conformiteitsgebrek]1 te eisen, hetzij de herstelling of de vervanging van het goed onder de voorwaarden bedoeld in [2 paragrafen 2, 3 en 3/1]2, hetzij een [1 evenredige]1 vermindering van de prijs of de ontbinding van de overeenkomst, overeenkomstig de voorwaarden bepaald in [1 paragrafen 5 tot 7]1."},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"In eerste instantie heeft de consument het recht om van de verkoper de kosteloze herstelling van het consumptiegoed of de kosteloze vervanging ervan te eisen, tenzij de gekozen remedie onmogelijk is of in vergelijking met de andere remedies voor de verkoper onevenredige kosten met zich mee zou brengen"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"Elke herstelling of vervanging wordt verricht:\n1� kosteloos,\n2� binnen een redelijke termijn na het tijdstip waarop de verkoper door de consument in kennis is gesteld van het conformiteitsgebrek, en\n3� zonder ernstige overlast voor de consument, rekening houdend met de aard van het consumptiegoed en het doel waarvoor de consument het goed heeft gekocht."},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"Wanneer een herstelling de verwijdering vergt van het goed dat op een wijze die in overeenstemming is met zijn aard en doel was ge�nstalleerd voordat het conformiteitsgebrek duidelijk werd, of wanneer dit goed moet worden vervangen, omvat de verplichting tot herstelling of vervanging van het goed de verwijdering van het niet-conforme goed en de installatie van het vervangende goed of het herstelde goed, of het betalen van de kosten van die verwijdering of installatie."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"Bij een herstelling of vervanging stelt de consument het consumptiegoed ter beschikking van de verkoper. De verkoper neemt het te vervangen goed op zijn kosten terug."},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"De consument is niet gehouden om te betalen voor het normaal gebruik van het vervangen goed tijdens de periode die aan de vervanging voorafgaat."},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-b8d00bb785363e3cfaffbe1c","quote":"De verkoper kan weigeren om het consumptiegoed conform te maken overeenkomstig paragraaf 2 als herstelling en vervanging onmogelijk zijn of voor de verkoper onevenredige kosten met zich zouden brengen"},{"id":"e8","sourceId":"civil-code-1804-contracts-part","passageId":"p-1eba7a8f4c67539d13ecf396","quote":"<W 2024-02-21/15, art. 5, 032; Inwerkingtreding : 01-05-2024>"}],"actor":{"text":"A seller liable to a consumer for a lack of conformity under art. 1649quater.","evidenceIds":["e1"]},"action":{"text":"Repairs or replaces the goods, as the consumer first chooses, free of charge, within a reasonable time after being notified and without serious inconvenience to the consumer.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Where repair requires removing goods that had been installed in line with their nature and purpose before the defect became apparent, or the goods must be replaced, the duty includes removal of the non-conforming goods and installation of the repaired or replacement goods, or paying the costs of that removal or installation.","evidenceIds":["e4"]},{"text":"For repair or replacement the consumer makes the goods available to the seller; the seller takes back the goods to be replaced at its own cost.","evidenceIds":["e5"]},{"text":"The consumer does not pay for normal use of the replaced goods before replacement.","evidenceIds":["e6"]}],"exceptions":[{"text":"The consumer cannot require the chosen remedy if it is impossible or, compared with the other remedy, would impose disproportionate costs on the seller.","evidenceIds":["e2"]},{"text":"The seller may refuse to bring the goods into conformity if repair and replacement are both impossible or disproportionately costly for it.","evidenceIds":["e7"]}],"timing":[{"text":"Repair or replacement within a reasonable time after the seller has been notified of the lack of conformity.","evidenceIds":["e3"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Assigned passages p-1d6972401d357a000004fc3f, p-b8d00bb785363e3cfaffbe1c, p-1eba7a8f4c67539d13ecf396.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; the archived consolidation predates the Act of 22 July 2026 (civil-code-book-7-act-2026), whose art. 15 inserts in § 2 a duty to inform the consumer of the choice between repair and replacement and permissions to lend a replacement good or supply a refurbished one, in force since 3 October 2026; those rules are lk-136120c7-1c00-4dbd-88a3-c9b3d0d9e5a5. The change list on the archived page names no other later act for art. 1649quinquies; amendments not on that list were not searched.","Book 7 of the Civil Code (Act of 22 July 2026, art. 45, passage p-231f8eb57d4d9d76bf27b425 of civil-code-book-7-act-2026) repeals, among others, arts. 1605 to 1649 and 1649bis to 1649octies of the old Civil Code, with general commencement on 1 September 2027 and transitional rules in its arts. 49 and 50 (see lk-3ef73eaf-5cc4-45f1-b5ec-2e5e8e41d568). Under art. 49 of that Act (p-9b050d20d4c883a5b70e6267), unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before its entry into force and to later acts and facts concerning an obligation that arose from them; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2).","The special rules for animals (§§ 3/1 and 8), the King's power to impose a standard information document (§ 9), the circumstances listed in § 2 for judging disproportion and the rule of § 1 that aggravation of the damage through the consumer's use after discovery is taken into account are omitted. Price reduction and termination are lk-bdaa703c-0bf9-485f-b36e-9eb1cfa0ac65. The same removal-and-reinstallation rule appears in Book 7 for the future (lk-466e3159-65c2-42ba-98e3-7bfc553d166a).","Art. 1649octies makes void clauses agreed before the consumer notified the lack of conformity that exclude, derogate from or change the consumer's rights under this section to the consumer's detriment; more favourable clauses are allowed (stated with evidence in lk-50a8bda0-117e-4e44-b703-1c628db46659).","The section does not apply to goods sold by execution or otherwise by judicial authority, to contracts for digital content or digital services (subject to art. 1649bis § 2, second paragraph) or to tangible media used only as carriers of digital content (art. 1649bis § 3; stated with evidence in lk-50a8bda0-117e-4e44-b703-1c628db46659).","For Flie: a warranty call-out on goods sold to a consumer could be planned as a work order at no charge to the customer, with the removal and reinstallation work included; Flie must not decide whether the remedy is owed or disproportionate.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-8dfdc77c-ba6c-492f-9aac-196c675cff8c, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the seller's free repair or replacement with its refusal right (§§ 1 to 4) and adds § 3, second paragraph (goods made available; replaced goods taken back at the seller's cost)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8dfdc77c-ba6c-492f-9aac-196c675cff8c","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1649quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c925c0e-e6f3-475b-907d-ec08b4335c91

- inputSha256: `fa76b2cc204c0fa0bda437b9b5e899b998372f88b165c07bc3c95b65cdec57ac`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-b12e968de7823b910b833661 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-e64752d0d4feb172021e1518 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-a43792f916423326cfcca3d4 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c925c0e-e6f3-475b-907d-ec08b4335c91","kind":"prohibition","title":"Asbestos recognition art. VI.4-4: no personnel placed at the undertaking's disposal for removal work","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"geen beroep doen op ter beschikking gestelde werknemers voor het uitvoeren van de sloop- of verwijderingswerkzaamheden;"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e20","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden"},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Recognised asbestos-removal undertaking.","evidenceIds":["e20"]},"action":{"text":"Must not use workers placed at its disposal to perform demolition or removal work.","evidenceIds":["e7"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e20","e7","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 43, Art. 64."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1

- inputSha256: `1f821e5e724df25b02838d0b1f560137bc5f8f8118d25a30efc7e5ce9f313035`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-b12e968de7823b910b833661 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-e64752d0d4feb172021e1518 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-a43792f916423326cfcca3d4 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1","kind":"obligation","title":"Asbestos recognition art. VI.4-4: required notifications under arts. VI.3-27 and VI.3-28","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e15","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28."},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e20","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden"},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Applicant for or holder of recognition.","evidenceIds":["e20"]},"action":{"text":"Makes notifications under arts. VI.3-27 and VI.3-28.","evidenceIds":["e15"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e20","e15","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 43, Art. 64."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-94216ba2-5791-4da8-b439-1ebd8c451085

- inputSha256: `a98357d30c1b2192ecc1cd74546e232b1a49b2d0a38da1f0fb15a47194a2093e`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-7369491d43cda0a5e5d451d5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-315c51ec6cab8ff62f0daab3 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-94209ac941dae1ea04ef90b7 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-60b78326c55fad5a9e8590ab (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f75ff931aeaab6924f4fc05a (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-d4ef46826c240355fcbd52d2 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b71187adbaffdb127bcf4121 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-a86ffb3338bae3610192deaf (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-43d8a3673af76c0df7875102 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f20c749dfb267c5c3d5b552c (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-94108d9ec4152bfc462a4d86 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94216ba2-5791-4da8-b439-1ebd8c451085","kind":"obligation","title":"Asbestos removal technical referential: for each site a specific risk analysis and work plan are kept on the site; for the hermetic-zone technique the site register records the site manager, health-assessment forms, special measures imposed or allowed by the supervising official, smoke test, measurements, incidents, exceedances, a daily list of workers present with start and end times and activity, and visitors; site documents are kept afterwards at the head office for at least three years (Codex annex VI.4-2, replaced by royal decree of 19 December 2025, annex III)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Technisch referentieel bedoeld in artikel VI.4-4, 3"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"2.3.27 Werfregister (specifiek) Het werfregister bevat de volgende rubrieken:"},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;"},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen;"},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;"},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"de namen van de bezoekers en hun functie;"},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan"},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"(2) C: wil zeggen dat de documenten op de werf in kwestie beschikbaar moeten zijn en daarna bewaard worden op S(1) gedurende een periode van minimum 3 jaar."},{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"(1) S: wil zeggen dat de documenten op de hoofdzetel van het bedrijf of bij zijn procuratiehouder of vertegenwoordiger in Belgi"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-60b78326c55fad5a9e8590ab","quote":"2.3.25 Risicoanalyse (specifiek) Voor elke specifieke werksituatie (werf) wordt een rapport opgesteld"},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-60b78326c55fad5a9e8590ab","quote":"2.3.26 Werkplan (specifiek) Het werkplan, dat telkens aan de specifieke omstandigheden van de werf in kwestie moet worden aangepast, omvat:"},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-43d8a3673af76c0df7875102","quote":"2.1.10 Risicoanalyse (specifiek) Voor elke specifieke werksituatie (werf) wordt een rapport opgesteld volgens de in het document bedoeld in punt 1.4 omschreven methode. De analyse omvat alle fasen van de werf, inclusief de voorbereiding. C"},{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f20c749dfb267c5c3d5b552c","quote":"2.1.11 Werkplan (specifiek) Het telkens aan de specifieke omstandigheden van de werf in kwestie aangepaste werkplan omvat:"},{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"de vaststellingen gemaakt tijdens de rooktest;"},{"id":"e15","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"de verslagen van de metingen;"},{"id":"e16","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-60b78326c55fad5a9e8590ab","quote":"2.3.19 Werfregister Beschrijving van de inhoud van het register, de bewaarmodaliteiten, de opvolging en de controle. S"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"eventuele opmerkingen van de met het toezicht belaste ambtenaren. C"},{"id":"e18","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e19","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f75ff931aeaab6924f4fc05a","quote":"de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;"},{"id":"e20","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Company recognised for asbestos removal, or listed for simple handlings, that must hold a written technical referential (annex VI.4-2).","evidenceIds":["e1","e12"]},"action":{"text":"For each site, prepares a specific risk analysis covering all phases including preparation and a work plan adapted to the site; for the hermetically sealed zone technique keeps a site register with the site manager's identity, copies of the workers' health-assessment forms, the special measures imposed or allowed by the supervising official in view of the site's or work's technical features and the risk to workers, smoke-test findings, measurement reports, incident reports, exceedances and measures, a daily entry of the names of workers present with the start and end time of their day's work and the type of activity, visitors' names and functions, and inspectors' remarks.","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e11","e12","e13","e14","e15","e17","e19"]},"conditions":[{"text":"Items marked C (including the site register, risk analysis and specific work plan) must be available on the site and afterwards kept at the head office or with the representative in Belgium; items marked S are kept there; the referential also describes the register's content, retention and control.","evidenceIds":["e8","e9","e16"]}],"timing":[{"text":"Site documents marked C are kept for at least 3 years after the site. In force from 22 December 2025.","evidenceIds":["e8","e18"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","The 3-year period is read from note (2) of the annex; whether it runs from the end of the site was not stated explicitly. The register's daily list of workers (names, start and end times, activity) contains personal data; GDPR purpose limitation and retention after three years were not researched.","The register content is listed for the hermetic-zone technique (2.3.27); whether simple handlings or the glove-bag technique require an equivalent register was not found in the assigned passages. The duty to keep the site register at the workplace during the works, available to the Committee, is in art. VI.3-65 of the Codex, and annex VI.3-4, point 2, lists the same content for the hermetically sealed zone technique.","Relevance for Flie: Flie's attendance and time records per site could feed a printable daily list for the site register; Flie must keep official and internal time separate and would not replace the register itself.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","LR5 improvement 2026-12-11: the tenth heading of the site register in point 2.3.27, the special measures imposed or allowed by the supervising official (e19), added to the action and title, after both reviews and the trial review. The trial's optional ATOMICITY split was not made: the risk analysis, work plan and register are consecutive points of one referential for the same company.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e20"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 65, Art. 64."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-950fd0bb-72ee-468c-943c-3214c39600db

- inputSha256: `569752a05357f4a8f7f26cb78d1c6df9252a79ce380d7d6f6882871d3db9cf19`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-33102513e834497c5da853e2 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-683abd9cab03a0ea541a5a83 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-30a18bec58b47a40a890d495 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-89563d8f19be1d7b92ccd5b3 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-aff95c19ed09ad0594f69772 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-3b6100b89936ccebd8bdcdec (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-950fd0bb-72ee-468c-943c-3214c39600db","kind":"obligation","title":"A worker who passes the asbestos removal basic training receives a certificate stating name, training dates, duration, content, language, evaluation and the organiser's name, qualification and contact details; every refresher participant receives a proof of attendance; organisers meeting the conditions are listed on the FPS website and removed when they no longer comply (Codex arts. VI.3-69 to VI.3-71, in book VI, title 3, section 6 as replaced by royal decree of 19 December 2025 art. 32)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-683abd9cab03a0ea541a5a83","quote":"Iedere werknemer die geslaagd is voor de basisopleiding ontvangt een opleidingsgetuigschrift met de volgende vermeldingen:"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-683abd9cab03a0ea541a5a83","quote":"de naam en voornaam van de werknemer;"},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-683abd9cab03a0ea541a5a83","quote":"de datum/data van de opleiding;"},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-683abd9cab03a0ea541a5a83","quote":"de duur van de opleiding;"},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-683abd9cab03a0ea541a5a83","quote":"de inhoud van de opleiding;"},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-683abd9cab03a0ea541a5a83","quote":"de taal waarin de opleiding gegeven werd;"},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-683abd9cab03a0ea541a5a83","quote":"de evaluatie van de opleiding;"},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-683abd9cab03a0ea541a5a83","quote":"de naam, kwalificatie en contactgegevens van de organisator die de opleiding heeft verstrekt."},{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-683abd9cab03a0ea541a5a83","quote":"Na afloop van een jaarlijkse bijscholing ontvangen alle aanwezigen een bewijs van deelname."},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-89563d8f19be1d7b92ccd5b3","quote":"wordt opgenomen op de \"lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering\" op de website van de FOD Werkgelegenheid."},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-89563d8f19be1d7b92ccd5b3","quote":"wordt hij van de in artikel VI.3-71 bedoelde lijst geschrapt."},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-30a18bec58b47a40a890d495","quote":"de organisator verstrekt aan de werknemers een opleidingsgetuigschrift zoals bedoeld in art. VI.3-69"},{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-aff95c19ed09ad0594f69772","quote":"maakt dit over aan de algemene directie HUA ten laatste op 1 maart van het jaar dat volgt op dat waarop het betrekking heeft."},{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e15","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Organiser of the asbestos removal basic training and annual refresher, listed by the FPS Employment.","evidenceIds":["e10","e12"]},"action":{"text":"Gives each worker who passes the basic training a certificate with the worker's surname and first name, training date(s), duration, content, language, evaluation and the organiser's name, qualification and contact details, and gives every refresher participant a proof of attendance.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e12"]},"conditions":[{"text":"An organiser that meets the conditions of art. VI.3-70 notifies the FPS and is entered on the list of organisers on the FPS Employment website; it is struck off when, after control and a hearing, it no longer meets them.","evidenceIds":["e10","e11"]}],"timing":[{"text":"The organiser sends an annual activity report to the FPS directorate by 1 March of the following year. In force from 22 December 2025.","evidenceIds":["e13","e14"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","The decree does not say in these passages how long the employer must keep certificates or proofs; retention was not verified.","Relevance for Flie: the certificate fields map to a training record (worker, date, duration, organiser, kind: basic or refresher) with an uploaded proof; the list of organisers on the FPS website was not archived.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","LR5 improvement 2026-12-11: title corrected: art. 32 of the royal decree of 19 December 2025 replaces section 6 of book VI, title 3 ('wordt afdeling 6 vervangen'); it did not insert arts. VI.3-69 to VI.3-71 (trial follow-up from run-trial-opus-size-h2). The trial's optional ACTOR split (organiser's certificate duty and the FPS list) was not made; the actor field already names both.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.3-69, Art. VI.3-71, Art. VI.3-70, Art. VI.3-72, Art. 64."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98ad262f-656d-4eb8-ac3c-51ce98ae8c3e

- inputSha256: `dae3a49a46aea1f726060373837c1b56f4b9beb3ac37752b5fd6e947b24f88a9`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-0dbf22e2fd2d1ced64dc92fa (context), accidents-at-work-act-1971/p-c7dd50682a9d0171885dddd7 (cited), accidents-at-work-act-1971/p-33c13b7483580916f302630d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98ad262f-656d-4eb8-ac3c-51ce98ae8c3e","kind":"obligation","title":"The employer or its appointee declares every accident that may fall under the Accidents at Work Act to the competent accident insurer, directly or (per the statute) via the social security portal, in the manner and within the deadlines set by royal decree; the victim or the persons entitled may also declare, and the King may exempt light accidents (Accidents at Work Act art. 62)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"De werkgever of zijn aangestelde geeft ieder ongeval dat aanleiding kan geven tot de toepassing van deze wet aan bij de bevoegde verzekeringsonderneming, hetzij rechtstreeks, hetzij via het portaal van de sociale zekerheid."},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"De aangifte van het ongeval kan eveneens gedaan worden door de getroffene of de rechthebbenden."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"De aangifte gebeurt op de wijze en binnen de termijnen bepaald door de Koning."},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"De Koning kan bijzondere regels vaststellen voor de definitie en de aangifte van lichte ongevallen en de voorwaarden bepalen waaronder de werkgevers kunnen worden vrijgesteld van de verplichting om lichte ongevallen aan te geven."},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"aan de inspecteur bevoegd inzake de arbeidsveiligheid [en aan de externe dienst voor preventie en bescherming op het werk waarbij de werkgever is aangesloten]"},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"Inwerkingtreding : 01-05-2013 (zie KB 2015-08-30/05, art. 1,1"},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"stelt alle modellen van formulieren vast."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"(1)<W 2013-12-21/57, art. 10, 077; Inwerkingtreding : 06-02-2014>"},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"op de wijze en binnen de termijnen bepaald door de Koning de elementen die voorkomen in de aangifte, alsook die welke betrekking hebben op de regeling van het ongeval."},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-c7dd50682a9d0171885dddd7","quote":"<KB 2017-11-23/22, art. 104, 090; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"The employer or its appointee; the victim or the persons entitled may also declare.","evidenceIds":["e1","e2"]},"action":{"text":"Declares every accident that may give rise to the application of the Act to the competent accident-at-work insurer, either directly or via the social security portal, in the manner and within the deadlines set by the King, on the form models adopted by the management committee for accidents at work.","evidenceIds":["e1","e3","e7"]},"conditions":[{"text":"The insurer passes the declaration data to Fedris, which forwards them to the inspector competent for safety at work and to the external prevention and protection service the employer is affiliated with.","evidenceIds":["e9","e5"]}],"exceptions":[{"text":"The King may lay down special rules on the definition and declaration of light accidents and the conditions under which employers are exempted from declaring them.","evidenceIds":["e4"]}],"timing":[{"text":"The first sentence in its current wording applies from 1 May 2013; the light-accident empowerment from 6 February 2014. The deadline itself is in the royal decree of 12 March 2003.","evidenceIds":["e6","e8"]}],"limitations":["Source: Accidents at Work Act of 10 April 1971 (accidents-at-work-act-1971), Justel consolidated Dutch text as archived. The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","The eight-day deadline, the paper or electronic form, the medical certificate and the light-accident exemption of the royal decree of 12 March 2003 are covered by concurrent propositions lk-58583efa-c85d-4eba-8db6-6f0e89729f03 and lk-d3e8196d-2f40-428a-9197-6b9b682eced5 and are not repeated here.","Art. 62 still names the social security portal as a channel. Fedris announces that the ASR application leaves the portal on 1 January 2027 (separate proposition on fedris-asr-leaves-social-security-portal); whether the statute will be amended accordingly was not verified.","Serious accidents carry additional duties towards the labour inspectorate under art. I.6-3 of the Codex on well-being at work (archived as wellbeing-at-work-code-2017), which is not a claim of this proposition. Penalties for a missing or late declaration (Social Criminal Code) were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 62. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf

- inputSha256: `c60b80814ded4166728b30fb1e6d37f83d3bb48e4be24f17702b5d110f53a98a`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-c06938d32ff8b3cbfe6790e3 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-f16021452b9061c6423efdf5 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-8bd8a4a0eb6c2ae3d6b1a350 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), fps-asbestos-faq/p-b8eb4932f08e16edabcc571c (context), fps-asbestos-faq/p-ce2aa2877a995d2315826527 (cited), fps-asbestos-faq/p-b14af07954ba181225daf47c (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b12e968de7823b910b833661 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-e64752d0d4feb172021e1518 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-a43792f916423326cfcca3d4 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf","kind":"obligation","title":"Asbestos simple-handling art. VI.4-21: listed or recognised subcontractors in the permitted regime","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:"},{"id":"e22","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Neen, een werkgever-opdrachtgever moet voor de verwijdering van asbest in hermetische zone een beroep doen op een erkende onderneming (art. 6bis van de welzijnswet)."},{"id":"e23","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Kan een sloopbedrijf dat enkel geregistreerd is voor eenvoudige handeling, maar een contract heeft inclusief werken in hermetische zone, deze werken uitgeven in onderaanneming aan een erkende asbestverwijderaar?"},{"id":"e24","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;"},{"id":"e60","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;"},{"id":"e61","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Listed or recognised undertaking performing simple handling and using subcontractors.","evidenceIds":["e21","e10","e24"]},"action":{"text":"Subcontractors must be listed or recognised.","evidenceIds":["e10","e24"]},"conditions":[{"text":"The relationship between art. VI.4-4, 11° (recognition condition, inserted by art. 43 of the decree: if the recognised undertaking uses subcontracting, all subcontractors must also be recognised undertakings) and art. VI.4-21, 9° (simple handling: subcontractors of a listed or recognised undertaking must be listed or recognised) is unresolved for a recognised undertaking subcontracting simple handling to a listed-only undertaking; no blanket prohibition or permission is inferred.","evidenceIds":["e60","e24","e10"]}],"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Verify art. 6bis and contract structure before presenting guidance as binding law. Negative case: listed-only prime contractor plus recognised hermetic-zone subcontractor is not automatically permitted.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","Guidance, not legislation, and not a condition of art. VI.4-21, 9°: the FPS Employment asbestos FAQ (evidence e22, e23) says a listed-only undertaking cannot accept a contract including hermetically sealed zone work and subcontract that portion to a recognised undertaking; the employer-client must use a recognised undertaking under art. 6bis of the Well-being Act (not archived or read here).","LR5 improvement 2026-12-11: moved the FAQ answer out of conditions into a guidance limitation (it concerns hermetic-zone removal under art. 6bis, a different rule); quoted art. VI.4-4, 11° (decree art. 43) as evidence of the unresolved relationship. The open-question register entry suggested by review was not created in this record-scoped change."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e21","e10","e22","e23","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e61"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.4-21, Art. 64, Art. 43."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a7fba81f-8741-4c54-a1f7-d5ad0d52d921

- inputSha256: `304138dbb0071c1cf0d0c998e82cee361fc69282e61fcd8e911c5e567e6caded`
- dependencyDigests: `{}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-8980ce961edfe593de87ba3c (context), civil-code-book-6-extracontractual-liability-2024/p-e252f4dd4786221fdb675de9 (cited), civil-code-book-6-extracontractual-liability-2024/p-7142d40368205f7964594d2a (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7fba81f-8741-4c54-a1f7-d5ad0d52d921","kind":"obligation","title":"Strict liability of the custodian of a defective thing (Civil Code art. 6.16): the custodian, being the person with non-subordinate power of direction and control over the thing, is liable without fault for damage caused by a defect of the thing; the owner is presumed custodian unless it proves custody lies with another; a thing is defective when one of its characteristics does not offer the safety one is entitled to expect in the circumstances","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-e252f4dd4786221fdb675de9","quote":"De bewaarder van een zaak is foutloos aansprakelijk voor de schade veroorzaakt door een gebrek van die zaak."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-e252f4dd4786221fdb675de9","quote":"De bewaarder is de persoon die de niet-ondergeschikte macht van leiding en controle heeft over de zaak. De eigenaar wordt vermoed bewaarder van de zaak te zijn, tenzij hij bewijst dat de bewaring bij een ander berust."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-e252f4dd4786221fdb675de9","quote":"Een zaak is gebrekkig wanneer zij door een van haar kenmerken niet de veiligheid biedt die men gerechtigd is te verwachten in de gegeven omstandigheden."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"The custodian (bewaarder) of a thing, such as site equipment, scaffolding or a building under works.","evidenceIds":["e1","e2"]},"action":{"text":"Liable without fault for damage caused by a defect of the thing.","evidenceIds":["e1"]},"conditions":[{"text":"The custodian is the person with the non-subordinate power of direction and control over the thing; the owner is presumed custodian unless it proves custody lies with another.","evidenceIds":["e2"]},{"text":"A thing is defective when one of its characteristics does not offer the safety one is entitled to expect in the given circumstances.","evidenceIds":["e3"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passage p-e252f4dd4786221fdb675de9.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (Justel Dutch text; Gazette 1 July 2024, in force 1 January 2025 per the source register). Later amendments and force on 9 December 2026 were not verified.","The examples of site equipment, scaffolding or a building under works are illustrations, not the text; who is custodian of a site during works (client or contractor) depends on the facts. Insurance obligations were not read here.","For Flie: equipment and vehicle records (who holds which item, inspections, reported defects) may help the office show custody and condition; Flie does not determine custody or liability.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14

- inputSha256: `e2a575d8fbc5600190145d327f89501749e62651da9f9c03373f10ab2f998a1f`
- dependencyDigests: `{"lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28": "aabe1f4f8389fc47aed3506380988da2576d9d26cc853c811ad1573943172dc2"}`
- passages: accidents-at-work-act-1971/p-8130f520262c9c5c9d25bf14 (context), accidents-at-work-act-1971/p-a7b22da85c8c694a815bd608 (cited), accidents-at-work-act-1971/p-8963b9309a9d6d5923eed8f0 (context), accidents-at-work-act-1971/p-25cec757ed9375cc157ed7d7 (context), accidents-at-work-act-1971/p-c87e294c8664ceff8cd2f5ce (cited), accidents-at-work-act-1971/p-7e3a03a2cce2cae62d70cb4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14","kind":"obligation","title":"When an employer's insured risk is found to be an aggravated risk, its accident-at-work insurance contract is extended by law to three years from the 1 January after notification; from the notification to the end of that extension the contract may not be the object of an opposition to tacit renewal nor be terminated because a claim occurred (the text names no party; whether this also binds the employer is not settled here); the insurer it may terminate or propose a premium revision at least three months before the end of the third year, a new insurer on 1 January takes over the rights and duties, and the insurer informs the employer of the contractual consequences; not applicable where a prevention institute follows up the aggravated risk for the joint committee (Accidents at Work Act art. 49ter)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"de duur die de verzekeringsovereenkomst nog te lopen heeft op 1 januari die volgt op de kennisgeving aan de in artikel 49bis, tweede lid, bedoelde werkgever, van rechtswege gebracht op drie jaar."},{"id":"e11","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"deze overeenkomst niet het voorwerp zijn van een verzet tegen de stilzwijgende verlenging, noch opgezegd worden wegens het zich voordoen van een schadegeval."},{"id":"e12","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"De verzekeringsonderneming stelt de werkgever in kennis van alle gevolgen die de toepassing van het artikel heeft op zijn contractuele verplichtingen."},{"id":"e13","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"<Ingevoegd bij W 2006-07-13/68, art. 55; Inwerkingtreding : 01-01-2009>"},{"id":"e18","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"Dit artikel is niet van toepassing wanneer een preventie-instituut belast werd met de opvolging van een verzwaard risico voor de werkgevers behorend tot het ressort van een zelfde paritair comit"},{"id":"e19","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"wanneer het verzekerd risico als een verzwaard risico beschouwd wordt"},{"id":"e20","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"Indien op 1 januari de werkgever verzekerd is bij een andere verzekeringsonderneming dan die waaraan [1 Fedris]1 kennis gegeven heeft van het verzwaard risico, neemt deze onderneming volgens de door de Koning bepaalde nadere regels de rechten en plichten in verband met het verzwaard risico over."},{"id":"e21","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"Ten minste drie maanden voor het einde van het derde jaar van de verlenging van rechtswege kan de verzekeringsonderneming, overeenkomstig de bij de [3 de artikelen 84 en 85 van de wet van 4 april 2014 betreffende de verzekeringen]3 bepaalde nadere regels, de overeenkomst opzeggen of een herziening van de premievoet voorstellen, zelfs als er tijdens deze periode een nieuwe kennisgeving van een verzwaard risico is geweest."},{"id":"e22","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"(4)<W 2024-03-21/22, art. 10, 104; Inwerkingtreding : 12-04-2024>"},{"id":"e23","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"In afwijking van de [3 [4 artikelen 85,"},{"id":"e24","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"der partijen zich er tegen verzet door een aangetekende brief die tenminste drie maanden"},{"id":"e25","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"beschikt de verzekeringnemer over hetzelfde recht"},{"id":"e26","sourceId":"accidents-at-work-act-1971","passageId":"p-a7b22da85c8c694a815bd608","quote":"<W 2024-03-21/22, art. 10, 104; Inwerkingtreding : 12-04-2024>"},{"id":"e27","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"<W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>"}],"actor":{"text":"The parties to the accident-at-work insurance contract of an employer whose insured risk is considered an aggravated risk: the insurer (and, on 1 January, a different insurer with which the employer is then insured) and the employer as policyholder. The bar on opposing renewal and on termination after a claim is worded passively and names no party.","evidenceIds":["e19","e20","e11","e24","e25"]},"action":{"text":"The remaining term of the insurance contract on the 1 January after the notification to the employer is brought to three years by law; from Fedris' notification until the end of that extension the contract may not be the object of an opposition to tacit renewal nor be terminated because a claim occurred, in derogation from arts. 85, § 1 and 86, § 1 of the Insurance Act of 4 April 2014; the insurer informs the employer of all consequences of the article for its contractual obligations.","evidenceIds":["e10","e11","e23","e12"]},"conditions":[{"text":"Applies when the insured risk is considered an aggravated risk under art. 49bis and the employer has been notified.","evidenceIds":["e19","e10"]},{"text":"If on 1 January the employer is insured with another insurer than the one Fedris notified of the aggravated risk, that insurer takes over the rights and duties relating to the aggravated risk under rules set by the King (not read).","evidenceIds":["e20"]}],"exceptions":[{"text":"At least three months before the end of the third year of the extension, the insurer may terminate the contract or propose a premium revision under arts. 84 and 85 of the Insurance Act of 4 April 2014, even if a new aggravated risk was notified during that period.","evidenceIds":["e21"]},{"text":"The article does not apply where a prevention institute has been charged with following up the aggravated risk for the employers of the same joint committee.","evidenceIds":["e18"]}],"timing":[{"text":"Art. 49ter was inserted by the Act of 13 July 2006 with effect from 1 January 2009; its current wording reflects amendments in force on 1 January 2017, 27 January 2019 and 12 April 2024 according to the Justel footnotes.","evidenceIds":["e13","e22"]}],"quantities":[{"text":"Extension to three years; insurer's termination or premium-revision notice at least three months before the end of the third year.","evidenceIds":["e10","e21"]}],"limitations":["Source: Accidents at Work Act of 10 April 1971 (accidents-at-work-act-1971), Justel consolidated Dutch text as archived. The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Whether a prevention institute has been appointed for the construction joint committee (PC 124), which would make this article inapplicable, was not checked and stays unknown. The tacit renewal on the basis of the contract's initial term (a sentence not quoted because of an extraction character) and the King's rules on the takeover were not read in detail.","For Flie: an insurance-contract rule between insurer and employer; Flie has no insurance feature and must not present any record as establishing it.","LR5 improvement 2026-12-11: split from the compound record lk-5ed8cda8-5d99-47b7-b533-594df109662d, which two blind Opus initial reviews (run-lr5-opus-w1-ca34-a and -b) found bundled this insurer-facing art. 49ter rule with the art. 49bis contribution (lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28). Added the insurer's right to terminate or revise the premium three months before the end of the third year and the takeover by a new insurer, which the original omitted. The original keeps its text and history.","LR5 improvement 2026-12-11: a blind Opus final review (run-lr5-opus-w1-finC-a) found that the record limited the bar on opposing tacit renewal and on termination after a claim to the insurer. Art. 49ter states it passively ('kan ... deze overeenkomst niet het voorwerp zijn van een verzet tegen de stilzwijgende verlenging, noch opgezegd worden wegens het zich voordoen van een schadegeval') and derogates from Insurance Act arts. 85, § 1 and 86, § 1, which are not archived and were not read; art. 49 of the Act gives either party the right to oppose tacit renewal and gives the policyholder the same right to terminate after a claim as the insurer reserves (e24, e25). The record now states the rule without naming a party and the actor as both parties to the contract; whether the bar also binds the employer stays unknown until the Insurance Act provisions are read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5ed8cda8-5d99-47b7-b533-594df109662d","evidenceIds":["e10","e11","e12","e18"],"note":"Atomic successor: the art. 49ter extension of the insurance contract, which the original recorded as timing of the contribution."},{"type":"DEPENDS_ON","target":"lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28","evidenceIds":["e19","e10"],"note":"Triggered by the aggravated-risk finding and its notification under art. 49bis, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-12","evidenceIds":["e26","e27"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 49ter, Art. 49. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b813046a-33e1-4f82-b348-8761a5b84f8d

- inputSha256: `eee69cc6965414ce9c663cae02466fd441b61dccb294753924dfcc3d198cc8f9`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-c06938d32ff8b3cbfe6790e3 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-f16021452b9061c6423efdf5 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-8bd8a4a0eb6c2ae3d6b1a350 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-a86ffb3338bae3610192deaf (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-43d8a3673af76c0df7875102 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f20c749dfb267c5c3d5b552c (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b813046a-33e1-4f82-b348-8761a5b84f8d","kind":"obligation","title":"Asbestos simple-handling art. VI.4-21: fixed equipment storage and listed-company method validation","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding"},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e18","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-43d8a3673af76c0df7875102","quote":"Deze validaties moeten uiterlijk 2 jaar na de melding gebeuren."},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:"},{"id":"e22","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Undertaking authorised for simple handling under art. VI.4-21.","evidenceIds":["e21"]},"action":{"text":"Keeps a fixed place for installations, equipment and PPE; for listed companies only, validates notified work methods with exposure measurements within two years of notification.","evidenceIds":["e11","e12","e18"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","The consolidated Codex art. VI.4-4, 6° also sets a fixed-place condition for recognition; this record does not claim that duty is exclusive to listed companies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e21","e11","e12","e18","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e22"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.4-21, Art. 64, Art. 65."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bdaa703c-0bf9-485f-b36e-9eb1cfa0ac65

- inputSha256: `2680a009142ec7bddbd37ae17394909083fd6740ea8b4647ec84a8305c04b71d`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (context), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (cited), civil-code-1804-contracts-part/p-b8d00bb785363e3cfaffbe1c (cited), civil-code-1804-contracts-part/p-1eba7a8f4c67539d13ecf396 (cited), civil-code-1804-contracts-part/p-1855ebf89754737472468b26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bdaa703c-0bf9-485f-b36e-9eb1cfa0ac65","kind":"obligation","title":"Consumer remedies for non-conforming goods (old Civil Code art. 1649quinquies §§ 5 to 7): the consumer may require a proportionate price reduction or terminate the sale where the seller did not complete or refused repair or replacement, a lack of conformity appears despite the seller's attempt, the defect is so serious that immediate reduction or termination is justified, or the seller declared or it is clear that it will not cure within a reasonable time or without serious inconvenience; no termination for a minor defect, which the seller must prove","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-1d6972401d357a000004fc3f","quote":"Naast desgevallend schadevergoeding, heeft de consument het recht van de verkoper die met toepassing van artikel 1649quater aansprakelijk is voor een [1 conformiteitsgebrek]1 te eisen, hetzij de herstelling of de vervanging van het goed onder de voorwaarden bedoeld in [2 paragrafen 2, 3 en 3/1]2, hetzij een [1 evenredige]1 vermindering van de prijs of de ontbinding van de overeenkomst, overeenkomstig de voorwaarden bepaald in [1 paragrafen 5 tot 7]1."},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-b8d00bb785363e3cfaffbe1c","quote":"De consument heeft het recht van de verkoper een evenredige prijsvermindering te eisen overeenkomstig paragraaf 6 dan wel de ontbinding van de koopovereenkomst overeenkomstig paragraaf 7 in elk van de volgende gevallen:"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-b8d00bb785363e3cfaffbe1c","quote":"de verkoper heeft de herstelling of vervanging niet voltooid of, indien van toepassing, niet voltooid overeenkomstig paragraaf 3, tweede en derde lid"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-b8d00bb785363e3cfaffbe1c","quote":"of de verkoper heeft geweigerd de goederen conform te maken overeenkomstig paragraaf 4;"},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-b8d00bb785363e3cfaffbe1c","quote":"er blijkt een conformiteitsgebrek te zijn ondanks de poging van de verkoper om de goederen conform te maken;"},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-b8d00bb785363e3cfaffbe1c","quote":"het conformiteitsgebrek is zo ernstig dat een onmiddellijke prijsvermindering of ontbinding van de koopovereenkomst gerechtvaardigd is;"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-b8d00bb785363e3cfaffbe1c","quote":"de verkoper heeft verklaard of uit de omstandigheden blijkt duidelijk dat de verkoper de goederen door middel van herstelling of vervanging niet binnen een redelijke termijn of zonder ernstige overlast voor de consument"},{"id":"e8","sourceId":"civil-code-1804-contracts-part","passageId":"p-1eba7a8f4c67539d13ecf396","quote":"De prijsvermindering moet evenredig zijn aan het verschil tussen de waarde van het door de consument ontvangen consumptiegoed en de waarde die het consumptiegoed zou hebben gehad indien dit conform de koopovereenkomst was geweest."},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-1eba7a8f4c67539d13ecf396","quote":"Het recht om de koopovereenkomst te ontbinden wordt uitgeoefend door middel van een eenzijdige wilsverklaring aan de verkoper."},{"id":"e10","sourceId":"civil-code-1804-contracts-part","passageId":"p-1eba7a8f4c67539d13ecf396","quote":"zendt de consument de goederen terug naar de verkoper op kosten van de verkoper, en"},{"id":"e11","sourceId":"civil-code-1804-contracts-part","passageId":"p-1eba7a8f4c67539d13ecf396","quote":"betaalt de verkoper de consument de voor de goederen betaalde prijs terug bij ontvangst van de goederen of bij ontvangst van het door de consument verstrekte bewijs dat hij de goederen heeft teruggezonden."},{"id":"e12","sourceId":"civil-code-1804-contracts-part","passageId":"p-1eba7a8f4c67539d13ecf396","quote":"Voor de toepassing van paragraaf 6 en de huidige paragraaf kan elke terugbetaling aan de consument worden verminderd teneinde rekening te houden met het conforme gebruik dat deze van het goed heeft gehad sinds de levering ervan."},{"id":"e13","sourceId":"civil-code-1804-contracts-part","passageId":"p-1eba7a8f4c67539d13ecf396","quote":"In afwijking van het eerste lid heeft de consument niet het recht de koopovereenkomst te ontbinden indien het conformiteitsgebrek gering is. Het is aan de verkoper om te bewijzen dat het conformiteitsgebrek gering is."},{"id":"e14","sourceId":"civil-code-1804-contracts-part","passageId":"p-1eba7a8f4c67539d13ecf396","quote":"<W 2024-02-21/15, art. 5, 032; Inwerkingtreding : 01-05-2024>"}],"actor":{"text":"A consumer whose seller is liable under art. 1649quater for a lack of conformity, and that seller.","evidenceIds":["e1"]},"action":{"text":"The consumer may require a proportionate price reduction or terminate the sales contract; the seller must grant the reduction or accept the termination.","evidenceIds":["e1","e2"]},"conditions":[{"text":"In any of these cases: the seller did not complete the repair or replacement, or not in line with § 3, second and third paragraphs, or refused to bring the goods into conformity under § 4; a lack of conformity appears despite the seller's attempt; the lack of conformity is so serious that immediate reduction or termination is justified; or the seller declared, or it is clear from the circumstances, that it will not bring the goods into conformity by repair or replacement within a reasonable time or without serious inconvenience to the consumer.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Termination is made by a unilateral declaration to the seller; the consumer returns the goods at the seller's cost and the seller repays the price on receipt of the goods or of the consumer's proof that it sent them back.","evidenceIds":["e9","e10","e11"]},{"text":"Any refund under §§ 6 and 7 may be reduced to take account of the conforming use the consumer had of the goods since delivery.","evidenceIds":["e12"]}],"exceptions":[{"text":"No termination for a minor lack of conformity; the seller bears the burden of proving the defect is minor.","evidenceIds":["e13"]}],"quantities":[{"text":"The price reduction is proportionate to the difference between the value of the goods received and the value they would have had if they had conformed to the contract.","evidenceIds":["e8"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Assigned passages p-1d6972401d357a000004fc3f, p-b8d00bb785363e3cfaffbe1c, p-1eba7a8f4c67539d13ecf396.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; the change list on the archived page names no later act for art. 1649quinquies than the Acts of 20 March 2022 and 21 February 2024; the Act of 22 July 2026 does not amend §§ 5 to 7; other amendments were not searched.","Book 7 of the Civil Code (Act of 22 July 2026, art. 45, passage p-231f8eb57d4d9d76bf27b425 of civil-code-book-7-act-2026) repeals, among others, arts. 1605 to 1649 and 1649bis to 1649octies of the old Civil Code, with general commencement on 1 September 2027 and transitional rules in its arts. 49 and 50 (see lk-3ef73eaf-5cc4-45f1-b5ec-2e5e8e41d568). Under art. 49 of that Act (p-9b050d20d4c883a5b70e6267), unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before its entry into force and to later acts and facts concerning an obligation that arose from them; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2).","The cases for animals (§ 5, 5° and 6°) and the partial termination when several goods were sold (§ 7, second paragraph) are omitted. The seller's duty of free repair or replacement is lk-8be934ec-c61b-4500-b155-87346c701919.","Art. 1649octies makes void clauses agreed before the consumer notified the lack of conformity that exclude, derogate from or change the consumer's rights under this section to the consumer's detriment; more favourable clauses are allowed (stated with evidence in lk-50a8bda0-117e-4e44-b703-1c628db46659).","The section does not apply to goods sold by execution or otherwise by judicial authority, to contracts for digital content or digital services (subject to art. 1649bis § 2, second paragraph) or to tangible media used only as carriers of digital content (art. 1649bis § 3; stated with evidence in lk-50a8bda0-117e-4e44-b703-1c628db46659).","For Flie: a warranty dispute on goods sold to a consumer can be noted on the customer's file with dates; Flie must not decide whether a reduction or termination is owed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-8dfdc77c-ba6c-492f-9aac-196c675cff8c, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps price reduction and termination (§§ 5 to 7) and adds the fourth case of § 5, the measure of § 6 and the refund rules of § 7 (all read in the archived text)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8dfdc77c-ba6c-492f-9aac-196c675cff8c","evidenceIds":["e2","e13","e9"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1649quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bfde2f09-b798-408c-8e1f-4b4e77138f17

- inputSha256: `6f1fab76e2cd96fa7475ba311a7173d3c6141de5062b5254ff9db1f6046704c9`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (context), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (cited), civil-code-1804-contracts-part/p-9e3c6add11779a780a5daded (cited), civil-code-1804-contracts-part/p-19f3f6fe0c2ccca62234416a (context), civil-code-1804-contracts-part/p-21fd11cd0aef059717939bdf (context), civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (cited), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bfde2f09-b798-408c-8e1f-4b4e77138f17","kind":"deadline","title":"Consumer sales of goods (old Civil Code art. 1649quater § 2): a consumer must inform the seller of a lack of conformity within two months of the day the consumer discovered it; seller and consumer may agree a longer period","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"a) elke roerende lichamelijke zaak;"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"De consument moet de verkoper op de hoogte brengen van het conformiteitsgebrek binnen de twee maanden vanaf de dag waarop de consument het gebrek heeft vastgesteld. De verkoper en de consument kunnen een langere termijn overeenkomen."},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"<W 2024-02-21/15, art. 1, 032; Inwerkingtreding : 01-05-2024>"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"<W 2022-03-20/05, art. 5, 028; Inwerkingtreding : 01-06-2022>"}],"actor":{"text":"A consumer (a natural person acting outside its trade, business, craft or professional purposes) who bought consumer goods (movable tangible things) from a seller acting for such purposes.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Informs the seller of the lack of conformity.","evidenceIds":["e5"]},"timing":[{"text":"Within two months from the day the consumer discovered the lack of conformity; seller and consumer may agree a longer period.","evidenceIds":["e5"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Assigned passages p-408a2115709d8832aecb3210, p-9e3c6add11779a780a5daded, p-4a107b53078fd8ccf80a411e.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; the Justel markers of arts. 1649bis, 1649quater and 1649octies name only the Acts of 20 March 2022 and 21 February 2024 as later amendments; other amendments, apart from the Act of 22 July 2026, were not searched.","Book 7 of the Civil Code (Act of 22 July 2026, art. 45, passage p-231f8eb57d4d9d76bf27b425 of civil-code-book-7-act-2026) repeals, among others, arts. 1605 to 1649 and 1649bis to 1649octies of the old Civil Code, with general commencement on 1 September 2027 and transitional rules in its arts. 49 and 50 (see lk-3ef73eaf-5cc4-45f1-b5ec-2e5e8e41d568). Under art. 49 of that Act (p-9b050d20d4c883a5b70e6267), unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before its entry into force and to later acts and facts concerning an obligation that arose from them; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2).","The text read does not state the consequence of a late notification; it was not researched. For animals § 2, second paragraph, requires notice without delay; that rule is omitted.","Art. 1649octies makes void clauses agreed before the consumer notified the lack of conformity that exclude, derogate from or change the consumer's rights under this section to the consumer's detriment; more favourable clauses are allowed (stated with evidence in lk-50a8bda0-117e-4e44-b703-1c628db46659).","The section does not apply to goods sold by execution or otherwise by judicial authority, to contracts for digital content or digital services (subject to art. 1649bis § 2, second paragraph) or to tangible media used only as carriers of digital content (art. 1649bis § 3; stated with evidence in lk-50a8bda0-117e-4e44-b703-1c628db46659).","For Flie: the date a customer reported a defect could be recorded; Flie must not decide whether notice was in time.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-5185076a-058d-4816-91ce-ef9da00ce6ad, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the consumer's notification duty of § 2."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5185076a-058d-4816-91ce-ef9da00ce6ad","evidenceIds":["e5"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1649bis, Art. 1649quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a

- inputSha256: `de6213b921c5f2ebd67975d6c00cc47a6d55d84b55631c6c27dc6f87d88baeec`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-c06938d32ff8b3cbfe6790e3 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f16021452b9061c6423efdf5 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-8bd8a4a0eb6c2ae3d6b1a350 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b87e002cae1eb9a70fd6deaf (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a","kind":"obligation","title":"Asbestos simple-handling art. VI.4-21: durable relationships and trained removal personnel","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen personen bedoeld in 3"},{"id":"e16","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"met deze onderneming verbonden zijn door een arbeidsovereenkomst van onbepaalde duur"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e19","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-c06938d32ff8b3cbfe6790e3","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:"},{"id":"e22","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Undertaking authorised for simple handling, including own-company employer under art. VI.4-20.","evidenceIds":["e19","e21"]},"action":{"text":"Ensures removal personnel meet durable-relationship and training conditions of art. VI.4-21.","evidenceIds":["e13","e16","e21"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e19","e21","e13","e16","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e22"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.4-21, Art. 64, Art. VI.4-20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cc437424-1686-4550-a92c-70dab1f9bca0

- inputSha256: `bee9527650a872f272a48991c58f0e891578cdba84e5321557ede28a656c69eb`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-bff5897e507dfd6fa1418f99 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-4add2a5c85062e2ecb789bd9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-33102513e834497c5da853e2 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-683abd9cab03a0ea541a5a83 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-3eb57eb022d1dd81993d1579 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc437424-1686-4550-a92c-70dab1f9bca0","kind":"obligation","title":"Workers who demolish or remove asbestos, including site managers, must complete basic training before starting (at least 32 hours; 8 hours for workers doing only simple handlings) and an annual refresher of at least 8 hours; a worker who misses the refresher may not do the work until the basic training is repeated; the employer must use an organiser on the FPS list (Codex arts. VI.3-67 and VI.3-68, replaced by royal decree of 19 December 2025 art. 32)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-4add2a5c85062e2ecb789bd9","quote":"Alle werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, met inbegrip van werfleiders, volgen de basisopleiding bedoeld in deze afdeling vooraleer deze werkzaamheden aan te vatten."},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-4add2a5c85062e2ecb789bd9","quote":"Zij volgen eveneens een jaarlijkse bijscholing. Werknemers die de jaarlijkse bijscholing niet hebben gevolgd, mogen deze werkzaamheden niet langer uitvoeren tot zij opnieuw de basisopleiding gevolgd hebben."},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-4add2a5c85062e2ecb789bd9","quote":"doet de werkgever een beroep op een externe organisator die vermeld is op de \"lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering\""},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-33102513e834497c5da853e2","quote":"32 uur voor werknemers belast met het slopen of verwijderen van asbest of asbesthoudende materialen en voor werfleiders;"},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-33102513e834497c5da853e2","quote":"8 uur voor werknemers die uitsluitend eenvoudige handelingen verrichten zoals bedoeld in artikel VI.3-54."},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-33102513e834497c5da853e2","quote":"De duur van de jaarlijkse bijscholing bedraagt ten minste 8 uur"},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-33102513e834497c5da853e2","quote":"maar bevat in elk geval een module over het juiste gebruik van ademhalingsbescherming."},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-33102513e834497c5da853e2","quote":"De opleiding wordt afgesloten met een evaluatie van de deelnemers"},{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-33102513e834497c5da853e2","quote":"De basisopleiding en de jaarlijkse bijscholing zijn voor de helft gewijd aan praktijkoefeningen"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-bff5897e507dfd6fa1418f99","quote":"Specifieke opleiding voor werknemers belast met het slopen en verwijderen van asbest of asbesthoudende materialen"},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-33102513e834497c5da853e2","quote":"De opleiding wordt zo goed mogelijk afgestemd op de kenmerken van het beroep van de werknemers en de daaraan verbonden specifieke taken en werkmethoden."},{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Employer of workers, including site managers, who carry out demolition or removal of asbestos or asbestos-containing materials.","evidenceIds":["e1","e11"]},"action":{"text":"Ensures each such worker completes the basic training, ended by an evaluation, before starting the work and an annual refresher afterwards, both given by an external organiser on the FPS list.","evidenceIds":["e1","e2","e3","e8"]},"conditions":[{"text":"Half of the basic training and of the refresher is practical exercise in simulated removal-site conditions without real asbestos; training is adapted to the workers' trade, and every refresher includes a module on correct use of respiratory protection.","evidenceIds":["e7","e9","e12"]}],"exceptions":[{"text":"Workers who only perform simple handlings (art. VI.3-54) need 8 hours of basic training instead of 32.","evidenceIds":["e5"]}],"timing":[{"text":"Basic training before starting removal work; refresher yearly. A worker who has not followed the annual refresher may not continue the work until the basic training has been followed again. In force from 22 December 2025.","evidenceIds":["e1","e2","e10"]}],"quantities":[{"text":"Basic training at least 32 hours for removal workers and site managers, at least 8 hours for simple-handling-only workers; annual refresher at least 8 hours.","evidenceIds":["e4","e5","e6"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","No transitional provision for workers trained under the previous rules was found in the archived decree; whether earlier certificates remain valid was not verified.","Relevance for Flie: a training record with dates (basic training, last refresher) could warn the office before assigning a worker to asbestos removal; such a warning would be the company's own check, not a legal clearance.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.3-67, Art. VI.3-68, Art. 64, Art. 32."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f

- inputSha256: `56a790daf85994c930e724523100e9b35905f0946117b2805c446f6fbacc768f`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-e0bf6f260a7f18ad7fa226e8 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-2a4aa099f1421c59fd6fd07b (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-2f41f5821c2721574073d81c (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-f7374c7f111037c04ec86788 (context), wellbeing-at-work-code-2017/p-a951546ba7c47a5e220f9a98 (cited), wellbeing-at-work-code-2017/p-0a5742afa6b430aa41ef3eab (context), wellbeing-at-work-code-2017/p-35d2f33ec5602d6707e47a30 (context), wellbeing-at-work-code-2017/p-296fdba47166381747822a1e (cited), wellbeing-at-work-code-2017/p-59ab263d900a790e2990faf5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f","kind":"exception","title":"Tools that produce fine particles may be used for removing asbestos only in the hermetically sealed zone technique (chapter X, section 5) and only with manufacturer-fitted integrated extraction with an absolute filter, following the manufacturer's instructions, when the risk analysis shows they protect workers better than any other tool, and with the deviation and its reasons in the prior notification (Codex art. VI.3-14, third paragraph, replaced by royal decree of 19 December 2025 art. 11)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-2a4aa099f1421c59fd6fd07b","quote":"mogen werktuigen die bij gebruik fijne deeltjes vormen uitsluitend gebruikt worden voor de verwijdering van asbesthoudende toepassingen zoals bedoeld in hoofdstuk X, afdeling 5 van deze titel indien de volgende voorwaarden vervuld zijn:"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-2a4aa099f1421c59fd6fd07b","quote":"met absoluutfilter, aangebracht door de fabrikant, die de verspreiding van vezels maximaal beperkt;"},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-2a4aa099f1421c59fd6fd07b","quote":"de gebruiksaanwijzing van de fabrikant wordt gevolgd;"},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-2a4aa099f1421c59fd6fd07b","quote":"uit de risicoanalyse blijkt dat het gebruik van dit gereedschap een betere bescherming van de werknemers garandeert dan elk ander werktuig;"},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-2a4aa099f1421c59fd6fd07b","quote":"de afwijking en de omstandige motivering ervan zijn opgenomen in de melding bedoeld in art. VI.3-27."},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-2a4aa099f1421c59fd6fd07b","quote":"In afwijking van het eerste en tweede lid"},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a951546ba7c47a5e220f9a98","quote":"Het gebruik van mechanische werktuigen met grote snelheid, hogewaterdrukreinigers, luchtcompressoren, schuurschijven, en slijpmachines voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal of bekleed met asbesthoudend materiaal, of voor het verwijderen van asbest, is verboden."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a951546ba7c47a5e220f9a98","quote":"Het gebruik van droge straalmiddelen voor dezelfde werkzaamheden is eveneens verboden."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-296fdba47166381747822a1e","quote":"Afdeling 5. - De hermetisch afgesloten zone"},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer removing asbestos-containing applications.","evidenceIds":["e1"]},"action":{"text":"Uses tools that produce fine particles only for removal under chapter X, section 5 (the hermetically sealed zone technique), and only when all listed conditions are met.","evidenceIds":["e1","e6","e10"]},"conditions":[{"text":"General rule from which this derogates (art. VI.3-14, first and second paragraphs): high-speed mechanical tools, high-pressure water cleaners, air compressors, abrasive discs and grinders are prohibited for working, cutting or cleaning asbestos-containing objects or surfaces or for removing asbestos, and so are dry blasting agents.","evidenceIds":["e8","e9"]},{"text":"The tool has integrated extraction with an absolute filter fitted by the manufacturer that limits fibre spread as far as possible; the manufacturer's instructions are followed; the risk analysis shows the tool protects workers better than any other; and the deviation with detailed reasons is included in the notification of art. VI.3-27.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"In force from 22 December 2025.","evidenceIds":["e7"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","The first and second paragraphs of art. VI.3-14 are not in the amending decree; they are quoted from the archived consolidated Codex (wellbeing-at-work-code-2017), where chapter X, section 5 of title 3 is headed \"De hermetisch afgesloten zone\".","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e11","e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 11, Art. 64, Art. VI.3-14, Art. VI.3-60."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f

- inputSha256: `582882e192feb952899648d3019a330aa10b685943509cfc05afa4dbfbd7b8cf`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b87e002cae1eb9a70fd6deaf (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-c06938d32ff8b3cbfe6790e3 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f16021452b9061c6423efdf5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f","kind":"exception","title":"Asbestos art. VI.4-20: employer performing simple handling exclusively in its own company","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e19","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-c06938d32ff8b3cbfe6790e3","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e20","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Employer performing simple-handling demolition or removal exclusively within its own undertaking.","evidenceIds":["e19"]},"action":{"text":"May perform the work without listing only if it meets section 2 conditions and notifies the HUA directorate; this exception does not authorise work for third parties.","evidenceIds":["e19"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e19","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e20"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 64, Art. VI.4-20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f20d15c1-325d-4ce2-960e-08ce52ca636f

- inputSha256: `fcf8c6a2eee9172d7b3acd4af79210eb555e80414e1668b58d608d17c0692913`
- dependencyDigests: `{}`
- passages: breyne-act-1971/p-1cc5e41917dfb4da8ba2740f (context), breyne-act-1971/p-f94fe6b290f994a59390da77 (cited), breyne-act-1971/p-6ac752381d367e4d1758e586 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f20d15c1-325d-4ce2-960e-08ce52ca636f","kind":"obligation","title":"Breyne Act of 9 July 1971, art. 7: Breyne contracts and promises must state the landowner's identity, the building permit date and conditions (or a suspensive condition of obtaining it), whether the contract depends on obtaining financing (a suspensive condition of at most three months), a precise description of private and common parts, plans and detailed specifications signed by an architect as annexes (with the base deed and co-ownership regulations for an apartment), the total price, payment terms and that the price can be revised, regional housing aid, the start date, execution period and delay compensation at least equal to a normal rent, the acceptance procedure and the parties' acknowledgement that they had the information for fifteen days, and a bold separate paragraph on the right to invoke nullity with the full text of arts. 7 and 12","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"Art. 7. De overeenkomsten bedoeld in artikel 1 alsmede de beloften voor zodanige overeenkomsten moeten :"},{"id":"e2","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"a) de identiteit van de eigenaar van de grond en van de bestaande opstallen vermelden;"},{"id":"e3","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"b) de datum van uitgifte van de bouwvergunning en de voorwaarden van die vergunning vermelden"},{"id":"e4","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"(bbis) (vermelden of de koper of opdrachtgever de overeenkomst al dan niet afhankelijk maakt van de opschortende voorwaarde van het bekomen van een financiering voor een minimaal vastgesteld bedrag aan te bepalen voorwaarden; deze opschortende voorwaarde kan nooit langer gelden dan drie maanden, te rekenen vanaf de datum van afsluiting van de overeenkomst;)"},{"id":"e5","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"c) de nauwkeurige beschrijving inhouden van de privatieve en van de gemeenschappelijke gedeelten die het voorwerp uitmaken van de overeenkomst;"},{"id":"e6","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"d) (als bijlage, de nauwkeurige plannen en gedetailleerde bestekken omvatten van de werken waarop de overeenkomst betrekking heeft. De wijze waarop en de materialen waarmee deze werken zullen worden uitgevoerd moeten uitdrukkelijk vermeld worden en eventueel of en onder welke voorwaarden hiervan kan worden afgeweken. Deze plannen en bestekken dienen ondertekend te zijn door een tot de uitoefening van dat beroep in Belgi"},{"id":"e7","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"alsmede de wijze van betaling opgeven; vermelden dat de prijs kan worden herzien; (Deze prijs omvat alle werken die nodig zijn voor de normale bewoonbaarheid;)"},{"id":"e8","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"het bestaan vermelden van de gewestelijke overheidstegemoetkomingen inzake huisvesting en als bijlage van de overeenkomst de desbetreffende basisvoorwaarden meedelen;"},{"id":"e9","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"f) de aanvangsdatum van de werken, de uitvoerings- of leveringstermijn en de schadevergoedingen wegens vertraging in de uitvoering of levering vermelden; deze vergoedingen moeten minstens met een normale huurprijs (van het afgewerkte goed waarop de overeenkomst betrekking heeft) overeenstemmen;"},{"id":"e10","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"g) de wijze bepalen waarop de oplevering geschiedt;"},{"id":"e11","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"h) de erkenning van partijen bevatten dat zij sedert vijftien dagen kennis hebben van de in dit artikel vermelde gegevens en stukken."},{"id":"e12","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"(De overeenkomst vermeldt in ieder geval in een afzonderlijk lid, in andere en vette lettertekens, dat de koper of opdrachtgever het recht heeft de nietigheid van de overeenkomst of de nietigheid van een met de wet strijdig beding in te roepen bij niet-nakoming van de bepalingen van of krachtens de artikelen 7 en 12, waarvan de tekst integraal in de overeenkomst moet worden opgenomen.)"},{"id":"e13","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"of de overeenkomst omtrent de opschortende voorwaarde van het bekomen van een bouwvergunning; in dit laatste geval dient de aanvrager van de bouwvergunning zich ertoe te verbinden zijn medecontractant in het bezit te stellen van een voor eensluidend verklaard afschrift van deze vergunning en van de voorwaarden ervan, binnen de maand na de ontvangst van kennisgeving van de beslissing nopens de bouwaanvraag;"},{"id":"e14","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"indien het een appartement betreft, dient een afschrift van de in authentieke vorm opgemaakte basisakte en van het reglement van mede"},{"id":"e15","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"De afwezigheid van deze bijlagen in de authentieke akte kan gedekt worden door de verklaring van de notaris, in deze akte, dat deze documenten in het bezit van de partijen zijn;"},{"id":"e16","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"(de totale prijs van het huis of van het appartement of, in het desbetreffende geval, de totale prijs van de verbouwing of de uitbreiding)"},{"id":"e17","sourceId":"breyne-act-1971","passageId":"p-f94fe6b290f994a59390da77","quote":"<W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>"}],"actor":{"text":"Parties to a contract or promise of contract covered by art. 1 of the Breyne Act (seller, promoter or contractor and buyer or principal).","evidenceIds":["e1"]},"action":{"text":"Include the listed particulars and annexes in the contract or promise.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e10","e16"]},"conditions":[{"text":"Where the contract is made under the suspensive condition of obtaining a building permit, the permit applicant undertakes to give the other party a certified copy of the permit and its conditions within one month after receiving notification of the decision on the application.","evidenceIds":["e13"]},{"text":"For an apartment, a copy of the authentic base deed and of the co-ownership regulations is added to the annexes; the absence of the annexes from the authentic deed can be covered by the notary's statement in the deed that the parties hold these documents.","evidenceIds":["e14","e15"]},{"text":"If the buyer or principal makes the contract subject to obtaining financing, the suspensive condition lasts at most three months from conclusion.","evidenceIds":["e4"]},{"text":"The price covers all works necessary for normal habitability and the contract states that it can be revised.","evidenceIds":["e7"]},{"text":"A separate paragraph in different bold characters states the right to invoke nullity for breach of arts. 7 and 12, whose full text is reproduced in the contract.","evidenceIds":["e12"]}],"timing":[{"text":"The contract states the start date of the works, the execution or delivery period and compensation for delay, at least equal to a normal rent of the finished property.","evidenceIds":["e9"]},{"text":"The parties acknowledge that they have known the particulars and documents for fifteen days.","evidenceIds":["e11"]}],"limitations":["Research package rq-b6e5aed119870d6af30c1da3654c8652 (breyne-act-1971). Assigned passage p-f94fe6b290f994a59390da77.","Source: Justel consolidated Dutch text of the Act of 9 July 1971 regulating house building and the sale of dwellings to be built or under construction (Breyne Act; text updated to 21 March 2024). The change list of the archived page names an Act of 22 July 2026 (published 23 September 2026) amending arts. 5 and 6 (passage p-2c36030e800c1ad7aee2f278); that amendment is archived as the Act of 22 July 2026 (civil-code-book-7-act-2026, arts. 41-42, p-51027582bc5fd5cd18d441bc and p-fd94fc2e8c3b7464c42aacc3; in force 1 September 2027 per its Justel header): art. 41 replaces the reference to old Civil Code arts. 1788 and 1789 in art. 5 by arts. 7.4.24 and 7.4.25, and art. 42 repeals the first paragraph of art. 6 and replaces its second paragraph so that the seller's liability for stability-threatening conformity defects under art. 7.4.57 also benefits successive owners of the house or apartment, the action lying only against the original seller. Arts. 5 and 6 are not part of this proposition's claims, so the amendment does not change them. The extractor renders some accented characters as U+FFFD.","The King may set minimum conditions for art. 7 (last paragraph); the royal decree of 21 October 1971 is covered in separate propositions of this batch. The sanctions are in art. 13 (nullity) and art. 14/6 (fines), see the separate propositions.","10 December 2026 review: the clause of point b) on the certified copy of the permit, the total price of point e) and the apartment annexes of point d) are now quoted; an earlier note that point b) could not be quoted was wrong. The word for co-ownership in point d) is cut short in the quote because of an extraction artefact (U+FFFD).","For Flie: Flie does not draft Breyne contracts. A project can store the contractual start date, execution period and delay compensation entered by the office, so that planning and handover screens can show them; Flie must not claim the contract is compliant.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-10-01","evidenceIds":["e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### civil-code-1804-contracts-part p-4a107b53078fd8ccf80a411e (cited by lk-8be934ec-c61b-4500-b155-87346c701919, lk-bdaa703c-0bf9-485f-b36e-9eb1cfa0ac65, lk-bfde2f09-b798-408c-8e1f-4b4e77138f17)

```text
Art. 1649quater.<Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005> � 1. [1 De verkoper is jegens de consument aansprakelijk voor elk conformiteitsgebrek dat bestaat bij de levering van de consumptiegoederen en dat zich manifesteert binnen een termijn van twee jaar te rekenen vanaf voornoemde levering.]1 [2 Deze termijn bedraagt evenwel ��n jaar indien het consumptiegoed een dier is, tenzij de verkoper in voorkomend geval de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine-, of kwekerijvoorwaarden niet heeft gerespecteerd.]2
[1 In het geval van een goed met digitale elementen, wanneer de koopovereenkomst voorziet in continue levering van de digitale inhoud of de digitale dienst gedurende een periode, is de verkoper ook aansprakelijk voor elk conformiteitsgebrek van de digitale inhoud of de digitale dienst dat zich voordoet of aan het licht komt binnen twee jaar na het tijdstip waarop het goed met digitale elementen werd geleverd. Indien de overeenkomst voorziet in continue levering gedurende meer dan twee jaar, is de verkoper aansprakelijk voor elk conformiteitsgebrek van de digitale inhoud of digitale dienst dat zich voordoet of kenbaar wordt in de periode gedurende welke de digitale inhoud of digitale dienst volgens de koopovereenkomst moet worden geleverd.]1
[1 De termijnen bedoeld in het eerste en tweede lid worden opgeschort]1 tijdens de periode vereist voor de herstelling of de vervanging van het goed of in geval van onderhandelingen tussen de verkoper en de consument met het oog op een minnelijke schikking.
[1 In afwijking van het eerste en tweede lid kunnen de verkoper en de consument voor de tweedehandsgoederen een kortere termijn overeenkomen zonder dat die termijn korter dan ��n jaar mag zijn.
De verkoper informeert de consument op duidelijke en ondubbelzinnige wijze over deze kortere termijn. Wanneer dit niet het geval is, is naargelang van het geval de in het eerste of tweede lid bedoelde termijn van toepassing. De bewijslast van deze verplichting rust op de verkoper.]1
� 2. [1 De consument moet de verkoper op de hoogte brengen van het conformiteitsgebrek binnen de twee maanden vanaf de dag waarop de consument het gebrek heeft vastgesteld. De verkoper en de consument kunnen een langere termijn overeenkomen.]1
[2 In afwijking van het eerste lid moet de consument, indien het consumptiegoed een dier is, de verkoper onverwijld in kennis stellen van het conformiteitsgebrek zodra dit gebrek zich op een voldoende duidelijke wijze heeft gemanifesteerd.]2
� 3. De rechtsvordering van de consument verjaart na verloop van ��n jaar vanaf de dag waarop hij het [1 conformiteitsgebrek]1 heeft vastgesteld [1 ...]1.
� 4. Manifesteert zich een gebrek aan overeenstemming binnen een termijn van [1 twee jaar]1 vanaf de levering van [1 het consumptiegoed]1, dan geldt tot bewijs van het tegendeel het vermoeden dat dit gebrek bestond op het tijdstip van levering, tenzij dit vermoeden onverenigbaar is met de aard van [1 het consumptiegoed]1 of met de aard van het [1 conformiteitsgebrek]1, door onder andere rekening te houden met het feit of [1 het consumptiegoed]1 nieuw dan wel tweedehands is.
[2 In afwijking van het eerste lid bedraagt deze termijn ��n jaar indien het consumptiegoed een dier is.]2
[1 � 4/1. In het geval van een goed met digitale elementen, indien de koopovereenkomst voorziet in de continue levering van de digitale inhoud of de digitale dienst gedurende een periode, ligt de bewijslast met betrekking tot de vraag of de digitale inhoud of digitale dienst conform was tijdens de in paragraaf 1, tweede lid, bedoelde periode, bij de verkoper wegens een conformiteitsgebrek dat aan het licht komt binnen die periode.]1
� 5. De bepalingen in dit hoofdstuk met betrekking tot de vrijwaring voor de verborgen gebreken van de verkochte zaak zijn van toepassing [1 na het verstrijken van de termijnen bedoeld in paragraaf 1]1.
----------
(1)<W 2022-03-20/05, art. 5, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 4, 032; Inwerkingtreding : 01-05-2024>
```

### civil-code-1804-contracts-part p-1d6972401d357a000004fc3f (cited by lk-8be934ec-c61b-4500-b155-87346c701919, lk-bdaa703c-0bf9-485f-b36e-9eb1cfa0ac65, lk-bfde2f09-b798-408c-8e1f-4b4e77138f17)

```text
Art. 1649quinquies.<Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005> � 1. Naast desgevallend schadevergoeding, heeft de consument het recht van de verkoper die met toepassing van artikel 1649quater aansprakelijk is voor een [1 conformiteitsgebrek]1 te eisen, hetzij de herstelling of de vervanging van het goed onder de voorwaarden bedoeld in [2 paragrafen 2, 3 en 3/1]2, hetzij een [1 evenredige]1 vermindering van de prijs of de ontbinding van de overeenkomst, overeenkomstig de voorwaarden bepaald in [1 paragrafen 5 tot 7]1.
Desgevallend wordt er evenwel rekening gehouden met de verergering van de schade voortvloeiend uit het gebruik van het goed door de consument na het ogenblik waarop hij het [1 conformiteitsgebrek]1 heeft vastgesteld of zou hebben moeten vaststellen.
[2 Onverminderd het tweede lid is de verkoper, indien het consumptiegoed een dier is, niet verantwoordelijk voor de verergering van de schade die het gevolg is van het feit dat de consument:
1� heeft nagelaten de verkoper onverwijld nadat het gebrek zich op een voldoende duidelijke wijze heeft gemanifesteerd in kennis te stellen van het conformiteitsgebrek of;
2� heeft nagelaten het dier zo snel als mogelijk ter beschikking te stellen van de verkoper dan wel een dierenarts naar keuze te consulteren wanneer voor de gezondheid van het dier een onmiddellijke tussenkomst van een dierenarts duidelijk noodzakelijk was.]2
� 2. [1 In eerste instantie heeft de consument het recht om van de verkoper de kosteloze herstelling van het consumptiegoed of de kosteloze vervanging ervan te eisen, tenzij de gekozen remedie onmogelijk is of in vergelijking met de andere remedies voor de verkoper onevenredige kosten met zich mee zou brengen, rekening houdend met alle omstandigheden, zoals met name:
1� de waarde die het consumptiegoed zonder het conformiteitsgebrek zou hebben;
2� de omvang van het conformiteitsgebrek, en
3� de mogelijkheid om te kiezen voor de andere remedie zonder ernstige overlast voor de consument [2 of het dier indien het consumptiegoed een dier is]2.]1
[2 Onverminderd het eerste lid, kan de verkoper de herstelling als remedie weigeren indien dit manifest in strijd is met de gezondheid van het dier.]2
� 3. [1 Elke herstelling of vervanging wordt verricht:
1� kosteloos,
2� binnen een redelijke termijn na het tijdstip waarop de verkoper door de consument in kennis is gesteld van het conformiteitsgebrek, en
3� zonder ernstige overlast voor de consument, rekening houdend met de aard van het consumptiegoed en het doel waarvoor de consument het goed heeft gekocht.
Bij een herstelling of vervanging stelt de consument het consumptiegoed ter beschikking van de verkoper. De verkoper neemt het te vervangen goed op zijn kosten terug.
Wanneer een herstelling de verwijdering vergt van het goed dat op een wijze die in overeenstemming is met zijn aard en doel was ge�nstalleerd voordat het conformiteitsgebrek duidelijk werd, of wanneer dit goed moet worden vervangen, omvat de verplichting tot herstelling of vervanging van het goed de verwijdering van het niet-conforme goed en de installatie van het vervangende goed of het herstelde goed, of het betalen van de kosten van die verwijdering of installatie.
De consument is niet gehouden om te betalen voor het normaal gebruik van het vervangen goed tijdens de periode die aan de vervanging voorafgaat.]1
[2 � 3/1. In afwijking van paragraaf 3 wordt de herstelling of vervanging geregeld door deze paragraaf indien het consumptiegoed een dier is.
Elke herstelling of vervanging wordt verricht:
1� kosteloos, met dien verstande dat de kosten die door de verkoper in voorkomend geval moeten worden gedragen met het oog op de genezing van het dier niet meer kunnen bedragen dan:
```

### civil-code-1804-contracts-part p-b8d00bb785363e3cfaffbe1c (cited by lk-8be934ec-c61b-4500-b155-87346c701919, lk-bdaa703c-0bf9-485f-b36e-9eb1cfa0ac65)

```text
- driehonderd procent op de schijf van de aankoopprijs van het dier tussen 0,01 euro en 500 euro;
- tweehonderd procent op de schijf van de aankoopprijs van het dier tussen 500,01 euro en 1500 euro;
- honderd procent op de schijf van de aankoopprijs van het dier die meer bedraagt dan 1500,01 euro;
2� binnen een redelijke termijn na het tijdstip waarop de verkoper door de consument in kennis is gesteld van het conformiteitsgebrek, met dien verstande dat de verkoper in voorkomend geval zo snel als mogelijk de nodige maatregelen dient te nemen met het oog op de genezing van het dier; en
3� zonder ernstige overlast voor de consument of het dier.
De verkoper wijst de consument zowel in de overeenkomst als bij de uitoefening van het recht op herstelling van het dier op het bestaan van de in het tweede lid, 1�, bedoelde beperking.
De in het tweede lid, 1�, bedoelde beperking is niet van toepassing indien de verkoper te kwader trouw was of in voorkomend geval de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine- of kwekerijvoorwaarden niet heeft gerespecteerd.
Tenzij het dier is overleden als gevolg van een conformiteitsgebrek, stelt de consument het dier bij een herstelling of vervanging onverwijld ter beschikking van de verkoper. De verkoper neemt het te vervangen dier op zijn kosten terug.
In afwijking van het vijfde lid kan de consument, met het oog op de genezing van het dier, een dierenarts naar keuze consulteren indien diens onmiddellijke tussenkomst voor de gezondheid van het dier redelijkerwijze noodzakelijk is. In voorkomend geval heeft de consument recht op een schadevergoeding ten belope van de kosten die de verkoper redelijkerwijze zelf had moeten dragen met het oog op de genezing van het dier indien het dier hem ter beschikking zou zijn gesteld. Het komt aan de verkoper toe om, in voorkomend geval, de onredelijke aard van de ingeroepen kosten aan te tonen. De beperking en de uitzondering bedoeld in het tweede lid, 1�, zijn onverkort van toepassing.
De consument die zich op het zesde lid wenst te beroepen, maakt aannemelijk dat voor de gezondheid van het dier een onmiddellijke tussenkomst van een dierenarts redelijkerwijze noodzakelijk was. Hij stelt de verkoper onverwijld op de hoogte van de tussenkomst van de dierenarts. Op vraag van de verkoper, bezorgt de consument de relevante bewijsstukken die de gemaakte kosten staven.
De consument is niet gehouden om te betalen voor het normaal gebruik of genot van het vervangen dier tijdens de periode die aan de vervanging voorafgaat.
Een vervanging ontbindt automatisch de bestaande koopovereenkomst en doet een nieuwe koopovereenkomst ontstaan, met daarbij horende aansprakelijkheidsregeling zoals vervat in deze afdeling.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, overgaan tot de aanpassing van de bedragen of percentages van de beperking bedoeld in het tweede lid, 1�.]2
[1 � 4. De verkoper kan weigeren om het consumptiegoed conform te maken overeenkomstig paragraaf 2 als herstelling en vervanging onmogelijk zijn of voor de verkoper onevenredige kosten met zich zouden brengen, rekening houdend met alle omstandigheden, zoals met name de waarde die het consumptiegoed zonder het conformiteitsgebrek zou hebben of de omvang van het conformiteitsgebrek.
� 5. De consument heeft het recht van de verkoper een evenredige prijsvermindering te eisen overeenkomstig paragraaf 6 dan wel de ontbinding van de koopovereenkomst overeenkomstig paragraaf 7 in elk van de volgende gevallen:
1� de verkoper heeft de herstelling of vervanging niet voltooid of, indien van toepassing, niet voltooid overeenkomstig paragraaf 3, tweede en derde lid [2 , of, indien het consumptiegoed een dier is, overeenkomstig paragraaf 3/1, tweede lid]2, of de verkoper heeft geweigerd de goederen conform te maken overeenkomstig paragraaf 4;
2� er blijkt een conformiteitsgebrek te zijn ondanks de poging van de verkoper om de goederen conform te maken;
3� het conformiteitsgebrek is zo ernstig dat een onmiddellijke prijsvermindering of ontbinding van de koopovereenkomst gerechtvaardigd is;
4� de verkoper heeft verklaard of uit de omstandigheden blijkt duidelijk dat de verkoper de goederen door middel van herstelling of vervanging niet binnen een redelijke termijn of zonder ernstige overlast voor de consument [2 , of, in voorkomend geval, zonder ernstige overlast voor het dier,]2 conform de overeenkomst zal maken;
[2 5� het consumptiegoed is een dier en het dier is overleden als gevolg van een conformiteitsgebrek;
```

### civil-code-1804-contracts-part p-1eba7a8f4c67539d13ecf396 (cited by lk-8be934ec-c61b-4500-b155-87346c701919, lk-bdaa703c-0bf9-485f-b36e-9eb1cfa0ac65)

```text
6� het consumptiegoed is een dier en de kostprijs om het dier te genezen is hoger dan de beperking bedoeld in paragraaf 3/1, tweede lid, 1�.]2
In afwijking van het eerste lid heeft de consument niet het recht de koopovereenkomst te ontbinden indien het conformiteitsgebrek gering is. Het is aan de verkoper om te bewijzen dat het conformiteitsgebrek gering is.
� 6. De prijsvermindering moet evenredig zijn aan het verschil tussen de waarde van het door de consument ontvangen consumptiegoed en de waarde die het consumptiegoed zou hebben gehad indien dit conform de koopovereenkomst was geweest.
� 7. Het recht om de koopovereenkomst te ontbinden wordt uitgeoefend door middel van een eenzijdige wilsverklaring aan de verkoper.
In het geval van de verkoop van meerdere consumptiegoederen kan de consument, indien het conformiteitsgebrek slechts betrekking heeft op enkele ervan en indien er een grond is voor ontbinding van de koopovereenkomst krachtens dit artikel, zijn ontbindingsrecht alleen uitoefenen voor de niet-conforme goederen en de conforme goederen die hij op hetzelfde moment heeft verworven indien van de consument niet redelijkerwijs kan worden verwacht dat hij alleen de conforme goederen zal willen houden.
Wanneer de consument een koopovereenkomst in haar geheel of, overeenkomstig het tweede lid, slechts ten aanzien van een deel van de krachtens de koopovereenkomst geleverde goederen ontbindt:
1� zendt de consument de goederen terug naar de verkoper op kosten van de verkoper, en
2� betaalt de verkoper de consument de voor de goederen betaalde prijs terug bij ontvangst van de goederen of bij ontvangst van het door de consument verstrekte bewijs dat hij de goederen heeft teruggezonden.
[2 In afwijking van het derde lid is de consument niet gehouden om het dier terug te bezorgen aan de verkoper indien het dier is overleden als gevolg van een conformiteitsgebrek.]2
Voor de toepassing van paragraaf 6 en de huidige paragraaf kan elke terugbetaling aan de consument worden verminderd teneinde rekening te houden met het conforme gebruik dat deze van het goed heeft gehad sinds de levering ervan.]1
[2 � 8. Indien het consumptiegoed een dier is, betaalt de verkoper, in geval van overlijden van het dier als gevolg van een conformiteitsgebrek, de kosten terug van een onafhankelijke autopsie die de consument heeft laten uitvoeren voor zover deze noodzakelijk is voor de vaststelling van een conformiteitsgebrek en deze daadwerkelijk heeft geleid tot de vaststelling van een conformiteitsgebrek waarvoor de verkoper aansprakelijk is met toepassing van artikel 1649quater. De consument die zich op deze paragraaf wil beroepen, stelt de verkoper vooraf in kennis van zijn voornemen een autopsie te laten uitvoeren en van de identiteit van de onafhankelijke expert die hij met de autopsie wil belasten.
� 9. De Koning kan, voor de consumptiegoederen of categorie�n van consumptiegoederen die Hij aanwijst, het gebruik van een gestandaardiseerd informatiedocument opleggen waarin de rechten en plichten van de consument zoals bepaald in deze afdeling worden toegelicht. Uiterlijk op het tijdstip van de levering van het consumptiegoed verstrekt de verkoper aan de consument, op een duurzame gegevensdrager, het gestandaardiseerde informatiedocument.]2
----------
(1)<W 2022-03-20/05, art. 6, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 5, 032; Inwerkingtreding : 01-05-2024>
```

### civil-code-1804-contracts-part p-1855ebf89754737472468b26 (context by lk-8be934ec-c61b-4500-b155-87346c701919, lk-bdaa703c-0bf9-485f-b36e-9eb1cfa0ac65)

```text
Art. 1649sexies.[1 Wanneer de verkoper jegens de consument aansprakelijk is uit hoofde van een conformiteitsgebrek, met inbegrip van het nalaten om updates te verstrekken voor goederen met digitale elementen overeenkomstig artikel 1649ter, � 5, dat toe te schrijven is aan een persoon in een eerdere schakel van de overeenkomstenketen die tot de verkoop geleid heeft, kan hij tegen deze persoon verhaal doen op grond van zijn contractuele aansprakelijkheid met betrekking tot het consumptiegoed zonder dat een contractueel beding dat tot gevolg heeft die aansprakelijkheid te beperken of op te heffen, hem mag tegengeworpen worden.]1
----------
(1)<W 2022-03-20/05, art. 7, 028; Inwerkingtreding : 01-06-2022>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b12e968de7823b910b833661 (context by lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1, lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf)

```text
Art. 42. In artikel VI.4-3 van dezelfde codex worden volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "deze titel" vervangen door de woorden "dit hoofdstuk" en worden de woorden "waarbij belangrijke hoeveelheden asbest kunnen vrijkomen," opgeheven;
2° het tweede lid wordt opgeheven.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-e64752d0d4feb172021e1518 (cited by lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1, lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf)

```text
Art. 43. In artikel VI.4-4 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° de woorden "De aanvrager moet" worden vervangen door de woorden "Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden";
2° in de bepaling onder 1° worden de woorden "indien het een onderneming betreft, opgericht zijn" vervangen door de woorden "een onderneming zijn, opgericht";
3° in de Nederlandse tekst worden in de bepaling onder 3° de woorden "vermeld in de aanvraag" ingevoegd tussen de woorden "asbestverwijderingswerken " en ", het referentieel";
4° de bepaling onder 4° wordt vervangen als volgt:
"4° zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze duurzame samenwerking wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet, met deze onderneming verbonden zijn door middel van een arbeidsovereenkomst van onbepaalde duur, of indien de rechtspositie van deze personen eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die in de aanvraag werden vermeld;";
5° het artikel wordt aangevuld met de bepalingen onder 7°, 8°, 9°, 10°, 11° en 12°, luidende:
"7° erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen de personen bedoeld in 4° worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
8° indien de aanvraag betrekking heeft op de techniek van de hermetisch afgesloten zone bedoeld in artikel VI.3-61, minstens drie personen zoals bedoeld in 7° inzetten, waarbij de opleiding van minstens één persoon moet beantwoorden aan de opleiding voor werfleider, bedoeld in artikel VI.3-68, § 1;
9° indien meerdere erkende ondernemingen op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke erkende onderneming duidelijk afgebakend zijn en moet elke erkende onderneming een eigen werfleider inzetten;
10° geen beroep doen op ter beschikking gestelde werknemers voor het uitvoeren van de sloop- of verwijderingswerkzaamheden;
11° indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;
12° de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-a43792f916423326cfcca3d4 (context by lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1, lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf)

```text
Art. 44. In artikel VI.4-5, § 1, van dezelfde codex worden de woorden "leidend ambtenaar" vervangen door de woorden "algemene directie".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1, lk-94216ba2-5791-4da8-b439-1ebd8c451085, lk-950fd0bb-72ee-468c-943c-3214c39600db, lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf, lk-b813046a-33e1-4f82-b348-8761a5b84f8d, lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a, lk-cc437424-1686-4550-a92c-70dab1f9bca0, lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f, lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1, lk-94216ba2-5791-4da8-b439-1ebd8c451085, lk-950fd0bb-72ee-468c-943c-3214c39600db, lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf, lk-b813046a-33e1-4f82-b348-8761a5b84f8d, lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a, lk-cc437424-1686-4550-a92c-70dab1f9bca0, lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f, lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1, lk-94216ba2-5791-4da8-b439-1ebd8c451085, lk-950fd0bb-72ee-468c-943c-3214c39600db, lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf, lk-b813046a-33e1-4f82-b348-8761a5b84f8d, lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a, lk-cc437424-1686-4550-a92c-70dab1f9bca0, lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f, lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-660f71dbe15d7ccba0ab2768 (context by lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1, lk-94216ba2-5791-4da8-b439-1ebd8c451085, lk-950fd0bb-72ee-468c-943c-3214c39600db, lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf, lk-b813046a-33e1-4f82-b348-8761a5b84f8d, lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a, lk-cc437424-1686-4550-a92c-70dab1f9bca0, lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f, lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2025121929
Naar boven
Naar boven
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8e061aaeb0b8b2b35102ca90 (cited by lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1, lk-94216ba2-5791-4da8-b439-1ebd8c451085, lk-950fd0bb-72ee-468c-943c-3214c39600db, lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf, lk-b813046a-33e1-4f82-b348-8761a5b84f8d, lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a, lk-cc437424-1686-4550-a92c-70dab1f9bca0, lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f, lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f)

```text
Titel
2025009525
19 DECEMBER 2025. - Koninklijk besluit tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 30 december 2025
Nummer: 2025009525
bladzijde: 98810
Dossiernummer: 2025-12-19/29
Inwerkingtreding : 22 december 2025
Deze tekst wijzigt de volgende tekst:
2017A10461
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7bd2a642b9440042f2fe8897 (context by lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1, lk-94216ba2-5791-4da8-b439-1ebd8c451085, lk-950fd0bb-72ee-468c-943c-3214c39600db, lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf, lk-b813046a-33e1-4f82-b348-8761a5b84f8d, lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a, lk-cc437424-1686-4550-a92c-70dab1f9bca0, lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f, lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f)

```text
Inhoudstafel
HOOFDSTUK I. - Inleidende bepaling
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7369491d43cda0a5e5d451d5 (context by lk-94216ba2-5791-4da8-b439-1ebd8c451085)

```text
1.C Gebruik van ademhalingstoestellen, zoals bedoeld in artikel VI.3-63
De ademhalingstoestellen zijn ofwel van het onafhankelijke type, ofwel werken zij met luchttoevoer, ofwel bieden zij een evenwaardige bescherming door een combinatie van overdruk met totale filtering van de lucht.
De werkgever stelt voor de ademhalingstoestellen een sluitende procedure op die garanties biedt voor de individuele en volledige bescherming van elke werknemer, alsook een onderhoudsprocedure die volledige garanties biedt voor een correct functioneren ervan tussen de onderhoudsbeurten. Deze procedures worden schriftelijk vastgesteld en gemotiveerd. Ze worden voor advies aan het Comité voorgelegd.
1.D Te volgen werkwijze bij verwijdering
1° de stofemissie binnen de werkzone wordt zoveel mogelijk beperkt. Dit betekent inzonderheid dat het materiaal grondig wordt bevochtigd vóór het verwijderd wordt. Bij het bevochtigen wordt de hoeveelheid water zo gedoseerd dat geen water vanuit de werkzone naar buiten dringt en dat er geen plassen in de werkzone blijven staan. Indien om technische redenen of veiligheidsredenen het vochtig verwijderen niet uitvoerbaar is, wordt dit omstandig in het werkplan gemotiveerd;
2° er wordt gelijke tred gehouden met het losmaken van het materiaal en het verwijderen ervan door opzuigen of verpakken zodat verder geen verontreiniging binnen de werkzone wordt veroorzaakt;
3° het asbestafval wordt verpakt in stofdichte verpakkingen. Deze worden gesloten en door manuele druk voldoende ontlucht om het risico op scheuren te voorkomen. Dit afval wordt verwijderd langs een andere weg dan die welke door de werknemers wordt gebruikt om zich in en uit de hermetische zone te begeven, en met name via een materiaalsluis met watergordijn. De verpakkingen worden vervolgens van een tweede verpakking voorzien. Die dubbele verpakking wordt hermetisch gesloten, geëtiketteerd volgens de bijlage van het koninklijk besluit van 23 oktober 2001 en volledig stofvrij en zonder beschadiging buiten de materiaalsluis opgevangen.
Alle in de werkzone gebruikt materiaal dat niet gemakkelijk ontstoft kan worden, wordt als afval beschouwd.
2. Inhoud van het werfregister, zoals bedoeld in artikel VI.3-65
Het werfregister bevat de volgende rubrieken:
1. de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;
2. een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen, uitgevoerd met de techniek van de hermetisch afgesloten zone;
3. de vaststellingen gemaakt tijdens de rooktest, bedoeld in punt 1.A, 6° van deze bijlage;
4. de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;
5. de verslagen van de metingen, bedoeld in punt 1.A, 11°, derde streep en punt 1.B;
6. het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
7. de overschrijdingen van één tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
8. de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
9. de naam van de bezoekers en hun functie;
10. eventuele opmerkingen van de met het toezicht belaste ambtenaren.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-315c51ec6cab8ff62f0daab3 (cited by lk-94216ba2-5791-4da8-b439-1ebd8c451085)

```text
3. De organisatie van de arbeidstijd, bedoeld in artikel VI.3-66
De organisatie van de arbeidstijd is het voorwerp van een risicoanalyse, die rekening houdt met de bijzondere arbeidsomstandigheden. Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken.
Mits gunstig advies van de preventieadviseur-arbeidsarts mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt.
Pauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk.
4. Contact met de plaatsen waar de werken worden uitgevoerd
Visueel contact met de plaatsen waar de werken worden uitgevoerd en auditief contact met een persoon buiten de hermetische zone is op elk ogenblik mogelijk.
Visueel contact wordt gewaarborgd door het installeren van kijkvensters in de hermetische afsluiting of van camera's op de plaatsen waar de werken worden uitgevoerd."
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
Art. N3. Bijlage 3.
BIJLAGE III BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
"BIJLAGE VI.4-2
Technisch referentieel bedoeld in artikel VI.4-4, 3°
1. Algemene vereisten
Documenten, procedures of specifieke instructies moeten voor elk van de volgende bepalingen schriftelijk worden vastgelegd.
1.1. Normen
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-94209ac941dae1ea04ef90b7 (context by lk-94216ba2-5791-4da8-b439-1ebd8c451085)

```text
1.1 De van toepassing zijnde normen. In een toegankelijke vorm. S
1.2. Informatie en opleiding voor werknemers die sloop- en verwijderingswerken uitvoeren
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.2.1 Opleidingsprogramma. De lijst van werknemers en functies die een specifieke bekwaamheid vereisen (asbestverwijderaar, werfleider, ...).
Een basisopleiding (32u voor de techniek van de couveusezak en de hermetische zone, 8u voor de techniek van de eenvoudige handelingen).
Een jaarlijkse bijscholing (8u).
Een theoretisch gedeelte.
Een praktisch gedeelte.
Een inhoud van de opleidingen die ten minste betrekking heeft op:
- de eigenschappen van asbest en de effecten van asbest op de gezondheid, met inbegrip van het synergetische effect van roken;
- de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
- de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
- de vereisten en voorschriften inzake het gezondheidstoezicht;
- de veilige werkmethoden en meettechnieken;
- het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de noodprocedures, met inbegrip van eerste hulp op de bouwplaats en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de ontsmettingsprocedures en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de reglementering inzake sloop en verwijdering van asbest of asbesthoudende materialen;
- de technieken voor sloop en verwijdering van asbest of asbesthoudende materialen en de daaraan verbonden risico's voor de veiligheid en gezondheid;
- het gebruik van technologische apparatuur en machines om het vrijkomen en de verspreiding van asbestvezels tijdens de arbeidsprocessen te beperken;
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-60b78326c55fad5a9e8590ab (cited by lk-94216ba2-5791-4da8-b439-1ebd8c451085)

```text
Ontsmetting van het materiaal en de uitrusting bij onderhoud en herstelling in het bedrijf. S
2.3.19 Werfregister Beschrijving van de inhoud van het register, de bewaarmodaliteiten, de opvolging en de controle. S
2.3.20 Organisatie van de arbeidstijd Beschrijving van de maatregelen i.v.m. de organisatie van de arbeidstijd, met name in functie van de fysische belasting, schriftelijk advies van de preventieadviseur-arbeidsarts, controles. S
2.3.21 Afval Beschrijving van de werkwijzen voor de verpakking, de tijdelijke opslag en de verwijdering van het afval. S
2.3.22 Noodprocedures Beschrijving van de noodprocedures op de werf, o.a. afmetingen van de noodtoegangen, eerste hulp, beschermingsmiddelen voor hulpverleners, maatregelen om te verhinderen of te beperken dat hulpverleners en hun uitrusting besmet worden, enz... S
2.3.23 Toegangsprocedure voor bezoekers in de hermetisch afgesloten zone Beschrijving van de manier waarop de bezoekers geïnformeerd worden en waarop PBM ter beschikking worden gesteld. S
2.3.24 Controle op de afwezigheid van het asbestrisico bij het beëindigen van de activiteiten. Verantwoordelijkheden, werkwijzen en beschrijving van de te verrichten controles. S
2.3.25 Risicoanalyse (specifiek) Voor elke specifieke werksituatie (werf) wordt een rapport opgesteld volgens de in het document bedoeld in punt 1.4 beschreven methode. De analyse betreft alle fasen van de werf, inbegrepen de voorbereiding. C
2.3.26 Werkplan (specifiek) Het werkplan, dat telkens aan de specifieke omstandigheden van de werf in kwestie moet worden aangepast, omvat:
- de aard, opeenvolging, duur van de activiteiten;
- een schema van de lokalisatie van de ABM(3) en van de CBM;
- de collectieve bescherming (*) Afsluiting, Verwijdering of verpakking van het materiaal, Uitschakeling elektriciteitsnet, Inkomsluis, Materiaalsluis, Test luchtdichtheid, Onderdruk en verversing van de lucht, Procedure voor het betreden van de werkzone, Procedure voor het verlaten van de werkzone, Metingen, Te nemen maatregelen bij overschrijding van één tiende van de grenswaarde, Verwijdering;
- de voorafgaande schriftelijke verantwoording voor het eventueel niet naleven van de reglementaire vereisten, met name: - de afsluiting van de zone met een dubbele laag; - het uitschakelen van het elektriciteitsnet; - de luchtverversingssnelheid;
wegens gegronde technische of veiligheidsredenen die berusten op concrete, bewezen elementen, evenals de beschrijving van de preventiemaatregelen die dientengevolge genomen zullen worden.
- de PBM (*);
- de CBM (*);
- de werkmethode en de instructies voor de werknemers, aangepast aan de specifieke situatie van de werf en betrekking hebbende op alle fasen van de uitvoering van de werken;
- de specifieke noodmaatregelen voor de welbepaalde situatie;
- de procedure om bij het einde van de werkzaamheden aan te tonen dat er geen asbestrisico meer aanwezig is (*).
(*) Er kan worden gerefereerd naar procedures of overeenkomstige instructies indien de kopieën daarvan op de werf ter beschikking zijn.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-f75ff931aeaab6924f4fc05a (cited by lk-94216ba2-5791-4da8-b439-1ebd8c451085)

```text
Elke wijziging aan de procedures moet worden gemotiveerd en omschreven C
2.3.27 Werfregister (specifiek) Het werfregister bevat de volgende rubrieken:
de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;
- een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen;
- de vaststellingen gemaakt tijdens de rooktest;
- de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;
- de verslagen van de metingen;
- het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
- de overschrijdingen van één tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
- de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
- de namen van de bezoekers en hun functie;
- eventuele opmerkingen van de met het toezicht belaste ambtenaren. C
(1) S: wil zeggen dat de documenten op de hoofdzetel van het bedrijf of bij zijn procuratiehouder of vertegenwoordiger in België beschikbaar moeten zijn.
(2) C: wil zeggen dat de documenten op de werf in kwestie beschikbaar moeten zijn en daarna bewaard worden op S(1) gedurende een periode van minimum 3 jaar.
(3) ABM: asbest bevattend materialen
(4) Methode van de couveuse-zak: methode om asbest en ABM(3) te verwijderen, beschreven in boek VI, titel 3, hoofdstuk X, afdeling 4.
(5) Methode van de hermetisch afgesloten zone: methode om asbest en ABM(3) te verwijderen, beschreven in boek VI, titel 3, hoofdstuk X, afdeling 5."
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest.
FILIP
Van Koningswege :
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-d4ef46826c240355fcbd52d2 (context by lk-94216ba2-5791-4da8-b439-1ebd8c451085)

```text
De Minister van Werk,
D. CLARINVAL
BIJLAGE IV BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
"BIJLAGE VI.4-3
Niet-limitatieve lijst van soorten asbesthoudende materialen en hun toepassingen, zoals bedoeld in art. VI.4-19, 2°
Asbesthoudende materialen:
* Asbestcementen golfplaat
* Asbestcementen daklei
* Asbestcementen plaat
* Asbestcementen buis
* Asbestkarton (waarbij het asbest gefixeerd is)
* Asbesthoudend geweven materiaal
* Andere (door aanvrager te specifiëren)
Toepassingen:
* Dakbedekking, dakbeslag, gevelplaat, rioolbuis, waterleidingbuis, schoorsteen, ventilatiepijp, brandwerende koorden in kachels, ketels en rookgaskanalen, andere (door aanvrager te specifiëren)"
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b71187adbaffdb127bcf4121 (context by lk-94216ba2-5791-4da8-b439-1ebd8c451085)

```text
2.3.7 Test op luchtdichtheid Werkwijzen en controles. S
2.3.8 Onderdruk en luchtverversing Eigenschappen, onderhoud en periodieke controle van de extractoren. S
Eigenschappen, onderhoud en periodieke controle van de meetapparatuur. S
Opstellen van een rekenblad met het aëraulische overzicht. S
Controle van de onderdruk en de filterefficiëntie, alsook correctieve maatregelen, vervanging van de filters, middelen om het behoud van de onderdruk doorlopend te garanderen. S
2.3.9 Procedure voor het betreden van de zone S
2.3.10 Procedure voor het verlaten van de zone S
2.3.11 Metingen Monsternemingsstrategie (werkwijzen, plaatsen, frequentie, ...), controles. S
2.3.12 Maatregelen bij overschrijding van één tiende van de grenswaarde Beschrijving van de correctieve maatregelen. S
2.3.13 Visuele inspectie Omstandigheden, controles, ... S
2.3.14 Vrijgavemetingen Omstandigheden, controles, ... S
2.3.15 Verwijdering van de luchtdichte afsluiting S
2.3.16 PBM Beschrijving van de PBM en onderhoudsprocedures. S
2.3.16.1 Ademhalingstoestellen Eigenschappen van de ademhalingstoestellen. S
Beoordelingsrapport van de ademhalingstoestellen, met het advies van de preventieadviseur-arbeidsarts. S
Gebruiksprocedure (waaronder fit tests en fit checks) met visum van de preventieadviseur-arbeidsarts S
Onderhoudsprocedure met advies van het Comité en met visum van de preventieadviseur-arbeidsarts, controles. S
Procedure voor periodieke controle met advies van het Comité en het visum van de preventieadviseur-arbeidsarts, controles. S
2.3.17 Werkmethode Beschrijving van de algemene werkmethode. S
2.3.18 Algemene procedure voor de ontsmetting en de verwijdering van de uitrusting Ontsmetting en verwijdering van het afval uit de zone. Ontsmetting van het materiaal en de uitrusting in zone.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-a86ffb3338bae3610192deaf (context by lk-94216ba2-5791-4da8-b439-1ebd8c451085, lk-b813046a-33e1-4f82-b348-8761a5b84f8d)

```text
1.4.1 Een document dat de methode en de middelen beschrijft die gebruikt worden voor de analyse van de risico's voor de gezondheid en de veiligheid bij de uitvoering van alle fasen van een werf (specifieke situatie) rekening houdend met de organisatie, de plaatsen, de materialen, de processen, enz... De methode houdt noodzakelijkerwijze de volgende stappen in:
- de identificatie van de gevaren voor de gezondheid en de veiligheid;
- de bepaling en de evaluatie van de risico's;
- de bepaling van de te nemen preventiemaatregelen. S
1.5. Werkwijze voor het opstellen van het werkplan
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.5.1 Een document dat de verschillende stappen bij de realisatie van het werkplan en de verantwoordelijkheden en competenties van de betrokkenen beschrijft. Het opstellen van het werkplan omvat ten minste de volgende stappen:
- het voorafgaand bezoek aan de plaatsen waar de werken zullen plaatsvinden;
- de identificatie en lokalisatie van de ABM(3);
- de risicobeoordeling;
- de keuze van de werkmethodes;
- het opstellen van het eigenlijke werkplan (zie 2.2.11 of 2.3.26) en de instructies voor de werknemers, aangepast aan de specifieke omstandigheden van de werf. S
1.6. Werkwijze voor de melding van asbestwerkzaamheden
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.6.1 Een document dat de procedure voor melding aan de bevoegde administratie en aan de werkgever die opdrachtgever van de werken is, beschrijft. De melding omvat ten minste de volgende inlichtingen:
- de ligging van de bouwplaats, de plaats waar de werkzaamheden worden verricht en, indien relevant, de specifieke zones waar de werkzaamheden plaatsvinden;
- de gebruikte of gehanteerde soorten en hoeveelheden asbest en de beschrijving van het asbest waaraan de werknemers kunnen worden blootgesteld;
- de verrichte werkzaamheden en toegepaste procédés, onder meer voor de bescherming en ontsmetting van werknemers, voor afvalverwijdering en, indien relevant, voor luchtverversing bij werkzaamheden in gesloten ruimten;
- het aantal betrokken personen: een lijst van de personen die waarschijnlijk op de plaats in kwestie zullen werken, hun individuele opleidingsgetuigschriften en in voorkomend geval, de datum van hun laatste gezondheidsbeoordeling overeenkomstig hoofdstuk VII, afdeling 3 van deze titel;
- de begindatum van de werken, alsmede de duur ervan;
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-43d8a3673af76c0df7875102 (cited by lk-94216ba2-5791-4da8-b439-1ebd8c451085, lk-b813046a-33e1-4f82-b348-8761a5b84f8d)

```text
- de maatregelen die zijn genomen om de blootstelling van de werknemers aan asbest te beperken, met inbegrip van een overzicht van de gebruikte uitrusting;
- de identificatie van het laboratorium bedoeld in artikel VI.3-18;
- de identiteit en contactgegevens van de werfleider, de bedrijfsverantwoordelijken en de opdrachtgever van de werken. S
2. Technische vereisten
Documenten, procedures of specifieke instructies moeten voor elk van de volgende bepalingen schriftelijk worden vastgelegd.
2.1. Eenvoudige handelingen
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
2.1.1 Eigenschappen van de uitrusting Technische fiches met de relevante eigenschappen (b.v. van fixatiemiddelen) of gebruiksaanwijzingen. S
2.1.2 Beschrijving van de voorbereiding en opbouw van de werf Verifiëren van de toepasbaarheid van de methode, maatregelen in het geval van aanpassing van de werkvoorwaarden, afbakening en signalisatie. S
2.1.3 Werkmethode (algemeen) Beschrijving van de algemene werkmethode(n) en validatie(s) van deze werkmethode(n) met blootstellingsgegevens verkregen door representatieve metingen, uitgevoerd volgens bepalingen van de titels 1 en 3 van dit boek. Deze validaties moeten uiterlijk 2 jaar na de melding gebeuren. S
2.1.4 PBM Beschrijving van de PBM en onderhoudsprocedures. S
2.1.4.1 Ademhalingstoestellen Beschrijving van de ademhalingstoestellen en procedures voor het gebruik (waaronder fit tests en fit checks), het onderhoud en de periodieke controle met visum van de preventieadviseur-arbeidsarts, controles. S
Beoordelingsrapport van de ademhalingstoestellen, met het advies van de preventieadviseur-arbeidsarts. S
2.1.5 Metingen Beschrijving van de soort en frequenties van de metingen, controles. S
2.1.6 Afval Beschrijving van de werkwijzen voor de verpakking, de tijdelijke opslag en de verwijdering van het afval. S
2.1.7 Maatregelen bij overschrijding van de grenswaarde Beschrijving van de correctieve maatregelen. S
2.1.8 Algemene procedure voor de ontsmetting van het materiaal en de uitrusting Ontsmetting en verpakking van het materiaal en de uitrusting in de zone.
Ontsmetting van het materiaal en de uitrusting bij onderhoud en reparatie in het bedrijf. S
2.1.9 Controle op de afwezigheid van het asbestrisico bij het beëindigen van de activiteiten Verantwoordelijkheden, werkwijzen, beschrijving van de te verrichten controles en rapportering. S
2.1.10 Risicoanalyse (specifiek) Voor elke specifieke werksituatie (werf) wordt een rapport opgesteld volgens de in het document bedoeld in punt 1.4 omschreven methode. De analyse omvat alle fasen van de werf, inclusief de voorbereiding. C
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-f20c749dfb267c5c3d5b552c (cited by lk-94216ba2-5791-4da8-b439-1ebd8c451085, lk-b813046a-33e1-4f82-b348-8761a5b84f8d)

```text
2.1.11 Werkplan (specifiek) Het telkens aan de specifieke omstandigheden van de werf in kwestie aangepaste werkplan omvat:
- de aard, opeenvolging, duur van de activiteiten;
- een schema van de lokalisatie van de ABM(3);
- de werkmethodes en instructies voor de werknemers, aangepast aan het specifiek karakter van de werf en betrekking hebbende op alle fasen van de uitvoering van het werk;
- de PBM (*);
- de eigenschappen van de uitrusting (voor ontsmetting, bescherming);
- de procedure om bij het einde van de werkzaamheden aan te tonen dat er geen asbestrisico meer aanwezig is. (*)(*) Er kan worden gerefereerd naar procedures of overeenkomstige instructies indien de kopieën daarvan op de werf ter beschikking zijn. Elke wijziging aan de procedures moet worden gemotiveerd en omschreven.
2.2. Couveusezak (4)
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
2.2.1 Eigenschappen van de uitrusting Technische fiches met de relevante eigenschappen, met name voor de couveusezakken en de stofzuigers. S
2.2.2 Beschrijving van de voorbereiding en opbouw van de werf Verifiëren van de toepasbaarheid van de methode, maatregelen in het geval van aanpassing van de werkvoorwaarden, afbakening en signalisatie. S
2.2.3 Werkmethode (algemeen) Beschrijving van de algemene werkmethode. S
2.2.4 PBM Beschrijving van de PBM en onderhoudsprocedures. S
2.2.4.1 Ademhalingstoestellen Beschrijving van de ademhalingstoestellen en procedures voor het gebruik (waaronder fit tests en fit checks), het onderhoud en de periodieke controle met visum van de preventieadviseur-arbeidsarts, controles. S
Beoordelingsrapport van de ademhalingstoestellen, met het advies van de preventieadviseur-arbeidsarts. S
2.2.5 Metingen Beschrijving van de soort en frequenties van de metingen, controles. S
2.2.6 Afval Beschrijving van de werkwijzen voor de verpakking, de tijdelijke opslag en de verwijdering van het afval. S
2.2.7 Maatregelen bij overschrijding van één tiende van de grenswaarde Beschrijving van de correctieve maatregelen. S
2.2.8 Algemene procedure voor de ontsmetting van het materiaal en de uitrusting. Ontsmetting en verpakking van het materiaal en de uitrusting in de zone.
Ontsmetting van het materiaal en de uitrusting bij onderhoud en reparatie in het bedrijf. S
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-94108d9ec4152bfc462a4d86 (context by lk-94216ba2-5791-4da8-b439-1ebd8c451085)

```text
2.2.9 Controle op de afwezigheid van het asbestrisico bij het beëindigen van de activiteiten. Verantwoordelijkheden, werkwijzen, beschrijving van de te verrichten controles en rapportering. S
2.2.10 Risicoanalyse (specifiek) Voor elke specifieke werksituatie (werf) wordt een rapport opgesteld volgens de in het document bedoeld in punt 1.4 omschreven methode. De analyse omvat alle fasen van de werf, inclusief de voorbereiding. C
2.2.11 Werkplan (specifiek) Het telkens aan de specifieke omstandigheden van de werf in kwestie aangepaste werkplan omvat:
- de aard, opeenvolging, duur van de activiteiten;
- een schema van de lokalisatie van de ABM(3);
- de werkmethodes en instructies voor de werknemers, aangepast aan het specifiek karakter van de werf en betrekking hebbende op alle fasen van de uitvoering van het werk;
- de PBM (*);
- de eigenschappen van de uitrusting (voor ontsmetting, bescherming);
- de procedure om bij het einde van de werkzaamheden aan te tonen dat er geen asbestrisico meer aanwezig is. (*)
(*)Er kan worden gerefereerd naar procedures of overeenkomstige instructies indien de kopieën daarvan op de werf ter beschikking zijn. Elke wijziging aan de procedures moet worden gemotiveerd en omschreven.
2.3. De hermetisch afgesloten zone (5)
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
2.3.1 Voorbereiding en opstelling van de werf Eventuele voorafgaande metingen, preventiemaatregelen, PBM, afbakening en signalisatie, ... S
2.3.2 Afsluiting Met mogelijkheid tot visuele en auditieve controle. S
2.3.3 Verwijdering of verpakking van het materiaal S
2.3.4 Uitschakeling van het elektriciteitsnet Werkwijzen en controle. S
2.3.5 Inkomsluis Aëraulische eigenschappen van elke sluis. S
Configuratie, werkwijze, ontsmetting, controles. S
2.3.6 Materiaalsluis Aëraulische eigenschappen van elke sluis. S
Configuratie, afmetingen, werkwijze, ontsmetting, controles. S
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-33102513e834497c5da853e2 (cited by lk-950fd0bb-72ee-468c-943c-3214c39600db, lk-cc437424-1686-4550-a92c-70dab1f9bca0)

```text
Art. VI.3-68.-. § 1. De basisopleiding heeft tot doel om aan werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, de kennis en vaardigheden te verschaffen die nodig zijn om deze werkzaamheden uit te voeren zonder risico's voor hun welzijn op het werk.
Daartoe omvat deze opleiding minstens de volgende onderwerpen:
1° de inhoud bepaald in artikel VI.3-37, § 2;
2° de reglementering inzake sloop en verwijdering van asbest of asbesthoudende materialen;
3° de technieken voor sloop en verwijdering van asbest of asbesthoudende materialen en de daaraan verbonden risico's voor het welzijn;
4° het gebruik van technologische apparatuur en machines om het vrijkomen en de verspreiding van asbestvezels tijdens de arbeidsprocessen te beperken;
5° de specifieke regels voor het gebruik van PBM, de noodprocedures en de ontsmettingsprocedures die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
6° de specifieke regels en technieken voor het behandelen, inzamelen en afvoeren van asbestafval.
De opleiding wordt zo goed mogelijk afgestemd op de kenmerken van het beroep van de werknemers en de daaraan verbonden specifieke taken en werkmethoden.
De opleiding wordt afgesloten met een evaluatie van de deelnemers die nagaat of zij de kennis en vaardigheden bedoeld in dit artikel hebben verworven.
De duur van de basisopleiding bedraagt ten minste:
1° 32 uur voor werknemers belast met het slopen of verwijderen van asbest of asbesthoudende materialen en voor werfleiders;
2° in afwijking van punt 1°, 8 uur voor werknemers die uitsluitend eenvoudige handelingen verrichten zoals bedoeld in artikel VI.3-54.
§ 2. De jaarlijkse bijscholing wordt toegespitst op vastgestelde opleidingsbehoeften en, in voorkomend geval, op aangepaste of nieuwe technieken of werkmethoden. De bijscholing moet niet alle onderwerpen van de basisopleiding hernemen, maar bevat in elk geval een module over het juiste gebruik van ademhalingsbescherming.
De duur van de jaarlijkse bijscholing bedraagt ten minste 8 uur en is gericht op de specifieke taken van de werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, of, voor werfleiders, op de specifieke taken van de werfleiders.
§ 3. De basisopleiding en de jaarlijkse bijscholing zijn voor de helft gewijd aan praktijkoefeningen waarbij de werkomstandigheden van een bouwplaats voor de sloop of verwijdering van asbest of asbesthoudende materialen worden gesimuleerd, zonder dat hiervoor asbest of asbesthoudende materialen worden gebruikt.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-683abd9cab03a0ea541a5a83 (cited by lk-950fd0bb-72ee-468c-943c-3214c39600db, lk-cc437424-1686-4550-a92c-70dab1f9bca0)

```text
Art. VI.3-69.-. § 1. Iedere werknemer die geslaagd is voor de basisopleiding ontvangt een opleidingsgetuigschrift met de volgende vermeldingen:
1° de naam en voornaam van de werknemer;
2° de datum/data van de opleiding;
3° de duur van de opleiding;
4° de inhoud van de opleiding;
5° de taal waarin de opleiding gegeven werd;
6° de evaluatie van de opleiding;
7° de naam, kwalificatie en contactgegevens van de organisator die de opleiding heeft verstrekt.
§ 2. Na afloop van een jaarlijkse bijscholing ontvangen alle aanwezigen een bewijs van deelname.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-30a18bec58b47a40a890d495 (cited by lk-950fd0bb-72ee-468c-943c-3214c39600db)

```text
Art. VI.3-70.-. De organisator van de basisopleiding en de bijscholing bedoeld in deze afdeling voldoet aan de volgende voorwaarden:
1° de organisator zorgt ervoor dat de inhoud, de duur en in voorkomend geval de evaluatie van de basisopleiding en van de bijscholing voldoen aan de bepalingen van artikel VI.3-68;
2° de organisator doet uitsluitend beroep op lesgevers die beschikken over aantoonbare actuele kennis van en praktijkervaring met de beroepsblootstelling aan asbest die relevant is voor de werkzaamheden van de werknemers waarvoor de opleiding bedoeld is;
3° de organisator beschikt over de gepaste middelen, inzonderheid leslokalen en lesmateriaal dat rekening houdt met de werkzaamheden van de werknemers, de actuele stand van de techniek en van de regelgeving inzake bescherming van werknemers tegen de blootstelling aan asbest;
4° de organisator verstrekt aan de werknemers een opleidingsgetuigschrift zoals bedoeld in art. VI.3-69, § 1, of een bewijs van deelname zoals bedoeld in art. VI.3-69, § 2;
5° de organisator organiseert zowel de basisopleiding als de jaarlijkse bijscholingen bedoeld in artikel VI.3-68;
6° de organisator maakt het jaarverslag bedoeld in artikel VI.3-72 tijdig over aan de algemene directie HUA.
De organisator houdt de documentatie die aantoont dat aan deze voorwaarden voldaan is, met inbegrip van het gebruikte les- en cursusmateriaal, ter beschikking van de met het toezicht belaste ambtenaar.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-89563d8f19be1d7b92ccd5b3 (cited by lk-950fd0bb-72ee-468c-943c-3214c39600db)

```text
Art. VI.3-71.-. § 1. De organisator van de basisopleiding en de bijscholing bedoeld in deze afdeling die voldoet aan de voorwaarden bedoeld in artikel VI.3-70 meldt dit aan de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld en wordt opgenomen op de "lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering" op de website van de FOD Werkgelegenheid.
§ 2. Indien na controle door de algemene directie TWW en nadat de organisator in de gelegenheid is gesteld toelichting te verschaffen, blijkt dat hij niet meer voldoet aan de voorwaarden bepaald in artikel VI.3-70, wordt hij van de in artikel VI.3-71 bedoelde lijst geschrapt.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-aff95c19ed09ad0594f69772 (cited by lk-950fd0bb-72ee-468c-943c-3214c39600db)

```text
Art. VI.3-72.-. De organisator van de basisopleiding en de bijscholing bedoeld in deze afdeling stelt een jaarverslag op van zijn activiteiten aan de hand van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld, en maakt dit over aan de algemene directie HUA ten laatste op 1 maart van het jaar dat volgt op dat waarop het betrekking heeft.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-3b6100b89936ccebd8bdcdec (context by lk-950fd0bb-72ee-468c-943c-3214c39600db)

```text
Art. 33. In boek VI, titel 3, van dezelfde codex, wordt een hoofdstuk XI ingevoegd, dat artikel VI.3-73 bevat, luidende:
"Hoofdstuk XI. Aanpassingen aan de stand van de techniek
```

### accidents-at-work-act-1971 p-0dbf22e2fd2d1ced64dc92fa (context by lk-98ad262f-656d-4eb8-ac3c-51ce98ae8c3e)

```text
Art. 61.[1 Fedris]1 wordt met het Rijk gelijkgesteld voor de toepassing van de wetten en verordeningen op de rechtstreekse belastingen ten bate van het Rijk evenals op de belastingen en taksen ten bate van de provincies en van de gemeenten.
----------
(1)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
Afdeling 3- Procedure.
```

### accidents-at-work-act-1971 p-c7dd50682a9d0171885dddd7 (cited by lk-98ad262f-656d-4eb8-ac3c-51ce98ae8c3e)

```text
Art. 62.[De werkgever of zijn aangestelde geeft ieder ongeval dat aanleiding kan geven tot de toepassing van deze wet aan bij de bevoegde verzekeringsonderneming, hetzij rechtstreeks, hetzij via het portaal van de sociale zekerheid.] [1 De Koning kan bijzondere regels vaststellen voor de definitie en de aangifte van lichte ongevallen en de voorwaarden bepalen waaronder de werkgevers kunnen worden vrijgesteld van de verplichting om lichte ongevallen aan te geven.]1 <W 2004-12-27/30, art. 154, 048; Inwerkingtreding : 01-05-2013 (zie KB 2015-08-30/05, art. 1,1°)>
De aangifte van het ongeval kan eveneens gedaan worden door de getroffene of de rechthebbenden.
(De aangifte gebeurt op de wijze en binnen de termijnen bepaald door de Koning. Het [4 beheerscomité voor de arbeidsongevallen]4 stelt alle modellen van formulieren vast.) <W 2003-02-24/35, art. 9, 044; Inwerkingtreding : 01-01-2003>
(De (verzekeringsonderneming) bezorgt [3 Fedris]3 op de wijze en binnen de termijnen bepaald door de Koning de elementen die voorkomen in de aangifte, alsook die welke betrekking hebben op de regeling van het ongeval.) <KBN530 1987-03-31/38, art. 25, 013; Inwerkingtreding : 01-01-1988> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
([2 Fedris]2 bezorgt de in het vorig lid bedoelde elementen aan de inspecteur bevoegd inzake de arbeidsveiligheid [en aan de externe dienst voor preventie en bescherming op het werk waarbij de werkgever is aangesloten], volgens de regels bepaald door de Koning.) <W 1999-05-03/31, art. 35, 030; Inwerkingtreding : 01-01-2003 (zie KB 2003-03-12/43, art.8)> <W 2004-12-27/30, art. 154, 048; Inwerkingtreding : 01-05-2013 (zie KB 2015-08-30/05, art. 1,1°)>
----------
(1)<W 2013-12-21/57, art. 10, 077; Inwerkingtreding : 06-02-2014>
(2)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
(3)<KB 2017-11-23/22, art. 103, 090; Inwerkingtreding : 01-01-2017>
(4)<KB 2017-11-23/22, art. 104, 090; Inwerkingtreding : 01-01-2017>
```

### accidents-at-work-act-1971 p-33c13b7483580916f302630d (context by lk-98ad262f-656d-4eb8-ac3c-51ce98ae8c3e)

```text
Art. 63.§ 1. (De (verzekeringsonderneming) die weigert het ongeval ten laste te nemen of die oordeelt dat er twijfel bestaat inzake de toepassing van de wet op het ongeval, verwittigt (binnen de dertig dagen) die volgen op de ontvangst van de verklaring [2 Fedris]2. [2 Fedris]2 kan een onderzoek instellen naar de oorzaken en de omstandigheden van het ongeval en maakt dan een proces-verbaal op.) <KB 06-12-1978, art. 3> <KBN530 1987-03-31/38, art. 26, 013; Inwerkingtreding : 01-01-1988> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
(Een afschrift van het proces-verbaal wordt gezonden aan de verzekeringsonderneming, aan de getroffene of zijn rechthebbende en aan de verzekeringsinstelling waarbij de getroffene is aangesloten of waar hij is ingeschreven overeenkomstig de wetgeving inzake de verplichte verzekering tegen ziekte en invaliditeit.) <W 2006-07-13/68, art. 60, 052; Inwerkingtreding : 17-09-2001>
[1 In geval van betwisting tussen de verzekeringsonderneming en [2 Fedris]2 over de tenlasteneming van het arbeidsongeval en de handhaving van de weigering van de verzekeringsonderneming om het ongeval ten laste te nemen, kan [2 Fedris]2 het geschil voor de bevoegde rechtbank brengen. Het brengt de verzekeringsonderneming, het slachtoffer of de rechthebbenden en de verzekeringsinstelling van het slachtoffer per ter post aangetekende brief op de hoogte van zijn intentie om het geschil voor de bevoegde rechtbank te brengen na een termijn van drie maanden vanaf de verzending van de ter post aangetekende brief. Het slachtoffer of zijn rechthebbenden en de verzekeringsinstelling kunnen, binnen die termijn van drie maanden, hun verzet tegen de instelling van die vordering door [2 Fedris]2 gezamenlijk en uitdrukkelijk kenbaar maken. Het slachtoffer of zijn rechthebbenden en de verzekeringsinstelling worden in het geding betrokken. Het vonnis dat wordt geveld, zal aan hen tegenstelbaar zijn.]1
§ 2. In het geval bedoeld bij § 1 of zo de (verzekeringsonderneming) weigert het ongeval als een arbeidsongeval te erkennen verwittigt hij binnen dezelfde tijd de (verzekeringsinstelling, waarbij) de getroffene is aangesloten of waar hij is ingeschreven overeenkomstig de wetgeving betreffende de verplichte verzekering tegen ziekte- en invaliditeit. <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001> <W 2006-07-13/68, art. 60, 052; Inwerkingtreding : 17-09-2001>
(Die kennisgeving, vergezeld van een afschrift van de aangifte van het ongeval, geldt als een verklaring van arbeidsongeschiktheid die tijdig bij de verzekeringsinstelling werd ingediend.) <W 2006-07-13/68, art. 60, 052; Inwerkingtreding : 17-09-2001>
De vergoedingen wegens arbeidsongeschiktheid bepaald door de verplichte verzekering tegen ziekte- en invaliditeit zijn (door de verzekeringsinstelling) die nalaat de verklaring bedoeld in het eerste lid tijdig te doen, verschuldigd vanaf het begin van de arbeidsongeschiktheid tot en met de dag van de verklaring aan de werknemer die, buiten de aangifteformaliteit, de voorwaarden, vervult om ze te bekomen. Die vergoedingen wegens arbeidsongeschiktheid worden aan de getroffene betaald (door de verzekeringsinstelling) van de verplichte ziekte- en invaliditeitsverzekering, die ze rechtstreeks verhaalt op de (verzekeringsonderneming). <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001> <W 2006-07-13/68, art. 60, 052; Inwerkingtreding : 17-09-2001>
Zo een wijziging optreedt in de graad van arbeidsongeschiktheid, die aan de door het arbeidsongeval getroffene is toegekend, verwittigt de (verzekeringsonderneming) (eveneens de verzekeringsinstelling) binnen de (zeven dagen) die volgen op de dag waarop de wijziging van de ongeschiktheidsgraad zich voordoet. <KBN530 1987-03-31/38, art. 27, 013; Inwerkingtreding :
01-01-1988> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001> <W 2006-07-13/68, art. 60, 052; Inwerkingtreding : 17-09-2001>
§ 3. In ieder van de gevallen bedoeld in § 2 verwittigt de (verzekeringsonderneming) eveneens de getroffene binnen dezelfde termijn. (De in § 1 en § 3, eerste lid, bedoelde kennisgevingen aan de getroffene of de rechthebbende gebeuren op hun hoofdverblijfplaats in de zin van artikel 3, eerste lid, 5°, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, behoudens afwijking op schriftelijk verzoek.) <W 1991-04-04/40, art. 16, 018; Inwerkingtreding : 01-07-1993> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
§ 4. (In geval van betwisting omtrent de aard of de graad van arbeidsongeschiktheid van de getroffene of omtrent de graad van behoefte aan de geregelde hulp van een ander persoon, is de verzekeringsonderneming verplicht de in de artikelen 22, 23, 23bis of 24 bedoelde dagelijkse of jaarlijkse vergoeding bij voorschot te betalen op grond van de door haar voorgestelde graad van blijvende ongeschiktheid of de graad van behoefte aan de geregelde hulp van een ander persoon.) <W 2006-07-13/68, art. 60, 052; Inwerkingtreding : 01-09-2006>
(Deze bepaling geldt eveneens ingeval een eis tot herziening, voorzien bij artikel 72 van de arbeidsongevallenwet van 10 april 1971, wordt ingesteld.) <KBN212 1983-09-26/32, art. 2, 006>
----------
(1)<W 2013-12-21/57, art. 11, 077; Inwerkingtreding : 06-02-2014>
(2)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-c06938d32ff8b3cbfe6790e3 (cited by lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf, lk-b813046a-33e1-4f82-b348-8761a5b84f8d, lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a, lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f)

```text
Art. VI.4-20.-. Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:
1° door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;
2° door ondernemingen die voldoen aan de voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23.
In afwijking van het eerste lid, mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA. Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23.
Afdeling 2. - Voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-f16021452b9061c6423efdf5 (cited by lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf, lk-b813046a-33e1-4f82-b348-8761a5b84f8d, lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a, lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f)

```text
Art. VI.4-21.-. Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:
1° een onderneming zijn, opgericht in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen één van de lidstaten hebben;
2° beschikken over de technische en organisatorische onderlegdheid om het referentieel te kunnen naleven bedoeld in bijlage VI.4-2, wat betreft de techniek van de eenvoudige handelingen, gericht op de door de onderneming vermelde soorten asbesthoudende materialen en hun toepassingen;
3° zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet met deze onderneming verbonden zijn door een arbeidsovereenkomst van onbepaalde duur, of indien hun rechtspositie eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die opgenomen zijn in de melding bedoeld in artikel VI.4-23;
4° erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen personen bedoeld in 3° worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
5° kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6° over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
7° indien meerdere ondernemingen bedoeld in artikel VI.4-20 op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke onderneming duidelijk afgebakend zijn;
8° geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;
9° indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;
10° de door de algemene directie TWW nodig geachte onderzoeken ondergaan betreffende het uitvoeren van de sloop- of verwijderingswerkzaamheden zoals opgegeven in de melding;
11° beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding, met blootstellingsgegevens verkregen door metingen, uitgevoerd volgens de bepalingen van titel 3 van dit boek;
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8bd8a4a0eb6c2ae3d6b1a350 (context by lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf, lk-b813046a-33e1-4f82-b348-8761a5b84f8d, lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a)

```text
Art. VI.4-22.-. De onderneming houdt alle documenten, stukken en bewijzen waaruit blijkt dat aan de voorwaarden bedoeld in dit hoofdstuk is voldaan, ter beschikking van de met het toezicht belaste ambtenaren. De algemene directie HUA en de algemene directie TWW kunnen bij de onderneming te allen tijde deze documenten, stukken en bewijzen opvragen.
Afdeling 3. - Procedure om te worden opgenomen in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen
```

### fps-asbestos-faq p-b8eb4932f08e16edabcc571c (context by lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf)

```text
De techniek van de eenvoudige handelingen mag onder meer worden toegepast bij de verwijdering van hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand (bijlage VI.3-2, A, 1° van de codex) en als kan voldaan worden aan de andere voorwaarden voor het gebruik van deze techniek.
Specifiek voor schroeven kan dat enkel als het over harde platen gaat en de schroeven eenvoudig kunnen losgedraaid worden zonder vezels in de omgeving te verspreiden. Bij verroeste schroeven en schroeven die blokkeren kan dit zeker niet. Enkel als men in de risicoanalyse kan aantonen dat deze techniek minder risico’s voor de werknemers meebrengt, kan dit toegepast worden.
Waarom werd de bepaling van “< 0,01 vezel/cm³ in de omgevingslucht” weggelaten voor eenvoudige handelingen?
Wegens de toenemende verwering van de bestaande asbestcementen toepassingen die inmiddels minimaal bijna 30 jaar oud zijn, zal de omgevingsconcentratie van minder dan 0,01 vezel/cm³ in een aantal gevallen niet meer gehaald kunnen worden. Dit neemt niet weg dat het nog altijd verplicht is om alle mogelijke middelen in te zetten om de vrijstelling van asbeststof, dus asbestvezels, zo laag als technisch mogelijk te houden.
Asbestverwijdering: De couveusezak-methode
Wat verstaat men onder "open lucht", betekent dit bijvoorbeeld werken uit te voeren zonder dak boven de werkplaats? Is een afdak waaronder zich een leiding bevindt, "open lucht"? Is een gebouw waar de gevel is verwijderd, "open lucht"?
Voor het verwijderen van isolatie rond leidingen die losgebonden asbest bevat, kan de couveusezak-methode worden toegepast in de open lucht (dus: in buitenlucht, onder de blote hemel) voor zover de gebruiksvoorwaarden, zoals vermeld in artikel VI.3-55 van de codex, worden vervuld. De bedoeling is dat de buitenlucht vrij spel heeft op de plaats van de verwijdering zodat er geen ophoping van vezels kan ontstaan bij incidenten met asbestzakken.
In gesloten ruimten mag de couveusezak-methode enkel worden toegepast indien dezelfde gebruiksvoorwaarden worden vervuld en indien uit de risicoanalyse volgt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de techniek van de hermetisch afgesloten zone.
De hermetisch afgesloten zone
Is het noodzakelijk dat de mensen na 2 uur uit de zone komen (heel de procedure moeten volgen), of kan er in zone een rustpauze worden ingelast en hoelang is deze dan?
Ja: geen enkele werknemer mag langer dan 2 uur ononderbroken in een hermetisch afgesloten zone werken. Men begint te werken binnen de zone vanaf het moment dat men de individuele beschermingsmiddelen draagt.
Onder bepaalde voorwaarden zijn echter uitzonderingen mogelijk. De preventieadviseur-arbeidsarts moet hiervoor dan wel een gunstig advies geven.
Soms wordt er als argument aangehaald dat het in de winter oncomfortabel is voor de werknemers om elke 2 uur een douche te nemen. Daarom willen wij er de aandacht op vestigen dat de douches aan bepaalde comfortregels moeten voldoen (b.v. de temperatuur van de douchecabine 22°C en de temperatuur van het water 36 tot 38°C).
Daarnaast moet er in dit verband altijd een procedure bestaan voor situaties van overmatige warmte of koude.
Kan er uitzonderlijk afgeweken worden van het plaatsen van een materiaalsas en mag het asbestafval bijgevolg in de hermetische zone bewaard worden tot na de vrijgave (visuele inspectie en vrijgavemetingen)?
Er moet, zoals de wetgeving het voorziet, altijd een afzonderlijke materiaalsas voorzien worden indien de techniek van de hermetische zone wordt toegepast (Bijlage VI.3-4 Punt 1.A,5°).
De inspecteurs van TWW kunnen in zeer specifieke gevallen geen gevolg verbinden aan het ontbreken van een materiaalsas, indien het aangetoond kan worden dat het om technische redenen niet mogelijk is om een materiaalsas te plaatsen en wanneer dit uitvoerig geargumenteerd is in het werkplan.
Wanneer in uitzonderlijke situaties het personeelssas toch dienst moet doen als materiaalsas, zal dat ook moeten blijken in de verslagen van de luchtmetingen. Opdat de metingen tijdens de werken representatief zouden zijn, dienen de handelingen waarbij het asbestafval en materiaal via het personeelssas naar binnen of naar buiten wordt gedragen inbegrepen te zijn in de periode waarin de metingen tijdens de werken vallen. Hiervoor zullen concrete afspraken moeten gemaakt worden tussen het erkende labo en de asbestverwijderaar.
In het werkplan moet ook beschreven staan op welke manier de “personeelsstroom” en de “materiaal/afvalstroom” tijdens de werken (strikt) gescheiden wordt.
Het asbestafval mag nooit in de hermetische zone gestapeld blijven op het moment van de visuele inspectie en van de vrijgavemeting.
```

### fps-asbestos-faq p-ce2aa2877a995d2315826527 (cited by lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf)

```text
Wat met de “semi-hermetische” zones? Hoe staat de welzijnsinspectie hier tegenover?
Titel 3 betreffende asbest van boek VI van de codex onderscheidt maar drie technieken voor asbestverwijdering: eenvoudige handelingen, couveusezak of hermetisch afgesloten zone. Het begrip semi-hermetische zone komt hierin niet voor en wordt niet als dusdanig aanvaard.
Indien deze techniek gebruikt wordt als bijkomende collectieve preventiemaatregel (isolering) is dit vanzelfsprekend niet verboden. Maar het mag natuurlijk niet gebruikt worden als rechtvaardiging om onveilige werkmethoden toe te passen of inspecteurs de toegang tot de werkplaats te ontzeggen.
Voor herstel ‑ of onderhoudswerkzaamheden waarbij verwacht wordt dat, ondanks preventieve technische maatregelen, de grenswaarde kan worden overschreden, bepaalt titel 3 dat wanneer de werkzaamheden in een afgesloten ruimte plaatsvinden, deze ruimte luchtdicht moet worden gemaakt en mechanisch moeten worden geventileerd door middel van extractie. Let wel: deze maatregel is echter niet dezelfde als een hermetisch afgesloten zone bij asbestverwijdering: voor deze laatste wordt in titel 3 een uitgebreider en technisch specifieker kader vastgelegd. Natuurlijk kan dit kader ook worden toegepast in het kader van herstel ‑ of onderhoudswerken.
Ondernemingen die asbest verwijderen
Is een Tijdelijke Maatschap tussen 2 of meerdere asbestverwijderaars mogelijk?
Ja: Maar alle ondernemingen die asbestverwijdering doen moeten wel erkend zijn of op de lijst eenvoudige handelingen staan. Als meerdere ondernemingen, erkend en/of opgenomen in de lijst, op eenzelfde werf werkzaam zijn (in om het even welke samenwerkingsvorm), moeten de zones en taken van elke onderneming duidelijk afgebakend zijn. Wanneer meerdere erkende ondernemingen op dezelfde werf actief zijn, moet bovendien elke erkende onderneming een eigen werfleider inzetten.
Kan een sloopbedrijf dat enkel geregistreerd is voor eenvoudige handeling, maar een contract heeft inclusief werken in hermetische zone, deze werken uitgeven in onderaanneming aan een erkende asbestverwijderaar?
Neen, een werkgever-opdrachtgever moet voor de verwijdering van asbest in hermetische zone een beroep doen op een erkende onderneming (art. 6bis van de welzijnswet). Als een erkende onderneming een beroep doet op onderaanneming moet de onderaannemer eveneens een erkende onderneming zijn.
Dienen zelfstandige ondernemingen, waarbij de zelfstandig aannemer, zelf de sloop- en verwijderingswerken van asbest of asbesthoudende materiaal uitvoert, zonder hiervoor beroep te doen op werknemers eveneens te zijn erkend overeenkomstig titel 4 van boek VI van de codex? Idem voor wat het uitvoeren van de eenvoudige handelingen betreft, die door de zelfstandig aannemer zelf worden uitgevoerd zonder hiervoor beroep te doen op werknemers. Dient deze zelfstandig aannemer te zijn opgenomen in de lijst bedoeld in art. VI.4-23?
Het antwoord op deze vraag is ja, in zoverre deze werken betrekking hebben op plaatsen waar werknemers, worden of kunnen worden blootgesteld aan asbest.
Immers voor wat sloop en verwijderingswerken betreft, (waarbij belangrijke hoeveelheden asbest kunnen vrijkomen) stelt artikel 6bis van de welzijnswet in samenhang met artikel VI.3-50 van de Codex dat deze ondernemingen moeten erkend zijn overeenkomstig hoofdstuk I van titel 4 van boek VI en waarbij het toepassingsgebied van titel 3 inzake asbest eveneens van toepassing gemaakt wordt op erkende en op de in de lijst opgenomen ‘ondernemingen’, onafgezien of deze ondernemingen ressorteren onder het reguliere toepassingsgebied van werkgevers, die werknemers tewerkstellen.
Hetzelfde geldt voor ondernemingen die eenvoudige handelingen toepassen: uit art. VI.3-50, tweede lid, en het toepassingsgebied het toepassingsgebied van titel 3 van boek VI volgt dat een zelfstandig verwijderaar die eenvoudige handelingen toepast op de desbetreffende lijst zal moeten zijn opgenomen, wil de zelfstandig aannemer deze werken uitvoeren op plaatsen waar werknemers worden of kunnen worden blootgesteld.
Hierbij is het van belang dat deze mogelijke blootstelling van werknemers, niet alleen betrekking heeft op de werknemers, die zich simultaan op de arbeidsplaats zouden kunnen bevinden op het moment van de verwijderingswerken, doch ook op werknemers die na de verwijderingswerken, werkzaamheden zouden verrichten
Dit gebeurt in uitvoering van artikel 15 van Richtlijn (EU) 2023/2668, dat ondernemingen – ongeacht of zij personeel hebben – verplicht om vóór de start van sloop- of asbestverwijderingswerkzaamheden een vergunning van de bevoegde autoriteit te verkrijgen.
Enkele voorbeelden ter illustratie:
Een zelfstandig verwijderaar, die bij een particulier een asbesthoudend dak verwijdert, waarna eveneens een zelfstandig dakwerker, zonder tussenkomst van personeel, een nieuw dak legt: opname van de zelfstandig verwijderaar eenvoudige handelingen op de lijst is niet verplicht.
De dakwerken werden uitgevoerd door dezelfde zelfstandige verwijderaar, doch bijgestaan door één of meerdere van zijn werknemers: verplichte opname op de lijst en moet zich uiteraard ook strikt aan de bepalingen van titel 3 van boek VI houden.
Diezelfde verwijderaar gaat de stal van een zelfstandige landbouwer zonder personeel in dienst verwijderen, waarna een nieuw dak wordt gelegd, waarvoor beroep gedaan wordt op 3 onderscheiden aannemers voor respectievelijk het dak-, zink- en schrijnwerk, waarbij het werk telkens door ploegen van 2 werknemers worden uitgevoerd: verplichte opname op de lijst.
Hoe kan een zelfstandig asbestverwijderaar zonder personeel weten of er na de werken nog werknemers op de werf zullen komen?
```

### fps-asbestos-faq p-b14af07954ba181225daf47c (context by lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf)

```text
Eerst en vooral: deze vraag is breder dan louter werken met asbest (ze geldt in feite voor alle tijdelijke en mobiele bouwplaatsen): hoe kan een zelfstandige aannemer zonder personeel weten of er nog actoren op de werf komen?
Een goede eerste stap is altijd om aan de opdrachtgever te vragen of de asbestverwijdering deel uitmaakt van een groter project.
Bijvoorbeeld: wanneer een asbesthoudend dak wordt verwijderd, is het logisch dat er daarna een nieuw dak moet worden geplaatst.
De asbestverwijderaar kan dus informeren wie dat nieuwe dak zal plaatsen en of daarbij werknemers worden ingezet. Wanneer alle werken tot één project behoren én er na de asbestverwijdering nog werknemers aanwezig zullen zijn, is Titel 3 van toepassing.
Bovendien, als het zou gaan om sloopwerken van asbest aan een bouwwerk, hebben wij onmiddellijk te maken met een tijdelijke mobiele bouwplaats. Wanneer meerdere aannemers op zo’n bouwplaats actief zijn, tegelijk of na elkaar, moet er een veiligheidscoördinator aangesteld worden, zeker als er werknemers aanwezig zullen zijn. De veiligheidscoördinator zal contact opnemen met de asbestverwijderaar en hem informeren dat er nog werknemers op de werf zullen aanwezig zijn.
Een aannemer die met zijn personeel een nieuw dak komt leggen, zal trouwens ook op de hoogte zijn van de reglementering inzake bouwplaatsen met alle mogelijke risico’s die zich daar kunnen voordoen. Die aannemer zal dan normaal gezien aan de opdrachtgever de vraag stellen wie het dak heeft verwijderd en of er asbest mee gemoeid was.
Dus, de asbestverwijderaar kan zelf de vraag stellen aan de opdrachtgever, bij alle soorten van asbestverwijdering, om zeker te zijn dat er niemand na hem komt of hij kan ervan op de hoogte gebracht worden door een andere partij op de werf.
Het is ook altijd een goede praktijk om de vraag schriftelijk te stellen en het antwoord bij te houden. Dat kan heel eenvoudig via een korte email tijdens de voorbereidingen van de werken. De opdrachtgever kan verklaren dat hij niet van plan is om nog andere werken te laten uitvoeren, of als wel, dat hij niet weet of de volgende aannemer personeel zal meenemen. Hij kan dan ook de contactgegevens van die aannemer doorgeven aan de asbestverwijderaar, dan kan hij zelf bij die persoon informeren .
Wat zijn de termijnen waarbinnen een aanvraag tot erkenning voor asbestverwijdering of een opname in de lijst voor eenvoudige handelingen behandeld worden?
Erkenning : de tijd tussen de indiening van een erkenningsaanvraag en de beslissing om de erkenning al dan niet toe te kennen, bedraagt gemiddeld 3 tot 6 maanden. Deze doorlooptijd is een schatting en hangt af van de volledigheid en complexiteit van de aanvraag.
Opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen : de tijd tussen de indiening van de melding en de opname in de lijst bedraagt gemiddeld enkele dagen.
Deze schattingen van doorlooptijd kan u op de website vinden in de procedures voor erkenning en opname in lijsten.
Opleiding
Hoe kan ik opgenomen worden in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering?
Via het formulier ‘Melding m.b.t. de opname in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering (DOCX, 115.89 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Voor werknemers die enkel “eenvoudige handelingen” uitvoeren is een opleiding van 8 uur voldoende; zijn er ook jaarlijkse bijscholingen? Moeten werknemers uit ander EU-landen eenzelfde opleiding volgen?
Jaarlijkse bijscholing is nodig.
Buitenlandse firma’s die in België werken moeten de Belgische regelgeving respecteren. Hun werknemers moeten dus ook de door de Belgische regelgeving verplichte opleiding volgen.
In het buitenland gevolgde opleidingen met equivalente inhoud zijn toegelaten, mits er een bijkomende opleiding wordt verstrekt over de Belgische reglementering (onder de vorm van een bijscholing).
Het koninklijk besluit van 19 december 2025 legt nieuwe eisen op met betrekking tot opleiding. Moeten mijn werknemers opnieuw een basisopleiding volgen, of – wanneer zij minder dan een jaar geleden een bijscholing hebben gevolgd – opnieuw een bijscholing?
```

### civil-code-book-6-extracontractual-liability-2024 p-8980ce961edfe593de87ba3c (context by lk-a7fba81f-8741-4c54-a1f7-d5ad0d52d921)

```text
Art. 6.15. Aansprakelijkheid van rechtspersonen voor hun bestuursorganen
en de leden ervan
De rechtspersoon van privaat recht is foutloos aansprakelijk voor de schade veroorzaakt door zijn bestuursorganen of door de leden, in rechte of in feite, van die organen aan derden tijdens en naar aanleiding van de uitoefening van hun functie, als gevolg van hun fout of een ander tot aansprakelijkheid leidend feit.
De rechtspersoon van publiek recht is foutloos aansprakelijk voor de schade veroorzaakt door zijn organen of de leden van zijn organen die geen deel uitmaken van zijn personeel aan derden tijdens en naar aanleiding van de uitoefening van hun functie, als gevolg van hun fout of een ander tot aansprakelijkheid leidend feit.
Afdeling 3. - Aansprakelijkheid voor zaken en dieren
```

### civil-code-book-6-extracontractual-liability-2024 p-e252f4dd4786221fdb675de9 (cited by lk-a7fba81f-8741-4c54-a1f7-d5ad0d52d921)

```text
Art. 6.16. Aansprakelijkheid voor gebrekkige zaken
De bewaarder van een zaak is foutloos aansprakelijk voor de schade veroorzaakt door een gebrek van die zaak.
De bewaarder is de persoon die de niet-ondergeschikte macht van leiding en controle heeft over de zaak. De eigenaar wordt vermoed bewaarder van de zaak te zijn, tenzij hij bewijst dat de bewaring bij een ander berust.
Een zaak is gebrekkig wanneer zij door een van haar kenmerken niet de veiligheid biedt die men gerechtigd is te verwachten in de gegeven omstandigheden.
```

### civil-code-book-6-extracontractual-liability-2024 p-7142d40368205f7964594d2a (context by lk-a7fba81f-8741-4c54-a1f7-d5ad0d52d921)

```text
Art. 6.17. Aansprakelijkheid voor dieren
De bewaarder van een dier is foutloos aansprakelijk voor de schade veroorzaakt door dit dier.
De bewaarder is de persoon die de niet-ondergeschikte macht van leiding en controle heeft over het dier. De eigenaar wordt vermoed bewaarder van het dier te zijn, tenzij hij bewijst dat de bewaring bij een ander berust.
HOOFDSTUK 3. - Oorzakelijk verband
Afdeling 1. - Basisregels
```

### civil-code-book-6-extracontractual-liability-2024 p-252f6a2654b7b6b762bb0ba3 (context by lk-a7fba81f-8741-4c54-a1f7-d5ad0d52d921)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2024020718
Naar boven
Naar boven
```

### civil-code-book-6-extracontractual-liability-2024 p-6b3cd3df0a6fc1feb985525f (cited by lk-a7fba81f-8741-4c54-a1f7-d5ad0d52d921)

```text
Titel
2024001600
7 FEBRUARI 2024. - Wet houdende boek 6 "Buitencontractuele aansprakelijkheid" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2024
Nummer: 2024001600
bladzijde: 79393
Dossiernummer: 2024-02-07/18
Inwerkingtreding : 1 januari 2025
Deze tekst heeft de volgende teksten gewijzigd:
1935021450 1960071501 1964070106 1969021803 1976071205 1980022050 2003002035 2012021063 2014011326 2021040269 1967062604 1991009354 2019A41000 1804032153 2007000663 1987022077 1965040806 2022A32058 2002021488 1968031601 2014009316 2014011239 2019A12565 1926072350 2007007077 1867060850 1991021064 2002A21488
```

### civil-code-book-6-extracontractual-liability-2024 p-1a0a1bad4f2307dbb9de23c1 (context by lk-a7fba81f-8741-4c54-a1f7-d5ad0d52d921)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### accidents-at-work-act-1971 p-8130f520262c9c5c9d25bf14 (context by lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14)

```text
----------
(1)<W 2023-11-13/08, art. 2, 103; Inwerkingtreding : 08-12-2023>
```

### accidents-at-work-act-1971 p-a7b22da85c8c694a815bd608 (cited by lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14)

```text
Art. 49ter.<Ingevoegd bij W 2006-07-13/68, art. 55; Inwerkingtreding : 01-01-2009> In afwijking van artikel 49, tweede lid, wordt, wanneer het verzekerd risico als een verzwaard risico beschouwd wordt, de duur die de verzekeringsovereenkomst nog te lopen heeft op 1 januari die volgt op de kennisgeving aan de in artikel 49bis, tweede lid, bedoelde werkgever, van rechtswege gebracht op drie jaar. De stilzwijgende verlenging gebeurt op basis van de initiële duur van de overeenkomst. Indien op 1 januari de werkgever verzekerd is bij een andere verzekeringsonderneming dan die waaraan [1 Fedris]1 kennis gegeven heeft van het verzwaard risico, neemt deze onderneming volgens de door de Koning bepaalde nadere regels de rechten en plichten in verband met het verzwaard risico over.
In afwijking van de [3 [4 artikelen 85, § 1 en 86, § 1]4 van de wet van 4 april 2014 betreffende de verzekeringen]3 kan, vanaf de in artikel 49bis, tweede lid, bedoelde kennisgeving door [1 Fedris]1 en tot het einde van de periode van verlenging van rechtswege, deze overeenkomst niet het voorwerp zijn van een verzet tegen de stilzwijgende verlenging, noch opgezegd worden wegens het zich voordoen van een schadegeval.
Ten minste drie maanden voor het einde van het derde jaar van de verlenging van rechtswege kan de verzekeringsonderneming, overeenkomstig de bij de [3 de artikelen 84 en 85 van de wet van 4 april 2014 betreffende de verzekeringen]3 bepaalde nadere regels, de overeenkomst opzeggen of een herziening van de premievoet voorstellen, zelfs als er tijdens deze periode een nieuwe kennisgeving van een verzwaard risico is geweest.
De verzekeringsonderneming stelt de werkgever in kennis van alle gevolgen die de toepassing van het artikel heeft op zijn contractuele verplichtingen.
[2 Dit artikel is niet van toepassing wanneer een preventie-instituut belast werd met de opvolging van een verzwaard risico voor de werkgevers behorend tot het ressort van een zelfde paritair comité.]2
----------
(1)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
(2)<W 2019-04-07/06, art. 17, 094; Inwerkingtreding : 27-01-2019>
(3)<W 2018-12-21/49, art. 33, 095; Inwerkingtreding : 27-01-2019>
(4)<W 2024-03-21/22, art. 10, 104; Inwerkingtreding : 12-04-2024>
```

### accidents-at-work-act-1971 p-8963b9309a9d6d5923eed8f0 (context by lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14)

```text
Art. 49quater.<Ingevoegd bij W 2006-12-27/32, art. 177; Inwerkingtreding : onbepaald (Inwerkingtreding vernietigd bij het arrest nr. 204.191 van de Raad van State van 21-05-2010 ; zie B.St. 15-06-2010, p. 37404)> De verzekeringsonderneming past haar tarief, dat zij vrij vaststelt, toe op elke verzekerde werkgever met onderscheid van het risico arbeider en bediende en, voor het risico arbeider, in functie van de schadestatistiek en de grootte van de onderneming. De premievoet gaat het tarief tot 30 % te boven voor de risico's die een hoge schadestatistiek vertonen. In geval een risico een verlaagde schadestatistiek vertoont, is de premievoet tot 15 % van het tarief lager. Deze verlaging kan toenemen in functie van de grootte van de onderneming. De Koning bepaalt, bij in Ministerraad overlegd besluit, de nadere toepassingsregels van dit lid en onder meer de grootte van de onderneming uitgedrukt in aantal arbeiders, waarop deze bepalingen van toepassing zijn.
Het [1 beheerscomité voor de arbeidsongevallen]1 evalueert jaarlijks de gevolgen van de toepassing van deze bepalingen op het vlak van de preventie. De Koning bepaalt de nadere toepassingsregels van dit lid.
----------
(1)<KB 2017-11-23/22, art. 104, 090; Inwerkingtreding : 01-01-2017>
```

### accidents-at-work-act-1971 p-25cec757ed9375cc157ed7d7 (context by lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14)

```text
Art. 48ter.<ingevoegd bij W 1996-04-29/32, art. 8, 023; Inwerkingtreding : 01-01-1995> De (verzekeringsonderneming) en [2 Fedris]2 kunnen een rechtsvordering instellen tegen de (verzekeringsonderneming) die de aansprakelijkheid dekt van de eigenaar (, de bestuurder) of van de houder van het motorvoertuig of tegen het Gemeenschappelijk Waarborgfonds [1 bedoeld in artikel 24, § 1, 1°, van de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen,]1 tot beloop van de krachtens artikel 48bis, § 1, gedane uitkeringen, de ermee overeenstemmende kapitalen, alsmede de bedragen en kapitalen bedoeld in de (artikelen (...), 51bis, 51ter en 59quinquies). <KB 1996-12-16/33, art. 6, 024; Inwerkingtreding : 01-01-1997, met uitzonderingen; zie KB 1997-08-08/30> <W 2000-08-12/62, art. 48, 033; Inwerkingtreding : 10-09-2000> <W 2001-01-19/42, art. 3, 034; Inwerkingtreding : 03-03-2001> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
Ze kunnen die vordering instellen op dezelfde wijze als de getroffene of zijn rechthebbenden en worden gesubrogeerd in de rechten die de getroffene of zijn rechthebbenden bij niet-vergoeding overeenkomstig artikel 48bis, § 1, hadden kunnen uitoefenen krachtens artikel 29bis van de wet van 21 november 1989 betreffende de verplichte aansprakelijkheidsverzekering inzake motorrijtuigen.
----------
(1)<W 2016-03-13/07, art. 681, 084; Inwerkingtreding : 23-03-2016; zie ook art. 756>
(2)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
HOOFDSTUK III- De verzekering.
Eerste Afdeling- (Verzekeringsondernemingen). <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
```

### accidents-at-work-act-1971 p-c87e294c8664ceff8cd2f5ce (cited by lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14)

```text
Art. 49.<W 1992-12-30/40, art. 57, 020; Inwerkingtreding : 19-01-1993> (De werkgever is verplicht een arbeidsongevallenverzekering aan te gaan bij een verzekeringsonderneming, die :
1° toegelaten is tot de arbeidsongevallenverzekering of de arbeidsongevallenverzekering mag beoefenen in België door middel van een bijkantoor of in vrije dienstverrichting [1 overeenkomstig de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen]1;
2° voldoet aan alle regels en voorwaarden gesteld door deze wet.) <W 2001-08-10/54, art. 9, 040; Inwerkingtreding : 17-09-2001>
De duur van de verzekeringsovereenkomst mag niet langer zijn dan één jaar; deze duur moet, indien nodig, worden verlengd met de periode die de datum van het ingaan van de overeenkomst scheidt van 1 januari van het jaar dat erop volgt.
Behalve wanneer één der partijen zich er tegen verzet door een aangetekende brief die tenminste drie maanden vóór de vervaldag van de overeenkomst ter post is afgegeven, wordt deze stilzwijgend verlengd voor opeenvolgende periodes van een jaar. (Deze bepaling is niet van toepassing op de verzekeringsovereenkomsten waarvan de duur korter is dan één jaar.) <W 1998-02-22/43, art. 7, 027; Inwerkingtreding : 13-03-1998>
(Met wederzijds akkoord van de werkgever en de verzekeringsonderneming kan de duur van één jaar bedoeld in het tweede en derde lid, vastgesteld worden op drie jaar.) <W 2006-12-27/32, art. 176, 053; Inwerkingtreding : 01-01-2009>
De Koning bepaalt de voorwaarden, de wijze en de termijnen waarop aan de verzekeringsovereenkomst een einde wordt gemaakt.
In de gevallen waarin de (verzekeringsonderneming) zich het recht voorbehoudt de overeenkomst na het zich voordoen van een schadegeval op te zeggen, beschikt de verzekeringnemer over hetzelfde recht. Deze bepaling is niet van toepassing op de verzekeringsovereenkomsten met een duur van drie jaar gesloten met (ondernemingen waarvan het jaargemiddelde van het personeelsbestand meer dan honderd bedraagt of die een loonvolume laten verzekeren van meer dan honderd maal het maximum basisjaarloon bedoeld bij artikel 39.) <W 1998-02-22/43, art. 8, 027; Inwerkingtreding : 13-03-1998> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
De (verzekeringsonderneming) dekt alle bij de artikelen 7 en 8 vastgestelde risico's voor alle werknemers in dienst van een werkgever en voor alle werkzaamheden waarvoor zij door die werkgever zijn tewerkgesteld. <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
(De werkgever behoudt echter de mogelijkheid om het personeel van verschillende exploitatiezetels en om al het huispersoneel in zijn dienst te verzekeren bij afzonderlijke (verzekeringsondernemingen).) <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001> <W 2001-07-19/38, art. 10, 037; Inwerkingtreding : 01-01-2003>
(De werkgever die tevens arbeidsongevallen verzekert, dient de verplichte ongevallenverzekering voor zijn werknemers af te sluiten bij een (verzekeringsonderneming) met wie hij juridisch of commercieel geen enkele binding heeft.) <W 1998-02-22/43, art. 9, 026; Inwerkingtreding : 01-01-1998> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
----------
(1)<W 2016-03-13/07, art. 682, 084; Inwerkingtreding : 23-03-2016; zie ook art. 756>
```

### accidents-at-work-act-1971 p-7e3a03a2cce2cae62d70cb4a (context by lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14)

```text
Art. 49bis.[1 § 1. Wanneer, met uitsluiting van het risico voor de ongevallen op de weg naar of van het werk en de ongevallen overkomen aan de personen bedoeld in artikel 17 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gedurende de observatieperiode de frequentie en de ernst van de ongevallen de grens overschrijden, wordt het verzekerd risico als een onevenredig verzwaard risico beschouwd, hierna "verzwaard risico" genoemd.
§ 2. Fedris stelt het verzwaarde risico vast en brengt dit ter kennis van de betrokken preventiedienst.
De betrokken preventiedienst is de preventiedienst van de betrokken verzekeringsonderneming, tenzij, na akkoord van het beheerscomité voor de arbeidsongevallen, een preventie-instituut hiermee belast werd voor de werkgevers die op grond van hun hoofdactiviteit behoren tot het ressort van eenzelfde paritair comité, zoals bedoeld in de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De preventiedienst of Fedris als een preventie-instituut werd aangesteld brengt dit ter kennis van de werkgever.
Wanneer een preventie-instituut werd aangesteld, int Fedris ambtshalve en onverwijld ten laste van deze werkgever een forfaitaire preventie-contributie. Indien er geen preventie-instituut werd aangesteld, int de verzekeringsonderneming onverwijld en zonder tussenpersoon deze contributie.
Indien Fedris belast wordt met de inning van de forfaitaire contributie betaalt het met dit bedrag de acties ter preventie van arbeidsongevallen bij de betrokken werkgevers bepaald in § 3, tweede lid.
§ 3. De werkgever die de forfaitaire preventiecontributie niet gestort heeft voor 1 februari van het jaar dat volgt op de vaststelling, is een opslag, die niet meer dan 10 % van het verschuldigd bedrag mag bedragen, en een verwijlintrest, gelijk aan de wettelijke rentevoet, verschuldigd.
De preventiedienst wendt de forfaitaire preventiecontributie aan voor de voorkoming van arbeidsongevallen bij de betrokken werkgever.
§ 4. De preventiedienst brengt bij Fedris verslag uit over de voorgestelde preventiemaatregelen alsook over de naleving door de betrokken werkgever van de genoemde maatregelen en over zijn medewerking. Een verslag hierover wordt voorgelegd aan het beheerscomité voor de arbeidsongevallen na advies van het Technisch comité voor de preventie. Fedris stelt de informatie ter beschikking van de Algemene Directie Toezicht op het Welzijn op het Werk van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
§ 5. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, op voordracht van de ministers die de arbeidsongevallen en de verzekeringsovereenkomsten onder hun bevoegdheid hebben:
1° de in de eerste paragraaf bedoelde frequentie, ernst, grens, die niet minder mag bedragen dan tweemaal de gemiddelde ernst en frequentie, en duur van de observatieperiode;
2° de berekening, de periode van aanrekening en de wijze van toepassing van de forfaitaire preventiecontributie, die niet minder mag bedragen dan 3.000 euro en niet meer dan 15.000 euro. Deze bedragen worden gekoppeld aan de schommelingen van het indexcijfer van de consumptieprijzen op de door de Koning bepaalde wijze;
3° voor welke ondernemingen, rekening houdend met een minimum aantal arbeidsongevallen die overkomen zijn tijdens de observatieperiode, de forfaitaire preventiecontributie kan geïnd worden;
4° de nadere regels voor de vaststelling en de kennisgeving aan de preventiedienst door Fedris, alsook voor de wijze van rapportering aan Fedris;
5° de nadere regels voor de kennisgeving van het verzwaard risico aan de werkgever;
6° de nadere regels van kennisgeving van de voorgestelde preventiemaatregelen aan de werkgever, de interne of de externe preventieadviseurs en, naargelang van het geval, het comité voor preventie en bescherming op het werk, de syndicale afvaardiging of de werknemers zoals bedoeld in hoofdstuk VIII van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
7° het bedrag en de toepassingsvoorwaarden van de in paragraaf 3 bedoelde opslag;
8° de nadere regels voor de toepassing van dit artikel in geval van tewerkstelling van uitzendkrachten;
9° de voorwaarden en modaliteiten volgens dewelke een bezwaar kan ingediend worden bij het beheerscomité voor de arbeidsongevallen alsook de voorwaarden volgens dewelke dit bezwaar de inning van de forfaitaire preventiecontributie schorst;
10° de voorwaarden waaronder een preventie-instituut kan aangesteld worden voor de werkgevers behorend tot het ressort van eenzelfde paritair comité.]1
```

### civil-code-1804-contracts-part p-f5a1cbd5de4c265b3112fa72 (context by lk-bfde2f09-b798-408c-8e1f-4b4e77138f17)

```text
Art. 1649. Deze vordering kan niet worden ingesteld wat betreft verkopingen die op rechterlijk gezag geschieden.
Afdeling IV. Bepalingen met betrekking tot de verkopen aan consumenten. <Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005>
```

### civil-code-1804-contracts-part p-408a2115709d8832aecb3210 (cited by lk-bfde2f09-b798-408c-8e1f-4b4e77138f17)

```text
Art. 1649bis.[1 � 1er. Voor de toepassing van deze afdeling wordt verstaan onder:
1� "consument": iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit;
2� "verkoper": iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit;
3� "producent": een fabrikant van een consumptiegoed, een invoerder van een consumptiegoed naar de Unie, of elke andere persoon die zich als producent voordoet door zijn naam, handelsmerk of enig ander onderscheidend teken op het consumptiegoed aan te brengen;
4� "consumptiegoed":
a) elke roerende lichamelijke zaak; water, gas en elektriciteit zijn consumptiegoederen in de zin van deze afdeling wanneer zij gereed zijn gemaakt voor verkoop in een beperkt volume of in een bepaalde hoeveelheid;
b) elk goed met digitale elementen, zijnde elke roerende lichamelijke zaak waarin digitale inhoud of digitale diensten zijn verwerkt of die daarmee onderling verbonden is, op zodanige wijze dat het ontbreken van die digitale inhoud of die digitale dienst ertoe zou leiden dat het consumptiegoed zijn functies niet kan vervullen;
[2 c) elk dier;]2
5� "digitale inhoud": gegevens die in digitale vorm worden geproduceerd en geleverd;
6� "digitale dienst":
a) een dienst die de consument in staat stelt gegevens in digitale vorm te cre�ren, te verwerken of op te slaan, of toegang tot die gegevens te krijgen, of
b) een dienst die voorziet in de mogelijkheid tot het delen van gegevens in digitale vorm die door de consument of door andere gebruikers van die dienst worden ge�pload of gecre�erd of die elke andere interactie met deze gegevens mogelijk maakt;
7� "compatibiliteit": het vermogen van de consumptiegoederen om te draaien op hardware of software die doorgaans voor consumptiegoederen van hetzelfde type worden gebruikt, zonder dat die goederen, hardware of software moeten worden omgezet;
8� "functionaliteit": het vermogen van de consumptiegoederen om hun functies te vervullen met betrekking tot het doel ervan;
9� "interoperabiliteit": het vermogen van de consumptiegoederen om te functioneren met hardware of software die verschilt van die welke waarmee consumptiegoederen van hetzelfde type gewoonlijk worden gebruikt;
10� "duurzame gegevensdrager": ieder hulpmiddel dat de consument of de verkoper in staat stelt om persoonlijk aan hem gerichte informatie op te slaan op een wijze die deze informatie toegankelijk maakt voor toekomstig gebruik gedurende een periode die past bij het doel waarvoor de informatie is bestemd, en die een ongewijzigde weergave van de opgeslagen informatie mogelijk maakt;
11� "commerci�le garantie": iedere verbintenis van de verkoper of een producent, ook de "garant" genoemd, om boven hetgeen hij wettelijk verplicht is uit hoofde van het recht op conformiteit, aan de consument de betaalde prijs terug te betalen of het consumptiegoed op enigerlei wijze te vervangen, herstellen of onderhouden, wanneer dit niet voldoet aan de specificaties of aan enige andere vereisten die geen verband houden met de conformiteit, die vermeld zijn in de garantieverklaring of in de desbetreffende reclameboodschappen ten tijde van of v��r de sluiting van de overeenkomst;
12� "duurzaamheid": de geschiktheid van het consumptiegoed om zijn vereiste functies en prestaties bij normaal gebruik te behouden;
13� "kosteloos": vrij van de noodzakelijke kosten die zijn gemaakt om het consumptiegoed conform te maken, met name de kosten van verzending, vervoer, werkuren of materiaal [2 , waaronder, indien het consumptiegoed een dier is, medicatie]2;
[2 14� "dier": meercellig levend organisme dat in staat is om te bewegen en te reageren op zijn omgeving door middel van zintuigen en dat niet bestemd is voor humane consumptie, noch dient als aas of dierenvoer;
```

### civil-code-1804-contracts-part p-9e3c6add11779a780a5daded (cited by lk-bfde2f09-b798-408c-8e1f-4b4e77138f17)

```text
15� "genezing": een vorm van herstelling die de tussenkomst van een dierenarts vergt.]2
� 2. Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper.
Zij is eveneens van toepassing op digitale inhoud of digitale diensten die zijn verwerkt in of onderling verbonden met consumptiegoederen in de zin van paragraaf 1, 4�, b), en die worden meegeleverd met de consumptiegoederen op grond van een koopovereenkomst, ongeacht of die digitale inhoud of de digitale dienst wordt geleverd door de verkoper of een derde. Bij twijfel of de levering van verwerkte of onderling verbonden digitale inhoud of een verwerkte of onderling verbonden digitale dienst deel uitmaakt van de koopovereenkomst, wordt de digitale inhoud of digitale dienst geacht onder de koopovereenkomst te vallen.
Voor de toepassing van deze afdeling worden overeenkomsten tot levering van te vervaardigen of voort te brengen consumptiegoederen eveneens als koopovereenkomsten beschouwd.
[2 Voor de toepassing van deze afdeling worden overeenkomsten tot levering van ten tijde van het sluiten van de overeenkomst nog niet geboren dieren eveneens als overeenkomsten voor de verkoop van dieren beschouwd.]2
� 3. Deze afdeling is niet van toepassing op:
1� overeenkomsten voor het leveren van digitale inhoud of digitale diensten onder voorbehoud van paragraaf 2, tweede lid;
2� materi�le gegevensdragers die uitsluitend als drager van digitale inhoud dienen;
3� goederen die executoriaal of anderszins gerechtelijk worden verkocht;
4� [2 ...]2]1
----------
(1)<W 2022-03-20/05, art. 3, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 1, 032; Inwerkingtreding : 01-05-2024>
```

### civil-code-1804-contracts-part p-19f3f6fe0c2ccca62234416a (context by lk-bfde2f09-b798-408c-8e1f-4b4e77138f17)

```text
Art. 1649ter.[1 � 1. Voor de toepassing van artikel 1604, eerste lid, wordt het door de verkoper aan de consument geleverde consumptiegoed geacht slechts in overeenstemming met de koopovereenkomst te zijn indien het voldoet aan de in de [2 paragrafen 2 tot 9]2 gestelde eisen.
� 2. Voor conformiteit met de koopovereenkomst, moet het consumptiegoed voldoen aan de subjectieve conformiteitsvereisten die in de koopovereenkomst zijn vastgesteld, met andere woorden, moet het met name, voor zover van toepassing:
1� wat betreft de beschrijving, het type, de hoeveelheid en kwaliteit, functionaliteit, compatibiliteit, interoperabiliteit en andere kenmerken, [2 waaronder, indien het consumptiegoed een dier is, de leeftijd, het geslacht, het ras en de herkomst van het dier,]2 voldoen aan de koopovereenkomst;
2� geschikt zijn voor elk bijzonder door de consument gewenst gebruik dat de consument aan de verkoper uiterlijk bij de sluiting van de koopovereenkomst heeft meegedeeld en dat de verkoper heeft aanvaard;
3� worden geleverd samen met alle toebehoren en instructies, met inbegrip van installatie-instructies, als bepaald in de koopovereenkomst, en
4� van updates worden voorzien als bepaald in de koopovereenkomst.
� 3. Naast het voldoen aan subjectieve conformiteitsvereisten die overeenkomstig paragraaf 2 in de koopovereenkomst zijn vastgesteld, moet het consumptiegoed voldoen aan de volgende objectieve conformiteitsvereisten:
1� geschikt zijn voor de doeleinden waarvoor consumptiegoederen van hetzelfde type gewoonlijk zouden worden gebruikt, [2 of, indien het consumptiegoed een dier is, geschikt zijn voor de doeleinden waarvoor dieren van dezelfde soort gewoonlijk zouden dienen,]2 rekening houdend, in voorkomend geval, met bestaand Unie- en nationaal recht, bestaande technische normen, of, bij ontstentenis van zulke technische normen, toepasselijke sectorspecifieke gedragscodes;
2� in voorkomend geval, beschikken over de kwaliteit van en beantwoorden aan de beschrijving van een monster of model, dat de verkoper aan de consument v��r de sluiting van de overeenkomst ter beschikking heeft gesteld;
3� in voorkomend geval, samen met de toebehoren, waaronder verpakking, installatie-instructies of andere instructies, [2 waaronder, indien het consumptiegoed een dier is, instructies met betrekking tot eventuele verdere vaccinaties, de leefruimte, voeding en verzorging van het dier,]2 die de consument redelijkerwijs mag verwachten, worden geleverd, en
4� de hoeveelheid hebben en de kwaliteiten en andere kenmerken bezitten, onder meer met betrekking tot duurzaamheid, functionaliteit, compatibiliteit en beveiliging die voor hetzelfde type consumptiegoederen normaal zijn en die de consument redelijkerwijs mag verwachten, gelet op de aard van de consumptiegoederen en rekening houdend met publieke mededelingen die zijn gedaan door of namens de verkoper of andere personen in eerdere schakels van de overeenkomstenketen, waaronder de producent, in het bijzonder in reclameboodschappen of op de etikettering [2 , of, indien het consumptiegoed een dier is, de kwaliteiten en andere kenmerken bezitten, waaronder de afwezigheid van infectieziektes en aangeboren afwijkingen en, in voorkomend geval, de aanwezigheid van de door of krachtens de wet vereiste vaccinaties, die voor diezelfde soort dieren normaal zijn en die de consument redelijkerwijs mag verwachten gelet op de leeftijd, het geslacht, het ras en de herkomst van het dier]2.
� 4. De verkoper is niet gebonden door de in paragraaf 3, 4�, bedoelde publieke mededelingen indien hij aantoont dat:
1� de bedoelde mededeling hem niet bekend was en hem redelijkerwijs niet bekend kon zijn;
2� de publieke mededeling ten tijde van de sluiting van de koopovereenkomst op dezelfde of vergelijkbare wijze was gerectificeerd als waarop ze was afgelegd, of
3� de beslissing tot aankoop van het consumptiegoed niet door de publieke mededeling be�nvloed kon zijn.
� 5. In het geval van een goed met digitale elementen, zorgt de verkoper ervoor dat de updates, waaronder beveiligingsupdates, die nodig zijn om de conformiteit van het goed te behouden, aan de consument worden gemeld en geleverd, gedurende de periode:
1� die de consument redelijkerwijs kan verwachten, gezien de aard en het doel van de goederen en de digitale elementen, en rekening houdend met de omstandigheden en de aard van de overeenkomst, wanneer de koopovereenkomst voorziet in ��n enkele levering van de digitale inhoud of digitale dienst, of
2� die in artikel 1649quater, � 1, tweede lid, is bepaald, indien de koopovereenkomst voorziet in een continue levering van de digitale inhoud of de digitale dienst gedurende een periode.
� 6. Wanneer de consument verzuimt de overeenkomstig paragraaf 5 verstrekte updates binnen een redelijke termijn te installeren, is de verkoper niet aansprakelijk voor een conformiteitsgebrek als dat uitsluitend het gevolg is van de afwezigheid van de betrokken update, mits:
1� de verkoper de consument in kennis heeft gesteld van de beschikbaarheid van de update en de gevolgen indien de consument die niet installeert, en
```

### civil-code-1804-contracts-part p-21fd11cd0aef059717939bdf (context by lk-bfde2f09-b798-408c-8e1f-4b4e77138f17)

```text
2� het niet of verkeerd installeren door de consument van de update niet te wijten was aan tekortkomingen in de aan de consument verstrekte installatie-instructies.
� 7. Er is geen sprake van een conformiteitsgebrek in de zin van de paragrafen 3 of 5 wanneer de consument ten tijde van de sluiting van de koopovereenkomst er uitdrukkelijk van in kennis werd gesteld dat een specifiek kenmerk van het consumptiegoed afweek van de in die paragrafen gestelde objectieve conformiteitsvereisten, en de consument die afwijking bij de sluiting van de koopovereenkomst uitdrukkelijk en afzonderlijk heeft aanvaard.
� 8. Elk gebrek dat het gevolg is van een verkeerde installatie van het consumptiegoed, wordt beschouwd als een conformiteitsgebrek, wanneer:
1� de installatie van het goed deel uitmaakt van de koopovereenkomst en is uitgevoerd door de verkoper of onder diens verantwoordelijkheid, of
2� de installatie, die bestemd was om te worden uitgevoerd door de consument, door hem werd gedaan en de verkeerde installatie te wijten was aan tekortkomingen in de installatie-instructies die werden verstrekt door de verkoper, of, in geval van een goed met digitale elementen, door de verkoper of de leverancier van de digitale inhoud of digitale dienst.]1
[2 � 9. Indien het consumptiegoed een dier is, wordt elk gebrek dat het gevolg is van verkeerde instructies, verstrekt door de verkoper, met betrekking tot eventuele verdere vaccinaties, de leefruimte, voeding en verzorging van het dier, beschouwd als een conformiteitsgebrek.]2
----------
(1)<W 2022-03-20/05, art. 4, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 3, 032; Inwerkingtreding : 01-05-2024>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b87e002cae1eb9a70fd6deaf (context by lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a, lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f)

```text
Art. VI.4-19.-. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° de techniek van de eenvoudige handelingen: de techniek bedoeld in artikel VI.3-54;
2° soorten asbesthoudende materialen en hun toepassingen: soorten asbesthoudende materialen en hun toepassingen, bedoeld in de niet-limitatieve lijst in bijlage VI.4-3.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-bff5897e507dfd6fa1418f99 (cited by lk-cc437424-1686-4550-a92c-70dab1f9bca0)

```text
Art. 32. In boek VI, titel 3 van dezelfde codex, wordt afdeling 6 vervangen als volgt:
"Afdeling 6. Specifieke opleiding voor werknemers belast met het slopen en verwijderen van asbest of asbesthoudende materialen
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-4add2a5c85062e2ecb789bd9 (cited by lk-cc437424-1686-4550-a92c-70dab1f9bca0)

```text
Art. VI.3-67.-. § 1. Alle werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, met inbegrip van werfleiders, volgen de basisopleiding bedoeld in deze afdeling vooraleer deze werkzaamheden aan te vatten.
Zij volgen eveneens een jaarlijkse bijscholing. Werknemers die de jaarlijkse bijscholing niet hebben gevolgd, mogen deze werkzaamheden niet langer uitvoeren tot zij opnieuw de basisopleiding gevolgd hebben.
§ 2. Voor het verstrekken van de basisopleiding en de bijscholing doet de werkgever een beroep op een externe organisator die vermeld is op de "lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering" bedoeld in artikel VI.3-71.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-3eb57eb022d1dd81993d1579 (context by lk-cc437424-1686-4550-a92c-70dab1f9bca0)

```text
Art. 31. In artikel VI.3-62, tweede lid, van dezelfde codex worden de woorden "erkende laboratorium of de erkende laboratoria" vervangen door de woorden "laboratorium of de laboratoria bedoeld in artikel VI.3-18".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-e0bf6f260a7f18ad7fa226e8 (context by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Art. 10. In artikel VI.3-11, § 2 van dezelfde codex wordt het tweede lid vervangen als volgt:
"Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal. Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-2a4aa099f1421c59fd6fd07b (cited by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Art. 11. In artikel VI.3-14 van dezelfde codex wordt het derde lid vervangen als volgt:
"In afwijking van het eerste en tweede lid mogen werktuigen die bij gebruik fijne deeltjes vormen uitsluitend gebruikt worden voor de verwijdering van asbesthoudende toepassingen zoals bedoeld in hoofdstuk X, afdeling 5 van deze titel indien de volgende voorwaarden vervuld zijn:
1° het werktuig is uitgerust met geïntegreerde afzuiging met absoluutfilter, aangebracht door de fabrikant, die de verspreiding van vezels maximaal beperkt;
2° de gebruiksaanwijzing van de fabrikant wordt gevolgd;
3° uit de risicoanalyse blijkt dat het gebruik van dit gereedschap een betere bescherming van de werknemers garandeert dan elk ander werktuig;
4° de afwijking en de omstandige motivering ervan zijn opgenomen in de melding bedoeld in art. VI.3-27.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-2f41f5821c2721574073d81c (context by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Art. 12. In artikel VI.3-17 van dezelfde codex wordt het tweede lid vervangen als volgt:
"Deze metingen worden vooraf gepland en regelmatig uitgevoerd tijdens elke specifieke operationele fase.".
```

### wellbeing-at-work-code-2017 p-f7374c7f111037c04ec86788 (context by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Art. VI.3-13. Onder voorbehoud van de toepassing van de bepalingen van bijlage XVII van Verordening (EG) nr. 1907/2006 en van het koninklijk besluit van 23 oktober 2001 zijn de activiteiten die de werknemers aan asbestvezels blootstellen bij de winning van asbest, de vervaardiging en de verwerking van asbestproducten, dan wel de vervaardiging en de verwerking van producten die doelbewust toegevoegde asbest bevatten, verboden.
In afwijking van het eerste lid zijn het behandelen en storten van materialen die afkomstig zijn van sloop- en asbestverwijderingswerken toegelaten.
```

### wellbeing-at-work-code-2017 p-a951546ba7c47a5e220f9a98 (cited by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Art. VI.3-14.Het gebruik van mechanische werktuigen met grote snelheid, hogewaterdrukreinigers, luchtcompressoren, schuurschijven, en slijpmachines voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal of bekleed met asbesthoudend materiaal, of voor het verwijderen van asbest, is verboden.
Het gebruik van droge straalmiddelen voor dezelfde werkzaamheden is eveneens verboden.
[1 In afwijking van het eerste en tweede lid mogen werktuigen die bij gebruik fijne deeltjes vormen uitsluitend gebruikt worden voor de verwijdering van asbesthoudende toepassingen zoals bedoeld in hoofdstuk X, afdeling 5 van deze titel indien de volgende voorwaarden vervuld zijn:
1� het werktuig is uitgerust met ge�ntegreerde afzuiging met absoluutfilter, aangebracht door de fabrikant, die de verspreiding van vezels maximaal beperkt;
2� de gebruiksaanwijzing van de fabrikant wordt gevolgd;
3� uit de risicoanalyse blijkt dat het gebruik van dit gereedschap een betere bescherming van de werknemers garandeert dan elk ander werktuig;
4� de afwijking en de omstandige motivering ervan zijn opgenomen in de melding bedoeld in art. VI.3-27.]1
----------
(1)<KB 2025-12-19/29, art. 11, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK V. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-0a5742afa6b430aa41ef3eab (context by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Art. VI.3-15. Bij alle werkzaamheden waarbij het gevaar van blootstelling aan asbest kan bestaan, wordt het risico beoordeeld, ten einde de aard, de mate en de duur van de blootstelling van de werknemers aan asbest vast te stellen.
Deze risicoanalyse wordt uitgevoerd volgens de bepalingen van artikel VI.2-3.
```

### wellbeing-at-work-code-2017 p-35d2f33ec5602d6707e47a30 (context by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Art. VI.3-59.[1 Tijdens het werken met couveusezakken voert het laboratorium bedoeld in artikel VI.3-18 per achturige werkdag minstens ��n representatieve persoonlijke meting per representatieve blootstellingsgroep en minstens ��n omgevingsmeting uit.]1
De werkgever bepaalt vooraf welke maatregelen zullen genomen worden wanneer het resultaat van de meting van de concentratie aan asbestvezels in de omgevingslucht hoger is dan [1 ��n tiende van de grenswaarde]1.
Indien een overschrijding van deze concentratie wordt vastgesteld, wordt de met het toezicht belaste ambtenaar hiervan op de hoogte gesteld evenals van de meetresultaten en de maatregelen die door de werkgever werden genomen.
----------
(1)<KB 2025-12-19/29, art. 29, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-296fdba47166381747822a1e (cited by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Art. VI.3-60. De werkgever stelt, v��r de uitvoering van de werken, de maatregelen vast die zullen genomen worden in noodsituaties.
Het is verboden de werken aan te vatten of verder te zetten wanneer vastgesteld wordt dat niet voldaan is aan de voorwaarden zoals bedoeld in artikel VI.3-55, � 1.
Afdeling 5. - De hermetisch afgesloten zone
```

### wellbeing-at-work-code-2017 p-59ab263d900a790e2990faf5 (context by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Art. VI.3-61.[1 � 1.]1 Alle sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen die niet voorzien zijn in de afdelingen 3 en 4 van dit hoofdstuk, worden uitgevoerd volgens de methode van de hermetisch afgesloten zone.
Hiertoe neemt de werkgever preventiemaatregelen met betrekking tot de werkzone, waarvan de inhoud is bepaald in bijlage VI.3-4, 1.A.
[1 � 2. In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is.
In dat geval legt de werkgever die de sloop- en verwijderingswerken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW [2 ...]2:
1� de motivering waarom de opstelling van een hermetische zone technisch niet haalbaar is;
2� een beschrijving van de andere methode die hij zal toepassen en een motivering die aantoont dat deze andere methode minstens een equivalent beschermingsniveau garandeert;
3� een werkplan.
[2 Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd.]2]1
[2 � 3. Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen, eveneens in het werkplan vermeld.]2
----------
(1)<KB 2023-02-12/02, art. 11, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### breyne-act-1971 p-1cc5e41917dfb4da8ba2740f (context by lk-f20d15c1-325d-4ce2-960e-08ce52ca636f)

```text
Art. 6. De artikelen 1792 en 2270 van het Burgerlijk Wetboek zijn eveneens op de verkoper toepasselijk.
De vrijwaring van de verkoper krachtens het voorgaande lid geldt mede ten aanzien van de achtereenvolgende eigenaars van het huis of appartement. De rechtsvordering kan echter enkel tegen de oorspronkelijke verkoper worden ingesteld.
Wanneer een appartement van een collectief gebouw verkocht is v��r de voltooiing, valt de aansprakelijkheid van de verkoper voor de gemeenschappelijke gedeelten van de na voltooiing verkochte appartementen eveneens onder de toepassing van dit artikel.
```

### breyne-act-1971 p-f94fe6b290f994a59390da77 (cited by lk-f20d15c1-325d-4ce2-960e-08ce52ca636f)

```text
Art. 7. De overeenkomsten bedoeld in artikel 1 alsmede de beloften voor zodanige overeenkomsten moeten :
a) de identiteit van de eigenaar van de grond en van de bestaande opstallen vermelden;
b) de datum van uitgifte van de bouwvergunning en de voorwaarden van die vergunning vermelden (of de overeenkomst omtrent de opschortende voorwaarde van het bekomen van een bouwvergunning; in dit laatste geval dient de aanvrager van de bouwvergunning zich ertoe te verbinden zijn medecontractant in het bezit te stellen van een voor eensluidend verklaard afschrift van deze vergunning en van de voorwaarden ervan, binnen de maand na de ontvangst van kennisgeving van de beslissing nopens de bouwaanvraag;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
(bbis) (vermelden of de koper of opdrachtgever de overeenkomst al dan niet afhankelijk maakt van de opschortende voorwaarde van het bekomen van een financiering voor een minimaal vastgesteld bedrag aan te bepalen voorwaarden; deze opschortende voorwaarde kan nooit langer gelden dan drie maanden, te rekenen vanaf de datum van afsluiting van de overeenkomst;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
c) de nauwkeurige beschrijving inhouden van de privatieve en van de gemeenschappelijke gedeelten die het voorwerp uitmaken van de overeenkomst;
d) (als bijlage, de nauwkeurige plannen en gedetailleerde bestekken omvatten van de werken waarop de overeenkomst betrekking heeft. De wijze waarop en de materialen waarmee deze werken zullen worden uitgevoerd moeten uitdrukkelijk vermeld worden en eventueel of en onder welke voorwaarden hiervan kan worden afgeweken. Deze plannen en bestekken dienen ondertekend te zijn door een tot de uitoefening van dat beroep in Belgi� toegelaten architect en, indien het een appartement betreft, dient een afschrift van de in authentieke vorm opgemaakte basisakte en van het reglement van mede�igendom toegevoegd te worden;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
De afwezigheid van deze bijlagen in de authentieke akte kan gedekt worden door de verklaring van de notaris, in deze akte, dat deze documenten in het bezit van de partijen zijn;
e) (de totale prijs van het huis of van het appartement of, in het desbetreffende geval, de totale prijs van de verbouwing of de uitbreiding) alsmede de wijze van betaling opgeven; vermelden dat de prijs kan worden herzien; (Deze prijs omvat alle werken die nodig zijn voor de normale bewoonbaarheid;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
(ebis) het bestaan vermelden van de gewestelijke overheidstegemoetkomingen inzake huisvesting en als bijlage van de overeenkomst de desbetreffende basisvoorwaarden meedelen;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
f) de aanvangsdatum van de werken, de uitvoerings- of leveringstermijn en de schadevergoedingen wegens vertraging in de uitvoering of levering vermelden; deze vergoedingen moeten minstens met een normale huurprijs (van het afgewerkte goed waarop de overeenkomst betrekking heeft) overeenstemmen; <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
g) de wijze bepalen waarop de oplevering geschiedt;
h) de erkenning van partijen bevatten dat zij sedert vijftien dagen kennis hebben van de in dit artikel vermelde gegevens en stukken.
De Koning kan de minimumvoorwaarden bepalen waaraan de bepalingen van dit artikel moeten beantwoorden.
(De overeenkomst vermeldt in ieder geval in een afzonderlijk lid, in andere en vette lettertekens, dat de koper of opdrachtgever het recht heeft de nietigheid van de overeenkomst of de nietigheid van een met de wet strijdig beding in te roepen bij niet-nakoming van de bepalingen van of krachtens de artikelen 7 en 12, waarvan de tekst integraal in de overeenkomst moet worden opgenomen.) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
```

### breyne-act-1971 p-6ac752381d367e4d1758e586 (context by lk-f20d15c1-325d-4ce2-960e-08ce52ca636f)

```text
Art. 8. De prijs waarvan sprake is in artikel 7, e, is de prijs op de dag van de ondertekening van de overeenkomst.
De Koning bepaalt de modaliteiten van de herziening van de prijs.
```

