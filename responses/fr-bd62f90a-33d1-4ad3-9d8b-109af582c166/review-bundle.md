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
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 5b77f567d365536751b2f82987f8dd9d89538afe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 5b77f567d365536751b2f82987f8dd9d89538afe"
 }
]
```

## lk-017923ae-3e37-4479-a166-ff289ba72610

- inputSha256: `68ca06118b80b345ecbea2fdfee740c660b0a0f1fe79bd1fcd34d650b12184b2`
- dependencyDigests: `{}`
- passages: brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (context), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (cited), brussels-lez-amendment-2026-09-17/p-cdb9a7a89c863aafbc12b6ca (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-017923ae-3e37-4479-a166-ff289ba72610","kind":"amendment","title":"Brussels LEZ article 7 terminology amended in Dutch and French","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-f678d05191f5f7381ef98ead","quote":"1� in de Franse versie worden de woorden \"du Service public r�gional\" vervangen door de woorden \"de\";\n2� in de Nederlandse versie worden de woorden \"Gewestelijke Overheidsdienst\" opgeheven."},{"id":"e2","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten"},{"id":"e3","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financi�n"},{"id":"e4","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"of bij ontstentenis van dergelijke beslissing, op 1 januari 2027"}],"actor":{"text":"Authority referenced by the second paragraph of article 7 of the LEZ decree.","evidenceIds":["e1"]},"action":{"text":"In French replace the words 'du Service public régional' by 'de'; in Dutch delete 'Gewestelijke Overheidsdienst'.","evidenceIds":["e1"]},"timing":[{"text":"Effective on the minister-determined integration date or, absent such a decision, 1 January 2027; article 30 is not among the listed exceptions.","evidenceIds":["e2","e3","e4"]}],"limitations":["The archived HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor. Evidence quotes retain the exact extracted characters (confirmed in the successful main structured-document artifact); consult the original with its declared encoding before independent review. This is an extraction limitation, not a change to the legal wording.","Research package rq-5078890bfafd9b292dd947d2e28a45b5; archived Brussels decree of 17 September 2026, NUMAC 2026007333, published 30 November 2026. Relevant operative articles 29–30 are contextual passages beyond the assigned signals; article 48 is an assigned passage.","The precise effective date for articles 29–30 depends on the integration decision under article 23 of the 9 July 2026 Atlas.brussels decree; verify authentic publication, that decision, and the consolidated LEZ text. The archive's general metadata lists 10 December 2026 and 1 January 2027, but neither establishes the article-specific date without this verification.","No executable rule. Empty collections do not imply absence. No change to LEZ vehicle emission thresholds is inferred.","Read the complete article 7 and both language versions before changing any Flie labels or documentation."]}
```

## lk-cb899fc2-d11a-45b7-9615-fec267c135f9

- inputSha256: `fe033dbc10b9a75b0ee9e1c0a2e19e4f9e223c54e3e5c4fc510f0d46bfe02127`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2024-03-14/p-054bfcf574bd7212e93f9323 (context), brussels-lez-decree-2024-03-14/p-80e4e4c9ebcd1f962c981f24 (cited), brussels-lez-decree-2024-03-14/p-0299c0c237396fbf7972cccb (context), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (context), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (cited), brussels-lez-decree-2024-03-14/p-ae8186a4b17ef6f709f88d4b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb899fc2-d11a-45b7-9615-fec267c135f9","kind":"exception","title":"Brussels LEZ caregiver derogation limited to one vehicle","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-80e4e4c9ebcd1f962c981f24","quote":"de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten."},{"id":"e2","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-80e4e4c9ebcd1f962c981f24","quote":"De afwijking kan per mantelzorger slechts voor ��n enkel voertuig worden gevraagd;"},{"id":"e3","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025."}],"actor":{"text":"Number plate holder or person domiciled at the holder's address recognised as a caregiver with social rights.","evidenceIds":["e1"]},"action":{"text":"May request the specified derogation for a vehicle.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Recognition as caregiver with social rights and specified domicile relationship.","evidenceIds":["e1"]}],"timing":[{"text":"Article 3(b) takes effect on 1 January 2025.","evidenceIds":["e3"]}],"quantities":[{"text":"Only one vehicle per caregiver.","evidenceIds":["e2"]}],"limitations":["The archived HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor. Evidence quotes retain the exact extracted characters (confirmed in the successful main structured-document artifact); consult the original with its declared encoding before independent review. This is an extraction limitation, not a change to the legal wording.","Research package rq-0b68fdb1c90f27f68e4a88e850abf430; archived Brussels decree of 14 March 2024, NUMAC 2024002730, amending the LEZ decree of 25 January 2018. Verify authentic publication, current consolidated wording, later amendments and applicable exceptions before using this proposition.","No executable rule. Empty collections do not imply absence.","Not a general construction fleet exemption. Verify recognition under article 4/1 of the Act of 12 May 2014, application and duration rules. Avoid collecting sensitive personal data unless needed and lawfully authorised."]}
```

## lk-f7eb490d-7a29-4482-bb0b-ea7a73602d85

- inputSha256: `118e2771ac9f2b61b059ad708cbd6b671bb7db8524cd2ffe09cc35d49eff975e`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2024-03-14/p-054bfcf574bd7212e93f9323 (context), brussels-lez-decree-2024-03-14/p-80e4e4c9ebcd1f962c981f24 (cited), brussels-lez-decree-2024-03-14/p-0299c0c237396fbf7972cccb (context), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (context), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (cited), brussels-lez-decree-2024-03-14/p-ae8186a4b17ef6f709f88d4b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f7eb490d-7a29-4482-bb0b-ea7a73602d85","kind":"exception","title":"Brussels LEZ parental derogation for specified disability card holder","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-80e4e4c9ebcd1f962c981f24","quote":"als huisvesting verlenende ouder"},{"id":"e2","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-80e4e4c9ebcd1f962c981f24","quote":"of als ouder vermeld staat op de geboorteakte"},{"id":"e3","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-80e4e4c9ebcd1f962c981f24","quote":"waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode"},{"id":"e4","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-80e4e4c9ebcd1f962c981f24","quote":"Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder."},{"id":"e5","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-80e4e4c9ebcd1f962c981f24","quote":"De afwijking kan per ouder slechts voor ��n enkel voertuig worden gevraagd;"},{"id":"e6","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025."}],"actor":{"text":"Number plate holder meeting the specified parental registration or birth certificate criteria.","evidenceIds":["e1","e2"]},"action":{"text":"May request the specified parental derogation.","evidenceIds":["e5"]},"conditions":[{"text":"Child holds the specified special card or equivalent document; verify full article for exact proof and registration criteria.","evidenceIds":["e1","e2","e3"]},{"text":"If the child is an adult, domicile at the other parent's address is required.","evidenceIds":["e4"]}],"timing":[{"text":"Article 3(a) takes effect on 1 January 2025.","evidenceIds":["e6"]}],"quantities":[{"text":"Only one vehicle per parent.","evidenceIds":["e5"]}],"limitations":["The archived HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor. Evidence quotes retain the exact extracted characters (confirmed in the successful main structured-document artifact); consult the original with its declared encoding before independent review. This is an extraction limitation, not a change to the legal wording.","Research package rq-0b68fdb1c90f27f68e4a88e850abf430; archived Brussels decree of 14 March 2024, NUMAC 2024002730, amending the LEZ decree of 25 January 2018. Verify authentic publication, current consolidated wording, later amendments and applicable exceptions before using this proposition.","No executable rule. Empty collections do not imply absence.","Read the complete provision including equivalent documents under article 27.4.1 of the Road Code. Not a general business vehicle exemption; avoid unnecessary collection of disability or family information."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-lez-amendment-2026-09-17 p-c3c607b823e188b555f77704 (context by lk-017923ae-3e37-4479-a166-ff289ba72610)

```text
Art. 29. In artikel 1, 2�, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone worden de woorden "Gewestelijke Overheidsdienst Brussel Fiscaliteit" vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
```

### brussels-lez-amendment-2026-09-17 p-f678d05191f5f7381ef98ead (cited by lk-017923ae-3e37-4479-a166-ff289ba72610)

```text
Art. 30. In artikel 7, tweede lid, van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1� in de Franse versie worden de woorden "du Service public r�gional" vervangen door de woorden "de";
2� in de Nederlandse versie worden de woorden "Gewestelijke Overheidsdienst" opgeheven.
HOOFDSTUK 22. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest
```

### brussels-lez-amendment-2026-09-17 p-cdb9a7a89c863aafbc12b6ca (context by lk-017923ae-3e37-4479-a166-ff289ba72610)

```text
Art. 31. In de artikelen 1, 3�, 5, 8, 10, 11, gewijzigd bij het besluit van 7 mei 2026, 12 en 13, gewijzigd bij het besluit van 7 mei 2026, van het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
```

### brussels-lez-amendment-2026-09-17 p-aebe422b496f183e3712dfc0 (context by lk-017923ae-3e37-4479-a166-ff289ba72610)

```text
Art. 47. In de artikelen 1 en 2 van het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen, gewijzigd bij het besluit van 7 mei 2026, worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 36. - Slotbepalingen
```

### brussels-lez-amendment-2026-09-17 p-3c0ca8afe16d6b981922df71 (cited by lk-017923ae-3e37-4479-a166-ff289ba72610)

```text
Art. 48. Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten bedoeld in artikel 8 van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels binnen het departement Fiscale Diensten van Atlas.brussels, die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financi�n, in uitvoering van artikel 23, � 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, � 3, van het voormelde besluit.
```

### brussels-lez-amendment-2026-09-17 p-2c4495a53d3f7230d872dda9 (context by lk-017923ae-3e37-4479-a166-ff289ba72610)

```text
Art. 49. De minister bevoegd voor het Openbaar Ambt en de minister bevoegd voor de Financi�n zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-decree-2024-03-14 p-054bfcf574bd7212e93f9323 (context by lk-cb899fc2-d11a-45b7-9615-fec267c135f9, lk-f7eb490d-7a29-4482-bb0b-ea7a73602d85)

```text
Art. 2. In artikel 5, � 1, 3� van hetzelfde besluit worden in de tabel de volgende wijzigingen aangebracht in de categorie L1, L2 met brandstof benzine, LPG, CNG:
- In de kolom 2025 worden de woorden "Minimum Euro 5" vervangen door de woorden "Autoris�/Toegelaten";
- In de kolom 2028 worden de woorden "Interdiction/Verbod" vervangen door de woorden "Minimum Euro 5".
```

### brussels-lez-decree-2024-03-14 p-80e4e4c9ebcd1f962c981f24 (cited by lk-cb899fc2-d11a-45b7-9615-fec267c135f9, lk-f7eb490d-7a29-4482-bb0b-ea7a73602d85)

```text
Art. 3. In artikel 5, � 2 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
a) de bepaling onder 2� wordt vervangen als volgt:
"de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31� en 32�, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor ��n enkel voertuig worden gevraagd;";
b) een nieuw 2/1� wordt ingevoegd, luidende:
"de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor ��n enkel voertuig worden gevraagd;";
c) in de bepaling onder 3� worden de woorden "recht heeft op een verhoogde tegemoetkoming en", opgeheven;
d) in de bepaling onder 6� worden de woorden "artikel 4, � 3" vervangen door de woorden "artikel 4, � 2".
```

### brussels-lez-decree-2024-03-14 p-0299c0c237396fbf7972cccb (context by lk-cb899fc2-d11a-45b7-9615-fec267c135f9, lk-f7eb490d-7a29-4482-bb0b-ea7a73602d85)

```text
Art. 4. In artikel 6, � 3 van hetzelfde besluit, wordt het tweede lid vervangen als volgt:
"Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."
```

### brussels-lez-decree-2024-03-14 p-c13bde9c0a7aff6b697be2ae (context by lk-cb899fc2-d11a-45b7-9615-fec267c135f9, lk-f7eb490d-7a29-4482-bb0b-ea7a73602d85)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, in de tabel onder punt "5. Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt", in de laatste rij, tweede kolom, worden de woorden "Euro Ve" vervangen door de woorden "Euro VIe".
```

### brussels-lez-decree-2024-03-14 p-1ded4343fc036942bf8fe52d (cited by lk-cb899fc2-d11a-45b7-9615-fec267c135f9, lk-f7eb490d-7a29-4482-bb0b-ea7a73602d85)

```text
Art. 8. De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025.
```

### brussels-lez-decree-2024-03-14 p-ae8186a4b17ef6f709f88d4b (context by lk-cb899fc2-d11a-45b7-9615-fec267c135f9, lk-f7eb490d-7a29-4482-bb0b-ea7a73602d85)

```text
Art. 9. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financi�n en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
```

