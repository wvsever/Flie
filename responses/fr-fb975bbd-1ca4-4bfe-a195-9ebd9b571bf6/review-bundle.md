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
  "seconds": 11.1,
  "detail": "run by the remote factory executor at d2d65e55e720315407e5143e4e96fc523f460b19"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at d2d65e55e720315407e5143e4e96fc523f460b19"
 }
]
```

## lk-03ea1704-403a-4a01-a5a0-d98df80867da

- inputSha256: `18a51f55671726eb1c9855dde76b96c6aa5da8adede721b0d6e21be5c59db859`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-7369491d43cda0a5e5d451d5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-315c51ec6cab8ff62f0daab3 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-94209ac941dae1ea04ef90b7 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b71187adbaffdb127bcf4121 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-60b78326c55fad5a9e8590ab (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f75ff931aeaab6924f4fc05a (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-746fca20efb77037e88be0e6 (context), wellbeing-at-work-code-2017/p-d4673e9953f63912e2780462 (cited), wellbeing-at-work-code-2017/p-68cf8520ac43b9878181fc89 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-40150918f1635f8b4c68b2ca (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-246245d79da2a371dbd4dbc0 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-dded9c9ab39f889abf1e7af9 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-18ded2ce21651ace0752c31a (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-d33f837697dd3ed0a0aece45 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-ff160017e4fe7cdd94711b66 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03ea1704-403a-4a01-a5a0-d98df80867da","kind":"obligation","title":"In a hermetically sealed asbestos zone no worker may work more than two hours without interruption unless the occupational physician advises favourably on well-defined conditions; working time is organised on the basis of a risk analysis with breaks against physical strain, and visual contact with the places where the work is carried out and auditory contact with a person outside the zone must always be possible (Codex annex VI.3-4, point 3 and 4, replaced by royal decree of 19 December 2025, annex II)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"De organisatie van de arbeidstijd, bedoeld in artikel VI.3-66"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"De organisatie van de arbeidstijd is het voorwerp van een risicoanalyse, die rekening houdt met de bijzondere arbeidsomstandigheden."},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken."},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Mits gunstig advies van de preventieadviseur-arbeidsarts mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt."},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Pauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk."},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Visueel contact met de plaatsen waar de werken worden uitgevoerd en auditief contact met een persoon buiten de hermetische zone is op elk ogenblik mogelijk."},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-60b78326c55fad5a9e8590ab","quote":"2.3.20 Organisatie van de arbeidstijd Beschrijving van de maatregelen i.v.m. de organisatie van de arbeidstijd, met name in functie van de fysische belasting, schriftelijk advies van de preventieadviseur-arbeidsarts, controles. S"},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4673e9953f63912e2780462","quote":"De werkgever organiseert de arbeidstijd volgens de bepalingen van bijlage VI.3-4, 3, na voorafgaand advies van het Comit"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-246245d79da2a371dbd4dbc0","quote":"In dezelfde codex wordt de bijlage VI.3-4 vervangen door de bijlage II gevoegd bij dit besluit."},{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-d33f837697dd3ed0a0aece45","quote":"In dezelfde codex wordt de bijlage VI.4-2 vervangen door de bijlage III bij dit besluit."},{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Visueel contact wordt gewaarborgd door het installeren van kijkvensters in de hermetische afsluiting of van camera's op de plaatsen waar de werken worden uitgevoerd."}],"actor":{"text":"Employer whose workers work in a hermetically sealed asbestos zone.","evidenceIds":["e1","e3","e9"]},"action":{"text":"Organises working time on the basis of a risk analysis of the particular conditions, lets no worker work more than two hours without interruption in the zone, and builds in breaks to avoid strain; visual contact with the places where the work is carried out (through viewing windows in the enclosure or cameras at those places) and auditory contact with a person outside the zone are possible at all times.","evidenceIds":["e2","e3","e5","e6","e14"]},"conditions":[{"text":"The employer organises the working time after prior advice of the Committee for prevention and protection at work (Codex art. VI.3-66).","evidenceIds":["e9"]},{"text":"Recognised companies document their working-time measures, including the occupational physician's written advice, in the technical referential kept at the head office.","evidenceIds":["e7"]}],"exceptions":[{"text":"Longer periods are allowed under well-defined conditions with the favourable advice of the prevention adviser-occupational physician.","evidenceIds":["e4"]}],"timing":[{"text":"In force from 22 December 2025.","evidenceIds":["e8"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Art. VI.3-66 is read from the archived consolidated Codex (wellbeing-at-work-code-2017); it refers to annex VI.3-4, point 3, for the rule itself.","Relevance for Flie: a time record could show continuous periods in a zone, but Flie does not track zone entries and must not add worker-screen steps by default; continuous location tracking is out of scope.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e8","e10","e11","e12","e13"],"note":"Entry into force of the royal decree of 19 December 2025 (art. 64). The quoted rules are in annex VI.3-4, points 3 and 4 (replaced by art. 36 and annex II of that decree) and annex VI.4-2 (replaced by art. 57 and annex III). Art. VI.3-66 of the Codex, which refers to annex VI.3-4, is older: Justel shows 12 June 2017 as the start of the Codex."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed

- inputSha256: `ab92ba6e8247917b9529632a7c6168b749b58116dc8a2a19a5393a4419154602`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-a4638a866378b13ef3f9adb0 (context), chamber-55-3697-016/p-803bbc421457dcbdf128890b (cited), chamber-55-3697-016/p-02a0cc83cf995c19913263c8 (cited), chamber-55-3697-016/p-475f543cfdeadc9f3dd32a78 (cited), chamber-55-3697-016/p-ad884f30c7ba28281867e4d3 (context), programme-act-2023-12-22/p-b00c63781bb8df69dc2a76f2 (context), programme-act-2023-12-22/p-8b65136e7210d0c3c44a10bd (cited), programme-act-2023-12-22/p-7f80a149d93a2988465ac9ff (context), programme-act-2023-12-22/p-23029f801c1a859a5e5c6456 (context), programme-act-2023-12-22/p-3cf4172f5b738f9cb2ca2e38 (cited), programme-act-2023-12-22/p-c91f1a025e84b7bee43538f3 (context), personal-income-tax-reform-act-2026-07-15/p-b66657c7c6c251484b74ca46 (context), personal-income-tax-reform-act-2026-07-15/p-fa3fb45a8c3744853caf3d1b (cited), personal-income-tax-reform-act-2026-07-15/p-7859d7db058d7e63c7598e94 (cited), personal-income-tax-reform-act-2026-07-15/p-c486a94a1427985de9fc7365 (cited), income-tax-code-art-289ter-1-income-2026/p-1a0398a7103f4a848e1a2c56 (cited), personal-income-tax-reform-act-2026-07-15/p-c708f3fc23bfc785426a8d62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed","kind":"financial","title":"Fiscal work bonus for low-wage employees (CIT 92, art. 289ter/1): from assessment year 2027, 33.14% of part A and 63% of part B of the social work bonus, with a base maximum of EUR 970; until assessment year 2026, 52.54% of part B and a base maximum of EUR 765 (bill text DOC 55 3697/016, adopted in the Programme Act of 22 December 2023)","actor":{"text":"Employees receiving the social work bonus (reduction of personal social security contributions) under the Act of 20 December 1999.","evidenceIds":["e1","e2"]},"action":{"text":"From assessment year 2027 (income 2026), the tax credit equals 33.14% of the part A reduction and 63% of the part B reduction actually granted on pay of the taxable period, up to a base maximum of EUR 970 (EUR 2,000 indexed for income 2026). Until assessment year 2026 (income 2025) the bill text, adopted in the Programme Act of 22 December 2023 (art. 19), applied: 33.14% of part A and 52.54% of part B, with a base maximum raised from EUR 570 to 710 and then to 765.","evidenceIds":["e1","e2","e5","e6","e7","e8","e10","e11","e12","e13","e14","e15"]},"timing":[{"text":"The percentages 33.14% and 52.54% apply to reductions granted from 1 April 2024; the base maximum of EUR 710 applies to assessment year 2025 and that of EUR 765 to assessment year 2026.","evidenceIds":["e3","e4","e9","e12"]},{"text":"The 63% for part B and the base maximum of EUR 970 apply from assessment year 2027 (Act of 15 July 2026, arts. 96, 2° and 4°, and 97).","evidenceIds":["e10","e11","e12"]},{"text":"From assessment year 2029, part A becomes 35% and part B 72% (Act of 15 July 2026, arts. 96, 1° and 3°, and 97).","evidenceIds":["e16","e17","e18"]}],"quantities":[{"text":"Assessment years 2027 and 2028: 33.14% (part A) and 63% (part B); base maximum EUR 970 (indexed: EUR 2,000 for income 2026).","evidenceIds":["e10","e11","e12","e13","e14","e15","e18"]},{"text":"Past figures, until assessment year 2026: 33.14% (part A), 52.54% (part B); base maximum EUR 710 (assessment year 2025), then EUR 765 (assessment year 2026).","evidenceIds":["e1","e2","e4","e5","e6","e7","e8","e9","e12"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary document DOC 55 3697/016 (draft Programme Act, text adopted by the committees, 18 December 2023) is preparatory work, not law. Cross-check 2026-12-08: the adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its arts. 19 and 20 (p-8b65136e7210d0c3c44a10bd, p-7f80a149d93a2988465ac9ff) match the bill (33.14 and 52.54 pct., EUR 710 then 765, 1 April 2024). No later amendment of art. 289ter/1 WIB 92 was found in the archived acts of 12 May 2024, 18 December 2025 and 30 May 2026, but the Act of 15 July 2026 does amend it (see the claims); two consolidated FisconetPlus versions of art. 289ter/1 are archived (see the last limitation). Current force not certified.","In practice the fiscal work bonus is granted through payroll withholding tax; that mechanism is in the withholding tax rules, not in these passages. Cross-check 2026-12-08: the preamble of withholding-rules-royal-decree-2026-07-24 (p-2c6e9e669a5b4fe02f66341f) cites the Act of 15 July 2026, art. 96, and states that the work bonus is strengthened from assessment year 2027, the very-low-wage component rising from 52.54 to 63 pct. for assessment years 2027 and 2028. Flie does not compute withholding tax; context for payroll export only.","Related: programme-act-2026 arts. 101 and 102 (p-f22df4f7e7459a81c7caffbb, p-827740c8739e22977acf1fae) change the social work bonus thresholds S2 and S1bis from 1 January 2028; the tax credit follows the reduction actually granted.","Later amendment: personal-income-tax-reform-act-2026-07-15 art. 96 (p-fa3fb45a8c3744853caf3d1b) amends art. 289ter/1 CIT 92: part B 52.54 pct. becomes 63 pct. and the maximum EUR 765 becomes EUR 970 from assessment year 2027 (art. 97, p-7859d7db058d7e63c7598e94); part A 33.14 pct. becomes 35 pct. and part B 63 pct. becomes 72 pct., in force 31 December 2027 and applicable from assessment year 2029 (p-c486a94a1427985de9fc7365). The bill's 52.54 pct. and EUR 765 are therefore not the figures from assessment year 2027 (income 2026) on; part A stays at 33.14 pct. until assessment year 2028 (income 2027) and becomes 35 pct. only from assessment year 2029. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1243-income-tax-reform-2026 records the government bill reforming personal income tax as Chamber document 56K1243/001, filed 17 December 2025 under the art. 74 unicameral procedure (p-855b1ab689f05542785bbe94), urgency granted 15 January 2026 and adopted in plenary on 9 July 2026 (p-b89bef2a190eac73c06201e9; adopted text 56K1243/011, p-c282f9e40e3408e25619549b), Belgian Official Gazette no. 167. Contradiction: the same page gives 'Datum wet 29/07/2026' and 'Staatsblad datum 15/07/2026' (p-855b1ab689f05542785bbe94), whereas the archived Justel text personal-income-tax-reform-act-2026-07-15 is signed on 15 July 2026 (p-861875ccb1937cf26f7383f6) and published on 29 July 2026 (p-46da0a28d6f85078fc5b1bf1); the dossier page appears to swap the two dates, and the Justel text is followed. Current force not certified.","Cross-check 2026-12-09 (administrative notice, not law): fisconet-automatic-indexation-aj-2027 (FOD Financiën notice on the automatic indexation for assessment year 2027, updated to the Act of 15 July 2026) lists art. 289ter/1, third paragraph, 'Maximumbedrag van het belastingkrediet' with base amount 970 and indexed amount 2,000 for assessment year 2027, that is income 2026 (p-a4e2b0ff2393f69ec7418336), in table III.C, indexed with the coefficient of 2.0592 that the notice names for art. 289ter/1, third paragraph (p-64929b3aa53c805c97f76268). On the administration's reading the EUR 970 of the Act of 15 July 2026, like the bill's EUR 710 and 765, is a base amount that is indexed, not a nominal maximum; 970 times 2.0592 gives 1,997.42, and the rounding to 2,000 follows from art. 178 WIB 92 (next limitation). Flie does not compute withholding tax.","Cross-check 2026-12-09: income-tax-code-art-178-income-2026 (FisconetPlus consolidated art. 178 WIB 92; administrative publication) § 2, third paragraph (p-29ce69903a2d0c7516f60a93), rounds amounts after applying the coefficient to the nearest multiple of EUR 10, except amounts it lists (arts. 21, first paragraph, 14°, 66bis, third paragraph, 145/35, sixth paragraph, the kilometre allowance of art. 38, § 1, first paragraph, 14°, a, and art. 147); art. 289ter/1 is not among them, so 970 × 2.0592 = 1,997.42 rounds to EUR 2,000, provided the art. 289ter/1, third paragraph, maximum is indexed under art. 178 as the notice states. fisconet-automatic-indexation-aj-2026 (administrative notice, not law) lists the art. 289ter/1, third paragraph, maximum with base amount 765 and indexed amount 1,540 for assessment year 2026, that is income 2025 (p-1f5eda4bbb410d10884ae809), coefficient 2.0096 (p-8a2fa6b30136cecec1f1bd5c); 765 × 2.0096 = 1,537.34, rounded to 1,540. The bill's EUR 765 was thus also a base amount, not a nominal maximum. Flie does not compute withholding tax. Current force not certified.","Cross-check 2026-12-09 (round N): art. 289ter/1 is archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text), income-tax-code-art-289ter-1-income-2026 (p-1a0398a7103f4a848e1a2c56) and income-tax-code-art-289ter-1-income-2027 (p-c3e416f82c27f37cdf49764a). Both read: tax credit for residents and non-residents taxed under art. 243/1 or 244 with low wages under the employee or merchant-seafarer social security schemes, equal to 33.14 % of part A and 63 % of part B of the reduction of personal social security contributions actually granted under art. 2, §§ 1/1 and 1/2, of the Act of 20 December 1999, at most EUR 2,000 (indexed amount) per taxable period, with arts. 174/1 and 178, § 3, first paragraph, 2°, applying to that amount; their note says the 63 % and the maximum paragraph apply from assessment year 2027 (Act of 15 July 2026, arts. 96 and 97). This confirms the figures from assessment year 2027 (part B 63 pct., part A still 33.14 pct.) and the EUR 2,000 indexed maximum from the indexation notice. The income-2027 version still shows the indexed amounts headed 'Inkomsten 2026', so no indexed maximum for income 2027 is archived. Flie does not compute withholding tax. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-803bbc421457dcbdf128890b","quote":"— 33,14 p.c. du montant du volet A de la réduction des — 33,14 pct. van het bedrag van het luik A van de"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-803bbc421457dcbdf128890b","quote":"— 52,54 p.c. du montant du volet B de la réduction des — 52,54 pct. van het bedrag van het luik B van de"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-475f543cfdeadc9f3dd32a78","quote":"partir du 1er avril 2024. vanaf 1 april 2024 worden verleend."},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-475f543cfdeadc9f3dd32a78","quote":"L’article 19, 2°, est applicable à partir de l’exercice Artikel 19, 2°, is van toepassing vanaf aanslagjaar 2025.\nd’imposition 2025.\nL’article 19, 3°, est applicable à partir de l’exercice Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026."},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-02a0cc83cf995c19913263c8","quote":"par le montant “710 euros”; vangen door het bedrag “710 euro”;"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-02a0cc83cf995c19913263c8","quote":"par le montant “765 euros”. vangen door het bedrag “765 euro”."},{"id":"e7","sourceId":"programme-act-2023-12-22","passageId":"p-8b65136e7210d0c3c44a10bd","quote":"- 52,54 pct. van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid"},{"id":"e8","sourceId":"programme-act-2023-12-22","passageId":"p-8b65136e7210d0c3c44a10bd","quote":"3° in het derde lid wordt het bedrag \"710 euro\" vervangen door het bedrag \"765 euro\"."},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-3cf4172f5b738f9cb2ca2e38","quote":"Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026."},{"id":"e10","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"2° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage \"52,54 pct.\" vervangen door het percentage \"63 pct.\";"},{"id":"e11","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"4° in het derde lid wordt het bedrag \"765 euro\" vervangen door het bedrag \"970 euro\"."},{"id":"e12","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-7859d7db058d7e63c7598e94","quote":"Art. 97. Artikel 96, 2° en 4°, is van toepassing vanaf aanslagjaar 2027."},{"id":"e13","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"- 33,14 % van het bedrag van het luik A van de vermindering van de persoonlijke bijdragen van sociale zekerheid"},{"id":"e14","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"- 63 % van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid"},{"id":"e15","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"Het belastingkrediet mag per belastbaar tijdperk niet meer bedragen dan 2.000 euro (geïndexeerd bedrag)."},{"id":"e16","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"1° in het tweede lid wordt in de bepaling onder het eerste streepje het percentage \"33,14 pct.\" vervangen door het percentage \"35 pct.\";"},{"id":"e17","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"3° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage \"63 pct.\" vervangen door het percentage \"72 pct.\";"},{"id":"e18","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-c486a94a1427985de9fc7365","quote":"Artikel 96, 1° en 3°, treedt in werking op 31 december 2027 en is van toepassing vanaf aanslagjaar 2029."}]}
```

## lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9

- inputSha256: `8c3b3ef7fbb041cd32c989340c0dbf23e949e7fc1ab91980005c3a9d8eeb8988`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-e7f5ea724aa03a6d17323d7a (context), chamber-55-3697-016/p-a0846ef8020a4e561844be32 (cited), chamber-55-3697-016/p-23dac052335ede67c085d41b (cited), chamber-55-3697-016/p-8b7bcf3d62f8ae60c4ff1c70 (cited), chamber-55-3697-016/p-451c348a1f7073d375a8f6b1 (context), chamber-55-3697-016/p-5082c6731aa72a61a5334151 (context), chamber-55-3697-016/p-004840144c13de2c4bedc28a (cited), chamber-55-3697-016/p-1a20cdb9e0c92f55c534680d (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context), flexi-job-amendment-act-2026-06-28/p-15ae8ac41759c97e83b5db08 (context), flexi-job-amendment-act-2026-06-28/p-fdfbf393a43e7a6c6593fb10 (cited), flexi-job-amendment-act-2026-06-28/p-074b14f11a9ed9ae0afb2693 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), programme-act-2023-12-22/p-9154f1ffffa8fa4dca85ce1d (context), programme-act-2023-12-22/p-c8b92979e91abdcd0887f4cd (cited), programme-act-2023-12-22/p-fe315faefa3700edbf2facb8 (context), programme-act-2023-12-22/p-80f36cd2ea2f1237dc3aaffc (context), programme-act-2023-12-22/p-16aab71845c2bb6471a5eab9 (cited), programme-act-2023-12-22/p-4fa31a2eeb171420f8845766 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9","kind":"financial","title":"Flexi-wage (Act of 16 November 2015, art. 5): base wage at least equal to the CAO wage scale and, from 1 July 2026, a flexi-wage without allowances under law, regulation or CAO of at most 150 percent of the minimum base wage, with no other ceiling by CAO; from 1 January 2024 to 30 June 2026 a generally binding CAO could set another ceiling (bill text DOC 55 3697/016, adopted in the Programme Act of 22 December 2023)","actor":{"text":"Employer paying a flexi-job worker.","evidenceIds":["e1","e3"]},"action":{"text":"Pay a base wage at least equal to the hourly wage derived from the CAO wage scale for the function exercised. From 1 July 2026 the flexi-wage, not counting allowances, premiums and benefits granted by law, regulation or CAO, may not exceed 150 % of that minimum base wage. From 1 January 2024 to 30 June 2026 the flexi-wage could not exceed 150 % of the minimum base wage unless a CAO declared generally binding by the King set a different ceiling.","evidenceIds":["e1","e2","e3","e4","e16","e11","e12","e17","e18","e20","e21"]},"conditions":[{"text":"Where no wage scale has been set, the floor is the hourly wage derived from the guaranteed average minimum monthly income of national CAO no. 43; for workers outside the 1968 law, the floor follows the wage scale under their statutory rules.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"For activities in the hotel and catering joint committee (PC 302), the base wage is at least EUR 11.19 per hour from 1 January 2024, linked to the consumer price index from January 2024 (the bill text gave EUR 10.97). From 1 July 2026 the flexi-wage there has its own ceiling of EUR 21 per hour, also indexed, instead of 150 % of the minimum base wage.","evidenceIds":["e7","e8","e9","e14","e15","e19","e13","e12"]}],"timing":[{"text":"The floor and the first ceiling (Programme Act of 22 December 2023, art. 184) entered into force on 1 January 2024. According to the Justel note under art. 194, the Constitutional Court (judgment 8/2025 of 30 January 2025) annulled that start insofar as it made art. 184 apply to flexi-job contracts concluded before the Act was published in the Belgian Official Gazette.","evidenceIds":["e10","e21","e22"]},{"text":"The present ceiling rule (art. 5, § 1, as replaced by art. 7 of the Act of 28 June 2026) applies from 1 July 2026.","evidenceIds":["e12","e17","e18"]}],"quantities":[{"text":"Ceiling 150 % of the minimum base wage; PC 302: minimum EUR 11.19 per hour from 1 January 2024 and ceiling EUR 21 per hour from 1 July 2026 (both amounts before indexation).","evidenceIds":["e1","e11","e13","e14","e15"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","One source is DOC 55 3697/016, the draft Programme Act text (2023-2024 session), i.e. preparatory works, not the act itself. Cross-check 2026-12-08: the adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 184 (p-c8b92979e91abdcd0887f4cd) has the bill's wording (CAO wage-scale floor, 150 pct. ceiling, PC 302 EUR 10.97 indexed, replaced by EUR 11.19 from the same date), in force 1 January 2024 (art. 194, p-16aab71845c2bb6471a5eab9). Current force not certified.","The indexed PC 302 amounts are not in an archived legal text. The PC 302 amount is outside Flie's construction scope and recorded only as an exception. Applicability to construction: on the archived texts PC 124 is within the flexi-job scope from 1 July 2026 (flexi-job-act-2015-11-16 art. 2, p-c1e140d997c865da3fc9c4f9; flexi-job-scope-royal-decree-2026-08-30 art. 1, p-00a79072881f01be5483358c, which does not exclude PC 124). Cross-check 2026-12-08: the PC 124 agreement of 15 October 2026 excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training, except for pensioners meeting the basic safety training conditions; flexi-job contracts for all other activities remain possible. It denies flexi-job workers sector meal vouchers and subsistence-fund benefits (pc124-cao-2026-10-15-flexi-jobs arts. 3 to 6, p-6f96d149865dec9f0607a729, p-7298866a6eadbe7abb337dc1, p-fd31282f00801ccb013ac038, p-8b0f6ed37977fcfbed76c1f2, p-d4e3db47c08c1d863046aa36, p-7fba6b603f381e55e7e74f7c, p-aa28c3572e19e38f7dad0588); it sets no flexi-wage of its own. Whether that agreement has been made generally binding was not verified.","Timing: the Justel note under programme-act-2023-12-22 art. 194 (p-16aab71845c2bb6471a5eab9) records that Constitutional Court judgment 8/2025 of 30 January 2025 annulled art. 194 insofar as it makes art. 184 apply to flexi-job contracts concluded before the Act's publication (29 December 2023). The judgment itself is not archived.","Later amendment: flexi-job-act-2015-11-16 art. 5 (text updated to 2 July 2026, p-f8eae5c28d960c8654cbb1c3) keeps the CAO wage-scale floor, the CAO no. 43 fallback and the 150 pct. ceiling, but from 1 July 2026 (Act of 28 June 2026 art. 7, now archived as flexi-job-amendment-act-2026-06-28, p-fdfbf393a43e7a6c6593fb10, which confirms the new § 1 and indexes the § 2 minimum from January 2024) the ceiling is measured on the flexi-wage excluding allowances, premiums and benefits granted by law, regulation or CAO, the archived text no longer mentions a different ceiling set by a generally binding CAO, and PC 302 gets its own ceiling of EUR 21 per hour (indexed). The PC 302 floor reads EUR 11.19 per hour (Act of 21 March 2024 art. 31, from 1 January 2024), indexed from January 2024, not EUR 10.97.","Cross-check 2026-12-08 (guidance, not law): fod-waso-flexi-job-contract confirms the archived art. 5 as amended from 1 July 2026: the basic wage is at least the hourly wage from the CAO or statutory wage scale for the function, or failing a scale, the hourly wage based on the guaranteed average minimum monthly income (p-3a45de8b31b14fddee31590d); the flexi-wage, excluding allowances, premiums and benefits granted by law, regulation or CAO, may not exceed 150 pct. of that minimum basic wage, while allowances granted under other sources (individual agreement or company policy) count toward the ceiling, and the ceiling is checked per pay period at each payment (p-bf97967a34eb7c838903f092). It gives the PC 302 floor as EUR 11.87 per hour from 1 March 2026 and the PC 302 ceiling, including allowances, as EUR 21 per hour from 1 July 2026, both indexed, which settles the indexed PC 302 floor only as guidance; flexi holiday pay is 7.67 pct. of the flexi-wage, paid with it (p-1d76f262cc08fadc971732e4). The guidance gives no PC 124 amount; a PC 124 floor would follow from the PC 124 wage scale for the function. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1526-flexi-jobs-act-2026 records the government bill on various flexi-job provisions as Chamber document 56K1526/001, filed 8 May 2026 under the art. 74 unicameral procedure (p-278dc5ace3cc1fd22fd571e4), urgency granted 13 May 2026 and adopted in plenary on 18 June 2026 (p-368910e35beffac6bab3f6af; adopted text 56K1526/009, p-307e6574642d962e9335739c), with the law dated 28 June 2026 and published in the Belgian Official Gazette of 2 July 2026, no. 144 (p-278dc5ace3cc1fd22fd571e4). This matches the archived Justel header of flexi-job-amendment-act-2026-06-28 (publication 2 July 2026, entry into force 1 July 2026, p-340eec42def611541c272f09). Current force not certified.","Cross-check 2026-12-09 (explanatory memorandum, not law; chamber-doc-56-1526-001-flexi-job-bill p-56bca15d94c0116030ebdfa8, p-95b3d10a7c74936c51f2ca9c; -006-flexi-job-second-report p-a56f0d9388c45e72385b57c3): the bill's art. 7 has the content of art. 7 of the Act of 28 June 2026 (the bill wrote '150 procent', the Act '150 %'); amendment 3 to art. 7 was rejected. The memorandum confirms the later-amendment line above and gives examples of what falls outside the ceiling when granted by law, regulation or CAO: overtime pay, premiums for night work or work on public holidays, and the year-end premium. Allowances, premiums and benefits granted individually on top of the basic wage stay under the 150 pct. ceiling, and the ceiling applies in the private and the public sector. The summary describes the ceiling as applying to the basic wage within the flexi-wage, whereas the Act's wording caps the flexi-wage excluding those allowances; the Act's wording governs. No PC 124 amount is given. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law, and the French Justel text): chamber-doc-56-1526-008-flexi-job-plenary-amendment holds plenary amendments nos. 5 to 13 (e.g. no. 5 on art. 7, passage p-2c66aab763b6653acfce34c7), and chamber-doc-56-1526-009-flexi-job-text-plenary (passage p-0e1ad64bc585d4ec8cc1dd22) states that the text adopted by the plenary on 18 June 2026 'is dezelfde als de artikelen aangenomen in eerste lezing door de commissie (DOC 56 1526/004)', so none of those amendments changed the adopted text (an inference: 009 does not mention the amendments). This agrees with the 2026-12-09 line above, which found art. 7 of the bill to be art. 7 of the Act of 28 June 2026; the comparison of the Dutch text of 004 with the Act is recorded in lk-da1ed738-1dc5-438b-9676-17b76ec29844, not in this file. The French text of the Act (flexi-job-amendment-act-2026-06-28-fr) has the same art. 9 ('électronique', passage p-210a60781a586bdcc912e095), art. 14 ('sur la base trimestrielle', passage p-d273d0aadd11f816970ce730) and art. 17 (in force on 1 July 2026, passage p-4a7a012a6f054270c79469b0). Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-a0846ef8020a4e561844be32","quote":"“Il ne peut excéder 150 pourcents du salaire minimum"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-a0846ef8020a4e561844be32","quote":"est fixé par une convention collective de travail rendue"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-a0846ef8020a4e561844be32","quote":"moins égal au salaire horaire déterminé sur base du"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-a0846ef8020a4e561844be32","quote":"salaire barémique applicable à la fonction exercée par le"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-23dac052335ede67c085d41b","quote":"aucun salaire barémique n’a été établi, le salaire de"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-23dac052335ede67c085d41b","quote":"règles du statut légal qui lui sont applicables."},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-23dac052335ede67c085d41b","quote":"minimaal 10,97 euro per uur"},{"id":"e8","sourceId":"chamber-55-3697-016","passageId":"p-23dac052335ede67c085d41b","quote":"mission paritaire de l’industrie hôtelière (CP 302). Ce"},{"id":"e9","sourceId":"chamber-55-3697-016","passageId":"p-8b7bcf3d62f8ae60c4ff1c70","quote":"de consumptieprijzen worden gekoppeld.”."},{"id":"e10","sourceId":"chamber-55-3697-016","passageId":"p-004840144c13de2c4bedc28a","quote":"Ce chapitre entre en vigueur le 1er janvier 2024."},{"id":"e11","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2."},{"id":"e12","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>"},{"id":"e13","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen"},{"id":"e14","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302)."},{"id":"e15","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"(5)<W 2024-03-21/22, art. 31, 015; Inwerkingtreding : 01-01-2024>"},{"id":"e16","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst."},{"id":"e17","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-fdfbf393a43e7a6c6593fb10","quote":"a) Paragraaf 1 wordt vervangen als volgt:"},{"id":"e18","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Art. 17. Deze wet treedt in werking op 1 juli 2026."},{"id":"e19","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-fdfbf393a43e7a6c6593fb10","quote":"Het aanvangsindexcijfer is dat van de maand januari 2024."},{"id":"e20","sourceId":"programme-act-2023-12-22","passageId":"p-c8b92979e91abdcd0887f4cd","quote":"\"Het mag niet meer bedragen dan 150 procent van het minimale basisloon zoals bepaald in paragraaf 2, tenzij een ander maximum is vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.\";"},{"id":"e21","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"Art. 194.Dit hoofdstuk treedt in werking op 1 januari 2024."},{"id":"e22","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad"}]}
```

## lk-3fc53bbc-6f92-4190-b4e4-db253080890e

- inputSha256: `7e3cdc6c24d9a3244f99f5fda52844f7e0778d7e7723efd11f226317ee6bc14b`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-598e2e53e1da91a14f50da5c (context), cleaning-attendance-royal-decree-2024/p-a4a229587f45bd0443c55ec9 (cited), cleaning-attendance-royal-decree-2024/p-946893e47b54672a0914c1b9 (cited), cleaning-attendance-royal-decree-2024/p-95932d6cf94cbe1ff6d35a8d (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context), programme-act-2022-12-26/p-07c15ba6bd7cd876368ff73a (context), programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (cited), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fc53bbc-6f92-4190-b4e4-db253080890e","kind":"deadline","title":"Cleaning registration data must be transmitted and positively acknowledged when the person enters the workplace","actor":{"text":"Art. 6 of the decree names no duty-bearer. Under the Programme Act of 26 December 2022 each contractor and subcontractor must ensure that the data relating to its undertaking are actually and correctly registered and sent to the database (art. 36); the natural person who presents himself or herself at the workplace must register (art. 38).","evidenceIds":["e2","e5","e6","e7"]},"action":{"text":"Registration data must have been transmitted and positively acknowledged; the RSZ database allows immediate registration and RSZ sends an acknowledgement to the device after registration if the device supports it.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"At the moment the person concerned enters the workplace.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. Under art. 47 of the Act (passage p-ecb70b6f1b047791a186efbb) chapter V, section 4 of the Welfare Act does not apply to the persons and activities of art. 23. For other work on temporary or mobile construction sites, attendance registration stays under that section and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Art. 7 (automatic form and coherence check and receipt) is cited as context from the neighbouring passage. Flie must never show success without the official positive receipt.","The entry registration is not the only one. Under art. 38 of the Programme Act (passage p-5b3e6ec1dcce75a07c447afe) the persons of art. 23, 1° register the start and end of their activities and their rest breaks, and those of art. 23, 2° and 3° their arrival and departure. The contractor's duties are stated in full in lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (archived as vat-code-art-19, passage p-d540ce2de54f8ddd36a33007). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","LR5 improvement 2026-12-10: limitation 2 now states the scope of the cleaning and maintenance regime from art. 22, 2° of the Programme Act of 26 December 2022 (applies whatever the joint committee when the activity is work in immovable property declared under art. 30bis, § 7) in place of the sentence that the decree must not be transposed to construction sites, which could be read as excluding construction companies. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-a4a229587f45bd0443c55ec9","quote":"De gegevensbank maakt een onmiddellijke registratie mogelijk."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-a4a229587f45bd0443c55ec9","quote":"De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een positief ontvangstbewijs op het ogenblik dat de betrokkene de arbeidsplaats betreedt."},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-946893e47b54672a0914c1b9","quote":"Na registratie van de gegevens in de gegevensbank stuurt de Rijksdienst voor Sociale Zekerheid een ontvangstbewijs naar het registratieapparaat indien dit apparaat in die mogelijkheid voorziet."},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-7a8ba394d30c01cd4d4566f6","quote":"Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25, � 1, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 6, Art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-504ab0db-b3cd-4992-a3ab-babb82100402

- inputSha256: `12c8dbc02004aadb9efe7e0eb5dc71f951a06eba917f8a8cf18ede7b18df03ca`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8d00c6820f4e740a4088899 (context), employment-contracts-act-1978/p-79d7e5f02b18b8787d0530d2 (cited), employment-contracts-act-1978/p-fd994e92c6b8e4c23f983959 (cited), employment-contracts-act-1978/p-8bc7b51d1c3b2a050cdc2cdb (context), employment-contracts-act-1978/p-2fbf286b61b3b41a9aec17d4 (cited), employment-contracts-act-1978/p-0046eb510e0efb9291f79a08 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-504ab0db-b3cd-4992-a3ab-babb82100402","kind":"threshold","title":"Commercial representative non-compete: void below an indexed wage threshold, otherwise limited, written, with a lump sum capped at three months' wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"In de overeenkomsten waarin het jaarlijks loon ((16.100) EUR) niet te boven gaat, wordt het concurrentiebeding als onbestaande beschouwd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"is de geldigheid van elk concurrentiebeding afhankelijk van de drievoudige voorwaarde dat het betrekking heeft op soortgelijke activiteiten, niet verder reikt dan twaalf maanden en beperkt is tot het gebied waarbinnen de handelsvertegenwoordiger zijn activiteit uitoefent."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"Het concurrentiebeding moet op straffe van nietigheid schriftelijk worden gesteld."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2fbf286b61b3b41a9aec17d4","quote":"De forfaitaire vergoeding waarin de overeenkomst voorziet in geval van schending van het concurrentiebeding, mag niet hoger zijn dan een som gelijk aan drie maanden loon."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2fbf286b61b3b41a9aec17d4","quote":"De werkgever kan evenwel een hogere vergoeding eisen, mits hij het bestaan en de omvang van het nadeel bewijst."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"aan de overeenkomst een einde wordt gemaakt door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-fd994e92c6b8e4c23f983959","quote":"<W 2013-12-26/08, art. 20, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e11","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e12","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."}],"actor":{"text":"Employer and commercial representative agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"The clause is deemed non-existent at or below the threshold; above it, it is valid only for similar activities, at most twelve months and the representative's territory, and only in writing.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the representative for urgent reason.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Threshold EUR 16,100 a year (base amount, indexed each 1 January under art. 131): EUR 44,447 from 1 January 2026 according to the federal employment service (FOD WASO; official information, not law). The last amount in the archived text of the Act itself is EUR 33,221, from 1 January 2016.","evidenceIds":["e1","e2","e12","e13","e14"]},{"text":"Contractual lump sum for breach at most three months' wage; more only if the employer proves the damage.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 104 and 106. The FOD WASO page does not name commercial representatives; that EUR 44,447 is the indexed amount of the EUR 16,100 of art. 104 follows from art. 131, which indexes the amounts of arts. 22bis, 65, 69, 86 and 104 in the same way. The Gazette notice of 13 November 2025 was not checked. Reported by secondary sources, not verified in the archive: payroll service providers (websites checked on 24 December 2026) state EUR 45,692 from 1 January 2027, citing the Belgian Official Gazette of 30 November 2026.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Art. 105 (p-8bc7b51d1c3b2a050cdc2cdb): a non-compete clause raises a presumption in favour of the representative that he or she brought in clients; the employer can prove the contrary. This record does not state the consequences of that presumption."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9","e10","e11"],"note":"Start of the current rule wording of art. 104. The rule on the first six months applies to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 20 and 112). The indexed amounts have their own yearly start dates (see quantities)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93775fe1-ceef-4825-9d10-0a111c8e9360

- inputSha256: `b02e73e3fcb4c4e55c1407746b5abfb5e1ed087fb20469036780212aa24c88a6`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (cited), cleaning-attendance-royal-decree-2024/p-347c4f7d87d464b6cf420a08 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93775fe1-ceef-4825-9d10-0a111c8e9360","kind":"deadline","title":"Royal decree of 15 May 2024 on cleaning presence registration enters into force on 1 September 2024","actor":{"text":"The royal decree of 15 May 2024 executing arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022.","evidenceIds":["e1","e3","e2"]},"action":{"text":"Enters into force on the stated date.","evidenceIds":["e1","e2"]},"timing":[{"text":"1 September 2024.","evidenceIds":["e1","e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. Under art. 47 of the Act (passage p-ecb70b6f1b047791a186efbb) chapter V, section 4 of the Welfare Act does not apply to the persons and activities of art. 23. For other work on temporary or mobile construction sites, attendance registration stays under that section and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Entry into force of the decree is distinct from the entry into force of the cleaning chapter of the Programme Act itself (art. 48 of that Act); see the regulatory register and open question Q-89d39355-56ff-4e16-8cec-2414df53de89.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (archived as vat-code-art-19, passage p-d540ce2de54f8ddd36a33007). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) says registration of the start and end of activities and rest breaks has been mandatory since 1 September 2024 for each person carrying out certain cleaning activities, matching art. 13 of this decree; it names programme-act-2022-12-26 title 4, chapter 1, arts. 22 to 48 and chapter 2, art. 49 as legal basis (passage p-bf2d5860fa9e4739d2bb0668). Current force not certified.","Contradiction (guidance against law): rsz-checkinatwork-faq-2025-10-15 (passage p-704ad14f90013fc9041292c9; RSZ FAQ of 15 October 2025) says a tolerance period ran to 30 April 2025 and that the measure 'definitively enters into force' on 1 May 2025. cleaning-attendance-royal-decree-2024 art. 13 gives 1 September 2024. A tolerance period is enforcement practice; it does not move a commencement date."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Art. 13. Dit besluit treedt in werking op 1 september 2024."},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5818f45a79f5b339e9ffdf82","quote":"Uitvoering van artikel 24"},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 13."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a5bb68c1-4028-4e89-96b0-b049cb98868c

- inputSha256: `20d3ef78e8f8828c497883371a4288449b8fe343045c2e8ce53920f645946d1e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context), employment-contracts-act-1978/p-3c34db15efbda775644131ac (cited), employment-contracts-act-1978/p-cfbcf3cb7046b79a69839825 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5bb68c1-4028-4e89-96b0-b049cb98868c","kind":"obligation","title":"Employer duties: provide work as agreed and, where needed and unless otherwise agreed, tools and materials; safe conditions with a first-aid kit; pay wages as agreed; decent board and lodging if promised; time for religious and civic duties; welcome","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer te doen arbeiden op de wijze, tijd en plaats zoals is overeengekomen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"Te dien einde moet een verbandkist voortdurend ter beschikking van het personeel zijn;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"het loon te betalen op de wijze, tijd en plaats zoals is overeengekomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer de nodige tijd te geven om zijn geloofsplichten, alsmede zijn burgerlijke verplichtingen die uit de wet voortvloeien te vervullen;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de nodige zorg en aandacht te wijden aan het onthaal van de werknemers en van de jeugdige werknemers in het bijzonder;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"in geen geval mag de werkgever dat arbeidsgereedschap of die persoonlijke voorwerpen weigeren terug te geven."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"inzonderheid, zo de omstandigheden dit vereisen en behoudens strijdige bepaling, door de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"de werknemer behoorlijk te huisvesten en gezond en voldoende voedsel te verstrekken, ingeval hij de verbintenis heeft aangegaan om hem kost en inwoning te verschaffen;"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-3c34db15efbda775644131ac","quote":"als een goed huisvader te zorgen voor het arbeidsgereedschap dat aan de werknemer toebehoort alsmede voor de persoonlijke voorwerpen welke door deze laatste in bewaring moeten worden gegeven;"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Must have the employee work as agreed, in particular by providing the help, tools and materials needed for the work where circumstances require it and unless otherwise agreed; ensure safe and healthy conditions with first aid and a first-aid kit permanently available; pay wages as agreed; provide decent lodging and healthy, sufficient food where the employer has undertaken to give board and lodging; give the necessary time for religious duties and for civic duties that follow from the law; give care and attention to the welcome of workers, young workers in particular; care for the worker's own tools and for personal belongings that the worker must deposit, and never refuse to return them.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8","e9","e10"]},"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The words 'unless otherwise agreed' stand only in art. 20, 1° (help, tools and materials). The duties on safety, protective equipment and first aid in the well-being legislation are separate and were not read here.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73

- inputSha256: `40a6ef8d186b87303f61ac5634d2be86d32777bac26cf910d46af7a8a60c69f3`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-843c0aaa7c8cd9222253362a (context), employment-contracts-act-1978/p-2b08e756e6df44a641e37579 (cited), employment-contracts-act-1978/p-444497f8c536a59fe5c208af (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73","kind":"obligation","title":"Fixed-term or specific-work contracts must be in writing per worker by the start of employment, otherwise open-ended conditions apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"De arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"dan gelden voor deze arbeidsovereenkomst dezelfde voorwaarden als voor de arbeidsovereenkomsten voor onbepaalde tijd."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2b08e756e6df44a641e37579","quote":"De schriftelijke vaststelling van een overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is niet vereist in de bedrijfstakken en voor de categorie�n van werknemers waarvoor die vorm van arbeidsovereenkomst toegestaan is ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard."}],"actor":{"text":"Employer concluding a fixed-term or clearly defined work contract.","evidenceIds":["e1"]},"action":{"text":"Must record it in writing for each worker individually.","evidenceIds":["e1"]},"conditions":[{"text":"Without such writing, the contract is subject to the same conditions as an open-ended contract.","evidenceIds":["e2"]}],"exceptions":[{"text":"No writing is required in the sectors and for the categories of workers for which this form of employment contract is permitted under a collective agreement declared generally binding by the King; the agreement itself need not mention an exemption from writing.","evidenceIds":["e3","e5"]}],"timing":[{"text":"At the latest when the worker enters service.","evidenceIds":["e1"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Whether PC 124 has such a generally binding agreement is not verified.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ba57cc98-1ef1-48df-97cb-13456a40cb43

- inputSha256: `118230229db0166af947b274cceb091142bf485cec64feafc39657ed84b257d4`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (cited), employment-contracts-act-1978/p-f2fc1327a56c258ea13bdc39 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), unified-status-act-2013-12-26/p-47f88950b4c8709eaa6e7471 (context), unified-status-act-2013-12-26/p-3f64f6b79eb92a3933d93278 (cited), unified-status-act-2013-12-26/p-17be64f789f9aa7b9e503d9c (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba57cc98-1ef1-48df-97cb-13456a40cb43","kind":"threshold","title":"Training repayment clause limits: at most three years, 80/50/20% by departure third, capped at 30% of annual pay; no effect in early or employer-caused terminations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-94cb15ee6fa1a523e8d43bef","quote":"<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e13","sourceId":"unified-status-act-2013-12-26","passageId":"p-3f64f6b79eb92a3933d93278","quote":"In artikel 22bis, § 6, eerste lid, van dezelfde wet"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het scholingsbeding wordt geacht onbestaande te zijn :\n- wanneer het jaarloon 16 100 euro niet overschrijdt;\n- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;\n[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;\n- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,"},{"id":"e17","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de modaliteiten inzake toepassing van het scholingsbeding."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."}],"actor":{"text":"Employer relying on a training repayment clause.","evidenceIds":["e1"]},"action":{"text":"May claim repayment only within the statutory limits.","evidenceIds":["e2","e3","e4","e5"]},"exceptions":[{"text":"The clause is deemed not to exist, so nothing can be claimed (art. 22bis, § 4), where annual pay does not exceed the indexed threshold; where the training is not a specific training giving new professional skills that can also be used outside the undertaking; where the training follows from a legal or regulatory provision for exercising the occupation for which the employee was hired; or where the training reaches neither 80 hours nor a value of twice the average minimum monthly income (reaching one of the two is enough). The first and third cases do not apply to training for an occupation or function on the regional lists of shortage occupations or hard-to-fill functions (§ 8).","evidenceIds":["e14","e15"]},{"text":"No effect if the contract ends in the first six months, after that by the employer without urgent reason or by the employee for urgent reason, or in a restructuring; trainings under art. 21 of the Act of 7 October 2022 (mandatory training) cannot be covered.","evidenceIds":["e6","e7","e8","e10"]}],"timing":[{"text":"Clause term at most three years.","evidenceIds":["e1"]}],"quantities":[{"text":"Repayment cap: 80% (leaving before 1/3), 50% (1/3 to 2/3), 20% (after 2/3) of training cost; never above 30% of annual pay. The clause exists only where annual pay exceeds the § 4 threshold (EUR 16,100 base amount, indexed each 1 January; for shortage occupations, see the exceptions): EUR 44,447 from 1 January 2026 according to the federal employment service (FOD WASO; official information, not law). The last amount in the archived text of the Act itself is EUR 33,221, from 1 January 2016.","evidenceIds":["e2","e3","e4","e5","e9","e16","e17","e18","e19"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Threshold of § 4: the FOD WASO page does not say which amount belongs to which article; that EUR 44,447 is the indexed amount of EUR 16,100 follows from the size of the amounts and from the single indexation rule of art. 131. Reported by secondary sources, not verified in the archive: payroll service providers (websites checked on 24 December 2026) state EUR 45,692 from 1 January 2027, citing the Belgian Official Gazette of 30 November 2026.","No executable rule; empty collections do not imply absence.","Last case of § 4: the text reads 'geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen'. It is read here as 'neither ... nor'. The FOD WASO page on the training clause (website checked on 24 December 2026, not archived) reads it in the same way and gives EUR 4,467.22 as twice the average minimum monthly income from 1 July 2026. The form and contents of the clause (§§ 2 and 3) are stated in lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e11","e12","e13"],"note":"Start of the full wording quoted in this record; the latest change is the exclusion of mandatory training (Act of 7 October 2022, art. 22). The rule that the clause has no effect in the first six months applies only to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 13 and 112). An earlier wording applied before these dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cd667035-d177-4513-9c71-46c59c7edbbd

- inputSha256: `551807c84ca2637a22a3f3ba1a5a82e19d5c8f20c6eaa70b13436495e2b6a51e`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (cited), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd667035-d177-4513-9c71-46c59c7edbbd","kind":"obligation","title":"Mandatory contents of a collective labour agreement, including entry-into-force date and amended agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"In de overeenkomst moet het volgende voorkomen :"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"7. de datum waarop de overeenkomst wordt gesloten;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"3. de identiteit van de personen die de overeenkomst sluiten en, indien zij buiten een paritair orgaan wordt aangegaan, de hoedanigheid waarin die personen optreden en eventueel de functie die zij in hun organisatie bekleden;"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"8. de handtekening van de personen die overeenkomstig artikel 14 tot ondertekenen bevoegd zijn of de in dit artikel bedoelde vermelding;"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"9. het ondernemingsnummer of de ondernemingsnummers voor overeenkomsten gesloten voor een onderneming of voor een groep van ondernemingen;\nde vestigingseenheidsnummers van de entiteiten waar de overeenkomst van toepassing is, in de gevallen dat de onderneming of de ondernemingen uit meerdere zelfstandige entiteiten bestaat."}],"actor":{"text":"Parties concluding a collective labour agreement.","evidenceIds":["e1"]},"action":{"text":"Must state in the agreement: the organisations; the joint body, if it is concluded in one; the identity of the signatories and, if it is concluded outside a joint body, the capacity in which they act and any function in their organisation; the scope (persons, sector or undertakings, territory); the duration, or the way and terms of giving notice for an agreement of indefinite duration or with a renewal clause; the entry-into-force date if different from conclusion; the conclusion date; the signatures, or the statement that art. 14 allows instead; for an agreement concluded for an undertaking or a group of undertakings, the enterprise number or numbers and, where the undertaking or undertakings consist of several independent entities, the establishment unit numbers of the entities where the agreement applies; and the date and registration number of previously deposited agreements that it amends, extends or repeals.","evidenceIds":["e1","e2","e3","e4","e5","e6","e10","e11","e12"]},"conditions":[{"text":"Scope need not be stated where the agreement applies to all employers and employees under the joint body that concluded it.","evidenceIds":["e2"]}],"exceptions":[{"text":"An agreement that does not meet art. 16 (or arts. 13 and 14) is refused for deposit.","evidenceIds":["e7"]}],"timing":[{"text":"If no separate date is stated, the agreement enters into force on its conclusion date.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Useful for Flie's agreement metadata (registration number, conclusion date, entry into force, duration, amended agreements). The art. 16 items are read from the agreement text itself; Gazette deposit notices (art. 25) only summarise them. Deposit is refused for non-compliance (art. 18, para. 2).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-03-01","evidenceIds":["e8","e9"],"note":"Start of the wording of art. 18 (refusal of deposit) quoted in this record. The mandatory contents of art. 16 are older: the last change that Justel shows in that article, item 10, started on 9 April 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33

- inputSha256: `0a85b6efb369fb2d28519360149f41b8661f0d701235a7c1608525fd04b4d96e`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-ddafc1f45f920c9184e1b48c (context), collective-agreements-act-1968/p-c36b05cdf59172365563849e (cited), collective-agreements-act-1968/p-6803ed00bf33d81ee6dc7463 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33","kind":"deadline","title":"Normative clauses of a joint-committee agreement bind employers in its scope that are not already bound under art. 19 (not signatories or members of a signatory organisation) 15 days after the Gazette notice, unless a written individual clause departs","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"4. de geschreven individuele overeenkomst;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;\n3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;\n4. alle werknemers van een gebonden werkgever."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-c36b05cdf59172365563849e","quote":"Nietig zijn bedingen in een individuele arbeidsovereenkomst en bepalingen van een arbeidsreglement, die strijdig zijn met bepalingen van een collectieve arbeidsovereenkomst die voor de betrokken werkgevers en werknemers bindend is."}],"actor":{"text":"Employers and employees in the joint committee's remit and in the agreement's scope who are not bound under art. 19 (not signatories or members of signatory organisations).","evidenceIds":["e1"]},"action":{"text":"The clauses on individual employer-employee relations of a joint-body agreement bind them.","evidenceIds":["e1"]},"conditions":[{"text":"The employer belongs to the joint body's remit and falls within the agreement's scope as defined in the agreement.","evidenceIds":["e1"]}],"exceptions":[{"text":"A written clause in the individual employment contract that conflicts with the agreement prevails; in the art. 51 hierarchy the written individual agreement ranks above a non-generally-binding joint-body agreement for an unaffiliated employer.","evidenceIds":["e2","e5","e6"]},{"text":"Neither the 15 days nor the departure by individual clause applies to employers bound under art. 19 and their workers: the agreement binds signatories and members of signatory organisations from its entry into force, employers that accede (and members of an acceding organisation) from the accession, and employers that join a bound organisation from the date of membership. A conflicting clause in an individual contract is void for them (art. 11).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Applies fifteen days after publication of the notice in the Belgian Official Gazette under art. 25 (subject, date, duration, scope, place of deposit).","evidenceIds":["e3","e4"]}],"quantities":[{"text":"15 days after the Gazette notice.","evidenceIds":["e3"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","This is the mechanism by which the Gazette deposit notices (e.g. cao-deposit-notice-2023-12-15, cao-deposit-notice-2026-04-23) matter: the 15-day period runs from the notice. Day-counting conventions are not verified. Generally binding royal decrees (arts. 28-34) are a separate mechanism and override written individual clauses in the art. 51 hierarchy.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 26, Art. 25, Art. 51."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf

- inputSha256: `e14ef4d24c6ee8072fe87d58c82b110e3200ac239a88d8b9da912a901d8babb3`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-6cd4e6139391e95c7e14a58e (context), annual-holidays-royal-decree-1967/p-13448e5963882ccc56dcd0a6 (cited), annual-holidays-royal-decree-1967/p-cf326c25c4ce9f8c0c8da0e1 (context), annual-holidays-royal-decree-1967/p-23da641cab9149f5d3e9fb50 (context), annual-holidays-royal-decree-1967/p-a3947e53321173d3d4dc5a2c (cited), annual-holidays-royal-decree-1967/p-2dea5fa6fff1957683c97cf1 (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf","kind":"definition","title":"Royal decree 30 March 1967 art. 3: legal holiday length is pro rata to days actually worked plus assimilated days in the holiday service year (the preceding calendar year)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"laat de overdracht van vakantie de definities van de begrippen \"vakantiedienstjaar\" en \"vakantiejaar\" onverlet."},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"<KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>"},{"id":"e8","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"de dagen wettelijke vakantie, vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, de bijkomende vakantie"}],"actor":{"text":"Employees subject to the annual holidays rules (general provisions, title I).","evidenceIds":["e1"]},"action":{"text":"The length of legal holiday is set pro rata to the number of days actually worked in the holiday service year and the days of interruption assimilated to normal actual work days in that year.","evidenceIds":["e1"]},"conditions":[{"text":"Holiday service year means the calendar year preceding the year in which holiday must be granted; carry-over of holiday does not change the definitions of holiday service year and holiday year.","evidenceIds":["e2","e3"]},{"text":"Art. 36 (manual workers, legislation, as amended with effect from 1 January 2003): for the length of holiday, normal work days include the interruption days that count for holiday pay under arts. 16 to 19, other paid absences on which holiday contributions are due, legal holiday days, holiday under a collective agreement declared generally binding, supplementary holiday, construction catch-up rest days and working-time-reduction rest days.","evidenceIds":["e4","e5","e9"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The day-count table converting worked and assimilated days into legal holiday days is in art. 35 (not in this package). Art. 36, read on 2026-12-08, counts construction catch-up rest days and working-time-reduction rest days as normal work days for holiday length (see conditions). For Flie, a worker's current-year holiday entitlement is based on the previous calendar year and cannot be derived from current-year attendance alone."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6","e7","e8"],"note":"Start of the wording quoted in this record (art. 3, as amended by the royal decree of 8 February 2023). That decree has effect from 1 January 2023 and applies for the first time to holiday year 2024, holiday service year 2023, so the sentence on carrying over holiday does not cover holiday year 2023. The pro rata rule itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91

- inputSha256: `85575846e252df83be0fe52dfbee7fa881f8efab9787d75957b578b4ab8ab096`
- dependencyDigests: `{}`
- passages: cleaning-attendance-royal-decree-2024/p-5208533ad9be31af313c2377 (context), cleaning-attendance-royal-decree-2024/p-c33a7a892909be8feb206fc3 (cited), cleaning-attendance-royal-decree-2024/p-5970ab0a19f991b3d6ce4724 (cited), cleaning-attendance-royal-decree-2024/p-8c5b538aa5e08c9402fbac7e (context), cleaning-attendance-royal-decree-2024/p-930ded451a7a0f02c3f5c921 (context), cleaning-attendance-royal-decree-2024/p-dbf311161c031ea68e7eb3f6 (cited), cleaning-attendance-royal-decree-2024/p-5818f45a79f5b339e9ffdf82 (context), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (cited), programme-act-2022-12-26/p-6c7148898fa1096b613572df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91","kind":"obligation","title":"Cleaning presence registration by another automatic method must use the RSZ electronic interface and give guarantees equivalent to on-site registration","actor":{"text":"User of an alternative automatic registration method (other than a registration device at the workplace) for presence registration under the Programme Act of 26 December 2022.","evidenceIds":["e1","e2"]},"action":{"text":"Register through the RSZ-provided electronic interface, immediately and under the user's responsibility, using secured applications requiring prior RSZ or FOD BOSA identification, with data identical to arts. 9 and 10, a positive acknowledgement of receipt, the effective day or days of presence added to the RSZ timestamp of art. 9, 4°, the same form and coherence checks and a link to an authenticated sender.","evidenceIds":["e1","e3","e4","e5","e6","e8"]},"conditions":[{"text":"Devices outside the workplace may be used only if they meet the same functional, technical and security requirements as the device and means of arts. 4 and 5 used at the workplace.","evidenceIds":["e2"]},{"text":"Proof is given that the start and end of the activities of the persons at the workplace are actually registered (art. 24, § 1, first paragraph, 2° of the Programme Act of 26 December 2022).","evidenceIds":["e9"]}],"timing":[{"text":"Registration at the moment the art. 23, 1° person begins and ends activities and rest breaks, or the art. 23, 2° and 3° person arrives at and leaves the workplace; immediate entry in the database.","evidenceIds":["e1","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel consolidated text of the royal decree of 15 May 2024 (NUMAC 2024200512, Belgian Official Gazette 3 June 2024); its header and art. 13 state entry into force on 1 September 2024. Later amendments, the current consolidated version and current applicability were not verified.","The decree executes arts. 24, 25, 31 and 37 of the Programme Act of 26 December 2022 (cleaning presence registration); the categories of persons in art. 23, 1°, 2° and 3° of that Act and the scope of the cleaning activities are defined in the Act, not in this source, and must be checked there. Scope under art. 22, 2° of the Act (programme-act-2022-12-26, passage p-c5fc14d2c5c093cce4712085): the regime covers an activity of cleaning and/or maintenance within art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that is also work in immovable property within art. 19, § 2, 2°, third paragraph, of the VAT Code and subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, 'en dit ongeacht het paritair comité waartoe de onderneming die deze activiteit uitvoert, behoort'. A construction company that carries out such an activity is therefore within this regime for that activity, whatever its joint committee; whether a given activity meets those conditions is not decided here. Under art. 47 of the Act (passage p-ecb70b6f1b047791a186efbb) chapter V, section 4 of the Welfare Act does not apply to the persons and activities of art. 23. For other work on temporary or mobile construction sites, attendance registration stays under that section and the royal decree of 11 February 2014.","The archived HTML renders some legacy-encoded characters (e.g. degree and section signs) as U+FFFD; quotes avoid or retain them exactly as extracted.","Whether a third-party application such as Flie could qualify as an 'other automatic registration method' depends on RSZ's interface and acceptance; this proposition does not establish that any product qualifies.","Cross-check 2026-12-08: the Programme Act is archived as programme-act-2022-12-26 (Justel text updated to 1 April 2026). Art. 23 (passage p-b4dba33c250c01ca9294a416) covers 1° workers and assimilated persons, including in g) self-employed persons and their helpers, 2° employers acting as contractor or subcontractor for cleaning and/or maintenance, and 3° contractors and subcontractors, at workplaces where cleaning and/or maintenance is carried out; art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the activity by reference to the royal decree of 9 February 1971 (archived as joint-committees-royal-decree-1971-02-09) and to art. 19 § 2 of the VAT Code (archived as vat-code-art-19, passage p-d540ce2de54f8ddd36a33007). The chapter is annotated in force from 1 January 2024 (social-penal-code-2010 art. 137/3, passage p-f4757ca2ab640871041b1e6b). Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface"},{"id":"e2","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-c33a7a892909be8feb206fc3","quote":"onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten"},{"id":"e3","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de Federale Overheidsdienst Beleid en Ondersteuning"},{"id":"e4","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e5","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;"},{"id":"e6","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"ze worden gelinkt aan de identiteit van een geauthentificeerde verzender"},{"id":"e7","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-dbf311161c031ea68e7eb3f6","quote":"Inwerkingtreding : 1 september 2024"},{"id":"e8","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-5970ab0a19f991b3d6ce4724","quote":"5° ze vullen de in artikel 9, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-a6b08808d447b97ba370501e","quote":"en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 1, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e8d59948-85fa-4a49-b327-117f35ca8130

- inputSha256: `5008cd5734a3eed9eebf6f76618961af89bf75ed8b6fc7aa50cb5ccb513dda3f`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-fb0232a8c155288ce2e38827 (context), employment-contracts-act-1978/p-3658082d7645ea8e83eb21e2 (cited), employment-contracts-act-1978/p-fa025020104bb5b9697c95c4 (cited), employment-contracts-act-1978/p-e7e3fe1de06796c2fbc7a4c4 (cited), employment-contracts-act-1978/p-6bf5409d86120884f90aaa59 (cited), employment-contracts-act-1978/p-f89a793ba392a82a1bbe6c59 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d59948-85fa-4a49-b327-117f35ca8130","kind":"prohibition","title":"Non-compete clause for blue-collar workers: wage thresholds, four validity conditions, written form, no effect in first six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"3� het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"4� het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"1� het moet betrekking hebben op soortgelijke activiteiten;"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in � 2, vijfde lid, 4�, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorie�n van functies of op functies die bij een in paritair comit� of paritair subcomit� gesloten collectieve arbeidsovereenkomst zijn bepaald."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-3658082d7645ea8e83eb21e2","quote":"ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-fa025020104bb5b9697c95c4","quote":"Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-fa025020104bb5b9697c95c4","quote":"Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-fa025020104bb5b9697c95c4","quote":"gesloten collectieve arbeidsovereenkomst zijn uitgesloten."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Het mag niet verder reiken dan 's lands grondgebied;"},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de be"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade."},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-6bf5409d86120884f90aaa59","quote":"<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e25","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,\n88.895 euro."},{"id":"e26","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;"},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e28","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."}],"actor":{"text":"Employer and manual worker agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"A non-compete clause is deemed non-existent where the annual wage does not exceed the lower threshold and is otherwise valid only if it meets the statutory conditions and is in writing.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Annual wage above EUR 16,100 (base amount, indexed each 1 January under art. 131): EUR 44,447 from 1 January 2026 according to the federal employment service (FOD WASO; official information, not law). Between EUR 16,100 and EUR 32,200 (base amounts; EUR 44,447 and EUR 88,895 from 1 January 2026): the clause may be applied only to categories of functions or functions determined by an agreement concluded in a joint committee or sub-committee; where there is no such agreement, because those bodies do not function or could not agree and the conciliation procedure failed, the categories or functions may be designated at company level, on the initiative of the most willing party, by agreement between the employer and the representative workers' organisations (in persistent disagreement the most willing party may seek the advice of the commission of good offices set up by the collective agreement of 12 February 1970). Above EUR 32,200 (base amount; EUR 88,895 from 1 January 2026): the clause may be validly included, except for categories of functions or functions excluded by a joint-committee or sub-committee agreement or, failing such an agreement after a failed conciliation, set at company level under the same procedure. The last amounts in the archived text of the Act itself are EUR 33,221 and EUR 66,441, from 1 January 2016.","evidenceIds":["e1","e2","e10","e11","e12","e13","e14","e15","e16","e25","e26","e27","e28"]},{"text":"Similar activities, geographically limited to where the worker can really compete and never beyond Belgium, at most twelve months after the end of employment, and a single lump-sum compensation by the employer.","evidenceIds":["e8","e17","e18","e3","e4"]},{"text":"Written clause setting out the application of the conditions, on pain of nullity.","evidenceIds":["e6"]}],"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the worker for urgent reason.","evidenceIds":["e7"]},{"text":"Employer may waive application within fifteen days of the end of the contract and then owes no compensation.","evidenceIds":["e4"]}],"timing":[{"text":"Waiver within 15 days of termination; clause runs at most 12 months.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Minimum compensation: half the gross wage for the period the clause applies, based on the last month's gross wage (variable pay: 12-month average).","evidenceIds":["e5","e19","e20"]},{"text":"On breach the worker repays the compensation received and pays an equivalent further amount; at the worker's request the court may reduce the contractually fixed amount, in particular having regard to the damage caused and the actual duration of compliance; at the employer's request the court may award higher damages, on proof of the existence and extent of the damage.","evidenceIds":["e9","e21","e22"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 65 (passages p-3658082d… and p-e7e3fe1d…). The FOD WASO page names the non-compete clause of blue-collar and white-collar workers but not the articles; that EUR 44,447 and EUR 88,895 are the indexed amounts of the EUR 16,100 and EUR 32,200 of art. 65 follows from their size and from the single indexation rule of art. 131. The Gazette notice of 13 November 2025 was not checked. Reported by secondary sources, not verified in the archive: a payroll service provider (website checked on 24 December 2026) states EUR 45,692 and EUR 91,384 from 1 January 2027.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e23","e24"],"note":"Start of the wording quoted in this record. The rule that the clause has no effect in the first six months applies to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 18 and 112). An earlier wording applied before this date. The indexed amounts have their own yearly start dates (see the first condition)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ea87c840-c361-49fd-ae1a-709eaf4a720a

- inputSha256: `af9463073e339f8d9efce4ee69a7921b3949ca7e5fff00f46a4a0a4860fd8eff`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-567b0b5bb6ff7c0d176ee65a (context), annual-holidays-laws-1971/p-6d0d6f6dd9798d7c19cdc3a6 (cited), annual-holidays-laws-1971/p-4600dedc07860508b9071ada (context), annual-holidays-royal-decree-1967/p-2c9931ca088087dbd3792716 (context), annual-holidays-royal-decree-1967/p-3c29d8b7ca7f840b0151338a (cited), annual-holidays-royal-decree-1967/p-d75249462be063d36f05ae14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea87c840-c361-49fd-ae1a-709eaf4a720a","kind":"deadline","title":"Royal decree 30 March 1967 art. 24 (with laws art. 9bis): order of payment of a deceased manual worker's holiday pay and one-year application deadline","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-6d0d6f6dd9798d7c19cdc3a6","quote":"De Koning bepaalt de personen aan wie het vakantiegeld van een overleden arbeider of leerling-arbeider wordt uitbetaald"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"In geval van overlijden van de gerechtigde op een vakantiegeld voor arbeider of leerling-arbeider wordt het verschuldigde vakantiegeld uitbetaald in volgende orde :"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"aan de echtgenoot met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"Op straffe van verval worden de aanvragen tot uitbetaling van het vakantiegeld ingediend binnen een termijn van "},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"Die termijn gaat in op de dag van het overlijden van de gerechtigde of op de dag van de verzending van de kennisgeving van de beslissing indien dit plaats had na het overlijden."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"Het verschuldigd vakantiegeld wordt van ambtswege aan de in het eerste lid, 1"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"De overige hierboven vermelde rechthebbenden die dit vakantiegeld te hunnen voordele wensen te bekomen, richten een aanvraag rechtstreeks tot de Rijksdienst voor jaarlijkse vakantie of het bevoegd Bijzonder vakantiefonds."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"aan de persoon die de begrafeniskosten heeft betaald, beperkt tot het bedrag van de werkelijk gedragen kosten."},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"<KB 2003-11-09/35, art. 1, 036; Inwerkingtreding : 01-01-2004>"},{"id":"e10","sourceId":"annual-holidays-laws-1971","passageId":"p-6d0d6f6dd9798d7c19cdc3a6","quote":"<W 2002-12-24/31, art. 169, 023; Inwerkingtreding : 10-01-2003>"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"4° aan de persoon die in de verplegingskosten tussengekomen is, beperkt tot het bedrag van de werkelijk gedragen kosten;"},{"id":"e12","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-3c29d8b7ca7f840b0151338a","quote":"2° aan de kinderen met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;\n3° aan ieder persoon met wie de arbeider of leerling-arbeider samenleefde op het ogenblik van zijn overlijden;"}],"actor":{"text":"The RJV or competent special holiday fund paying the holiday pay of a deceased manual worker; survivors applying for it.","evidenceIds":["e1","e2"]},"action":{"text":"Holiday pay due is paid in a fixed order, starting with the spouse with whom the worker cohabited at death and ending with the person who paid the funeral costs; the intermediate ranks are the children who cohabited with the worker at death, any other person who did so, and the person who contributed to the care costs. The person who contributed to the care costs and the person who paid the funeral costs are each paid only up to the costs they actually bore.","evidenceIds":["e2","e3","e8","e11","e12"]},"conditions":[{"text":"The first-ranked (and failing that, second-ranked) beneficiaries are paid ex officio; the other beneficiaries apply directly to the RJV or the competent special holiday fund.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Applications must be made within one year from the death or from the sending of the decision notice if later, on pain of forfeiture.","evidenceIds":["e4","e5"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Fund-side procedure; no employer action and limited relevance to Flie (at most, Flie should not be the channel for survivor payments). The 'one year' wording contains a replacement character in the extraction and is quoted only up to it. Erasure of a deceased person's data in Flie is governed elsewhere."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2004-01-01","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 24, Art. 9bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7369491d43cda0a5e5d451d5 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-315c51ec6cab8ff62f0daab3 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-94209ac941dae1ea04ef90b7 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b71187adbaffdb127bcf4121 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-60b78326c55fad5a9e8590ab (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-f75ff931aeaab6924f4fc05a (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### wellbeing-at-work-code-2017 p-746fca20efb77037e88be0e6 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.3-65. Tijdens de werkzaamheden houdt de werkgever die de werken uitvoert op de arbeidsplaats een werfregister bij. De inhoud is bepaald in bijlage VI.3-4, 2.
Dit werfregister wordt ter beschikking gehouden van het Comit� voor inzage.
```

### wellbeing-at-work-code-2017 p-d4673e9953f63912e2780462 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.3-66. De werkgever organiseert de arbeidstijd volgens de bepalingen van bijlage VI.3-4, 3, na voorafgaand advies van het Comit�.
Afdeling 6. [1 - Specifieke opleiding voor werknemers belast met het slopen en verwijderen van asbest of asbesthoudende materialen]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-68cf8520ac43b9878181fc89 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.3-67.[1 � 1. Alle werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, met inbegrip van werfleiders, volgen de basisopleiding bedoeld in deze afdeling vooraleer deze werkzaamheden aan te vatten.
Zij volgen eveneens een jaarlijkse bijscholing. Werknemers die de jaarlijkse bijscholing niet hebben gevolgd, mogen deze werkzaamheden niet langer uitvoeren tot zij opnieuw de basisopleiding gevolgd hebben.
� 2. Voor het verstrekken van de basisopleiding en de bijscholing doet de werkgever een beroep op een externe organisator die vermeld is op de "lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering" bedoeld in artikel VI.3-71.]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-660f71dbe15d7ccba0ab2768 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8e061aaeb0b8b2b35102ca90 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7bd2a642b9440042f2fe8897 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Inhoudstafel
HOOFDSTUK I. - Inleidende bepaling
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-40150918f1635f8b4c68b2ca (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 35. In punt B van bijlage VI.3-2 van dezelfde codex, worden de volgende wijzigingen aangebracht:
1° de bepaling onder 2° wordt vervangen als volgt:
"2° de techniek voor de uitvoering van de werken werd overeenkomstig hoofdstuk VI, geëvalueerd door luchtmetingen uitgevoerd door het laboratorium met toepassing van artikel VI.3-18;";
2° de bepaling onder 3° wordt vervangen als volgt:
"3° indien de grenswaarde wordt overschreden, wordt de werkmethode aangepast of een andere techniek toegepast;";
3° de bepaling onder 4° wordt vervangen als volgt:
"4° bij het uitvoeren van de werkzaamheden dragen de werknemers een motoraangedreven volgelaatsmasker met P3 filter of elk ander toestel met een gelijkwaardige of hogere doelmatigheid, tenzij uit de risicoanalyse blijkt dat een lagere doelmatigheid voldoende is; er worden douches voorzien tenzij uit de risicoanalyse blijkt dat die niet vereist zijn.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-246245d79da2a371dbd4dbc0 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 36. In dezelfde codex wordt de bijlage VI.3-4 vervangen door de bijlage II gevoegd bij dit besluit.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-dded9c9ab39f889abf1e7af9 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 37. In bijlage VI.3-5 van dezelfde codex, worden de volgende wijzigingen aangebracht:
1° het opschrift wordt vervangen als volgt:
"Werkwijze bij monsternemingen in het kader van de inventarisatie";
2° in het tweede lid van de Nederlandse tekst wordt het woord "Stanleymes" vervangen door het woord "breekmes";
3° in het vijfde lid wordt het woord "aanwijzingen" vervangen door de woorden "methodes en procedures".
HOOFDSTUK IV. - Wijzigingen in boek VI, titel 4 van de codex over het welzijn op het werk
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-18ded2ce21651ace0752c31a (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.4-24.-. De onderneming wordt van de in artikel VI.4-23 bedoelde lijst geschrapt:
1° indien blijkt dat de onderneming niet meer voldoet aan de voorwaarden gesteld in artikel VI.4-21;
2° indien de onderneming de bepalingen van titel 3 en titel 4 van dit boek niet naleeft;
3° indien de onderneming gedurende een periode van twee jaar, te rekenen vanaf de opname in de lijst, geen sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft gemeld aan de algemene directie TWW overeenkomstig artikel VI.3-27;
4° indien de algemene directie TWW heeft vastgesteld dat de onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft uitgevoerd zonder de melding zoals bedoeld in artikel VI.3-27 te doen.
Alvorens de onderneming van de in artikel VI.4-23 bedoelde lijst wordt geschrapt, wordt zij in de gelegenheid gesteld toelichting te verschaffen."
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-d33f837697dd3ed0a0aece45 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 57. In dezelfde codex wordt de bijlage VI.4-2 vervangen door de bijlage III bij dit besluit.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-ff160017e4fe7cdd94711b66 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 58. In titel 4 van boek VI van dezelfde codex wordt een bijlage VI.4-3 ingevoegd die als bijlage IV is gevoegd bij dit besluit.
HOOFDSTUK V. - Opheffingsbepalingen
```

### chamber-55-3697-016 p-a4638a866378b13ef3f9adb0 (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 18 Art. 18
L’article 17 s’applique aux heures prestées en tant que Artikel 17 is van toepassing op de uren die vanaf
travailleur occasionnel dans la fruiticulture ou la culture 1 januari 2024 als gelegenheidsarbeider in de fruit- of
maraîchère à partir du 1er janvier 2024. groenteteelt worden gepresteerd.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 11
Section 5 Afdeling 5
Bonus fiscal à l’emploi Fiscale werkbonus
```

### chamber-55-3697-016 p-803bbc421457dcbdf128890b (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 19 Art. 19
À l’article 289ter/1 du Code des impôts sur les reve- In artikel 289ter/1 van Wetboek van de inkomstenbe-
nus 1992, inséré par la loi du 19 juin 2011 et modifié en lastingen 1992, ingevoegd bij de wet van 19 juni 2011 en
dernier lieu par la loi du 31 juillet 2023, les modifications laatstelijk gewijzigd bij de wet van 31 juli 2023, worden
suivantes sont apportées: de volgende wijzigingen aangebracht:
1° l’alinéa 2 est remplacé comme suit: 1° het tweede lid wordt als volgt vervangen:
“Le crédit d’impôt est égal à: “Het belastingkrediet is gelijk aan:
— 33,14 p.c. du montant du volet A de la réduction des — 33,14 pct. van het bedrag van het luik A van de
cotisations personnelles de sécurité sociale réellement vermindering van de persoonlijke bijdragen van sociale
accordée sur les rémunérations obtenues pendant la zekerheid op de tijdens het belastbaar tijdperk verkregen
période imposable, en application de l’article 2, § 1/1, de bezoldigingen die daadwerkelijk is verleend met toepas-
la loi du 20 décembre 1999 visant à octroyer un bonus sing van artikel 2, § 1/1, van de wet van 20 december
à l’emploi aux travailleurs salariés ayant un bas salaire 1999 tot toekenning van een werkbonus aan werknemers
et d’autres réductions des cotisations personnelles de met lage lonen en van andere verminderingen van de
sécurité sociale; et persoonlijke bijdragen van sociale zekerheid; en
— 52,54 p.c. du montant du volet B de la réduction des — 52,54 pct. van het bedrag van het luik B van de
cotisations personnelles de sécurité sociale réellement vermindering van de persoonlijke bijdragen van sociale
accordée sur les rémunérations obtenues pendant la zekerheid op de tijdens het belastbaar tijdperk verkre-
période imposable, en application de l’article 2, § 1/2 gen bezoldigingen die daadwerkelijk is verleend met
de la loi du 20 décembre 1999 précitée.”; toepassing van artikel 2, § 1/2 van de voormelde wet
```

### chamber-55-3697-016 p-02a0cc83cf995c19913263c8 (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
van 20 december 1999.”;
2° à l’alinéa 3, le montant “570 euros” est remplacé 2° in het derde lid wordt het bedrag “570 euro” ver-
par le montant “710 euros”; vangen door het bedrag “710 euro”;
3° à l’alinéa 3, le montant “710 euros” est remplacé 3° in het derde lid wordt het bedrag “710 euro” ver-
par le montant “765 euros”. vangen door het bedrag “765 euro”.
```

### chamber-55-3697-016 p-475f543cfdeadc9f3dd32a78 (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 20 Art. 20
L’article 19, 1°, est applicable aux réductions de coti- Artikel 19, 1°, is van toepassing op de verminderingen
sations personnelles de sécurité sociale accordées à van de persoonlijke bijdragen van sociale zekerheid die
partir du 1er avril 2024. vanaf 1 april 2024 worden verleend.
L’article 19, 2°, est applicable à partir de l’exercice Artikel 19, 2°, is van toepassing vanaf aanslagjaar 2025.
d’imposition 2025.
L’article 19, 3°, est applicable à partir de l’exercice Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026.
d’imposition 2026.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
12 DOC 55 3697/016
Section 6 Afdeling 6
CFC CFC
```

### chamber-55-3697-016 p-ad884f30c7ba28281867e4d3 (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 21 Art. 21
La présente section a pour objet de transposer les Deze afdeling heeft de omzetting tot doel van de ar-
articles 7 et 8 de la directive (UE) 2016/1164 du Conseil tikelen 7 en 8 van Richtlijn (EU) 2016/1164 van de Raad
du 12 juillet 2016 établissant des règles pour lutter contre van 12 juli 2016 tot vaststelling van regels ter bestrijding
les pratiques d’évasion fiscale qui ont une incidence van belastingontwijkingspraktijken welke rechtstreeks
directe sur le fonctionnement du marché intérieur. van invloed zijn op de werking van de interne markt.
```

### programme-act-2023-12-22 p-b00c63781bb8df69dc2a76f2 (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 18. Artikel 17 is van toepassing op de uren die vanaf 1 januari 2024 als gelegenheidsarbeider in de fruit- of groenteteelt worden gepresteerd.
Afdeling 5. - Fiscale werkbonus
```

### programme-act-2023-12-22 p-8b65136e7210d0c3c44a10bd (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 19. In artikel 289ter/1 van Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 19 juni 2011 en laatstelijk gewijzigd bij de wet van 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt als volgt vervangen:
"Het belastingkrediet is gelijk aan:
- 33,14 pct. van het bedrag van het luik A van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/1, van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid; en
- 52,54 pct. van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/2 van de voormelde wet van 20 december 1999.";
2° in het derde lid wordt het bedrag "570 euro" vervangen door het bedrag "710 euro";
3° in het derde lid wordt het bedrag "710 euro" vervangen door het bedrag "765 euro".
```

### programme-act-2023-12-22 p-7f80a149d93a2988465ac9ff (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 20. Artikel 19, 1°, is van toepassing op de verminderingen van de persoonlijke bijdragen van sociale zekerheid die vanaf 1 april 2024 worden verleend.
```

### programme-act-2023-12-22 p-23029f801c1a859a5e5c6456 (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Artikel 19, 2°, is van toepassing vanaf aanslagjaar 2025.
```

### programme-act-2023-12-22 p-3cf4172f5b738f9cb2ca2e38 (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026.
Afdeling 6. - CFC
```

### programme-act-2023-12-22 p-c91f1a025e84b7bee43538f3 (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 21. Deze afdeling heeft de omzetting tot doel van de artikelen 7 en 8 van Richtlijn (EU) 2016/1164 van de Raad van 12 juli 2016 tot vaststelling van regels ter bestrijding van belastingontwijkingspraktijken welke rechtstreeks van invloed zijn op de werking van de interne markt.
```

### personal-income-tax-reform-act-2026-07-15 p-b66657c7c6c251484b74ca46 (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Artikel 94 treedt in werking op 1 januari 2028 en is van toepassing op de bijdragejaren die vanaf die datum aanvangen.
TITEL 16. - FISCALE WERKBONUS
```

### personal-income-tax-reform-act-2026-07-15 p-fa3fb45a8c3744853caf3d1b (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 96. In artikel 289ter/1, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 19 juni 2011 en laatstelijk gewijzigd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt in de bepaling onder het eerste streepje het percentage "33,14 pct." vervangen door het percentage "35 pct.";
2° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage "52,54 pct." vervangen door het percentage "63 pct.";
3° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage "63 pct." vervangen door het percentage "72 pct.";
4° in het derde lid wordt het bedrag "765 euro" vervangen door het bedrag "970 euro".
```

### personal-income-tax-reform-act-2026-07-15 p-7859d7db058d7e63c7598e94 (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 97. Artikel 96, 2° en 4°, is van toepassing vanaf aanslagjaar 2027.
```

### personal-income-tax-reform-act-2026-07-15 p-c486a94a1427985de9fc7365 (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Artikel 96, 1° en 3°, treedt in werking op 31 december 2027 en is van toepassing vanaf aanslagjaar 2029.
TITEL 17. - CORRECTIE VAN DE BEREKENINGSGRONDSLAG VAN DE AANVULLENDE GEMEENTEBELASTING
```

### income-tax-code-art-289ter-1-income-2026 p-1a0398a7103f4a848e1a2c56 (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 289ter/1, tweede lid, tweede streepje, en derde lid, is van toepassing vanaf aanslagjaar 2027 (art. 96, 2° en 4°, en 97, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
[geïndexeerde bedragen - inkomsten 2026 - Automatische indexering - aanslagjaar 2027​​]
Er wordt een belastingkrediet verleend aan rijksinwoners en niet-inwoners voor wie de belasting overeenkomstig artikel 243/1 of 244 wordt berekend met lage lonen die onderworpen zijn:
- ofwel aan de regelingen bedoeld in artikel 21, § 1, 1° tot 3° en 5°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers,
- ofwel aan de regelingen bedoeld in artikel 1, 1° tot 3°, van de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij.
Het belastingkrediet is gelijk aan:
- 33,14 % van het bedrag van het luik A van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/1, van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid; en
- 63 % van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/2 van de voormelde wet van 20 december 1999.
Het belastingkrediet mag per belastbaar tijdperk niet meer bedragen dan 2.000 euro (geïndexeerd bedrag). De bepalingen van artikel 174/1 en 178, § 3, eerste lid, 2°, zijn van toepassing op dit bedrag.
```

### personal-income-tax-reform-act-2026-07-15 p-c708f3fc23bfc785426a8d62 (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 98. In artikel 245, eerste lid, 2°, van hetzelfde Wetboek, vervangen bij de wet van 8 mei 2014, worden de woorden "artikel 466" vervangen door de woorden "artikel 466, eerste lid".
```

### chamber-55-3697-016 p-e7f5ea724aa03a6d17323d7a (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
comme suit:
“Les personnes qui ont occupé les 4/5es d’un emploi “Personen die in T-3 4/5de van een voltijdse job van
à temps plein en T-3 d’une personne de référence du een referentiepersoon van de sector waarin de 4/5de te-
secteur dans lequel sont effectués les 4/5es de l’emploi werkstelling wordt gepresteerd werkten en in T-4 voltijds
et ont travaillé à temps plein en T-4 ne peuvent pas werkten, kunnen geen flexi-job uitoefenen in T en T+1.”.
exercer un flexi-job en T et T+1.”.
```

### chamber-55-3697-016 p-a0846ef8020a4e561844be32 (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 184 (ancien art. 181) Art. 184 (vroeger art. 181)
À l’article 5 de la même loi, modifié en dernier lieu par In artikel 5 van dezelfde wet, laatstelijk gewijzigd
la loi du 16 octobre 2023, les modifications suivantes bij de wet van 16 oktober 2023, worden de volgende
sont apportées: wijzigingen aangebracht:
1° le paragraphe 1er est complété par la phrase suivante: 1° paragraaf 1 wordt aangevuld met de volgende zin:
“Il ne peut excéder 150 pourcents du salaire minimum “Het mag niet meer bedragen dan 150 procent van
de base visé au paragraphe 2, sauf si un plafond différent het minimale basisloon zoals bepaald in paragraaf 2,
est fixé par une convention collective de travail rendue tenzij een ander maximum is vastgesteld bij een door
obligatoire par le Roi.”; de Koning algemeen verbindend verklaarde collectieve
arbeidsovereenkomst.”;
2° le paragraphe 2 est remplacé par ce qui suit: 2° paragraaf 2 wordt vervangen als volgt:
“§ 2. Le salaire de base visé à l’article 3, 2°, est au “§ 2. Het basisloon als bedoeld in artikel 3, 2°, is
moins égal au salaire horaire déterminé sur base du minimaal gelijk aan het uurloon bepaald op basis van
salaire barémique applicable à la fonction exercée par le het baremieke loon dat geldt voor de door de flexi-
travailleur exerçant un flexi-job et fixé par une convention jobwerknemer uitgeoefende functie en dat is bepaald
collective de travail. door een collectieve arbeidsovereenkomst.
Pour les travailleurs exerçant un flexi-job qui ne sont Voor de flexi-jobwerknemers die niet onderworpen zijn
pas soumis à la loi du 5 décembre 1968 sur les conven- aan de wet van 5 december 1968 betreffende de col-
tions collectives de travail et les commissions paritaires, lectieve arbeidsovereenkomsten en de paritaire comités
le salaire de base est au moins égal au salaire horaire is het basisloon minimaal gelijk aan het uurloon bepaald
```

### chamber-55-3697-016 p-23dac052335ede67c085d41b (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
déterminé sur base du salaire barémique applicable à op basis van het baremieke loon dat geldt voor de door
la fonction exercée par le travailleur, conformément aux de werknemer uitgeoefende functie overeenkomstig
règles du statut légal qui lui sont applicables. de rechtspositieregeling die op hem van toepassing is.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
126 DOC 55 3697/016
Pour les travailleurs exerçant un flexi-job pour lesquels Voor de flexi-jobwerknemers waarvoor geen baremiek
aucun salaire barémique n’a été établi, le salaire de loon is vastgesteld, is het basisloon minimaal gelijk aan
base est au moins égal au salaire horaire déterminé sur het uurloon bepaald op basis van het gewaarborgd
la base du revenu minimum mensuel moyen garanti tel gemiddeld minimum maandinkomen zoals bepaald in
que prévu par la convention collective de travail n° 43 de collectieve arbeidsovereenkomst nr. 43 van 2 mei
du 2 mai 1988 relative à la garantie d’un revenu minimum 1988 betreffende de waarborg van een gemiddeld
mensuel moyen. minimum maandinkomen.
Par dérogation à l’alinéa 1er, le salaire de base visé In afwijking van het eerste lid bedraagt het basisloon
à l’article 3, 2°, s’élève au minimum à 10,97 euros par als bedoeld in artikel 3, 2°, minimaal 10,97 euro per uur
heure pour les activités exercées au sein de la com- voor activiteiten uitgevoerd binnen het paritair comité
mission paritaire de l’industrie hôtelière (CP 302). Ce voor het hotelbedrijf (PC 302). Dit minimaal bedrag
montant minimum est adapté à l’indice des prix à la wordt aangepast aan het indexcijfer der consumptie-
consommation, conformément aux dispositions de la prijzen, overeenkomstig de bepalingen van de wet van
loi du 2 août 1971 organisant un régime de liaison à 2 augustus 1971 houdende inrichting van een stelsel
l’indice des prix à la consommation, des traitements, waarbij de wedden, lonen, pensioenen, toelagen en
```

### chamber-55-3697-016 p-8b7bcf3d62f8ae60c4ff1c70 (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
salaires, pensions, allocations et subventions à charge tegemoetkomingen ten laste van de Openbare Schatkist,
du trésor public, de certaines prestations sociales, des sommige sociale uitkeringen, de bezoldigingsgrenzen
limites de rémunération à prendre en considération pour waarmede rekening dient gehouden bij de berekening
le calcul de certaines cotisations de sécurité sociale van sommige bijdragen van de sociale zekerheid der
des travailleurs, ainsi que des obligations imposées en arbeiders, alsmede de verplichtingen op sociaal gebied
matière sociale aux travailleurs indépendants.”. opgelegd aan de zelfstandigen, aan het indexcijfer van
de consumptieprijzen worden gekoppeld.”.
```

### chamber-55-3697-016 p-451c348a1f7073d375a8f6b1 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 185 (ancien art. 182) Art. 185 (vroeger art. 182)
Dans le chapitre 2 de la même loi, il est inséré une In hoofdstuk 2 van dezelfde wet wordt een afdeling 3/1
section 3/1 intitulée “Concertation sur l’application des ingevoegd, luidende “Overleg over de toepassing van
flexi-jobs”. de flexi-jobs”.
```

### chamber-55-3697-016 p-5082c6731aa72a61a5334151 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 193 (ancien art. 190) Art. 193 (vroeger art. 190)
En 2024, une autorisation (ou exclusion) totale ou Voor het jaar 2024 is een gehele of gedeeltelijke toela-
partielle des secteurs est possible sur base trimestrielle. ting (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Section 8 Afdeling 8
Entrée en vigueur Inwerkingtreding
```

### chamber-55-3697-016 p-004840144c13de2c4bedc28a (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 194 (ancien art. 191) Art. 194 (vroeger art. 191)
Ce chapitre entre en vigueur le 1er janvier 2024. Dit hoofdstuk treedt in werking op 1 januari 2024.
TITRE 11 TITEL 11
Justice Justitie
CHAPITRE UNIQUE ENIG HOOFDSTUK
Modification de la loi du 3 avril 1953 Wijziging van de wet van 3 april 1953
d’organisation judiciaire betreffende de rechterlijke inrichting
```

### chamber-55-3697-016 p-1a20cdb9e0c92f55c534680d (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 195 (ancien art. 192) Art. 195 (vroeger art. 192)
Dans le tableau “III. Tribunaux de première instance” In de tabel “III. Rechtbanken van eerste aanleg” ge-
annexé à la loi du 3 avril 1953 d’organisation judiciaire, voegd bij de wet van 3 april 1953 betreffende de rech-
remplacé par la loi du 1er décembre 2013 et modifié par terlijke inrichting, vervangen bij de wet van 1 december
les lois des 6 janvier 2014, 25 avril 2014 et 1er juillet 2016, 2013 en gewijzigd bij de wetten van 6 januari 2014,
les modifications suivantes sont apportées à la colonne 25 april 2014 en 1 juli 2016, worden in de kolom met
intitulée “Cadre parquet Substituts”: als opschrift “Kader Parket Substituten” de volgende
wijzigingen aangebracht:
1° le chiffre “21” en regard de “Bruxelles néerlando- 1° het cijfer “21” dat voorkomt tegenover “Brussel
phone” est remplacé par le chiffre “22”; Nederlandstalig” wordt vervangen door het cijfer “22”;
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 131
2° le chiffre “98” en regard de “Bruxelles francophone” 2° het cijfer “98” dat voorkomt tegenover “Brussel
est remplacé par le chiffre “102”. Franstalig” wordt vervangen door het cijfer “102”.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
132 DOC 55 3697/016
ANNEXES AU PROJET DE LOI
Annexe I – Modification de l’Annexe VII, Titre 1, Chapitre 9 de la loi du 20 juillet 2006
relative à la création et au fonctionnement de l'Agence fédérale des médicaments et des
produits de santé
```

### flexi-job-act-2015-11-16 p-f6d788e72396472b37b7e3fc (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
(2)<W 2022-04-01/09, art. 2, 009; Inwerkingtreding : 07-05-2022>
(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>
(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-f8eae5c28d960c8654cbb1c3 (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 5.§ 1. [6 Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling]6.
§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). [6 Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024]6.]4
§ 3. Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer.
----------
(1)<W 2015-12-26/03, art. 91, 002; Inwerkingtreding : 01-12-2015>
(2)<W 2022-12-26/01, art. 147, 011; Inwerkingtreding : 01-01-2023>
(3)<W 2023-10-16/03, art. 17, 013; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-22/06, art. 184, 014; Inwerkingtreding : 01-01-2024>
(5)<W 2024-03-21/22, art. 31, 015; Inwerkingtreding : 01-01-2024>
(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>
Afdeling 2/1. [1 - Toezicht van het toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 148, 011; Inwerkingtreding : 01-01-2023>
```

### flexi-job-act-2015-11-16 p-e120ea10299a8aedf7039e1f (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 5/1. [1 De Rijksdienst voor Sociale Zekerheid controleert of de werknemer, aangeworven in het kader van een flexi-job, niet wordt aangeworven bij een werkgever of voor functies die vallen buiten het toepassingsgebied zoals bepaald in artikel 2.
Daartoe kan de Rijksdienst voor Sociale Zekerheid de databanken raadplegen van de werknemers die een artistieke, artistiek-technische of artistiek-ondersteunende functie uitoefenen of een activiteit die onder het materiële toepassingsgebied van de gecoördineerde wet van 10 mei 2015 betreffende de uitoefening van de gezondheidszorgberoepen valt.
De Rijksdienst voor Sociale Zekerheid verwerkt de volgende persoonsgegevens en categorieën van persoonsgegevens van de werknemer:
- de naam;
- de voornaam;
- het geslacht;
- de geboortedatum;
- de taal;
- het identificatienummer van de sociale zekerheid INSZ (rijksregisternummer of nummer in het BIS-register);
- het adres;
- het e-mailadres;
- het telefoonnummer;
- de categorieën van gegevens betreffende de uitgevoerde activiteit binnen het paritair comité voor het vermakelijkheidsbedrijf (PC 304) of het paritair comité voor gezondheidsinrichtingen en diensten (PC 330) en van de publieke zorgsector.
De verwerking van deze gegevens is noodzakelijk voor de adequate uitoefening van de wettelijke opdrachten van de Rijksdienst van Sociale Zekerheid.
Deze persoonsgegevens evenals de categorieën van persoonsgegevens worden bewaard gedurende een periode die niet langer is dan de verjaringstermijn voor de erkenning van de rechten van de flexi-jobwerknemer of voor de vorderingen tot terugvordering van onverschuldigde betalingen.
De in het derde lid vermelde persoonsgegevens en categorieën van persoonsgegevens worden geschrapt na het verstrijken van de verjaringstermijn, bedoeld in het vijfde lid.
De Rijksdienst voor Sociale Zekerheid is verantwoordelijk voor de naleving van het in artikel 2 bepaalde materiële toepassingsgebied.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 149, 011; Inwerkingtreding : 01-01-2023>
Afdeling 3. - Wijzigingen inzake het arbeidsrecht [1 betreffende de uitoefening van een flexi-job]1
```

### flexi-job-amendment-act-2026-06-28 p-15ae8ac41759c97e83b5db08 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 6. In artikel 4, van dezelfde wet, laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
a) In de Franse tekst van paragraaf 1, eerste lid, worden de woorden "travailleur salarié" telkens vervangen door het woord "travailleur";
b) Paragraaf 1, eerste lid, a), wordt aangevuld met de volgende zin:
"Deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer.";
c) In paragraaf 1 wordt tussen het eerste en het tweede lid, een lid ingevoegd, luidende:
"De bepaling voorzien in het eerste lid, e), is evenwel niet van toepassing indien de werknemer die tewerkgesteld is bij een verbonden onderneming reeds een reguliere voltijdse tewerkstelling heeft bij die verbonden onderneming of bij één of meer andere, al dan niet verbonden ondernemingen.";
d) In paragraaf 3, worden de woorden "T-2" vervangen door het woord "T".
```

### flexi-job-amendment-act-2026-06-28 p-fdfbf393a43e7a6c6593fb10 (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 7. In artikel 5 van dezelfde wet, laatstelijk gewijzigd bij de wet van 21 maart 2024, worden de volgende wijzigingen aangebracht:
a) Paragraaf 1 wordt vervangen als volgt:
" § 1. Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling."
b) In paragraaf 2 wordt de laatste zin vervangen als volgt:
"Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024."
```

### flexi-job-amendment-act-2026-06-28 p-074b14f11a9ed9ae0afb2693 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 8. In dezelfde wet wordt een artikel 12/2 ingevoegd, luidende:
"Art. 12/2. Met het oog op het verzekeren van veilige arbeidsomstandigheden en het voorkomen van arbeidsongevallen, bezorgen de bevoegde comités van de private en de publieke sector, één jaar na de inwerkingtreding van deze wet aan de minister van Werk en de minister van Sociale Zaken een evaluatie over het gebruik van flexi-jobwerknemers binnen hun sector, onder meer met betrekking tot het aantal door de flexi-jobwerknemers gepresteerde arbeidsuren. Zij kunnen hiervoor onder meer gebruikmaken van de nodige gegevens die door de Rijksdienst voor Sociale Zekerheid ter beschikking worden gesteld van de sectoren. Indien bij de opmaak van het rapport vermoedens zijn van ernstige inbreuken op veilige arbeidsomstandigheden, zullen deze voor verder onderzoek overgemaakt worden aan de bevoegde diensten. Tevens zullen de daartoe bevoegde comités van de private en publieke sector in het rapport de nodige aanbevelingen formuleren om veilige arbeidsomstandigheden te waarborgen."
```

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### programme-act-2023-12-22 p-9154f1ffffa8fa4dca85ce1d (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 183. In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd door de wet van 1 april 2022, worden de volgende wijzigingen aangebracht:
1° de bepaling onder a) wordt vervangen als volgt:
"a) niet voorafgaandelijk, noch bijkomend is tewerkgesteld onder een andere arbeidsovereenkomst of statutaire aanstelling bij de werkgever bij wie hij de flexi-job uitoefent;";
2° er wordt aangevuld met de bepaling onder e), luidende:
"e) niet is tewerkgesteld bij een onderneming die verbonden is, zoals gedefinieerd in artikel 1.20 van het Wetboek van Vennootschappen en Verenigingen, aan de onderneming waarbij men een arbeidsovereenkomst heeft voor een tewerkstelling van minimaal 4/5e van een voltijdse job van een referentiepersoon van de sector.";
3° paragraaf 1 wordt aangevuld met één lid, luidende:
"Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1.".
```

### programme-act-2023-12-22 p-c8b92979e91abdcd0887f4cd (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 184. In artikel 5 van dezelfde wet, laatstelijk gewijzigd bij de wet van 16 oktober 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt aangevuld met de volgende zin:
"Het mag niet meer bedragen dan 150 procent van het minimale basisloon zoals bepaald in paragraaf 2, tenzij een ander maximum is vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.";
2° paragraaf 2 wordt vervangen als volgt:
" § 2. Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal 10,97 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.".
```

### programme-act-2023-12-22 p-fe315faefa3700edbf2facb8 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 185. In hoofdstuk 2 van dezelfde wet wordt een afdeling 3/1 ingevoegd, luidende "Overleg over de toepassing van de flexi-jobs".
```

### programme-act-2023-12-22 p-80f36cd2ea2f1237dc3aaffc (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 193. Voor het jaar 2024 is een gehele of gedeeltelijke toelating (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Afdeling 8. - Inwerkingtreding
```

### programme-act-2023-12-22 p-16aab71845c2bb6471a5eab9 (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 194.Dit hoofdstuk treedt in werking op 1 januari 2024.
(NOTA : bij arrest nr. 8/2025 van 30 januari 2025 (<AGH 2025-01-30/17, art. M; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad;
- verwerpt het beroep voor het overige.
(NOTA : bij arrest nr. 66/2025 van 24 april 2025 (<AGH 2025-04-24/04, art. 1; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat artikel 183, 3°, van die wet van toepassing is op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad)
TITEL 11. - Justitie
ENIG HOOFDSTUK. - Wijziging van de wet van 3 april 1953 betreffende de rechterlijke inrichting
```

### programme-act-2023-12-22 p-4fa31a2eeb171420f8845766 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 195. In de tabel "III. Rechtbanken van eerste aanleg" gevoegd bij de wet van 3 april 1953 betreffende de rechterlijke inrichting, vervangen bij de wet van 1 december 2013 en gewijzigd bij de wetten van 6 januari 2014, 25 april 2014 en 1 juli 2016, worden in de kolom met als opschrift "Kader Parket Substituten" de volgende wijzigingen aangebracht:
1° het cijfer "21" dat voorkomt tegenover "Brussel Nederlandstalig" wordt vervangen door het cijfer "22";
2° het cijfer "98" dat voorkomt tegenover "Brussel Franstalig" wordt vervangen door het cijfer "102".
(Beeld niet opgenomen om technische redenen, zie B.St. van 29-12-2023, p. 124044)
```

### cleaning-attendance-royal-decree-2024 p-598e2e53e1da91a14f50da5c (context by lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 5. Het op de arbeidsplaats gebruikte registratiemiddel maakt de identificatie van de houder ervan mogelijk. Het moet ook de identificatie van de arbeidsplaats mogelijk maken. Het vergemakkelijkt de volledige of gedeeltelijke verkrijging van de andere te registreren gegevens.
Het betreft:
1° de door de Belgische overheid uitgereikte elektronische identiteitskaart;
2° de door de Belgische overheid uitgereikte elektronische verblijfskaart;
3° een ander middel vastgesteld door de kruispuntbank van de sociale zekerheid;
4° een ontvangstbewijs L1 dat wordt uitgereikt met toepassing van de artikelen 139 en 153 van de programmawet (I) van 27 december 2006.
5° enig ander document met een QR-code mits het is uitgegeven door een openbare instelling van sociale zekerheid of een Federale overheidsdienst en aanvaard door de Rijksdienst voor Sociale Zekerheid om de aanwezigheidsregistratie mogelijk te maken.
Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren.
Ze moeten voldoende beveiligd zijn tegen vervalsing.
Afdeling 2. - De regels betreffende het bijhouden van het systeem en de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen
```

### cleaning-attendance-royal-decree-2024 p-a4a229587f45bd0443c55ec9 (cited by lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 6. De gegevensbank maakt een onmiddellijke registratie mogelijk.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitgemaakt van een positief ontvangstbewijs op het ogenblik dat de betrokkene de arbeidsplaats betreedt.
```

### cleaning-attendance-royal-decree-2024 p-946893e47b54672a0914c1b9 (cited by lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 7. Bij ontvangst van de in de artikelen 9 en 10 bedoelde gegevens en de registratie ervan in de gegevensbank vindt een automatische controle plaats zowel wat de vorm als de samenhang betreft.
Na registratie van de gegevens in de gegevensbank stuurt de Rijksdienst voor Sociale Zekerheid een ontvangstbewijs naar het registratieapparaat indien dit apparaat in die mogelijkheid voorziet.
```

### cleaning-attendance-royal-decree-2024 p-95932d6cf94cbe1ff6d35a8d (context by lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 8. De Rijksdienst voor Sociale Zekerheid bewaart de gegevens gedurende minstens 3 jaar en hoogstens 11 jaar in geval van fraude en staat garant voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de programmawet van 26 december 2022
```

### cleaning-attendance-royal-decree-2024 p-930ded451a7a0f02c3f5c921 (context by lk-3fc53bbc-6f92-4190-b4e4-db253080890e, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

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
Dossiernummer : 2024051511
Naar boven
Naar boven
```

### cleaning-attendance-royal-decree-2024 p-dbf311161c031ea68e7eb3f6 (cited by lk-3fc53bbc-6f92-4190-b4e4-db253080890e, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Titel
2024200512
15 MEI 2024. - Koninklijk besluit tot uitvoering van de artikelen 24, § 1, tweede lid, 25, § 3, 31 en 37, vijfde lid van de programmawet van 26 december 2022
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 3 juni 2024
Nummer: 2024200512
bladzijde: 69792
Dossiernummer: 2024-05-15/11
Inwerkingtreding : 1 september 2024
```

### cleaning-attendance-royal-decree-2024 p-5818f45a79f5b339e9ffdf82 (cited by lk-3fc53bbc-6f92-4190-b4e4-db253080890e, lk-93775fe1-ceef-4825-9d10-0a111c8e9360, lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Inhoudstafel
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### programme-act-2022-12-26 p-07c15ba6bd7cd876368ff73a (context by lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 35. De in artikel 34 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de arbeidsplaats.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen bedoeld in deze paragraaf nader bepalen.
```

### programme-act-2022-12-26 p-7a8ba394d30c01cd4d4566f6 (cited by lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 36. Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25, � 1, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats evenals de rustpauzes registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen, bedoeld in het tweede lid, nader bepalen.
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (context by lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (cited by lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (context by lk-3fc53bbc-6f92-4190-b4e4-db253080890e)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### employment-contracts-act-1978 p-b8d00c6820f4e740a4088899 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 103. Wanneer de overeenkomst wordt be�indigd om een aan de werkgever te wijten dringende reden en het bedrag van de in artikel 101 bedoelde uitwinningsvergoeding het werkelijk geleden nadeel niet volledig vergoedt, kan de handelsvertegenwoordiger, mits hij de omvang van het beweerde nadeel bewijst, boven de in artikel 101 bedoelde vergoeding schadeloosstelling verkrijgen ten belope van het verschil tussen het bedrag van het werkelijk geleden nadeel en het bedrag van die vergoeding.
```

### employment-contracts-act-1978 p-79d7e5f02b18b8787d0530d2 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 104.In de overeenkomsten waarin het jaarlijks loon ((16.100) EUR) niet te boven gaat, wordt het concurrentiebeding als onbestaande beschouwd. <KB 1984-12-14/33, art. 7, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.277 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.921 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.418 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.912 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 27.597 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.093 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
In de overeenkomsten die in een jaarloon voorzien dat groter is dan dit bedrag, is de geldigheid van elk concurrentiebeding afhankelijk van de drievoudige voorwaarde dat het betrekking heeft op soortgelijke activiteiten, niet verder reikt dan twaalf maanden en beperkt is tot het gebied waarbinnen de handelsvertegenwoordiger zijn activiteit uitoefent.
Het concurrentiebeding heeft geen uitwerking wanneer hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij [1 na deze periode]1 aan de overeenkomst een einde wordt gemaakt door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden.
Het concurrentiebeding moet op straffe van nietigheid schriftelijk worden gesteld.
----------
```

### employment-contracts-act-1978 p-fd994e92c6b8e4c23f983959 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
(1)<W 2013-12-26/08, art. 20, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-8bc7b51d1c3b2a050cdc2cdb (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 105. Het concurrentiebeding schept ten gunste van de handelsvertegenwoordiger een vermoeden dat hij een cli�nteel heeft aangebracht; de werkgever kan eventueel het tegenbewijs leveren.
```

### employment-contracts-act-1978 p-2fbf286b61b3b41a9aec17d4 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 106. De forfaitaire vergoeding waarin de overeenkomst voorziet in geval van schending van het concurrentiebeding, mag niet hoger zijn dan een som gelijk aan drie maanden loon.
De werkgever kan evenwel een hogere vergoeding eisen, mits hij het bestaan en de omvang van het nadeel bewijst.
```

### employment-contracts-act-1978 p-0046eb510e0efb9291f79a08 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 107. Behoudens in geval van zware fout of van bedrog, kan een beding waardoor de handelsvertegenwoordiger aansprakelijk wordt gesteld voor het onvermogen van de klant, maar uitwerking hebben ten belope van een som gelijk aan het commissieloon dat verband houdt met onverhaalbare vorderingen ten laste van de klant.
Elk delcrederebeding moet geschreven zijn.
TITEL V. _ DE ARBEIDSOVEREENKOMST VOOR DIENSTBODEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-a5bb68c1-4028-4e89-96b0-b049cb98868c, lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, � 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1� het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2� het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3� het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4� het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (context by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### cleaning-attendance-royal-decree-2024 p-347c4f7d87d464b6cf420a08 (context by lk-93775fe1-ceef-4825-9d10-0a111c8e9360)

```text
Art. 1-2
HOOFDSTUK II. - Uitvoering van artikel 25, § 3, van de programmawet van 26 december 2022
Afdeling 1. - De eigenschappen van het registratiesysteem en de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren
```

### employment-contracts-act-1978 p-fabf00aeff98e132c05b5dc8 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 19. De werknemer is niet verantwoordelijk voor de beschadigingen of de sleet toe te schrijven aan het regelmatig gebruik van het voorwerp, noch voor het toevallig verlies ervan.
Is het werk eenmaal in ontvangst genomen dan is hij niet meer aansprakelijk voor het gebrekkig werk.
```

### employment-contracts-act-1978 p-3c34db15efbda775644131ac (cited by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 20. De werkgever is verplicht :
1� de werknemer te doen arbeiden op de wijze, tijd en plaats zoals is overeengekomen, inzonderheid, zo de omstandigheden dit vereisen en behoudens strijdige bepaling, door de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;
2� als een goed huisvader te zorgen dat de arbeid wordt verricht in behoorlijke omstandigheden met betrekking tot de veiligheid en de gezondheid van de werknemer en dat hem bij een ongeval de eerste hulpmiddelen verstrekt kunnen worden. Te dien einde moet een verbandkist voortdurend ter beschikking van het personeel zijn;
3� het loon te betalen op de wijze, tijd en plaats zoals is overeengekomen;
4� de werknemer behoorlijk te huisvesten en gezond en voldoende voedsel te verstrekken, ingeval hij de verbintenis heeft aangegaan om hem kost en inwoning te verschaffen;
5� de werknemer de nodige tijd te geven om zijn geloofsplichten, alsmede zijn burgerlijke verplichtingen die uit de wet voortvloeien te vervullen;
6� de nodige zorg en aandacht te wijden aan het onthaal van de werknemers en van de jeugdige werknemers in het bijzonder;
7� als een goed huisvader te zorgen voor het arbeidsgereedschap dat aan de werknemer toebehoort alsmede voor de persoonlijke voorwerpen welke door deze laatste in bewaring moeten worden gegeven; in geen geval mag de werkgever dat arbeidsgereedschap of die persoonlijke voorwerpen weigeren terug te geven.
```

### employment-contracts-act-1978 p-cfbcf3cb7046b79a69839825 (context by lk-a5bb68c1-4028-4e89-96b0-b049cb98868c)

```text
Art. 20bis.
<Opgeheven bij W 2022-10-07/09, art. 18, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-843c0aaa7c8cd9222253362a (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 8. Wanneer werknemers, aangeworven onder de in de artikelen 2, 3, 4 en 5 gestelde voorwaarden, verplicht zijn, met het oog op de uitvoering van de overeengekomen arbeid, groepen of ploegen van werknemers te organiseren of te leiden, wordt van rechtswege vermoed dat zij handelen als gevolmachtigde van de werkgever in hun betrekkingen met de werknemers die de groepen of ploegen vormen.
Het tegenbewijs is niet toegelaten.
```

### employment-contracts-act-1978 p-2b08e756e6df44a641e37579 (cited by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 9. De arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt.
Is er geen geschrift waaruit blijkt dat de arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is gesloten, dan gelden voor deze arbeidsovereenkomst dezelfde voorwaarden als voor de arbeidsovereenkomsten voor onbepaalde tijd.
De schriftelijke vaststelling van een overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk is niet vereist in de bedrijfstakken en voor de categorie�n van werknemers waarvoor die vorm van arbeidsovereenkomst toegestaan is ingevolge een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend is verklaard.
```

### employment-contracts-act-1978 p-444497f8c536a59fe5c208af (context by lk-b8b65fa7-4f4b-4bde-bb63-08e6354ecd73)

```text
Art. 10. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd hebben afgesloten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, worden zij verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan, behalve wanneer de werkgever het bewijs levert dat deze overeenkomsten gerechtvaardigd waren wegens de aard van het werk of wegens andere wettige redenen.
(De Koning kan de gevallen bepalen waarin de werkgever dit bewijs niet mag leveren.
De bepalingen van dit artikel zijn ook van toepassing op de overeenkomsten voor een duidelijk omschreven werk.) <W 1989-12-22/31, art. 188, 019; Inwerkingtreding : 09-01-1990>
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> � 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comit� en algemeen verbindend verklaard door de Koning kunnen bepaalde categorie�n van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
� 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
� 3. Het geschrift moet het volgende bevatten :
1� een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2� de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3� de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4� het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
� 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
� 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
� 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
� 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 � 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 � 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-f2fc1327a56c258ea13bdc39 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van Belgi�, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van Belgi�, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### unified-status-act-2013-12-26 p-47f88950b4c8709eaa6e7471 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 12. In dezelfde wet wordt een artikel 37/11 ingevoegd, luidende :
"Art. 37/11. In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.".
Afdeling 2. - Wijzigingsbepalingen
```

### unified-status-act-2013-12-26 p-3f64f6b79eb92a3933d93278 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 13. In artikel 22bis, § 6, eerste lid, van dezelfde wet, ingevoegd bij de wet van 27 december 2006, worden de woorden "tijdens de proefperiode" vervangen door de woorden "gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst".
```

### unified-status-act-2013-12-26 p-17be64f789f9aa7b9e503d9c (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 14. In artikel 39, § 1, van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de woorden "59, 82, 83, 84 en 115" vervangen door de woorden "37/2, 37/5, 37/6 en 37/11";
2° na het tweede lid worden de volgende twee leden ingevoegd :
"Wanneer het lopend loon of de voordelen verworven krachtens de overeenkomst geheel of gedeeltelijk veranderlijk zijn, wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was.
Voor de werknemers die forfaitair worden betaald, wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien.".
```

### employment-contracts-act-1978 p-a851ebcda6c7c46f0e521e57 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### collective-agreements-act-1968 p-70eb1d9c62e2200d41a2baf9 (context by lk-cd667035-d177-4513-9c71-46c59c7edbbd)

```text
Art. 15. De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen. Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt.
Opzegging geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-7e3db4a46db79635f21cedba (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd)

```text
Art. 16.In de overeenkomst moet het volgende voorkomen :
1. de benaming van de organisaties die de overeenkomst aangaan;
2. de benaming van het paritair orgaan, indien de overeenkomst in zulk orgaan wordt aangegaan;
3. de identiteit van de personen die de overeenkomst sluiten en, indien zij buiten een paritair orgaan wordt aangegaan, de hoedanigheid waarin die personen optreden en eventueel de functie die zij in hun organisatie bekleden;
4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt, tenzij deze toepassing vindt op alle werkgevers en werknemers die ressorteren onder het paritair orgaan waarin de overeenkomst is gesloten;
5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging van de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding;
6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;
7. de datum waarop de overeenkomst wordt gesloten;
8. de handtekening van de personen die overeenkomstig artikel 14 tot ondertekenen bevoegd zijn of de in dit artikel bedoelde vermelding;
[1 9. het ondernemingsnummer of de ondernemingsnummers voor overeenkomsten gesloten voor een onderneming of voor een groep van ondernemingen;
de vestigingseenheidsnummers van de entiteiten waar de overeenkomst van toepassing is, in de gevallen dat de onderneming of de ondernemingen uit meerdere zelfstandige entiteiten bestaat.]1
[2 10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven.]2
----------
(1)<W 2010-04-28/01, art. 109, 023; Inwerkingtreding : 10-05-2010>
(2)<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>
```

### collective-agreements-act-1968 p-0515610c7e946541a576bd85 (context by lk-cd667035-d177-4513-9c71-46c59c7edbbd)

```text
Art. 17. Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt.
Toetreding geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-ddafc1f45f920c9184e1b48c (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 10. Nietig zijn :
1. de bepalingen van een overeenkomst gesloten in een paritair comité, die strijdig zijn met een overeenkomst gesloten in de Nationale Arbeidsraad;
2. de bepalingen van een overeenkomst gesloten in een paritair subcomité, die strijdig zijn met een overeenkomst gesloten in de Nationale Arbeidsraad of in het paritair comité waaronder het subcomité ressorteert;
3. de bepalingen van een overeenkomst gesloten buiten een paritair orgaan, die strijdig zijn met een overeenkomst gesloten in de Nationale Arbeidsraad of in een paritair comité of subcomité, waaronder de betrokken ondernemingen ressorteren.
```

### collective-agreements-act-1968 p-c36b05cdf59172365563849e (cited by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 11. Nietig zijn bedingen in een individuele arbeidsovereenkomst en bepalingen van een arbeidsreglement, die strijdig zijn met bepalingen van een collectieve arbeidsovereenkomst die voor de betrokken werkgevers en werknemers bindend is.
AFDELING II. _ AANGAAN EN BEEINDIGEN.
```

### collective-agreements-act-1968 p-6803ed00bf33d81ee6dc7463 (context by lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33)

```text
Art. 12.De afgevaardigden van de organisaties worden geacht bevoegd te zijn om de overeenkomst namens hun organisatie te sluiten. Dit vermoeden is onweerlegbaar.
Indien de overeenkomst in de Nationale Arbeidsraad wordt aangegaan, worden alle in artikel 3, tweede lid, bedoelde organisaties beschouwd als één enkele organisatie die vertegenwoordigd wordt door de leden benoemd op voordracht van de [1 Hoge Raad voor de zelfstandigen en de kleine en middelgrote ondernemingen]1.
----------
(1)<W 2009-12-30/01, art. 94, 022; Inwerkingtreding : 01-01-2010>
```

### annual-holidays-royal-decree-1967 p-6cd4e6139391e95c7e14a58e (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 2. Onverminderd bijzondere bepalingen die ten aanzien van afzonderlijke bedrijfstakken kunnen genomen worden, wordt de vakantie toegekend en het er bijhorend vakantiegeld uitgekeerd volgens de modaliteiten zoals vastgesteld in dit besluit.
```

### annual-holidays-royal-decree-1967 p-13448e5963882ccc56dcd0a6 (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 3.De duur van de (wettelijke vakantie) wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking. <KB 2001-06-10/60, art. 10, 034; Inwerkingtreding : 01-01-2003>
Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend. [1 Wat de toepassing betreft van de artikelen betreffende de overdracht van vakantie, laat de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet.]1
----------
(1)<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-cf326c25c4ce9f8c0c8da0e1 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 3bis.[3 § 1.]3 [1 De werknemers bedoeld in artikel 17bis van de gecoördineerde wetten genieten van aanvullende vakantie, op voorwaarde :
1° dat een activiteit in dienst van een of meerdere werkgevers wordt aangevat of hervat.
[2 Onder "aanvatten van een activiteit" moet worden verstaan, de situatie van een werknemer die voor het eerst wordt tewerkgesteld bij een of meerdere werkgevers in het algemeen werknemersstelsel, en dat tot wanneer de werknemer 4 weken vakantie heeft kunnen genieten, in verhouding tot zijn arbeidsstelsel op het tijdstip waarop hij zijn vakantiedagen opneemt. De aanvatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze aanvatting heeft plaatsgevonden.]2
Onder " hervatten van een activiteit " moet worden verstaan, iedere activiteit van een werknemer die, vóór het hervatten van de activiteit, bedoeld was in :
- artikel 27, 1°, a) van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
- artikel 100 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994 en de uitvoeringsbesluiten ervan, voor de dagen arbeidsonderbreking die niet gelijkgesteld zijn met dagen normale werkelijke arbeid;
- in de gevallen, voorzien in artikel 46, § 1;
- de schorsing van de uitvoering van de arbeidsovereenkomst in artikel 48 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels heeft genomen;
[4 - artikel 2 van het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan.]4
[2 De hervatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze hervatting heeft plaatsgevonden.]2
2° dat ze werkelijke arbeidsprestaties hebben verricht of een met arbeid gelijkgestelde onderbreking hebben gehad tijdens ten minste drie maanden al dan niet doorlopend gedurende eenzelfde kalenderjaar, bij een of meerdere werkgevers. Deze periode wordt " aanloopperiode " genoemd;
3° dat de vakantiedagen bedoeld in artikel 3 zijn opgebruikt.]1
[3 § 2. Wordt beschouwd als een werknemer die een activiteit hervat in de zin van de eerste paragraaf, 1° :
a) de deeltijdse werknemer die overschakelt naar een voltijds arbeidsstelsel tijdens het vakantiejaar;
b) de deeltijdse werknemer die, tijdens het vakantiejaar, zijn arbeidsstelsel verhoogt met ten minste 20 % van een voltijds arbeidsstelsel ten opzichte van het gemiddelde van zijn arbeidsstelsel(s) tijdens het vakantiedienstjaar. Deze regel geldt voor de toegang tot het stelsel van de aanvullende vakantie van de werknemers voor wie de berekening van de duur van de vakantie ten opzichte van zijn arbeidsstelsel tijdens het vakantiedienstjaar leidt tot een tekort van ten minste vier dagen vakantie om aanspraak te kunnen maken op vier weken vakantie.]3
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 1, 048; Inwerkingtreding : 01-04-2012>
(2)<KB 2013-08-30/27, art. 1, 049; Inwerkingtreding : 01-01-2013>
(3)<KB 2013-08-30/27, art. 2, 049; Inwerkingtreding : 01-01-2013>
(4)<KB 2013-08-30/30, art. 1, 050; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-23da641cab9149f5d3e9fb50 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
van 39 tot 47 3
van 20 tot 38 2
van 10 tot 19 1
van 0 tot 9 0
]1
Het totaal aantal normale werkelijke arbeidsdagen en gelijkgestelde dagen, bedoeld in artikel 36, wordt bepaald door de som van de dagen in elke tewerkstellingssituatie tijdens het vakantiedienstjaar, en omgezet in het standaardarbeidsstelsel van vijf dagen per week, vermenigvuldigd met de tewerkstellingsbreuk van de werknemer, volgens volgende formule :
A x 5/R x Q/S
*A : totaal aantal dagen omschreven in artikel 36 voor de in overweging genomen tewerkstellingssituatie;
*R : gemiddeld aantal dagen per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*Q : gemiddeld aantal uren per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*S : gemiddeld aantal uren per week waarin de voltijdse maatman van de werknemer geacht wordt te werken.
De resultaten van de verschillende tewerkstellingssituaties van een vakantiedienstjaar, uitgedrukt in dagen met twee decimalen, worden opgeteld.
Indien een werknemer tijdens éénzelfde vakantiedienstjaar volgens verschillende arbeidsstelsels tewerkgesteld werd, dan wordt enkel het eindresultaat afgerond. In zo'n geval zal er geen rekening gehouden worden met kleinere decimalen dan vijftig. In geval van decimalen, hoger dan of gelijk aan vijftig, zullen ze op basis van de hogere eenheid afgerond worden.
§ 2. De wettelijke vakantie mag geen vier weken overstijgen [2 , behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1.]2.
----------
(1)<KB 2012-06-19/03, art. 2, 048; Inwerkingtreding : onbepaald , dat in werking treedt vanaf het vakantiedienstjaar 2012 - vakantiejaar 2013, wat betreft de vakantie bedoeld in artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers>
(2)<KB 2023-02-08/08, art. 2, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-a3947e53321173d3d4dc5a2c (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 36. <KB 2003-03-12/42, art. 8, 034; Inwerkingtreding : 01-01-2003> Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19, de andere dagen afwezigheid waarvoor een loon verschuldigd is dat in aanmerking genomen wordt voor de berekening van de bijdragen voor de wettelijke vakantie en de dagen wettelijke vakantie, vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, de bijkomende vakantie (, de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering). <KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>
Afdeling II- Aanvullende vakantie der jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-2dea5fa6fff1957683c97cf1 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 37. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK IV. - <Ingevoegd bij KB 1992-12-17/41, art. 3, 015; Inwerkingtreding : 01-04-1993> Inzameling van de informatiegegevens.
```

### holiday-royal-decree-2023-02-08 p-a3639e9ff974d419d9b63640 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 8. In artikel 68 van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 20 december 2019, wordt de bepaling onder 2° vervangen als volgt :
"2° a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;".
```

### holiday-royal-decree-2023-02-08 p-c7b4c5d1b66217eff4bef0f5 (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 9. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-02-08 p-543f759d35dca2aaa04ad1dd (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 10. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### cleaning-attendance-royal-decree-2024 p-5208533ad9be31af313c2377 (context by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Tekst
HOOFDSTUK I. - Uitvoering van artikel 24, § 1, tweede lid, van de programmawet van 26 december 2022: gelijkwaardige minimumwaarborgen waaraan de in artikel 24, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### cleaning-attendance-royal-decree-2024 p-c33a7a892909be8feb206fc3 (cited by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Artikel 1. De registratie via een andere automatische registratiewijze moet gebruik maken van een door Rijksdienst voor Sociale Zekerheid ter beschikking gestelde elektronische interface die het mogelijk maakt het begin en het einde van de activiteiten op de arbeidsplaats evenals de rustpauzes voor elke natuurlijke persoon bedoeld in artikel 23, 1° van de programma wet van 26 december 2022 evenals de aankomst op en het vertrek van de arbeidsplaats voor elke natuurlijke persoon, bedoeld in artikel 23, 2° en 3°, van dezelfde wet onmiddellijk te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 4 en 5 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### cleaning-attendance-royal-decree-2024 p-5970ab0a19f991b3d6ce4724 (cited by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Art. 2. De registraties uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats:
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de Federale Overheidsdienst Beleid en Ondersteuning;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 9 en 10;
3° ze worden uitgevoerd op het ogenblik dat:
- de natuurlijke persoon bedoeld in artikel 23, 1° van de programmawet van 26 december 2022 zijn activiteiten evenals zijn rustpauzes begint en eindigt;
- de natuurlijke persoon bedoeld in artikel 23, 2° en 3° van dezelfde programmawet aankomt op de arbeidsplaats en vertrekt van de arbeidsplaats.
Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 9, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender, dit wil zeggen een verzender die de procedure van authenticatie gevolgd heeft, bepaald in het kader van het gebruik van applicaties die ter beschikking worden gesteld op de portaalsite van de sociale zekerheid, opdat hij zich daarna kan authentifieren wanneer hij meldingen doet via de ter beschikking gestelde beveiligde kanalen.
HOOFDSTUK II. - Uitvoering van artikel 25, § 3, van de programmawet van 26 december 2022
Afdeling 1. - De eigenschappen van het registratiesysteem en de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren
```

### cleaning-attendance-royal-decree-2024 p-8c5b538aa5e08c9402fbac7e (context by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Art. 3. De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 24, § 2, eerste lid, 2° en 3°, van de programmawet van 26 december 2022 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 24, § 1, eerste lid, 2°, van dezelfde wet.
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (cited by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Art. 24. � 1. Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:
1� door middel van een registratiesysteem; of
2� door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
� 2. Het registratiesysteem, bedoeld in � 1, eerste lid, 1�, omvat:
1� een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
Afdeling 4. - Registratiegegevens en verwerking ervan
Onderafdeling 1. - Registratiegegevens
```

### programme-act-2022-12-26 p-6c7148898fa1096b613572df (context by lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91)

```text
Art. 25. � 1. Het registratiesysteem bedoeld in artikel 24, � 1, eerste lid, 1�, en de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, geven de volgende gegevens weer:
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats;
3� de hoedanigheid waarin een natuurlijke persoon zich bevindt op de arbeidsplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;
6� het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats evenals rustpauzes.
� 2. De gegevens, bedoeld in � 1, zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
� 3. Na advies van de Gegevensbeschermingsautoriteit, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid:
1� de eigenschappen van het registratiesysteem;
2� de nadere regels betreffende het bijhouden van het registratiesysteem;
3� de inlichtingen die het registratiesysteem moet bevatten betreffende de op te nemen gegevens;
4� de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5� de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6� welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.
Onderafdeling 2. - Verwerkingsverantwoordelijke
```

### employment-contracts-act-1978 p-fb0232a8c155288ce2e38827 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 64.
<Opgeheven bij W 2013-12-26/08, art. 39, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-3658082d7645ea8e83eb21e2 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65.� 1. Onder concurrentiebeding wordt verstaan het beding waarbij de werkman de verbintenis aangaat bij zijn vertrek uit de onderneming geen soortgelijke activiteiten uit te oefenen, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden bij een concurrerende werkgever, waardoor hij de mogelijkheid heeft de onderneming, die hij heeft verlaten, nadeel te berokkenen door de kennis, die eigen is aan die onderneming en die hij op industrieel of op handelsgebied in die onderneming heeft verworven, voor zichzelf of ten voordele van een concurrerende onderneming aan te wenden.
� 2. Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.277 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.921 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.418 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.912 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 27.597 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.093 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorie�n van functies of op functies die bij een in paritair comit� of paritair subcomit� gesloten collectieve arbeidsovereenkomst zijn bepaald. Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure, mogen de categorie�n van functies of de functies worden aangeduid op ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : de bedragen van 16 100 EUR en 32 200 EUR worden bij indexering respectievelijk gebracht op 25.277 EUR) en op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 25.921 EUR en op 51.842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
```

### employment-contracts-act-1978 p-fa025020104bb5b9697c95c4 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.418 EUR en op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.912 EUR en 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 27.597 EUR en 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : de bedragen van 16.100 EUR en van 32.200 EUR worden bij indexering gebracht op 28.093 EUR en op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 28.580 EUR en 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 29.729 EUR en 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.327 EUR en 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.535 EUR en 61.071 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 31.467 EUR en 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.254 EUR en 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.886 EUR en 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.203 EUR en 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.221 EUR en 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 12 februari 1970 betreffende het afwijkingsbeding van niet-mededinging.
Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie�n van functies of voor de functies die bij een in paritair comit� of paritair subcomit� gesloten collectieve arbeidsovereenkomst zijn uitgesloten. Bij ontstentenis van bij vorengenoemde paritaire organen gesloten overeenkomst en na mislukking van de verzoeningsprocedure, kunnen deze categorie�n van functies of deze functies worden vastgesteld op ondernemingsniveau volgens de in � 2, tweede en derde lid, van onderhavig artikel bepaalde procedure. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
```

### employment-contracts-act-1978 p-e7e3fe1de06796c2fbc7a4c4 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
De geldigheid van elk concurrentiebeding is bovendien ondergeschikt aan de navolgende voorwaarden :
1� het moet betrekking hebben op soortgelijke activiteiten;
2� het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius. Het mag niet verder reiken dan 's lands grondgebied;
3� het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;
4� het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding.
Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding. De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen.
Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de be�indiging van de overeenkomst voorafgaan.
Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt. De paritaire comit�s of de paritaire subcomit�s kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak.
Het beding dat aan de bepalingen van onderhavig artikel voldoet, heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden.
Indien de werkman het concurrentiebeding overtreedt, is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in � 2, vijfde lid, 4�, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen. Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen, inzonderheid rekening houdend met de veroorzaakte schade en met de werkelijke duur van de periode tijdens welke het beding werd nagekomen. De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade.
```

### employment-contracts-act-1978 p-6bf5409d86120884f90aaa59 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
----------
(1)<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f89a793ba392a82a1bbe6c59 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65/1.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### annual-holidays-laws-1971 p-567b0b5bb6ff7c0d176ee65a (context by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 9.[1 § 1.]1 (Het bedrag van het vakantiegeld wordt door de Koning vastgelegd, na advies van de Nationale Arbeidsraad en van het bevoegde Beheerscomité, onder de vorm van een percentage van de bezoldigingen van het vakantiedienstjaar, die als basis gediend hebben voor de berekening van de verschuldigde bijdrage voor de samenstelling van bedoeld vakantiegeld, eventueel vermeerderd door een fictieve bezoldiging voor de inactiviteitsdagen die met (dagen normale werkelijke arbeid) gelijkgesteld zijn.) <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
Voor de hoofdarbeiders, (met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) de zeevarende officieren en daarmede gelijkgestelde personen (...), mag de Koning in de door Hem bepaalde gevallen en onder de door Hem vastgestelde voorwaarden een andere basis of wijze van berekening voorschrijven dan deze welke bepaald zijn bij het vorig lid. <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
De rechthebbenden van een overleden (hoofdarbeider) (,behalve wanneer het gaat om een persoon onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hem geleverde artistieke prestaties en/of de door hem geproduceerde artistieke werken,) kunnen onmiddellijk betaling vragen van elk vakantiegeld verworven gedurende het lopend dienstjaar en van dat verworven gedurende het verlopen dienstjaar, indien ze hem nog niet werden uitbetaald. <W 1998-02-22/43, art. 187, 013; Inwerkingtreding : 13-03-1998> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
[1 § 2. In afwijking van § 1, wordt het vakantiegeld van de gelegenheidsarbeiders, in de zin van artikel 31ter, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot her-ziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, van de werkgevers die onder het paritair comité voor het hotelbedrijf ressorteren of die onder het paritair comité voor de uitzendarbeid ressorteren, wanneer de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf, berekend overeenkomstig artikel 41bis van het voornoemd koninklijk besluit van 28 november 1969 [2 en wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet]2.]1
----------
(1)<W 2014-04-25/77, art. 33, 032; Inwerkingtreding : 01-10-2013>
(2)<W 2015-11-16/05, art. 22, 034; Inwerkingtreding : 01-12-2015>
```

### annual-holidays-laws-1971 p-6d0d6f6dd9798d7c19cdc3a6 (cited by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 9bis. <W 2002-12-24/31, art. 169, 023; Inwerkingtreding : 10-01-2003> De Koning bepaalt de personen aan wie het vakantiegeld van een overleden arbeider of leerling-arbeider wordt uitbetaald, de volgorde waarin die personen dat voordeel kunnen genieten, alsmede de na te leven vormvereisten voor het verkrijgen van kwestieuze betaling en de termijn waarin de eventuele aanvraag moet worden ingediend.
```

### annual-holidays-laws-1971 p-4600dedc07860508b9071ada (context by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 10. Onverminderd de bepalingen bedoeld bij artikel 11, bepaalt de Koning de met (dagen normale werkelijke arbeid) gelijkgestelde inactiviteitsdagen, de voorwaarden waaronder zij kunnen in aanmerking worden genomen, alsmede het fictief loon dat voor de berekening van het vakantiegeld van de gelijkgestelde dagen als grondslag moet dienen. <KB 2001-06-10/58, art. 15, 020; Inwerkingtreding : 01-01-2003>
Op voorstel van het betrokken paritair orgaan en na raadpleging van de Nationale Arbeidsraad, kan de Koning aan sommige nijverheidstakken afwijkingen toestaan van de bepalingen van het eerste lid.
```

### annual-holidays-royal-decree-1967 p-2c9931ca088087dbd3792716 (context by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 23.<KB 22-6-1979, art. 1> § 1. (Het vakantiegeld wordt aan de arbeider uitgekeerd op het ogenblik dat hij zijn vakantie neemt en, in geval van splitsing van de vakantie naar aanleiding van zijn hoofdvakantie en, dit ten vroegste op 2 mei van het vakantiejaar.) <KB 1997-04-23/50, art. 1, 021; Inwerkingtreding : 01-01-1997>
De werkgever moet de datum van de vakantie, of eventueel van de hoofdvakantie, ten minste zes weken voor het met vakantie gaan mededelen aan het vakantiefonds.
§ 2. In afwijking van § 1, zal in de ondernemingen die ressorteren onder het Paritair Comité van diamantnijverheid en handel het vakantiegeld ter dekking van de vierde vakantieweek aan de handarbeiders worden uitgekeerd op het tijdstip dat deze vakantie genomen wordt.
§ 3. [1 Onverminderd de bijzondere regelen waarin kan worden voorzien door de organieke besluiten der bijzondere vakantiefondsen, wordt het vakantiegeld aan de werknemer via overschrijving uitbetaald.
In afwijking van het eerste lid kan op aanvraag van de werknemer, ingediend met een gewone brief, de betaling ook gebeuren per circulaire cheque of door middel van elk ander internationaal betaalmiddel.
De eventuele uitgiftekosten zijn ten laste van de werknemer.]1
(§ 4. De verplichte vermeldingen die moeten voorkomen in de mededelingszone van de betalingsorders van de Rijksdienst voor jaarlijkse vakantie en de bijzondere vakantiefondsen zijn de naam en voornaam van de rechthebbende, de aard en de periode waarop de betaling betrekking heeft, evenals het referentienummer.) <KB 1997-11-24/48, art. 1, 022; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2011-02-03/18, art. 1, 046; Inwerkingtreding : 01-01-2011>
```

### annual-holidays-royal-decree-1967 p-3c29d8b7ca7f840b0151338a (cited by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 24. <KB 2003-11-09/35, art. 1, 036; Inwerkingtreding : 01-01-2004> In geval van overlijden van de gerechtigde op een vakantiegeld voor arbeider of leerling-arbeider wordt het verschuldigde vakantiegeld uitbetaald in volgende orde :
1° aan de echtgenoot met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
2° aan de kinderen met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
3° aan ieder persoon met wie de arbeider of leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
4° aan de persoon die in de verplegingskosten tussengekomen is, beperkt tot het bedrag van de werkelijk gedragen kosten;
5° aan de persoon die de begrafeniskosten heeft betaald, beperkt tot het bedrag van de werkelijk gedragen kosten.
Het verschuldigd vakantiegeld wordt van ambtswege aan de in het eerste lid, 1°, beoogde rechthebbende en, bij ontstentenis van deze, aan de in het eerste lid, 2°, beoogde rechthebbenden uitbetaald. Het bewijs wordt, wat de voorwaarde van samenleving betreft, gehaald uit de informatiegegevens die in het Rijksregister opgenomen en bewaard worden krachtens artikel 3, eerste lid, 5° van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, behoudens de gevallen waarin uit andere hiertoe aangevoerde bewijsmiddelen blijkt dat de in aanmerking te nemen toestand niet of niet langer meer overeenstemt met voornoemde vermeldingen in het Rijksregister.
De overige hierboven vermelde rechthebbenden die dit vakantiegeld te hunnen voordele wensen te bekomen, richten een aanvraag rechtstreeks tot de Rijksdienst voor jaarlijkse vakantie of het bevoegd Bijzonder vakantiefonds. De aanvraag, gedateerd en ondertekend, wordt opgemaakt op een formulier conform het door het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie, goedgekeurd model. De burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had of de burgemeester van de gemeente waar de overledene samenleefde met één der in het eerste lid, 3°, bedoelde personen bevestigt de juistheid van de op dit formulier vermelde gegevens en ondertekent dit mede. De personen bedoeld in het eerste lid, 4° en 5°, kunnen de aanvraag laten ondertekenen door de burgemeester van hun hoofdverblijfplaats.
Op straffe van verval worden de aanvragen tot uitbetaling van het vakantiegeld ingediend binnen een termijn van één jaar. Die termijn gaat in op de dag van het overlijden van de gerechtigde of op de dag van de verzending van de kennisgeving van de beslissing indien dit plaats had na het overlijden.
Wanneer de kennisgeving aan de afzender teruggezonden wordt wegens het overlijden van de gerechtigde, wordt bij ontstentenis van de in het eerste lid, 1° en 2° bedoelde personen, een nieuwe kennisgeving gezonden aan de burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had. De burgemeester bezorgt die kennisgeving aan de persoon die, krachtens het eerste lid, voor de uitbetaling van dit vakantiegeld in aanmerking komt.
Afdeling II- Aanvullende vakantie voor jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-d75249462be063d36f05ae14 (context by lk-ea87c840-c361-49fd-ae1a-709eaf4a720a)

```text
Art. 25. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
(NOTA : de wijziging van dit artikel door KB 2001-06-10/60, art. 18, is niet kunnen verwerkt worden ; de wetgever heeft geen rekening gehouden met de laatste wijziging aangebracht door KB 2001-06-13/32 : zie de gearchiveerde versie nr. 031. Art. 18 van KB 2001-06-10/60 werd trouwens bij KB 2003-03-12/42, art. 1, ingetrokken.)
```

