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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 66d99d7c8e5ac9277415bebe8be21f564031ab0b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 66d99d7c8e5ac9277415bebe8be21f564031ab0b"
 }
]
```

## lk-03c3850a-79e4-437e-bb3d-23c42d7f0580

- inputSha256: `20f7cedc091f95135db756f899c79f1a3b95c90c4683331017e57f9aae3a99ed`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","kind":"prohibition","title":"REACH Annex XVII entry 82, paragraph 1: from 23 October 2030 PFAS must not be placed on the market or used in firefighting foam at 1 mg/l or more for the sum of all PFAS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"82. Per- en polyfluoralkylstoffen (PFAS), gedefinieerd als: stoffen die ten minste één volledig gefluoreerd methyl- (CF3) of methyleen- (CF2) koolstofatoom bevatten (zonder eraan gebonden H/Cl/Br/I)."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"b) “blusschuim”: elk mengsel voor de bestrijding van branden met schuim, met inbegrip van, maar niet beperkt tot, brandbestrijdingsschuimconcentraten en -oplossingen voor de productie van schuim;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"2. Lid 1 is niet van toepassing op:\na) ►C15 perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen; ◄\nb) ►C15 lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14 PFCA’s), met inbegrip van zouten daarvan en alle combinaties van deze producten, waarvoor een beperking geldt op grond van vermelding 68; ◄\nc) undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"3. Bij het bepalen van de concentratie van de som van alle PFAS worden de stoffen waarop de afwijking van lid 2 van toepassing is, in de bepaling opgenomen."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"4. In afwijking van lid 1 mag de concentratie van PFAS in fluorvrij blusschuim afkomstig van de volgens de beste beschikbare technieken gereinigde apparatuur, met uitzondering van draagbare blustoestellen, niet hoger zijn dan 50 mg/l voor de som van alle PFAS."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 oktober 2035 in blusschuim voor:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"a) tot en met 23 april 2027 voor:"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 23 oktober 2035 voor de in lid 5, punt c), vermelde gevallen."},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."}],"actor":{"text":"Anyone who places PFAS in firefighting foam on the market or uses it","evidenceIds":["e1"]},"action":{"text":"Must not place PFAS on the market or use them in firefighting foam in a concentration of 1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]},"conditions":[{"text":"PFAS: substances that contain at least one fully fluorinated methyl (CF3) or methylene (CF2) carbon atom, without H, Cl, Br or I attached to it.","evidenceIds":["e2"]},{"text":"Firefighting foam: any mixture for fighting fires with foam, including foam concentrates and solutions for producing foam (paragraph 11(b)).","evidenceIds":["e3"]}],"exceptions":[{"text":"Paragraph 1 does not apply to substances regulated elsewhere: PFOS, PFOA and PFHxS with their salts and related compounds listed in Annex I to Regulation (EU) 2019/1021; C9-C14 PFCAs with their salts and combinations restricted under entry 68; and PFHxA with its salts and related substances for uses restricted under entry 79. These substances still count when the sum of all PFAS is determined (paragraph 3).","evidenceIds":["e4","e5"]},{"text":"Paragraph 4: fluorine-free foam from equipment that was cleaned according to the best available techniques, except portable extinguishers, may contain PFAS up to 50 mg/l for the sum of all PFAS.","evidenceIds":["e6"]},{"text":"Paragraph 5 has dated derogations for placing on the market (portable extinguishers; until 23 October 2035 inclusive for listed sites and vessels), and paragraph 6 dated derogations for use (point (a) until 23 April 2027, portable extinguishers until 31 December 2030, and the cases of paragraph 5(c) until 23 October 2035, each inclusive).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Article 67(1): the restrictions of Annex XVII do not apply to manufacture, placing on the market or use of a substance in scientific research and development.","evidenceIds":["e15"]}],"timing":[{"text":"From 23 October 2030.","evidenceIds":["e1"]}],"quantities":[{"text":"Sum of all PFAS of 1 mg/l or more in the firefighting foam. Below that concentration the entry does not apply; an unknown concentration does not show that the foam is outside it.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: the legal effect of derogations that end before 23 October 2030. The general prohibition in paragraph 1 starts only on that date, while several derogations in paragraphs 5 and 6 end earlier (23 October 2026 and 23 April 2027). Read literally, paragraph 1 does not yet prohibit the activity in between; read by the purpose of a dated derogation, the activity would already have to stop at the end date. The archived text does not settle this. Do not infer from the date of 23 October 2030 that the activity is still permitted after the earlier end date.","The derogations for portable extinguishers have their own records: lk-2e436e67-e4bb-489c-a2c0-205d97b60746 (placing on the market) and lk-5596f916-b0d7-4e74-a871-537807035b73 (use). The derogations of paragraphs 5(c), 6(a) and 6(c), the conditions of use from 23 October 2026 in paragraph 7 and the labelling rules of paragraphs 8 to 10 are not worked out here.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5686ab17-d190-4e42-a335-0be939870caf","evidenceIds":["e1"],"note":"General prohibition of paragraph 1, split from the composite record."}]}
```

## lk-5596f916-b0d7-4e74-a871-537807035b73

- inputSha256: `1dd3c3a6e19b57348f5610136d0208fefd3e0fc9b8faea6b002ea59ffd6a946c`
- dependencyDigests: `{"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580": "20f7cedc091f95135db756f899c79f1a3b95c90c4683331017e57f9aae3a99ed"}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5596f916-b0d7-4e74-a871-537807035b73","kind":"exception","title":"REACH Annex XVII entry 82, paragraph 6(b): PFAS firefighting foam in portable extinguishers may be used until 31 December 2030","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"Met ingang van 23 oktober 2026 wordt het gebruik van PFAS in blusschuim in een concentratie van 1 mg/l of meer voor de som van alle PFAS overeenkomstig lid 1 en lid 6, punt c), onderworpen aan de voorwaarden van dit lid."}],"actor":{"text":"Anyone who uses PFAS firefighting foam in portable extinguishers","evidenceIds":["e1","e2"]},"action":{"text":"May, by derogation from paragraph 1, use PFAS in firefighting foam in a concentration of 1 mg/l or more for the sum of all PFAS in portable extinguishers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Portable fire extinguisher: an extinguisher designed to be carried and operated by hand with a working mass of no more than 20 kg (EN 3-7), a wheeled extinguisher of up to 150 litres (EN 1866), or an aerosol dispenser for fire extinguishing (EN 16856) (paragraph 11(a)).","evidenceIds":["e3"]},{"text":"The derogation covers use only. Placing portable extinguishers on the market has its own derogation with earlier end dates in paragraph 5(a) and (b).","evidenceIds":["e1","e4","e5","e6"]}],"timing":[{"text":"Until 31 December 2030 inclusive. The prohibition of paragraph 1 starts on 23 October 2030.","evidenceIds":["e2","e7"]},{"text":"From 23 October 2026 paragraph 7 sets conditions for the use of PFAS firefighting foam \"in accordance with paragraph 1 and paragraph 6(c)\". It does not name paragraph 6(b).","evidenceIds":["e8"]}],"quantities":[{"text":"1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: whether the conditions of use in paragraph 7 also apply to portable extinguishers, before 23 October 2030 or after it. Paragraph 7 names paragraph 1 and paragraph 6(c), not paragraph 6(b), and the archived text gives no further explanation.","The rules on collection, treatment and labelling of unused foam stocks and waste are separate and are not covered here.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5686ab17-d190-4e42-a335-0be939870caf","evidenceIds":["e1"],"note":"Derogation for use in portable extinguishers, split from the composite record."},{"type":"EXCEPTION_TO","target":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","evidenceIds":["e1"],"note":"Paragraph 6 derogates from the prohibition in paragraph 1."}]}
```

## lk-727c97a5-36e0-40e1-921a-10185950f5ec

- inputSha256: `1b9044815e42ae6a13e7bf0a9c8512e59204f91bf392fc01b50410ce0f2abf6e`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-bd691e957b30648241956734 (context), eu-regulation-2017-1151/p-996a23a89e00c37f411096f2 (cited), eu-regulation-2017-1151/p-9d81a102e5e0534b926929ea (context), eu-regulation-2017-1151/p-0f270d7a385fcfce0eed7259 (context), eu-regulation-2017-1151/p-6192dfe80d87899647d750d8 (cited), eu-regulation-2017-1151/p-acc1197a59fabf9ac5d9600a (cited), eu-regulation-2017-1151/p-ffb731bdea3d0162a2aa3dc6 (context), eu-regulation-2017-1151/p-4d016f486689a8bbd6c8f7e8 (cited), eu-regulation-2017-1151/p-ba025f0ff1b593b79910a2cd (context), eu-regulation-2017-1151/p-1474ec327ef1874fe7de8636 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-727c97a5-36e0-40e1-921a-10185950f5ec","kind":"definition","title":"Regulation (EU) 2017/1151, Annex I, explanatory note: OBD standard \"Euro 6-2\" means all Euro 6 OBD requirements with the definitive OBD limit values; the Annex XI point it cites for those values is absent from the current text","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-996a23a89e00c37f411096f2","quote":"OBD-norm „Euro 6-2” = alle OBD-voorschriften van Euro 6 maar met definitieve OBD-grenswaarden zoals bepaald in punt 2.3.3 van bijlage XI;"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-6192dfe80d87899647d750d8","quote":"▼M5\nBIJLAGE XI\nBoorddiagnosesystemen (obd-systemen) voor motorvoertuigen"},{"id":"e3","sourceId":"eu-regulation-2017-1151","passageId":"p-4d016f486689a8bbd6c8f7e8","quote":"►M5\nVERORDENING (EU) 2023/443 VAN DE COMMISSIE van 8 februari 2023"},{"id":"e4","sourceId":"eu-regulation-2017-1151","passageId":"p-6192dfe80d87899647d750d8","quote":"2. ALGEMENE EISEN\nVoor deze bijlage gelden de voorschriften voor OBD-systemen in punt 6.8 van VN-Reglement nr. 154.\n3. ADMINISTRATIEVE BEPALINGEN BETREFFENDE GEBREKEN VAN OBD-SYSTEMEN"},{"id":"e5","sourceId":"eu-regulation-2017-1151","passageId":"p-acc1197a59fabf9ac5d9600a","quote":"3.2. De verwijzing naar de „OBD-grenswaarden” in punt 4.2.2 van bijlage C5 bij VN-Reglement nr. 154 wordt gelezen als een verwijzing naar de OBD-grenswaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154."}],"actor":{"text":"Type-approval classification users.","evidenceIds":["e1"]},"action":{"text":"OBD standard \"Euro 6-2\" means all Euro 6 OBD requirements with the definitive OBD limit values. The note says that these values are laid down in point 2.3.3 of Annex XI. In the archived consolidation of 13 August 2026 that reference finds nothing: Annex XI, in the text of Regulation (EU) 2023/443, has a point 2 without subpoints, which applies the OBD requirements of point 6.8 of UN Regulation No 154.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"For the provisions on deficiencies of OBD systems, point 3.2 of the current Annex XI reads the \"OBD limit values\" as those in table 4A of point 6.8.2 of UN Regulation No 154.","evidenceIds":["e5"]}],"limitations":["UNKNOWN: which numerical limit values apply to a vehicle designated \"Euro 6-2\", in particular one approved under the earlier Annex XI. Missing sources: Annex XI as it stood before Regulation (EU) 2023/443 (old point 2.3.3), and UN Regulation No 154 (point 6.8.2, table 4A). The archived text does not say that table 4A replaces the old point 2.3.3 for this note.","The OBD norm is not the same as the vehicle emission classification, registration status or regional low-emission-zone eligibility.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im3): the outdated reference to Annex XI point 2.3.3 and the current content of Annex XI were added. Not yet independently reviewed."]}
```

## lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f

- inputSha256: `7110d9271048fbba3d9b2ada7c25004ab5dbb97365dfd7665540d088f6300437`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0ac57ddd7dffb7bcd0f7ed3c (context), eu-machinery-directive-2006-42/p-05c46cf3ffe33895b5a4a6fe (cited), eu-machinery-directive-2006-42/p-ade0229d07a57ae0aa090f7e (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-43266a902fd890552970d989 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.4.2.2: interlocking movable guards must block hazardous machine functions until closed and command a stop when opened, and must also lock where the danger zone can be reached before the risk has ceased","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-05c46cf3ffe33895b5a4a6fe","quote":"Beweegbare afschermingen met blokkeervoorziening moeten gecombineerd zijn met een vergrendelinrichting die:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-05c46cf3ffe33895b5a4a6fe","quote":"voorkomt dat gevaarlijke machinefuncties in werking treden totdat de afscherming gesloten is, en"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-05c46cf3ffe33895b5a4a6fe","quote":"een opdracht tot stopzetting geeft wanneer de afscherming niet meer gesloten is."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-05c46cf3ffe33895b5a4a6fe","quote":"Wanneer het mogelijk is dat een bediener de gevarenzone bereikt voordat het risico dat voortvloeit uit de gevaarlijke machinefuncties is geweken, moeten de beweegbare afschermingen met blokkeervoorziening niet alleen met een vergrendelinrichting, maar ook met een voorziening voor het vergrendelen van de afscherming worden gecombineerd die:\n—\nvoorkomt dat gevaarlijke machinefuncties in werking treden voordat de afscherming gesloten en vergrendeld is, en"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ade0229d07a57ae0aa090f7e","quote":"de afscherming gesloten en vergrendeld houdt totdat het risico van verwonding door de gevaarlijke machinefuncties is geweken."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e4"]},"action":{"text":"Must combine interlocking movable guards with an interlocking device that prevents hazardous machine functions from starting until the guard is closed and gives a stop command whenever the guard is no longer closed. Where an operator can reach the danger zone before the risk from the hazardous machine functions has ceased, the interlocking device alone is not enough: the guard must also be combined with a guard locking device that prevents hazardous machine functions from starting until the guard is closed and locked, and keeps the guard closed and locked until the risk of injury from those functions has ceased.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e7"]},{"text":"The guard locking device is required, in addition to the interlocking device, where an operator can reach the danger zone before the risk from the hazardous machine functions has ceased.","evidenceIds":["e5"]}],"exceptions":[{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e8"]}],"timing":[{"text":"Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Art. 51(2)) and applies in general from that date; some of its articles apply on other dates (Art. 54).","evidenceIds":["e9","e10"]},{"text":"Member States may not impede the making available on the market of products placed on the market in conformity with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Art. 52(1)).","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions. The corresponding requirement of Regulation (EU) 2023/1230 was not compared.","Other requirements of point 1.4.2.2 are not part of this record: the guard must as far as possible stay attached to the machinery when open and be adjustable only by an intentional action. The requirement on a missing or faulty component is recorded in lk-b9e016c3-a8d1-42b7-9c3e-ace8f13b0009.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im3): the guard locking rule, the addressee under Art. 5(1), the general principles of Annex I and the repeal and transition dates were added. Not yet independently reviewed."]}
```

## lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004

- inputSha256: `aeb834297048e5d0aa890607c5cca36a27436627999725904531b594bbba360b`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-cae60e611a5cfc2f0bb48843 (context), eu-cyber-resilience-act-2024-2847/p-025f9c0332917d7a8d92208c (cited), eu-cyber-resilience-act-2024-2847/p-033a198a79f41609190697cb (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (cited), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004","kind":"reference","title":"CRA Article 13(25): for a Union-wide dependency assessment decided by the ADCO, market surveillance authorities may ask manufacturers of the product categories concerned for their software bills of materials","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-025f9c0332917d7a8d92208c","quote":"Daartoe kunnen markttoezichtautoriteiten fabrikanten van dergelijke categorieën producten met digitale elementen verzoeken de desbetreffende softwarestuklijsten als bedoeld in deel II, punt 1, van bijlage I te verstrekken."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-025f9c0332917d7a8d92208c","quote":"Om te beoordelen of de lidstaten en de Unie als geheel afhankelijk zijn van softwarecomponenten en met name van componenten die als vrije en opensourcesoftware kunnen worden aangemerkt, kan de ADCO besluiten een EU-brede afhankelijkheidsbeoordeling uit te voeren voor specifieke categorieën producten met digitale elementen."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ce4a6f566c1dcc4e210af04e","quote":"kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Market surveillance authority","evidenceIds":["e1"]},"action":{"text":"May ask manufacturers of the categories of products with digital elements for which the ADCO has decided to carry out a Union-wide dependency assessment to provide the relevant software bills of materials referred to in Annex I, Part II, point 1.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The administrative cooperation group (ADCO) has decided to carry out a Union-wide dependency assessment for the specific category of products with digital elements concerned. The purpose is to assess how far the Member States and the Union as a whole depend on software components, in particular free and open-source components.","evidenceIds":["e2"]},{"text":"The request serves that assessment and goes to manufacturers of products in that category.","evidenceIds":["e2","e1"]}],"timing":[{"text":"The Regulation applies from 11 December 2027 (Article 71(2)). Article 13(25) is not among the provisions that apply earlier (Article 14 from 11 September 2026; Chapter IV from 11 June 2026).","evidenceIds":["e4","e5"]},{"text":"Products placed on the market before 11 December 2027 are covered only if they are substantially modified from that date (Article 69(2)). The derogation in Article 69(3) concerns only the Article 14 obligations.","evidenceIds":["e6","e7"]}],"limitations":["The provision is a discretionary power of the authority; the record type \"reference\" is used because there is no type for a power. Article 13(25) does not itself say that the manufacturer must comply with the request, nor when. The general duty to provide information on a reasoned request is in Article 13(22) and is not covered here.","No ADCO decision to carry out such an assessment was found in the archive; whether one exists is UNKNOWN.","The scope and exclusions of Article 2 are not modelled here. Whether a given product is covered, or who is its manufacturer, is not decided; that includes Flie.","Read in the archived Dutch consolidated text, which is for information only; the authentic Official Journal text, corrigenda, delegated and implementing acts and later amendments are not archived. The English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005

- inputSha256: `26bbf718c6b6d4de4956e6ef8360b0374666b38a514e2041d0acaaa3a43f0903`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-024cd3fb60c54c8281103724 (context), eu-cyber-resilience-act-2024-2847/p-a64c4fd7451e46c5aa055a30 (cited), eu-cyber-resilience-act-2024-2847/p-de99a811566a62f4972ad1f4 (context), eu-cyber-resilience-act-2024-2847/p-d5b0479adce21af9418bb085 (cited), eu-cyber-resilience-act-2024-2847/p-bac246b027fe8835a6202f20 (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005","kind":"exception","title":"CRA Article 69(2) and (3): for products placed on the market before 11 December 2027 the Regulation applies only after a substantial modification from that date, except that the Article 14 reporting obligations apply to all of them","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-a64c4fd7451e46c5aa055a30","quote":"De verplichtingen van artikel 14, lid 1, zijn van toepassing op opensourcesoftwarestewards voor zover zij betrokken zijn bij de ontwikkeling van de producten met digitale elementen. De verplichtingen van artikel 14, leden 3 en 8, zijn van toepassing op opensourcesoftwarestewards voor zover ernstige incidenten die gevolgen hebben voor de beveiliging van producten met digitale elementen van invloed zijn op de netwerk- en informatiesystemen die door de opensourcesoftwarestewards voor de ontwikkeling van dergelijke producten worden geleverd."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-d5b0479adce21af9418bb085","quote":"“ingrijpende wijziging”: een wijziging van het product met digitale elementen nadat het in de handel is gebracht, die gevolgen heeft voor de conformiteit van het product met digitale elementen met de essentiële cyberbeveiligingsvereisten van deel I van bijlage I of leidt tot een wijziging van het beoogde doel waarvoor het product met digitale elementen is beoordeeld;"},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Manufacturers; for the Article 14 obligations also open-source software stewards, within the limits of Article 24(3)","evidenceIds":["e3","e4","e2"]},"action":{"text":"Must meet the requirements of the Regulation for a product placed on the market before 11 December 2027 only if that product is substantially modified from that date. The obligations of Article 14 apply regardless of such a modification.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The product with digital elements falls within the scope of the Regulation and was placed on the market before 11 December 2027.","evidenceIds":["e1","e2"]},{"text":"\"Substantial modification\" is defined in Article 3(30): a change after the product was placed on the market that affects its compliance with the essential cybersecurity requirements of Annex I, Part I, or that changes the intended purpose for which it was assessed.","evidenceIds":["e5"]}],"exceptions":[{"text":"The obligations of Article 14 apply, by derogation from Article 69(2), to all in-scope products placed on the market before 11 December 2027.","evidenceIds":["e2"]}],"timing":[{"text":"Article 14 applies from 11 September 2026. The Regulation otherwise applies from 11 December 2027, except Chapter IV (Articles 35 to 51), which applies from 11 June 2026 (Article 71(2)).","evidenceIds":["e6","e7"]}],"limitations":["Other operators may also have duties under the Regulation (for example importers, distributors, or a person treated as manufacturer after a substantial modification); their position under Article 69 is not worked out here.","Article 69(1), on existing EU type-examination certificates and approval decisions, is not covered here.","The scope and exclusions of Article 2 are not modelled here. Whether a given product is covered, or who is its manufacturer, is not decided; that includes Flie.","Read in the archived Dutch consolidated text, which is for information only; the authentic Official Journal text, corrigenda, delegated and implementing acts and later amendments are not archived. The English wording is a translation.","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-0f7cef38ac2831358a42b610 (context by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580, lk-5596f916-b0d7-4e74-a871-537807035b73)

```text
4. Mogen vanaf 10 april 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, in:
a) brandblusschuim en brandbestrijdingsschuimconcentraten voor opleiding en voor tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
b) brandblusschuim en brandbestrijdingsschuimconcentraten voor openbare brandweerdiensten, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU van het Europees Parlement en de Raad (*31) vallen en zij het schuim en de uitrusting uitsluitend voor dat doel gebruiken.
5. Mogen vanaf 10 oktober 2029 niet in de handel worden gebracht of worden gebruikt in brandblusschuim en brandbestrijdingsschuimconcentraten voor de burgerluchtvaart (met inbegrip van burgerluchthavens) in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA verwante stoffen.
6. De leden 1, 2, 4 en 5 zijn niet van toepassing op stoffen met een perfluoralkylgroep met de formule C6F13- die rechtstreeks met een zwavelatoom is verbonden, die verboden zijn in bijlage I bij Verordening (EU) 2019/1021 van het Europees Parlement en de Raad (*32).
7. In afwijking van lid 1 is dat lid niet van toepassing op voorwerpen en mengsels die vóór 10 oktober 2026 in de handel zijn gebracht.
8. In afwijking van lid 2 is dat lid niet van toepassing op voorwerpen die vóór 10 oktober 2027 in de handel zijn gebracht.
9. Voor de toepassing van deze vermelding zijn aan PFHxA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in PFHxA.
▼M81
80. N,N-Dimethylaceetamide (DMAC)
CAS-nr. 127-19-5
EG-nr. 204-826-4
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 13 mg/m3 voor langetermijnblootstelling via inademing en 1,8 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 23 juni 2029 van toepassing op het in de handel brengen voor gebruik of op het gebruik als oplosmiddel bij de vervaardiging van synthetische of kunstmatige vezels.
81. 1-ethylpyrrolidine-2-on (NEP)
CAS-nr. 2687-91-4
EG-nr. 220-250-6
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 4,0 mg/m3 voor langetermijnblootstelling via inademing en 2,4 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
```

### eu-reach-regulation-1907-2006 p-f4427e67485e037aa0792851 (cited by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580, lk-5596f916-b0d7-4e74-a871-537807035b73)

```text
▼M83
82. Per- en polyfluoralkylstoffen (PFAS), gedefinieerd als: stoffen die ten minste één volledig gefluoreerd methyl- (CF3) of methyleen- (CF2) koolstofatoom bevatten (zonder eraan gebonden H/Cl/Br/I).
1. Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS.
2. Lid 1 is niet van toepassing op:
a) ►C15 perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen; ◄
b) ►C15 lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14 PFCA’s), met inbegrip van zouten daarvan en alle combinaties van deze producten, waarvoor een beperking geldt op grond van vermelding 68; ◄
c) undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79.
3. Bij het bepalen van de concentratie van de som van alle PFAS worden de stoffen waarop de afwijking van lid 2 van toepassing is, in de bepaling opgenomen.
4. In afwijking van lid 1 mag de concentratie van PFAS in fluorvrij blusschuim afkomstig van de volgens de beste beschikbare technieken gereinigde apparatuur, met uitzondering van draagbare blustoestellen, niet hoger zijn dan 50 mg/l voor de som van alle PFAS.
De Commissie evalueert deze afwijking uiterlijk op 23 oktober 2030.
5. In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:
a) tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;
b) tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;
c) tot en met 23 oktober 2035 in blusschuim voor:
i) inrichtingen die onder Richtlijn 2012/18/EU vallen. Burgerluchtvaart (met inbegrip van burgerluchthavens) valt niet onder deze afwijking;
ii) installaties die deel uitmaken van de offshore olie- en gasindustrie;
iii) militaire vaartuigen;
iv) civiele schepen die vóór 23 oktober 2025 werden uitgerust met blusschuim aan boord.
6. In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:
a) tot en met 23 april 2027 voor:
```

### eu-reach-regulation-1907-2006 p-b196152b124e0262551535e7 (cited by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580, lk-5596f916-b0d7-4e74-a871-537807035b73)

```text
i) opleiding en tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
ii) openbare brandweerdiensten en particuliere brandweerdiensten die de functie van openbare brandweer uitoefenen, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU vallen en zij het schuim en de apparatuur uitsluitend voor dat doel gebruiken;
b) tot en met 31 december 2030 in draagbare blustoestellen;
c) tot en met 23 oktober 2035 voor de in lid 5, punt c), vermelde gevallen.
De Commissie evalueert de in punt c) bedoelde afwijkingen vóór het einde van de geldigheidsduur van die afwijking.
7. Met ingang van 23 oktober 2026 wordt het gebruik van PFAS in blusschuim in een concentratie van 1 mg/l of meer voor de som van alle PFAS overeenkomstig lid 1 en lid 6, punt c), onderworpen aan de voorwaarden van dit lid. De gebruiker:
a) zorgt ervoor dat blusschuim uitsluitend wordt gebruikt voor branden waarbij ontvlambare vloeistoffen zijn betrokken (branden van klasse B);
b) beperkt de emissies naar de milieucompartimenten en de rechtstreekse en onrechtstreekse blootstelling van de mens aan blusschuim tot het laagste technisch en praktisch haalbare niveau;
c) zorgt ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, voor zover dat technisch en praktisch mogelijk is, gescheiden worden ingezameld en worden verwerkt met het oog op een passende behandeling op zodanige wijze dat de aanwezige hoeveelheid PFAS wordt vernietigd of onomkeerbaar wordt omgezet;
d) stelt een beheerplan voor PFAS-houdend blusschuim op dat specifiek betrekking heeft op de locatie waar het PFAS-houdend blusschuim wordt gebruikt, met daarin onder meer:
i) bijzonderheden over de gebruiksomstandigheden en de volumes van het blusschuim op de locatie, waarbij wordt gedocumenteerd hoe aan de voorwaarden van punt b) is voldaan;
ii) informatie over de inzameling en de passende behandeling overeenkomstig punt c);
iii) bijzonderheden over het soort reiniging, de reinigingsmethoden en het onderhoud van de apparatuur;
iv) plannen die moeten worden uitgevoerd in geval van accidentele lekkage/lozing van blusschuim, in voorkomend geval met inbegrip van de documentatie van de follow-upmaatregelen;
v) een strategie voor de vervanging van PFAS-houdend blusschuim door fluorvrij blusschuim.
Het beheerplan wordt jaarlijks herzien en wordt ten minste 15 jaar ter beschikking gehouden voor inspectie, op verzoek, door de bevoegde autoriteiten.
8. Met ingang van 23 oktober 2026 wordt blusschuim dat in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel wordt gebracht, met uitzondering van draagbare blustoestellen, overeenkomstig lid 10 geëtiketteerd. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar het blusschuim in de handel wordt gebracht.
9. Met ingang van 23 oktober 2026 zorgen gebruikers van PFAS-houdend blusschuim ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, overeenkomstig lid 10 worden geëtiketteerd indien de concentratie van de som van alle PFAS 1 mg/l of meer bedraagt. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar de voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, ontstaan en worden behandeld.
10. Voor de toepassing van de leden 8 en 9 wordt op het etiket onder meer het volgende vermeld: “WAARSCHUWING: Bevat per- en polyfluoralkylstoffen (PFAS) met een concentratie van 1 mg/l of meer voor de som van alle PFAS.”. Deze informatie wordt zichtbaar, leesbaar en onuitwisbaar aangebracht.
11. Voor de toepassing van deze vermelding wordt verstaan onder:
```

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (cited by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580, lk-5596f916-b0d7-4e74-a871-537807035b73)

```text
a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;
b) “blusschuim”: elk mengsel voor de bestrijding van branden met schuim, met inbegrip van, maar niet beperkt tot, brandbestrijdingsschuimconcentraten en -oplossingen voor de productie van schuim;
c) “voorraden niet-gebruikt blusschuim”: blusschuim dat nog niet is gebruikt om branden te bestrijden.
▼M84
83. 2,4-Dinitrotolueen
CAS-nr. 121-14-2
EG-nr. 204-450-0
1. Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt.
2. Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is.
3. Punt 1 is niet van toepassing op:
a) explosieven, zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 2014/28/EU;
b) voorwerpen voor militair gebruik;
c) munitie voor gebruik, in overeenstemming met het nationale recht, door de politie of andere veiligheidsdiensten;
d) speelgoed dat binnen het toepassingsgebied van Verordening (EU) 2025/2509 van het Europees Parlement en de Raad valt (*33);
e) hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/745 vallen;
f) voorwerpen die bestemd zijn om met levensmiddelen in contact te komen en binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
4. Punt 3, a), heeft geen betrekking op:
a) pyrotechnische voorwerpen, zoals gedefinieerd in artikel 3, punt 1, van Richtlijn 2013/29/EU;
b) munitie.
5. Punt 1 is van toepassing met ingang van 11 mei 2029 voor het in de handel brengen en het gebruik van 2,4-dinitrotolueen in de volgende toepassingen, indien zij in de handel worden gebracht voor gebruik in of worden gebruikt in motorvoertuigen zoals gedefinieerd in artikel 3, punt 16, van Verordening (EU) 2018/858 van het Europees Parlement en de Raad (*34):
```

### eu-reach-regulation-1907-2006 p-eed0b9c2e83f3cc98f37b5e9 (context by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580, lk-5596f916-b0d7-4e74-a871-537807035b73)

```text
a) microgasgeneratoren voor gordelspanners en motorkapactuatoren;
b) reserveonderdelen.
6. Punt 1 is niet van toepassing op in punt 5 bedoelde motorvoertuigen die:
a) tussen 11 mei 2027 en 11 mei 2029 in de handel worden gebracht en
b) alleen 2,4-dinitrotolueen in de in punt 5, a) of b), vermelde toepassingen bevatten.
7. Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht.
(*1)
PB L 256 van 7.9.1987, blz. 42.
(*2)
PB L 147 van 9.6.1975, blz. 40.
(*3)
PB L 37 van 13.2.2003, blz. 19.
(*4)
PB L 263 van 9.10.2007, blz. 1.
(*5)
PB L 171 van 9.7.2003, blz. 1.
(*6)
PB L 124 van 9.5.2002, blz. 1.
(*7)
PB L 24 van 29.1.2008, blz. 8.
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580)

```text
Artikel 66
Downstreamgebruikers
1.
Downstreamgebruikers die een stof overeenkomstig artikel 56, lid 2, gebruiken, stellen het Agentschap daarvan binnen drie maanden na de eerste levering van de stof op de hoogte.
2.
Het Agentschap stelt een register op van de downstreamgebruikers die overeenkomstig lid 1 een mededeling hebben gedaan en houdt dit bij. Het Agentschap verleent de bevoegde instanties van de lidstaten toegang tot dit register.
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
HOOFDSTUK 1
Algemene aspecten
```

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (cited by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580)

```text
Artikel 67
Algemene bepalingen
1.
Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
2.
Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn.
3.
Tot 1 juni 2013 kan een lidstaat bestaande en strengere met bijlage XVII verband houdende beperkingen van de vervaardiging, het in de handel brengen en het gebruik van een stof handhaven, mits van die beperkingen kennis is gegeven overeenkomstig het Verdrag. De Commissie stelt een overzicht van deze beperkingen op publiceert dit uiterlijk op 1 juni 2009.
HOOFDSTUK 2
Procedure voor beperkingen
```

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (context by lk-03c3850a-79e4-437e-bb3d-23c42d7f0580)

```text
Artikel 68
Invoering van nieuwe beperkingen en wijziging van bestaande beperkingen
1.
Wanneer aan de vervaardiging, het gebruik of het in de handel brengen van stoffen een onaanvaardbaar risico voor de gezondheid van de mens of voor het milieu is verbonden dat een aanpak op Gemeenschapsniveau vereist, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure zodanig gewijzigd dat aan de vervaardiging, het gebruik of het in de handel brengen van de stoffen, als zodanig of in ►M3 mengsels ◄ of voorwerpen, nieuwe beperkingen worden gesteld of bestaande beperkingen van die bijlage worden gewijzigd volgens de procedure van de artikelen 69 tot en met 73. Voor een dergelijk besluit wordt rekening gehouden met het sociaaleconomische effect van de beperking, met inbegrip van de beschikbaarheid van alternatieven.
De eerste alinea is niet van toepassing op het gebruik van een stof als locatiegebonden geïsoleerd tussenproduct.
▼M3
2.
Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd. De artikelen 69 tot en met 73 zijn niet van toepassing.
▼C1
```

### eu-regulation-2017-1151 p-bd691e957b30648241956734 (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
Brandstofcel
28.5.2029
AT
n.v.t.
n.v.t.
M1, N1 SVM (2)
Brandstofcel
30.6.2030
AT
n.v.t.
n.v.t.
M2, N2 SVM (3)
Brandstofcel
30.6.2031
AZ
n.v.t.
n.v.t.
M1- en N1-voertuigen met een certificaat overeenkomstig punt 2.1.1 van bijlage I
PI, CI
30.6.2030
```

### eu-regulation-2017-1151 p-996a23a89e00c37f411096f2 (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
AZ
n.v.t.
n.v.t.
M2- en N2-voertuigen met een certificaat overeenkomstig punt 2.1.1 van bijlage I
PI, CI
30.6.2031
(1)
Deze beperking is niet van toepassing indien voor een voertuig typegoedkeuring is verleend in overeenstemming met de voorschriften van Verordening (EG) nr. 715/2007 en de uitvoeringsbepalingen daarvan vóór 1 september 2017 in geval van voertuigen uit de categorieën M en N1, klasse I, of vóór 1 september 2018 in geval van voertuigen uit categorie N1, klassen II en III, en categorie N2, overeenkomstig de laatste alinea van artikel 15, lid 4.
▼M6
(2)
Voertuigen van de categorieën M1 en N1 die worden gebouwd door kleine fabrikanten zoals gedefinieerd in artikel 3, punt 48, van Verordening (EU) 2024/1257 of door zeer kleine fabrikanten zoals gedefinieerd in artikel 3, punt 49, van Verordening (EU) 2024/1257.
(3)
Voertuigen van de categorieën M2 en N2 die worden gebouwd door kleine fabrikanten zoals gedefinieerd in artikel 3, punt 48, van Verordening (EU) 2024/1257 of door zeer kleine fabrikanten zoals gedefinieerd in artikel 3, punt 49, van Verordening (EU) 2024/1257.
Verklaring:
OBD-norm „Euro 6-1” = alle OBD-voorschriften van Euro 6 maar met voorlopige OBD-grenswaarden zoals bepaald in punt 2.3.4 van bijlage XI en gedeeltelijk versoepelde IUPR;
OBD-norm „Euro 6-2” = alle OBD-voorschriften van Euro 6 maar met definitieve OBD-grenswaarden zoals bepaald in punt 2.3.3 van bijlage XI;
emissienorm „Euro 6b” = Euro 6-emissievoorschriften, inclusief herziene meetprocedure voor deeltjes, deeltjesaantalnormen (voorlopige waarden voor PI directie inspuiting);
emissienorm „Euro 6c” = RDE-NOx-tests uitsluitend voor monitoringdoeleinden (geen toepassing van niet te overschrijden emissiegrenswaarden), anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE);
emissienorm „Euro 6c-EVAP” = RDE-NOx-tests uitsluitend voor monitoringdoeleinden (geen toepassing van niet te overschrijden emissiegrenswaarden), anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE), herziene testprocedure voor verdampingsemissies;
emissienorm „Euro 6d-TEMP” = RDE-NOx-tests met tijdelijke conformiteitsfactoren, anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE);
```

### eu-regulation-2017-1151 p-9d81a102e5e0534b926929ea (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
▼M3
emissienorm „Euro 6d-TEMP-ISP” = RDE-tests met tijdelijke conformiteitsfactoren, alle Euro 6-emissievoorschriften (met inbegrip van PN RDE) en nieuwe ISC-procedure;
emissienorm „Euro 6d-TEMP-EVAP-ISC” = RDE-NOx-tests met tijdelijke conformiteitsfactoren, alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE), 48H-testprocedure voor verdampingsemissies en nieuwe ISC-procedure;
▼M2
emissienorm „Euro 6d-TEMP-EVAP” = RDE-NOx-tests met tijdelijke conformiteitsfactoren, anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE), herziene testprocedure voor verdampingsemissies;
emissienorm „Euro 6d” = RDE-tests met definitieve conformiteitsfactoren, anders alle Euro 6-uitlaatemissievoorschriften, herziene testprocedure voor verdampingsemissies;
▼M3
emissienorm „Euro 6d-ISC” = RDE-NOx-tests met definitieve conformiteitsfactoren, alle Euro 6-uitlaatemissievoorschriften, 48H-testprocedure voor verdampingsemissies en nieuwe ISC-procedure;
emissienorm „Euro 6d-ISC-FCM” = RDE-NOx-tests met definitieve conformiteitsfactoren, alle Euro 6-uitlaatemissievoorschriften, 48H-testprocedure voor verdampingsemissies, voorzieningen voor monitoring van het brandstofverbruik en/of het elektrische-energieverbruik en nieuwe ISC-procedure;
▼M5
„Euro 6e” = zoals hierboven + RDE-naleving met inachtname van bijgewerkte PEMS-marges, OBFCM voor N2-voertuigen;
„Euro 6e-bis” = zoals hierboven + verhoogde uitgebreide omgevingsomstandigheden voor RDE-naleving + AES-markering + gebruiksfactor op basis van dneb (zie punt 3.2 van bijlage XXI);
„Euro 6e-bis-FCM” Euro 6e-bis-FCMzoals hierboven + gebruiksfactor op basis van dnec (zie punt 3.2. van bijlage XXI).(1)(1) In het geval dat de waarde van dnec verandert na de herziening van 2024 zal een andere letter worden toegewezen aan de voertuigentypen die worden goedgekeurd met de herziene dnec.
zoals hierboven + gebruiksfactor op basis van dnec (zie punt 3.2. van bijlage XXI).(1)
(1) In het geval dat de waarde van dnec verandert na de herziening van 2024 zal een andere letter worden toegewezen aan de voertuigentypen die worden goedgekeurd met de herziene dnec.
▼M2
▼M5
2.
VOORBEELDEN VAN TYPEGOEDKEURINGSNUMMERS
2.1. Onderstaand nummer is een voorbeeld van een typegoedkeuring van een lichte personenauto die voldoet aan Euro 6, met betrekking tot emissienorm „Euro 6d” en OBD-norm „Euro 6-2”, overeenkomstig tabel 1 aangeduid door de letters AJ. De goedkeuring is verleend krachtens de Verordening (EG) nr. 715/2007 (de basisverordening) en Verordening (EU) 2017/1151, die tot uitvoering daarvan strekt. Het is de 17e goedkeuring van deze soort die door Luxemburg wordt afgegeven, aangeduid met de code e13, zonder uitbreidingen. Het vierde en het vijfde onderdeel van het certificaatnummer zijn dus respectievelijk 0017 en 00.
```

### eu-regulation-2017-1151 p-0f270d7a385fcfce0eed7259 (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
Koperstripcorrosie (3 uur bij 50 °C)
classificatie
klasse 1
EN ISO 2160
Zuurgraad (als azijnzuur CH3COOH)
massa %
0,005
ASTM D 1613
EN 15491
mg/l
40
Koolstof-waterstofverhouding
rapport
Koolstof-zuurstofverhouding
rapport
(1)
De in de specificaties vermelde waarden zijn "reële waarden". De grenswaarden zijn vastgesteld aan de hand van ISO 4259, "Petroleum products - Determination and application of precision data in relation to methods of test", terwijl voor het vastleggen van een minimumwaarde rekening is gehouden met een minimumverschil van 2R boven nul. Bij het vaststellen van een maximum- en minimumwaarde was het gebruikte minimumverschil 4R (R = reproduceerbaarheid). Ondanks deze maatregel, die om technische redenen noodzakelijk is, moet de brandstoffabrikant streven naar een nulwaarde als de voorgestelde maximumwaarde 2R bedraagt, en naar de gemiddelde waarde als maximum- en minimumgrenswaarden worden vermeld. Indien moet worden nagegaan of een brandstof al dan niet aan de specificatievoorschriften voldoet, moet ISO 4259 worden toegepast.
(2)
Bij geschillen moeten de in EN ISO 4259 beschreven procedures voor het oplossen van geschillen en voor de interpretatie van de resultaten op basis van de precisie van de testmethode worden toegepast.
(3)
```

### eu-regulation-2017-1151 p-6192dfe80d87899647d750d8 (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
Bij nationale geschillen over het zwavelgehalte moet een beroep worden gedaan op hetzij EN ISO 20846, hetzij EN ISO 20884 overeenkomstig de verwijzing in de nationale bijlage bij EN 228.
(4)
Het eigenlijke zwavelgehalte van de voor de test van type 6 gebruikte brandstof rapporteren.
(5)
Ethanol die aan de specificatie van EN 15376 voldoet, is de enige zuurstofhoudende verbinding die opzettelijk aan deze referentiebrandstof moet worden toegevoegd.
(6)
Het gehalte aan loodvrije benzine mag worden bepaald als 100 min de som van het percentage water en alcoholen.
(7)
Fosfor-, ijzer-, mangaan- of loodhoudende verbindingen mogen niet opzettelijk aan deze referentiebrandstof worden toegevoegd.
BIJLAGE X
Gereserveerd
▼M5
BIJLAGE XI
Boorddiagnosesystemen (obd-systemen) voor motorvoertuigen
1. INLEIDING
1.1. In deze bijlage worden de functionele aspecten van boorddiagnosesystemen (OBD-systemen) ter beheersing van de emissies van motorvoertuigen beschreven.
2. ALGEMENE EISEN
Voor deze bijlage gelden de voorschriften voor OBD-systemen in punt 6.8 van VN-Reglement nr. 154.
3. ADMINISTRATIEVE BEPALINGEN BETREFFENDE GEBREKEN VAN OBD-SYSTEMEN
3.1. De administratieve bepalingen voor gebreken van OBD-systemen zoals vermeld in artikel 6, lid 2, zijn die van punt 4 van bijlage C5 bij VN-Reglement nr. 154, met de volgende uitzonderingen:
```

### eu-regulation-2017-1151 p-acc1197a59fabf9ac5d9600a (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
3.2. De verwijzing naar de „OBD-grenswaarden” in punt 4.2.2 van bijlage C5 bij VN-Reglement nr. 154 wordt gelezen als een verwijzing naar de OBD-grenswaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154.
3.3. Punt 4.6, tweede alinea, van bijlage C5 bij VN-Reglement nr. 154 wordt als volgt gelezen:
„De typegoedkeuringsinstantie deelt haar beslissing mee om een verzoek in verband met een gebrek te accepteren overeenkomstig artikel 6, lid 2.”.
4. TECHNISCHE VEREISTEN
Voor deze bijlage gelden de definities, voorschriften en tests voor OBD-systemen in de punten 3.10, 4, 5.10, 6.8 en bijlage C5 bij VN-Reglement nr. 154. De prestatievoorschriften tijdens het gebruik zijn gespecificeerd in aanhangsel 1.
Aanhangsel 1
PRESTATIES TIJDENS HET GEBRUIK
1.1. Algemene voorschriften
De technische voorschriften en specificaties zijn die van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83, met de in de punten 1.1.1 tot en met 1.1.6 beschreven uitzonderingen en extra voorschriften.
1.1.1. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.5, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
Voor nieuwe typegoedkeuringen en nieuwe voertuigen geldt tot drie jaar na de in artikel 10, leden 4 en 5, van Verordening (EG) nr. 715/2007 genoemde data een IUPR van ten minste 0,1 voor de in punt 3.3.4.7 van bijlage 11 bij VN/ECE-Reglement nr. 83 voorgeschreven bewakingsfunctie.
1.1.2. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.7, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
De fabrikant toont tegenover de goedkeuringsinstantie en, op verzoek, tegenover de Commissie aan dat alle bewakingsfuncties die overeenkomstig bijlage 11, aanhangsel 1, punt 7.6, bij VN/ECE-Reglement nr. 83 door het OBD-systeem moeten worden gemeld, aan deze statistische voorwaarden voldoen, zulks uiterlijk 18 maanden nadat het eerste voertuigtype met IUPR binnen een OBD-familie in de handel is gebracht en vervolgens om de 18 maanden. Daartoe moet voor OBD-families met meer dan 1 000 registraties in de Unie, die tijdens de bemonsteringsperiode worden bemonsterd, de in bijlage II beschreven procedure worden toegepast, onverminderd bijlage 11, aanhangsel 1, punt 7.1.9, bij VN/ECE-Reglement nr. 83.
Behalve de voorschriften van bijlage II en ongeacht het resultaat van de in punt 2 van bijlage II beschreven controle, past de instantie die de goedkeuring heeft verleend, de in aanhangsel 1 van bijlage II beschreven controle van de conformiteit tijdens het gebruik voor IUPR toe in een passend aantal willekeurig bepaalde gevallen. „In een passend aantal willekeurig bepaalde gevallen” wil zeggen dat deze maatregel een afschrikkingseffect heeft op niet-naleving van de voorschriften van punt 3 van deze bijlage of op het verstrekken van gemanipuleerde, valse of niet-representatieve gegevens voor de controle. Als geen bijzondere omstandigheden gelden en geen bijzondere omstandigheden door de typegoedkeuringsinstanties kunnen worden aangetoond, wordt de aselecte toepassing van de controle van de conformiteit tijdens het gebruik op 5 % van de OBD-families waarvoor typegoedkeuring is verleend, toereikend geacht voor de naleving van dit voorschrift. Daartoe kunnen de typegoedkeuringsinstanties regelingen treffen met de fabrikant om dubbele tests van een bepaalde OBD-familie te beperken, zolang deze regelingen geen afbreuk doen aan het afschrikkingseffect van de controle van de conformiteit tijdens het gebruik door de typegoedkeuringsinstantie zelf op niet-naleving van de voorschriften van punt 3 van deze bijlage. Gegevens die in het kader van monitoringtestprogramma’s door de lidstaten zijn verzameld, mogen voor de controles van de conformiteit tijdens het gebruik worden aangewend. Op verzoek verstrekken de typegoedkeuringsinstanties de Commissie en andere typegoedkeuringsinstanties gegevens over de uitgevoerde controles en aselecte controles van de conformiteit tijdens het gebruik, inclusief over de toegepaste methoden om te bepalen in welke gevallen de aselecte controle van de conformiteit tijdens het gebruik wordt uitgevoerd.
1.1.3. Niet-naleving van de voorschriften van bijlage 11, aanhangsel 1, punt 7.1.6, bij VN/ECE-Reglement nr. 83, vastgesteld door in punt 1.1.2 van dit aanhangsel of in bijlage 11, aanhangsel 1, punt 7.1.9, van VN/ECE-Reglement nr. 83 beschreven tests, wordt beschouwd als inbreuk waarvoor de in artikel 13 van Verordening (EG) nr. 715/2007 vermelde sancties worden opgelegd. Dit belet niet dat dergelijke sancties ook kunnen worden getroffen bij andere inbreuken op andere bepalingen van Verordening (EG) nr. 715/2007 of van deze verordening, waarin niet uitdrukkelijk naar artikel 13 van Verordening (EG) nr. 715/2007 wordt verwezen.
1.1.4. Bijlage 11, aanhangsel 1, punt 7.6.1, bij VN/ECE-Reglement nr. 83 wordt vervangen door:
„7.6.1.
Het OBD-systeem maakt overeenkomstig de in punt 6.5.3.2, onder a), van bijlage C5 bij VN-Reglement nr. 154 melding van het aantal ontstekingscycli en de algemene noemer, alsook van de afzonderlijke tellers en noemers voor de volgende bewakingsfuncties, als die overeenkomstig deze bijlage op het voertuig aanwezig moeten zijn:
a)
katalysatoren (afzonderlijke melding voor elke cilinderrij);
```

### eu-regulation-2017-1151 p-ffb731bdea3d0162a2aa3dc6 (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
02017R1151 — NL — 13.08.2026 — 005.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2017/1151 VAN DE COMMISSIE
van 1 juni 2017
tot aanvulling van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van Richtlijn 2007/46/EG van het Europees Parlement en de Raad, Verordening (EG) nr. 692/2008 van de Commissie en Verordening (EU) nr. 1230/2012 van de Commissie en tot intrekking van Verordening (EG) nr. 692/2008 van de Commissie
(Voor de EER relevante tekst)
(PB L 175 van 7.7.2017, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2017/1154 VAN DE COMMISSIE van 7 juni 2017
L 175
708
7.7.2017
►M2
VERORDENING (EU) 2017/1347 VAN DE COMMISSIE van 13 juli 2017
```

### eu-regulation-2017-1151 p-4d016f486689a8bbd6c8f7e8 (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
L 192
1
24.7.2017
►M3
VERORDENING (EU) 2018/1832 VAN DE COMMISSIE van 5 november 2018
L 301
1
27.11.2018
M4
VERORDENING (EU) 2020/49 VAN DE COMMISSIE van 21 januari 2020
L 17
1
22.1.2020
►M5
VERORDENING (EU) 2023/443 VAN DE COMMISSIE van 8 februari 2023
L 66
1
2.3.2023
►M6
VERORDENING (EU) 2026/1791 VAN DE COMMISSIE van 23 juli 2026
```

### eu-regulation-2017-1151 p-ba025f0ff1b593b79910a2cd (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
L 1791
1
24.7.2026
Gerectificeerd bij:
C1
Rectificatie, PB L 256, 4.10.2017, blz. 11 (2017/1154)
C2
Rectificatie, PB L 056, 28.2.2018, blz. 66 (2017/1151)
C3
Rectificatie, PB L 195, 23.7.2019, blz. 47 (2018/1832)
►C4
Rectificatie, PB L 263, 16.10.2019, blz. 41 (2018/1832)
►C5
Rectificatie, PB L 90779, 8.10.2025, blz. 1 (Verordening (EU) 2023/443)
▼B
VERORDENING (EU) 2017/1151 VAN DE COMMISSIE
van 1 juni 2017
tot aanvulling van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van Richtlijn 2007/46/EG van het Europees Parlement en de Raad, Verordening (EG) nr. 692/2008 van de Commissie en Verordening (EU) nr. 1230/2012 van de Commissie en tot intrekking van Verordening (EG) nr. 692/2008 van de Commissie
(Voor de EER relevante tekst)
```

### eu-regulation-2017-1151 p-1474ec327ef1874fe7de8636 (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
b)
zuurstof-/uitlaatgassensoren, inclusief secundaire zuurstofsensoren (afzonderlijke melding voor elke sensor);
c)
verdampingssysteem;
d)
EGR-systeem;
e)
VVT-systeem;
f)
secundaire-luchtsysteem;
g)
deeltjesvanger/-filter:
h)
NOx-nabehandelingssysteem (bv. NOx-absorberende inrichting, NOx-systeem met reagens/katalysator);
i)
compressordrukregelsysteem.”
1.1.5. Punt 7.6.2 van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83 wordt als volgt gelezen:
„7.6.2.
Voor specifieke onderdelen of systemen met meervoudige bewakingsfuncties, waarvan overeenkomstig dit punt melding moet worden gemaakt (bv. de zuurstofsensor van cilinderrij 1 kan meerdere bewakingsfuncties hebben voor sensorrespons of andere sensorkenmerken), volgt het OBD-systeem afzonderlijk de tellers en noemers voor elke specifieke bewakingsfunctie, maar maakt het alleen melding van de overeenkomstige teller en noemer voor de specifieke bewakingsfunctie met de laagste getalverhouding. Als twee of meer specifieke bewakingsfuncties een identieke verhouding hebben, worden voor het specifieke onderdeel de overeenkomstige teller en noemer voor de specifieke bewakingsfunctie met de hoogste noemer gemeld.”.
1.1.6. Naast de voorschriften van punt 7.6.2 van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83 is het volgende van toepassing:
```

### eu-machinery-directive-2006-42 p-0ac57ddd7dffb7bcd0f7ed3c (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
instelbare afschermingen als bedoeld in punt 1.4.2.3, waardoor de toegang beperkt wordt tot de bij de werkzaamheden gebruikte bewegende delen waarvan de toegang nodig is.
1.3.9. Risico's ten gevolge van niet-gecontroleerde bewegingen
Wanneer een machinedeel tot stilstand is gebracht, moet iedere verschuiving vanuit die stilstandpositie door ongeacht welke andere oorzaak dan het hanteren van de bedieningsorganen, worden voorkomen of dusdanig zijn dat ze geen enkel gevaar oplevert.
1.4. VEREISTE KENMERKEN VAN DE AFSCHERMINGEN EN BEVEILIGINGSINRICHTINGEN
1.4.1. Algemene eisen
Afschermingen en beveiligingsinrichtingen:
—
moeten stevig zijn uitgevoerd,
—
moeten stevig op hun plaats worden gehouden,
—
mogen geen bijkomende gevaren met zich brengen,
—
mogen niet op eenvoudige wijze omzeild of buiten werking gesteld kunnen worden,
—
moeten voldoende ver van de gevarenzone verwijderd zijn,
—
moeten het zicht op het verloop van het werk zo min mogelijk belemmeren, en
—
moeten de noodzakelijke werkzaamheden voor het aanbrengen en/of vervangen van de gereedschappen en voor de onderhoudswerkzaamheden mogelijk maken, waarbij de toegang nauwlettend wordt beperkt tot de sector waar het werk moet worden verricht, zo mogelijk zonder dat de afscherming moet worden verwijderd of de beveiligingsinrichting moet worden uitgeschakeld.
```

### eu-machinery-directive-2006-42 p-05c46cf3ffe33895b5a4a6fe (cited by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Tevens moeten de afschermingen, voorzover mogelijk, bescherming bieden tegen het wegspringen of vallen van materialen of voorwerpen en tegen de emissies voortgebracht door de machine.
1.4.2. Bijzondere eisen voor afschermingen
1.4.2.1. Vaste afschermingen
Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschappen kunnen worden geopend of verwijderd.
Bij demontage moeten de bevestigingsmiddelen met de afschermingen of de machine verbonden blijven.
Waar mogelijk, mogen afschermingen niet zonder hun bevestigingsmiddelen op hun plaats kunnen blijven.
1.4.2.2. Beweegbare afschermingen met blokkeervoorziening
Beweegbare afschermingen met blokkeervoorziening moeten:
—
wanneer geopend, zoveel mogelijk met de machine verbonden blijven,
—
zodanig worden ontworpen en gebouwd dat ze enkel met een opzettelijke handeling kunnen worden afgesteld.
Beweegbare afschermingen met blokkeervoorziening moeten gecombineerd zijn met een vergrendelinrichting die:
—
voorkomt dat gevaarlijke machinefuncties in werking treden totdat de afscherming gesloten is, en
—
een opdracht tot stopzetting geeft wanneer de afscherming niet meer gesloten is.
Wanneer het mogelijk is dat een bediener de gevarenzone bereikt voordat het risico dat voortvloeit uit de gevaarlijke machinefuncties is geweken, moeten de beweegbare afschermingen met blokkeervoorziening niet alleen met een vergrendelinrichting, maar ook met een voorziening voor het vergrendelen van de afscherming worden gecombineerd die:
—
voorkomt dat gevaarlijke machinefuncties in werking treden voordat de afscherming gesloten en vergrendeld is, en
```

### eu-machinery-directive-2006-42 p-ade0229d07a57ae0aa090f7e (cited by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
—
de afscherming gesloten en vergrendeld houdt totdat het risico van verwonding door de gevaarlijke machinefuncties is geweken.
Beweegbare afschermingen met blokkeervoorziening moeten zodanig worden ontworpen dat het ontbreken van of een defect aan een van de onderdelen het op gang brengen van gevaarlijke machinefuncties verhindert of gevaarlijke machinefuncties tot stilstand brengt.
1.4.2.3. Instelbare afschermingen die de toegang beperken
Instelbare afschermingen die de toegang beperken tot de bewegende delen die voor de werkzaamheden strikt noodzakelijk zijn, moeten:
—
afhankelijk van de aard van de te verrichten werkzaamheden, met de hand of automatisch instelbaar zijn,
—
gemakkelijk kunnen worden ingesteld zonder het gebruik van gereedschap.
1.4.3. Bijzondere eisen voor beveiligingsinrichtingen
Beveiligingsinrichtingen moeten zodanig worden ontworpen en ingebouwd in het besturingssysteem dat:
—
de bewegende delen niet in beweging kunnen worden gesteld zolang zij binnen het bereik van de bediener zijn;
—
personen de bewegende delen tijdens de beweging niet kunnen bereiken, en
—
het ontbreken van of een defect aan een van de onderdelen het op gang brengen verhindert of de bewegende delen tot stilstand brengt.
De veiligheidsvoorzieningen moeten enkel met een opzettelijke handeling kunnen worden ingesteld.
1.5. RISICO'S INGEVOLGE ANDERE GEVAREN
1.5.1. Risico ten gevolge van de elektriciteitsvoorziening
```

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Artikel 4
Markttoezicht
▼M2
1.
De lidstaten treffen alle dienstige maatregelen om te waarborgen dat machines uitsluitend in de handel gebracht en/of in bedrijf gesteld kunnen worden indien zij voldoen aan de erop van toepassing zijnde bepalingen van de richtlijn en geen gevaar opleveren voor de veiligheid en de gezondheid van personen en, in voorkomend geval, huisdieren en goederen en, indien van toepassing, het milieu, wanneer zij op passende wijze worden geïnstalleerd en onderhouden en overeenkomstig hun bestemming of in redelijkerwijze voorzienbare omstandigheden worden gebruikt.
▼B
2.
De lidstaten treffen alle dienstige maatregelen om ervoor te zorgen dat niet voltooide machines uitsluitend in de handel kunnen worden gebracht indien zij voldoen aan de erop van toepassing zijnde bepalingen van deze richtlijn.
3.
Door de lidstaten worden autoriteiten gecreëerd of aangewezen die bevoegd zijn om te controleren of machines en niet voltooide machines met de leden 1 en 2 in overeenstemming zijn.
4.
De lidstaten stellen de taken, organisatie en bevoegdheden van de in lid 3 bedoelde bevoegde autoriteiten vast en stellen de Commissie en de andere lidstaten hiervan en van eventuele latere wijzigingen in kennis.
```

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Artikel 5
In de handel brengen en in bedrijf stellen
1.
De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:
a)
zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;
b)
zich ervan vergewissen dat het in bijlage VII, afdeling A, bedoelde technisch dossier beschikbaar is;
c)
inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;
d)
de procedures ter beoordeling van de overeenstemming uitvoeren, overeenkomstig artikel 12;
e)
de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;
f)
overeenkomstig artikel 16 de CE-markering aanbrengen.
2.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld.
3.
De fabrikant of diens gemachtigde moet, ten behoeve van de in artikel 12 bedoelde procedure, beschikken over of toegang hebben tot de middelen die nodig zijn om zich ervan te vergewissen dat de machine voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage I.
```

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-43266a902fd890552970d989 (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Wanneer de machine een stroomvoorziening heeft, moet zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle gevaren in verband met elektriciteit worden of kunnen worden voorkomen.
De veiligheidsdoelstellingen van Richtlijn 73/23/EEG zijn van toepassing op machines. Evenwel vallen de verplichtingen betreffende de overeenstemmingsbeoordeling en het in de handel brengen en/of de inbedrijfstelling van machines, wat betreft de gevaren door elektriciteit, uitsluitend onder de bepalingen van de richtlijn.
1.5.2. Risico's door statische elektriciteit
De machine moet zodanig zijn ontworpen en gebouwd dat accumulatie van elektrostatische lading die gevaar kan opleveren, wordt verhinderd of beperkt, en/of uitgerust met een systeem van massaverbinding.
1.5.3. Risico's ten gevolge van energievoorziening andere dan elektrische
Indien de machine door een andere energiebron dan elektriciteit wordt aangedreven, moet de machine zodanig zijn ontworpen, gebouwd en uitgerust dat alle risico's voortvloeiend uit het gebruik van deze energiebronnen worden voorkomen.
1.5.4. Risico's ten gevolge van montagefouten
Voor de hand liggende fouten bij het monteren of opnieuw monteren van bepaalde onderdelen waardoor risico's kunnen ontstaan, moeten onmogelijk gemaakt worden door het ontwerp en de bouw van deze onderdelen of anders door aanwijzingen op de onderdelen zelf en/of op de behuizing. Dezelfde aanwijzingen moeten zijn aangebracht op de bewegende delen en/of de behuizing ervan, indien men de richting van de beweging moet kennen om risico te voorkomen.
In voorkomend geval moet de gebruiksaanwijzing aanvullende informatie over deze risico's geven.
Indien een gebrekkige aansluiting risico kan opleveren, moeten verkeerde verbindingen uitgesloten zijn door het ontwerp ervan, of, anders, door aanwijzingen op de aan te sluiten elementen en, indien van toepassing, op de aansluitingsmiddelen.
1.5.5. Risico's ten gevolge van extreme temperaturen
Er moeten voorzieningen worden getroffen om elk risico voor verwondingen door aanraking van of geringe afstand tot onderdelen of materialen met een hoge of zeer lage temperatuur te voorkomen.
Tevens moeten de nodige voorzieningen worden getroffen om het risico van het uitwerpen van warm of zeer koud materiaal te voorkomen of er bescherming tegen te bieden.
1.5.6. Risico's door brand
De machine moet zodanig zijn ontworpen en gebouwd dat elk risico van brand of oververhitting, veroorzaakt door de machine zelf of door gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machine geproduceerde of gebruikte stoffen, wordt vermeden.
1.5.7. Risico's door ontploffing
De machine moet zodanig zijn ontworpen en gebouwd dat de machine zelf en de gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machine geproduceerde of gebruikte stoffen geen risico van ontploffing opleveren.
De machine moet, wat betreft de risico's van ontploffing door gebruik in een omgeving met ontploffingsgevaar, in overeenstemming zijn met de specifieke communautaire richtlijnen.
1.5.8. Risico's door geluid
De machine moet zodanig zijn ontworpen en gebouwd dat risico's als gevolg van de emissie van luchtgeluid tot een minimum worden teruggebracht, rekening houdend met de vooruitgang van de techniek en de beschikbaarheid van middelen om geluid te verminderen, in het bijzonder bij de bron.
```

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Artikel 29
Adressaten
Deze richtlijn is gericht tot de lidstaten.
BIJLAGE I
Essentiële veiligheids- en gezondheidseisen betreffende het ontwerp en de bouw van machines
ALGEMENE BEGINSELEN
1. De fabrikant van een machine of diens gemachtigde garandeert dat een risicobeoordeling wordt uitgevoerd om na te gaan welke veiligheids- en gezondheidseisen op die machine van toepassing zijn; bij ontwerp en bouw van de machine moet vervolgens rekening worden gehouden met de resultaten van deze risicobeoordeling.
Via het herhalen van bovenbedoelde risicobeoordeling en -beperking dient de fabrikant of diens gemachtigde:
—
de grenzen van de machines te bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan,
—
na te gaan welke gevaren door de machines kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn,
—
de risico's in te schatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat deze zich voordoet,
—
de risico's te beoordelen teneinde, overeenkomstig de doelstelling van deze richtlijn, te bepalen of risicoreductie vereist is,
—
de gevaren weg te nemen of de aan deze gevaren verbonden risico's te verminderen door de toepassing van beschermende maatregelen in de in punt 1.1.2, onder b) vastgestelde volgorde.
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd.
```

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
▼M2
4. Deze bijlage bestaat uit verschillende delen. Het eerste deel heeft een algemene werkingssfeer en is van toepassing op alle soorten machines. In de andere delen wordt verwezen naar bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan. Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4.
▼B
1. ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN
1.1. ALGEMEEN
1.1.1. Definities
In deze bijlage wordt verstaan onder:
a)
„gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
„gevarenzone”: zone in en/of rondom een machine waar een persoon blootstaat aan gevaar voor zijn veiligheid of gezondheid;
c)
„blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
„bediener”: persoon die een machine installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
„risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel of aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
„afscherming”: een machineonderdeel dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Artikel 50
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten.
2.
De lidstaten stellen de Commissie uiterlijk op ►C1 20 oktober 2026 ◄ van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
HOOFDSTUK IX
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Artikel 51
Intrekkingen
1.
Richtlijn 73/361/EEG wordt ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 73/361/EEG gelden als verwijzingen naar deze verordening.
2.
Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-9db02e7c-0c9d-4ad2-91b5-ade8b4e1000f)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-cyber-resilience-act-2024-2847 p-cae60e611a5cfc2f0bb48843 (context by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004)

```text
Fabrikanten vermelden de naam, de geregistreerde handelsnaam of het geregistreerde merk van de fabrikant en het postadres, het e-mailadres of andere digitale contactgegevens, alsook, in voorkomend geval, de website waarop contact met de fabrikant kan worden opgenomen, op het product met digitale elementen, op de verpakking ervan of in een bij het product met digitale elementen gevoegd document. Die informatie wordt ook opgenomen in de in bijlage II vermelde informatie en instructies voor de gebruiker. De contactgegevens worden gesteld in een taal die de gebruikers en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
17.
Voor de toepassing van deze verordening wijzen fabrikanten een centraal contactpunt aan om gebruikers in staat te stellen rechtstreeks en snel met hen te communiceren, onder meer om de melding van kwetsbaarheden van het product met digitale elementen te vergemakkelijken.
Fabrikanten zorgen ervoor dat het centraal contactpunt gemakkelijk te identificeren is voor de gebruikers. Zij nemen het centrale contactpunt ook op in de in bijlage II vermelde informatie en instructies voor de gebruiker.
Het centrale contactpunt biedt gebruikers de mogelijkheid om de communicatiemiddelen van hun voorkeur te kiezen en beperkt die middelen niet tot geautomatiseerde hulpmiddelen.
18.
Fabrikanten zorgen ervoor dat producten met digitale elementen vergezeld gaan van de in bijlage II vermelde informatie en instructies voor de gebruiker, op papier of in elektronische vorm. Die informatie en instructies worden verstrekt in een taal die de gebruikers en markttoezichtautoriteiten gemakkelijk kunnen begrijpen. Zij zijn duidelijk, begrijpelijk en leesbaar. Zij maken de veilige installatie, de veilige werking en het veilig gebruik van producten met digitale elementen mogelijk. Fabrikanten houden de in bijlage II vermelde informatie en instructies voor de gebruiker gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is, ter beschikking van de gebruikers en de markttoezichtautoriteiten. Wanneer die informatie en instructies online worden verstrekt, zorgen de fabrikanten ervoor dat ze toegankelijk, gebruiksvriendelijk en online beschikbaar zijn gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is.
19.
Fabrikanten zorgen ervoor dat de einddatum van de in lid 8 bedoelde ondersteuningsperiode, met inbegrip van ten minste de maand en het jaar, op het moment van aankoop op gemakkelijk toegankelijke wijze duidelijk en begrijpelijk wordt gespecificeerd en, in voorkomend geval, op het product met digitale elementen, op de verpakking ervan of met digitale middelen.
Indien dat in verband met de aard van het product met digitale elementen technisch haalbaar is, stellen fabrikanten gebruikers door de weergave van een notificatie ervan op de hoogte dat hun product met digitale elementen het einde van de ondersteuningsperiode heeft bereikt.
20.
Fabrikanten verstrekken een kopie van de EU-conformiteitsverklaring of een vereenvoudigde EU-conformiteitsverklaring bij het product met digitale elementen. Wanneer een vereenvoudigde EU-conformiteitsverklaring wordt verstrekt, bevat die het juiste internetadres waarop de volledige EU-conformiteitsverklaring kan worden geraadpleegd.
21.
Vanaf het in de handel brengen en gedurende de ondersteuningsperiode nemen fabrikanten die weten of die redenen hebben om aan te nemen dat het product met digitale elementen of de door de fabrikant ingestelde processen niet in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van bijlage I, onmiddellijk de nodige corrigerende maatregelen om dat product met digitale elementen of de processen van de fabrikant in overeenstemming te brengen, of om het product zo nodig uit de handel te nemen of terug te roepen.
22.
Fabrikanten verstrekken op een met redenen omkleed verzoek van een markttoezichtautoriteit aan die autoriteit, in een taal die die autoriteit gemakkelijk kan begrijpen, alle informatie en documentatie, schriftelijk of in elektronische vorm, die nodig is om de conformiteit van het product met digitale elementen en van de door de fabrikant ingestelde processen met de essentiële cyberbeveiligingsvereisten van bijlage I aan te tonen. Fabrikanten verlenen op verzoek van die autoriteit medewerking aan alle maatregelen die zijn genomen om de cyberbeveiligingsrisico’s van het product met digitale elementen dat zij in de handel hebben gebracht, weg te nemen.
23.
Een fabrikant die zijn activiteiten stopzet en daardoor niet in staat is aan deze verordening te voldoen, stelt de betrokken markttoezichtautoriteiten, voordat de stopzetting van de activiteiten van kracht wordt, alsook, met alle beschikbare middelen en voor zover mogelijk, de gebruikers van de betrokken producten met digitale elementen die in de handel zijn gebracht, in kennis van de aanstaande stopzetting van de activiteiten.
24.
De Commissie kan door middel van uitvoeringshandelingen, rekening houdend met Europese of internationale normen en beste praktijken, het formaat en de elementen van de in deel II, punt 1, van bijlage I bedoelde softwarestuklijst specificeren. Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-025f9c0332917d7a8d92208c (cited by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004)

```text
25.
Om te beoordelen of de lidstaten en de Unie als geheel afhankelijk zijn van softwarecomponenten en met name van componenten die als vrije en opensourcesoftware kunnen worden aangemerkt, kan de ADCO besluiten een EU-brede afhankelijkheidsbeoordeling uit te voeren voor specifieke categorieën producten met digitale elementen. Daartoe kunnen markttoezichtautoriteiten fabrikanten van dergelijke categorieën producten met digitale elementen verzoeken de desbetreffende softwarestuklijsten als bedoeld in deel II, punt 1, van bijlage I te verstrekken. Op basis van die informatie kunnen de markttoezichtautoriteiten aan de ADCO geanonimiseerde en geaggregeerde informatie over softwareafhankelijkheden verstrekken. De ADCO dient een verslag over de resultaten van de afhankelijkheidsbeoordeling in bij de op grond van artikel 14 van Richtlijn (EU) 2022/2555 opgerichte samenwerkingsgroep.
```

### eu-cyber-resilience-act-2024-2847 p-033a198a79f41609190697cb (context by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004)

```text
Artikel 14
Rapportageverplichtingen van fabrikanten
1.
Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elke actief uitgebuite kwetsbaarheid in het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van die actief uitgebuite kwetsbaarheid melding via het op grond van artikel 16 opgerichte centrale meldingsplatform.
2.
Ten behoeve van de in lid 1 bedoelde melding dient de fabrikant het volgende in:
a)
een vroegtijdige waarschuwing over een actief uitgebuite kwetsbaarheid, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen, met vermelding, in voorkomend geval, van de lidstaten op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;
b)
tenzij de relevante informatie reeds is verstrekt, een kwetsbaarheidsmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van de actief uitgebuite kwetsbaarheid, waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over het desbetreffende product met digitale elementen, de algemene aard van de uitbuiting en van de betroffen kwetsbaarheid, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen, en waarin in voorkomend geval ook wordt aangegeven hoe gevoelig de fabrikant de gemelde informatie acht;
c)
tenzij de relevante informatie reeds is verstrekt, een eindverslag, uiterlijk 14 dagen nadat een corrigerende of risicobeperkende maatregel beschikbaar is, waarin ten minste het volgende is opgenomen:
i)
een beschrijving van de kwetsbaarheid, inclusief de ernst en de gevolgen ervan;
ii)
indien beschikbaar, informatie over elke kwaadwillige actor die de kwetsbaarheid heeft uitgebuit of die de kwetsbaarheid aan het uitbuiten is;
iii)
details over de beveiligingsupdate of andere corrigerende maatregelen die beschikbaar zijn gesteld om de kwetsbaarheid te verhelpen.
3.
Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elk ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van dat incident melding via het op grond van artikel 16 opgerichte centrale meldingsplatform.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
ESSENTIËLE CYBERBEVEILIGINGSVEREISTEN
Deel I Cyberbeveiligingsvereisten met betrekking tot de eigenschappen van producten met digitale elementen
1) Producten met digitale elementen worden zodanig ontworpen, ontwikkeld en geproduceerd dat zij een passend cyberbeveiligingsniveau op basis van de risico’s waarborgen.
2) Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:
a)
op de markt worden aangeboden zonder bekende uitbuitbare kwetsbaarheden;
b)
op de markt worden aangeboden met een standaard beveiligde configuratie, tenzij anders overeengekomen tussen de fabrikant en de zakelijke gebruiker met betrekking tot een product met digitale elementen op maat, met inbegrip van de mogelijkheid om het product in zijn oorspronkelijke toestand te herstellen;
c)
garanderen dat kwetsbaarheden kunnen worden aangepakt door middel van beveiligingsupdates, waaronder, indien van toepassing, door automatische beveiligingsupdates die worden geïnstalleerd binnen een passende termijn en die als standaardinstelling zijn ingeschakeld, met een duidelijk en gebruiksvriendelijk opt-outmechanisme, door de melding van beschikbare updates aan gebruikers, en door de mogelijkheid om die tijdelijk uit te stellen;
d)
zorgen voor bescherming tegen ongeoorloofde toegang door middel van passende controlemechanismen, met inbegrip van maar niet beperkt tot authenticatie-, identiteits- of toegangsbeheersystemen, en melding maken van eventuele ongeoorloofde toegang;
e)
de vertrouwelijkheid van opgeslagen, verzonden of anderszins verwerkte persoonsgegevens of andere gegevens beschermen, bijvoorbeeld door relevante inactieve gegevens of gegevens in overdracht met behulp van geavanceerde mechanismen te versleutelen, en door andere technische middelen te gebruiken;
f)
de integriteit van opgeslagen, verzonden of anderszins verwerkte gegevens, persoonsgegevens of andere gegevens, commando’s, programma’s en configuraties beschermen tegen manipulatie of wijziging die niet door de gebruiker is toegestaan, en melding maken van beschadiging;
g)
```

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (cited by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
uitsluitend persoons- of andere gegevens verwerken die toereikend en ter zake dienend zijn en beperkt zijn tot wat noodzakelijk is met betrekking tot het beoogde doel van het product met digitale elementen (minimale gegevensverwerking);
h)
de beschikbaarheid van essentiële en basisfuncties beschermen, ook na een incident, onder meer door middel van weerbaarheids- en beperkingsmaatregelen tegen denial of serviceaanvallen;
i)
de negatieve impact van de producten zelf of van verbonden apparaten op de beschikbaarheid van diensten die door andere apparaten of netwerken worden geleverd, tot een minimum beperken;
j)
worden ontworpen, ontwikkeld en geproduceerd om kwetsbaarheden voor aanvallen, met inbegrip van externe interfaces, te beperken;
k)
worden ontworpen, ontwikkeld en geproduceerd om de gevolgen van een incident te beperken met behulp van passende mechanismen en technieken om uitbuiting te beperken;
l)
beveiligingsgerelateerde informatie verstrekken door relevante interne activiteiten te registreren en te monitoren, met inbegrip van de toegang tot of wijziging van gegevens, diensten of functies, met een opt-outmechanisme voor de gebruiker;
m)
gebruikers de mogelijkheid bieden om alle gegevens en instellingen veilig en gemakkelijk permanent te verwijderen en, indien die gegevens naar andere producten of systemen kunnen worden overgedragen, ervoor zorgen dat dat op een veilige manier gebeurt.
Deel II Vereisten inzake de respons op kwetsbaarheden
Fabrikanten van producten met digitale elementen moeten:
1)
kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;
2)
in verband met de risico’s die verbonden zijn aan producten met digitale elementen, kwetsbaarheden onverwijld aanpakken en verhelpen, onder meer door beveiligingsupdates te verstrekken; indien technisch haalbaar moeten nieuwe beveiligingsupdates afzonderlijk van de functionaliteitsupdates worden verstrekt;
3)
```

### eu-cyber-resilience-act-2024-2847 p-932661a36c657c87d0cd444c (context by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004)

```text
de beveiliging van het product met digitale elementen op doeltreffende en regelmatige wijze testen en evalueren;
4)
zodra een beveiligingsupdate beschikbaar is gesteld, informatie delen en openbaar maken over verholpen kwetsbaarheden, met inbegrip van een beschrijving van de kwetsbaarheden, informatie aan de hand waarvan gebruikers het betreffende product met digitale elementen kunnen identificeren, de gevolgen van de kwetsbaarheden, de ernst ervan en duidelijke en toegankelijke informatie die gebruikers helpt de kwetsbaarheden te verhelpen; in naar behoren gemotiveerde gevallen kunnen fabrikanten, wanneer zij van mening zijn dat de beveiligingsrisico’s van openbaarmaking zwaarder wegen dan de beveiligingsvoordelen, het openbaar maken van informatie over een verholpen kwetsbaarheid uitstellen totdat de gebruikers de mogelijkheid hebben gekregen de desbetreffende patch uit te voeren;
5)
een beleid inzake gecoördineerde openbaarmaking van kwetsbaarheden invoeren en handhaven;
6)
maatregelen nemen om het delen van informatie over potentiële kwetsbaarheden in hun product met digitale elementen en in componenten van derden in dat product te vergemakkelijken, onder meer door een contactadres te verstrekken voor de melding van de kwetsbaarheden die in het product met digitale elementen zijn ontdekt;
7)
voorzien in mechanismen om updates voor producten met digitale elementen veilig te verspreiden om ervoor te zorgen dat kwetsbaarheden tijdig en, waar van toepassing voor beveiligingsupdates, automatisch worden verholpen of beperkt;
8)
ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld en — tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat — kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen.
BIJLAGE II
INFORMATIE EN INSTRUCTIES VOOR DE GEBRUIKER
Het product met digitale elementen gaat ten minste vergezeld van:
1.
de naam, de geregistreerde handelsnaam of het geregistreerde merk van de fabrikant, en het postadres, het e-mailadres of een ander digitaal communicatiemiddel alsook, indien beschikbaar, de website waarop contact met de fabrikant kan worden opgenomen;
2.
het centraal contactpunt waar informatie over kwetsbaarheden van het product met digitale elementen kan worden gemeld en ontvangen, en waar het beleid van de fabrikant inzake gecoördineerde openbaarmaking van kwetsbaarheden kan worden gevonden;
3.
naam en type en eventuele aanvullende informatie die de unieke identificatie van het product met digitale elementen mogelijk maakt;
```

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (context by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (cited by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-527f15ce20b8758644038fb2 (context by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
x
”
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (cited by lk-b3c7f2a9-c7b1-48d3-9a2e-b7c1d9a30004, lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
Artikel 69
Overgangsbepalingen
1.
Certificaten van EU-typeonderzoek en goedkeuringsbesluiten die zijn afgegeven met betrekking tot cyberbeveiligingsvereisten voor onder andere harmonisatiewetgeving van de Unie dan deze verordening vallende producten met digitale elementen, blijven geldig tot en met 11 juni 2028, tenzij zij vóór die datum vervallen, of tenzij anders bepaald in dergelijke andere harmonisatiewetgeving van de Unie, in welk geval zij geldig blijven als bedoeld in die wetgeving.
2.
Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd.
3.
In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht.
```

### eu-cyber-resilience-act-2024-2847 p-6750d9992e113273747a6a66 (context by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“product met digitale elementen”: een software- of hardwareproduct en zijn oplossingen voor gegevensverwerking op afstand, met inbegrip van software- of hardwarecomponenten die afzonderlijk in de handel worden gebracht;
2)
“gegevensverwerking op afstand”: gegevensverwerking vanop een afstand waarvoor de software is ontworpen en ontwikkeld door de fabrikant of onder de verantwoordelijkheid van de fabrikant, en bij gebreke waarvan het product met digitale elementen een van zijn functies niet zou kunnen vervullen;
3)
“cyberbeveiliging”: cyberbeveiliging zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/881;
4)
“software”: het deel van een elektronisch informatiesysteem dat uit computercode bestaat;
5)
“hardware”: een fysiek elektronisch informatiesysteem, of delen daarvan, dat digitale gegevens kan verwerken, opslaan of verzenden;
6)
“component”: software of hardware die bedoeld is om in een elektronisch informatiesysteem te worden geïntegreerd;
7)
“elektronisch informatiesysteem”: een systeem, met inbegrip van elektrische of elektronische apparatuur, dat digitale gegevens kan verwerken, opslaan of verzenden;
8)
“logische verbinding”: een virtuele weergave van een gegevensverbinding die wordt geïmplementeerd via een software-interface;
9)
```

### eu-cyber-resilience-act-2024-2847 p-b6516009617b218514f78b9a (cited by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
“fysieke verbinding”: een verbinding tussen elektronische informatiesystemen of componenten die met behulp van fysieke middelen tot stand wordt gebracht, onder meer via elektrische, optische of mechanische interfaces, draden of radiogolven;
10)
“indirecte verbinding”: een verbinding met een apparaat of netwerk die niet direct plaatsvindt, maar eerder als onderdeel van een groter systeem dat een directe verbinding kan maken met dat apparaat of netwerk;
11)
“endpoint”: een apparaat dat op een netwerk is aangesloten en als toegangspunt tot dat netwerk fungeert;
12)
“marktdeelnemer”: de fabrikant, de gemachtigde vertegenwoordiger, de importeur, de distributeur of een andere natuurlijke of rechtspersoon op wie overeenkomstig deze verordening verplichtingen van toepassing zijn ten aanzien van de vervaardiging van producten met digitale elementen of het op de markt aanbieden van producten met digitale elementen;
13)
“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;
14)
“opensourcesoftwaresteward”: een rechtspersoon die geen fabrikant is en die als oogmerk of doelstelling heeft om systematisch en duurzaam ondersteuning te verlenen voor de ontwikkeling van specifieke producten met digitale elementen die als vrije en opensourcesoftware kunnen worden aangemerkt en voor handelsactiviteiten bestemd zijn, en die de levensvatbaarheid van die producten waarborgt;
15)
“gemachtigde vertegenwoordiger”: een in de Unie gevestigde natuurlijke of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens hem specifieke taken te vervullen;
16)
“importeur”: een in de Unie gevestigde natuurlijke of rechtspersoon die een product met digitale elementen in de handel brengt dat de naam of het merk van een buiten de Unie gevestigde natuurlijke of rechtspersoon draagt;
17)
“distributeur”: een andere natuurlijke of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product met digitale elementen in de Unie op de markt aanbiedt zonder de eigenschappen daarvan te beïnvloeden;
18)
“consument”: een natuurlijke persoon die handelt met doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
19)
```

### eu-cyber-resilience-act-2024-2847 p-5c2c7843493d81204bde08b6 (context by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
“micro-ondernemingen”, “kleine ondernemingen” en “middelgrote ondernemingen”: respectievelijk micro-ondernemingen, kleine ondernemingen en middelgrote ondernemingen zoals gedefinieerd in de bijlage bij Aanbeveling 2003/361/EG;
20)
“ondersteuningsperiode”: de periode gedurende welke een fabrikant ervoor moet zorgen dat kwetsbaarheden van een product met digitale elementen doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt;
21)
“in de handel brengen”: een product met digitale elementen voor het eerst in de Unie op de markt aanbieden;
22)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;
23)
“beoogde doel”: het gebruik waarvoor een product met digitale elementen door de fabrikant is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
24)
“redelijkerwijs voorzienbaar gebruik”: gebruik dat niet noodzakelijk het beoogde doel is dat door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt, maar dat waarschijnlijk voortvloeit uit redelijkerwijs voorzienbaar menselijk gedrag of redelijkerwijs voorzienbare technische handelingen of interacties;
25)
“redelijkerwijs voorzienbaar verkeerd gebruik”: het gebruik van een product met digitale elementen op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of de redelijkerwijs voorzienbare interactie met andere systemen;
26)
“aanmeldende autoriteit”: de nationale autoriteit die verantwoordelijk is voor het opzetten en uitvoeren van de noodzakelijke procedures voor de beoordeling, aanwijzing en aanmelding van de conformiteitsbeoordelingsinstanties en de monitoring daarvan;
27)
“conformiteitsbeoordeling”: het proces waarbij wordt nagegaan of aan de essentiële cyberbeveiligingsvereisten van bijlage I is voldaan;
28)
“conformiteitsbeoordelingsinstantie”: een conformiteitsbeoordelingsinstantie zoals gedefinieerd in artikel 2, punt 13, van Verordening (EG) nr. 765/2008;
29)
```

### eu-cyber-resilience-act-2024-2847 p-024cd3fb60c54c8281103724 (context by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
Artikel 23
Identificatie van marktdeelnemers
1.
Marktdeelnemers verstrekken de markttoezichtautoriteiten op verzoek de volgende informatie:
a)
naam en adres van alle marktdeelnemers die hun een product met digitale elementen hebben geleverd;
b)
indien beschikbaar, naam en adres van alle marktdeelnemers aan wie zij een product met digitale elementen hebben geleverd.
2.
Marktdeelnemers moeten de in lid 1 bedoelde informatie kunnen verstrekken tot tien jaar nadat het product met digitale elementen aan hen is geleverd, en tot tien jaar nadat zij het product met digitale elementen hebben geleverd.
```

### eu-cyber-resilience-act-2024-2847 p-a64c4fd7451e46c5aa055a30 (cited by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
Artikel 24
Verplichtingen van opensourcesoftwarestewards
1.
Opensourcesoftwarestewards voeren een cyberbeveiligingsbeleid in en documenteren dat op een verifieerbare manier om de ontwikkeling van een veilig product met digitale elementen en een effectieve aanpak van kwetsbaarheden door de ontwikkelaars van dat product te bevorderen. Dat beleid bevordert ook de vrijwillige melding van kwetsbaarheden zoals bepaald in artikel 15 door de ontwikkelaars van dat product en houdt rekening met de specifieke aard van de opensourcesoftwaresteward en de juridische en organisatorische regelingen waaraan die is onderworpen. Dat beleid omvat met name aspecten die verband houden met het documenteren, aanpakken en verhelpen van kwetsbaarheden en bevordert de uitwisseling van informatie over ontdekte kwetsbaarheden binnen de opensourcegemeenschap.
2.
Opensourcesoftwarestewards werken op verzoek van markttoezichtautoriteiten met hen samen om de cyberbeveiligingsrisico’s van producten met digitale elementen die als vrije en opensourcesoftware worden aangemerkt, te beperken.
Op een met redenen omkleed verzoek van een markttoezichtautoriteit verstrekken opensourcesoftwarestewards die autoriteit, in een taal die die autoriteit gemakkelijk kan begrijpen, de in lid 1 bedoelde documentatie op papier of in elektronische vorm.
3.
De verplichtingen van artikel 14, lid 1, zijn van toepassing op opensourcesoftwarestewards voor zover zij betrokken zijn bij de ontwikkeling van de producten met digitale elementen. De verplichtingen van artikel 14, leden 3 en 8, zijn van toepassing op opensourcesoftwarestewards voor zover ernstige incidenten die gevolgen hebben voor de beveiliging van producten met digitale elementen van invloed zijn op de netwerk- en informatiesystemen die door de opensourcesoftwarestewards voor de ontwikkeling van dergelijke producten worden geleverd.
```

### eu-cyber-resilience-act-2024-2847 p-de99a811566a62f4972ad1f4 (context by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
Artikel 25
Beveiligingsattestatie van vrije en opensourcesoftware
Om de naleving van de in artikel 13, lid 5, vastgestelde passendezorgvuldigheidsverplichting te vergemakkelijken, met name ten aanzien van fabrikanten die vrije en opensourcesoftwarecomponenten in hun producten met digitale elementen integreren, is de Commissie bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door vrijwillige beveiligingsattestatieprogramma’s vast te stellen die ontwikkelaars of gebruikers van producten met digitale elementen die als vrije en opensourcesoftware aangemerkt worden, alsook andere derden in staat stellen de conformiteit van dergelijke producten met alle of bepaalde essentiële cyberbeveiligingsvereisten of andere in deze verordening vastgestelde verplichtingen te beoordelen.
```

### eu-cyber-resilience-act-2024-2847 p-d5b0479adce21af9418bb085 (cited by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
“aangemelde instantie”: een conformiteitsbeoordelingsinstantie die overeenkomstig artikel 43 en andere relevante harmonisatiewetgeving van de Unie is aangewezen;
30)
“ingrijpende wijziging”: een wijziging van het product met digitale elementen nadat het in de handel is gebracht, die gevolgen heeft voor de conformiteit van het product met digitale elementen met de essentiële cyberbeveiligingsvereisten van deel I van bijlage I of leidt tot een wijziging van het beoogde doel waarvoor het product met digitale elementen is beoordeeld;
31)
“CE-markering”: een markering waarmee een fabrikant aangeeft dat een product met digitale elementen en de door de fabrikant ingestelde processen in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van bijlage I en andere toepasselijke harmonisatiewetgeving van de Unie die in het aanbrengen ervan voorziet;
32)
“harmonisatiewetgeving van de Unie”: harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is;
33)
“markttoezichtautoriteit”: een markttoezichtautoriteit zoals gedefinieerd in artikel 3, punt 4, van Verordening (EU) 2019/1020;
34)
“internationale norm”: een internationale norm zoals gedefinieerd in artikel 2, punt 1, a), van Verordening (EU) nr. 1025/2012;
35)
“Europese norm”: een Europese norm zoals gedefinieerd in artikel 2, punt 1, b), van Verordening (EU) nr. 1025/2012;
36)
“geharmoniseerde norm”: een geharmoniseerde norm zoals gedefinieerd in artikel 2, punt 1, c), van Verordening (EU) nr. 1025/2012;
37)
“cyberbeveiligingsrisico”: de mogelijkheid van verlies of verstoring als gevolg van een incident; dat wordt uitgedrukt als een combinatie van de omvang van een dergelijk verlies of een dergelijke verstoring en de waarschijnlijkheid dat het incident zich voordoet;
38)
“significant cyberbeveiligingsrisico”: een cyberbeveiligingsrisico waarvan op basis van de technische kenmerken kan worden aangenomen dat het zeer waarschijnlijk is dat zich een incident voordoet met ernstige negatieve gevolgen, onder meer door aanzienlijke materiële of immateriële verliezen of verstoringen te veroorzaken;
39)
```

### eu-cyber-resilience-act-2024-2847 p-bac246b027fe8835a6202f20 (context by lk-fe431b8c-a39d-4c72-9b56-8e21d4f9a005)

```text
“softwarestuklijst”: een formeel document met gegevens en relaties in de toeleveringsketen van componenten die zijn opgenomen in de software-elementen van een product met digitale elementen;
40)
“kwetsbaarheid”: een zwakheid, vatbaarheid of gebrek van een product met digitale elementen die/dat door een cyberdreiging kan worden uitgebuit;
41)
“uitbuitbare kwetsbaarheid”: een kwetsbaarheid die onder praktische operationele omstandigheden effectief door een tegenstander zou kunnen worden gebruikt;
42)
“actief uitgebuite kwetsbaarheid”: een kwetsbaarheid waarvoor betrouwbare bewijzen bestaan dat een kwaadwillige actor die heeft uitgebuit in een systeem zonder toestemming van de systeemeigenaar;
43)
“incident”: een incident zoals gedefinieerd in artikel 6, punt 6, van Richtlijn (EU) 2022/2555;
44)
“incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen”: een incident dat negatieve gevolgen heeft of kan hebben voor het vermogen van een product met digitale elementen om de beschikbaarheid, authenticiteit, integriteit of vertrouwelijkheid van gegevens of functies te beschermen;
45)
“bijna-incident”: een bijna-incident zoals gedefinieerd in artikel 6, punt 5, van Richtlijn (EU) 2022/2555;
46)
“cyberdreiging”: een cyberdreiging zoals gedefinieerd in artikel 2, punt 8, van Verordening (EU) 2019/881;
47)
“persoonsgegevens”: persoonsgegevens zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2016/679;
48)
“vrije en opensourcesoftware”: software waarvan de broncode openlijk wordt gedeeld en die beschikbaar wordt gesteld onder een vrije en opensourcelicentie die voorziet in alle rechten om die vrij toegankelijk, bruikbaar, wijzigbaar en herdistrueerbaar te maken;
49)
```

