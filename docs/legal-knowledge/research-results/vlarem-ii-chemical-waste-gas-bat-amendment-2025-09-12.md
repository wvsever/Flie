# VLAREM II chemical-sector waste-gas BAT amendment (decree of 12 September 2025) — research results, 2026-12-09

Source `flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12` (Codex Vlaanderen open data, full document converted to plain text, LEGISLATION, VERIFIED, 391 passages, SHA-256 `8875086c…f995c7e`): the Flemish government decree of 12 September 2025 (Belgisch Staatsblad 25 November 2025, Numac 2025008482) amending VLAREM II and title III of VLAREM (16 May 2014) to transpose Commission Implementing Decision (EU) 2022/2427, the BAT conclusions for common waste-gas management and treatment in the chemical sector. The file also holds the explanatory report to the Flemish government and Council of State advice 77.841/1; both were read as context and are not law. Every proposition is PROPOSED with `review: null`. They are unreviewed research, not legal advice and not executable rules.

Validation: `python3 -B scripts/legal-review.py check > /dev/null` exits 0 after the last write. Every quote was checked programmatically as an exact substring of the extracted passage text (same block join as `legal-review.py`) before the files were written; evidence uses the archived SHA-256 of each source (`8875086c…` for the decree, `1acee144…` for the VLAREM II consolidation used for unchanged context) and `versionId: ""`, and every evidence item is referenced by a claim. The files were formatted with `prettier --write`. No registers, assignment pages, sources, scripts or code were edited, `scripts/__pycache__/` was left unchanged, and nothing was committed. Agents working on the air-quality and industrial-emissions decrees were writing at the same time; their files were not touched.

### 1. Triage

Most of the decree concerns IED (GPBV) chemical installations and is not something a construction or field-service company runs. Provisions that a contractor could meet were looked for among the general (non-sectoral) VLAREM II changes: definitions, measurement rules, storage of dangerous products, combustion and VOC rules.

| Part of the decree | Passages | Cited | Result |
|---|---|---|---|
| Table of contents (lines 1-194) | 1-10 | 0 | Navigation only |
| Art. 1 (transposition statement) | 11 | 0 | No obligation |
| Art. 2 (definitions in VLAREM II art. 1.1.2) | 12-17 | 2 | CMR definitions, outdoor heater and protection zones proposed; rest skipped (below) |
| Arts. 3, 20, 21, 28 (sulfide and substance-name terminology in discharge and emission tables) | 18-24 | 0 | Terminology only |
| Art. 29 (title III chapter 2.3, monitoring for IED installations) | 25-34 | 0 | IED installations only |
| Arts. 30-98 (title III sectoral chapters 3.1 to 3.18) | 35-136 | 0 | IED sectoral conditions |
| Arts. 100, 101 (entry into force, execution) | 137-139 | 1 | Cited for timing |
| Art. 99 (new title III chapter 3.19, chemical sector) | 140-204 | 0 | Rubrics 5.5 and 7.11 IED installations |
| Preamble (legal basis, formalities) | 205 | 0 | No obligation |
| Arts. 4-15 (from 12 December 2026: afterburner reference oxygen, fugitive-VOC LDAR section 4.4.6, chapter 5.7 chemicals) | 206-230 | 0 | Skipped (below) |
| Arts. 16-19 (from 12 December 2026: VLAREM II subsection 5.17.4.5, tank leak checks) | 231-235 | 4 | Proposed |
| Arts. 22-27 (from 12 December 2026: annex 4.4.6 LDAR) | 236-242 | 0 | LDAR only |
| Art. 55 (from 12 December 2026: title III art. 3.9.4.1) | 243-244 | 0 | IED only |
| Explanatory report (incl. BAT concordance tables) | 245-386 | 0 | Read as context, not law |
| Council of State advice 77.841/1 | 386-391 | 0 | Read as context (points 7 and 10 named in limitations), not law |

Seven decree passages cited, 384 not cited. Skipped and why:
- **Art. 2, other points:** 2° (repeal of the emission-annual-report definitions) and the rest of 3° (the remaining general air-pollution definitions such as emission, diffuse, fugitive and channelled emission, Nm³, reference period, the new IED-based VOC definition, and the part 2 air-quality definitions, passages `p-1ebe0114477b848cebec94ed`, `p-81a312d04db0ced5b50e7b1d`, `p-0ad5e9e0f901c8699fa248e3`): measurement vocabulary for operators of emission points and for the authorities; no construction-company duty rests on them alone. 4° to 14° (`p-fde83086caf5302fc2299a5f` and the end of 3°): definitions of the fugitive-VOC (LDAR) section, including the falling repair thresholds (1000/500/100 ppm for CMR 1A/1B VOC and 5000/2500/1000 ppm for other VOC from 2029 and 2034). 15° (sulfide concordance) and 16° (repeal of the separate VOC definition of chapter 5.59, now covered by the general definition 19°): terminology.
- **Arts. 3, 20, 21, 28:** the wastewater parameter "sum of dissolved and acid-soluble sulfide" becomes "sulfide" in art. 4.2.5.3.1, annex 4.2.5.2 and sector points 9, 23, 33 and 44 of annex 5.3.2, and four substance names in annex 4.4.2 are modernised (hydrogen sulfide, propylene oxide, ethylene dichloride, carbon disulfide) with unchanged limits. No change of value a site would notice.
- **Art. 4 (repeal of art. 4.4.3.3 § 3 from 12 December 2026):** the 18 % reference-oxygen rule for exhaust gas treated by afterburning; a contractor does not normally operate an afterburner.
- **Arts. 5-12 and 22-27 (section 4.4.6 and annex 4.4.6, fugitive-VOC measurement and control programme):** applies only to installations with fugitive emissions above 5 t/year of non-CMR VOC or 1 t/year of CMR 1A/1B VOC; process and storage plants, not contractors.
- **Arts. 13-15:** chapter 5.7 chemical production (vinyl chloride, PVC, viscose).
- **Arts. 29-99 and 55:** title III of VLAREM applies only to IED (GPBV) installations; chapter 3.19 covers rubrics 5.5 and 7.11 chemical production.
- Read as context but not cited: `p-ac39bb89dbeab29c65256242` (heading of art. 18 only), the report's comments on arts. 2 and 16-17 and the Council of State advice points 7 (municipal mergers in the special protection zone Antwerp) and 10 (entry into force).

VLAREM II passages cited for unchanged context (archive SHA-256 `1acee144…`): `p-b41c22d03dbca91001a0197d` (art. 5.17.4.5.1, scope), `p-1e41598f78637e269cb5fbf6`, `p-1cd64bcd3baf06a585be64ad`, `p-baa776364250f3bf4bf6c7e5`, `p-066de1f0f38d60edd72e5628`, `p-04d576a136838aa20cdf2c05` (art. 5.17.4.5.2 §§ 1-4 and 6 before the amendment), `p-5c55f993247e4c3872de6dee` (art. 6.11.1, open-air burning ban) and `p-da61c8f00bf927f7bcbc6c11` (art. 4.4.1.2, heating fuels in protection zones).

### 2. Propositions created (3)

- [Leak checks of above-ground fixed tanks (VLAREM II arts. 5.17.4.5.1 to 5.17.4.5.4 as amended from 12 December 2026 by arts. 16-19): rubric 17 tanks holding organic liquids above 13.3 kPa at 35 °C get an IR-camera check to EN 17628:2022, yearly for CMR 1A/1B liquids and every two years otherwise; exemptions below 100 m³ and 500 m³ unless part of title III chapter 3.7 or 3.9 activities; recognised air laboratory measures and reports; CMR 1A/1B defined in art. 1.1.2](../propositions/lk-c50f66c2-0170-47fc-af45-e9555aa98701.json) — `p-195f773dabbd0354dd393246`, `p-0e83babd7ae53fbe751c715d`, `p-dabcdee793d41982e3128541`, `p-0849afede0deb0705ee9933d`, `p-38063aaba5350e2b993fd58b`, `p-435db22208bd8b80c6a8ab43` (context from VLAREM II as listed above)
- [Definition of 'sfeerverwarmer' (outdoor heater), art. 2, 3°: a free-standing or built-in solid-fuel installation intended to heat outdoors, the term behind exception 6° to the open-air burning ban of art. 6.11.1](../propositions/lk-e8766b27-bd12-4e53-a648-304a842fd507.json) — `p-38063aaba5350e2b993fd58b`, `p-c7d80904f337a9ba9dcbcfe0`, `p-435db22208bd8b80c6a8ab43` (context `p-5c55f993247e4c3872de6dee`)
- [Definitions of 'beschermingszone' and 'speciale beschermingszone', art. 2, 3°: listed nature areas, forest reserves and nature reserves and parks; special protection zones Antwerp (with the sub-municipalities Zwijndrecht and Burcht), Ghent and Brussels periphery](../propositions/lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da.json) — `p-38063aaba5350e2b993fd58b`, `p-c7d80904f337a9ba9dcbcfe0`, `p-435db22208bd8b80c6a8ab43` (context `p-da61c8f00bf927f7bcbc6c11`)

### 3. Existing propositions affected

- [`lk-7016b71a-2f4a-42a2-af92-000000000059`](../propositions/lk-7016b71a-2f4a-42a2-af92-000000000059.json) (heating fuels in protection zones, art. 4.4.1.2): one limitation appended saying that the zone definitions it relies on were re-enacted by art. 2, 3°, of this decree (Borsbeek no longer named, Zwijndrecht and Burcht named as sub-municipalities), pointing to `lk-19e8ad1c`. Claims and evidence unchanged.
- No other of the existing VLAREM II propositions cites arts. 1.1.2, 4.4.3.3, 4.4.6, 5.7 or 5.17.4.5 or the passages cited here. The P1-086 batch read art. 5.17.4.5.2 (archive copy valid until 11 December 2026) and wrote no proposition on it.

### 4. Findings and blockers

**Blockers:** none.

**Validity notes:**
- Arts. 4-19, 22-27, 55 and article 2, 4° to 14°, take effect on 12 December 2026 (art. 100), three days after this research; the archived VLAREM II consolidation already marks the old wording of arts. 4.4.3.3, 4.4.6.1.1 and 5.17.4.5.1 to 5.17.4.5.4 as ending on 11 December 2026. Article 2 has an empty start-date heading in the archive; its points 1° to 3° are not deferred and probably apply from 5 December 2025 like the decree's other undeferred articles, but no date is recorded.
- The Council of State asked (point 10) why the deferred articles should not apply at once to new installations; the adopted art. 100 keeps one date. This is noted, not a conflict between legal instruments.
- The earlier wording of the replaced general air-pollution definitions was not in the archive, so for the outdoor-heater and protection-zone definitions only the Antwerp-zone change named in the Council of State advice is known.
- Art. 5.17.4.5.2 § 6 (not amended) still lets the operator measure with EN 15446:2008 under art. 4.4.6.2.3 § 3, while the new art. 5.17.4.5.3 assigns the measurements to a recognised laboratory; flagged in `lk-c50f66c2` for a human to resolve.
- Concurrent research on the air-quality decree of 1 October 2026 records, from 11 December 2026, a new reference in VLAREL art. 6, 5°, b) (the recognised air laboratory named in `lk-c50f66c2`; no category change, `lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141`) and a new part 2 definition of air in art. 1.1.2 (`lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e`). Whether that decree also touches the general air-pollution definitions used in `lk-e8766b27` and `lk-19e8ad1c` was not checked here.
- Applicability to a construction company was not established: it depends on rubric 17 classification, the product's CLP classification (e.g. petrol as carcinogen category 1B) and tank volumes, and, for the outdoor heater, on the open-air burning ban of art. 6.11.1 whose current force was not verified.
