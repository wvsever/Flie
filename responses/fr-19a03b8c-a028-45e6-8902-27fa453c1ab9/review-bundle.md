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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-20579d4c-31e2-421c-a3d8-64584c36e1ed

- inputSha256: `02a915e887aca9fc4e8b2c0f977936e612169b1be8037664f65f5493011f15dc`
- dependencyDigests: `{}`
- passages: personal-income-tax-reform-act-2026-07-15/p-b66657c7c6c251484b74ca46 (context), personal-income-tax-reform-act-2026-07-15/p-fa3fb45a8c3744853caf3d1b (cited), personal-income-tax-reform-act-2026-07-15/p-7859d7db058d7e63c7598e94 (cited), personal-income-tax-reform-act-2026-07-15/p-c486a94a1427985de9fc7365 (cited), personal-income-tax-reform-act-2026-07-15/p-c708f3fc23bfc785426a8d62 (context), personal-income-tax-reform-act-2026-07-15/p-7fdd67ac7c15bfe6f32e0c53 (context), personal-income-tax-reform-act-2026-07-15/p-ce67732fa90dc08251bebdae (cited), personal-income-tax-reform-act-2026-07-15/p-d60998e122ddb597493b1ca8 (context), income-tax-code-art-289ter-1-income-2026/p-1a0398a7103f4a848e1a2c56 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-20579d4c-31e2-421c-a3d8-64584c36e1ed","kind":"financial","title":"Fiscal work bonus (CIT 92, art. 289ter/1), future figures from assessment year 2029 (income from 1 January 2028): 35% of part A and 72% of part B of the social work bonus","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"1° in het tweede lid wordt in de bepaling onder het eerste streepje het percentage \"33,14 pct.\" vervangen door het percentage \"35 pct.\";"},{"id":"e2","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"3° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage \"63 pct.\" vervangen door het percentage \"72 pct.\";"},{"id":"e3","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-c486a94a1427985de9fc7365","quote":"Artikel 96, 1° en 3°, treedt in werking op 31 december 2027 en is van toepassing vanaf aanslagjaar 2029."},{"id":"e4","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-ce67732fa90dc08251bebdae","quote":"de inkomsten die worden behaald vanaf 1 januari 2028 en verbonden zijn aan het aanslagjaar 2029"},{"id":"e5","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"4° in het derde lid wordt het bedrag \"765 euro\" vervangen door het bedrag \"970 euro\"."},{"id":"e6","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-7859d7db058d7e63c7598e94","quote":"Art. 97. Artikel 96, 2° en 4°, is van toepassing vanaf aanslagjaar 2027."},{"id":"e7","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/1, van de wet van 20 december 1999"},{"id":"e8","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"Er wordt een belastingkrediet verleend aan rijksinwoners en niet-inwoners voor wie de belasting overeenkomstig artikel 243/1 of 244 wordt berekend met lage lonen die onderworpen zijn:"}],"actor":{"text":"Employees receiving the social work bonus (reduction of personal social security contributions) under the Act of 20 December 1999.","evidenceIds":["e7"]},"action":{"text":"FUTURE figures: from assessment year 2029 the tax credit equals 35% of the part A reduction and 72% of the part B reduction actually granted on pay of the taxable period.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"For residents and for non-residents taxed under art. 243/1 or 244 CIT 92, with low wages under the social security schemes for employees or merchant seafarers that art. 289ter/1 names.","evidenceIds":["e8"]}],"timing":[{"text":"In force on 31 December 2027 and applicable from assessment year 2029.","evidenceIds":["e3"]}],"quantities":[{"text":"35% (part A), 72% (part B); base maximum EUR 970, in the text from assessment year 2027 and not changed for 2029.","evidenceIds":["e1","e2","e5","e6"]}],"limitations":["Split on 25 December 2026 from lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed, which joined rules with different periods. This record holds the figures from assessment year 2029.","Until income year 2027 the figures in lk-4d53400f-1ff3-4224-b91c-e31202ee1f29 apply.","Related: programme-act-2026 arts. 101 and 102 (p-f22df4f7e7459a81c7caffbb, p-827740c8739e22977acf1fae) change the social work bonus thresholds S2 and S1bis from 1 January 2028; the tax credit follows the reduction actually granted.","The Act of 15 July 2026 does not change the base maximum of EUR 970 again for assessment year 2029; the indexed maximum for income 2028 is not archived. No consolidated text of art. 289ter/1 with these percentages is archived.","In practice the fiscal work bonus is granted through payroll withholding tax; that mechanism is in the withholding tax rules, not in these passages. Flie does not compute withholding tax.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed","evidenceIds":["e1","e2"],"note":"This record holds the figures from assessment year 2029."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e3","e4"],"note":"Future rule. Art. 97 of the Act of 15 July 2026: in force 31 December 2027 and applicable from assessment year 2029. That this is income from 1 January 2028 is quoted from art. 95 of the same Act, which concerns another levy."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-56491fea-1aad-4d88-b659-589244004378

- inputSha256: `443c0a330e701cbaa61aced857c71407d40964feeb421d0e1bb6a634348b016b`
- dependencyDigests: `{}`
- passages: pc124-risk-groups-cao-binding-2024-01-25/p-6c8d1eeb6166d0c9fe329da5 (context), pc124-risk-groups-cao-binding-2024-01-25/p-bb8782b2e8bc5a9cbe0d66f7 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-981de224a04364ba79716598 (context), pc124-risk-groups-cao-binding-2024-01-25/p-7480e153730b8e8947fa8593 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-377d57373dfa7d43ac99d27e (context), pc124-risk-groups-cao-binding-2024-01-25/p-dda3abc352c529028ac1108a (context), pc124-risk-groups-cao-binding-2024-01-25/p-c3f7fabb4e83466b5a025803 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-1e042799da20885b8ee09287 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-7b7477abf95385c37c611533 (context), pc124-risk-groups-cao-binding-2024-01-25/p-510004ed0c6a21c0c2078ca1 (context), pc124-risk-groups-cao-binding-2024-01-25/p-2cf3df1988690493e70ca831 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-f7141e923b414266cf421027 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-41e784ab45053183673cf315 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-276f1c1f40aff34de171f669 (context), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-2c541631da02576d867cb7e3 (context), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-a82e3ae114d5c87239a4e63e (cited), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-d9d5d35cce2d9385c77b69ec (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-risk-groups-cao-binding-2024-01-25/p-d103fa7eb0fd0dfe3eb40964 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-cb0fa1ec871c6f0fa68e8ce7 (context), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-2b97260c142e946090724ad6 (context), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-4c9372cc4ca22bdb8ec441a3 (cited), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-18d2c7d78f865b65be92e071 (context), constructiv-bib-growth-jobs-page/p-348d93cc279a971b078d3810 (context), constructiv-bib-growth-jobs-page/p-d52b6dec0c4696a11a3c567a (cited), constructiv-bib-growth-jobs-page/p-acc77c030c96fadb81cc4ef0 (context), pc124-risk-groups-project-2022-2023-interim-report/p-50e13060f2a3238e254e3f4d (cited), pc124-risk-groups-project-2022-2023-interim-report/p-7895989651c844a32b896aa7 (cited), pc124-risk-groups-project-2022-2023-interim-report/p-54cf18bd56f48578d23a0006 (context), pc124-risk-groups-project-2024-2025-interim-report/p-415097eaf53c5dd599b937b1 (cited), pc124-risk-groups-project-2024-2025-interim-report/p-70e3f863756ffbb8b06a42c0 (context), pc124-risk-groups-project-2024-2025-summary/p-af923a77f2a23d1c5a9b66d8 (cited), pc124-risk-groups-project-2024-2025-summary/p-b0d2c7b7bf0edeaac13fa7f5 (context), pc124-risk-groups-project-2024-2025-interim-report/p-6a42980514874b26bbc2ebcc (cited), pc124-risk-groups-project-2024-2025-interim-report/p-f9c38040d78925b267d2ab0d (context), constructiv-annual-report-2025-growth-jobs/p-e39f9f3a98f0cac211e980ca (cited), constructiv-annual-report-2025-growth-jobs/p-7f82cd81eb2787f933881088 (cited), constructiv-annual-report-2025-growth-jobs/p-eb90aa45c8054be3bfc17d87 (context), pc124-risk-groups-cao-binding-2024-01-25/p-65c1d07edcbe73d640c3d66d (context), pc124-risk-groups-cao-binding-2024-01-25/p-8c7805e72dcf562ed0f384d3 (cited), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-716b5626e4992c22b9b423c7 (cited), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-b214824d56bee09f12edd1bc (cited), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-1a2f984b91859ddad67bdafb (context), research-risk-groups-royal-decree-2013-02-19-art-189-4/p-d53eb93eaaca4b4d8f34df91 (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-8220d9e19788b00445e04ddd (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (context), diverse-provisions-act-2006-12-27-i/p-16b4a3361fcc2a71681672f8 (context), diverse-provisions-act-2006-12-27-i/p-caa7f428c03d0b47c716371a (cited), diverse-provisions-act-2006-12-27-i/p-6631ec8f40c1d033e4fe3c75 (context), diverse-provisions-act-2006-12-27-i/p-a3d68839f36f579d443862a2 (cited), diverse-provisions-act-2006-12-27-i/p-4a474c81f35e3a57cc450f0d (context), risk-groups-royal-decree-2013-11-26-art-191-3/p-5e96fa22b6ab8798c2662104 (context), risk-groups-royal-decree-2013-11-26-art-191-3/p-8ce2cba87c5ff006130c095f (cited), risk-groups-royal-decree-2013-11-26-art-191-3/p-68804330f526c7afae3fcf4d (cited), risk-groups-royal-decree-2013-11-26-art-191-3/p-498ad707767bf5c378b9f4f3 (context), risk-groups-royal-decree-2013-11-26-art-191-3/p-b10d5f842b0659541ed73c63 (context), risk-groups-royal-decree-2013-11-26-art-191-3/p-b019e22d015bd1fa56a2f8e2 (cited), risk-groups-royal-decree-2013-11-26-art-191-3/p-f55c26028e39b3b4b62806cc (context), constructiv-annual-report-2025-key-figures/p-746828d62bf2ba65bbc8a421 (cited), constructiv-annual-report-2025-key-figures/p-7e063deac923e5475cde63d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56491fea-1aad-4d88-b659-589244004378","kind":"financial","title":"PC 124 construction growth jobs (BIB): Constructiv premium of EUR 1,000 to the employer per young worker, only for art. 12 contracts concluded from 1 January 2023 to 31 December 2024 (closed window; risk-groups CAO of 26 June 2023, art. 27; the agreement itself ends on 31 December 2026 and its 2025 extensions did not change the window)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-bb8782b2e8bc5a9cbe0d66f7","quote":"Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2023 en 31 december 2024, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult."},{"id":"e2","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-bb8782b2e8bc5a9cbe0d66f7","quote":"Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv."},{"id":"e3","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-bb8782b2e8bc5a9cbe0d66f7","quote":"bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie."},{"id":"e4","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-7480e153730b8e8947fa8593","quote":"Art. 29. De door artikelen 27 en 28 bepaalde premies worden binnen de grenzen van de beschikbare middelen van Constructiv uitbetaald."},{"id":"e5","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-c3f7fabb4e83466b5a025803","quote":"Deze regeling is van toepassing op de bij artikel 1 bedoelde werkgevers en op de jonge arbeiders die door deze werkgevers met een voltijdse arbeidsovereenkomst voor onbepaalde duur in dienst worden genomen."},{"id":"e6","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-1e042799da20885b8ee09287","quote":"is aan geen enkele leerplicht onderworpen;"},{"id":"e7","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-1e042799da20885b8ee09287","quote":"mag niet ouder zijn dan 26 jaar bij het sluiten van de arbeidsovereenkomst;"},{"id":"e8","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-1e042799da20885b8ee09287","quote":"mag niet als arbeider tewerkgesteld zijn geweest in een onderneming bedoeld in artikel 1 van deze overeenkomst gedurende een periode van meer dan 12 maanden."},{"id":"e9","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-2cf3df1988690493e70ca831","quote":"Art. 34. Deze overeenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-2cf3df1988690493e70ca831","quote":"Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van hoofdstuk V."},{"id":"e11","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-41e784ab45053183673cf315","quote":"Art. 9. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (registratienummer : 181718/CO/124), wordt artikel 34, 1ste lid vervangen door de volgende bepaling :"},{"id":"e12","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-41e784ab45053183673cf315","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2025."},{"id":"e13","sourceId":"pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23","passageId":"p-a82e3ae114d5c87239a4e63e","quote":"Art. 3. Artikel 34, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen, zoals gewijzigd door de voormelde collectieve arbeidsovereenkomst van 3 juli 2025, wordt vervangen door de volgende bepaling :"},{"id":"e14","sourceId":"pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23","passageId":"p-a82e3ae114d5c87239a4e63e","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-d103fa7eb0fd0dfe3eb40964","quote":"Inhoudstafel van 13 februari 2024"},{"id":"e19","sourceId":"pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23","passageId":"p-d9d5d35cce2d9385c77b69ec","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e20","sourceId":"pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23","passageId":"p-4c9372cc4ca22bdb8ec441a3","quote":"Inhoudstafel van 16 februari 2026"},{"id":"e21","sourceId":"constructiv-bib-growth-jobs-page","passageId":"p-d52b6dec0c4696a11a3c567a","quote":"De BIB richt zich op jongeren van minder dan 27 jaar met minder dan een jaar ervaring in de bouwsector."},{"id":"e22","sourceId":"pc124-risk-groups-project-2022-2023-interim-report","passageId":"p-7895989651c844a32b896aa7","quote":"- die jonger dan 27 is wanneer de arbeidsovereenkomst afgesloten wordt;"},{"id":"e23","sourceId":"pc124-risk-groups-project-2024-2025-interim-report","passageId":"p-415097eaf53c5dd599b937b1","quote":"- die jonger dan 27 is wanneer de arbeidsovereenkomst afgesloten wordt;"},{"id":"e24","sourceId":"pc124-risk-groups-project-2022-2023-interim-report","passageId":"p-50e13060f2a3238e254e3f4d","quote":"Specifieker is deze actie enkel gericht op jongeren van minder dan 26 jaar aan het begin van hun MMT of BIB."},{"id":"e25","sourceId":"pc124-risk-groups-project-2024-2025-summary","passageId":"p-af923a77f2a23d1c5a9b66d8","quote":"PC 124: Bijkomend project voor jongeren (onder de 26 jaar) uit de risicogroepen"},{"id":"e26","sourceId":"constructiv-bib-growth-jobs-page","passageId":"p-d52b6dec0c4696a11a3c567a","quote":"Constructiv begeleidt de arbeider en het bedrijf in het proces en biedt de werkgever € 1.000 financiële steun per aangeworven arbeider."},{"id":"e27","sourceId":"constructiv-bib-growth-jobs-page","passageId":"p-d52b6dec0c4696a11a3c567a","quote":"Na de evaluatie van het gesprek kan de onderneming € 1.000 aan financiële steun ontvangen per aangeworven werknemer."},{"id":"e28","sourceId":"pc124-risk-groups-project-2022-2023-interim-report","passageId":"p-7895989651c844a32b896aa7","quote":"In het kader van de BIB kunnen bedrijven aanspraak maken op een premie van € 1.000 als ze voldoen aan de"},{"id":"e29","sourceId":"pc124-risk-groups-project-2024-2025-interim-report","passageId":"p-6a42980514874b26bbc2ebcc","quote":"Van 1 januari tot 31 juli 2024 zijn in totaal 492 jongeren gestart met een BIB-beding. In de onderstaande"},{"id":"e30","sourceId":"pc124-risk-groups-project-2024-2025-summary","passageId":"p-af923a77f2a23d1c5a9b66d8","quote":"01/01/2024-31/12/2025"},{"id":"e31","sourceId":"constructiv-annual-report-2025-growth-jobs","passageId":"p-7f82cd81eb2787f933881088","quote":"Bouwingroeibanen (BIB) gestart (exclusief annuleringen)"},{"id":"e32","sourceId":"constructiv-annual-report-2025-growth-jobs","passageId":"p-7f82cd81eb2787f933881088","quote":"Totaal 706 1.233 1.082 1.284 1.362 1.510 1.482 1.469 1.293 1.424"},{"id":"e33","sourceId":"constructiv-annual-report-2025-growth-jobs","passageId":"p-e39f9f3a98f0cac211e980ca","quote":"opleidingsplan van de jongere) en op financieel vlak"},{"id":"e34","sourceId":"constructiv-annual-report-2025-growth-jobs","passageId":"p-e39f9f3a98f0cac211e980ca","quote":"(bv. premies)."},{"id":"e35","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-8c7805e72dcf562ed0f384d3","quote":"zijn bestemd voor jongeren die nog geen 26 zijn en die een opleiding volgen"},{"id":"e36","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-b214824d56bee09f12edd1bc","quote":"bedoelde inspanning moet minstens de helft besteed worden aan initiatieven ten voordele van"},{"id":"e37","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-b214824d56bee09f12edd1bc","quote":"bedoelde personen die nog geen 26 jaar oud zijn."},{"id":"e38","sourceId":"research-risk-groups-royal-decree-2013-02-19-art-189-4","passageId":"p-716b5626e4992c22b9b423c7","quote":"de jongeren die nog geen 26 jaar oud zijn en opgeleid worden, hetzij in een stelsel van alternerend leren, hetzij in het kader van een individuele beroepsopleiding in een onderneming"},{"id":"e39","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"afgesloten wordt tussen 1 januari 2021 en 31 december 2022"},{"id":"e40","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"De in artikel 188 bedoelde werkgevers zijn een bijdrage van 0,10 % verschuldigd"},{"id":"e41","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"De in het eerste lid bedoelde inspanning is bestemd voor de personen die behoren tot de risicogroepen."},{"id":"e42","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"bepaalt de Koning de risicogroepen voor dewelke de werkgevers, die gebonden zijn door een collectieve arbeidsovereenkomst, bedoeld in artikel 190,"},{"id":"e43","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-caa7f428c03d0b47c716371a","quote":"een inspanning van ten minste 0,05 % van de loonmassa zoals voorzien in het eerste lid moeten voorbehouden."},{"id":"e44","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, bepalen dat projecten gericht op risicogroepen en die worden ingediend door de paritaire comit"},{"id":"e45","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"worden gefinancierd met een gedeelte van de bijdrage bedoeld in paragraaf 1."},{"id":"e46","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"De projecten bedoeld in het eerste lid zijn bestemd voor de risicogroepen die de Koning aanwijst onder deze bedoeld in artikel 189, vierde lid."},{"id":"e47","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-a3d68839f36f579d443862a2","quote":"de wijze, de termijn en de selectie van de ingediende projecten"},{"id":"e48","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-8ce2cba87c5ff006130c095f","quote":"Artikel 1. Onder de voorwaarden bepaald in artikel 191,"},{"id":"e49","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-8ce2cba87c5ff006130c095f","quote":"nieuwe projecten uitwerken ten voordele van de personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren, bepaald in het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, vierde lid, van de wet van 27 december 2006 houdende diverse bepalingen (1) en hiervoor bijkomende financi"},{"id":"e50","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-68804330f526c7afae3fcf4d","quote":"In deze collectieve arbeidsovereenkomst moet een inspanning van ten minste 0,05 % van de loonmassa, bedoeld in artikel 189, eerste en vierde lid van dezelfde wet van 27 december 2006 voorbehouden worden aan personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren"},{"id":"e51","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-68804330f526c7afae3fcf4d","quote":"moet rechtstreeks of onrechtstreeks leiden tot werk voor jongeren via het aanbod van ingroeibanen. Voor toepassing van deze bepaling wordt onder ingroeibanen verstaan de combinatie op de werkplek van een praktijkopleiding met een werkervaring."},{"id":"e52","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-b019e22d015bd1fa56a2f8e2","quote":"- ten voordele van de personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren,"},{"id":"e53","sourceId":"risk-groups-royal-decree-2013-11-26-art-191-3","passageId":"p-b019e22d015bd1fa56a2f8e2","quote":"b) in voorkomend geval een overzichtslijst van alle premies uitgereikt in het kader van dit project aan jongeren of ondernemingen met vermelding van de periode waarvoor deze worden toegekend;"},{"id":"e54","sourceId":"constructiv-annual-report-2025-key-figures","passageId":"p-746828d62bf2ba65bbc8a421","quote":"2.485"},{"id":"e55","sourceId":"constructiv-annual-report-2025-key-figures","passageId":"p-746828d62bf2ba65bbc8a421","quote":"jongeren aangeworven"},{"id":"e56","sourceId":"constructiv-annual-report-2025-growth-jobs","passageId":"p-7f82cd81eb2787f933881088","quote":"Gewest 2016 2017 2018 2019 2020 2021 2022 2023 2024 2025"},{"id":"e57","sourceId":"constructiv-annual-report-2025-key-figures","passageId":"p-746828d62bf2ba65bbc8a421","quote":"BouwIngroeiBaan"}],"actor":{"text":"PC 124 employer who takes a young worker into service on a full-time employment contract of indefinite duration under the construction growth-jobs scheme (ingroeibanen bouw, BIB) of chapter 5 of the risk-groups CAO of 26 June 2023 (181718/CO/124).","evidenceIds":["e1","e5"]},"action":{"text":"Receives a premium per young worker who meets the conditions of art. 13, in so far as the contract referred to in art. 12 was concluded within the period named in art. 27 (1 January 2023 to 31 December 2024); a contract concluded from 1 January 2025 gives no right to it on the text of the agreement; the premium is paid within the limits of Constructiv's available means.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Contract-date window: the premium applies in so far as ('voor zover') the contract referred to in art. 12 is concluded between 1 January 2023 and 31 December 2024.","evidenceIds":["e1"]},{"text":"The young worker meets art. 13: no longer subject to any compulsory schooling, 'niet ouder ... dan 26 jaar bij het sluiten van de arbeidsovereenkomst' (not older than 26 years when the employment contract is concluded), and not previously employed as a worker in a PC 124 undertaking for more than 12 months.","evidenceIds":["e1","e6","e7","e8"]},{"text":"Interpretation of the age condition, not settled by any text with legal force: the sector and Constructiv apply 'niet ouder dan 26 jaar' as under 27 when the employment contract is concluded, so a worker qualifies up to the day before the 27th birthday. Constructiv's page addresses young people 'van minder dan 27 jaar', and the sector's interim reports to the FPS Employment for 2022-2023 and 2024-2025 describe the worker as 'jonger dan 27 ... wanneer de arbeidsovereenkomst afgesloten wordt'. The moment of reference is the conclusion of the contract, not the start of work.","evidenceIds":["e7","e21","e22","e23"]},{"text":"Not a condition of the art. 27 premium (context only, kept here so that its quotations stay attached): a separate, narrower limit that is not part of art. 13: the supplementary risk-groups projects subsidised through the FPS Employment (2022-2023 and 2024-2025) are aimed only at young people under 26 (the 2022-2023 interim report: under 26 'at the start of their growth job or master-mentor track'; the 2024-2025 summary sheet: young people under 26). That limit belongs to the subsidised project and should not be merged with the art. 13 access condition. Legal basis: art. 189 of the Act of 27 December 2006 containing various provisions (I) makes the employers owe a contribution of 0.10 % of wages, destines that effort for persons in the risk groups, and has the King determine the risk groups for which employers bound by a risk-groups agreement must reserve at least 0.05 % of the wage mass (fourth paragraph). Art. 191 § 3 lets the King, by a decree deliberated in the Council of Ministers after the National Labour Council's opinion, finance risk-group projects submitted by joint committees from part of the contribution; the projects serve the risk groups the King designates among those of art. 189, fourth paragraph, and the King sets the procedure, the time limits and the selection of the projects. The royal decree of 26 November 2013 implementing art. 191 § 3 sets the age limit itself: under art. 1 joint committees may develop new projects for persons 'die nog geen 26 jaar oud zijn en tot de risicogroepen behoren' as defined by the royal decree of 19 February 2013, and ask additional funding for them; art. 2, 1° requires the committee's risk-groups agreement to reserve at least 0.05 % of the wage mass for those under-26s; art. 2, 3°/1 requires the project to lead, directly or indirectly, to work for young people through growth jobs ('ingroeibanen', on-the-job practical training combined with work experience); and art. 5 lets the committee approve only actions and expenses for under-26s in the risk groups. The limit is at the 26th birthday ('nog geen 26 jaar oud'), the wording of the decree of 19 February 2013, which requires at least half of the 0.05 % effort to go to under-26s in training (alternating learning, individual vocational training in an undertaking, full-time education below bachelor level or an entry traineeship; art. 1, 5°) and to under-26s among the non-working and persons with reduced work capacity (art. 2); art. 33 § 3 of 181718/CO/124 cites that art. 2. Neither decree says at what moment the age is assessed; 'at the start of the growth job or master-mentor track' is the sector's formulation in its interim report.","evidenceIds":["e24","e25","e35","e36","e37","e38","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51","e52"]},{"text":"Payment only within the limits of Constructiv's available means (arts. 27 second paragraph and 29); the management committee of art. 23 of Constructiv's statutes sets the payment arrangements (art. 27 third paragraph).","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Paid at the earliest in the course of the 7th month following the conclusion of the contract referred to in art. 12.","evidenceIds":["e2"]},{"text":"Validity of the agreement: art. 34 first paragraph originally ran from 1 January 2023 to 31 December 2024; it was replaced by art. 9 of the CAO of 3 July 2025 (194542/CO/124: to 31 December 2025) and again by art. 3 of the CAO of 25 September 2025 (195667/CO/124: to 31 December 2026). Each of these two provisions replaces only art. 34 first paragraph; neither rewrites the dates in art. 27.","evidenceIds":["e9","e11","e12","e13","e14"]},{"text":"Art. 34 second paragraph keeps the agreement in effect during the term of contracts concluded under chapter 5 within the validity period of the first paragraph. Read with the unchanged art. 27: a growth-job contract concluded in 2025 or 2026 falls under chapter 5 but outside the contract-date window of the art. 27 premium, while a contract concluded by 31 December 2024 keeps the premium even if it is paid later (the 7th month after a contract of late 2024 falls in 2025). This is a reading of the wording, not an express statement of any text.","evidenceIds":["e1","e2","e10","e12","e14"]},{"text":"General binding effect: a decree declaring an agreement generally binding takes effect from the agreement's entry into force, but never more than one year before the decree's publication (Act of 5 December 1968 art. 32). The decree binding 181718/CO/124 was published on 13 February 2024 and the agreement entered into force on 1 January 2023, more than one year earlier, so the agreement, art. 27 included, is generally binding from 13 February 2023 and not from 1 January 2023. The decree binding the extension 195667/CO/124 was published on 16 February 2026 for an agreement in force on 1 January 2026, so that extension is generally binding from 1 January 2026.","evidenceIds":["e9","e15","e16","e17","e18","e19","e20"]},{"text":"Practice for contracts concluded in 2025 or 2026 is not established (research date 9 December 2026). The agreement limits the premium to contracts concluded between 1 January 2023 and 31 December 2024. Constructiv's web page, as archived and checked again on 8 December 2026, still offers EUR 1,000 per hired worker without any contract-date limit; this is guidance, not a legal text. The sector's published interim reports to the FPS Employment describe the growth-job premium (the 2022-2023 report names EUR 1,000; the archived pages of the 2024-2025 report give the procedure without the amount) but stop at 31 July 2024, and the summary sheet of the 2024-2025 supplementary project gives only the project period 1 January 2024 to 31 December 2025. Constructiv's annual report 2025 (a report, not a legal text), read in full, counts 1,424 growth jobs started in 2025, excluding cancellations, on its growth-job page and 2,485 young people hired via a growth job on its key-figures page, a count it does not reconcile with the first; it describes the scheme as including financial support, 'bv. premies', but nowhere gives a premium amount, a number of premiums paid or contract dates. The final report on a supplementary project must contain, where applicable, a list of all premiums awarded under the project to young people or undertakings, with the period for which they are granted (art. 5 of the royal decree of 26 November 2013); the final report on the 2024-2025 project is not published. The preceding agreement of 16 December 2021 (169183/CO/124) carried the same premium with its own window, contracts concluded between 1 January 2021 and 31 December 2022, so the earlier window was renewed by a new agreement, not by an extension. No archived or published source states that Constructiv paid, or refused, the premium for a contract concluded in 2025 or 2026. Default on the instrument in force: no art. 27 premium for a contract concluded in 2025 or 2026; Constructiv's page is a further, unconfirmed reading. Confirm with Constructiv before counting on it.","evidenceIds":["e1","e26","e27","e28","e29","e30","e31","e32","e33","e34","e39","e53","e54","e55","e56","e57"]}],"quantities":[{"text":"EUR 1,000.00 per young worker meeting art. 13.","evidenceIds":["e1"]}],"limitations":["Sources and binding status. Arts. 12, 13, 27, 29 and 34 of the risk-groups CAO of 26 June 2023 (181718/CO/124) are quoted from the Dutch text annexed to the royal decree of 25 January 2024 that makes it generally binding (Belgian Official Gazette 13 February 2024, source pc124-risk-groups-cao-binding-2024-01-25); the deposited copy is source pc124-cao-2023-06-26-risk-groups. Art. 9 of the CAO of 3 July 2025 (194542/CO/124, deposited copy pc124-cao-2025-07-03-extension) is quoted from the annex to the royal decree of 11 January 2026 (Gazette 23 January 2026, source pc124-extension-cao-2025-07-03-binding-2026-01-11), and art. 3 of the CAO of 25 September 2025 (195667/CO/124, deposited copy pc124-cao-2025-09-25-risk-groups-extension) from the annex to the royal decree of 23 January 2026 (Gazette 16 February 2026, source pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23). All three agreements are therefore generally binding. The decrees name no start date of their own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. On that rule 181718/CO/124 is generally binding from 13 February 2023 (one year before the Gazette of 13 February 2024), not from its entry into force on 1 January 2023; the extension 194542/CO/124 (in force 1 January 2025, Gazette 23 January 2026) from 23 January 2025; and the extension 195667/CO/124 (in force 1 January 2026, Gazette 16 February 2026) from 1 January 2026. The cap is counted here as publication date minus one year; no archived authority confirms the day count (13 or 14 February 2023). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived); whether that, or another route, secures the premium for a contract concluded between 1 January and 12 February 2023 was not researched. The Gazette HTML is extracted with a damaged character for 'é' and '°'; the quotes avoid those characters.","The conclusion that contracts concluded in 2025 or 2026 carry no art. 27 premium rests on the unchanged wording of art. 27 and on the absence of any amending provision; no text says so expressly, and whether the social partners meant to close the window or omitted to update art. 27 when extending the agreement is not known. In the archived texts, 194542/CO/124 touches 181718/CO/124 only in its art. 9, 195667/CO/124 only in its art. 3, and the CAO of 5 February 2026 (198497/CO/124, source pc124-cao-2026-02-05-employment-training-extension) does not cover 181718/CO/124 at all. That no other PC 124 agreement signed in 2023-2026 amends 181718/CO/124 comes from a search of 68 agreements in the FOD WASO CAO database by another researcher; it cannot be proven from the archived texts. What applies from 1 January 2027 is unknown (research date 8 December 2026).","Premium practice, still open: Constructiv's Dutch web page on growth jobs (source constructiv-bib-growth-jobs-page; guidance, not a legal text; page last modified 2 June 2025 according to the source record; the live page had the same text on 8 December 2026) offers the EUR 1,000 without a contract-date limit and without a reservation, while art. 27 limits it to contracts concluded in 2023-2024. Art. 27 leaves the payment arrangements to Constructiv's management committee and caps payment at the fund's available means; no decision of that committee is published. The sector's interim reports to the FPS Employment (sources pc124-risk-groups-project-2022-2023-interim-report and pc124-risk-groups-project-2024-2025-interim-report, page excerpts; reports, not legal texts) show that the fund pays the premium once four conditions are met, but cover only 1 April to 31 December 2022 and 1 January to 31 July 2024. Constructiv's annual report 2025 (a report, not a legal text) was read on 9 December 2026; its page on growth jobs and dual learning (printed pages 62-63) is archived as source constructiv-annual-report-2025-growth-jobs. It counts 1,424 growth jobs started in 2025, excluding cancellations (1,293 in 2024, 1,469 in 2023), of which 416 are listed as 'volledig traject', and describes the scheme in the present tense as support 'op financieel vlak (bv. premies)'. It gives no amount, no number or total of premiums paid, no contract-date condition and no statement that the art. 27 premium was paid, or refused, for contracts concluded in 2025; the plural 'premies' can equally cover the EUR 700 of art. 28, which has no contract-date window, and the sentence 'Er werd ook een premiesysteem ingevoerd' on the same page belongs to the dual-learning column. The report therefore shows that the scheme kept running in 2025 and that Constructiv still presents premiums as part of it, not that the EUR 1,000 was paid for a 2025 contract; the whole report (43 pages) was read on 9 December 2026. Its key-figures page (source constructiv-annual-report-2025-key-figures, page 4) shows 2,485 young people hired via a growth job; the report does not say how that figure relates to the 1,424 starts excluding cancellations, so the difference is not explained here. No page of the report gives a premium amount, a number of premiums paid or contract dates (its euro figures concern other benefits and the pension fund), so the annual report cannot settle the question. The one known document that could still settle the point is the final report on the 2024-2025 supplementary project (not published on the FPS site on 8 December 2026), which art. 5 of the royal decree of 26 November 2013 requires to list, where applicable, all premiums awarded under the project with the period for which they are granted; even that list would show premiums paid under the project, not necessarily every art. 27 premium. Default under D-047877e9: for a contract concluded in 2025 or 2026 the value of the instrument in force applies, which is no art. 27 premium, because art. 27 of 181718/CO/124, in force to 31 December 2026 and not amended by art. 9 of 194542/CO/124 or art. 3 of 195667/CO/124, limits the premium to contracts concluded between 1 January 2023 and 31 December 2024. Constructiv's page offering the premium without a window is guidance and is shown only as a further, unconfirmed reading; whether Constructiv in fact pays or refuses the premium for such contracts is not known until it, or the final project report, confirms it. If Flie surfaces the premium, the point is recorded once in the open-question register (Q-e694eb3e, where it has no row yet) and the company's administrator may set the value the company applies.","Age condition: 'niet ouder dan 26 jaar' can be read in completed years (eligible until the eve of the 27th birthday) or strictly (until the 26th birthday). No statute, court ruling or official note settling the phrase was found. The under-27 reading rests on administrative practice (Constructiv's page and the sector's reports to the FPS Employment) and on drafting contrast in the same agreement, which says 'minder dan 25 jaar' (art. 3) and 'nog geen 26' (art. 33 § 3) where it means a limit at the birthday. It is an interpretation, with fairly high confidence for how Constructiv applies it and less as a statement of law. The under-26 limit of the subsidised supplementary project is a different condition (see conditions); the royal decrees of 19 February 2013 and 26 November 2013 use the 'nog geen 26 jaar oud' wording for their under-26 groups and projects.","Art. 27 speaks of 'the contract referred to in art. 12'; art. 12 describes the scheme and names the full-time employment contract of indefinite duration, so the contract is read here as that employment contract and the window as its date of conclusion, not the start of performance (from which the 18 months of the scheme run). Constructiv's payment arrangements (art. 27 third paragraph) and budget were not read. The other articles of chapter 5 (guide, wage category, training, appraisal interview) are not covered. The EUR 700 that art. 28 grants the young worker after one year in the scheme has no contract-date window (proposition lk-737b051b-8de5-4804-84c8-c66cc06bf473). The art. 27 premium cannot be combined with the master-mentor premium of art. 55 of the training CAO of 26 June 2023 (proposition lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4).","Under-26 target group, sources: the royal decree of 19 February 2013 implementing art. 189, fourth paragraph (source research-risk-groups-royal-decree-2013-02-19-art-189-4) is quoted from the Justel consolidation updated to 6 May 2014; whether it was amended later was not checked, and the Justel HTML is extracted with damaged characters for 'é', '°' and '§', which the quotes avoid. Art. 1, 3°, h (jobseekers under 26) and art. 2bis were inserted by the royal decree of 19 April 2014. The companion decree of the same date implementing art. 189, second paragraph (source research-risk-groups-royal-decree-2013-02-19-art-189-2) only lists the employers excluded from the effort (public sector, sheltered workshops, rehabilitation centres) and says nothing about the target group. Arts. 189 and 191 § 3 are quoted from the Act of 27 December 2006 containing various provisions (I) (source diverse-provisions-act-2006-12-27-i, numac 2006021363, Justel consolidation updated to 20 March 2023), not from source programme-act-2006-12-27, the Programme Act (I) of the same date, whose art. 189 concerns fundamental research. Art. 189, fourth paragraph, was inserted by the Act of 30 December 2009 (in force 1 January 2011) and completed by the Act of 26 December 2013 (in force 1 January 2014); art. 191 § 3, third paragraph, in its current wording ('die de Koning aanwijst onder deze') was inserted by the Act of 26 December 2013 with effect from 1 November 2013. The royal decree of 26 November 2013 implementing art. 191 § 3 (source risk-groups-royal-decree-2013-11-26-art-191-3, numac 2013206367, Gazette 3 December 2013, in force 1 November 2013) is quoted from the Justel consolidation updated to 7 May 2026. It sets the under-26 limit for the projects itself: art. 1, in its original wording, and, as inserted or replaced by later amending decrees, art. 2, 1° (from 31 August 2015) and art. 5 (from 1 October 2019). The 19 February 2013 decree defines the risk groups; the 26 November 2013 decree narrows the projects to the under-26s among them. In its opinion 54.369/1 the Council of State found the under-26 restriction incompatible with art. 191 § 3, third paragraph, as then worded (projects 'zich richten tot de risicogroepen zoals bepaald door de Koning op grond van artikel 189, vierde lid'); the minister's report to the King kept it, relying on the King's power to select the projects, and the paragraph was then reworded with effect from 1 November 2013 so that the projects serve the risk groups the King designates among those of art. 189, fourth paragraph. Whether that settles the Council of State's objection was not researched further, and no court ruling on the decree was looked for. The decree gives no moment at which the age is assessed; 'aan het begin van hun MMT of BIB' is the sector's own formulation. The yearly funding amount, the selection of the PC 124 project and the project file are not archived. The Justel HTML of both texts is extracted with damaged characters for 'é', 'ë', '°' and '§', which the quotes avoid.","This is a sector-fund subsidy to the employer, not a payroll element. Research proposition, not validated, not legal advice and no executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The entry on the under-26 limit of the subsidised projects (conditions) is context, not a condition of the premium. No agreement extending or replacing the risk-groups agreement after 31 December 2026 is archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e9"],"note":"First day of the contract window of art. 27 and start of the agreement (art. 34). The general binding effect starts later, on 13 February 2023 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Exclusive: the contract must be concluded by 31 December 2024. The premium for such a contract can be paid later."},"transitional":[{"text":"A contract concluded by 31 December 2024 keeps the premium although it is paid at the earliest in the 7th month after the contract; the agreement stays in force until 31 December 2026.","evidenceIds":["e1","e2","e10","e14"]}],"verifiedOn":"2026-12-25"}}
```

## lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf

- inputSha256: `b6fdfa06f2f892e15dbb70a7a7ba8fbdf39abf67141b70a46d708ba2911bd551`
- dependencyDigests: `{}`
- passages: pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (context), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (cited), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-31707deff862c801a993673a (cited), pc124-stamps-cao-binding-2014-04-28/p-cbbfd004b1bb9fd6d0c72915 (context), pc124-stamps-cao-binding-2014-04-28/p-5eb2f120467431459045c8c6 (cited), pc124-stamps-cao-binding-2014-04-28/p-7c7d6cfbf113ba5f296173bb (cited), pc124-stamps-cao-binding-2014-04-28/p-f06f5131033f6a84e4ac64cf (cited), pc124-stamps-cao-binding-2014-04-28/p-e002f06e9f3260723bac734d (cited), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (cited), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2014-04-28/p-91ca054f58f05592c164bd6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf","kind":"financial","title":"PC 124 fidelity and bad-weather stamp contributions (CAO 12 September 2013 arts. 2-4 § 1, made binding 28 April 2014): 9.12% and, for category A 024 / B 054 companies, 2.10% on 100% of the gross pay in the quarterly DmfA; later downward corrections ignored once the stamp is issued (since 1 September 2013; not due for flexi-job workers from 1 July 2026 to 30 June 2027 under a sector agreement)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-e95e3a7d1f0bdd36b33230ed","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e2","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-31707deff862c801a993673a","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen"},{"id":"e3","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-5eb2f120467431459045c8c6","quote":"De in artikel 1 bedoelde ondernemingen en uitzendkantoren zijn het"},{"id":"e4","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-5eb2f120467431459045c8c6","quote":"een globale bijdrage van 9,12 pct. verschuldigd, waarvan 9 pct. bestemd is voor de toekenning van getrouwheidszegels"},{"id":"e5","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-7c7d6cfbf113ba5f296173bb","quote":"zijn aan dit fonds bovendien een bijdrage verschuldigd van 2,10 pct, waarvan 2 pct. bestemd is voor de toekenning van de weerverletzegels"},{"id":"e6","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-7c7d6cfbf113ba5f296173bb","quote":"gerangschikt zijn in de categorie A, kengetal-bouw 024 of in de categorie B, kengetal-bouw 054"},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-7c7d6cfbf113ba5f296173bb","quote":"Deze bijdrage is ook verschuldigd door de uitzendkantoren"},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-f06f5131033f6a84e4ac64cf","quote":"De in artikel 2 en 3 bedoelde bijdragen worden berekend op de brutobezoldiging aan 100 pct. van de arbeiders en uitzendkrachten vermeld op de driemaandelijkse DMFA-aangifte."},{"id":"e9","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-f06f5131033f6a84e4ac64cf","quote":"opgehaald via de Kruispuntbank van de Sociale Zekerheid"},{"id":"e10","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-f06f5131033f6a84e4ac64cf","quote":"De wijzigingen van deze gegevens die een vermindering van de brutobezoldigingen tot gevolg hebben worden niet meer in aanmerking genomen"},{"id":"e11","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-f06f5131033f6a84e4ac64cf","quote":"hetzij de weerverletzegel, hetzij de getrouwheidszegel al uitgegeven heeft."},{"id":"e12","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e13","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Zij wordt gesloten voor een onbepaalde tijd"},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-31707deff862c801a993673a","quote":"Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"sectorale bestaanszekerheidsbijdragen,"},{"id":"e16","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"inclusief de bijdragen voor getrouwheidszegels"},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"en weerverletzegels, niet verschuldigd."},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op"},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst vervangt de collectieve arbeidsovereen"},{"id":"e20","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in"},{"id":"e21","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels."},{"id":"e22","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in Belgi"},{"id":"e23","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-e002f06e9f3260723bac734d","quote":"Wanneer de werkgever en de arbeider waarop deze overeenkomst van toepassing is niet onderworpen zijn aan de driemaandelijkse DMFA-aangifte, worden de in artikel 2 en 3 bedoelde bijdragen berekend op de brutobezoldiging vermeld op een bijzondere aangiftestaat"},{"id":"e24","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Bij gebrek aan een nieuwe collectieve"},{"id":"e25","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-f1240f4a203a0decb3b246ad","quote":"gevalte vervallen."},{"id":"e26","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"30juni 2027."},{"id":"e27","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"opzeggingstermijn van één maand."}],"actor":{"text":"PC 124 employers and temporary work agencies (for agency workers placed with PC 124 undertakings) covered by the stamps CAO.","evidenceIds":["e2","e3"]},"action":{"text":"Owe the construction subsistence-security fund a fidelity-stamp contribution and, where applicable, a bad-weather-stamp contribution, calculated on the workers' gross pay at 100% as declared in the quarterly DmfA.","evidenceIds":["e4","e5","e8"]},"conditions":[{"text":"The bad-weather-stamp contribution is due only from companies classified in category A, construction index 024, or category B, construction index 054 (under art. 5 of the CAO of 5 July 2001 on the fund contribution), and from agencies for workers placed with such users.","evidenceIds":["e5","e6","e7"]},{"text":"The DmfA data reach the collection body via the Crossroads Bank for Social Security.","evidenceIds":["e9"]},{"text":"The CAO was declared generally binding by royal decree of 28 April 2014.","evidenceIds":["e1"]}],"exceptions":[{"text":"Changes to the DmfA data that reduce the gross pay are no longer taken into account, for the contributions or for the value of the stamp, when they become available only after the collection body has already issued the bad-weather or fidelity stamp for the quarter concerned.","evidenceIds":["e10","e11"]},{"text":"The agreement does not apply to employment under a student employment contract (title VII of the Act of 3 July 1978), so no stamp contributions are due on that pay (art. 1 § 1, last paragraph).","evidenceIds":["e14"]},{"text":"Flexi-job workers, only from 1 July 2026 up to and including 30 June 2027: art. 6 of the PC 124 agreement of 15 October 2026 on flexi-jobs (202768/CO/124; its art. 8 sets that term, and its art. 9 replaces the agreement of 16 July 2026, which had the same art. 6) provides that for workers employed by a PC 124 undertaking under a flexi-job contract the sectoral subsistence-security contributions, including the fidelity-stamp and bad-weather-stamp contributions, are not due, and that these workers are excluded from all sectoral subsistence-security benefits. Without a new agreement the exclusion lapses in any case, and a party can end the agreement earlier with one month's notice (art. 8). No royal decree making that agreement generally binding is archived; whether it binds employers that are not members of a signatory organisation is an open question (open-question register Q-e694eb3e, row 9) and is not settled here.","evidenceIds":["e15","e16","e17","e18","e19","e26","e24","e25","e27"]},{"text":"Foreign employers (art. 1 § 2 as replaced by the agreement of 14 February 2019, 151099/CO/124, made binding by royal decree of 23 June 2019): the provisions on payment of the contributions and on issuing and valuing the fidelity stamps do not apply to a foreign employer established in an EU Member State and its workers temporarily employed in Belgium when those workers already enjoy, for the period of employment in Belgium, benefits comparable to the fidelity stamps; the provisions on payment of the contributions and on the bad-weather stamps do not apply to foreign employers and the workers they temporarily employ in Belgium.","evidenceIds":["e20","e21","e22"]},{"text":"Employers and workers not subject to the quarterly DmfA (art. 4 § 2): the contributions are calculated on the gross pay stated in a special declaration to the collection body instead of the DmfA.","evidenceIds":["e23"]}],"timing":[{"text":"CAO in force from 1 September 2013 for an indefinite period.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Fidelity stamps: 9.12% (9% for the stamps, 0.12% management costs).","evidenceIds":["e4"]},{"text":"Bad-weather stamps: 2.10% (2% for the stamps, 0.10% management costs).","evidenceIds":["e5"]},{"text":"Base: 100% of the gross pay declared in the quarterly DmfA.","evidenceIds":["e8"]}],"limitations":["Research package rq-4b8d6132df26a5e349923a212808037f (assigned passage p-f06f5131033f6a84e4ac64cf, art. 4 § 1). Arts. 2 and 3 (p-5eb2f120467431459045c8c6, p-7c7d6cfbf113ba5f296173bb), art. 1 § 1 (p-31707deff862c801a993673a, assigned), art. 26 and art. 1 of the royal decree are cited for scope, rates and validity.","Source: royal decree of 28 April 2014 declaring generally binding the PC 124 CAO of 12 September 2013 on the granting of fidelity and bad-weather stamps (117345/CO/124), Official Gazette table of contents of 19 August 2014 (Numac 2014201989), with the CAO annexed. The decree is legislation; the annexed CAO is a collective agreement. Art. 1 § 2 was replaced and § 3 added by the CAO of 14 February 2019 (151099/CO/124, made binding by royal decree of 23 June 2019, archived as pc124-stamps-cao-binding-2019-06-23, Gazette table of contents 11 July 2019); arts. 2-4 were not amended in the archived texts. No later amendment of the 9.12% and 2.10% rates was found in the repository; current rates were not verified. A later agreement does carve a group of workers out of the contributions: art. 6 of the flexi-jobs agreement of 15 October 2026 (see exceptions).","Overlap: proposition lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab (deposited CAO) names the two contributions in its action and mentions art. 4 § 1 only in its limitations, and lk-d3319921-0c1f-48c2-86fe-a0f882072aff states the 9.12% from the FPS posting sheet (guidance). This proposition adds the contribution base and the rule on late downward corrections from the binding Gazette text.","The fund is named in the 2013 text as the 'Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf' (now Constructiv); the collection body is the PDOK/OPOC (art. 6). The 2001 CAO defining categories A 024 and B 054 was not read.","For Flie: stamp contributions are a payroll-provider and DmfA matter; the relevant fact for Flie is that corrections lowering gross pay for a quarter can no longer reduce the contribution once stamps were issued. Not an application rule.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e12","e13"],"note":"Art. 26 of the agreement: in force on 1 September 2013. The foreign-employer exception has its present wording under the agreement of 14 February 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The agreement was concluded for an indefinite period; no later amendment of the 9.12% and 2.10% rates was found in the archive."},"transitional":[{"text":"The flexi-job exception applies only from 1 July 2026 to 30 June 2027.","evidenceIds":["e18","e26","e24","e25"]}],"verifiedOn":"2026-12-25"}}
```

## lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a

- inputSha256: `5515744ac923bb6a5471e7d66072412c8b20c3108b2d3af4f1e8a89051b2d8d9`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-6d44341ae971e779efdf791b (context), royal-decree-2007-12-27-gazette/p-71c0c934e4113550e7117225 (cited), royal-decree-2007-12-27-gazette/p-933102734d68e99d9f6a885f (context), royal-decree-2007-12-27-gazette/p-c0a67699300c93bd898a795a (cited), royal-decree-2007-12-27-gazette/p-2c6ae17513b97de301ebca88 (context), royal-decree-2007-12-27-gazette/p-ab08b8238093c1ca0ddcfa2e (cited), royal-decree-2007-12-27-gazette/p-4c8144a57832b6f4f4aac1f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a","kind":"amendment","title":"Historical (1 January to 31 December 2008): contractor registration and removal (radiation) decisions were published in the Moniteur belge, and a removal had effect against third parties only from the tenth day of the first month after that publication (Act of 27 December 2007, art. 2)","actor":{"text":"Federal legislator (Act of 27 December 2007 amending article 30bis of the Act of 27 June 1969); decisions of contractor registration commissions.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule for 2008: replaced article 30bis, § 2, paragraphs 10 to 12, of the Act of 27 June 1969, so that registration decisions, removal decisions (without their reasons) and the operative part of final appeal rulings were published in the Moniteur belge; the registration publication stated the granted work categories and whether the contractor was an employer.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"A removal had effect towards third parties only from the tenth day of the first month after its publication, without prejudice to paragraph 5 of § 2.","evidenceIds":["e5"]}],"timing":[{"text":"Article 2 applied from 1 January 2008 and \"ceases to be in force on 31 December 2008\" (art. 4). From 1 January 2009 art. 3 of the same Act applied instead: publication on the website of the Crossroads Bank for Enterprises (lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a).","evidenceIds":["e6","e7","e8"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The Act says that art. 2 ceases to be in force on 31 December 2008 and that art. 3 starts on 1 January 2009. This record reads 31 December 2008 as the last day; read strictly, the last day could be 30 December 2008.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Contractor registration (enregistrement / registratie) was later abolished; verify current law before any use. This proposition describes the text as first published only.","Amending act as first published; the amended text of article 30bis must be read in its consolidated version for the relevant period. The referenced fifth paragraph (alinéa 5, vijfde lid) of § 2, in its 2007 version, was not traced in this archive; § 2 as a whole was later repealed (see the cross-check below), so the consolidated art. 30bis (social-security-act-1969) no longer shows it. It is not § 5 of art. 30bis, a different provision, which concerns the surcharge for a missed payment of the social withholding (p-07a31f6a647d23be01194a45, p-d256381376ae461ceb970f84).","Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-71c0c934e4113550e7117225","quote":"27 DECEMBRE 2007. — Loi modifiant l’article 30bis de la loi du"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c0a67699300c93bd898a795a","quote":"27 avril 2007, les alinéas 10 à 12 sont remplacés par les dispositions"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c0a67699300c93bd898a795a","quote":"de chose jugée, sont publiées au Moniteur belge. La publication de"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c0a67699300c93bd898a795a","quote":"travaux accordées et si l’entrepreneur a ou non la qualité d’employeur."},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c0a67699300c93bd898a795a","quote":"qu’à partir du dixième jour du premier mois suivant la publication de"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-ab08b8238093c1ca0ddcfa2e","quote":"Art. 4. L’article 2 entre en vigueur le 1er janvier 2008 et cessera d’être"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-ab08b8238093c1ca0ddcfa2e","quote":"en vigueur le 31 décembre 2008. L’article 3 entre en vigueur le"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-ab08b8238093c1ca0ddcfa2e","quote":"werking op 31 december 2008. Artikel 3 treedt in werking op"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e6"],"note":"Art. 4 of the Act of 27 December 2007."},"applicationUntil":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e7","e8"],"note":"Exclusive: 31 December 2008 is read as the last day, because the replacing art. 3 starts on 1 January 2009."},"verifiedOn":"2026-12-25"}}
```

## lk-5f4a6518-01f7-4386-b787-09ed1438a54e

- inputSha256: `a430bdc11b52258f65b681dfe0cf090bd10af618fd8b6d103caeb4fb0dba1f24`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-b00c63781bb8df69dc2a76f2 (context), programme-act-2023-12-22/p-8b65136e7210d0c3c44a10bd (cited), programme-act-2023-12-22/p-7f80a149d93a2988465ac9ff (context), programme-act-2023-12-22/p-23029f801c1a859a5e5c6456 (context), programme-act-2023-12-22/p-3cf4172f5b738f9cb2ca2e38 (cited), programme-act-2023-12-22/p-c91f1a025e84b7bee43538f3 (context), circular-2026-c-40-overtime-road-rail-works/p-596e6752503f43ff94af052a (context), circular-2026-c-40-overtime-road-rail-works/p-0aed704a21af0181cc9f28b5 (cited), circular-2026-c-40-overtime-road-rail-works/p-649b141c8c5c9cf338028392 (context), fisconet-automatic-indexation-aj-2026/p-0199aad19163c6614d95807b (context), fisconet-automatic-indexation-aj-2026/p-5794288d503f8f3ac665604d (cited), fisconet-automatic-indexation-aj-2026/p-4d7d2f9b3c0e5c68e01efaf2 (context), fisconet-automatic-indexation-aj-2026/p-e0740542c127cae3817c518f (context), fisconet-automatic-indexation-aj-2026/p-1f5eda4bbb410d10884ae809 (cited), fisconet-automatic-indexation-aj-2026/p-72c9dcbd405ebd5688fa07a3 (context), personal-income-tax-reform-act-2026-07-15/p-b66657c7c6c251484b74ca46 (context), personal-income-tax-reform-act-2026-07-15/p-fa3fb45a8c3744853caf3d1b (cited), personal-income-tax-reform-act-2026-07-15/p-7859d7db058d7e63c7598e94 (cited), personal-income-tax-reform-act-2026-07-15/p-c486a94a1427985de9fc7365 (context), income-tax-code-art-289ter-1-income-2026/p-1a0398a7103f4a848e1a2c56 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5f4a6518-01f7-4386-b787-09ed1438a54e","kind":"financial","title":"Fiscal work bonus (CIT 92, art. 289ter/1), historical figures for assessment year 2026 (income 2025): 33.14% of part A and 52.54% of part B of the social work bonus, base maximum EUR 765 (EUR 1,540 indexed)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-8b65136e7210d0c3c44a10bd","quote":"- 33,14 pct. van het bedrag van het luik A van de vermindering van de persoonlijke bijdragen van sociale zekerheid"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-8b65136e7210d0c3c44a10bd","quote":"- 52,54 pct. van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-8b65136e7210d0c3c44a10bd","quote":"3° in het derde lid wordt het bedrag \"710 euro\" vervangen door het bedrag \"765 euro\"."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-3cf4172f5b738f9cb2ca2e38","quote":"Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026."},{"id":"e5","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-0aed704a21af0181cc9f28b5","quote":"Voor het inkomstenjaar 2024, aanslagjaar 2025"},{"id":"e6","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-5794288d503f8f3ac665604d","quote":"valt dit inkomstenjaar samen met aanslagjaar 2026."},{"id":"e7","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-1f5eda4bbb410d10884ae809","quote":"3de lid Maximumbedrag van het belastingkrediet: 765 1.540"},{"id":"e8","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"2° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage \"52,54 pct.\" vervangen door het percentage \"63 pct.\";"},{"id":"e9","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-7859d7db058d7e63c7598e94","quote":"Art. 97. Artikel 96, 2° en 4°, is van toepassing vanaf aanslagjaar 2027."},{"id":"e10","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"inkomsten 2026 - Automatische indexering - aanslagjaar 2027"}],"actor":{"text":"Employees receiving the social work bonus (reduction of personal social security contributions) under the Act of 20 December 1999.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL figures (income 2025): the tax credit was 33.14% of the part A reduction and 52.54% of the part B reduction actually granted on pay of the taxable period, up to a base maximum of EUR 765 (EUR 1,540 indexed).","evidenceIds":["e1","e2","e3","e7"]},"timing":[{"text":"The base maximum of EUR 765 applies from assessment year 2026; from assessment year 2027 other figures apply.","evidenceIds":["e3","e4","e9"]}],"quantities":[{"text":"33.14% (part A), 52.54% (part B); base maximum EUR 765, indexed EUR 1,540.","evidenceIds":["e1","e2","e3","e7"]}],"limitations":["Split on 25 December 2026 from lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed, which joined rules with different periods. This record holds assessment year 2026.","The figures are those of the adopted Act (Programme Act of 22 December 2023, arts. 19 and 20). The bill text DOC 55 3697/016 had the same figures and is not used as evidence.","Year before: lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63. Next years: lk-4d53400f-1ff3-4224-b91c-e31202ee1f29.","The indexed maximum of EUR 1,540 comes from an administrative notice, not law (fisconet-automatic-indexation-aj-2026, coefficient 2.0096, p-8a2fa6b30136cecec1f1bd5c): 765 × 2.0096 = 1,537.34, rounded to 1,540 (art. 178 CIT 92, p-29ce69903a2d0c7516f60a93).","In practice the fiscal work bonus is granted through payroll withholding tax; that mechanism is in the withholding tax rules, not in these passages. Flie does not compute withholding tax.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed","evidenceIds":["e1","e2","e3"],"note":"This record holds assessment year 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e4","e6","e5"],"note":"The maximum of EUR 765 applies from assessment year 2026, read as income year 2025. The correspondence is quoted from the FPS Finance notice, which states it for the immovable-income articles it lists, and fits the circular (income year 2024 is assessment year 2025). The percentages are older (reductions from 1 April 2024)."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e8","e9","e10"],"note":"Exclusive, read as the end of income year 2025. The Act of 15 July 2026, art. 96, sets other figures from assessment year 2027, which is income 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-61fd2755-c590-4499-aa69-d5eb053452ee

- inputSha256: `53af04f6642e81c598940669cc2e7df3448944f1f579293ea171f863df6ff28f`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-caf4d4a6eeb52bebc51dfd50 (context), programme-act-2006-12-27/p-0df49b78a6cb1871f3009edd (cited), programme-act-2006-12-27/p-2a38b990d780981e521ab4a1 (context), programme-act-2006-12-27/p-58162a7a82afb4bd40b67b7e (context), programme-act-2006-12-27/p-9912590ecdf3cdf7e7c6c9c8 (cited), programme-act-2006-12-27/p-4e84af92c8e933a18cd81fc3 (context), programme-act-2006-12-27/p-9d1620120a39b1354ce7c13f (context), programme-act-2006-12-27/p-52dce2271fd71f484fe6887e (cited), programme-act-2006-12-27/p-768a0016687e84f1f369a677 (context), programme-act-2006-12-27/p-23ccee812a94e833752b33fc (context), programme-act-2006-12-27/p-cb58e1ec79060b9f94d07978 (cited), programme-act-2006-12-27/p-d8d3c239079c87437b07109d (context), programme-act-2006-12-27/p-73553fbc96b8253da6ef50e6 (context), programme-act-2006-12-27/p-e4b315befbfbf3ab1d7d950a (cited), programme-act-2006-12-27/p-3956ef9a6ee3c373def1179f (context), crb-advice-2009-251-overtime/p-ab668bfa5e54c8386748a9f4 (context), crb-advice-2009-251-overtime/p-84b6fe4fcaec6a6881cf7a8e (cited), crb-advice-2009-251-overtime/p-a590e1cac968a37981deba01 (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (context), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), overtime-relief-royal-decree-2007-06-03/p-ae054213380b9ec6e21b711c (context), overtime-relief-royal-decree-2007-06-03/p-0c1bac979f2179df77bb909f (cited), overtime-relief-royal-decree-2007-06-03/p-4e0078011b25912abfd88bcb (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (cited), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-86031c5a47cc1d060c36754c (cited), overtime-relief-royal-decree-2007-06-03/p-8b29dc49d17896e2b6988025 (cited), overtime-relief-royal-decree-2007-06-03/p-982e29d9f8252501730e834b (context), itc-royal-decree-art-63-19-income-2026/p-af2abed6f4c83e0e998ef3cb (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-7a00610c43514f7df964ca2c (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-16ff33c3d635299451d6792a (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-e8423a37abc00e5bb73bf12d (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-ae536d830197768ff8f54646 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-242ce678ca2c1965df7c018d (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-55c2505d86bcd254aec52d48 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-aba1c70fe273a338891fde44 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-9504e9a4b9f985a06ec1827c (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-80303f4e118cef660fda1e06 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-0c4d5b2afda4dcdb2e719987 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-3d62ced32e91da3e51776444 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-92fc22681b94d62dee593507 (context), programme-act-2021-12-27/p-637c682ae033f739bd1e6fb7 (context), programme-act-2021-12-27/p-a0af64248d64cfa3dad0af99 (cited), programme-act-2021-12-27/p-175f4dd429b22af85842fd88 (context), programme-act-2021-12-27/p-610517e4eca67fc1add67d90 (context), programme-act-2021-12-27/p-8be443140378026aa6df444b (cited), programme-act-2021-12-27/p-3d7b85927e176037f2c721c8 (context), programme-act-2021-12-27/p-f5980bc9c551900a32d95106 (context), programme-act-2021-12-27/p-9d03b8c85f28540622e675c7 (cited), programme-act-2021-12-27/p-79f7c1877baa52218983276c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61fd2755-c590-4499-aa69-d5eb053452ee","kind":"amendment","title":"Historical (power of 2006, replaced by the Act of 17 May 2007): Programme Act (I) 2006 arts. 16, 18 and 29, 33: the King could raise the overtime tax reduction for workers (art. 154bis ITC 1992) to at most 66.81% and the employer's partial exemption from remitting withholding tax on overtime (art. 275.1 ITC) to at most 32.19%, for overtime pay paid from 1 April 2007 (not used in this single-ceiling form; the Act of 17 May 2007 introduced two-tier maxima, which the royal decree of 3 June 2007 applied: 66.81/57.75% and 32.19/41.25%)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-9912590ecdf3cdf7e7c6c9c8","quote":"Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-cb58e1ec79060b9f94d07978","quote":"Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"In artikel (275.1)"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e4b315befbfbf3ab1d7d950a","quote":"Publicatie: 28 december 2006"},{"id":"e9","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"Dit koninklijk besluit werd evenwel nooit genomen."},{"id":"e10","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"De Koning heeft van deze mogelijkheid effectief gebruik gemaakt"},{"id":"e11","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e15","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992."},{"id":"e16","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e17","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Publicatie: 19 juni 2007"},{"id":"e18","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Inwerkingtreding : 29 juni 2007"},{"id":"e19","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-0c1bac979f2179df77bb909f","quote":"In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd"},{"id":"e20","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e21","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e22","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e23","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In artikel 95.1 van hetzelfde koninklijk besluit"},{"id":"e24","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e25","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e26","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e27","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e28","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007"},{"id":"e29","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag"},{"id":"e30","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"Wet van 24-07-2008 gepubliceerd op 07-08-2008"},{"id":"e31","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"GEWIJZ. ART: BEKRACHTIGD"},{"id":"e32","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)"},{"id":"e33","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e34","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e35","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e36","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e37","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e38","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e39","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e40","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-16ff33c3d635299451d6792a","quote":"Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden \"artikel 154bis, derde lid,\" vervangen door de woorden \"artikel 154bis, vijfde lid,\"."},{"id":"e41","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Publicatie: 6 juni 2017"},{"id":"e42","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Inwerkingtreding : 16 juni 2017"},{"id":"e43","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-9504e9a4b9f985a06ec1827c","quote":"Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan."},{"id":"e44","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-3d62ced32e91da3e51776444","quote":"In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden."},{"id":"e45","sourceId":"programme-act-2021-12-27","passageId":"p-a0af64248d64cfa3dad0af99","quote":"tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven."},{"id":"e46","sourceId":"programme-act-2021-12-27","passageId":"p-8be443140378026aa6df444b","quote":"De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend."},{"id":"e50","sourceId":"programme-act-2021-12-27","passageId":"p-9d03b8c85f28540622e675c7","quote":"Publicatie: 31 december 2021"}],"actor":{"text":"The King (by decree deliberated in the Council of Ministers), with effects for workers who perform overtime and their employers.","evidenceIds":["e2","e5"]},"action":{"text":"Past power, no longer in force in this form. Art. 16 inserted in art. 154bis of the Income Tax Code 1992 a power for the King to raise the percentage of its second paragraph (the tax reduction for overtime pay) to at most 66.81%; art. 29 inserted in art. 275.1 of the same Code a power to raise the percentage of its third paragraph (the part of withholding tax on overtime pay the employer need not remit) to at most 32.19%.","evidenceIds":["e1","e2","e4","e5","e7"]},"timing":[{"text":"Both changes apply to pay for hours performed as overtime that is paid or granted from 1 April 2007 (art. 18, third paragraph, and art. 33). Act published 28 December 2006.","evidenceIds":["e3","e6","e8"]},{"text":"Historical: according to the Central Economic Council (advice 2009-251), no royal decree was taken under the 2006 single-ceiling power; the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007, which implements art. 154bis, third paragraph, and art. 275.1, fourth paragraph, as inserted by the Programme Act 2006 and amended by the Act of 17 May 2007, raised the 24.75% base to those maxima: worker 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), employer 32.19% and 41.25%, for overtime pay paid or granted from 1 April 2007. It was published on 19 June 2007, entered into force on 29 June 2007 and was confirmed by the Act of 24 July 2008 (art. 12) with effect from its entry into force. The current Income Tax Code (version for income 2026) keeps 57.75% (worker) and 41.25% (employer) for hours with a 50 or 100% surcharge; from income 2027 the employer's non-remitted amount is reduced in proportion to a correction factor.","evidenceIds":["e9","e10","e11","e15","e16","e17","e18","e20","e21","e22","e24","e25","e26","e27","e28","e29","e12","e13","e14","e19","e23","e30","e31"]},{"text":"Current text (FisconetPlus, version for income 2026): art. 63/19 KB/WIB 92 still raises the worker's 24.75% to 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), now citing art. 154bis, fifth paragraph (art. 7 of the royal decree of 22 May 2017, Gazette 6 June 2017, in force 16 June 2017, only replaced 'artikel 154bis, derde lid' by 'artikel 154bis, vijfde lid'); art. 95/1 still raises the employer's 24.75% to 32.19% and 41.25%, citing art. 275/1, fourth paragraph. The percentages set in 2007 are unchanged; what changed since are the hour ceilings in the Code (see lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7). The other paragraphs of art. 95/1 never carried the overtime rates; since 1 January 2022 the overtime paragraph is the only one left (see the limitations).","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e50"]}],"quantities":[{"text":"Ceilings: 66.81% (art. 154bis, worker's tax reduction) and 32.19% (art. 275.1, employer's non-remittance).","evidenceIds":["e2","e5"]}],"limitations":["Research package rq-fca341f97a988aecb432fc237dd789b0 (arts. 16 and 18) and rq-925921b940429a637779fcc659b1ccbc (arts. 29 and 33). The index labels p-9912590ecdf3cdf7e7c6c9c8 'Art. 16'; it is the third paragraph of art. 18 (application rule for art. 16). The royal decree of 3 June 2007 confirms that the percentage in art. 154bis, second paragraph (worker's tax reduction), and in art. 275.1, third paragraph (employer's non-remittance), was 24.75% in 2007; the 2006 wording of the amended articles themselves was not read.","Instrument: Programme Act (I) of 27 December 2006 (federal statute), consolidated Justel text updated to 4 June 2024; published 28 December 2006, general entry into force 7 January 2007 per the Justel title block (p-e4b315befbfbf3ab1d7d950a), erratum Gazette 24 January 2007. The cited articles are amending provisions: the operative text sits in the amended code or decree, which may have been changed many times since 2006; the current wording of the amended provisions was not read.","Historical provision. The 2006 power was not used in its single-ceiling form (CRB advice no. 1.671, doc. CRB 2009-251, footnote 3, archived as crb-advice-2009-251-overtime; the advice misdates the Programme Act as '27 december 2007'). Arts. 25-26 of the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007 (overtime-relief-royal-decree-2007-06-03, Justel consolidation) confirms the CRB: its art. 1 inserts section XXVduodecies with art. 63^19 in the royal decree implementing the ITC 1992 (worker 66.81% / 57.75%) and its art. 2 adds a first paragraph to the existing art. 95^1 (employer 32.19% / 41.25%), for hours with a 20% and with a 50 or 100% statutory surcharge, applying to overtime pay paid or granted from 1 April 2007; its preamble cites arts. 154bis and 275.1 as amended by the Programme Act (I) 2006 and the Act of 17 May 2007, and the interprofessional agreement 2007-2008 that set the rates at the legal maxima. The CRB's 'arts. 63/19 and 95/1' is correct, except that art. 95^1 was amended, not inserted. Justel lists no amendment of the 2007 decree itself, only its confirmation by the Act of 24 July 2008 (art. 12) with effect from its entry into force on 29 June 2007; the current arts. 63^19 and 95^1 were read on 9 December 2026 in their FisconetPlus versions for income 2026 (itc-royal-decree-art-63-19-income-2026, itc-royal-decree-art-95-1-income-2026): the four percentages are unchanged since 2007; art. 63^19 now cites art. 154bis, fifth paragraph (from 16 June 2017, art. 7 of the royal decree of 22 May 2017, archived as kb-wib-92-amendment-royal-decree-2017-05-22: a cross-reference update only), and art. 95^1's second paragraph was repealed from 1 January 2022 (arts. 3 and 12 of the Programme Act of 27 December 2021, archived as programme-act-2021-12-27). Settled from the two decrees, read 9 December 2026 (kb-wib-92-amendment-royal-decree-2006-08-22, kb-wib-92-amendment-royal-decree-2007-12-20, both Justel, LEGISLATION, VERIFIED): the royal decree of 22 August 2006 (art. 2; Gazette 28 August 2006; remuneration paid or granted from 1 January 2006) inserted art. 95/1 with a single paragraph that raised, under art. 275/3, last paragraph, ITC, the non-remitted withholding tax of universities, colleges, the FNRS and the FWO from 50% to 65% (scientific research). The royal decree of 3 June 2007 (art. 2) put the overtime paragraph before it and edited 'het tweede lid', so that research paragraph became the second paragraph: that is the paragraph the 2007 overtime decree attributes to the decree of 22 August 2006. The royal decree of 20 December 2007 (art. 1; Gazette 31 December 2007; income paid or granted from 1 January 2008) then added a further paragraph raising, under art. 275/6, last paragraph, ITC (paid sports practitioners; the preamble speaks of the wages sports clubs pay their players), the non-remitted 70% to 80%. That sports paragraph is the one art. 3 of the Programme Act of 27 December 2021 calls 'tweede lid ... ingevoegd bij het koninklijk besluit van 20 december 2007' and repealed for remuneration paid or granted from 1 January 2022, in the subsection reforming withholding tax for sports practitioners. The two sources therefore describe different paragraphs and do not contradict each other; the 2022 repeal did not concern overtime, and the first paragraph with the overtime rates (32.19% / 41.25%) was not touched. The two intermediate decrees, now archived and read (kb-wib-92-amendment-royal-decree-2006-12-21, kb-wib-92-amendment-royal-decree-2007-03-12, Justel, LEGISLATION), remove nothing: the royal decree of 21 December 2006 (art. 1; Gazette 29 December 2006; shift and night premiums paid or granted from 1 April 2007) added a paragraph raising, under art. 275/5, § 1, last paragraph, ITC, the non-remitted withholding tax on shift and night premiums from 5.63% to 10.7%; the royal decree of 12 March 2007 (art. 6; Gazette 20 March 2007; remuneration from 1 January 2007) only replaced 'artikel 275.3, laatste lid' by 'artikel 275.3, § 1, laatste lid' in the research paragraph. Paragraph order therefore was: August 2006 research; December 2006 research, shift/night; June 2007 overtime, research (the 'tweede lid' the June 2007 decree edits, the only one still reading 'van het Wetboek van de inkomstenbelastingen 1992'), shift/night; from 2008 overtime, research, shift/night, sports. Answered (read 9 December 2026; kb-wib-92-justel-amendments-table, kb-wib-92-amendment-royal-decree-2009-01-27, kb-wib-92-amendment-royal-decree-2009-07-31, various-tax-provisions-act-2019-05-02, all Justel, LEGISLATION): the research and shift/night paragraphs were both repealed by art. 1 of the royal decree of 31 July 2009 (Gazette 7 August 2009), the research paragraph ('het tweede lid') with effect from 1 January 2009 and the shift/night paragraph ('het derde lid') with effect from 1 June 2009 (art. 5); the royal decree of 27 January 2009 (art. 12, in force 13 February 2009) had just renamed the research funds in that second paragraph, so its change was overtaken retroactively. Between the two repeals the decree speaks of the paragraphs by their numbers at the time it was made; the two-paragraph article that remained (overtime, sports) is consistent with what followed: a royal decree of 15 December 2013 inserted a 'derde lid', and art. 48 of the Act of 2 May 2019 (in force 25 May 2019) repealed that third paragraph by that name. In 2021 the sports paragraph was therefore the second paragraph, and the Programme Act's 'tweede lid' was accurate, not a miscount. The third paragraph came from the royal decree of 15 December 2013 published 20 December 2013 (kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7, Justel, LEGISLATION, read 9 December 2026): art. 1 added it ('wordt aangevuld met een lid'), setting the non-remitted percentage of art. 275/7, third paragraph, ITC at 1.12% under art. 275/7, fourth paragraph; it applied from 1 January 2014 (art. 2). Its amending formula says art. 95/1 was inserted by a decree of '28 augustus 2006' (the publication date of the decree of 22 August 2006) and lists a decree of 8 June 2007 that the Justel table does not show for art. 95/1; neither point changes the sequence. The other royal decree of that date (kb-wib-92-amendment-royal-decree-2013-12-15, published 18 December 2013) only replaces Annex III (the withholding-tax scales) and does not touch art. 95/1. Remaining gaps: The wording of art. 48 of the 2019 Act before its correction by art. 11 of the Act of 27 June 2021 (in force 10 July 2021) was not read; the corrected text names art. 95/1 of the KB/WIB 92. The FisconetPlus version for income 2026 shows the overtime paragraph followed by '(...)' and a note only on the second paragraph's repeal; it does not show the 2019 repeal. The current rule is recorded in lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7. The current ITC (income-tax-code-art-154bis-income-2026, income-tax-code-art-275-1-income-2026) keeps the 24.75% base, these maxima and the rule that a raising decree lapses unless confirmed by law within 12 months; from 1 January 2027 the employer's non-remittance is reduced by the correction factor of art. 275^0/2 (income-tax-code-art-275-1-income-2027; inserted by the Programme Act of 30 May 2026, arts. 20 and 33). The yearly hour caps have changed several times (180, 280 or 360 hours in the version for income 2026). These are tax rules, not employment-law rules; they do not change the overtime premium owed under the Labour Act of 16 March 1971.","History of the paragraphs of art. 95/1 that do not concern overtime, kept as context: its second paragraph was repealed for remuneration paid or granted from 1 January 2022 (Programme Act of 27 December 2021, arts. 3 and 12, Gazette 31 December 2021); that paragraph was the one added by the royal decree of 20 December 2007 (from 1 January 2008), which raised the non-remitted withholding tax for paid sports practitioners (art. 275/6 ITC) from 70% to 80%; it never carried the overtime rates. The 'second paragraph' that the royal decree of 3 June 2007 attributes to the decree of 22 August 2006 is a different paragraph: the original art. 95/1 on scientific research (50% raised to 65%), which became the second paragraph when the overtime paragraph was put before it; a paragraph on shift and night premiums added by the royal decree of 21 December 2006 (5.63% raised to 10.7%) then became the third, and the royal decree of 12 March 2007 only updated a cross-reference in the research paragraph. Later history, read 9 December 2026 from the Justel table of amending acts (kb-wib-92-justel-amendments-table) and the amending texts: the table lists for art. 95/1, after 2007, only the royal decrees of 27 January 2009 and 31 July 2009, a royal decree of 15 December 2013 published 20 December 2013, the Act of 2 May 2019 and the Act of 27 December 2021. The royal decree of 27 January 2009 (art. 12; Gazette 3 February 2009, in force 13 February 2009) only renamed the research funds in the second (research) paragraph. The royal decree of 31 July 2009 (art. 1; Gazette 7 August 2009) repealed the second (research) paragraph with effect from 1 January 2009 and the third (shift/night) paragraph with effect from 1 June 2009 (art. 5), which left overtime and sports. The royal decree of 15 December 2013 (numac 2013003421; Gazette 20 December 2013; in force 1 January 2014, art. 2; confirmed by the Act of 19 December 2014, art. 63, 1°, with effect from its entry into force), art. 1, then added a third paragraph: under art. 275/7, fourth paragraph, ITC (the general exemption from remitting withholding tax), the percentage of art. 275/7, third paragraph, was set at 1.12% for those employers. That paragraph, not overtime, is the one art. 48 of the Act of 2 May 2019 (Title 8, 'repeal of a provision of the KB/WIB 92 confirmed by law'; Gazette 15 May 2019, in force 25 May 2019) repealed, describing it as 'het derde lid, ingevoegd bij het koninklijk besluit van 15 december 2013 en bekrachtigd bij de programmawet van 19 december 2014'. Paragraph sequence: from 1 January 2006 research; from 1 April 2007 overtime, research, shift/night; from 1 January 2008 overtime, research, shift/night, sports; from 1 January 2009 overtime, (research repealed), shift/night, sports; from 1 June 2009 overtime, sports; from 1 January 2014 overtime, sports, general exemption under art. 275/7 (1.12%); from 25 May 2019 overtime, sports; from 1 January 2022 overtime only. The Programme Act's 'tweede lid, ingevoegd bij het koninklijk besluit van 20 december 2007' was therefore accurate: in 2021 the sports paragraph was the second paragraph. Sources: kb-wib-92-amendment-royal-decree-2006-08-22, -2006-12-21, -2007-03-12, -2007-12-20, -2009-01-27, -2009-07-31 and -2013-12-15-art-275-7, various-tax-provisions-act-2019-05-02, programme-act-2021-12-27 and kb-wib-92-justel-amendments-table.","For Flie, overtime hours recorded in time entries feed payroll; the tax relief is computed by the payroll provider, not by Flie.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from kb-wib-92-amendment-royal-decree-2009-07-31 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the history of the paragraphs of art. 95/1 that do not concern overtime moved from the timing to a limitation; an outdated remark was removed.","The percentages that apply now are in lk-35e63822-750a-4e53-ae39-93cc11489579 (worker) and lk-805d9412-7638-4f5c-bc2a-66b157e7c063 (employer); lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7, named above, has been split into these two."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e3","e6"],"note":"Arts. 16 and 29 apply to overtime pay paid or granted from 1 April 2007 (art. 18, third paragraph, and art. 33)."},"applicationUntil":{"status":"UNKNOWN","note":"This power has ended, but the exact day is not proved by the archive. The Act of 17 May 2007 (arts. 25 and 26) replaced the single maximum by two maxima; that Act is not archived. According to the Central Economic Council it let the King use the new maxima from 1 April 2007, so the single maximum probably never applied in practice. At the latest the royal decree of 3 June 2007 already cites the articles as amended by that Act."},"verifiedOn":"2026-12-25"}}
```

## lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e

- inputSha256: `265353b0b5e9caadb2e1a56b49f6f30a3a2ec9778c6a2125793f32cf2e81dd7a`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f7555311eead3e5e649055b8 (context), pc124-training-employment-cao-2021-12-16/p-64f907bdd47ac3d1511e3f3c (cited), pc124-training-employment-cao-2021-12-16/p-50d0a4f8e20fcefb985feeac (cited), pc124-training-employment-cao-2021-12-16/p-f48cc3b9071087234b4a5cfb (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6eae464f7491dd406a1cd942 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-8ec4c463cdd05a2ba28d821d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e","kind":"threshold","title":"PC 124 training CAO 2021 art. 47 §§ 1-2 (historical, 1 September 2021 to 31 December 2022): a master-mentor accompanies at most 3 workers at once in practical training and at most 9 in complementary theoretical training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-64f907bdd47ac3d1511e3f3c","quote":"praktijkopleiding mag de meester-mentor bedoeld"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-64f907bdd47ac3d1511e3f3c","quote":"bij artikel 39 gelijktijdig maximaal 3 arbeiders"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-50d0a4f8e20fcefb985feeac","quote":"betrekking heeft op de aanvullende theoretische"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-50d0a4f8e20fcefb985feeac","quote":"meester-mentor gelijktijdig maximaal 9 arbeiders"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e6","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van titel II en van hoofdstuk V van titel III."}],"actor":{"text":"Master-mentor in a PC 124 in-company training track.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): May simultaneously accompany at most 3 workers for the practical part of the training programme and at most 9 workers for the complementary theoretical training adapted to the trade.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022. It keeps its effects for the duration of agreements concluded in that period under Title II and Title III, chapter 5 (art. 75, second paragraph).","evidenceIds":["e5","e13","e14","e15"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Practical training: maximum 3 workers at once; theoretical training: maximum 9 workers at once.","evidenceIds":["e2","e4"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passages p-64f907bdd47ac3d1511e3f3c (art. 47 § 1) and p-50d0a4f8e20fcefb985feeac (art. 47 § 2). Art. 47 § 3 (normal wage paid by the employer for in-company training hours) is outside the package; its 2023 successor is existing proposition lk-e15ee799-de6a-4478-8180-d32db1a8cf9e.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 47, §§ 1 and 2 (maximum 3 and 9 workers).","Successor 2023 rule: existing proposition lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7 (art. 54 §§ 1-2 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a planning check could count the mentored workers assigned to one mentor; any such check would be a convenience warning, not a block.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Binding status under art. 32 of the Act of 5 December 1968: the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e16"],"note":"Art. 75: the agreement entered into force on 1 September 2021. This is the start under the agreement itself; it is generally binding only from 30 January 2022 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e16","e17"],"note":"Exclusive. Art. 75: the agreement ended on 31 December 2022. It keeps its effects for the duration of agreements concluded between 1 September 2021 and 31 December 2022 under Title II and Title III, chapter 5; that covers art. 47 (Title III, chapter 5), so for such a running agreement the rule can still have applied after this date."},"verifiedOn":"2026-12-25"}}
```

## lk-7f4c1d20-2cb4-4051-acea-a329ebda6381

- inputSha256: `78bf9b63cb0e82d3c168f162202a3c1f081fb9b75fa5630eaad59269c3ffbb81`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-6dcca5a52b8b7a832ca1366b (context), pc124-training-employment-cao-2021-12-16/p-edc060ba716d6479065d7fd7 (cited), pc124-training-employment-cao-2021-12-16/p-629c777fcf0d167ccf2d736c (context), pc124-training-employment-cao-2021-12-16/p-2ec382bb78d5af87b807cd43 (cited), pc124-training-employment-cao-2021-12-16/p-e8ecb322b4eee6b04224865a (context), pc124-training-employment-cao-2021-12-16/p-d384a3d8257f36907a3ceb98 (context), pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (cited), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (context), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-08870a8573391c08e7d0162f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3980ded894b3c9a171f60f79 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-ec94a77eda6d240753b38b0c (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6eae464f7491dd406a1cd942 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-8ec4c463cdd05a2ba28d821d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f4c1d20-2cb4-4051-acea-a329ebda6381","kind":"financial","title":"PC 124 training CAO 2021 arts. 11, 12 § 2 and 13 § 3 (historical, 1 September 2021 to 31 December 2022): EUR 700 encouragement premium from Constructiv to a young person hired on a construction growth-path contract (BIB) after a recognised alternating training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"Artikel 11. Een aanmoedigingspremie van € 700"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"met een minimale duur van ten minste één jaar"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"statuten van Constructiv overeenkomstig artikel"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"bouwingroeibaanovereenkomst (BIB), zoals"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"bepaald bij Hoofdstuk 5 van de cao van 16"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"de premie ten vroegste betaald aan het einde van"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"het eerste kwartaal dat volgt op de aanwerving in"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-2ec382bb78d5af87b807cd43","quote":"§ 2. Wanneer een jongere die met succes een"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-2ec382bb78d5af87b807cd43","quote":"bedoeld bij artikel 11 van deze overeenkomst hem"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-ba088acb410d403240c0918b","quote":"§ 3. Wanneer een jongere met succes een"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-ba088acb410d403240c0918b","quote":"bepaald bij artikel 11 van deze overeenkomst hem"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"succes een alternerende opleiding heeft"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"Deze premies worden binnen de grenzen van de"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"beschikbare middelen van Constructiv uitbetaald."},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e21","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e22","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e26","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-3980ded894b3c9a171f60f79","quote":"Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022."},{"id":"e27","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e28","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e29","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."},{"id":"e30","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e31","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van titel II en van hoofdstuk V van titel III."}],"actor":{"text":"Young person who successfully completed an alternating training organised by the communities or regions, lasting at least one year and recognised by Constructiv's management committee under art. 2 § 3, and who is then hired by a PC 124 undertaking.","evidenceIds":["e1","e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Receives from Constructiv an encouragement premium of EUR 700 when hired under a construction growth-path contract (bouwingroeibaanovereenkomst, BIB).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The BIB is the contract defined in chapter 5 of the PC 124 CAO of 16 December 2021 on lasting integration, reintegration and training of risk groups.","evidenceIds":["e4","e5"]},{"text":"The same premium is granted to a young person who successfully completed a two-year (art. 12 § 2) or three-year (art. 13 § 3) recognised alternating training and is hired under a BIB.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Constructiv's management committee determines, where needed, what 'successfully completed an alternating training' means and further payment modalities (art. 15).","evidenceIds":["e12"]}],"exceptions":[{"text":"Premiums are paid only within the limits of Constructiv's available resources (art. 15).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Paid at the earliest at the end of the first quarter following the hiring under a BIB.","evidenceIds":["e6","e7"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022. It keeps its effects for the duration of agreements concluded in that period under Title II and Title III, chapter 5 (art. 75, second paragraph).","evidenceIds":["e15","e27","e28","e29"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e16","e17","e18","e19","e23","e24","e25"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex. Its art. 34 puts the risk-groups agreement in force on 1 January 2021 until 31 December 2022; since the decree was published on 20 September 2022, under art. 32 of the Act of 5 December 1968 its general binding effect runs from 20 September 2021, not from 1 January 2021.","evidenceIds":["e20","e21","e22","e26","e23","e24"]}],"quantities":[{"text":"EUR 700.","evidenceIds":["e1"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-edc060ba716d6479065d7fd7, p-2ec382bb78d5af87b807cd43, p-ba088acb410d403240c0918b and p-e091b962b8895edd79bb0faf; the index labels the last passage 'Art. 13', but it holds the end of art. 14 and art. 15).","The PC 124 CAO of 16 December 2021 on risk groups (169183/CO/124) that defines the BIB is now archived as pc124-cao-2021-12-16-risk-groups (deposited text; binding royal decree of 1 May 2022, Official Gazette 20 September 2022, archived as pc124-risk-groups-binding-royal-decree-2022-05-01, confirming FOD WASO's agreement search). Its arts. 12 and 13 define the BIB as an 18-month coaching scheme for a young worker hired full time on an open-ended contract, no longer in compulsory schooling, not older than 26 when the contract is concluded and not employed as a worker in a PC 124 undertaking for more than 12 months; art. 34 runs it from 1 January 2021 to 31 December 2022, chapter 5 contracts keeping their effect. Not built into this proposition's claims. Art. 75 keeps this CAO in effect for agreements concluded under Title II during its term.","The premium is paid by Constructiv to the young person, not by the employer; on the text there is no employer payroll item. For Flie at most a contract-type marker (BIB) is relevant.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 11, 12, § 2, and 13, § 3 (EUR 700 encouragement premium on hiring under a construction growth-path contract).","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Binding status under art. 32 of the Act of 5 December 1968: the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e30"],"note":"Art. 75: the agreement entered into force on 1 September 2021. This is the start under the agreement itself; it is generally binding only from 30 January 2022 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e30","e31"],"note":"Exclusive. Art. 75: the agreement ended on 31 December 2022. It keeps its effects for the duration of agreements concluded between 1 September 2021 and 31 December 2022 under Title II and Title III, chapter 5; that covers arts. 11 to 13 (Title II), so for such a running agreement the rule can still have applied after this date."},"verifiedOn":"2026-12-25"}}
```

## lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b

- inputSha256: `beeded9248513fe849acbf0d1690e5a4c246ad0c673396ad95af3b418133825c`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (context), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (cited), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2021-12-16-risk-groups/p-231dfe8a48c62a2a560c95d4 (context), pc124-cao-2021-12-16-risk-groups/p-bce7ab4ee4b5f48ba717d3d0 (cited), pc124-cao-2021-12-16-risk-groups/p-790fd65d65861e4d6c11b67f (context), pc124-cao-2021-12-16-risk-groups/p-6b681dc62ee6d4de741d1815 (context), pc124-cao-2021-12-16-risk-groups/p-cdfa9a81c3ca9ce69f90e45b (cited), pc124-cao-2021-12-16-risk-groups/p-33516a311fb5fc5763025bcb (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-6fad9b5dc70a699a64b67a0b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-08870a8573391c08e7d0162f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3980ded894b3c9a171f60f79 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-ec94a77eda6d240753b38b0c (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6eae464f7491dd406a1cd942 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-8ec4c463cdd05a2ba28d821d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b","kind":"reference","title":"PC 124 training CAO 2021 art. 14 (historical, 1 September 2021 to 31 December 2022): complementary premium after one year in a construction growth-path job (BIB) for a young person who received a premium under art. 13, governed by the risk-groups CAO of 16 December 2021","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"Artikel 14. Na een jaar tewerkstelling in het kader"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"van de bouwingroeibaanregeling (BIB-regeling)"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"wordt ook een aanvullende premie toegekend aan"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"de jongere die een premie genoot overeenkomstig"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"artikel 13 van deze overeenkomst. Deze"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"bepalingen van Hoofdstuk 5 van de cao van 16"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"Artikel 28. Na een jaar tewerkstelling in de regeling"},{"id":"e9","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"een premie van € 700 toe aan de jongere die een"},{"id":"e10","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"gevolgd en met succes heeft voltooid, die door het"},{"id":"e11","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"2°) mag niet ouder zijn dan 26 jaar bij het sluiten van"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e17","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e18","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-a77e2baf103be1ce379f10a1","quote":"kent Constructiv een premie van 700 EUR toe aan de jongere"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-3980ded894b3c9a171f60f79","quote":"Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022."},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."},{"id":"e27","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"1°) is aan geen enkele leerplicht onderworpen,"},{"id":"e28","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"3°) mag niet als arbeider tewerkgesteld zijn geweest"},{"id":"e29","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"overeenkomst gedurende een periode van meer"},{"id":"e30","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"dan 12 maanden."},{"id":"e31","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e32","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van titel II en van hoofdstuk V van titel III."}],"actor":{"text":"Young person who received a premium under art. 13 (three-year alternating training).","evidenceIds":["e4","e5"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Is also granted a complementary premium after one year of employment under the construction growth-path scheme (BIB).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The complementary premium itself is determined by chapter 5 of the PC 124 CAO of 16 December 2021 on lasting integration, reintegration and training of risk groups. Chapter 5 of that agreement (archived as pc124-cao-2021-12-16-risk-groups) provides in art. 28 that, after one year of employment in the BIB scheme, Constructiv grants EUR 700 to the young person who followed and successfully completed a recognised alternating training and was then hired on a BIB contract; under art. 13 the young BIB worker is no longer subject to compulsory schooling (1°), is not older than 26 when the employment contract is concluded (2°) and has not worked as a manual worker in an undertaking covered by that agreement for more than 12 months (3°).","evidenceIds":["e6","e8","e9","e10","e11","e19","e27","e28","e29","e30"]}],"timing":[{"text":"After one year of employment in the BIB scheme; CAO in force from 1 September 2021 to 31 December 2022. It keeps its effects for the duration of agreements concluded in that period under Title II and Title III, chapter 5 (art. 75, second paragraph).","evidenceIds":["e1","e7","e24","e25","e26"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e20","e21","e22"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex. Its art. 34 puts the risk-groups agreement in force on 1 January 2021 until 31 December 2022; since the decree was published on 20 September 2022, under art. 32 of the Act of 5 December 1968 its general binding effect runs from 20 September 2021, not from 1 January 2021.","evidenceIds":["e16","e17","e18","e23","e20","e21"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-c7256056988e0c8c23a7b7a4 and p-e091b962b8895edd79bb0faf (art. 14 continues on the latter, which the index labels 'Art. 13')).","The text limits the premium to young people who had a premium 'overeenkomstig artikel 13' (three-year training) and does not mention arts. 11 or 12; whether that is intended was not resolved. The amount and conditions are in chapter 5 of the risk-groups CAO of 16 December 2021 (169183/CO/124), now archived as pc124-cao-2021-12-16-risk-groups (deposited text, 1 January 2021 to 31 December 2022 under its art. 34, chapter 5 contracts keeping their effect; binding royal decree of 1 May 2022, Official Gazette 20 September 2022, archived as pc124-risk-groups-binding-royal-decree-2022-05-01, confirming FOD WASO's agreement search): EUR 700 after one year in the BIB scheme (art. 28), young workers at most 26 when the contract is concluded (art. 13). That art. 28 is the premium this art. 14 refers to is a reading of the two texts, not stated in either.","Paid within Constructiv's available resources (art. 15, same passage). No employer payroll item on the text.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 14 (complementary premium after one year in the construction growth-path scheme for a young person who had a premium under art. 13).","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-737b051b-8de5-4804-84c8-c66cc06bf473 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","The Gazette annex of the risk-groups agreement (pc124-risk-groups-binding-royal-decree-2022-05-01) states the same EUR 700 premium after one year in the BIB scheme in art. 28.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Binding status under art. 32 of the Act of 5 December 1968: the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e31"],"note":"Art. 75: the agreement entered into force on 1 September 2021. This is the start under the agreement itself; it is generally binding only from 30 January 2022 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e31","e32"],"note":"Exclusive. Art. 75: the agreement ended on 31 December 2022. It keeps its effects for the duration of agreements concluded between 1 September 2021 and 31 December 2022 under Title II and Title III, chapter 5; that covers art. 14 (Title II), so for such a running agreement the rule can still have applied after this date."},"verifiedOn":"2026-12-25"}}
```

## lk-8b66ad3e-e77a-4eea-9afc-831601c0d947

- inputSha256: `dc6d51eb421d913e78c2a70ae79a75502a88cd9dc62ad55d622f3c5c8a54c417`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-395fa474b54ce7bd07c581f1 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-908af538f7b48cd2a5488059 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1774c025f5c2f40e3e9cbad6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b66ad3e-e77a-4eea-9afc-831601c0d947","kind":"financial","title":"PC 124 travel-cost reimbursement scales A and B (historical: 2011 text, 1 January 2011 to 30 June 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"de terugbetaling van de reiskosten opgenomen in barema A. Dit"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"barema’s A en B aangepast. De nieuwe barema’s maken telkens het"},{"id":"e9","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-cced9b5fcab7ed9996a0ea7d","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e20","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e27","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e31","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e32","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e33","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e34","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e35","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e36","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e37","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e38","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"1 0,1237"},{"id":"e39","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1cb9e8912d8cdb4518420f97","quote":"9 1,1133\n10 11,20 0,4850 1,2370"},{"id":"e40","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-361fb58c775d0aeec5ef0350","quote":"1 3,90 0,1316"}],"actor":{"text":"PC 124 employers reimbursing commuting costs.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (2011 text, art. 30, 1 January 2011 to 30 June 2014): the employer had to reimburse weekly amounts from scale A (train, per ticket distance) or scale B (other own means, per actual total daily distance), adjusted at every rail tariff change. From 1 July 2014 art. 4 of the agreement of 12 June 2014 took over (see timing and lk-70ad6a97-ecfc-4846-b228-2d2211d54eed).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For multimodal trips, train and other segments are calculated separately on scales A and B and added.","evidenceIds":["e4"]}],"exceptions":[{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site. For the mobility allowance of the driver of staff, see the next exception.","evidenceIds":["e20","e21","e22","e23","e24"]},{"text":"Driver of staff until 30 June 2014 (art. 30, § 5, of the 2011 text): the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer receives a corrected mobility allowance (not a travel-cost reimbursement of scale A or B) per kilometre actually travelled from the first kilometre, so not only from a daily distance of 10 km: EUR 0.1237 per kilometre, EUR 0.1316 from 1 January 2012. The annexed scales B list driver amounts from 1 km and no passenger amounts below 10 km. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e35","e36","e37","e38","e39","e40"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e28","e29","e14","e15","e30"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 4 of the 2014 agreement keeps scale A (train) and scale B (other own means), their adjustment at every rail tariff change and the separate calculation for combined means, and makes reimbursement due from the first kilometre; it no longer contains the flat EUR 0.25 rate for missing distances under 10 km. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. From the same date a worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance (art. 6; kept from 1 December 2019 by art. 6 of agreement 156421/CO/124); the 2011 text recorded here is not the source of that rule.","evidenceIds":["e6","e7","e8","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},{"text":"New scales A and B valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124), adapted to the rail tariffs of 1 February 2016 under art. 4 of the 2014 agreement. That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e9","e31","e32","e33","e34","e14","e15","e30"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019. Its art. 4 keeps scales A and B from the first kilometre (current rule: lk-9747ec07-467f-4889-8ef5-66d5a5dcd787).","evidenceIds":["e25","e26","e27","e14","e15"]}],"quantities":[{"text":"Until 30 June 2014: missing distances under 10 km not in the scales: flat 0.25 EUR per weekly travelled km.","evidenceIds":["e5"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and are not compared here.","Historical text only; do not use as the current rule. The current rule is art. 4 of the PC 124 travel agreement of 30 September 2019 (scale A train, scale B other means, from the first kilometre): lk-9747ec07-467f-4889-8ef5-66d5a5dcd787; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623 and lk-e50847e7-af5c-4a78-a322-36c3079f3d7c. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","The period 1 July 2014 to 30 November 2019 (art. 4 of the 2014 agreement: scales A and B from the first kilometre, separate calculation, bicycle allowance instead, scales of 1 February 2016) is held by lk-70ad6a97-ecfc-4846-b228-2d2211d54eed. What this record says about it under timing is only the history that followed.","The royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721). The 2016 scales agreement (pc124-cao-2016-02-11-travel-baremas) was made generally binding by the royal decree of 20 January 2017 (Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20), so generally binding from 27 February 2016 (see timing). General binding force from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date. The 2014 agreement is itself history from 1 December 2019.","The bicycle allowance of art. 6 of the 2019 agreement was later replaced by the agreement of 26 June 2023 with the CAO no. 164 rate (lk-1983b488-67dc-458e-af80-61a4e74a59df).","That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. Art. 30, § 3, of the 2011 text exempts the employer below 10 km without naming this driver among its exceptions, and the opening sentence of art. 30, § 5, ties the mobility allowance to that minimum; the text does not settle the relation expressly. The same allowance from 1 July 2014 (art. 5 of the 2014 agreement) is in lk-37729e04-d652-4635-9d60-c67f5b99ee87."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e28"],"note":"Art. 35: the 2011 agreement is in force from 1 January 2011. This is the start under the agreement itself; on art. 32 of the Act of 5 December 1968 it is generally binding from 11 October 2011 at the earliest (see timing). The exception for travel with own means directly to the mobile site and the driver amount of EUR 0.1316 apply only from 1 January 2012."},"applicationUntil":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e13"],"note":"Exclusive. Art. 11 of the agreement of 12 June 2014, in force 1 July 2014, replaces chapter 15 of the 2011 agreement; 30 June 2014 was the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-94d596fb-056f-43bc-9cf3-7ff96b214452

- inputSha256: `c5e468dc0a205ffa1b38d121fb66e761f1f4d8c168907706d97577f38a5403ea`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-b92962cd635dd71ede4cbcab (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc6d5b648a364277e62c2b3a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-travel-cao-binding-2015-04-10/p-fc7564fdbddba77a59f3f445 (context), pc124-travel-cao-binding-2015-04-10/p-da2947ab39f84a772225ea2c (cited), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-b51753c6cc02829dfb802ca4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-aa57b5f23eae2327da3cbbb4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2766dfe674011b9d151672db (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-94d596fb-056f-43bc-9cf3-7ff96b214452","kind":"obligation","title":"Historical (first quarter of 2012 to 30 June 2014): PC 124 employers gave each worker a quarterly written detail of daily kilometres and mobility allowance (agreement of 13 October 2011, art. 30, § 8); since July 2014 the detail is monthly","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"De werkgever is verplicht om per trimester een schrijftelijk detail af te geven aan de arbeider. Dit detail moet voor de eerste maal afgegeven worden voor het 1ste trimester 2012."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform § 3 van dit artikel, en het toegekende bedrag. Het wordt samen met de loonfiche voor de laatste maand van het trimester afgegeven."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting."},{"id":"e5","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"De werkgever is verplicht om per maand een schriftelijk detail af te"},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"geven aan de arbeider. Dit detail moet voor de eerste maal maandelijks"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"afgegeven worden voor juli 2014."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"collectief), worden ze herbevestigd of wordt er een nieuw akkoord"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"gesloten tegen 30 september 2014."},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-aa57b5f23eae2327da3cbbb4","quote":"De werkgever is verplicht om per maand een schriftelijk detail af te geven aan de arbeider."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (first quarter 2012 to 30 June 2014): had to state the mobility allowance on the pay slip and give each worker a quarterly written detail listing, per day, the actually travelled kilometres (by the employer's calculation method) and the amount granted. Since July 2014 the detail is monthly (see timing; current rule lk-c065dfa8-d7d3-4033-aba4-daff86430744).","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The worker individually or the union delegation collectively could exempt the employer from the quarterly detail.","evidenceIds":["e4"]}],"timing":[{"text":"Until 30 June 2014: quarterly, delivered with the pay slip for the last month of the quarter; first for the first quarter of 2012.","evidenceIds":["e2","e3"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 9 of the 2014 agreement makes the written detail monthly, first for July 2014, delivered with the pay slip, with the same daily content and the same possibility of exemption by the worker or the union delegation; existing company-level agreements (individual or collective) had to be reconfirmed or replaced by a new agreement by 30 September 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2); its art. 9 keeps the monthly written detail. It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e16","e17","e18","e19","e12","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Relevant to Flie's mileage and payroll export features but does not by itself define a file format; current form requirements not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Historical text only; do not use as the current rule. The detail is now monthly, not quarterly: art. 9 of the PC 124 travel agreement of 30 September 2019, lk-c065dfa8-d7d3-4033-aba4-daff86430744 (the 2014-2019 monthly rule is lk-4cdca7b6-f3cc-464e-8882-cf817b56965f). Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","General binding force of the 2014 agreement from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e2"],"note":"First day of the first quarter for which the detail had to be given (art. 30, § 8). The mention of the allowance on the pay slip stands in the same paragraph; its own start is not examined here."},"applicationUntil":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e11","e6","e7"],"note":"Exclusive: from 1 July 2014 the agreement of 12 June 2014 replaces chapter 15 of the 2011 agreement and makes the detail monthly, first for July 2014."},"verifiedOn":"2026-12-25"}}
```

## lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af

- inputSha256: `4a7ce7ccbe8f8418cca1bc2c2c0355295ae8053cdb523a1ea7507997cd64ae6b`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (context), programme-act-2026/p-c413117258a104c27d2b409b (cited), programme-act-2026/p-7909b514d3e8858d6b7fedfb (cited), programme-act-2026/p-82f7bd926ac983d912eac507 (context), income-tax-code-art-275-5-income-2026/p-54f596b7fda72274795960da (context), income-tax-code-art-275-5-income-2026/p-29315a0fe98fff43446d9474 (cited), income-tax-code-art-275-5-income-2026/p-943d61f6c2fe23976457d5ad (cited), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), income-tax-code-art-275-5-income-2026/p-73dd481789e3d020b96ba872 (context), income-tax-code-art-275-5-income-2027/p-02caee5fd1a4a2f5bfa30278 (context), income-tax-code-art-275-5-income-2027/p-e708ee3c0dc9ad5bb8633cef (cited), income-tax-code-art-275-5-income-2027/p-984ae1230d80c9093816ac1c (context), income-tax-code-art-275-5-income-2027/p-f34896eaaf494faac37ad699 (cited), income-tax-code-art-275-5-income-2027/p-48fff13907a9a90434f252a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af","kind":"definition","title":"Shift premium and night premium definitions for the withholding tax exemption for shift and night work (Programme Act 2026, arts. 34 and 35)","actor":{"text":"Employers applying the partial exemption from paying over withholding tax for shift and night work under art. 275^5 of the Income Tax Code 1992.","evidenceIds":["e1"]},"action":{"text":"For §§ 1 and 3, a shift premium is a premium for shift work that raises the hourly pay for an hour worked in shifts by at least 2% and is laid down in a collective agreement, the work rules or the employment contract; a night premium under § 2 also counts as a shift premium for §§ 1 and 3. For § 2, a night premium is a premium granted for night work in accordance with art. 35, §§ 2 to 5, of the Labour Act of 16 March 1971 that raises the hourly pay for a night hour by at least 12% and is laid down in the same way. The words 'performances between 20:00 and 06:00' in § 2 are replaced by night work as defined in art. 35, § 1, of the Labour Act. That definition does not bring every such worker into § 2: workers who only work between 06:00 and 24:00 and workers who usually start work from 05:00 stay excluded (art. 275/5, § 2, second paragraph).","evidenceIds":["e1","e2","e3","e5","e6","e7","e12"]},"conditions":[{"text":"A shift premium (§§ 1 and 3) or night premium (§ 2) must be laid down in a collective labour agreement, the work rules or an employment contract between employer and worker.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"§ 5, the scheme for team work on immovable property carried out on location, has its own test: an enterprise covered by § 5 that pays or grants the minimum gross hourly wage of that paragraph is deemed to have paid or granted a shift premium as referred to in § 1, first paragraph. The amount is adjusted to the index on 1 January of each year. The amount for 2026, until 31 December 2026, is in lk-17d16042-741b-4cb2-b832-ee1664c1d415; the amount for 2027 is not in the archive.","evidenceIds":["e10","e11","e13"]}],"timing":[{"text":"Section 4 applies to remuneration paid or attributed from 1 June 2026.","evidenceIds":["e4"]},{"text":"§ 1/1 also uses the shift-premium definition of § 1, but applies only to remuneration paid or attributed until 31 December 2026.","evidenceIds":["e8","e9"]},{"text":"The version for income 2027 keeps both definitions, with the same 2% and 12%.","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Shift premium (§§ 1 and 3) at least 2% of hourly pay for a shift hour; night premium (§ 2) at least 12% of hourly pay for a night hour.","evidenceIds":["e1","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","Cross-check 2026-12-08: labour-act-1971 art. 35 (Justel, text updated to 1 June 2026; p-d2468476d92d8240d8cc36be), § 1, defines night work as work between 20:00 and 06:00; §§ 2 to 5 set a 23:00 to 06:00 window and a minimum premium for the distribution and related sectors (listed joint committees do not include PC 124). Consolidated art. 275/5 is now archived (income-tax-code-art-275-5-income-2026, FisconetPlus): its header records that § 1, seventh paragraph, and § 2, second and sixth paragraphs, as replaced by Programme Act 2026 arts. 34 and 35, apply to remuneration paid from 1 June 2026 (p-d7356a0779aadeba1702d2fc); § 1 (p-54f596b7fda72274795960da) has the shift-work definition, the 22.8 pct. rate and the shift premium of at least 2 pct. laid down in a CAO, the work rules or the employment contract; § 2 (p-943d61f6c2fe23976457d5ad) has the night-work 22.8 pct. rate and the night premium of at least 12 pct. under art. 35, §§ 2 to 5, of the Labour Act. The temporary § 1/1 inserted by various-fiscal-provisions-act-2024-05-12 art. 68 (p-669bc7eac53eb13a42f1e380) applies only to remuneration paid until 31 December 2026. Whether construction shift work commonly qualifies was not analysed. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 34 and 35; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm (16 November 2021, not law; p-b0105ce63820c57a12bf92dc, p-089f2921d45be64da64d31bd) requires for art. 275/5 §§ 1 and 2 that a shift premium (ploegenpremie) is paid, without a minimum percentage; defines night work for the exemption as work between 20:00 and 06:00, with the same exclusion of workers who only work between 06:00 and 24:00 or usually start from 05:00 as the present § 2; and for § 5 treats a minimum gross hourly wage paid to the team as meeting the premium requirement, which § 5, second paragraph, of the Code itself provides. It predates the 2% and 12% minimums of arts. 34 and 35 and does not contradict them. fisconet-faq-shift-night-work-one-third-norm (updated to 31 August 2015) covers only the one-third norm; fisconet-commentary-art-275-5-cit92 lists circulars and case law, including Constitutional Court judgment 74/2026 of 18 June 2026 on the shift-work definition (p-69b9488db2595cacb49b38c4); that judgment is now archived as constitutional-court-2026-074 and holds that the requirement of art. 275/5, § 2, 1° (as applicable for assessment year 2018) that teams follow each other in the course of the day does not breach arts. 10, 11 and 172 of the Constitution (p-db0e40337a33c3a3feff89d4).","LR5 improvement 2026-12-25: the definitions of § 1 and § 2 continue in 2027; only § 1/1 ends on 31 December 2026, and that is now in the timing. The exemption of § 1/1 itself is in lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a; the hourly wage of § 5 is in lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8 and lk-17d16042-741b-4cb2-b832-ee1664c1d415."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd."},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"worden de woorden \"prestaties verrichten tussen 20 uur en 6 uur\" vervangen door de woorden \"nachtarbeid verrichten, zoals bedoeld in artikel 35, "},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-7909b514d3e8858d6b7fedfb","quote":"Art. 35. Deze afdeling is van toepassing op de bezoldigingen die vanaf 1 juni 2026 worden betaald of toegekend."},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan"},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen"},{"id":"e8","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-29315a0fe98fff43446d9474","quote":"Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-29315a0fe98fff43446d9474","quote":"Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend."},{"id":"e10","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend."},{"id":"e11","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie."},{"id":"e12","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-943d61f6c2fe23976457d5ad","quote":"met uitsluiting van de werknemers die enkel prestaties verrichten tussen 6 uur en 24 uur en de werknemers die gewoonlijk beginnen te werken vanaf 5 uur."},{"id":"e13","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast"},{"id":"e14","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-e708ee3c0dc9ad5bb8633cef","quote":"die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen"},{"id":"e15","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-f34896eaaf494faac37ad699","quote":"die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 % doet toenemen"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e4"],"note":"Applies to remuneration paid or attributed from 1 June 2026 (Programme Act of 30 May 2026, art. 35)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The version for income 2027 keeps both definitions. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9cf39851-dd75-45ad-a20b-92193a11f351

- inputSha256: `02b22104b8ee09c075b07291927b3b083f41ab14d5c2450b85b612186056ac2f`
- dependencyDigests: `{}`
- passages: pc124-minimum-wages-2026/p-725db387d7dcc078637b1cec (context), pc124-minimum-wages-2026/p-f05d945692af1c368dbca72d (cited), pc124-minimum-wages-2026/p-535ece6e007827b015d42115 (context), pc124-minimum-wages-2026/p-361eb1f4fff8b6830998c850 (context), pc124-minimum-wages-2026/p-f82e345e1b904a316887d7eb (cited), pc124-minimum-wages-2026/p-3a1bd92628469743c83d640c (context), pc124-minimum-wages-2026/p-df83450e35479e764bf6ae6f (context), pc124-minimum-wages-2026/p-6eac5af87b072bbd76189866 (cited), pc124-minimum-wages-2026/p-8ef5530aac2a40f14c624623 (context), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (context), pc124-wage-scales-cao-binding-2015-04-10/p-af16c06ac84c0dffaf60f039 (context), pc124-wage-scales-cao-binding-2015-04-10/p-559ea82fb4991c1eda4dda4c (cited), pc124-wage-scales-cao-binding-2015-04-10/p-8434fbfd7071750e6c344477 (context), pc124-wage-scales-cao-binding-2026-09-15/p-02d65746d8bb6bf349f2f645 (context), pc124-wage-scales-cao-binding-2026-09-15/p-075400cfd85e849c087911a7 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-119270b42376ae94f319fa92 (context), pc124-wage-scales-cao-binding-2026-09-15/p-39be859d5fa10df36c3d8d33 (context), pc124-wage-scales-cao-binding-2026-09-15/p-129446ddbf8be24ffa04c06a (cited), pc124-wage-scales-cao-binding-2026-09-15/p-e973d331f6ba81f33f3f0096 (context), pc124-wage-scales-cao-binding-2026-09-15/p-f2ccec3880456e06204156cf (cited), pc124-wage-scales-cao-binding-2026-09-15/p-9d4962d4f1f47897d048447e (context), pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), fps-economy-wage-social-charges-s-values-2026/p-a1ef46b9b24693149edc97a2 (context), fps-economy-wage-social-charges-s-values-2026/p-3c8cfff94825cab20ffe5b69 (cited), fps-economy-wage-social-charges-s-values-2026/p-361e3183357ddd20032b37fa (context), fps-economy-wage-social-charges-s-values-2026/p-8cd45b78874af2c2b06b70f4 (context), fps-economy-wage-social-charges-s-values-2026/p-e55303fa54d43eea150fd575 (cited), fps-economy-wage-social-charges-s-values-2026/p-40bf4812c7361a7329469bbb (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cf39851-dd75-45ad-a20b-92193a11f351","kind":"financial","title":"FOD WASO minimum-wage database (instruction, not law): PC 124 minimum hourly wages for the fourth quarter of 2026 (1 October to 31 December 2026) after 0.834833% indexation, from EUR 18.747 (category I) to EUR 22.561 (category IV); under the worker-categories agreement a team leader earns at least 10% above their own category (and above the best-qualified worker of a mixed team) and a foreman at least 20% above category IV; the page's team-leader (IV) and foreman rows are lower and correspond, by calculation, to those amounts after the statutory wage moderation in force since 1 June 2026 (Programme Act of 30 May 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Paritair Comité 1240000: BOUWBEDRIJF"},{"id":"e2","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Inwerkingtreding 01/10/2026 Toon historiek Paritair Comité."},{"id":"e3","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"( Laatst bewerkt: 08/10/2026 )"},{"id":"e4","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Indexatie met 0,834833% in 10/2026."},{"id":"e5","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"In geval van indexatie in toepassing van de sectorale CAO’s worden enkel de minimumlonen geïndexeerd."},{"id":"e6","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Voor de ondernemingen waar de betalingsperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."},{"id":"e7","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Onderstaande minimumlonen gelden voor arbeiders tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. Voor arbeiders onderworpen aan de deeltijdse leerplicht gelden andere bepalingen."},{"id":"e8","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"Categorie Uurstelsel (op weekbasis)"},{"id":"e9","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"I 18,747"},{"id":"e10","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"I A (Cat. I + 5%) 19,680"},{"id":"e11","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"II 19,985"},{"id":"e12","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"II A (Cat. II + 5%) 20,984"},{"id":"e13","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"III 21,254"},{"id":"e14","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"IV 22,561"},{"id":"e15","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"Ploegbaas (III) (Cat. III + 10%) 23,379"},{"id":"e16","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"Ploegbaas (IV) (Cat. IV + 10%) 24,790"},{"id":"e17","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"Meestergast (IV) (Cat. IV + 20%) 27,003"},{"id":"e18","sourceId":"pc124-minimum-wages-2026","passageId":"p-f82e345e1b904a316887d7eb","quote":"De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid, en ten minste 10% hoger dan het conventioneel loon van de arbeider in zijn ploeg met de hoogste beroepsbekwaamheid."},{"id":"e19","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Afschaffing specifiek studentenbarema op 1/2024. Het minimumloon voor studenten wordt vastgesteld op basis van het uurloon van cat.I."},{"id":"e20","sourceId":"pc124-minimum-wages-2026","passageId":"p-6eac5af87b072bbd76189866","quote":"Minimum uurloon 16,1755"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-efaeb3e59ae2406a53feeb19","quote":"Article 1er. Est rendue obligatoire la convention collective de travail"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"(Overeenkomst geregistreerd op 25 september 2014"},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"Art. 13. De meestergasten."},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"Art. 14. De ploegbazen."},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"10 p.c. celui correspondant à sa propre qualification professionnelle."},{"id":"e29","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld (met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken), en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld."},{"id":"e30","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e31","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e32","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"Art. 4. Artikel 10 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt vervangen door de volgende bepalingen :"},{"id":"e33","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt vastgesteld op 16,000 EUR, ongeacht de periode van tewerkstelling."},{"id":"e34","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"Dit uurloon wordt ieder jaar per 1 juli ge"},{"id":"e35","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"\"Basisbedrag\" : het bedrag geldig op 1 april 2026;"},{"id":"e36","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-075400cfd85e849c087911a7","quote":"\"Het aanvangsindexcijfer\" : 98,935 (basisjaar 2025 = 100)."},{"id":"e37","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-129446ddbf8be24ffa04c06a","quote":"Gegeven te Brussel, 15 september 2026."},{"id":"e38","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-f2ccec3880456e06204156cf","quote":"Publicatie van 7 oktober 2026"},{"id":"e39","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-5872aa79f2686d24bb20b939","quote":"De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer"},{"id":"e40","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."},{"id":"e41","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt"},{"id":"e42","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e43","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-3c8cfff94825cab20ffe5b69","quote":"Categorie III 20,849\nCategorie IV 22,131"},{"id":"e44","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-3c8cfff94825cab20ffe5b69","quote":"De minimumlonen in de bouwnijverheid zijn op 01/04/2026 vastgesteld als volgt :"},{"id":"e45","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-e55303fa54d43eea150fd575","quote":"Categorie III 21,078\nCategorie IV 22,374"},{"id":"e46","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-e55303fa54d43eea150fd575","quote":"De minimumlonen in de bouwnijverheid zijn op 01/07/2026 vastgesteld als volgt :"},{"id":"e47","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e48","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e49","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau"},{"id":"e50","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e51","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e52","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e53","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e54","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e55","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen"},{"id":"e56","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7"},{"id":"e57","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-5872aa79f2686d24bb20b939","quote":"a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met"},{"id":"e58","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-5872aa79f2686d24bb20b939","quote":"Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal."}],"actor":{"text":"PC 124 employer of blue-collar workers employed under a manual-worker employment contract (art. 2 of the Act of 3 July 1978).","evidenceIds":["e1","e7"]},"action":{"text":"Pays at least the minimum hourly wage of the worker's category set by the PC 124 wage-scale and worker-categories agreements of 12 June 2014 as amended; the FPS Employment database lists the category amounts for 1 October to 31 December 2026 (reference, not the binding text).","evidenceIds":["e2","e8","e9","e13","e21","e23"]},"conditions":[{"text":"A team leader (ploegbaas) is entitled to an hourly wage at least 10% above the wage of their own qualification and, heading a team of mixed qualifications, at least 10% above the agreed wage of the most qualified worker in the team (art. 14 of the worker-categories agreement of 12 June 2014, generally binding by royal decree of 10 April 2015; repeated on the page).","evidenceIds":["e18","e26","e27","e28","e21","e22"]},{"text":"A foreman (meestergast) who shows the required professional competence and performs the foreman function is entitled to an hourly wage at least 20% above the wage of a category IV worker (art. 13 of the worker-categories agreement of 12 June 2014, generally binding by royal decree of 10 April 2015).","evidenceIds":["e24","e25","e21","e22"]},{"text":"The minimum wages of art. 4 of the wage-scale agreement of 12 June 2014 are adjusted quarterly to the health index (art. 5). Where pay periods do not start on the first day of the month, index adjustments take effect from the first pay period after the change (art. 6, second paragraph). An employer paying higher wages than those of art. 4 must add the agreed increases, including the quarterly index adjustments, to all wages actually paid when the change takes effect (art. 6, fourth paragraph; see lk-1d03b9ac-7087-448d-8b51-6aa666b3bead); since 1 June 2026 the index adjustments are added only within the limits of the statutory wage moderation (see exceptions). The page's statement that under the sectoral agreements only the minimum wages are indexed is a guidance statement that this binding text contradicts for wages above the minimum; it is not the rule.","evidenceIds":["e39","e40","e41","e42","e5","e6","e47"]}],"exceptions":[{"text":"Workers subject to part-time compulsory education have other provisions (a percentage of category I by age). Students employed under a student contract (title VII of the Act of 3 July 1978) have their own minimum hourly wage under art. 10 of the wage-scale agreement of 12 June 2014 as replaced by art. 4 of the agreement of 19 March 2026 (generally binding by royal decree of 15 September 2026, Gazette 7 October 2026): EUR 16.000 as the base amount valid on 1 April 2026, whatever the period of employment, indexed each 1 July by the new index divided by the starting index 98.935 (2025 = 100); the page lists EUR 16.1755. The page's note that the specific student scale was abolished in January 2024 and that the student minimum is based on the category I wage is out of date and is not the rule.","evidenceIds":["e7","e19","e20","e32","e33","e34","e35","e36","e37","e38"]},{"text":"The page states that the wages of workers on board dredging equipment, of workers on the dump after the dykes are built (except those preparing the dump or raising the dykes) and of workers in concrete plants producing and supplying ready-mixed concrete to third parties are regulated by other agreements than those whose wages it lists. Art. 3 of the wage-scale agreement of 12 June 2014 leaves certain working conditions of these workers to supplementary agreements and applies the general agreement to cases those agreements do not cover (see lk-cdf16042-0bae-485c-9609-f7a238c273ed and lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88).","evidenceIds":["e29","e30","e31"]},{"text":"Since 1 June 2026 the index adjustment of these wages is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, EUR 4,000 is about EUR 23.08 an hour). Contrary clauses are treated as non-existent. The chapter also applies to wage scales and amounts set at sector level (art. 58, third paragraph). On the listed amounts the reference wages of categories I to IV stay below EUR 4,000 (22.561 x 40 x 13 / 3 = 3,910.57), those of the team leaders and the foreman exceed it.","evidenceIds":["e47","e48","e49","e50","e51","e52","e53","e54","e8","e14","e15","e16","e17"]}],"timing":[{"text":"Amounts in force from 1 October 2026 after indexation of 0.834833% in October 2026; page last edited 8 October 2026. They cover the fourth quarter: the agreement sets new amounts for the first quarter of 2027 by multiplying these amounts by the index ratio (art. 5, a). A negative result is not applied but carried to the next quarter, so the amounts can also stay the same. Where pay periods do not start on the first day of the month, new amounts apply from the first pay period after the change.","evidenceIds":["e2","e3","e4","e57","e58","e40"]},{"text":"Statutory wage moderation: first period from 1 June 2026 until the end date set by the King; a second period, with the EUR 4,000 limit first adjusted to the index, from 1 January 2028 or a later date set by the King (Programme Act of 30 May 2026, arts. 56, 59 and 60).","evidenceIds":["e47","e55","e56"]}],"quantities":[{"text":"Hourly minimums on a 40-hour weekly basis as listed on the page: I 18.747; IA 19.680; II 19.985; IIA 20.984; III 21.254; IV 22.561; team leader (III) 23.379 (EUR).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The page also lists team leader (IV) 24.790 and foreman (IV) 27.003 (EUR). Ten and twenty percent above the page's category IV amount of 22.561 would be 22.561 x 1.10 = 24.8171 and 22.561 x 1.20 = 27.0732. The lower amounts correspond, as a calculation, to the wage moderation: starting from category IV on 1 April 2026 (22.131, so 24.344 and 26.557), only the July increase (about 1.1%, 22.131 to 22.374) and the October increase (0.834833%) on EUR 4,000 a month, that is EUR 23.077 an hour, are added: 24.790 and 27.003. The page itself does not mention the moderation.","evidenceIds":["e14","e16","e17","e25","e27","e4","e44","e43","e46","e45","e47","e49","e51"]}],"limitations":["Research package rq-b2f2ab07cb0133622279bc9be33d56a9 (batch P1-041). Assigned passages: p-f05d945692af1c368dbca72d (header and scope) and p-f82e345e1b904a316887d7eb (adult wages); p-6eac5af87b072bbd76189866 (students) is context.","Source: FPS Employment, Labour and Social Dialogue minimum-wage database page for PC 124 (minimumlonen.be), captured as in force on 5 December 2026. It is an administrative publication (instruction), not legislation and not the collective agreement itself; the binding amounts are those of the PC 124 wage-scale agreements of 12 June 2014 as amended (latest listed: 199089 of 19 March 2026, binding royal decree of 15 September 2026, Gazette 7 October 2026 per the page; archived as pc124-wage-scales-cao-binding-2026-09-15) and the index mechanism. The category amounts agree with the amounts that the FPS Economy published for 1 July 2026 (fps-economy-wage-social-charges-s-values-2026: I 18.592, IA 19.517, II 19.820, IIA 20.810, III 21.078, IV 22.374), increased by 0.834833% and rounded to three decimals; they were not recomputed from the agreements and the index figures.","The student amount EUR 16.1755 versus EUR 16.000: art. 10 of the wage-scale agreement of 12 June 2014, as replaced by the agreement of 19 March 2026 (pc124-cao-2026-03-19-wage-scales, art. 4), sets EUR 16.000 as the base amount on 1 April 2026, indexed each 1 July by the average of the April and May smoothed health indices divided by the starting index 98.935 (2025 = 100). With April and May 2026 indices of 99.85 and 100.19 (from a secondary source, not Statbel, not archived) this gives 16.1755. The page's note that the specific student scale was abolished in January 2024 in favour of category I is out of date for 2026. The petrochemical supplement (EUR 0.806/h) and board and lodging allowances on the same page are not proposed.","Category IA is not 'I + 5%' in the agreement: art. 4 of the wage-scale agreement of 12 June 2014 (pc124-cao-2014-06-12-wage-scales) fixes IA and IIA as their own amounts (on 1 July 2014 I 13.379, IA 14.045, II 14.261, IIA 14.973), indexed since; 18.747 x 14.045 / 13.379 gives 19.680, as listed. The team-leader (III) row 23.379 equals 21.254 x 1.10. Which amount is the minimum for a category IV team leader and a foreman is not settled by an archived text: arts. 13 and 14 of the worker-categories agreement set floors of 20% and 10% above the category wage and contain no index clause of their own, while the Programme Act of 30 May 2026 limits the effect of index links on wages above EUR 4,000 a month, also for sector scales (art. 58, third paragraph), and treats contrary clauses as non-existent (art. 61). That the page applied this moderation is inferred from the calculation in the quantities, not stated by the page. No royal decree under art. 62, and none ending the first period, was found in the archive. Have the social secretariat confirm these two amounts.","For Flie: a company-maintained wage table per category is needed; Flie may show these values as a reference with source and date, but payroll uses the social secretariat's amounts. The categories (I-IV) must come from the worker's contract record, never guessed.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The action rests on the wage-scale and worker-categories agreements; the page is a reference. The foreman floor is art. 13 and the team-leader floor art. 14 of the worker-categories agreement (Gazette annex of the royal decree of 10 April 2015). The amendments of that agreement of 30 September 2019, 9 January 2020 and 20 January 2022 (archived) change arts. 5, 6 and chapter 2 (art. 11bis) only, not arts. 13-14.","LR5 improvement 2026-12-11: the student exception now states the binding rule of art. 10 as replaced in 2026 (EUR 16.000 base on 1 April 2026, indexed each 1 July); whether the page's EUR 16.1755 is the correct 1 July 2026 amount depends on the April and May 2026 health indices, which are not archived, and stays unverified. The page's own exclusion of dredging, dump and ready-mix plant workers was added as an exception, with art. 3 of the wage-scale agreement.","LR5 improvement 2026-12-11: the indexation condition no longer states, from the page alone, that only minimum wages are indexed; it now follows arts. 5 and 6 of the wage-scale agreement of 12 June 2014 (generally binding by royal decree of 10 April 2015), under which agreed increases including the quarterly index adjustments are added to all wages actually paid by an employer paying above the minimum, since 1 June 2026 within the limits of the statutory wage moderation (see exceptions). The archived amending decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026 amend arts. 4, 8/1 and 10 only, not arts. 5 or 6. The page's contrary sentence is kept as evidence of the guidance, not as the rule.","LR5 improvement 2026-12-25: the amounts now have an end date, 31 December 2026. No archived source gives the amounts for the first quarter of 2027 and no other active record holds them; read them on the FPS Employment page or ask the social secretariat, and do not calculate them here. The lasting 10 per cent rule for team leaders is in lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, the foreman rule in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 and the quarterly indexation in lk-1d03b9ac-7087-448d-8b51-6aa666b3bead."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e2"],"note":"Date given on the FPS Employment page. The minimum for students (exceptions) follows its own rhythm and changes each 1 July."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e57"],"note":"Exclusive: the amounts of the fourth quarter apply until 31 December 2026; the first-quarter amounts are set from 1 January 2027."},"verifiedOn":"2026-12-25"}}
```

## lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9

- inputSha256: `2ca18c58e8fac90ea519b597059adfb3ee63feba95e8813df727602cff84da84`
- dependencyDigests: `{}`
- passages: pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (context), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (cited), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (cited), pc124-travel-cao-binding-2024-09-01/p-e05501551ca4f67864fda369 (context), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (cited), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (cited), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (cited), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (cited), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (cited), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9","kind":"reference","title":"Royal decree of 1 September 2024 (Gazette 7 January 2025): makes the PC 124 CAO of 26 June 2023 (181686/CO/124) on travel costs generally binding from 7 January 2024; of its three changes only the company-vehicle table still applies, because the agreement of 5 February 2026 (198496/CO/124) replaced the mobility day from 30,000 km from 1 January 2026 and the bicycle allowance from 1 October 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e2","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)"},{"id":"e3","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e4","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-48f90d63dc4170dea69a6f19","quote":"(Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)"},{"id":"e5","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-f10d37be0057b8e753a4cd24","quote":"te wijzigen."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-f10d37be0057b8e753a4cd24","quote":"Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c35d901a488c4c48d9861cb4","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"Gelet op het verzoek van het Paritair Comit"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e19","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"Artikel 5. Artikel 10, 1e lid van de voormelde"},{"id":"e20","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"voor in totaal 28.500 km of meer, heeft recht op"},{"id":"e21","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026."},{"id":"e22","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"komst. De fietsvergoeding bedraagt 0,32 euro"},{"id":"e23","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"per werkelijk afgelegde kilometer."},{"id":"e24","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"ln afwijldng op het vorige lid is het bedrag van de"},{"id":"e25","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"de collectieve arbeidsovereenkomst nr. 164"},{"id":"e26","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"2023 in de Nationale Arbeidsraad, wanneer dit"},{"id":"e27","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"bedrag hoger zou zijn dan het in vorige lid"},{"id":"e28","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"ln afwijking op het vorige lid, treedt artikel4 van"},{"id":"e29","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e30","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-ed1aea246f83e2481c787390","quote":"Inhoudstafel van 1 april 2026"},{"id":"e31","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- wijziging van overeenkomst nummer 156421 van 30/09/2019"},{"id":"e32","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- registratienummer : 198496/CO/1240000."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde"},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."}],"actor":{"text":"The King (royal decree of 1 September 2024, on the request of PC 124).","evidenceIds":["e1","e10"]},"action":{"text":"Declares generally binding the PC 124 collective agreement of 26 June 2023 whose purpose is to amend the travel-cost agreement of 30 September 2019 (156421/CO/124). Its annex replaced three parts of that agreement from 1 September 2023: (1) the art. 5 § 4 table for workers travelling alone to the site in a company vehicle, which still applies; (2) art. 6, the bicycle allowance at the CAO no. 164 rate, replaced from 1 October 2026; (3) art. 10, first paragraph, the mobility day from 30,000 km a year, replaced from 1 January 2026. For employers that are not members of a signatory organisation the replacement can take effect later (see timing).","evidenceIds":["e1","e2","e3","e5","e6","e11","e12","e13","e14","e15","e19","e20","e21","e28","e29"]},"timing":[{"text":"The annexed agreement (registered 21 August 2023) enters into force on 1 September 2023 with the same validity and notice terms as the 2019 agreement it amends.","evidenceIds":["e4","e7","e8"]},{"text":"Decree dated 1 September 2024; Official Gazette of 7 January 2025 (Gazette PDF reference on the archived page).","evidenceIds":["e1","e9"]},{"text":"Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication. The agreement entered into force on 1 September 2023 and the decree was published in the Gazette of 7 January 2025, more than one year later, so the general binding effect by this decree runs from 7 January 2024, not from 1 September 2023. From 1 September 2023 to 6 January 2024 the agreement bound the signatory organisations and the employers that are members of them (art. 19 of the Act); whether and from when it bound other PC 124 employers in that period under art. 26 of the Act depends on the date of the notice of deposit published under art. 25, which is not archived, so that position is unknown.","evidenceIds":["e7","e9","e16","e17","e18"]},{"text":"Later replacement by the agreement of 5 February 2026 (198496/CO/124): the mobility day is due from 28,500 km a year from 1 January 2026 (its art. 5), and the bicycle allowance is EUR 0.32 per kilometre actually travelled, or the CAO no. 164 amount if that is higher, from 1 October 2026 (its arts. 4 and 6). It does not replace the art. 5 § 4 table. It binds the signatory organisations and the employers that are members of them from those dates (art. 19 of the Act). No royal decree making it generally binding is archived; for other PC 124 employers art. 26 makes its clauses on individual relations binding fifteen days after the notice of deposit, which stands in the Gazette table of contents of 1 April 2026, so from 16 April 2026 on that count, unless the individual employment contract contains a contrary written clause.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e18","e30","e31","e32","e33","e34","e35"]}],"limitations":["Research package rq-7b0817663e76b89ca8f6344850a5f8bf. Assigned passages cited here: p-e48e5738f9a37663b00c4bf9 (title and preamble), p-e2546be1be955c0f2a6e3c91 (art. 1), p-48f90d63dc4170dea69a6f19 (art. 2 and annex heading), p-f10d37be0057b8e753a4cd24 (annex art. 2) and p-ec08af7588c73f51f927e13e (annex art. 6); p-c35d901a488c4c48d9861cb4 (page footer) is context.","The substantive annex articles (art. 3 table, p-6891b8ffff0f71a68f016629; art. 4 bicycle allowance, p-c9161992e2d90cd627b15edb; art. 5 mobility day, p-764f2e088b03c8b93b717d9d) are already stated from the deposited CAO in existing propositions lk-626f9514-9255-4ffa-bcc1-726b7479ea6b (base amounts 0.1000-0.1261 EUR/km), lk-1983b488-67dc-458e-af80-61a4e74a59df (bicycle allowance) and lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4 (mobility day 30,000 km, then 28,500 km); the Gazette annex was compared and matches (including the first band '0 tot 59 km'), so they are not duplicated. The summary of the three amendments in the action is read from those annex passages.","Later amendment: the CAO of 5 February 2026 (198496/CO/124) amends arts. 6 and 10 again (bicycle EUR 0.32/km from 1 October 2026; 28,500 km from 1 January 2026) and, by its art. 3, adds a fourth paragraph to art. 1 of the 2019 agreement: trips to and from the places where scheduled winter trainings are given give rise to travel-cost reimbursement and mobility allowance (deposited text pc124-cao-2026-02-05-travel, p-5b1e1b74edfb9dc667719693); no royal decree making that agreement binding is archived.","A royal decree declaring a joint-committee agreement generally binding under art. 28 of the Act of 5 December 1968 extends its normative provisions to all employers and workers within the committee's scope; that general effect is stated from the Act's mechanism and the decree's wording, and the date from which the binding effect runs follows from art. 32 of the Act (see timing: 7 January 2024).","The Gazette publication date is taken from the archived page footer, not from the decree text.","For Flie (E3 mileage): the amended company-vehicle table applies to all PC 124 employers by this decree from 7 January 2024 (art. 32 of the Act of 5 December 1968). So did the bicycle allowance and the mobility-day threshold of 30,000 km, until the agreement of 5 February 2026 replaced them (see timing); current rules: lk-1983b488-67dc-458e-af80-61a4e74a59df (bicycle) and lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4 (mobility day). From 1 September 2023 to 6 January 2024 the three provisions bound the signatory organisations and their members; whether they bound other PC 124 employers in that period is unknown (the art. 25 deposit notice is not archived).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For an employer that is not a member of a signatory organisation and has a contrary written clause in the individual contract, the archived texts do not settle whether the 2023 wording made binding by this decree continues to apply in 2026."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-07","evidenceIds":["e7","e9","e16","e17"],"note":"Start of the general binding effect, calculated under art. 32 of the Act of 5 December 1968: one year before the publication of the decree on 7 January 2025, because the agreement had already entered into force on 1 September 2023. The agreement itself bound the signatory organisations and their members from 1 September 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"For the company-vehicle table: no end date in the archived texts; the agreement of 5 February 2026 does not replace it. The mobility-day and bicycle wordings have ended, see the transitional entries."},"transitional":[{"text":"Mobility day from 30,000 km a year (art. 10, first paragraph): replaced by 28,500 km from 1 January 2026 for the signatory organisations and their members. For other PC 124 employers the replacement binds from 16 April 2026 on the count in the timing entry, unless the individual contract contains a contrary written clause.","evidenceIds":["e15","e18","e19","e20","e21","e30","e33","e34","e35"]},{"text":"Bicycle allowance at the CAO no. 164 rate (art. 6): replaced from 1 October 2026 by EUR 0.32 per kilometre, or the CAO no. 164 amount if that is higher.","evidenceIds":["e13","e22","e23","e24","e25","e26","e27","e28","e29"]}],"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### personal-income-tax-reform-act-2026-07-15 p-b66657c7c6c251484b74ca46 (context by lk-20579d4c-31e2-421c-a3d8-64584c36e1ed, lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Artikel 94 treedt in werking op 1 januari 2028 en is van toepassing op de bijdragejaren die vanaf die datum aanvangen.
TITEL 16. - FISCALE WERKBONUS
```

### personal-income-tax-reform-act-2026-07-15 p-fa3fb45a8c3744853caf3d1b (cited by lk-20579d4c-31e2-421c-a3d8-64584c36e1ed, lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Art. 96. In artikel 289ter/1, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 19 juni 2011 en laatstelijk gewijzigd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt in de bepaling onder het eerste streepje het percentage "33,14 pct." vervangen door het percentage "35 pct.";
2° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage "52,54 pct." vervangen door het percentage "63 pct.";
3° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage "63 pct." vervangen door het percentage "72 pct.";
4° in het derde lid wordt het bedrag "765 euro" vervangen door het bedrag "970 euro".
```

### personal-income-tax-reform-act-2026-07-15 p-7859d7db058d7e63c7598e94 (cited by lk-20579d4c-31e2-421c-a3d8-64584c36e1ed, lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Art. 97. Artikel 96, 2° en 4°, is van toepassing vanaf aanslagjaar 2027.
```

### personal-income-tax-reform-act-2026-07-15 p-c486a94a1427985de9fc7365 (cited by lk-20579d4c-31e2-421c-a3d8-64584c36e1ed, lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Artikel 96, 1° en 3°, treedt in werking op 31 december 2027 en is van toepassing vanaf aanslagjaar 2029.
TITEL 17. - CORRECTIE VAN DE BEREKENINGSGRONDSLAG VAN DE AANVULLENDE GEMEENTEBELASTING
```

### personal-income-tax-reform-act-2026-07-15 p-c708f3fc23bfc785426a8d62 (context by lk-20579d4c-31e2-421c-a3d8-64584c36e1ed)

```text
Art. 98. In artikel 245, eerste lid, 2°, van hetzelfde Wetboek, vervangen bij de wet van 8 mei 2014, worden de woorden "artikel 466" vervangen door de woorden "artikel 466, eerste lid".
```

### personal-income-tax-reform-act-2026-07-15 p-7fdd67ac7c15bfe6f32e0c53 (context by lk-20579d4c-31e2-421c-a3d8-64584c36e1ed)

```text
Art. 94. In artikel 125, 2°, van dezelfde wet, worden de woorden "die deel uitmaken van een gezin waarin zij zelf noch hun echtgenoot, op 1 januari van het jaar waarvoor de bijdrage wordt geheven, benevens de beroepsactiviteit als zelfstandige, gewoonlijk en hoofdzakelijk" vervangen door de woorden "die op 1 januari van het jaar waarvoor de bijdrage wordt geheven, benevens de beroepsactiviteit als zelfstandige, niet gewoonlijk en hoofdzakelijk" en worden de woorden "de personen die deel uitmaken van een gezin waarvan de leden, op 1 januari van het bijdragejaar, enkel pensioenen genieten" vervangen door de woorden "die op 1 januari van het bijdragejaar enkel pensioenen genieten".
```

### personal-income-tax-reform-act-2026-07-15 p-ce67732fa90dc08251bebdae (cited by lk-20579d4c-31e2-421c-a3d8-64584c36e1ed)

```text
Art. 95. De artikelen 89 tot 91 en 93 treden in werking op 31 december 2027 en zijn van toepassing op de bijzondere bijdragen die verschuldigd zijn op de inkomsten die worden behaald vanaf 1 januari 2028 en verbonden zijn aan het aanslagjaar 2029 of een later aanslagjaar.
```

### personal-income-tax-reform-act-2026-07-15 p-d60998e122ddb597493b1ca8 (context by lk-20579d4c-31e2-421c-a3d8-64584c36e1ed)

```text
Artikel 92 treedt in werking op 1 januari 2028.
```

### income-tax-code-art-289ter-1-income-2026 p-1a0398a7103f4a848e1a2c56 (cited by lk-20579d4c-31e2-421c-a3d8-64584c36e1ed, lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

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

### pc124-risk-groups-cao-binding-2024-01-25 p-6c8d1eeb6166d0c9fe329da5 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 26. Uiterlijk op het einde van de 6de maand, zal de werkgever een functioneringsgesprek met de jonge arbeider hebben op basis van een model dat door Constructiv werd opgesteld.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-bb8782b2e8bc5a9cbe0d66f7 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2023 en 31 december 2024, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult.
Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-981de224a04364ba79716598 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 28. Na een jaar tewerkstelling in de regeling van de bouwingroeibaan (BIB), kent Constructiv een premie van 700 EUR toe aan de jongere die een door de gemeenschappen en gewesten georganiseerde alternerende opleiding heeft gevolgd en met succes heeft voltooid, die door het in artikel 23 van de statuten van Constructiv bedoelde beheerscomité is erkend en die daarna werd aangeworven door een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB).
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt, zo nodig, de aanvullende praktische modaliteiten voor de betaling van deze premie.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-7480e153730b8e8947fa8593 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 29. De door artikelen 27 en 28 bepaalde premies worden binnen de grenzen van de beschikbare middelen van Constructiv uitbetaald.
HOOFDSTUK VI. - Algemene steunmaatregel voor alle acties ten bate van de doelgroepen bedoeld in de hoofdstukken II tot V van deze overeenkomst
```

### pc124-risk-groups-cao-binding-2024-01-25 p-377d57373dfa7d43ac99d27e (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 30. § 1. Voor de verwezenlijking van de in deze overeenkomst beoogde doelstellingen kan Constructiv bijdragen :
1° tot de financiering van een specifiek collectief steunprogramma ten bate van de opleidingscentra;
2° tot het medebeheer en de cofinanciering van de opleidingsacties verduidelijkt in de samenwerkingsovereenkomsten met de VDAB, de FOREm, Bruxelles-Formation en het Arbeitsamt;
3° tot de oprichting van een netwerk van punten waar de vraag en het aanbod van arbeidskrachten elkaar kunnen vinden.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-dda3abc352c529028ac1108a (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 11. In het kader van de in dit hoofdstuk omschreven acties, hebben de regiomanagers, in het kader van de opdrachten die hen worden gegeven door artikel 81, § 2 van de kader-cao onder meer de taak :
1° de schoolplichtige jongeren te oriënteren naar het bouwonderwijs of naar alternerende trajecten;
2° bedrijfsstages te zoeken voor jongeren uit het voltijds onderwijs;
3° de jongeren te informeren over de bouwberoepen;
4° de overgang van afgestudeerden van het voltijds bouwonderwijs naar de ondernemingen te organiseren.
HOOFDSTUK V. - Bijkomende acties ter ondersteuning en bevordering van de tewerkstelling van de jongeren : ingroeibanen bouw
Afdeling 1. - Definitie en toepassingsgebied
```

### pc124-risk-groups-cao-binding-2024-01-25 p-c3f7fabb4e83466b5a025803 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 12. De regeling van de ingroeibanen bouw is een regeling van tijdelijke begeleiding van de bij artikel 13 bedoelde jonge arbeiders die een betere integratie van deze jongeren in de onderneming beoogt.
Deze regeling is van toepassing op de bij artikel 1 bedoelde werkgevers en op de jonge arbeiders die door deze werkgevers met een voltijdse arbeidsovereenkomst voor onbepaalde duur in dienst worden genomen. De regeling is van toepassing voor een periode van 18 maanden die aanvangt bij het begin van de uitvoering van de arbeidsovereenkomst.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-1e042799da20885b8ee09287 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 13. De jonge arbeider
1° is aan geen enkele leerplicht onderworpen;
2° mag niet ouder zijn dan 26 jaar bij het sluiten van de arbeidsovereenkomst;
3° mag niet als arbeider tewerkgesteld zijn geweest in een onderneming bedoeld in artikel 1 van deze overeenkomst gedurende een periode van meer dan 12 maanden.
Afdeling 2. - De begeleider
```

### pc124-risk-groups-cao-binding-2024-01-25 p-7b7477abf95385c37c611533 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 14. De verantwoordelijkheid voor de begeleiding van de jonge arbeider wordt toevertrouwd aan een geschoolde arbeider van de onderneming die als begeleider van de jonge arbeider optreedt.
De begeleider moet een door Constructiv erkende pedagogische opleiding van een minimale duur van 8 uur hebben gevolgd of een ervaringsbewijs of een pedagogisch diploma hebben.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-510004ed0c6a21c0c2078ca1 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
§ 4. Met naleving van de percentages die zijn vastgesteld in de paragrafen 2 en 3 kan het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepalen welke doelgroepen bedoeld bij de artikelen 1 en 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) voorrang moeten krijgen.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-2cf3df1988690493e70ca831 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 34. Deze overeenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2024.
Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van hoofdstuk V.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 januari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-risk-groups-cao-binding-2024-01-25 p-f7141e923b414266cf421027 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-02-13&lg_txt=n&numac_search=2024200058 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 13 februari 2024
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-14a815b99e2f90cf284a7ec7 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 8. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-41e784ab45053183673cf315 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 9. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (registratienummer : 181718/CO/124), wordt artikel 34, 1ste lid vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-276f1c1f40aff34de171f669 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 10. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124), wordt artikel 13 vervangen door de volgende bepaling :
"Art. 13. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2025.".
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-2c541631da02576d867cb7e3 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de geldigheidsduur te verlengen van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (registratienummer : 181718/CO/124). De geldigheidsduur van deze collectieve arbeidsovereenkomst werd verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 houdende verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (registratienummer : 194542/CO/124). De huidige collectieve arbeidsovereenkomst verlengt de geldigheidsduur tot eind 2026.
HOODSTUK II. - Verlengingsbepaling
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-a82e3ae114d5c87239a4e63e (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 3. Artikel 34, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen, zoals gewijzigd door de voormelde collectieve arbeidsovereenkomst van 3 juli 2025, wordt vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-d9d5d35cce2d9385c77b69ec (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 januari 2026.
De Minister van Werk,
D. CLARINVAL
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-56491fea-1aad-4d88-b659-589244004378, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-56491fea-1aad-4d88-b659-589244004378, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-56491fea-1aad-4d88-b659-589244004378, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-d103fa7eb0fd0dfe3eb40964 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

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
Belgisch Staatsblad
Inhoudstafel van 13 februari 2024
Numac : 2024200058
2024200058
```

### pc124-risk-groups-cao-binding-2024-01-25 p-cb0fa1ec871c6f0fa68e8ce7 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 JANUARI 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-2b97260c142e946090724ad6 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-02-16&lg_txt=n&numac_search=2025203531 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 16 februari 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-4c9372cc4ca22bdb8ec441a3 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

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
Belgisch Staatsblad
Inhoudstafel van 16 februari 2026
Numac : 2025203531
2025203531
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-18d2c7d78f865b65be92e071 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 JANUARI 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 25 september 2025, gesloten in het Paritair Comité voor het bouwbedrijf, tot verlenging van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### constructiv-bib-growth-jobs-page p-348d93cc279a971b078d3810 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Belangrijke melding!
Cyber security incident Constructiv
Meer info
Home
Opleiding
Instroomtrajecten en bijhorende premies
BouwIngroeiBanen (BIB)
```

### constructiv-bib-growth-jobs-page p-d52b6dec0c4696a11a3c567a (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
BouwIngroeiBanen (BIB)
Ben je een arbeider van minder dan 27 jaar met minder dan een jaar ervaring in de bouwsector, of wil je zo’n arbeider aanwerven?
Dankzij de BouwIngroeiBaan (BIB) is het eenvoudiger dan ooit om jonge arbeiders aan te werven! De BIB richt zich op jongeren van minder dan 27 jaar met minder dan een jaar ervaring in de bouwsector.
De BIB is gekoppeld aan een arbeidsovereenkomst van onbepaalde tijd met een bouwonderneming en de ontwikkeling van een persoonlijk opleidingsplan voor de 18 maanden na de aanwerving.
Constructiv begeleidt de arbeider en het bedrijf in het proces en biedt de werkgever € 1.000 financiële steun per aangeworven arbeider.
Stappenplan voor een BouwIngroeiBaan (BIB)
Om je te helpen bij een beter begrip van het BIB-proces, heeft Constructiv een compleet stappenplan samengesteld dat je hieronder kunt ontdekken.
Stap 1: Contact opnemen met je Constructiv-adviseur
De Constructiv-adviseur is het aanspreekpunt voor de overeenkomst voor onbepaalde tijd en de BIB. Hij of zij verstrekt je advies tijdens het hele begeleidings- en opleidingsproces.
Stap 2: De overeenkomst en het BIB-beding ondertekenen met de onderneming
De ondertekening van de overeenkomst van onbepaalde tijd met het BIB-beding is een belangrijke stap in het proces.
Het BIB-beding moet bij de arbeidsovereenkomst worden gevoegd. Het wordt ondertekend door de arbeider, de werkgever, de mentor binnen de onderneming en je Constructiv-adviseur.
Soms kan ook een vakbondsvertegenwoordiger het beding ondertekenen.
Stap 3: Het persoonlijk opleidingsplan (POP) volgen
Bijzonder aan de BIB is het opstellen van een POP, dat bedoeld is om arbeiders in staat te stellen hun vaardigheden te ontwikkelen en nog meer te leren over de job waarvoor ze zijn aangeworven.
Het POP is een programma met verschillende opleidingen, dat aangepast is aan de vaardigheden die de arbeider al bezit en de vaardigheden die de werkgever nodig acht om te zorgen dat de arbeider zelfstandig kan werken.
Het omvat minstens 8 uur basisveiligheidsopleiding en wordt aangevuld met praktijkgerichte bedrijfsinterne opleidingen en verplichte opleidingen (bijvoorbeeld: veilig werken op hoogte, EHBO). Het POP wordt opgesteld door de onderneming en de mentor.
Stap 4: Deelnemen aan het functioneringsgesprek
Het functioneringsgesprek vindt plaats tijdens de zesde maand van de opleiding en biedt de gelegenheid voor een formele uitwisseling van zowel positieve punten als verbeterpunten, zodat de relatie tussen arbeider en werkgever zo soepel mogelijk kan blijven verlopen.
Na de evaluatie van het gesprek kan de onderneming € 1.000 aan financiële steun ontvangen per aangeworven werknemer.
```

### constructiv-bib-growth-jobs-page p-acc77c030c96fadb81cc4ef0 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Download hier het document voor het functioneringsgesprek.
Stap 5: Einde van de BIB
De BIB eindigt na 18 maanden tewerkstelling en de arbeidsovereenkomst voor onbepaalde tijd loopt door als een gewone overeenkomst voor onbepaalde tijd.
Heb je nog vragen over dit stappenplan? Neem dan gerust contact op met je Constructiv-adviseur voor meer informatie!
Gerelateerde informatie
Meester-Mentor Traject (MMT)
Financieringen voor opleidingen
Constructiv
Koningsstraat 132 bus 1
1000 Brussel
+32 (0)2 209 65 65
BE 0406.466.622
info@constructiv.be
Schrijf je in voor onze nieuwsbrief
E-mailadres
Gegevensverwerking
Ik ga akkoord met het privacybeleid.
Recaptcha
This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
Inschrijven
```

### pc124-risk-groups-project-2022-2023-interim-report p-50e13060f2a3238e254e3f4d (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Deel I: de uitgevoerde acties en activiteiten
Actie/activiteit 1:
Ter kennisneming willen we graag een aantal punten verduidelijken:
 Ten eerste is het budget dat toegewezen werd aan de uitvoering van het bijkomende project
risicogroepen, zoals aangegeven in onze brief van 02/05/2022, bestemd voor de omkaderende
maatregelen van de BouwIngroeiBaan, in het bijzonder het bepalen van het bedrag van de premies
die uitbetaald geweest zullen zijn in het kader van een meester-mentortraject of een BouwIngroeiBaan
(zie hieronder voor de gedetailleerde toelichting).
 In het kader van het tussentijdse verslag dat hieronder volgt en dat betrekking heeft op de periode van
01/04/2022 tot en met 31/12/2022, konden enkel bedragen bepaald worden van de premies die
uitbetaald werden in het kader van een BIB. We vestigen uw aandacht op het feit dat het eindverslag
zowel MMT-premies als BIB-premies zal bevatten.
1. Geplande actie/activiteit en de bijhorende doelstelling(en) (+ doelgroep en aantal deelnemers)
In het kader van de gevoerde actie wordt een premie van € 1.000 aangeboden aan de bedrijven die hun
arbeiders een meester-mentortraject laten volgen en/of iemand aanwerven via een BouwIngroeiBaan (als het
bedrijf de twee acties uitvoert, worden er twee premies gestort) en die voldoen aan de uitbetalingscriteria.
Specifieker is deze actie enkel gericht op jongeren van minder dan 26 jaar aan het begin van hun MMT of BIB.
2. Uitgevoerde actie / activiteit
Zoals hierboven aangegeven, konden enkel bedragen bepaald worden van de premies die uitbetaald werden
in het kader van een BIB. In de volgende punten worden evenwel kwalitatieve en (waar dat van toepassing is)
```

### pc124-risk-groups-project-2022-2023-interim-report p-7895989651c844a32b896aa7 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
kwantitatieve gegevens voorgesteld voor elk van de twee omkaderende maatregelen.
1. De BouwIngroeiBaan
Bij de BIB-regeling is het belangrijk dat de werkgever ervoor zorgt dat de jonge arbeider gebruik kan maken
van de omkadering en de opleiding die vereist zijn om de technieken en werkwijzes aan te leren die specifiek
zijn voor de uitoefening van het beroep.
Om een BIB af te sluiten, moet het bedrijf een voltijdse arbeidsovereenkomst van onbepaalde duur
ondertekenen met een arbeider:
- die niet langer leerplichtig is;
- die jonger dan 27 is wanneer de arbeidsovereenkomst afgesloten wordt;
- die minder dan een jaar ervaring heeft als arbeider PC 124 in de bouwsector.
De arbeider wordt bovendien opgevolgd door een mentor (een geschoolde arbeider die aangeduid wordt
door de werkgever), die hem omkadert en opvolgt.
In het kader van de BIB kunnen bedrijven aanspraak maken op een premie van € 1.000 als ze voldoen aan de
volgende cumulatieve voorwaarden:
a. Het BIB-beding werd ondertekend.
b. De mentor kan een pedagogisch attest aanleveren.
c. Het opleidingsplan wordt opgesteld en nageleefd.
d. Het evaluatiegesprek heeft plaatsgevonden.
2
Met een opvolgingssysteem kan bijgehouden worden welke BouwIngroeiBaan al dan niet voldoet aan de
```

### pc124-risk-groups-project-2022-2023-interim-report p-54cf18bd56f48578d23a0006 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
voorwaarden om de premie te ontvangen. Wanneer er voldaan is aan de vier bovenstaande voorwaarden,
wordt er een betalingsorder opgesteld en ontvangt de werkgever de premie. Daarvoor worden de volgende
acties ondernomen:
a. Ondertekening van het BIB-beding
Op basis van lijsten die de studiedienst voorziet, versturen de regionale kantoren e-mails aan de bedrijven
die een jongere aangeworven hebben die minder dan een jaar ervaring in de sector heeft.
De geïnteresseerde bedrijven bezorgen het BIB-beding en de arbeidsovereenkomst van de jongere aan
Constructiv. De documenten worden geüpload in het opvolgingssysteem. De bedrijven die niet gereageerd
hebben op de eerste e-mail, ontvangen een herinneringsmail en worden opgebeld als ze geen gevolg geven
aan deze mail. De bedrijven die aangeven niet geïnteresseerd te zijn, worden niet meer gecontacteerd.
b. Pedagogisch attest
Als de mentor niet over een pedagogisch attest beschikt, moet hij de sectorale mentoropleiding volgen. Deze
opleiding wordt ook gegeven op provinciaal niveau en wordt geüpload in het opvolgingssysteem. Als een
bedrijf de opleiding niet wenst te volgen, wordt er een einde gesteld aan de BouwIngroeiBaan en kan het
bedrijf geen aanspraak maken op de premie.
c. Naleving van het opleidingsplan
De provinciale medewerkers gaan na of de jongere die aangeworven werd in het kader van een
BouwIngroeiBaan, de vereiste veiligheidsopleiding volgt. Ook dit getuigschrift (of de gelijkstelling) wordt
geüpload in het opvolgingssysteem.
d. Functioneringsgesprek
```

### pc124-risk-groups-project-2024-2025-interim-report p-415097eaf53c5dd599b937b1 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Deel I: de uitgevoerde acties en activiteiten
Actie/activiteit 1
1. Geplande actie/activiteit en de bijhorende doelstelling(en) (+ doelgroep en aantal deelnemers)
Neem dit over uit de aanvraag.
2. Uitgevoerde actie/activiteit
Zoals hierboven aangegeven, konden enkel premies betaald in het kader van een BIB gevaloriseerd worden.
In de volgende punten worden evenwel kwalitatieve en (waar dat van toepassing is) kwantitatieve gegevens
voorgesteld voor elk van de twee omkaderende maatregelen.
A. De BouwingroeiBaan
Bij de BIB-regeling is het belangrijk dat de werkgever ervoor zorgt dat de jonge arbeider gebruik kan maken
van de omkadering en de opleiding die vereist zijn om de technieken en werkwijzes aan te leren die specifiek
zijn voor de uitoefening van het beroep.
Om een BIB af te sluiten, moet het bedrijf een voltijdse arbeidsovereenkomst van onbepaalde duur
ondertekenen met een arbeider:
- die niet langer leerplichtig is;
- die jonger dan 27 is wanneer de arbeidsovereenkomst afgesloten wordt;
- die minder dan een jaar ervaring heeft als arbeider PC 124 in de bouwsector.
De arbeider wordt bovendien opgevolgd door een mentor (een geschoolde arbeider die aangeduid wordt
door de werkgever), die hem omkadert en opvolgt.
volgende cumulatieve voorwaarden:
```

### pc124-risk-groups-project-2024-2025-interim-report p-70e3f863756ffbb8b06a42c0 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
a. Het BIB-beding werd ondertekend.
b. De mentor kan een pedagogisch attest aanleveren.
c. Het opleidingsplan wordt opgesteld en nageleefd.
d. Het evaluatiegesprek heeft plaatsgevonden.
Met een opvolgingssysteem kan bijgehouden worden welke BouwIngroeiBaan al dan niet voldoet aan de
voorwaarden om de premie te ontvangen. Wanneer er voldaan is aan de vier bovenstaande voorwaarden,
wordt er een betalingsorder opgesteld en ontvangt de werkgever de premie. Daarvoor worden de volgende
acties ondernomen:
a. Ondertekening van het BIB-beding
Op basis van lijsten die de studiedienst voorziet, versturen de regionale kantoren e-mails aan de bedrijven
die een jongere aangeworven hebben die minder dan een jaar ervaring in de sector heeft.
De geïnteresseerde bedrijven bezorgen het BIB-beding en de arbeidsovereenkomst van de jongere aan
Constructiv. De documenten worden geüpload in het opvolgingssysteem. De bedrijven die niet gereageerd
hebben op de eerste e-mail, ontvangen een herinneringsmail en worden opgebeld als ze geen gevolg geven
aan deze mail. De bedrijven die aangeven niet geïnteresseerd te zijn, worden niet meer gecontacteerd.
b. Pedagogisch attest
2
Als de mentor niet over een pedagogisch attest beschikt, moet hij de sectorale mentoropleiding volgen. Deze
opleiding wordt ook gegeven op provinciaal niveau en wordt geüpload in het opvolgingssysteem. Als een
bedrijf de opleiding niet wenst te volgen, wordt er een einde gesteld aan de BouwIngroeiBaan en kan het
```

### pc124-risk-groups-project-2024-2025-summary p-af923a77f2a23d1c5a9b66d8 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
PC 124: Bijkomend project voor jongeren (onder de 26 jaar) uit de risicogroepen
01/01/2024-31/12/2025
Samenwerking Budget
Benaming van de (en) met… Beoogd aantal bijkomend
Na te streven doelstellingen Doelgroep
actie (andere deelnemers project (in €)
organisaties)
1 Flankerende De bouwsector heeft twee instrumenten ontwikkeld om de Bouwbedrijven Jongeren jonger dan 660 BouwingroeiBanen € 1.241.816,38
maatregelen rond de integratie van jonge nieuwe arbeiders in bouwbedrijven te 26 die starten in een en/of meester-mentor
Bouwingroeibaan optimaliseren en hen grotere kansen geven op een bouwonderneming trajecten af te sluiten
duurzame loopbaan binnen de sector. als arbeider per kalenderjaar
In detail komen de BouwIngroeiBanen neer op de actieve
begeleiding gedurende 18 maanden van nieuw aangeworven
jongeren in PC124. Om dit mogelijk te maken wordt er door
het bouwbedrijf een mentor aangesteld. Tijdens de eerste 6
maanden wordt een opleidingsprogramma opgemaakt en
uitgevoerd door het bouwbedrijf. Na 6 maanden vindt er een
functioneringsgesprek plaatst. Een dergelijke aanpak biedt
belangrijke voordelen voor de jonge werknemer, de
werkgever en de aangestelde ervaren arbeider.
```

### pc124-risk-groups-project-2024-2025-summary p-b0d2c7b7bf0edeaac13fa7f5 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Het meester-mentor traject, van zijn kant, legt een duidelijke
nadruk op het bedrijfsintern opleiden van de nieuwe
arbeiders. Ook hier moet een mentor aangesteld worden, en
een opleidingsplan opgesteld worden. De meester-mentor
leidt de jonge arbeiders minstens 80 uren en maximaal 140
uren intern op. Na zes maanden volgt een
functioneringsgesprek. Een dergelijke aanpak biedt
belangrijke voordelen voor de jonge werknemer en de
werkgever en de meester-mentor.
Totaal 1.320 jongeren € 1.241.816,38
```

### pc124-risk-groups-project-2024-2025-interim-report p-6a42980514874b26bbc2ebcc (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
bedrijf geen aanspraak maken op de premie.
c. Naleving van het opleidingsplan
De provinciale medewerkers gaan na of de jongere die aangeworven werd in het kader van een
BouwIngroeiBaan, de vereiste veiligheidsopleiding volgt. Ook dit getuigschrift (of de gelijkstelling) wordt
geüpload in het opvolgingssysteem.
d. Functioneringsgesprek
De laatste voorwaarde om de premie te ontvangen, bestaat uit het leveren van het bewijsstuk dat er een
functioneringsgesprek plaatsgevonden heeft. Wanneer dit bewijs ontvangen is en geüpload is in het systeem,
kan het bedrijf aanspraak maken op de premie.
3. Realisatiegraad
Van 1 januari tot 31 juli 2024 zijn in totaal 492 jongeren gestart met een BIB-beding. In de onderstaande
tabel vindt u de realisatiegraad in detail. Het is ook belangrijk om in herinnering te brengen dat de jongeren
voor wie er een premie betaald werd tijdens de referteperiode, niet meer bovenop dit totaal komen, maar
erbij inbegrepen zijn.
1/01/2024
Totaal
31/07/2024
Begonnen 492 492
Vroegtijdig beëindigd 5 5
Geannuleerd 9 9
```

### pc124-risk-groups-project-2024-2025-interim-report p-f9c38040d78925b267d2ab0d (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Voorwaarden BIB 492 492
Verdeling per geslacht
Net als bij de actieve bevolking in de bouwsector is de verdeling volgens geslacht ook hier erg ongelijk. In het
4de kwartaal 2023 waren 99% van de werknemers in de bouwsector mannen, tegenover 1% vrouwen.
Man Vrouw
1/01/24-31/07/24
Begonnen 98,37% 1,63%
Vroegtijdig beëindigd 100% 0,0%
Geannuleerd 100% 0,0%
Voorwaarden BIB 98,37% 1,63%
Verdeling per leeftijd
In de tabellen die hierna volgen, vindt u de leeftijdsverdeling van de jongeren die aangeworven worden met
een BIB. De eerste tabel bevat de leeftijdsverdeling voor alle jongeren, terwijl in de twee tabel enkel de
jongeren opgenomen zijn voor wie er een premie betaald werd tijdens de referentieperiode.
3
```

### constructiv-annual-report-2025-growth-jobs p-e39f9f3a98f0cac211e980ca (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Realisaties op het vlak van instroom Duaal leren
De bouw heeft ook de nadruk gelegd op duaal leren zorgen dat de duale opleiding met succes beëindigd
als structurele bron van instroom in de sector. Duaal wordt en uitmondt in een duurzame, kwaliteitsvolle
leren, dat is leren op school én op de werkvloer. tewerkstelling in de sector. Een BouwIngroeiBaan
BouwIngroeiBanen (BIB) De leerling volgt les op school en wisselt af met het is de ideale en logische stap die volgt op een duaal
aanleren en inoefenen van technische vaardigheden leertraject.
Het BIB-systeem is een sectoraal stelsel dat werkt processen aan te leren die specifiek zijn voor het
in een bedrijf.
als een hefboom om de duurzame integratie van beroep dat hij uitoefent.
Het zijn evenwel niet enkel de premies voor bedrijven
jongeren in de bouwsector te stimuleren. Deze sectorale hefboom wordt geconcretiseerd in
In 2017 werd een specifiek sectoraal referentiekader en leerlingen die het traject interessant maken. Het
Dit opleidingssysteem zorgt dat de werkgever een ondersteuning op kwalitatief vlak (bv. opmaak van het
voor duaal leren ontwikkeld om deze vorm van leren reële voordeel zit erin dat vacatures worden ingevuld
jonge arbeider de omkadering en opleiding kan geven opleidingsplan van de jongere) en op financieel vlak
meer ingang te doen krijgen in bouwbedrijven. door vakmannen die in het bedrijf zijn opgeleid en
die deze jongere nodig heeft om de technieken en (bv. premies).
Concreet vertaalt zich dat in de invoering van dus over expertise op maat van de bedrijfsactiviteiten
promotieacties en begeleiding van zowel het bedrijf beschikken.
als de jongere, voor, tijdens en na het traject van duaal
```

### constructiv-annual-report-2025-growth-jobs p-7f82cd81eb2787f933881088 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Bouwingroeibanen (BIB) gestart (exclusief annuleringen) leren. De Constructiv-adviseurs staan zowel bedrijven In alle gewesten van ons land kampt het duale
als leerlingen met raad en daad bij en kunnen vaak onderwijs jammer genoeg met een negatief imago.
Gewest 2016 2017 2018 2019 2020 2021 2022 2023 2024 2025
scholen en bedrijven met elkaar in contact brengen. Starten met een dergelijke opleiding is dus vaak geen
Brussel 12 17 24 31 12 12 17 23 21 20 positieve keuze. Toch blijken vele ouders, leerlingen
Vlaanderen 583 984 751 808 871 937 1022 1.003 910 1.023 Er werd ook een premiesysteem ingevoerd om zowel en bouwbedrijven achteraf tevreden met deze keuze.
Wallonie 111 232 307 445 479 561 443 443 362 381 de jongere als het bedrijf te stimuleren om ervoor te
Totaal 706 1.233 1.082 1.284 1.362 1.510 1.482 1.469 1.293 1.424
Bouwingroeibanen
2016 2017 2018 2019 2020 2021 2022 2023 2024 2025
Gestart 706 1.233 1.082 1.284 1.362 1.510 1.482 1.469 1.293 1.424
Volledig traject 566 1.034 908 1.061 1.099 1.223 1.107 958 907 416
Jaar Brussel Vlaanderen Wallonië Jaartotaal
2017 339 1.397 5.120 6.856
2018 317 1.314 4.778 6.409
2019 368 1.323 5.210 6.901
2020 345 1.282 5.302 6.929
2021 373 1.432 5.653 7.458
2022 387 1.478 5.706 7.571
2023 375 1.459 5.641 7.475
```

### constructiv-annual-report-2025-growth-jobs p-eb90aa45c8054be3bfc17d87 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
2024 358 1.552 5.591 7.501
2025 368 1.648 5.553 7.569
62 Instroom 63
```

### pc124-risk-groups-cao-binding-2024-01-25 p-65c1d07edcbe73d640c3d66d (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
§ 2. Overeenkomstig artikel 1 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) bedragen de inspanningen voor de risicogroepen bedoeld in hoofdstuk II en III van deze overeenkomst minstens 0,05 pct. van de jaarlijkse loonmassa van de sector tijdens de geldigheidsduur van deze overeenkomst.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-8c7805e72dcf562ed0f384d3 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
§ 3. Overeenkomstig artikel 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) bedragen de inspanningen voor risicogroepen bedoeld in hoofdstuk II en III van deze overeenkomst minstens 0,05 pct. van de jaarlijkse loonmassa van de sector tijdens de geldigheidsduur van deze overeenkomst en zijn bestemd voor jongeren die nog geen 26 zijn en die een opleiding volgen, hetzij in een systeem van alternerend leren, hetzij in het kader van een individuele beroepsopleiding.
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-716b5626e4992c22b9b423c7 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
- de gehandicapte die het recht op verhoogde kinderbijslag opent op basis van een lichamelijke of geestelijke ongeschiktheid van minstens 66 %;
- de personen die in het bezit zijn van een attest afgeleverd door de Algemene Directie Personen met een Handicap van de Federale Overheidsdienst Sociale Zekerheid voor het verstrekken van sociale en fiscale voordelen;
- de persoon met een invaliditeitsuitkering of een uitkering voor arbeidsongevallen of beroepsziekten in het kader van programma's tot werkhervatting;
5° de jongeren die nog geen 26 jaar oud zijn en opgeleid worden, hetzij in een stelsel van alternerend leren, hetzij in het kader van een individuele beroepsopleiding in een onderneming, bedoeld in artikel 27, 6°, van het [2 koninklijk besluit van 25 november 1991, hetzij een voltijdse onderwijsopleiding, met uitzondering van opleidingen die leiden tot de graad van bachelor of master]2 houdende de werkloosheidsreglementering, hetzij in het kader van een instapstage, bedoeld in artikel 36quater van hetzelfde koninklijk besluit van 25 november 1991.
Voor de toepassing van het vorig lid wordt verstaan onder "sector", het geheel van werkgevers die onder een zelfde paritair comité of autonoom paritair subcomité ressorteren.
----------
(1)<KB 2014-04-19/06, art. 1, 002; Inwerkingtreding : 01-01-2014; zie ook de afwijking in art. 4, L2 voor de inwerkingtreding op 01-01-2015>
(2)<KB 2014-04-19/06, art. 2, 002; Inwerkingtreding : 01-01-2014; zie ook de afwijking in art. 4, L2 voor de inwerkingtreding op 01-01-2015>
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-b214824d56bee09f12edd1bc (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 2. Van de in artikel één bedoelde inspanning moet minstens de helft besteed worden aan initiatieven ten voordele van één of meerdere van de volgende groepen :
a) de in artikel 1, 5°, bedoelde jongeren;
b) de in artikel 1, 3° en 4°, bedoelde personen die nog geen 26 jaar oud zijn.
In zover het paritair comité voorafgaandelijk het akkoord van de Minister van Werk verkrijgt en in haar collectieve arbeidsovereenkomst betreffende de risicogroepen aantoont dat het gaat om een sector in moeilijkheden waar de aanwerving grotendeels is stilgevallen, tellen de initiatieven ten voordele van één of meer van de hieronder vermelde groepen mee voor het bepalen van de helft van de middelen bedoeld in het eerste lid :
a) de onder artikel 1, 2°, bedoelde werknemers;
b) de volledig werklozen van minstens 40 jaar oud.
De vraag om akkoord bedoeld in het voorgaande lid, wordt vergezeld van een omstandige motivering die aantoont dat het gaat om een sector in moeilijkheden waar de aanwerving grotendeels is stilgevallen. De Minister kan een advies vragen aan de adviescommissie bedoeld in artikel 18, § 1 van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-1a2f984b91859ddad67bdafb (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 2bis.[1 § 1. De in artikel 2, eerste lid, bedoelde inspanningen worden geconcretiseerd door het sluiten van één of meerdere partnerschapsovereeenkomsten tussen de voor deze projecten, op het niveau van de sector, bevoegde instelling en de ondernemingen, de onderwijs- of vormingsinstellingen of de gewestelijke arbeidsbemiddelings- of opleidingdiensten.
§ 2. De in artikel 2, eerste lid, bedoelde inspanningen worden uitgevoerd door :
- het stageaanbod in de onderneming;
- de aanwerving in het kader van een arbeidsovereenkomst voor bepaalde of onbepaalde duur of voor een duidelijk omschreven werk zoals bedoeld in artikel 7 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
- het opleidingsaanbod in ondernemingen of in externe instellingen;
- de vorming van opleiders;
- de investering in het technologisch materiaal;
- het gezamenlijk gebruik van opleidingsmateriaal.]1
----------
(1)<Ingevoegd bij KB 2014-04-19/06, art. 3, 002; Inwerkingtreding : 01-01-2014; zie ook de afwijking in art. 4, L2 voor de inwerkingtreding op 01-01-2015>
```

### research-risk-groups-royal-decree-2013-02-19-art-189-4 p-d53eb93eaaca4b4d8f34df91 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Artikel 1.De werkgevers die gebonden zijn door een collectieve arbeidsovereenkomst, bedoeld in artikel 190, § 1, van de wet van 27 december 2006 houdende diverse bepalingen (I), moeten een inspanning van ten minste 0,05 % van de loonmassa, bedoeld in artikel 189, eerste en vierde lid, van dezelfde wet, voorbehouden aan één of meerdere van de volgende risicogroepen :
1° de werknemers van minstens 50 jaar oud die in de sector werken;
2° de werknemers van minstens 40 jaar oud die in de sector werken en bedreigd zijn met ontslag :
a) hetzij doordat hun arbeidsovereenkomst werd opgezegd en de opzeggingstermijn loopt;
b) hetzij doordat zij tewerkgesteld zijn in een onderneming die erkend is als onderneming in moeilijkheden of in herstructurering;
c) hetzij doordat zij tewerkgesteld zijn in een onderneming waar een collectief ontslag werd aangekondigd;
3° de niet-werkenden en de personen die sinds minder dan een jaar werken en niet-werkend waren op het ogenblik van hun indiensttreding. Onder niet-werkenden wordt verstaan :
a) de langdurig werkzoekenden, zijnde de personen in het bezit zijn van een werkkaart, bedoeld in artikel 13 van het koninklijk besluit van 19 december 2001 tot bevordering van de tewerkstelling van langdurig werkzoekenden;
b) de uitkeringsgerechtigde werklozen;
c) de werkzoekenden die laaggeschoold of erg-laaggeschoold zijn in de zin van artikel 24 van de wet van 24 december 1999 ter bevordering van de tewerkstelling;
d) de herintreders, zijnde de personen die zich na een onderbreking van minstens één jaar terug op de arbeidsmarkt begeven;
e) de personen die gerechtigd zijn op maatschappelijke integratie in toepassing van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie en personen die gerechtigd zijn op maatschappelijke hulp in toepassing van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn;
f) de werknemers die in het bezit zijn van een verminderingskaart herstructureringen in de zin van het koninklijk besluit van 9 maart 2006 betreffende het activerend beleid bij herstructureringen;
g) de werkzoekenden die niet de nationaliteit van een lidstaat van de Europese Unie bezitten, of van wie minstens één van de ouders deze nationaliteit niet bezit of niet bezat bij overlijden, of van wie minstens twee van de grootouders deze nationaliteit niet bezitten of niet bezaten bij overlijden;
[1 h) de werkzoekenden die nog geen 26 jaar oud zijn;]1
4° de personen met een verminderde arbeidsgeschiktheid, namelijk :
- de personen die voldoen aan de voorwaarden om ingeschreven te worden in een regionaal agentschap voor personen met een handicap;
- de personen met een definitieve arbeidsongeschiktheid van minstens 33 %;
- de personen die voldoen aan de medische voorwaarden om recht te hebben op een inkomensvervangende of een integratietegemoetkoming ingevolge de wet van 27 februari 1987 op de tegemoetkomingen aan personen met een handicap ;
- de personen die als doelgroepwerknemer tewerkgesteld zijn of waren bij een werkgever die valt onder het toepassingsgebied van het Paritair Comité voor de beschutte en de sociale werkplaatsen;
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-8220d9e19788b00445e04ddd (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 26. Uiterlijk op het einde van de 6de maand, zal de werkgever een functionneringsgesprek met de jonge arbeider hebben op basis van een model dat door Constructiv werd opgesteld.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-72f270dfdf7203208cea3a5e (cited by lk-56491fea-1aad-4d88-b659-589244004378, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult.
Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-a77e2baf103be1ce379f10a1 (cited by lk-56491fea-1aad-4d88-b659-589244004378, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 28. Na een jaar tewerkstelling in de regeling van de bouwingroeibaan (BIB), kent Constructiv een premie van 700 EUR toe aan de jongere die een door de gemeenschappen en gewesten georganiseerde alternerende opleiding heeft gevolgd en met succes heeft voltooid, die door het in artikel 23 van de statuten van Constructiv bedoelde Beheerscomité is erkend en die daarna werd aangeworven door een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB).
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt, zo nodig, de aanvullende praktische modaliteiten voor de betaling van deze premie.
```

### diverse-provisions-act-2006-12-27-i p-16b4a3361fcc2a71681672f8 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 188. Deze afdeling is van toepassing op de werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders of aan de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij.
(De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën werknemers die Hij bepaalt, onttrekken aan de toepassing van de bepalingen van deze afdeling.) <W 2007-04-27/35, art. 44, 003; Inwerkingtreding : 01-04-2007>
```

### diverse-provisions-act-2006-12-27-i p-caa7f428c03d0b47c716371a (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 189.De in artikel 188 bedoelde werkgevers zijn een bijdrage van 0,10 % verschuldigd, berekend op grond van het volledige loon van de werknemers tewerkgesteld op grond van een overeenkomst in de zin van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, zoals bedoeld in artikel 23 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers en de uitvoeringsbesluiten van deze wet.
De Koning kan de categorieën van werkgevers die Hij bepaalt geheel of gedeeltelijk aan het toepassingsgebied van deze afdeling onttrekken.
De in het eerste lid bedoelde inspanning is bestemd voor de personen die behoren tot de risicogroepen. Het begrip risicogroepen wordt bepaald bij de in artikel 190 bedoelde collectieve arbeidsovereenkomst.
[1 In afwijking van de tweede zin van het derde lid, bepaalt de Koning de risicogroepen voor dewelke de werkgevers, die gebonden zijn door een collectieve arbeidsovereenkomst, bedoeld in artikel 190, § 1, een inspanning van ten minste 0,05 % van de loonmassa zoals voorzien in het eerste lid moeten voorbehouden.]1 [2 De Koning kan daarbij voor een of meerdere van de risicogroepen die Hij bepaalt, de wijze van uitvoering van de in het eerste lid bedoelde inspanningen bepalen.]2
----------
(1)<W 2009-12-30/02, art. 3, 008; Inwerkingtreding : 01-01-2011>
(2)<W 2013-12-26/09, art. 13, 022; Inwerkingtreding : 01-01-2014>
```

### diverse-provisions-act-2006-12-27-i p-6631ec8f40c1d033e4fe3c75 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 190.§ 1. De in artikel 189 bedoelde inspanning wordt geconcretiseerd door middel van een nieuwe of voortgezette collectieve arbeidsovereenkomst, gesloten in een paritair orgaan of gesloten voor een onderneming of een groep van ondernemingen.
§ 2. De in § 1 bedoelde collectieve arbeidsovereenkomst moet gesloten worden overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
[Tweede lid opgeheven] <W 2008-07-24/35, art. 80, 006; Inwerkingtreding : 17-08-2008>
Zij moet neergelegd worden op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, uiterlijk op 1 oktober van het jaar waarop ze betrekking heeft of tegen een andere, door de Koning bepaalde datum.
§ 3. De partijen die de collectieve arbeidsovereenkomst hebben ondertekend, moeten jaarlijks een evaluatieverslag en een financieel overzicht van de uitvoering van de in § 1 bedoelde collectieve arbeidsovereenkomst neerleggen op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg tegen uiterlijk 1 juli van het jaar volgend op het jaar waarop de collectieve arbeidsovereenkomst betrekking heeft.
[1 Wanneer een koninklijk besluit in uitvoering van artikel 189, laatste lid, werd genomen, hebben de in het eerste lid bedoelde evaluatieverslag en financieel overzicht eveneens betrekking op de in dit besluit omschreven risicogroepen.]1
De Koning kan de nadere regelen en voorwaarden vastleggen waaraan het evaluatieverslag en het financieel overzicht moeten voldoen. Deze evaluatieverslagen worden overgezonden aan de Kamer van volksvertegenwoordigers.
[2 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, administratieve sancties instellen van 10 euro tot 3.000 euro. Deze administratieve sancties hebben de aard van een administratieve geldboete zoals bedoeld in artikel 101 van het Sociaal Strafwetboek van 6 juni 2010.
De administratieve sanctie is onderworpen aan dezelfde voorwaarden voor zover de regels bedoeld in het 1ste boek van het Sociaal Strafwetboek van 6 juni 2010 nageleefd worden :
1) ten laste van de instellingen die in de in § 1 bedoelde collectieve arbeidsovereenkomst zijn aangeduid en die belast zijn met de besteding en het gebruik van de gelden van de in § 1 bedoelde inspanning, wanneer het evaluatieverslag en het financieel overzicht van de uitvoering van de in § 1 bedoelde collectieve arbeidsovereenkomst niet werden neergelegd, wanneer deze, na het verstrijken van de in § 2 vermelde uiterste datum van neerlegging, niet werden neergelegd of wanneer deze onvolledig werden opgemaakt;
2) ten laste van ondernemingen wanneer het evaluatieverslag en het financieel overzicht van de uitvoering van de in § 1 bedoelde collectieve arbeidsovereenkomst niet werden neergelegd, wanneer deze, na het verstrijken van de in § 2 vermelde uiterste datum van neerlegging, niet werden neergelegd of wanneer deze onvolledig werden opgemaakt.
De ambtenaren die aangeduid werden door de Koning houden toezicht op de naleving van de verplichtingen van dit artikel.]2
----------
(1)<W 2009-12-30/02, art. 4, 008; Inwerkingtreding : 01-01-2011>
(2)<W 2011-07-04/03, art. 9, 015; Inwerkingtreding : 19-07-2011>
```

### diverse-provisions-act-2006-12-27-i p-a3d68839f36f579d443862a2 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 191.§ 1. De werkgevers die niet of slechts voor een gedeelte van hun werknemers onder het toepassingsgebied van een in artikel 190, § 1, bedoelde collectieve arbeidsovereenkomst vallen, zijn gehouden tot de betaling van de in artikel 189, eerste lid, bedoelde bijdrage van 0,10 % voor het gedeelte van de werknemers dat niet onder het toepassingsgebied valt van een dergelijke collectieve arbeidsovereenkomst, overeenkomstig de bepalingen van § 2.
§ 2. De instellingen belast met de inning en de invordering van de socialezekerheidsbijdragen zijn, ieder wat hen betreft, belast met de inning en de invordering van de in § 1 bedoelde bijdrage, alsook met de overdracht daarvan aan de RSZ-Globaal beheer, bedoeld in artikel 5, 2°, van voornoemde wet van 27 juni 1969.
Deze bijdrage wordt gelijkgesteld met een socialezekerheidsbijdrage, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instellingen belast met de inning en de invordering van de bijdragen.
[1 § 3. [2 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, bepalen dat projecten gericht op risicogroepen en die worden ingediend door de paritaire comités of paritaire subcomités, worden gefinancierd met een gedeelte van de bijdrage bedoeld in paragraaf 1.
Deze projecten kunnen enkel worden ingediend door de paritaire comités en paritaire subcomités die een collectieve arbeidsovereenkomst hebben gesloten bedoeld in artikel 190, § 1 en die voor de twee voorgaande jaren voldaan hebben aan de verplichting bedoeld in artikel 190, § 3.
[3 De projecten bedoeld in het eerste lid zijn bestemd voor de risicogroepen die de Koning aanwijst onder deze bedoeld in artikel 189, vierde lid.]3
[5 De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, bepalen dat projecten gericht op de preventie van burn-out en op toekomstgerichte arbeidsorganisatie, voor zover die worden ingediend door de paritaire comités of paritaire subcomités of door ondernemingen, worden gefinancierd met een gedeelte van de bijdrage bedoeld in paragraaf 1.]5
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies te hebben ingewonnen van de Nationale Arbeidsraad, de wijze, de termijn en de selectie van de ingediende projecten. [5 Voor de projecten gericht op de preventie van burn-out en op toekomstgerichte arbeidsorganisatie, verduidelijkt hij de opdrachten van de Nationale Arbeidsraad en van de experten die hem bijstaan in het kader van de indiening, de selectie en de evaluatie van de projecten.]5 Hij bepaalt tevens de wijze waarop de middelen worden toegewezen en de controle op het gebruik van deze middelen. Hij bepaalt jaarlijks het bedrag aan middelen die aan nieuwe projecten kunnen worden besteed. [5 Hij kan daarbij afzonderlijk een bedrag bepalen voor de projecten gericht op risicogroepen, de projecten gericht op de preventie van burn-out en de projecten gericht op de toekomstgerichte arbeidsorganisatie.]5]2
§ 4. [2 ...]2]1
----------
(1)<W 2009-12-30/02, art. 5, 008; Inwerkingtreding : 01-01-2010>
(2)<W 2012-12-27/13, art. 13, 019; Inwerkingtreding : 01-01-2013>
(3)<W 2013-12-26/09, art. 14, 022; Inwerkingtreding : 01-11-2013>
(4)<W 2018-03-26/01, art. 13, 031; Inwerkingtreding : 01-01-2018>
(5)<W 2018-12-14/02, art. 7, 033; Inwerkingtreding : 01-07-2018>
Afdeling 2. - Actieve begeleiding en opvolging van werklozen.
```

### diverse-provisions-act-2006-12-27-i p-4a474c81f35e3a57cc450f0d (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 192. § 1. De werkgevers op wie de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid van de arbeiders of de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij toepasselijk zijn, zijn een bijdrage van 0,05 % verschuldigd, berekend op grond van het volledige loon van de werknemers, tewerkgesteld op grond van een overeenkomst in de zin van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, zoals bedoeld in artikel 23 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
(De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën werknemers die Hij bepaalt, onttrekken aan de toepassing van de bepalingen van deze afdeling.) <W 2007-04-27/35, art. 45, 003; Inwerkingtreding : 01-04-2007>
§ 2. De instellingen belast met de inning en de invordering van de socialezekerheidsbijdragen zijn, ieder wat hen betreft, belast met de inning en de invordering van de in § 1 bedoelde bijdrage, alsook met de overdracht daarvan aan de RSZ-Globaal beheer, bedoeld in artikel 5, 2°, van voornoemde wet van 27 juni 1969.
Deze bijdrage wordt gelijkgesteld met een sociale zekerheidsbijdrage, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de bevoegde rechter in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instellingen belast met de inning en de invordering van de bijdragen.
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-5e96fa22b6ab8798c2662104 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Tekst
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-8ce2cba87c5ff006130c095f (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Artikel 1. Onder de voorwaarden bepaald in artikel 191, § 3, van de wet van 27 december 2006 houdende diverse bepalingen (1), en in dit besluit, kunnen paritaire comités en subcomités nieuwe projecten uitwerken ten voordele van de personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren, bepaald in het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, vierde lid, van de wet van 27 december 2006 houdende diverse bepalingen (1) en hiervoor bijkomende financiële middelen vragen.
Hoofdstuk 1. [1 - Projecten voor risicogroepen]1
----------
(1)<Ingevoegd bij KB 2018-07-30/31, art. 1, 004; Inwerkingtreding : 01-11-2013>
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-68804330f526c7afae3fcf4d (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 2.Wanneer een paritair comité of subcomité een aanvraag indient voor bijkomende financiële middelen ten voordele van de in artikel 1 bedoelde projecten, gelden de volgende voorwaarden en nadere regels :
1° in dit paritair comité of subcomité moet een collectieve arbeidsovereenkomst gesloten zijn in uitvoering van artikel 190, § 1, van voornoemde wet van 27 december 2006, met inachtneming van de bepalingen van artikel 190, § 2, van dezelfde wet van 27 december 2006; deze collectieve arbeidsovereenkomst moet geldig zijn gedurende de termijn bedoeld in artikel 195 [5 ...]5 van dezelfde wet van 27 december 2006. [1 In deze collectieve arbeidsovereenkomst moet een inspanning van ten minste 0,05 % van de loonmassa, bedoeld in artikel 189, eerste en vierde lid van dezelfde wet van 27 december 2006 voorbehouden worden aan personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren, bepaald in het vermelde koninklijk besluit van 19 februari 2013]1;
2° het in artikel 190, § 3, van voornoemde wet van 27 december 2006 bedoeld evaluatieverslag en financieel overzicht moeten beide neergelegd zijn overeenkomstig de bepalingen van artikel 190, § 3, eerste tot derde lid, van dezelfde wet van 27 december 2006;
3° voor elk project sluit de instelling die op het niveau van de sector verantwoordelijk is voor deze projecten een of meer partnerschapsakkoorden met ondernemingen, onderwijs- of opleidingsinstellingen, en al dan niet met gewestelijke bemiddelings- of opleidingsdiensten met het oog op de concretisering van de inspanningen ten voordele van de jongeren die tot de risicogroepen behoren;
[2 3°/1. Het project bedoeld in 3° moet rechtstreeks of onrechtstreeks leiden tot werk voor jongeren via het aanbod van ingroeibanen. Voor toepassing van deze bepaling wordt onder ingroeibanen verstaan de combinatie op de werkplek van een praktijkopleiding met een werkervaring. Dit kan de vorm aannemen van een arbeidsovereenkomst, een startbaanovereenkomst, een individuele beroepsopleiding in de onderneming, een instapstage of elke andere vorm van combinatie op de werkplek van een praktijkopleiding en werkervaring geregeld door een normatief kader op het federale, gewestelijke of gemeenschapsniveau;]2
4° de aanvraag omvat een gedetailleerde beschrijving van de doelstellingen van de projecten, de doelgroepen, de acties en activiteiten die concreet zullen uitgevoerd worden, de voorziene begin- en einddatum van deze acties en activiteiten, de gegevens van de instelling die op het niveau van de sector verantwoordelijk is voor de projecten en van de verantwoordelijke van die instelling, de partnerschapsakkoorden die deze instelling heeft gesloten overeenkomstig de bepaling onder 3°, de eventuele andere samenwerkingen met nog andere instellingen of instanties, een gedetailleerde, opgesplitste opgave van de budgetten die voor elke actie of activiteit voorzien worden, alsook het totaal bedrag van de gevraagde bijkomende financiële middelen;
Wat de in het vorig lid bedoelde partnerschapsakkoorden betreft, volstaat het, in afwijking van het vorig lid, dat de in 2013 ingediende aanvragen de intentie bevatten om dergelijke partnerschapsakkoorden te sluiten en dat zij bij het verslag gevoegd worden, bedoeld in artikel 5, 4°, eerste streepje;
5° de aanvraag vermeldt duidelijk het nummer van de bankrekening waarop de gevraagde bijkomende financiële middelen overgeschreven moeten worden, alsook de volledige identificatiegegevens van de titularis van die rekening;
6° [3 de aanvraag wordt goedgekeurd]3 door het betrokken paritaire comité of subcomité en ingediend door de voorzitter ervan bij [4 de voorzitter van het Directiecomité van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg of zijn gemachtigde]4;
7° de aanvraag moet bij de onder 6° bedoelde ambtenaar toekomen, uiterlijk op 1 oktober of op de datum bepaald door de Koning, bedoeld in artikel 190, § 2, tweede lid van voornoemde wet van 27 december 2006, van het eerste jaar van de termijn bedoeld in artikel 195 [5 ...]5 van voornoemde wet van 27 december 2006;
[5 ...]5
8° [3 In afwijking van 6° kunnen verschillende paritaire comités en subcomités gezamenlijk een aanvraag indienen. Deze aanvraag wordt ingediend bij [4 de onder 6° bedoelde ambtenaar]4 door de voorzitter van één van de betrokken paritaire comités of subcomités.
De aanvraag bevat een duidelijke oplijsting van de betrokken paritaire comités of subcomités en moet door elk van deze worden goedgekeurd.
De voorwaarden uit artikel 2 zijn van toepassing op alle paritaire comités of subcomités die samen de aanvraag hebben ingediend.]3.
[3 9° Ingeval zowel een paritair comité als één of meerdere onderliggende paritaire subcomités een afzonderlijke aanvraag bezorgen of ingeval meerdere paritaire subcomités van eenzelfde paritair subcomité een afzonderlijke aanvraag bezorgen, wordt er bij de beoordeling van de ontvankelijkheid van de aanvraag enkel rekening gehouden met de afzonderlijke aanvraag van het desbetreffend paritair comité of subcomité.]3
----------
(1)<KB 2015-08-23/11, art. 1, 003; Inwerkingtreding : 31-08-2015>
(2)<KB 2015-08-23/11, art. 2, 003; Inwerkingtreding : 31-08-2015>
(3)<KB 2019-02-05/10, art. 1, 005; Inwerkingtreding : 01-10-2019>
(4)<KB 2019-11-03/03, art. 5, 006; Inwerkingtreding : 01-10-2019>
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-498ad707767bf5c378b9f4f3 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
(5)<KB 2021-02-12/12, art. 1, 008; Inwerkingtreding : 26-02-2021>
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-b10d5f842b0659541ed73c63 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Art. 5.De uitbetaling van de gevraagde bedragen wordt uitgevoerd door de Rijksdienst voor Arbeidsvoorziening onder de volgende voorwaarden :
1° [2 er kunnen pas betalingen uitgevoerd worden na de mededelingen bedoeld in artikel 4/1, tweede lid door de in artikel 2, 6° bedoelde ambtenaar;]2
2° voor elke betaling bezorgt de in artikel 2, 6°, bedoelde ambtenaar een betalingsopdracht aan de Rijksdienst voor Arbeidsvoorziening, met vermelding van het nummer van de bankrekening waarop het bedrag overgeschreven moeten worden, alsook de volledige identificatiegegevens van de begunstigde;
3° per aanvraag die in aanmerking komt wordt uiterlijk in de maand december volgend op de uiterste indieningstermijn bedoeld in artikel 2, 7,° een eerste schijf uitgekeerd van 50 % van [2 het bedrag bedoeld in artikel 4/1, tweede lid]2;
4° [2 per ontvankelijke aanvraag wordt [3 ...]3 een tweede schijf uitgekeerd van 40 % van het bedrag bedoeld in artikel 4/1, tweede lid, op voorwaarde dat :
- de in artikel 2, 6°, bedoelde ambtenaar een tussentijds verslag heeft ontvangen betreffende de uitgevoerde acties of activiteiten en betreffende de uitgaven die daarvoor effectief werden gedaan;
- dit tussentijds verslag wordt vergezeld van een verslag van de revisor of accountant als bedoeld in artikelen 12 en 13 van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid waaruit blijkt of :
1° alle vermelde uitgaven gemaakt werden voor de uitvoering van acties of activiteiten die deel uitmaken van het ingediende project of met het in voorkomend geval door het paritair comité of paritair subcomité aangepast project;
2° alle vermelde uitgaven gemaakt werden voor acties of activiteiten die werden uitgevoerd binnen de periode bedoeld in artikel 3;
- het tussentijds verslag en het verslag bedoeld in het tweede streepje worden besproken door het paritair comité of subcomité waarna het paritair comité of subcomité het tussentijds verslag geheel of gedeeltelijk goedkeurt;
- het in artikel 190, § 3, van voornoemde wet van 27 december 2006 bedoeld evaluatieverslag en financieel overzicht met betrekking tot het voorgaande kalenderjaar, beide neergelegd zijn overeenkomstig de bepalingen van artikel 190, § 3, eerste tot derde lid, van dezelfde wet van 27 december 2006;
De instelling verantwoordelijk voor het project verzendt de stukken bedoeld in het eerste en tweede streepje en het verslag van de bespreking en goedkeuring door het paritair comité of subcomité bedoeld in het derde streepje en vermeldt eveneens de datum van neerlegging van het evaluatieverslag en het financieel overzicht bedoeld in het vierde streepje.;]2
5° [2 per ontvankelijke aanvraag, wordt het resterend saldo van 10 % pas uitgekeerd [3 in de loop van het tweede of het derde jaar volgend op de termijn bedoeld in artikel 195 van voornoemde wet van 27 december 2006]3, op voorwaarde dat :
- de in artikel 2, 6°, bedoelde ambtenaar een gedetailleerd eindverslag heeft ontvangen betreffende de uitgevoerde acties of activiteiten en betreffende de uitgaven die daarvoor effectief werden gedaan;
- dit eindverslag wordt vergezeld van een verslag van de revisor of accountant als bedoeld in artikelen 12 en 13 van de voormelde wet van 7 januari 1958 waaruit blijkt of :
1° alle vermelde uitgaven gemaakt werden voor de uitvoering van acties of activiteiten die deel uitmaken van het ingediende project of met het in voorkomend geval door het paritair comité of paritair subcomité aangepast project;
2° alle vermelde uitgaven gemaakt werden voor acties of activiteiten die werden uitgevoerd binnen de periode bedoeld in artikel 3;
- het eindverslag en het in het tweede streepje bedoelde verslag worden besproken door het paritair comité of subcomité waarna het paritair comité of subcomité het verslag geheel of gedeeltelijk goedkeurt;
- het in artikel 190, § 3, van voornoemde wet van 27 december 2006 bedoeld evaluatieverslag en financieel overzicht met betrekking tot de voorgaande twee kalenderjaren, beide neergelegd zijn overeenkomstig de bepalingen van artikel 190, § 3, eerste tot derde lid, van dezelfde wet van 27 december 2006, waarbij de uitgevoerde acties of activiteiten en hun kostprijs duidelijk zijn opgenomen in deze verslagen en overzichten;
De instelling verantwoordelijk voor het project verzendt de stukken bedoeld in het eerste en tweede streepje en het verslag van de bespreking en goedkeuring door het paritair comité of subcomité bedoeld in het derde streepje en vermeldt eveneens de data van neerlegging van de evaluatieverslagen en financiële overzichten bedoeld in het vierde streepje.]2
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-b019e22d015bd1fa56a2f8e2 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
[2 Indien de instelling die op het niveau van de sector verantwoordelijk is voor het project zoals bedoeld in artikel 2, 3° geen fonds van bestaanszekerheid als bedoeld in de voormelde wet van 7 januari 1958 is, dan wordt het tussentijds verslag bedoeld in het eerste lid, 4° en het eindverslag bedoeld in het eerste lid, 5°, in afwijking van het eerste lid, 4°, tweede streepje en 5°, tweede streepje, vergezeld door een verslag van de commissaris die belast is met de controle van de vereniging bedoeld in artikel 17 van de wet van 27 juni 1921 betreffende de verenigingen zonder winstoogmerk, de stichtingen en de Europese politieke partijen en stichtingen, waaruit blijkt of:
1° alle vermelde uitgaven gemaakt werden voor de uitvoering van acties of activiteiten die deel uitmaken van het ingediende project of met het in voorkomend geval door het paritair comité of paritair subcomité aangepast project;
2° alle vermelde uitgaven gemaakt werden voor acties of activiteiten die werden uitgevoerd binnen de periode bedoeld in artikel 3.
Indien de instelling geen vereniging is zonder winstoogmerk of indien geen commissaris is benoemd, dan wordt het verslag opgesteld door een lid, natuurlijk persoon of rechtspersoon, van het Instituut van de Bedrijfsrevisoren, daartoe benoemd door de algemene vergadering van de vereniging of door het leidinggevend orgaan van de verantwoordelijke instelling.
Het tussentijds verslag bedoeld in het eerste lid, 4°, eerste streepje en het eindverslag bedoeld in het eerste lid, 5°, eerste streepje :
- hebben een structuur en indeling als bij de gedetailleerde beschrijving van het project bedoeld in artikel 2, 4°;
- bevatten een overzicht van de uitgevoerde acties of activiteiten met vermelding van het aangewend budget en het aantal deelnemers dat bereikt werd per actie of activiteit. Dit overzicht wordt gepubliceerd op de website van de FOD Werkgelegenheid, Arbeid en Sociaal overleg;
- bevatten een gedetailleerd kostenoverzicht bestaande uit :
a) een overzichtslijst van alle facturen voor uitgaven in het kader van dit project met vermelding van het bedrag, de factuurdatum en de dienstverlener;
b) in voorkomend geval een overzichtslijst van alle premies uitgereikt in het kader van dit project aan jongeren of ondernemingen met vermelding van de periode waarvoor deze worden toegekend;
c) een overzicht van alle andere uitgaven in het kader van dit project en de onderliggende berekeningen.
Het paritair comité of subcomité kan enkel zijn goedkeuring geven aan de acties of activiteiten en de daaraan verbonden uitgaven:
- ten voordele van de personen die nog geen 26 jaar oud zijn en tot de risicogroepen behoren,
- die rechtstreeks of onrechtstreeks leiden tot werk voor jongeren via het aanbod van ingroeibanen, en
- uitgevoerd in de periode bedoeld in artikel 3.
In geval van gedeeltelijke goedkeuring bedoeld in het eerste lid, 4°, derde streepje en 5°, derde streepje, vermeldt het paritair comité of paritair subcomité in zijn beslissing duidelijk het bedrag waarvoor respectievelijk het tussentijds verslag en het eindverslag worden goedgekeurd.
De Rijksdienst voor Arbeidsvoorziening staat in voor de terugvordering van de uitbetalingen in toepassing van artikel 6, § 1, vierde lid en § 2, vierde en vijfde lid.]2
----------
(1)<KB 2015-08-23/11, art. 3, 003; Inwerkingtreding : 31-08-2015>
(2)<KB 2019-02-05/10, art. 5, 005; Inwerkingtreding : 01-10-2019>
```

### risk-groups-royal-decree-2013-11-26-art-191-3 p-f55c26028e39b3b4b62806cc (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
(3)<KB 2021-02-12/12, art. 3, 008; Inwerkingtreding : 26-02-2021>
```

### constructiv-annual-report-2025-key-figures p-746828d62bf2ba65bbc8a421 (cited by lk-56491fea-1aad-4d88-b659-589244004378)

```text
Overzicht
kerncijfers
20.000 25.910
307.000 bouwbedrijven 25.090.650
jaarlijks nood aan arbeiders genieten
nieuwe en van het sectoraal met 139.121 door arbeiders
competente arbeiders* pensioenplan arbeiders gewerkte dagen
23.6 % 6.300 33 % 1.635.000
Participatiegraad Participatiegraad
opleiding bedrijven bedrijven betrokken gerealiseerde
bij een opleiding opleiding arbeiders opleidingsuren
2.485
jongeren aangeworven
1.250 32.500 11.000 bedrijven
bedienden genieten ondersteund
via een Meester-
van het sectoraal bij ziekte van
BouwIngroeiBaan mentortrajecten
pensioenplan hun arbeiders
2.900
```

### constructiv-annual-report-2025-key-figures p-7e063deac923e5475cde63d8 (context by lk-56491fea-1aad-4d88-b659-589244004378)

```text
bedrijven met raad
8.240 57.580 57.520
en daad bijgestaan bouwplaatsbezoeken concrete welzijns- opgeleide
op vlak van welzijn door welzijnsadviseurs adviezen verleend arbeiders
12.050 4.500
33.500 leerlingen en arbeiders
personen 370 leerkrachten ondersteund
ondersteund bij bijgeschoold via bij langdurige
slecht weer Constructiv ongeschiktheid
*N.V.D.R.: In dit rapport gebruiken we frequent de benaming ‘Arbeiders van de bouwsector’.
Dit duidt zowel op arbeiders als arbeidsters.
6 Overzicht kerncijfers 7
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 september 2013
Toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 11 oktober 2013 onder het nummer 117345/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2014-04-28 p-31707deff862c801a993673a (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze overeenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
In overeenstemming met de bepaling van artikel 12 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, is deze overeenkomst eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-stamps-cao-binding-2014-04-28 p-cbbfd004b1bb9fd6d0c72915 (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
§ 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van een Richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de zegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de lidstaten van de Europese Unie, en op de arbeiders die zij tijdelijk in de periode van tewerkstelling in België reeds voordelen genieten, die vergelijkbaar zijn met de weerverlet- en de getrouwheidszegels in toepassing van de regelingen waaraan hun werkgever in zijn land van vestiging is onderworpen.
De buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bepaalde inningsorganisme via het aanmeldingsformulier beschikbaar op de Limosa-website (rubriek "andere verplichtingen waaraan moet voldaan worden") of te verkrijgen bij het voormelde inningsorganisme. De werkgever duidt in het formulier aan of een vergelijkbare regeling al dan niet van toepassing is. Hij bezorgt, in voorkomend geval, alle nodige inlichtingen aan het voormelde inningsorganisme.
Wanneer de buitenlandse werkgevers een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling aan niet vergelijkbaar is. Het deelt zijn bevindingen mee aan de buitenlandse werkgever die slechts gelden onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststelling doet waaruit zou blijken dat zijn arbeiders niet het voordeel ontvangen waarop zij recht hebben.
HOOFDSTUK II. - Bijdragen bestemd voor de toekenning van zegels
```

### pc124-stamps-cao-binding-2014-04-28 p-5eb2f120467431459045c8c6 (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Art. 2. De in artikel 1 bedoelde ondernemingen en uitzendkantoren zijn het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" een globale bijdrage van 9,12 pct. verschuldigd, waarvan 9 pct. bestemd is voor de toekenning van getrouwheidszegels aan hun arbeiders en 0,12 pct. om de beheerskosten te dekken.
```

### pc124-stamps-cao-binding-2014-04-28 p-7c7d6cfbf113ba5f296173bb (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Art. 3. De ondernemingen die bevoegd zijn onder artikel 1, 1e lid, en die gerangschikt zijn in de categorie A, kengetal-bouw 024 of in de categorie B, kengetal-bouw 054, overeenkomstig artikel 5, 1° en 2° van de collectieve arbeidsovereenkomst van 5 juli 2001 tot vaststelling van het bedrag van de bijdrage aan het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf", zijn aan dit fonds bovendien een bijdrage verschuldigd van 2,10 pct, waarvan 2 pct. bestemd is voor de toekenning van de weerverletzegels aan hun arbeiders en 0,10 pct. om de beheerskosten te dekken.
Deze bijdrage is ook verschuldigd door de uitzendkantoren voor de arbeiders die zij ter beschikking stellen van gebruikers die gerangschikt zijn in de categorie A, kengetal-bouw 024 of in de categorie B, kengetal-bouw 054, overeenkomstig artikel 5, 1° en 2° van de collectieve arbeidsovereenkomst van 5 juli 2001 tot vaststelling van het bedrag van de bijdrage aan het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf".
```

### pc124-stamps-cao-binding-2014-04-28 p-f06f5131033f6a84e4ac64cf (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Art. 4. § 1. De in artikel 2 en 3 bedoelde bijdragen worden berekend op de brutobezoldiging aan 100 pct. van de arbeiders en uitzendkrachten vermeld op de driemaandelijkse DMFA-aangifte.
De gegevens uit de DMFA-aangiften worden voor het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" opgehaald via de Kruispuntbank van de Sociale Zekerheid aan het in artikel 6 bedoelde inningsorganisme bezorgd.
De wijzigingen van deze gegevens die een vermindering van de brutobezoldigingen tot gevolg hebben worden niet meer in aanmerking genomen, noch voor de berekening van de verschuldigde bijdragen, noch voor de berekening van de waarde van de weerverletzegel of de getrouwheidszegel, wanneer deze wijzigingen pas beschikbaar zijn op het ogenblik dat het in artikel 6 bedoelde inningsorganisme, met betrekking tot het kwartaal waarop de wijziging betrekking heeft, hetzij de weerverletzegel, hetzij de getrouwheidszegel al uitgegeven heeft.
```

### pc124-stamps-cao-binding-2014-04-28 p-e002f06e9f3260723bac734d (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
§ 2. Wanneer de werkgever en de arbeider waarop deze overeenkomst van toepassing is niet onderworpen zijn aan de driemaandelijkse DMFA-aangifte, worden de in artikel 2 en 3 bedoelde bijdragen berekend op de brutobezoldiging vermeld op een bijzondere aangiftestaat te bezorgen aan het in artikel 6 bedoelde organisme. Daartoe moet deze werkgever zich bij dit organisme laten inschrijven vóór de aanvangsdatum van de uit te voeren werken die onder het bevoegdheidsgebied van het Paritair Comité voor het bouwbedrijf ressorteren. De bijzondere aangifte met de verantwoording van het bedrag van de verschuldigde bijdragen moet uiterlijk de laatste dag van de maand na elk kalenderkwartaal waarop de aangifte betrekking heeft bij het in artikel 6 bedoelde organisme ingediend worden.
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-19&lg_txt=n&numac_search=2014201989 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 19 augustus 2014
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/00/ CO/1240000).
1240000).
```

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-stamps-cao-binding-2019-06-23 p-2ecbccdeb1170620c0bd7927 (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 117345/CO/124) te wijzigen ten einde te bepalen dat buitenlandse werkgevers door het verrichten van de Limosa-aangifte automatisch voldoen aan hun inschrijvingsplicht bij PDOK.
HOOFDSTUK II. - Wijzigende bepaling
```

### pc124-stamps-cao-binding-2019-06-23 p-ab1a72d8fbd8ce333f618f10 (cited by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Art. 2. Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :
" § 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels.
Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen (eindejaarspremie, kerstpremie of 13de maand). Gewoonlijk gaat het om een premie die jaarlijks wordt toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen. De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren.".
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-91ca054f58f05592c164bd6a (context by lk-5a1c27b8-3bfc-4500-8b91-8058ca83e1bf)

```text
Art. 5. Bij ontstentenis van een DMFA-aangifte of van een bijzondere aangiftestaat, of wanneer deze aangiften niet volledig of niet correct werden ingevuld, berekent het in artikel 6 bedoelde inningsorganisme van rechtswege het bedrag van de verschuldigde bijdragen op basis van de gegevens waarover het beschikt of nadat het alle daartoe nuttig geachte inlichtingen heeft ingewonnen bij de werkgever, die verplicht is deze te verstrekken.
HOOFDSTUK III. - Inning en invordering van de voor de toekenning van de zegels bestemde bijdragen
```

### royal-decree-2007-12-27-gazette p-6d44341ae971e779efdf791b (context by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Art. 8. La présente convention est conclue pour une durée détermi- Art. 8. Deze overeenkomst is gesloten voor een bepaalde tijd. Zij
née. Elle produit ses effets le 1er janvier 2007 et cessera d’être en vigueur heeft uitwerking met ingang van 1 januari 2007 en treedt buiten
le 31 décembre 2008. werking op 31 december 2008.
Vu pour être annexé à l’arrêté royal du 20 décembre 2007. Gezien om te worden gevoegd bij het koninklijk besluit van 20
december 2007.
Le Ministre de l’Emploi, De Minister van Werkgelegenheid,
J. PIETTE J. PIETTE
ANNEXE BIJLAGE
MODELE MODEL
Mise en œuvre de l’article 4 de la convention collective de travail n° 93 Uitvoering van artikel 4 van de collectieve arbeidsovereenkomst nr. 93
du 20 décembre 2007 instaurant et déterminant la procédure de mise van 20 december 2007 tot instelling en vaststelling van de procedure
en œuvre et les conditions d’octroi d’un régime d’indemnisation van tenuitvoerlegging en van de voorwaarden voor de toekenning
complémentaire au bénéfice de certains travailleurs âges licenciés, van een regeling van aanvullende vergoeding voor sommige oudere
occupés dans une branche d’activité qui ne relève pas d’une werknemers die worden ontslagen en die tewerkgesteld zijn in een
commission paritaire instituée ou lorsque la commission paritaire bedrijfstak die niet onder een opgericht paritair comite ressorteert of
instituée ne fonctionne pas wanneer het opgericht paritair comite niet werkt
ACTE D’ADHESION TOETREDINGSAKTE
A renvoyer au Greffe de la Direction générale Relations collectives de Terug te sturen aan de Griffie van de Algemene Directie Collectieve
travail du Service public fédéral Emploi, Travail et Concertation sociale. Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegen-
heid, Arbeid en Sociaal Overleg.
```

### royal-decree-2007-12-27-gazette p-71c0c934e4113550e7117225 (cited by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Identification de l’entreprise : Identificatie van de onderneming :
Adresse : Adres :
Numéro d’immatriculation à l’O.N.S.S. : RSZ-inschrijvingsnummer :
Numéro de commission paritaire : Nummer paritair comité :
Je soussigné(e), ..................................................................... représentant Ondergetekende, ............................................................................, die de
l’entreprise susmentionnée, déclare adhérer à la convention collective voornoemde onderneming vertegenwoordigt, verklaart toe te treden
de travail n° 93 du 20 décembre 2007. tot de collectieve arbeidsovereenkomst nr. 93 van 20 december 2007.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66267
SERVICE PUBLIC FEDERAL AFFAIRES SOCIALES ET DE LA FEDERALE OVERHEIDSDIENST SOCIALE ZAKEN EN VOLKSGE-
SANTE PUBLIQUE, SERVICE PUBLIC FEDERAL FINANCES ET ZONDHEID, FEDERALE OVERHEIDSDIENST FINANCIEN EN
SERVICE PUBLIC FEDERAL JUSTICE FEDERALE OVERHEIDSDIENST JUSTITIE
F. 2007 — 4943 [C − 2007/23608] N. 2007 — 4943 [C − 2007/23608]
27 DECEMBRE 2007. — Loi modifiant l’article 30bis de la loi du 27 DECEMBER 2007. — Wet tot wijziging van artikel 30bis van de wet
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la van 27 juni 1969 tot herziening van de besluitwet van 28 decem-
sécurité sociale des travailleurs (1) ber 1944 betreffende de maatschappelijke zekerheid der
arbeiders (1)
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Les Chambres ont adopté et Nous sanctionnons ce qui suit : De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
```

### royal-decree-2007-12-27-gazette p-933102734d68e99d9f6a885f (context by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Article 1er. La présente loi règle une matière visée à l’article 78 de la Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in
Constitution. artikel 78 van de Grondwet.
```

### royal-decree-2007-12-27-gazette p-c0a67699300c93bd898a795a (cited by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Art. 2. A l’article 30bis, § 2, de la loi du 27 juin 1969 révisant Art. 2. In artikel 30bis, § 2, van de wet van 27 juni 1969 tot herziening
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des van de besluitwet van 28 december 1944 betreffende de maatschappe-
travailleurs, inséré par la loi du 4 août 1978 et remplacé par la loi du lijke zekerheid der arbeiders, ingevoegd bij de wet van 4 augustus 1978
27 avril 2007, les alinéas 10 à 12 sont remplacés par les dispositions en vervangen bij de wet van 27 april 2007, worden de leden 10 tot en
suivantes : met 12 vervangen als volgt :
« Les décisions d’enregistrement et les décisions de radiation, à « De beslissingen tot registratie en de beslissingen tot schrapping,
l’exclusion de la motivation de ces dernières, et le dispositif des met uitzondering van de motivering van deze laatsten, en het
décisions relatives au recours visé a l’alinéa 6, qui sont passées en force beschikkend gedeelte van de in kracht van gewijsde gegane uitspraken
de chose jugée, sont publiées au Moniteur belge. La publication de over het in het zesde lid bedoelde verhaal worden in het Belgisch
l’enregistrement comme entrepreneur mentionne les catégories de Staatsblad gepubliceerd. De publicatie van de registratie als aannemer
travaux accordées et si l’entrepreneur a ou non la qualité d’employeur. vermeldt de toegekende categorieën van werken en of de aannemer al
dan niet de hoedanigheid van werkgever heeft.
Sans préjudice de l’alinéa 5, les décisions de radiation de l’enregis- Onverminderd het vijfde lid hebben de beslissingen tot schrapping
trement comme entrepreneur ne sortent leurs effets vis-à-vis de tiers van de registratie als aannemer tegenover derden slechts uitwerking
qu’à partir du dixième jour du premier mois suivant la publication de met ingang van de tiende dag van de eerste maand volgend op de
ces décisions au Moniteur belge. » bekendmaking van die beslissingen in het Belgisch Staatsblad. »
```

### royal-decree-2007-12-27-gazette p-2c6ae17513b97de301ebca88 (context by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Art. 3. A l’article 30bis, § 2, de la loi du 27 juin 1969 révisant Art. 3. In artikel 30bis, § 2, van de wet van 27 juni 1969 tot herziening
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des van de besluitwet van 28 december 1944 betreffende de maatschappe-
travailleurs, inséré par la loi du 4 août 1978 et remplacé par la loi du lijke zekerheid der arbeiders, ingevoegd bij de wet van 4 augustus 1978
27 avril 2007, les alinéas 10 et 11 sont remplacés par les dispositions en vervangen bij de wet van 27 april 2007, worden de leden 10 en 11
suivantes : vervangen als volgt :
« Les décisions d’enregistrement et les décisions de radiation, à « De beslissingen tot registratie en de beslissingen tot schrapping van
l’exclusion de la motivation de ces dernières, sont publiées par l’ajout de registratie, met uitzondering van de motivering van deze laatste,
ou le retrait de la qualité d’entrepreneur enregistré sur le site internet de worden bekendgemaakt door de invoeging of de schrapping van de
la Banque-carrefour des Entreprises. hoedanigheid van geregistreerd aannemer op de website van de
Kruispuntbank van Ondernemingen.
Le dispositif des décisions relatives au recours visé à l’alinéa 5, qui Het beschikkend gedeelte van de in kracht van gewijsde gegane
sont coulées en force de chose jugée, est en outre publié au Moniteur uitspraken over het in het vijfde lid bedoelde verhaal wordt bovendien
belge. in het Belgisch Staatsblad bekendgemaakt.
Sans préjudice de l’alinéa 4, les décisions de radiation de l’enregis- Onverminderd het vierde lid hebben de beslissingen tot schrapping
trement comme entrepreneur ne sortent leurs effets vis-à-vis de tiers van de registratie als aannemer tegenover derden slechts uitwerking
qu’à partir du lendemain de leur publication sur le site Internet de la met ingang van de dag volgend op hun bekendmaking op de website
Banque-Carrefour des Entreprises. » van de Kruispuntbank van Ondernemingen. »
```

### royal-decree-2007-12-27-gazette p-ab08b8238093c1ca0ddcfa2e (cited by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Art. 4. L’article 2 entre en vigueur le 1er janvier 2008 et cessera d’être Art. 4. Artikel 2 treedt in werking op 1 januari 2008 en treedt buiten
en vigueur le 31 décembre 2008. L’article 3 entre en vigueur le werking op 31 december 2008. Artikel 3 treedt in werking op
1er janvier 2009. 1 januari 2009.
Promulguons la présente loi, ordonnons qu’elle soit revêtue de sceau Kondigen deze wet af, bevelen dat zij met ’s Lands zegel zal worden
de l’Etat et publiée par le Moniteur belge. bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Le Ministre des Finances De Minister van Financiën,
D. REYNDERS D. REYNDERS
Le Ministre de la Justice, De Minister van Justitie,
J. VANDEURZEN J. VANDEURZEN
Scellé du sceau de l’Etat : Met ’s Lands zegel gezegeld :
Le Ministre de la Justice, De Minister van Justitie,
J. VANDEURZEN J. VANDEURZEN
66268 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Note Nota
(1) Documents législatifs : (1) Wetgevingsstukken :
```

### royal-decree-2007-12-27-gazette p-4c8144a57832b6f4f4aac1f2 (context by lk-5ee4c2a3-c56e-4236-9e6c-8f4f43ec013a)

```text
Chambre des représentants : Kamer van volksvertegenwoordigers :
52-596/1 : Proposition de loi. 52-596/1 : Wetsvoorstel.
52-596/2 : Texte adopté. 52-596/2 : Tekst aangenomen.
Compte rendu intégral : 19 décembre 2007. Integraal verslag : 19 december 2007.
Sénat : Senaat :
4-488/1 : Projet évoqué par le Senat. Décision de ne pas amender. 4-488/1 : Ontwerp geëvoceerd door de Senaat. Beslissing om niet te
amenderen.
*
SERVICE PUBLIC FEDERAL AFFAIRES SOCIALES FEDERALE OVERHEIDSDIENST SOCIALE ZAKEN
ET DE LA SANTE PUBLIQUE EN VOLKSGEZONDHEID
ET SERVICE PUBLIC FEDERAL JUSTICE EN FEDERALE OVERHEIDSDIENST JUSTITIE
F. 2007 — 4944 [C − 2007/23606] N. 2007 — 4944 [C − 2007/23606]
21 DECEMBRE 2007. — Loi modifiant la loi du 15 mai 2007 relative à 21 DECEMBER 2007. — Wet tot wijziging van de wet van 15 mei 2007
l’indemnisation des dommages résultant de soins de santé en ce betreffende de vergoeding van schade als gevolg van gezondheids-
qui concerne la date d’entrée en vigueur (1) zorg wat betreft de datum van inwerkingtreding (1)
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Les Chambres ont adopté et Nous sanctionnons ce qui suit : De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
```

### programme-act-2023-12-22 p-b00c63781bb8df69dc2a76f2 (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Art. 18. Artikel 17 is van toepassing op de uren die vanaf 1 januari 2024 als gelegenheidsarbeider in de fruit- of groenteteelt worden gepresteerd.
Afdeling 5. - Fiscale werkbonus
```

### programme-act-2023-12-22 p-8b65136e7210d0c3c44a10bd (cited by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Art. 19. In artikel 289ter/1 van Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 19 juni 2011 en laatstelijk gewijzigd bij de wet van 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt als volgt vervangen:
"Het belastingkrediet is gelijk aan:
- 33,14 pct. van het bedrag van het luik A van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/1, van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid; en
- 52,54 pct. van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/2 van de voormelde wet van 20 december 1999.";
2° in het derde lid wordt het bedrag "570 euro" vervangen door het bedrag "710 euro";
3° in het derde lid wordt het bedrag "710 euro" vervangen door het bedrag "765 euro".
```

### programme-act-2023-12-22 p-7f80a149d93a2988465ac9ff (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Art. 20. Artikel 19, 1°, is van toepassing op de verminderingen van de persoonlijke bijdragen van sociale zekerheid die vanaf 1 april 2024 worden verleend.
```

### programme-act-2023-12-22 p-23029f801c1a859a5e5c6456 (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Artikel 19, 2°, is van toepassing vanaf aanslagjaar 2025.
```

### programme-act-2023-12-22 p-3cf4172f5b738f9cb2ca2e38 (cited by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026.
Afdeling 6. - CFC
```

### programme-act-2023-12-22 p-c91f1a025e84b7bee43538f3 (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Art. 21. Deze afdeling heeft de omzetting tot doel van de artikelen 7 en 8 van Richtlijn (EU) 2016/1164 van de Raad van 12 juli 2016 tot vaststelling van regels ter bestrijding van belastingontwijkingspraktijken welke rechtstreeks van invloed zijn op de werking van de interne markt.
```

### circular-2026-c-40-overtime-road-rail-works p-596e6752503f43ff94af052a (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
3. In de mate dat
17. Concreet betekent dit dat de verhoging van het plafond van 180 (8) naar 280 uren enkel wordt toegestaan in de mate dat er ook overuren werden gepresteerd die recht geven op een wettelijke overwerktoeslag en die daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(8) Als bedoeld in art. 154bis, derde lid en vierde lid, eerste streepje, WIB 92.
18. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
19. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
20. Een volledige verhoging van het plafond van 180 naar 280 uren is enkel mogelijk indien de werknemer ten minste 100 overuren zou hebben gepresteerd die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
21. Dus niet alle overuren moeten bij de uitvoering van dergelijke wegenwerken of spoorwegwerken zijn gepresteerd.
22. De toepassingsvoorwaarden voor de belastingvermindering worden immers beoordeeld per werknemer, in voorkomend geval over meerdere werkgevers heen. Het feit dat een werknemer van werkgever of sector verandert tijdens een belastbaar tijdperk mag niet beletten dat het overwerk dat hij/zij effectief heeft gepresteerd bij de uitvoering van dergelijke wegenwerken of spoorwegwerken in aanmerking zou komen voor de verhoging van het plafond.
Voorbeelden
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 200 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebuikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 250 overuren van de in totaal 270 gepresteerde overuren. Dit maximum van 250 overuren is als volgt vastgesteld: van de 200 overuren bij werkgever A komen er slechts 180 in aanmerking (200 overuren > begrenzing van 180 overuren), terwijl de 70 overuren bij werkgever B volledig meetellen (180 + 70 overuren < begrenzing van 280 overuren).
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 120 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebruikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 320 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: de 120 overuren bij werkgever A tellen volledig mee (120 overuren < begrenzing van 180 overuren), terwijl de 200 overuren bij werkgever B moeten worden beperkt tot 160 overuren (120 + 200 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-0aed704a21af0181cc9f28b5 (cited by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
4. Inkomstenjaar 2024, aanslagjaar 2025
23. Voor het inkomstenjaar 2024, aanslagjaar 2025, gaat die verhoging evenwel pas in vanaf 01.06.2024.
24. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
Voorbeeld
Een werknemer is in 2024 tewerkgesteld bij een werkgever die hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
Deze werknemer kan voor het belastbaar tijdperk 2024 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 350 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: enkel de 103 en de 2 overuren komen in beginsel in aanmerking voor de verhoging naar 280 overuren, de 75, 80 en 90 overuren worden beperkt tot 180 overuren (245 overuren > begrenzing van 180 overuren), en vervolgens worden de 105 overuren beperkt tot 100 overuren (180 en 105 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-649b141c8c5c9cf338028392 (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
5. Onderaannemers
25. Eén van de voorwaarden voor de verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is dat het moet gaan om werkgevers voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken.
26. Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt. Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer. Aangezien de hoofdaannemer aansprakelijk is voor al zijn aangestelde onderaannemers werkt deze verplichting dan ook door naar die onderaannemers (onrechtstreekse verplichting). Kortom, om te kunnen voldoen aan deze voorwaarde, moet er op de onderaannemer rechtstreeks of onrechtstreeks een door de overheid opgelegde verplichting rusten om in het weekend, op feestdagen of 's nachts te werken.
```

### fisconet-automatic-indexation-aj-2026 p-0199aad19163c6614d95807b (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Dit indexeringsbericht bevat de aanpassingen die voortvloeien uit de wet van 18 december 2025 houdende diverse bepalingen.
Federale Overheidsdienst FINANCIEN
Algemene Administratie voor Beleidsexpertise- en ondersteuning
Dienst Reglementering
Bericht in verband met de automatische indexering
inzake inkomstenbelastingen – Aanslagjaar 2026
Indexeringsregels
A. De coëfficiënt bedoeld in artikel 178, § 2, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 2,2793, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2024 (132,04) en het gemiddelde van de indexcijfers van 1988 (57,93).
De tabel onder I hierna bevat de basisbedragen uit het genoemde Wetboek die volgens de voormelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
B. De coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
In afwijking daarvan, bedraagt de coëfficiënt bedoeld in artikel 178, § 3, derde lid, van het Wetboek van de inkomstenbelastingen 1992 voor het aanslagjaar 2026 1,9484, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2024 (132,04) en 2023 (128,02).
De tabellen onder II, A tot F, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de voormelde coëfficiënten worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026 en voor het aanslagjaar 2025 wat de bedragen inzake bedrijfsvoorheffing en roerende voorheffing betreft.
C. De coëfficiënt bedoeld in artikel 178, § 3, tweede lid, 4°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 1,6837, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24).
De tabellen onder III, A tot C, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
C. De coëfficiënt bedoeld in artikel 178, § 3, tweede lid, 4°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 1,6325, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2023 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24).
In afwijking van C en overeenkomstig artikel 178, § 3, zesde lid, van het Wetboek van de inkomstenbelastingen 1992, worden de in artikel 1458, § 1, tweede lid en derde lid, bedoelde bedragen aangepast aan het indexcijfer van de consumptieprijzen van het Rijk rekening houdende met het gemiddelde van de indexcijfers van het jaar 2024 (132,04) in plaats van het jaar 2023 (128,02), zijnde een coëfficiënt van 1,6837 voor het aanslagjaar 2026.
De tabellen onder III, A tot C, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënten worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
D. De coëfficiënt bedoeld in artikel 178, § 3, derde lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026, 1,9316, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9).
De tabel onder IV, hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
E. In afwijking van A tot D hierboven worden de volgende bedragen met een bijzondere coëfficiënt geïndexeerd:
```

### fisconet-automatic-indexation-aj-2026 p-5794288d503f8f3ac665604d (cited by lk-5f4a6518-01f7-4386-b787-09ed1438a54e; excerpt; retrieve the complete passage with source.passages)

```text
[... 3329 characters before]
vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
G. De bedragen bedoeld in artikel 70, § 2, tweede lid, van de Programmawet van 10 augustus 2015 worden geïndexeerd volgens de coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Die bedraagt voor het aanslagjaar 2026 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder IX hierna bevat de basisbedragen uit het genoemde artikel 70 van de Programmawet van 10 augustus 2015 die op de hierboven vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
H. De coëfficiënt bedoeld in artikel 518 van het Wetboek van de inkomstenbelastingen 1992, bedraagt voor het inkomstenjaar 2025 2,2446, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2024 (132,04) door het gemiddelde van de indexcijfers van de jaren 1988 en 1989 (58,825; gemiddelde van de indexcijfers van 1988: 57,93 - gemiddelde van de indexcijfers van 1989: 59,72).
Voor de toepassing van artikel 255 van hetzelfde Wetboek valt het inkomstenjaar 2025 samen met het aanslagjaar 2025 en voor de toepassing van de artikelen 7 tot 11, 221,1°, 222, 2°, 234, eerste lid, 1°, van dat Wetboek valt dit inkomstenjaar samen met aanslagjaar 2026.
I. In afwijking van A tot H hierboven wordt het in artikel 342, § 4, eerste lid, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag voor het aanslagjaar 2026 geïndexeerd overeenkomstig artikel 342, § 4, derde lid van hetzelfde Wetboek, volgens de regels van artikel 178, § 2, met dien verstande dat het bedrag eerst wordt gedeeld door de indexeringscoëfficiënt die van toepassing is voor aanslagjaar 2020 (1,8512).
De tabel onder X hierna bevat het basisbedrag uit het genoemde Wetboek en het geïndexeerde bedrag voor het aanslagjaar 2026.
J. De coëfficiënt bedoeld in artikel 13 van het Wetboek van de inkomstenbelastingen 1992, bedraagt voor het aanslagjaar 2026 1,33, zijnde het resultaat van de deling van het gezondheidsindexcijfer van de maand december 2024 (133,73 – basis 2013) door dat van de maand december 2013 (100,36 – basis 2013), afgerond tot het hogere of lagere honderdste van een punt naargelang het cijfer van de duizendsten van een punt al of niet 5 bereikt.
De tabel onder XI, hierna bevat de basiscoëfficiënt uit datzelfde Wetboek die volgens de vermelde coëfficiënt wordt geïndexeerd en de geïndexeerde coëfficiënt voor het aanslagjaar 2026.
N.B. In de tabellen hieronder, is de aanduiding "aanslagjaar" telkens afgekort tot "Aj.".
I. Titel II van het Wetboek van de inkomstenbelastingen 1992
(Coëfficiënt art. 178, §§ 1 en 2, WIB 92: 2,2793)
Artikel
```

### fisconet-automatic-indexation-aj-2026 p-4d7d2f9b3c0e5c68e01efaf2 (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
WIB 92 Omschrijving Basisbedrag Geïndexeerd bedrag
Aj. 2026
```

### fisconet-automatic-indexation-aj-2026 p-e0740542c127cae3817c518f (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
§ 2,
2de lid,
1° tot 3°, Bedrag van het belastingkrediet: 440 880
4de lid
Grensbedragen van de activiteitsinkomsten voor de berekening van het bedrag van het belastingkrediet: 3.260 6.550
4.350 8.740
Verschil: 1.090 2.190
10.880 21.860
14.140 28.420
Verschil: 3.260 6.560
```

### fisconet-automatic-indexation-aj-2026 p-1f5eda4bbb410d10884ae809 (cited by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
§ 2, 5de lid Bedrag van het belastingkrediet:
* voor meewerkende echtgenoten: 200 400
* voor werknemers die anders dan krachtens een arbeidsovereenkomst arbeid verrichten in de overheidssector: 485 970
Art. 289ter/1,
3de lid Maximumbedrag van het belastingkrediet: 765 1.540
```

### fisconet-automatic-indexation-aj-2026 p-72c9dcbd405ebd5688fa07a3 (context by lk-5f4a6518-01f7-4386-b787-09ed1438a54e)

```text
Art. 292bis, Belastingkrediet voor onderzoek en ontwikkeling:
```

### programme-act-2006-12-27 p-caf4d4a6eeb52bebc51dfd50 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 145.31. Een belastingvermindering wordt verleend voor de uitgaven die tijdens het belastbare tijdperk werkelijk zijn betaald voor de beveiliging van een woning tegen inbraak of brand waarvan de belastingplichtige eigenaar, bezitter, erfpachter, opstalhouder, vruchtgebruiker of huurder is.
De belastingvermindering is niet van toepassing op uitgaven die :
a) genomen zijn als werkelijke beroepskosten;
b) recht geven op de in artikel 69 bedoelde investeringsaftrek;
c) in aanmerking komen voor de toepassing van de artikelen 104, 8�, 145/24, 145/25 of 145/30.
De belastingvermindering is gelijk aan 50 pct. van de in het eerste lid bedoelde uitgaven.
Het totaal van de belastingvermindering mag per belastbaar tijdperk niet meer dan 130 EUR per woning bedragen.
Wanneer een gemeenschappelijke aanslag wordt gevestigd, wordt de belastingvermindering voor de uitgaven met betrekking tot de in het eerste lid bedoelde woning evenredig omgedeeld in functie van :
- het aandeel van elk der echtgenoten in het kadastraal inkomen van die woning, voor de echtgenoten die eigenaar, bezitter, erfpachter, opstalhouder of vruchtgebruiker zijn;
- het belastbaar inkomen van elk der echtgenoten ten opzichte van de som van de belastbare inkomsten van de beide echtgenoten, voor echtgenoten die huurder zijn.
De Koning bepaalt de voorwaarden waaraan de werken met betrekking tot de uitgaven bedoeld in het eerste lid moeten voldoen.
Hij zal bij de wetgevende kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De Koning bepaalt tevens de toepassingsmodaliteiten van de vermindering. "
```

### programme-act-2006-12-27 p-0df49b78a6cb1871f3009edd (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 16. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het tweede en derde lid, een nieuw lid ingevoegd, luidende :
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen. "
```

### programme-act-2006-12-27 p-2a38b990d780981e521ab4a1 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 17. Artikel 494, � 6, van hetzelfde Wetboek, ingevoegd bij de wet van 8 april 2003, wordt vervangen als volgt :
" � 6. In afwijking van � 5 hebben, voor de toepassing van dit Wetboek, met uitzondering van de bepalingen van titel VI, hoofdstuk I, afdeling II, de uit een herschatting voortspruitende verhoging van de kadastrale inkomens slechts uitwerking :
- vanaf de eerste dag van het zesde jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen betreft die volledig zijn gelegen in een zone voor positief grootstedelijk beleid in de zin van artikel 145.25;
- vanaf de eerste dag van het negende jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen bedoeld in artikel 145.30.
Het eerste lid is slechts van toepassing op de herschattingen bedoeld in � 1, 2� en 3�.
Aan de periodes van 6 en 9 jaar komt een einde bij de eerstvolgende algemene perequatie. "
```

### programme-act-2006-12-27 p-58162a7a82afb4bd40b67b7e (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 18. De artikelen 12 en 13 zijn van toepassing op de uitgaven gedaan vanaf 1 januari 2007 tot 31 december van het jaar voorafgaand aan het jaar in hetwelk de Europese Commissie de verplichting invoert dat alle voertuigen standaard moeten worden uitgerust met een roetfilter.
De artikelen 11, 14 en 15 zijn van toepassing vanaf aanslagjaar 2008.
```

### programme-act-2006-12-27 p-9912590ecdf3cdf7e7c6c9c8 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-4e84af92c8e933a18cd81fc3 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 17 treedt in werking op 1 januari 2007.
Afdeling 2. - Vennootschapsbelasting.
```

### programme-act-2006-12-27 p-9d1620120a39b1354ce7c13f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 28. In artikel 67 van het Wetboek van de inkomstenbelastingen 1992, gewijzigd bij de wet van 27 oktober 1997 en bij de koninklijke besluiten van 20 juli 2000 en 13 juli 2001, worden de volgende wijzigingen aangebracht :
1� de � 1, 1�, en � 3 worden opgeheven;
2� � 5 wordt vervangen als volgt :
" � 5. De Koning regelt de wijze van uitvoering van dit artikel. ";
3� in � 6 worden de woorden " de in de �� 1 tot 3 vermelde bedragen " vervangen door de woorden " de in �� 1 en 2 vermelde bedragen ".
```

### programme-act-2006-12-27 p-52dce2271fd71f484fe6887e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 29. In artikel (275.1) van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd, luidende : <Erratum, zie B.St. 24-01-2007, p. 3067>
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen. "
```

### programme-act-2006-12-27 p-768a0016687e84f1f369a677 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 30. In artikel (275.3) van hetzelfde Wetboek, ingevoegd en gewijzigd bij de wet van 23 december 2005, worden de volgende wijzigingen aangebracht : <Erratum, zie B.St. 24-01-2007, p. 3067>
1� in de huidige tekst die � 1 wordt, wordt het derde lid, 3�, vervangen als volgt :
" 3� met dien verstande dat het percentage van 50 pct. wordt verminderd tot 25 pct., aan ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in � 2 bedoeld diploma hebben. ";
2� � 1 wordt aangevuld als volgt :
" Eenzelfde bezoldiging of eenzelfde deel ervan kan slechts in aanmerking komen voor ��n van de in deze paragraaf bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing. ";
3� het artikel wordt aangevuld met een � 2, luidende :
" � 2. De in � 1, derde lid, 3�, bedoelde diploma's zijn :
1� ofwel, een diploma van doctor in de toegepaste wetenschappen, in de exacte wetenschappen, in de geneeskunde, in de diergeneeskunde of in de farmaceutische wetenschappen, of van burgerlijk ingenieur;
2� ofwel, een diploma van master of een gelijkwaardig diploma in de studiegebieden of combinaties van studiegebieden van :
a) voor de Vlaamse gemeenschap
- wetenschappen;
- toegepaste wetenschappen;
- toegepaste biologische wetenschappen;
- geneeskunde;
- diergeneeskunde;
- farmaceutische wetenschappen;
- biomedische wetenschappen;
- industri�le wetenschappen, technologie en nautische wetenschappen;
- biotechniek;
- architectuur;
```

### programme-act-2006-12-27 p-23ccee812a94e833752b33fc (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 32. De artikelen 28 en 31 zijn van toepassing vanaf aanslagjaar 2008.
Elke wijziging die vanaf 17 oktober 2006 aan de afsluitingsdatum van de jaarrekening wordt aangebracht, is zonder uitwerking op de toepassing van de in het eerste lid vermelde bepalingen.
```

### programme-act-2006-12-27 p-cb58e1ec79060b9f94d07978 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 33. Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-d8d3c239079c87437b07109d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 34. Artikel 30 is van toepassing op de bezoldigingen die vanaf 1 januari 2007 worden betaald of toegekend.
Afdeling 4. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-73553fbc96b8253da6ef50e6 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2006122730
Naar boven
Naar boven
```

### programme-act-2006-12-27 p-e4b315befbfbf3ab1d7d950a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2006021362
27 DECEMBER 2006. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 28-12-2006 en tekstbijwerking tot 04-06-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 28 december 2006
Nummer: 2006021362
bladzijde: 75178
Dossiernummer: 2006-12-27/30
Inwerkingtreding : 7 januari 2007
Opheffing : 1 april 2007 (ART. 206)
Erratum :Publicatie van 24 januari 2007, nummer 2007200103, bladzijde 3067 beeld van de offici�le publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2004003022 2005003682 2006003099 2006003339 2003012228 2006022887 2003003368 1991071751 2006014273 1968080501 2005021090 1971063001 1947062660 2006202314 2005021182 1993009167 1923053150 2006022703 2000003794 2003021248 2006022732 1939121901 1991022051 1978080401 2006202312 1978102310 2002012455 1967102410 2005021099 1997003241 1996022170 2000022082 1970060309 1971041001 2003003367 2003022481 2005021175 1970072012 1865050550 1936033102 1939113002 1984021127 1965041207 2006009449 1981001048 1991003014 1997022063 2001022201 1927030201 1944122850 1967101056 1969062710 2001012803 1998021488 1994021117 1984022160 1997022010 1967111030 2002021488 1969070305 2004021170 2003012302 1991021064
49 gearchiveerde versies
111 uitvoeringbesluiten
```

### programme-act-2006-12-27 p-3956ef9a6ee3c373def1179f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL I. - Algemene bepaling.
```

### crb-advice-2009-251-overtime p-ab668bfa5e54c8386748a9f4 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
worpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 voor de toe-
passing van de structurele vermindering van de RSZ-werkgeversbijdragen;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking
stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten
worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij
overwerk presteren.
De niet te storten bedrijfsvoorheffing bedraagt een percentage van het bruto bedrag van de
bezoldigingen dat als berekeningsgrondslag heeft gediend voor de overwerktoeslag voor de
uren die als overuren gepresteerd werden (sociaal bruto). De berekeningsgrondslag voor de
overwerktoeslag omvat alle overuren, d.w.z. ook de uren die niet uitbetaald worden, maar wor-
den omgezet in inhaalrust.
Dat percentage bedraagt thans3 :
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van
toepassing is (bouwsector);
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 %.
van toepassing is.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 65 uren die hij als over-
werk presteert.
3 Oorspronkelijk bedroeg het percentage 24,75 %. De programmawet van 27 december 2007 liet de Koning toe om vanaf
1 april 2007 het voordeel te verhogen voor de werknemer tot maximaal 66,81 % en voor de werkgever tot maximaal
```

### crb-advice-2009-251-overtime p-84b6fe4fcaec6a6881cf7a8e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
32,19 %. Dit koninklijk besluit werd evenwel nooit genomen. De artikelen 25 en 26 van de wet van 17 mei 2007 hou-
dende de uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 past de artikelen 154bis, derde lid
en 275/1 van de WIB 1992 zoals gewijzigd door de programmawet aan en machtigt de Koning om vanaf 1 april 2007
het percentage voor de vrijstelling van de doorstortingsverplichting in hoofde van de werkgever te verhogen tot 32,19
% voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is en 41,25 % voor een
gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is en het percentage van de
belastingvermindering in hoofde van de werknemer te verhogen tot 66,81 % voor een gepresteerd uur waarop een
wettelijke overwerktoeslag van 20 % van toepassing is en 57,75 % voor een gepresteerd uur waarop een wettelijke
overwerktoeslag van 50 of 100 % van toepassing is. De Koning heeft van deze mogelijkheid effectief gebruik gemaakt
bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij
voormelde percentages werden ingeschreven in de artikelen 63/19 en 95/1 van het koninklijk besluit ter uitvoering van
de WIB 1992.
Advies nr. 1.671
- 12 - CRB 2009-251 DEF
CCR 10
Om de bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werk-
gever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de
werknemers voor wie de vrijstelling wordt gevraagd, overwerk hebben gepresteerd tijdens de
periode waarop die aangifte betrekking heeft.
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de
```

### crb-advice-2009-251-overtime p-a590e1cac968a37981deba01 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren
overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedu-
rende dewelke die werknemer overwerk heeft gepresteerd.
De werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op de door de
werknemer gepresteerd overwerk moeten twee aangiften in de bedrijfsvoorheffing indienen:
Een eerste aangifte die betrekking heeft op de aan al de werknemers betaalde of toegekende
bezoldigingen. Deze aangifte moet volgende vermeldingen bevatten:
- in het vak “belastbare inkomsten”: het bruto belastbaar inkomen;
- in het vak “verschuldigde bedrijfsvoorheffing”: de uiteindelijk verschuldigde bedrijfsvoorhef-
fing.
Een tweede aangifte heeft uitsluitend betrekking op bezoldigingen van werknemers waarvoor
vrijstelling van storting van de bedrijfsvoorheffing gevraagd wordt. Deze aangifte moet volgen-
de specifieke vermeldingen bevatten:
- in het vak “aard van de inkomsten”: een code 08 voor overuren van toepassing tot en met 31
maart 2007 en voor overuren van toepassing vanaf 1 april 2007 een code 44 als de vermin-
dering 41,25% bedraagt en een code 45 als de vermindering 32,19 % bedraagt;
- in het vak “belastbare inkomsten”: de berekeningsgrondslag die heeft gediend voor de bere-
kening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode. Hier
mogen enkel de eerste 65 uren overwerk van iedere werknemer worden vermeld;
- in het vak “verschuldigde bedrijfsvoorheffing”: een negatief bedrag gelijk aan 24,75 %, 32,19
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 20 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2007060351
Naar boven
Naar boven
```

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2007003204
3 JUNI 2007. - Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992. (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10).
Bron: Financiën
Publicatie: 19 juni 2007
Nummer: 2007003204
bladzijde: 33485
Dossiernummer: 2007-06-03/51
Inwerkingtreding : 29 juni 2007
```

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### overtime-relief-royal-decree-2007-06-03 p-ae054213380b9ec6e21b711c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### overtime-relief-royal-decree-2007-06-03 p-0c1bac979f2179df77bb909f (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd die luidt als volgt :
" Afdeling XXVduodecies - Vermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag (Wetboek van de inkomstenbelastingen 1992, artikel 154bis )
```

### overtime-relief-royal-decree-2007-06-03 p-4e0078011b25912abfd88bcb (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 63. 19. In uitvoering van artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-86031c5a47cc1d060c36754c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, inzonderheid op de artikelen :
- 154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
- 275.1, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
Gelet op het KB/WIB 92, inzonderheid op artikel 95.1, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006 en 12 maart 2007;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 17 april 2007;
Gelet op de akkoordbevinding van Onze Minister van Begroting van 20 april 2007;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende :
- dat de wet van 17 mei 2007 houdende uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 bepaalt dat in het kader van de fiscale voordelen die worden verleend voor de uren die als overwerk worden gepresteerd, de Koning bij in Ministerraad overlegd besluit het percentage van de belastingvermindering voor de bezoldigingen van werknemers en het percentage van de vrijstelling inzake doorstorting van bedrijfsvoorheffing voor bepaalde werkgevers kan verhogen, rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag;
- dat in het interprofessioneel akkoord werd overeengekomen om deze percentages vast te stellen op de in de voormelde wet bepaalde maxima voor de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd;
- dat dit besluit louter het sluitstuk vormt op reglementair vlak van de omzetting in wettelijke bepalingen, zoals gewild door de wetgever, van wat werd overeengekomen in het interprofessioneel akkoord 2007-2008;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van Onze Vice-Eerste Minister en Minister van Financiën en op het advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### overtime-relief-royal-decree-2007-06-03 p-8b29dc49d17896e2b6988025 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Wijziging(en)
Wet van 24-07-2008 gepubliceerd op 07-08-2008
GEWIJZ. ART: BEKRACHTIGD
```

### overtime-relief-royal-decree-2007-06-03 p-982e29d9f8252501730e834b (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2007/06/03/2007003204/justel Link kopiëren
Beeld van de officiële publicatie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### itc-royal-decree-art-63-19-income-2026 p-af2abed6f4c83e0e998ef3cb (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
​Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)
In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
```

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-7a00610c43514f7df964ca2c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. In artikel 637 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 1 september 1995 en gewijzigd bij de koninklijke besluiten van 20 juli 2000 en 1 september 2006, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1 worden de woorden "de twee bestuurders bedoeld in artikel 3, § 1, 8°, van het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging" vervangen door de woorden "de leiders bedoeld in artikel 25, van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders";
2° in paragraaf 3 worden de woorden "in artikel 68, § 1, van voormeld koninklijk besluit van 4 maart 1991 en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 8 maart 1994 op de boekhouding en de jaarrekening van bepaalde instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming" vervangen door de woorden "in B van onderafdeling I, Afdeling II, Hoofdstuk 3, Titel I, Boek I, deel II van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders, in de afdelingen IV en V, van hoofdstuk II, van titel II van het koninklijk besluit van 12 november 2012 met betrekking tot bepaalde openbare instellingen voor collectieve belegging en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 10 november 2006 op de boekhouding, de jaarrekening en de periodieke verslagen van bepaalde openbare instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-16ff33c3d635299451d6792a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden "artikel 154bis, derde lid," vervangen door de woorden "artikel 154bis, vijfde lid,".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-e8423a37abc00e5bb73bf12d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 8. In artikel 65 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 20 mei 1997, worden de woorden "of meewerkende echtgenoot" ingevoegd tussen de woorden "bezoldigen van bedrijfsleiders" en de woorden "behalen en die voorafbetalingen".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-ae536d830197768ff8f54646 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2017052210
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-242ce678ca2c1965df7c018d (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2017030371
22 MEI 2017. - Koninklijk besluit houdende diverse bepalingen tot wijziging van het KB/WIB 92
Bron: Financiën
Publicatie: 6 juni 2017
Nummer: 2017030371
bladzijde: 62026
Dossiernummer: 2017-05-22/10
Inwerkingtreding : 16 juni 2017
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-55c2505d86bcd254aec52d48 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-aba1c70fe273a338891fde44 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Gelet op de akkoordbevinding van de Minister voor Begroting, gegeven op 23 januari 2017;
Gelet op het advies nr. 61.165/3 van de Raad van State, gegeven op 18 april 2017, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973
Op de voordracht van de Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-9504e9a4b9f985a06ec1827c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het besluit dat ter ondertekening aan Uwe Majesteit wordt voorgelegd, strekt ertoe :
- verwijzingen naar artikelen van het Wetboek van de Inkomstenbelastingen 1992 (WIB 92) aan te passen ingevolge recente wijzigingen;
- verwijzingen naar bepaalde recent gewijzigde financiële wetgeving aan te passen;
- een technische wijziging aan te brengen die noodzakelijk is ingevolge de aanpassing van de terminologie in het WIB 92 en in het KB/WIB 92, en die sindsdien niet is gedaan.
In die zin voegen de artikelen 3, 11 tot 14, 15 tot 17, 19 tot 22 en 25 tot 26 in het KB/WIB 92 nieuwe verwijzingen naar artikel 90 van het WIB 92 in. Sinds de wet van 26 december 2015 houdende maatregelen inzake versterking van jobcreatie en koopkracht (wet op "Tax Shift") in artikel 90 van het WIB 92 immers onderverdeeld in leden. Het paste dus om de verwijzingen naar dit bestaand artikel in het KB/WIB 92 te herzien.
Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan.
De artikelen 5, 6, 18, 23 en 24 vervangen de verwijzingen naar de wet van 4 december 1990 op de financiële transacties en de financiële markten en de verwijzingen naar het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging door verwijzingen naar de nieuwe wetten van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders en van 3 augustus 2012 betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen.
Ingevolge de recente staatshervormingen heft artikel 1 de verwijzing naar het Instituut tot aanmoediging van het wetenschappelijk onderzoek in nijverheid en landbouw op en vervangt het door verwijzingen naar het Agentschap Innoveren en Ondernemen voor het Vlaamse Gewest en naar de Direction générale opérationnelle de l'Economie, de l'Emploi et de la Recherche (DGO6) voor het Waalse Gewest.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-80303f4e118cef660fda1e06 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 8 bevat enkel aanpassing van de terminologie ingevolge gelijkaardige aanpassingen in het WIB 92 en in het KB/WIB 92.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-0c4d5b2afda4dcdb2e719987 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 2
5. Het in artikel 2 van het ontwerp vermelde te vervangen zinsdeel in artikel 49bis van het KB/WIB 92 ("in artikel 69, § 2") komt niet voor in de eerste paragraaf van dat artikel (daarin komt het zinsdeel "van artikel 69, § 2" voor). Doch ook in die paragraaf zou de verwijzing naar artikel 69, § 2, dat is opgeheven, vervangen moeten worden door een verwijzing naar artikel 201, § 2.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-3d62ced32e91da3e51776444 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 7
6. Artikel 7 van het ontwerp strekt ertoe om in artikel 6319 van het KB/WIB 92 het zinsdeel "artikel 154bis, derde lid" te vervangen door het zinsdeel "artikel 154bis, vierde lid". In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden.
De griffier,
A. Goossens
De voorzitter,
J. Baert
----------
(1) Wet van 3 augustus 2012 "betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen".
(2) Wet van 19 april 2014 "betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-92fc22681b94d62dee593507 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2017/05/22/2017030371/justel Link kopiëren
Beeld van de officiële publicatie
```

### programme-act-2021-12-27 p-637c682ae033f739bd1e6fb7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 2756 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de wet van 11 februari 2019, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "70 pct." vervangen door de woorden "75 pct.";
b) het eerste lid wordt aangevuld met de woorden ", op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.";
c) in het tweede lid worden de woorden "de helft van deze vrijstelling" vervangen door de woorden "55 pct. van deze vrijstelling";
d) tussen het derde en het vierde lid wordt een lid ingevoegd, luidende:
"De in het eerste en tweede lid bedoelde bezoldigingen komen enkel in aanmerking in de mate dat gedurende de periode waarop de vrijstelling betrekking heeft, de sportbeoefenaars aan wie deze bezoldigingen werden betaald of toegekend sportprestaties hebben geleverd voor de in het eerste lid bedoelde schuldenaar.";
e) het zesde lid wordt opgeheven.
```

### programme-act-2021-12-27 p-a0af64248d64cfa3dad0af99 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Artikel 951, tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven.
Onderafdeling 2. - Harmonisatie van het begrip "jonge sportbeoefenaar"
```

### programme-act-2021-12-27 p-175f4dd429b22af85842fd88 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. In artikel 171 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 24 december 2020, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 1°, i), eerste streepje, worden de woorden "26 jaar" vervangen door de woorden "23 jaar";
2° in de bepaling onder 4°, j), worden de woorden "26 jaar" vervangen door de woorden "23 jaar".
Onderafdeling 3. - Beperking van de sportmakelaarsvergoedingen
```

### programme-act-2021-12-27 p-610517e4eca67fc1add67d90 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 11. In artikel 171, 3° bis, b), tweede streepje, van hetzelfde Wetboek, vervangen bij de wet van 24 december 2020, worden de woorden "zoals en voor zover het krachtens artikel 94, tweede en derde lid, van de programmawet van 27 december 2021 van kracht blijft," ingevoegd tussen de woorden "in artikel 27, § 3, van de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake Sociale Zekerheid," en de woorden "vóór het bereiken van de leeftijd van 61 jaar".
Onderafdeling 5. - Inwerkingtreding
```

### programme-act-2021-12-27 p-8be443140378026aa6df444b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 12.Deze afdeling is van toepassing vanaf 1 januari 2022.
De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend.
In afwijking van het eerste lid blijft voor de sportbeoefenaars die op [1 1 januari 2023]1 de leeftijd van 23 jaar hebben bereikt doch jonger zijn dan 26 jaar en die bezoldigingen ontvangen als bedoeld in artikel 30, 1°, WIB 92, artikel 171, 4°, j), WIB 92 van toepassing zoals het bestond vooraleer het door artikel 4 werd gewijzigd.
----------
(1)<W 2022-07-05/03, art. 52, 003; Inwerkingtreding : 01-01-2022>
Afdeling 2. - Regeling houdende invoering van een bijzonder belastingstelsel voor ingekomen belastingplichtigen en ingekomen onderzoekers
```

### programme-act-2021-12-27 p-3d7b85927e176037f2c721c8 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee; excerpt; retrieve the complete passage with source.passages)

```text
Art. 13. In titel II, hoofdstuk II, afdeling IV, onderafdeling I, onderdeel F, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 32/1 ingevoegd, luidende:
"Art. 32/1. § 1. In hoofde van ingekomen belastingplichtigen die in artikel 30, 1° of 2°, bedoelde bezoldigingen verkrijgen, wordt het ten laste nemen van bepaalde kosten door de werkgever of de vennootschap beschouwd als een terugbetaling van eigen kosten van de werkgever binnen de voorwaarden en binnen de grenzen voorzien in dit artikel.
Voor de toepassing van dit artikel wordt onder "eigen kosten van de werkgever" verstaan, in het geval van een werknemer, de eigen kosten van de werkgever en, in het geval van een bedrijfsleider, de eigen kosten van de vennootschap waarbinnen een mandaat of soortgelijke functies worden uitgeoefend.
Voor de toepassing van dit artikel wordt onder "bedrijfsleider" een natuurlijke persoon verstaan, die een mandaat of soortgelijke functies zoals bedoeld in artikel 32, eerste lid, 1°, uitoefent en belast is met het dagelijks bestuur van de onderneming of in de onderneming een functie of werkzaamheid als bedoeld in artikel 32, eerste lid, 2° uitoefent, uitgezonderd een natuurlijke persoon die een dergelijk mandaat, functie of werkzaamheid uitoefent in de eigen onderneming waarvan hij oprichter of medeoprichter is of waarin hij aandelen bezit die 30 pct. of meer van het kapitaal van die vennootschap vertegenwoordigen.
§ 2. Voor de toepassing van dit artikel wordt onder "ingekomen belastingplichtige", verstaan:
1° de werknemer of bedrijfsleider die rechtstreeks wordt aangeworven in het buitenland door een binnenlandse vennootschap, door een Belgische inrichting van een buitenlandse vennootschap of door een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, met het doel er een in België belastbare bezoldigde activiteit uit te oefenen;
2° de werknemer of bedrijfsleider die door een buitenlandse onderneming die deel uitmaakt van een multinationale groep ter beschikking wordt gesteld van één of meer binnenlandse vennootschappen, van één of meer Belgische inrichtingen van een buitenlandse vennootschap die tot dezelfde multinationale groep behoren, of van een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, teneinde een bezoldigde activiteit in België uit te oefenen.
Voor de toepassing van dit artikel wordt onder "multinationale groep", elke groep verstaan die twee of meer ondernemingen omvat die inwoner zijn van verschillende rechtsgebieden, of die een onderneming omvat die inwoner is van het ene rechtsgebied en in een ander rechtsgebied aan belasting onderworpen is ter zake van de werkzaamheden die met behulp van een Belgische of buitenlandse inrichting worden uitgeoefend.
§ 3. De volgende voorwaarden moeten bovendien cumulatief worden vervuld in hoofde van de in paragraaf 2 bedoelde belastingplichtige:
1° in de loop van de 60 maanden voorafgaand aan de indiensttreding in België, geen rijksinwoner zijn geweest, noch gewoond hebben binnen een afstand van 150 kilometer van de grens, noch onderworpen zijn geweest aan de belasting van niet-inwoners voor beroepsinkomsten in België;
2° van de in paragraaf 2, eerste lid, 1° of 2°, bedoelde werkgever of vennootschap, een bezoldiging ontvangen voor de in België geleverde prestaties die meer bedraagt dan 75 000 euro per kalenderjaar;
3° het akkoord verkrijgen van de administratie in het kader van de bij paragraaf 8 bepaalde procedure.
De in het eerste lid, 2°, bedoelde bezoldiging omvat de brutobezoldiging, vóór aftrek van sociale zekerheidsbijdragen, met uitsluiting van de opzeggingsvergoedingen, de vergoedingen tot herstel van een tijdelijke derving van bezoldigingen en de bij toepassing van artikel 38 vrijgestelde bezoldigingen en met uitsluiting van de terugbetalingen van de in paragraaf 5 bedoelde terugkerende uitgaven.
Voor het jaar van aankomst in België, alsook voor het jaar van vertrek uit België of het jaar waarin dit stelsel overeenkomstig paragraaf 7 een einde neemt, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen dat de arbeidsverhouding in België dat jaar heeft bestaan en aan de voorwaarden van dit artikel is voldaan.
In het geval dat de ingekomen belastingplichtige zijn werkzaamheid moet onderbreken en zijn bezoldiging niet wordt doorbetaald, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen waarop de ingekomen belastingplichtige zijn beroepswerkzaamheid wel kon uitoefenen.
Onverminderd de toepassing van paragraaf 4, wordt het voldoen aan de in het eerste lid, 2°, bedoelde voorwaarde beoordeeld op het moment van de indiening van de in paragraaf 8 bedoelde aanvraag.
De Koning kan het in het eerste lid, 2°, vermelde bedrag om de drie jaar en voor het eerst voor het inkomstenjaar 2024 aanpassen aan de stijging van de afgevlakte gezondheidsindex bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen. Hiertoe wordt het in het eerste lid, 2°, vermelde bedrag vermenigvuldigd met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarvoor het nieuwe bedrag voor het eerst van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2020 (107,85). Het aldus bekomen bedrag wordt afgerond tot het hogere of lagere honderdtal naargelang het cijfer van de tientallen al dan niet 5 bereikt.
Ten laatste op 31 januari van elk kalenderjaar deelt de werkgever of de vennootschap een nominatieve lijst van de werknemers en bedrijfsleiders, die in de loop van het voorafgaande jaar dit stelsel genoten, mee aan de administratie die belast is met de ves
[... 765 more characters]
```

### programme-act-2021-12-27 p-f5980bc9c551900a32d95106 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2021122701
Naar boven
Naar boven
```

### programme-act-2021-12-27 p-9d03b8c85f28540622e675c7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2021043625
27 DECEMBER 2021. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 31-12-2021 en tekstbijwerking tot 26-01-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 31 december 2021
Nummer: 2021043625
bladzijde: 126438
Dossiernummer: 2021-12-27/01
Inwerkingtreding :
1 oktober 2021 (Art.106) (Art.106-Art.108) (Art.109) (Art.111-Art.112) (Art.113) (Art.113-Art.115)
31 december 2021 (Art.151) (Art.151-Art.153) (Art.152) (Art.24) (Art.26-Art.28) (Art.32) (Art.37) (Art.56-Art.63) (Art.62)
1 januari 2022 (Art.118-Art.120) (Art.121) (Art.121-Art.123) (Art.122) (Art.124) (Art.124-Art.130) (Art.125) (Art.126) (Art.127) (Art.128) (Art.129) (Art.13-Art.16) (Art.131) (Art.131-Art.138) (Art.132) (Art.134) (Art.135) (Art.136) (Art.139-Art.148) (Art.149) (Art.154) (Art.154-Art.155) (Art.2-Art.12) (Art.20-Art.22) (Art.34-Art.35) (Art.36) (Art.38) (Art.38-Art.43) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.45-Art.47) (Art.48-Art.51) (Art.52-Art.55) (Art.64) (Art.64-Art.66) (Art.65) (Art.72) (Art.72-Art.73) (Art.74-Art.79) (Art.75) (Art.80) (Art.80-Art.94) (Art.81) (Art.82) (Art.83) (Art.84) (Art.85) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.95) (Art.95-Art.96) (Art.98-Art.102)
10 januari 2022 (Art.104) (Art.105) (Art.116) (Art.117) (Art.67) (Art.68) (Art.69) (Art.70) (Art.71) (Art.97)
1 juli 2022 (Art.110)
onbepaald (Art.29-Art.31)
Erratum :Publicatie van 24 januari 2022, nummer 2022200302, bladzijde 3008, Rechtzetting beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1969110710 1977030302 2020043771 2021040211 2020044510 2020020937 1967102410 1971041001 2003022481 2021033910 2006021362 2000022052 1969062710 1984022160 1997022010 1965041214 1967111030 1999011160 2002021488 1969070305 2004021170 1967072702
12 gearchiveerde versies
17 uitvoeringbesluiten
```

### programme-act-2021-12-27 p-79f7c1877baa52218983276c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### pc124-training-employment-cao-2021-12-16 p-f7555311eead3e5e649055b8 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 46. De inhoud van het Article 46. Le contenu du programme de formation
opleidingsprogramma wordt opgesteld, op grond est établi, sur la base de l'évaluation visée à
van de evaluatie bedoeld bij artikel 45 van deze l'article 45 de cette convention, par l'employeur et
overeenkomst door de werkgever en de meester- Ie maître-mentor en collaboration avec
mentor in samenwerking met Constructiv. Het Constructiv. Le programme de formation est
opleidingsprogramma bestaat hoofdzakelijk uit uren composé principalement d'heures de formation
praktische opleiding en bijkomstig uit uren pratique et accessoirement d'heures de formation
aanvullende theoretische opleiding aangepast aan théorique complémentaire adaptée au métier.
het beroep.
```

### pc124-training-employment-cao-2021-12-16 p-64f907bdd47ac3d1511e3f3c (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 47. §1. Voor het deel van het Article 47. § 1er• Pour la partie du programme de
opleidingsprogramma dat betrekking heeft op de formation qui concerne la formation pratique, le
praktijkopleiding mag de meester-mentor bedoeld maître-mentor visé à l'article 39 peut assurer
bij artikel 39 gelijktijdig maximaal 3 arbeiders simultanément l'accompagnement de maximum
begeleiden. 3 ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-50d0a4f8e20fcefb985feeac (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§2. Voor het deel van het opleidingsprogramma dat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-f48cc3b9071087234b4a5cfb (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi -17
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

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
Belgisch Staatsblad
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-6eae464f7491dd406a1cd942 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
§ 4. Het uitvoerend bureau van het regionale platform van Constructiv Building on People is paritair samengesteld uit vertegenwoordigers van de patronale en syndicale organisaties van de bouwsector. Het spant zich over het algemeen in om :
- bouwopleidingen te bevorderen;
- de beroepsoriëntatie van met name de jongeren naar de bouwsector te stimuleren;
- de bijzonderheden van de plaatselijke arbeidsmarkt te analyseren en er de lessen uit te trekken voor de volbrenging van de algemene promotieactie.
TITEL VI. - Slotbepalingen
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-8ec4c463cdd05a2ba28d821d (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 75. Deze collectieve arbeidsovereenkomst wordt gesloten voor bepaalde duur. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021 en eindigt op 31 december 2022.
Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van titel II en van hoofdstuk V van titel III.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 oktober 2022.
De Minister van Werk,
P.-Y. DERMAGNE
Annexe 2
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 mei 2022
Wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 18 juli 2022 onder het nummer 174205/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-837a39978a7c5635efc4e7da (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-training-employment-cao-2021-12-16 p-6dcca5a52b8b7a832ca1366b (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Hoofdstuk 2. Aanmoedigingspremies voor Chapitre 2. Primes d'encouragement aux
alternerende jongeren jeunes en alternance
```

### pc124-training-employment-cao-2021-12-16 p-edc060ba716d6479065d7fd7 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Artikel 11. Een aanmoedigingspremie van € 700 Article 11. Une prime d'encouragement de 700 €
wordt door Constructiv toegekend aan de jongere est octroyée par Constructiv au jeune qui, après
die met succes een door de gemeenschappen en avoir terminé avec succès une formation en
gewesten georganiseerde alternerende opleiding alternance d'une durée minimale d'1 an organisée
met een minimale duur van ten minste één jaar par les communautés et les régions qui a été
heeft voltooid, die door het in artikel 23 van de reconnue par le Comité de gestion prévu à l'article
statuten van Constructiv overeenkomstig artikel 23 des statuts de Constructiv conformément à
2, § 3 van deze overeenkomst bedoelde l'article 2, § 3 de cette convention, est embauché
Beheerscomité is erkend wordt aangeworven in een dans une entreprise visée à l'article 1er de cette
onderneming bedoeld bij artikelivan deze convention dans le cadre d'une convention
overeenkomst in het kader van een d'emploi-tremplin construction (ETC) telle que
bouwingroeibaanovereenkomst (BIB), zoals définie par le Chapitre 5 de la CCT du 16 décembre
bepaald bij Hoofdstuk 5 van de cao van 16 2021 relative à l'insertion durable, réinsertion et
december 2021 over duurzame beroepsintegratie, formation professionnelle des groupes à risque.
herintegratie en opleiding van risicogroepen.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 4
```

### pc124-training-employment-cao-2021-12-16 p-629c777fcf0d167ccf2d736c (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Artikel 12. § 1. Wanneer een door de Article 12. § 1er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van se déroule sur une durée de 2 ans, une prime
twee jaar wordt georganiseerd, dan wordt door d'encouragement de 400 € est octroyée par
Constructiv een aanmoedigingspremie van € 400 Constructiv au jeune qui a terminé avec succès sa
toegekend aan de jongere die met succes zijn première année pour autant qu'il soit toujours actif
eerste jaar heeft voltooid, op voorwaarde dat hij aan à la fin du premier trimestre de sa deuxième année
het einde van het eerste kwartaal van zijn tweede de formation.
opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la première année de formation.
van het eerste opleidingsjaar.
```

### pc124-training-employment-cao-2021-12-16 p-2ec382bb78d5af87b807cd43 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
§ 2. Wanneer een jongere die met succes een § 2. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bepaald bij § 1 van dit artikel conditions prévues par Ie § 1er de cet article est
wordt aangeworven in een onderneming bedoeld bij embauché dans une entreprise visée à l'article 1er
artikelivan deze overeenkomst in het kader van de cette convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB), zoals d'emploi-tremplin construction (ETC), telle que
bepaald bij Hoofdstuk 5 van de cao van 16 définie par le Chapitre 5 de la CCT du 16 décembre
december 2021 wordt de aanmoedigingspremie 2021, la prime d'encouragement prévue par l'article
bedoeld bij artikel 11 van deze overeenkomst hem 11 de cette convention lui est octroyée par
door Constructiv toegekend. Constructiv.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-training-employment-cao-2021-12-16 p-e8ecb322b4eee6b04224865a (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Artikel 13. § 1. Wanneer een door de Article 13. § t=. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van drie se déroule sur une durée de 3 ans, une prime
jaar wordt georganiseerd, wordt door Constructiv d'encouragement de 400 € est octroyée par
een aanmoedigingspremie van € 400 toegekend Constructiv au jeune qui a terminé avec succès sa
aan de jongere op voorwaarde dat hij aan het einde première année pour autant qu'il soit toujours actif
van het eerste kwartaal van zijn tweede à la fin du premier trimestre de sa deuxième année
opleidingsjaar nog actief is. de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la deuxième année de formation.
van het tweede opleidingsjaar.
```

### pc124-training-employment-cao-2021-12-16 p-d384a3d8257f36907a3ceb98 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
§ 2. Wanneer de jongere met succes zijn tweede § 2. Lorsque le jeune a terminé avec succès sa
opleidingsjaar heeft voltooid, dan wordt door deuxième année de formation, une prime
Constructiv een aanmoedigingspremie van € 500 d'encouragement de 500 € est octroyée par
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 5
aan het einde van het eerste kwartaal van zijn derde actif à la fin du premier trimestre de sa troisième
opleidingsjaar nog actief is. année de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald eind december van payée au plus tôt à la fin du mois de décembre de
het derde opleidingsjaar. la troisième année de formation.
```

### pc124-training-employment-cao-2021-12-16 p-ba088acb410d403240c0918b (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
§ 3. Wanneer een jongere met succes een § 3. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bedoeld bij paragraaf 1 van dit conditions prévues par le paragraphe 1er de cet
artikel wordt aangeworven in een onderneming article est embauché dans une entreprise visée à
bedoeld bij artikelivan deze overeenkomst in het l'article 1er de cette convention dans le cadre d'une
kader van een bouwingroeibaanovereenkomst convention d'emploi-tremplin construction (ETC),
(BIB), zoals bepaald bij Hoofdstuk 5 van de cao van telle que définie par le Chapitre 5 de la CCT du 16
16 december 2021 over de duurzame décembre 2021 relative à l'insertion durable,
beroepsintegratie, herintegratie en opleiding van réinsertion et formation professionnelle des
risicogroepen, dan wordt de aanmoedigingspremie groupes à risque, la prime d'encouragement prévue
bepaald bij artikel 11 van deze overeenkomst hem par l'article 11 de cette convention lui est octroyée
door Constructiv toegekend. par Constructiv.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-training-employment-cao-2021-12-16 p-c7256056988e0c8c23a7b7a4 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre
van de bouwingroeibaanregeling (BIB-regeling) du régime de l'emploi-tremplin construction (ETC),
wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée
de jongere die een premie genoot overeenkomstig au jeune qui a bénéficié d'une prime conformément
```

### pc124-training-employment-cao-2021-12-16 p-e091b962b8895edd79bb0faf (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
artikel 13 van deze overeenkomst. Deze à l'article 13 de cette convention. Cette prime
aanvullende premie wordt bepaald door de complémentaire est déterminée par les dispositions
bepalingen van Hoofdstuk 5 van de cao van 16 du Chapitre 5 de la CCT du 16 décembre 2021
december 2021 over de duurzame relative à l'insertion durable, réinsertion et
beroepsintegratie, herintegratie en opleiding van formation professionnelle des groupes à risque.
risicogroepen.
Artikel15. Het Beheerscomité bedoeld in artikel23 Article 15. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv bepaalt, zo nodig, des statuts de Constructiv détermine, si nécessaire,
• wat bedoeld wordt onder "jongere die met • ce qu'il y a lieu d'entendre par "jeune qui a
succes een alternerende opleiding heeft terminé avec succès une formation en
voltooid", alternance",
• aanvullende praktische modaliteiten voor de • des modalités pratiques complémentaires pour
betaling van de door artikelen 11 tot 14 van le paiement des primes définies aux articles 11
deze overeenkomst bepaalde premies. à 14 de cette convention.
Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des
beschikbare middelen van Constructiv uitbetaald. disponibilités budgétaires de Constructiv.
Hoofdstuk 3. Andere maatregelen Chapitre 3. Autres dispositifs
```

### pc124-training-employment-cao-2021-12-16 p-63614f227be4331467de9740 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 16. De regimes van alternerende opleiding Article 16. Les régimes de formation en alternance
ontwikkeld door de gemeenschappen en gewesten organisés par les communautés et les régions et
en erkend op basis van artikel 2, § 3 van deze reconnus sur la base de l'article 2, § 3 de cette
overeenkomst beletten niet dat andere regelingen of convention ne font pas obstacle à l'application par
instrumenten ter bevordering van de opleiding en de les entreprises visées à l'article 1er d'autres régimes
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 6
leerplicht zijn onderworpen, worden toegepast door formation des jeunes soumis à l'obligation scolaire
de ondernemingen bedoeld in artikel 1. à temps partiel.
Het verdient aanbeveling dat die andere stelsels of II est recommandé que ces autres régimes ou
instrumenten ter bevordering van de opleiding en de instruments en faveur de l'emploi et de la formation
tewerkstelling van jongeren voldoen aan de des jeunes rencontrent les objectifs fixés dans le
doelstellingen die in het sectoraal referentiekader cadre de référence sectoriel.
zijn vastgelegd.
TitellIl. Opleidings- en Titre III. Régimes de formation et
tewerkstellingsregelingen voor d'emploi des ouvriers
arbeiders
Hoofdstuk 1. Algemene bepalingen Chapitre 1er• Dispositions générales
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-81de14b4343547a1d5163fa1 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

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
Belgisch Staatsblad
Inhoudstafel van 20 september 2022
Numac : 2022202102
2022202102
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-410a1f8e4460fff1ea4b5e0f (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 MEI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-9d64f5e0a3db32280761db97 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-61e0d59ff182cf08b5e3cfd6 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 mei 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-3bfb6d98de4a02b9f4b16762 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-08870a8573391c08e7d0162f (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
§ 4. Met naleving van de percentages die zijn vastgesteld in de paragrafen 2 en 3 kan het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepalen welke doelgroepen bedoeld bij de artikelen 1 en 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) voorrang moeten krijgen.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-3980ded894b3c9a171f60f79 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 34. Deze overeenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022.
Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van hoofdstuk V.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 mei 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-ec94a77eda6d240753b38b0c (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2022-09-20&lg_txt=n&numac_search=2022202102 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 20 september 2022
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-cao-2021-12-16-risk-groups p-231dfe8a48c62a2a560c95d4 (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
artikel 12 van deze collectieve 12 de cette convention collective de travail ait été
arbeidsovereenkomst, afgesloten wordt tussen 1 conclu entre le 1er janvier 2021 et le 31 décembre
januari 2021 en 31 december 2022, geniet de 2022, l'employeur bénéficie d'une prime de
werkgever van een premie van € 1000,00 per jonge 1.000,00 € par jeune ouvrier répondant aux
arbeider die de voorwaarden bepaald door artikel conditions fixées par l'article 13 de cette convention
13 van deze collectieve arbeidsovereenkomst collective de travail.
vervult.
Deze premie wordt ten vroegste betaald in de loop Cette prime est payée, au plus tôt dans le courant
van de 7de maand volgend op het afsluiten van de du 7ème mois qui suit la conclusion du contrat visé à
overeenkomst bedoeld bij artikel 12 van deze l'article 12 de cette convention collective de travail,
collectieve arbeidsovereenkomst, binnen de dans les limites des disponibilités budgétaires de
grenzen van de beschikbare middelen van Constructiv.
Constructiv.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt de de Constructiv détermine les modalités de paiement
betalingsmodaliteiten van deze premie. de cette prime.
```

### pc124-cao-2021-12-16-risk-groups p-bce7ab4ee4b5f48ba717d3d0 (cited by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 28. Na een jaar tewerkstelling in de regeling Article 28. Après un an d'occupation dans le cadre
van de bouwingroeibaan (BI B), kent Constructiv du régime de l'emploi-tremplin construction (ETC),
een premie van € 700 toe aan de jongere die een Constructiv octroie une prime de 700 € au jeune qui
door de gemeenschappen en gewesten a suivi et terminé avec succès un régime de
georganiseerde alternerende opleiding heeft formation en alternance organise par les
gevolgd en met succes heeft voltooid, die door het communautés et les régions qui a été reconnu par
in artikel 23 van de statuten van Constructiv le Comité de gestion prévu à l'article 23 des statuts
bedoelde Beheerscomité is erkend en die daarna de Constructiv et qui a ensuite été embauché dans
werd aangeworven door een onderneming bedoeld une entreprise visée à l'article 1er de cette
bij artikel1 van deze overeenkomst in het kader van convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB). d'emploi-tremplin construction (ETC).
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 8
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt, zo nodiq, de de Constructiv détermine, si nécessaire, les
aanvullende praktische modaliteiten voor de modalités pratiques complémentaires pour le
betaling van deze premie." paiement de cette prime
```

### pc124-cao-2021-12-16-risk-groups p-790fd65d65861e4d6c11b67f (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 29. De door artikelen 27 en 27bis bepaalde Article 29. Les primes définies aux articles 27 et 28
premies worden binnen de grenzen van de sont payées dans les limites des disponibilités
beschikbare middelen van Constructiv uitbetaald. budgétaires de Constructiv.
Hoofdstuk 6 - Algemene steunmaatregel Chapitre 6 - Mesure générale de soutien à
voor alle acties ten bate van de toutes les actions en faveur des groupes
doelgroepen bedoeld in de hoofdstukken 2 cibles visés aux chapitres 2 à 5 de cette
tot 5 van deze overeenkomst convention
```

### pc124-cao-2021-12-16-risk-groups p-6b681dc62ee6d4de741d1815 (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 12. De regeling van de ingroeibanen bouw Article 12. Le régime des emplois-tremplin
is een regeling van tijdelijke begeleiding van de bij construction est un régime d'accompagnement
```

### pc124-cao-2021-12-16-risk-groups p-cdfa9a81c3ca9ce69f90e45b (cited by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
artikel 13 bedoelde jonge arbeiders die een betere temporaire des jeunes ouvriers visés à l'article 13
integratie van deze jongeren in de onderneming qui a pour objet de faciliter leur intégration dans
beoogt. l'entreprise.
Deze regeling is van toepassing op de bij artikel 1 Ce régime est applicable aux employeurs visés à
bedoelde werkgevers en op de jonge arbeiders die l'article 1er et aux jeunes ouvriers que ces
door deze werkgevers met een voltijdse employeurs engagent dans les liens d'un contrat de
arbeidsovereenkomst voor onbepaalde duur in travail à temps plein conclu pour une durée
dienst worden genomen. De regeling is van indéterminée. Ce régime est d'application pour une
toepassing voor een periode van 18 maanden die période de 18 mois qui prend cours à la date de
aanvangt bij het begin van de uitvoering van de début d'exécution du contrat de travail.
arbeidsovereenkomst.
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 5
Artikel13. De jonge arbeider Article 13. Le jeune ouvrier
1°) is aan geen enkele leerplicht onderworpen, 1°) n'est plus soumis à aucune obligation scolaire;
2°) mag niet ouder zijn dan 26 jaar bij het sluiten van 2°) ne peut pas être âgé de plus de 26 ans au
de arbeidsovereenkomst. moment de la conclusion du contrat de travail.
3°) mag niet als arbeider tewerkgesteld zijn geweest 3°) ne peut pas avoir été occupé en qualité d'ouvrier
in een onderneming bedoeld in artikel t van deze dans une entreprise visée à l'article 1er de cette
overeenkomst gedurende een periode van meer convention pendant une période qui excède 12
dan 12 maanden. mois.
```

### pc124-cao-2021-12-16-risk-groups p-33516a311fb5fc5763025bcb (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Afdeling 2. De begeleider Section 2. L'accompagnant
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-6fad9b5dc70a699a64b67a0b (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 29. De door artikelen 27 en 27bis bepaalde premies worden binnen de grenzen van de beschikbare middelen van Constructiv uitbetaald.
HOOFDSTUK VI. - Algemene steunmaatregel voor alle acties ten bate
van de doelgroepen bedoeld in de hoofdstukken II tot V van deze overeenkomst
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-150b85320014a83cf4898dfc (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :
- voor de verplaatsingen met de trein;
- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen.
In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-605abf84e2d27269a214178b (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4a124631df4b1cfc024252cc (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 5. Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand
per dag Mobiliteitsvergoeding per km heen en terug Distance totale
réllement parcourue
par jour Indemnité de mobilité par km aller et retour
Bedrag per 1 januari 2011 Bedrag vanaf 1 januari 2012 Montant au
1er janvier 2011 Montant à partir
du 1er janvier 2012
0 tot 59 km 0,0485 EUR 0,0516 EUR 0 à 59 km 0,0485 EUR 0,0516 EUR
60 tot 77 km 0,0529 EUR 0,0563 EUR 60 à 77 km 0,0529 EUR 0,0563 EUR
78 tot 103 km 0,0548 EUR 0,0583 EUR 78 à 103 km 0,0548 EUR 0,0583 EUR
104 tot 129 km 0,0567 EUR 0,0603 EUR 104 à 129 km 0,0567 EUR 0,0603 EUR
130 tot 155 km 0,0605 EUR 0,0644 EUR 130 à 155 km 0,0605 EUR 0,0644 EUR
156 tot 207 km 0,0641 EUR 0,0682 EUR 156 à 207 km 0,0641 EUR 0,0682 EUR
208 tot 259 km 0,0661 EUR 0,0703 EUR 208 à 259 km 0,0661 EUR 0,0703 EUR
260 km en meer 0,0680 EUR 0,0723 EUR 260 km et plus 0,0680 EUR 0,0723 EUR
De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op en gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
```

### pc124-travel-cao-binding-2015-04-10 p-24ff730dd2565320c7e476ad (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 3. Le montant des interventions de l’employeur est calculé sur Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt
la base du nombre réel de kilomètres parcourus. Le mode et les bepaald op basis van het aantal werkelijk afgelegde kilometers. De
modalités du calcul de la distance réellement parcourue sont fixés en wijze en de modaliteiten van de berekening van de werkelijk afgelegde
concertation au niveau de l’entreprise. En cas de déplacements en train, afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor
la distance réellement parcourue sera toujours égale au nombre de verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds
kilomètres mentionné sur la carte-train ou sur le site web de la SNCB het aantal kilometer vermeld op de treinkaart of op de website van de
(distance à consulter via le module ″Recherche billets et abonnements″ NMBS (afstand te raadplegen via de module ″zoek biljetten en
sous ″titres de transport″ sur www.belgianrail.be). abonnementen″ onder ″vervoersbewijzen″ op www.belgianrail.be).
Si le mode de calcul n’est pas fixé au niveau de l’entreprise ou en cas Indien de berekeningswijze niet is vastgelegd op ondernemingsni-
de contestation, le nombre de kilomètres à indemniser est alors veau of bij betwisting wordt het aantal te vergoeden kilometers bepaald
déterminé à l’aide du calculateur d’itinéraires Mappy, disponible sur met toepassing van de routeplanner Mappy beschikbaar op het internet
internet (http://www.mappy.be). (http://www.mappy.be).
```

### pc124-travel-cao-binding-2015-04-10 p-0aa82286abc791a91a873144 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 4. Le remboursement des frais de déplacement est effectif dès le Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste
premier kilomètre. kilometer.
Pour les ouvriers qui se déplacent en train, le montant du rembour- Voor de arbeiders die zich met de trein verplaatsten is het bedrag van
sement des frais de déplacement est repris dans le barème A. Ce barème de terugbetaling van de reiskosten opgenomen in barema A. Dit
détermine le montant hebdomadaire dû pour la distance en kilomètres barema bepaalt het wekelijks verschuldigd bedrag per afstand in
mentionnée sur la carte-train ou sur le site web de la SNCB. kilometer, zoals vermeld op de treinkaart of op de website van de
NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant du remboursement des frais de déplacement est repris middel dan de trein verplaatsen is het bedrag van de terugbetaling van
dans le barème B. Ce barème détermine le montant hebdomadaire dû de reiskosten opgenomen in barema B. Dit barema bepaalt het
pour la distance totale réellement parcourue par jour. wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per
dag wordt afgelegd.
A chaque modification des tarifs des chemins de fer, le montant du Bij elke wijziging van de tarieven van het spoorwegvervoer wordt
remboursement des frais de déplacement mentionné dans les barèmes het bedrag van de terugbetaling van de reiskosten vermeld in de
A et B est adapté. Les nouveaux barèmes feront à chaque fois l’objet barema’s A en B aangepast. De nieuwe barema’s maken telkens het
d’un document qui, après accord des parties signataires de la présente voorwerp uit van een document dat, na akkoord van de onderteken-
convention, est déposé au Greffe de l’Administration des Relations ende partijen van deze overeenkomst, wordt neergelegd op de Griffie
collectives de travail du Service Public Fédéral Emploi, Travail et van de Administratie van de Collectieve Arbeidsbetrekkingen van de
Concertation sociale. Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Dans le cas où l’ouvrier utilise plusieurs moyens de transport (train, Ingeval de arbeider voor zijn verplaatsing gebruik maakt van
```

### pc124-travel-cao-binding-2015-04-10 p-d9f4596174759da3571e8d14 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
autobus, véhicule personnel, etc.) pour son déplacement, l’intervention meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel,
doit être calculée séparément pour le trajet pour lequel l’ouvrier utilise enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het
le train (barème A) et pour le trajet pour lequel il utilise d’autres traject dat de arbeider per trein aflegt (barema A) en voor het traject dat
moyens de transport (barème B), et les montants ainsi obtenus sont hij met andere vervoermiddelen aflegt (barema B), en worden de aldus
ensuite additionnés. bekomen bedragen opgeteld.
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Artikel 3. Artikel 3, lid 2, van de voormelde cao van Article 3. L'article 3, alinéa 2, de la CGT précitée du
12 juni 2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, wordt vervangen door de volgende déplacement, est remplacé par la disposition
bepaling: suivante:
"Indien de berekeningswijze niet is vastgelegd op "Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting, wordt het treprise ou en cas de contestation, le nombre de kilo-
aantal te vergoeden kilometers bepaald: mètres à indemniser est alors déterminé:
- Tot 31 januari 2016 met toepassing van de - Jusqu'au 31 janvier 2016, à l'aide du calculateur
routeplanner Mappy beschikbaar op het internet d'itinéraires Mappy, disponible sur internet
(http://www.mappy.be); (http://www.mappy.be);
- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur
routeplanner Google Maps beschikbaar op het d'itinéraires Google Maps, disponible sur internet
internet (https://www.google.be/maps). Bij het (https://www.google.be/maps). Lors de l'usage de
gebruik van deze routeplanner moet rekening ce calculateur d'itinéraires, il y a lieu de tenir
gehouden worden met het reëel afgelegde compte du trajet réellement parcouru."
traject."
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 1
Hoofdstuk 3 - Nieuwe barema's A en B Chapitre 3 - Nouveaux barèmes A et B
```

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Artikel 4. Conform artikel 4, 4e lid van de voormelde Article 4. Conformément à l'article 4, alinéa 4 de la
cao van 12 juni 2014, worden de bedragen van de CCT précitée du 12 juin 2014, les montants du
terugbetaling van de reiskosten aangepast aan de remboursement des frais de déplacement sont
wijziging van de tarieven van de NMBS per 1 februari adaptés à la modification des tarifs de la SNCB au
2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir
2016 zijn als bijlage bij deze cao gevoegd. du 1er février 2016 sont mis en annexe de la présente
CCT.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le
2016. 1er février 2016.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de dénonciation
opzegmodaliteiten als de voormelde cao van 12 juni sont identiques à celles de la CCT précitée du
2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, die zij wijzigt. déplacement, qu'elle modifie.
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -:-Intervention frais de déplacement - 2
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km uotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
1 10,05 39 36,00 3,3930
2 10,05 40 37,80 3,4800
3 10,05 41 37,80 3,5670
4 10,95 42 37,80 3,6540
5 11,85 0,4350 43 39,60 3,7410
6 12,60 0,5220 44 39,60 3,8280
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die onder het Paritair Comité
de la construction et aux ouvriers qu’ils occupent. voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstel-
len.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 10. Les entreprises établissent un plan de mobilité au niveau de Art. 10. De ondernemingen werken op bedrijfsniveau een mobili-
l’entreprise en concertation avec la délégation syndicale et les tra- teitsplan uit in overleg met de syndicale delegatie en de werknemers.
vailleurs.
L’employeur établira les principes pour le transport des ouvriers vers De werkgever zal de principes opstellen voor het vervoer van de
les chantiers, en tenant compte des éléments suivants : l’emplacement arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden
du chantier, le lieu de résidence des ouvriers et les compétences worden met volgende elementen : de plaats van de bouwplaats, de
nécessaires sur le chantier. woonplaats van de arbeiders en de competenties nodig op de
bouwplaats.
```

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 11. La présente convention collective de travail entre en vigueur Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace le chapitre 15 de la convention collective 1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-
de travail du 13 octobre 2011 relative aux conditions de travail (numéro komst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (regis-
d’enregistrement : 106851/CO/124). tratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyen- nant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois. La dénonciation est signifiée par lettre recommandée, van een opzeggingstermijn van zes maanden. De opzegging wordt
adressée au président de la Commission paritaire de la construction. berekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24715
Annexe à la convention collective de travail du 12 juin 2014, conclue au sein
de la Commission paritaire de la construction, relative à l’intervention dans les frais de déplacement
—
```

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Bijlage aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten
in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten
Barème A : Ouvriers qui se déplacent par chemin de fer
—
Barema A : Arbeiders die met de trein reizen
(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)
Déplacement Indemnité Déplacement Indemnité
quotidien de mobilité quotidien de mobilité
— — — —
Treinkaart Dagbedrag Treinkaart Dagbedrag
Distance en km per week Distance en km per week
— —
Afstand in km Carte train Montant Afstand in km Carte train Montant
hebdomadaire journalier hebdomadaire journalier
— — — —
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
1 10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
```

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
″passager″. vergoeding passagier.
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-395fa474b54ce7bd07c581f1 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5f7be50f40f1a0ddca275855 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR.
Tot het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR, blijven de volgende bepalingen van kracht :
1. De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;
2. Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs;
3. De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 september 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-10-07&lg_txt=n&numac_search=2020042670 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
339 102,00 24,5097 44,6124
340 102,00 24,5820 44,7440
341 102,00 24,6543 44,8756
342 102,00 24,7266 45,0072
343 102,00 24,7989 45,1388
344 102,00 24,8712 45,2704
345 102,00 24,9435 45,4020
346 102,00 25,0158 45,5336
347 102,00 25,0881 45,6652
348 102,00 25,1604 45,7968
349 102,00 25,2327 45,9284
350 102,00 25,3050 46,0600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2012-10-11&lg_txt=n&numac_search=2012012040 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-099803f8e87e1387671a964d (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-07fb667b657e2a8c8f873841 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bij-
du 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,
paritaire de la construction, modifiant la convention collective de gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van
travail du 12 juin 2014 relative à l’intervention dans les frais de de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de
déplacement. tegemoetkoming in de reiskosten.
30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-fffa21a26c4704f4e255424a (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 20 janvier 2017. Gegeven te Brussel, 20 januari 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 11 février 2016 Collectieve arbeidsovereenkomst van 11 februari 2016
Modification de la convention collective de travail du 12 juin 2014 rela- Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betref-
tive à l’intervention dans les frais de déplacement (Convention fende de tegemoetkoming in de reiskosten (Overeenkomst geregis-
enregistrée le 7 avril 2016 sous le numéro 132620/CO/124) treerd op 7 april 2016 onder het nummer 132620/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-7c48a25a1e09b89e24e97084 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-ffa9e9e9a8fcf59d39dde69f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 4. Conformément à l’article 4, alinéa 4 de la convention Art. 4. Conform artikel 4, 4de lid van de voormelde collectieve
collective de travail précitée du 12 juin 2014, les montants du arbeidsovereenkomst van 12 juni 2014, worden de bedragen van de
remboursement des frais de déplacement sont adaptés à la modification terugbetaling van de reiskosten aangepast aan de wijziging van de
des tarifs de la SNCB au 1er février 2016. Les barèmes A et B valables à tarieven van de NMBS per 1 februari 2016. De barema’s A en B geldig
partir du 1er février 2016 sont mis en annexe de la présente convention vanaf 1 februari 2016 zijn als bijlage bij deze collectieve arbeids-
collective de travail. overeenkomst gevoegd.
CHAPITRE IV. — Durée de validité HOOFDSTUK IV. — Geldigheidsduur
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-352e75901ce936080c8738a4 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er février 2016. 1 februari 2016.
Sa durée de validité et ses modalités de dénonciation sont identiques Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de
à celles de la convention collective de travail précitée du 12 juin 2014 rela- voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref-
tive à l’intervention dans les frais de déplacement, qu’elle modifie. fende de tegemoetkoming in de reiskosten, die zij wijzigt.
Vu pour être annexé à l’arrêté royal du 20 janvier 2017. Gezien om te worden gevoegd bij het koninklijk besluit van
20 januari 2017.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD 30641
Bijlage aan de collectieve arbeidsovereenkomst van 11 februari 2016, gesloten in het Paritair Comité voor het
bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetko-
ming in de reiskosten
Annexe à la convention collective de travail du 11 février 2016, conclue au sein de la Commission paritaire de la
construction, modifiant la convention collective de travail du 12 juin 2014 relative à l’intervention dans les frais de
déplacement
Barema A : Arbeiders die met de trein reizen (geldig vanaf 1 februari 2016)
Barème A : Ouvriers qui se déplacent par chemin de fer (valable à partir du 1er février 2016)
Bedrag per week Dagbedrag
Afstand in km
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-e36143b882a0bbc66224ad4f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Dagelijkse verplaatsing Mobiliteits-vergoeding
Déplacement quotidien Indemnité de mobilité
Distance en km
Montant hebdomadaire Montant journalier
1 10,05
2 10,05
3 10,05
4 10,95
5 11,85 0,4350
6 12,60 0,5220
7 13,35 0,6090
8 14,25 0,6960
9 15,00 0,7830
10 15,60 0,8700
11 16,50 0,9570
12 17,10 1,0440
13 18,00 1,1310
14 18,60 1,2180
15 19,50 1,3050
16 20,40 1,3920
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-84ef1c28f35ee93a2936a3f2 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
De bestuurder die geen personeel vervoert ontvangt de mobiliteitsvergoeding "passagier".
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-20b371f39fe7d2c1e614de38 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
125 71,00 10,2250
126 73,00 10,3068
127 73,00 10,3886
128 73,00 10,4704
129 73,00 10,5522
130 73,00 10,6340
131 75,00 10,7158
132 75,00 10,7976
133 75,00 10,8794
134 75,00 10,9612
135 75,00 11,0430
136 77,00 11,1248
137 77,00 11,2066
138 77,00 11,2884
139 77,00 11,3702
140 77,00 11,4520
141 80,00 11,5338
142 80,00 11,6156
143 80,00 11,6974
144 80,00 11,7792
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3584e7c8b10aff7c282c4396 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
145 80,00 11,8610
146 82,00 11,9428
147 82,00 12,0246
148 82,00 12,1064
149 82,00 12,1882
150 82,00 12,2700
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 2 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 0,1237
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1cb9e8912d8cdb4518420f97 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
2 0,2474
3 0,3711
4 0,4948
5 0,6185
6 0,7422
7 0,8659
8 0,9896
9 1,1133
10 11,20 0,4850 1,2370
11 11,55 0,5335 1,3607
12 11,90 0,5820 1,4844
13 12,25 0,6305 1,6081
14 12,60 0,6790 1,7318
15 12,95 0,7275 1,8555
16 13,30 0,7760 1,9792
17 14,05 0,8245 2,1029
18 14,80 0,8730 2,2266
19 15,15 0,9215 2,3503
20 15,50 0,9700 2,4740
21 15,85 1,0185 2,5977
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-908af538f7b48cd2a5488059 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
22 16,20 1,0670 2,7214
23 16,55 1,1155 2,8451
24 16,90 1,1640 2,9688
25 17,25 1,2125 3,0925
26 17,60 1,2610 3,2162
27 17,95 1,3095 3,3399
28 18,30 1,3580 3,4636
29 18,70 1,4065 3,5873
30 19,10 1,4550 3,7110
31 19,45 1,5035 3,8347
32 19,80 1,5520 3,9584
33 20,15 1,6005 4,0821
34 20,50 1,6490 4,2058
35 21,20 1,6975 4,3295
36 21,90 1,7460 4,4532
37 21,90 1,7945 4,5769
38 21,90 1,8430 4,7006
39 22,25 1,8915 4,8243
40 22,60 1,9400 4,9480
41 23,00 1,9885 5,0717
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3db7e2cded4cebdef0d376f6 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
141 80,00 12,2670
142 80,00 12,3540
143 80,00 12,4410
144 80,00 12,5280
145 80,00 12,6150
146 82,00 12,7020
147 82,00 12,7890
148 82,00 12,8760
149 82,00 12,9630
150 82,00 13,0500
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 4 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-361fb58c775d0aeec5ef0350 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 3,90 0,1316
2 7,80 0,2632
3 8,25 0,3948
4 8,70 0,5264
5 9,10 0,6580
6 9,50 0,7896
7 9,90 0,9212
8 10,30 1,0528
9 10,75 1,1844
10 11,20 0,5160 1,3160
11 11,55 0,5676 1,4476
12 11,90 0,6192 1,5792
13 12,25 0,6708 1,7108
14 12,60 0,7224 1,8424
15 12,95 0,7740 1,9740
16 13,30 0,8256 2,1056
17 14,05 0,8772 2,2372
18 14,80 0,9288 2,3688
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1774c025f5c2f40e3e9cbad6 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
19 15,15 0,9804 2,5004
20 15,50 1,0320 2,6320
21 15,85 1,0836 2,7636
22 16,20 1,1352 2,8952
23 16,55 1,1868 3,0268
24 16,90 1,2384 3,1584
25 17,25 1,2900 3,2900
26 17,60 1,3416 3,4216
27 17,95 1,3932 3,5532
28 18,30 1,4448 3,6848
29 18,70 1,4964 3,8164
30 19,10 1,5480 3,9480
31 19,45 1,5996 4,0796
32 19,80 1,6512 4,2112
33 20,15 1,7028 4,3428
34 20,50 1,7544 4,4744
35 21,20 1,8060 4,6060
36 21,90 1,8576 4,7376
37 21,90 1,9092 4,8692
38 21,90 1,9608 5,0008
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b92962cd635dd71ede4cbcab (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 7. Het betalen van de mobiliteitsvergoeding gebeurt tezelfdertijd als de terugbetaling van de prijs van de reiskosten, die op die wijze wordt aangevuld.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-dc6d5b648a364277e62c2b3a (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 8. Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding.
De werkgever is verplicht om per trimester een schrijftelijk detail af te geven aan de arbeider. Dit detail moet voor de eerste maal afgegeven worden voor het 1ste trimester 2012.
Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform § 3 van dit artikel, en het toegekende bedrag. Het wordt samen met de loonfiche voor de laatste maand van het trimester afgegeven.
De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting.
Er wordt geen afbreuk gedaan aan de bestaande regelingen op ondernemingsniveau met betrekking tot de wijze en de modaliteiten van de berekening van de werklijk afgelegde afstand.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-27888d2c0a0489815e29e4f5 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 9. Er wordt aanbevolen om in de ondernemingen een mobiliteitsplan op te stellen in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
HOOFDSTUK XVI. - Kost en huisvesting
```

### pc124-travel-cao-binding-2015-04-10 p-fc7564fdbddba77a59f3f445 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 8. Le paiement de l’indemnité de mobilité a lieu en même Art. 8. Het betalen van de mobiliteitsvergoeding gebeurt tezelfder-
temps que le remboursement des frais de déplacement, celui-ci étant tijd als de terugbetaling van de prijs van de reiskosten, die op die wijze
ainsi complété. wordt aangevuld.
```

### pc124-travel-cao-binding-2015-04-10 p-da2947ab39f84a772225ea2c (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 9. La fiche de salaire comprend le montant de l’indemnité de Art. 9. Op de loonfiche staat het bedrag vermeld van de mobiliteits-
mobilité. vergoeding.
L’employeur est tenu de délivrer par mois un détail écrit à l’ouvrier. De werkgever is verplicht om per maand een schriftelijk detail af te
Ce détail doit être délivré mensuellement pour la première fois geven aan de arbeider. Dit detail moet voor de eerste maal maandelijks
pour juillet 2014. afgegeven worden voor juli 2014.
Le détail comprend par jour le nombre réel de kilomètres parcourus Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers
selon le mode de calcul appliqué par l’employeur conformément à volgens de berekeningswijze die de werkgever toepast conform
l’article 3 de la présente convention collective de travail et le montant artikel 3 van deze collectieve arbeidsovereenkomst, en het toegekende
octroyé. Le détail est délivré en même temps que la fiche de salaire. bedrag. Het wordt samen met de loonfiche afgegeven.
L’ouvrier individuellement ou la délégation syndicale collectivement De arbeider individueel of de syndicale afvaardiging collectief
peuvent dispenser l’employeur de cette obligation. Là où il existe des kunnen de werkgever vrijstellen van deze verplichting. Daar waar op
accords au niveau de l’entreprise (individuellement ou collectivement), het niveau van de onderneming akkoorden bestaan (individueel of
ceux-ci sont reconfirmés ou un nouvel accord est conclu pour le collectief), worden ze herbevestigd of wordt er een nieuw akkoord
30 septembre 2014. gesloten tegen 30 september 2014.
Aucune modification n’est apportée aux dispositions existantes au Er wordt geen afbreuk gedaan aan de bestaande regelingen op
niveau de l’entreprise et relatives au mode et modalités de calcul de la ondernemingsniveau met betrekking tot de wijze en de modaliteiten
distance réellement parcourue. van de berekening van de werkelijk afgelegde afstand.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b51753c6cc02829dfb802ca4 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 8. Het betalen van de mobiliteitsvergoeding gebeurt tezelfdertijd als de terugbetaling van de prijs van de reiskosten, die op die wijze wordt aangevuld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-aa57b5f23eae2327da3cbbb4 (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 9. Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding.
De werkgever is verplicht om per maand een schriftelijk detail af te geven aan de arbeider.
Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform artikel 3 van deze collectieve arbeidsovereenkomst, en het toegekende bedrag. Het wordt samen met de loonfiche afgegeven.
De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting.
Er wordt geen afbreuk gedaan aan de bestaande regelingen op ondernemingsniveau met betrekking tot de wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2766dfe674011b9d151672db (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 10. De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaa1 43 000 kilometers of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het normaal loon, berekend conform het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
De "mobiliteitsdag" wordt in onderling akkoord met de werkgever opgenomen uiterlijk op 31 maart volgend op het jaar waarop de "mobiliteitsdag" betrekking heeft.
De werkgever is het normaal loon enkel verschuldigd indien de "mobiliteitsdag" effectief wordt opgenomen. Hij moet het loon voor die dag niet uitbetalen indien de arbeider de "mobiliteitsdag" niet opneemt of niet heeft kunnen opnemen ingevolge schorsing of beëindiging van de overeenkomst.
```

### programme-act-2026 p-6ddb6a41b98cf86ba71cdfda (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026 p-c413117258a104c27d2b409b (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 34. In artikel 2755 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigen aangebracht:
1° paragraaf 1, zevende lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.";
2° in paragraaf 2, tweede lid, worden de woorden "prestaties verrichten tussen 20 uur en 6 uur" vervangen door de woorden "nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971";
3° paragraaf 2, zesde lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.".
```

### programme-act-2026 p-7909b514d3e8858d6b7fedfb (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 35. Deze afdeling is van toepassing op de bezoldigingen die vanaf 1 juni 2026 worden betaald of toegekend.
Afdeling 5. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor de tewerkstelling van gelegenheidsarbeiders in de fruit- en groenteteelt
```

### programme-act-2026 p-82f7bd926ac983d912eac507 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 36. Artikel 27513 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de programmawet van 22 december 2023 en vernietigd bij arrest nr. 86/2025 van het Grondwettelijk Hof, wordt vervangen als volgt:
"Art. 27513. § 1. De bepalingen van dit artikel zijn van toepassing op:
- de werkgevers die ressorteren onder het paritair comité voor het tuinbouwbedrijf en zich in hoofdzaak bezighouden met fruitteelt of groenteteelt;
- de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de in het eerste streepje bedoelde werkgevers, op voorwaarde dat zij van deze in het eerste streepje bedoelde werkgever waarbij de uitzendkrachten zijn tewerkgesteld op de door de Koning bepaalde wijze het akkoord hebben gekregen om de in dit artikel bedoelde vrijstelling toe te passen.
§ 2. Voor de toepassing van dit artikel wordt verstaan onder:
1° fruitteelt: de teelt van hard fruit, zacht fruit en steenvruchten met inbegrip van de druiventeelt;
2° groenteteelt: de teelt van groenten in open lucht of onder glas;
3° gelegenheidsarbeider in de fruit- of groenteteelt: gelegenheidsarbeider als bedoeld in artikel 8bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die is tewerkgesteld door een in paragraaf 1 bedoelde werkgever;
4° uur gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt: een uur dat effectief wordt gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt evenals een uur dat met een effectief gepresteerd uur als gelegenheidsarbeider wordt gelijkgesteld en waarvoor het normale loon verschuldigd is door de werkgever.
§ 3. De in paragraaf 1 bedoelde werkgevers die bezoldigingen betalen of toekennen voor vanaf 1 januari 2026 geleverde prestaties als gelegenheidsarbeider in de fruit- of groenteteelt en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die zij verschuldigd zijn op de bezoldigingen van de betrokken gelegenheidsarbeiders in de Schatkist te storten, op voorwaarde dat de bedrijfsvoorheffing volledig op die bezoldigingen wordt ingehouden.
De niet te storten bedrijfsvoorheffing is gelijk aan 1,30 euro per uur vermenigvuldigd met het totaal aantal uren die zijn gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt en waarvoor voor het eerst bezoldigingen worden betaald of toegekend.
§ 4. De in paragraaf 3 bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast op de bedrijfsvoorheffing die ingehouden wordt op de bezoldigingen van alle gelegenheidsarbeiders in de fruit- of groenteteelt die door de betrokken werkgever worden tewerkgesteld en die aan de Schatkist verschuldigd is, in voorkomend geval na toepassing van de in de artikelen 2751, 2755, 2758 tot 27510 en 27512 bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing.
De in paragraaf 3 bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing kan niet worden toegepast op de bedrijfsvoorheffing die aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal verschuldigd is.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van paragraaf 3 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de ingehouden bedrijfsvoorheffing bedoeld in het eerste en tweede lid, na toepassing van de in de artikelen 2751, 2755, 2758 tot 27510 en 27512 bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
§ 5. Het in paragraaf 3, tweede lid, bedoelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen, voor de maand september 2025. Op 1 januari van elk jaar wordt dat bedrag aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2025. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
§ 6. De Koning bepaalt de nadere regels voor de aanvraag van de toepassing van dit artikel en de manier waarop het bewijs wordt geleverd dat aan de voorwaarden voor de toepassing van dit artikel is voldaan.".
```

### income-tax-code-art-275-5-income-2026 p-54f596b7fda72274795960da (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
§ 1/1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld het in het vierde lid bedoelde bedrag aan bedrijfsvoorheffing in de Schatkist te storten, op voorwaarde dat de genoemde v
[... 1358 more characters]
```

### income-tax-code-art-275-5-income-2026 p-29315a0fe98fff43446d9474 (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld, wordt als volgt bepaald:
1) er wordt voor de betrokken maand waarvoor het voordeel wordt gevraagd, een bedrag vastgesteld van 22,8 % van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen van al de werknemers op wie deze paragraaf van toepassing is samen;
2) vervolgens wordt voor elke werkdag dat er ploegenarbeid wordt verricht in die maand, enerzijds het verschil in omvang van het werk tussen de opeenvolgende ploegen ten opzichte van de ploeg met de kleinste omvang van het werk vastgesteld, en anderzijds de totale omvang van het werk van de opeenvolgende ploegen;
3) vervolgens wordt de afwijking op de omvang van het werk die betrekking heeft op die maand vastgesteld door middel van een breuk en uitgedrukt als een percentage, met in de teller de som van het voor elke werkdag van die maand vastgestelde verschil in omvang van het werk van de opeenvolgende ploegen en in de noemer de som van de voor elke werkdag van die maand vastgestelde totale omvang van het werk van de opeenvolgende ploegen;
4) tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk.
De in het vierde lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte in de bedrijfsvoorheffing betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### income-tax-code-art-275-5-income-2026 p-943d61f6c2fe23976457d5ad (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 2. De ondernemingen waarin nachtarbeid wordt verricht, die een nachtpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die nachtpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar nachtarbeid wordt verricht, de ondernemingen begrepen waar werknemers overeenkomstig de in de onderneming toepasselijke arbeidsregeling, nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971, met uitsluiting van de werknemers die enkel prestaties verrichten tussen 6 uur en 24 uur en de werknemers die gewoonlijk beginnen te werken vanaf 5 uur. De hier bedoelde werknemers zijn:
a) hetzij de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij de statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij de werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
De in het eerste lid bedoelde belastbare bezoldigingen, nachtpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in nachtarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in nachtarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een nachtpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in nachtarbeid en hiervoor eveneens een nachtpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 % doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van nachtarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van de bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin nachtpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd nachtarbeid hebben verricht en voor deze prestaties nachtpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af; excerpt; retrieve the complete passage with source.passages)

```text
[... 214 characters before]
are bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### income-tax-code-art-275-5-income-2026 p-73dd481789e3d020b96ba872 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 3. De in § 1, eerste lid, bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt verhoogd met 2,2 procentpunten van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen, voor ondernemingen die werken in een volcontinu arbeidssysteem.
Onder ondernemingen die werken in een volcontinu arbeidssysteem wordt verstaan, de ondernemingen waar het werk wordt verricht door de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002, in minstens vier ploegen van minstens 2 werknemers, die hetzelfde werk doen zowel qua inhoud als qua omvang, die een continue bezetting tijdens de gehele week en het weekend garanderen, en die elkaar opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten in een volcontinu arbeidssysteem een ploegenpremie ontvangen. De bedrijfstijd in dergelijke ondernemingen, zijnde de tijd dat het bedrijf functioneert, bedraagt minstens 160 uur op weekbasis.
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
§ 3/1. Het in § 1/1, vierde lid, 1), bedoelde bedrag wordt verhoogd met 2,2 procentpunten van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen, voor ondernemingen die werken in een volcontinu arbeidssysteem.
Onder ondernemingen die werken in een volcontinu arbeidssysteem wordt verstaan, de ondernemingen waar het werk wordt verricht door de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002, in minstens vier ploegen van minstens 2 werknemers, die qua inhoud hetzelfde werk doen, die een continue bezetting tijdens de gehele week en het weekend garanderen, en die elkaar opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen en, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten in een volcontinu arbeidssysteem een ploegenpremie ontvangen. De bedrijfstijd in dergelijke ondernemingen, zijnde de tijd dat het bedrijf functioneert, bedraagt minstens 160 uur op weekbasis.
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### income-tax-code-art-275-5-income-2027 p-02caee5fd1a4a2f5bfa30278 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 2755, § 1, tiende lid (ingevoegd), § 2, negende lid (ingevoegd), § 3, vierde lid (ingevoegd), § 4, negende lid (ingevoegd), en § 5, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 24 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
```

### income-tax-code-art-275-5-income-2027 p-e708ee3c0dc9ad5bb8633cef (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af; excerpt; retrieve the complete passage with source.passages)

```text
[... 2234 characters before]
g van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewij
[... 2219 characters after]
```

### income-tax-code-art-275-5-income-2027 p-984ae1230d80c9093816ac1c (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
Het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld, wordt als volgt bepaald:
1) er wordt voor de betrokken maand waarvoor het voordeel wordt gevraagd, een bedrag vastgesteld van 22,8 % van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen van al de werknemers op wie deze paragraaf van toepassing is samen;
2) vervolgens wordt voor elke werkdag dat er ploegenarbeid wordt verricht in die maand, enerzijds het verschil in omvang van het werk tussen de opeenvolgende ploegen ten opzichte van de ploeg met de kleinste omvang van het werk vastgesteld, en anderzijds de totale omvang van het werk van de opeenvolgende ploegen;
3) vervolgens wordt de afwijking op de omvang van het werk die betrekking heeft op die maand vastgesteld door middel van een breuk en uitgedrukt als een percentage, met in de teller de som van het voor elke werkdag van die maand vastgestelde verschil in omvang van het werk van de opeenvolgende ploegen en in de noemer de som van de voor elke werkdag van die maand vastgestelde totale omvang van het werk van de opeenvolgende ploegen;
4) tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk.
De in het vierde lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte in de bedrijfsvoorheffing betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### income-tax-code-art-275-5-income-2027 p-f34896eaaf494faac37ad699 (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 2. De ondernemingen waarin nachtarbeid wordt verricht, die een nachtpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die nachtpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar nachtarbeid wordt verricht, de ondernemingen begrepen waar werknemers overeenkomstig de in de onderneming toepasselijke arbeidsregeling, nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971, met uitsluiting van de werknemers die enkel prestaties verrichten tussen 6 uur en 24 uur en de werknemers die gewoonlijk beginnen te werken vanaf 5 uur. De hier bedoelde werknemers zijn:
a) hetzij de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij de statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij de werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
De in het eerste lid bedoelde belastbare bezoldigingen, nachtpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in nachtarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in nachtarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een nachtpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in nachtarbeid en hiervoor eveneens een nachtpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 % doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van nachtarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van de bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin nachtpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd nachtarbeid hebben verricht en voor deze prestaties nachtpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### income-tax-code-art-275-5-income-2027 p-48fff13907a9a90434f252a9 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 3. De in § 1, eerste lid, bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt verhoogd met 2,2 procentpunten van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen, voor ondernemingen die werken in een volcontinu arbeidssysteem.
Onder ondernemingen die werken in een volcontinu arbeidssysteem wordt verstaan, de ondernemingen waar het werk wordt verricht door de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002, in minstens vier ploegen van minstens 2 werknemers, die hetzelfde werk doen zowel qua inhoud als qua omvang, die een continue bezetting tijdens de gehele week en het weekend garanderen, en die elkaar opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten in een volcontinu arbeidssysteem een ploegenpremie ontvangen. De bedrijfstijd in dergelijke ondernemingen, zijnde de tijd dat het bedrijf functioneert, bedraagt minstens 160 uur op weekbasis.
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van de samenlezing van deze paragraaf en paragraaf 1 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
§ 3/1. Het in § 1/1, vierde lid, 1), bedoelde bedrag wordt verhoogd met 2,2 procentpunten van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen, voor ondernemingen die werken in een volcontinu arbeidssysteem.
Onder ondernemingen die werken in een volcontinu arbeidssysteem wordt verstaan, de ondernemingen waar het werk wordt verricht door de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002, in minstens vier ploegen van minstens 2 werknemers, die qua inhoud hetzelfde werk doen, die een continue bezetting tijdens de gehele week en het weekend garanderen, en die elkaar opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen en, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten in een volcontinu arbeidssysteem een ploegenpremie ontvangen. De bedrijfstijd in dergelijke ondernemingen, zijnde de tijd dat het bedrijf functioneert, bedraagt minstens 160 uur op weekbasis.
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### pc124-minimum-wages-2026 p-725db387d7dcc078637b1cec (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
NL
FR
Andere informatie en diensten van de overheid: www.belgium.be
Databank minimumlonen
Info
Bevoegdheidsgebied
CAO Zoeken
Detachering
Contact
```

### pc124-minimum-wages-2026 p-f05d945692af1c368dbca72d (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Paritair Comité 1240000: BOUWBEDRIJF
afdrukken
Inwerkingtreding 01/10/2026 Toon historiek Paritair Comité.
( Laatst bewerkt: 08/10/2026 )
Indexatie met 0,834833% in 10/2026.
In geval van indexatie in toepassing van de sectorale CAO’s worden enkel de minimumlonen geïndexeerd.
Afschaffing specifiek studentenbarema op 1/2024. Het minimumloon voor studenten wordt vastgesteld op basis van het uurloon van cat.I. De indexatie van de loontoeslag voor gepresteerde uren binnen de sector van de petrochemische bedrijven, van de huisvestings- en voedingskostenvergoeding.
Voor de ondernemingen waar de betalingsperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onderstaande minimumlonen gelden voor arbeiders tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. Voor arbeiders onderworpen aan de deeltijdse leerplicht gelden andere bepalingen.
De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld (met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken), en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld.
```

### pc124-minimum-wages-2026 p-535ece6e007827b015d42115 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Inhoudstafel
1. LONEN : MEERDERJARIGEN
2. LONEN : JONGEREN ONDERWORPEN AAN DE DEELTIJDSE LEERPLICHT
4. LONEN : PREMIES
5. LONEN : VERGOEDINGEN KOST EN HUISVESTING
6. LONEN : Studenten
```

### pc124-minimum-wages-2026 p-361eb1f4fff8b6830998c850 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
CAO's van toepassing op het loonbarema
beloning van de arbeiders onderworpen aan de deeltijdse leerplicht
loon- en arbeidsvoorwaarden
sectorale loonschalen
arbeiderscategorieën
sectorale loonschalen
loonschalen
sectorale loonschalen
Sectorale loonschalen
Sectorale loonschalen
arbeiderscategorieën
Wijziging van de CAO van 12-06-14 betreffende de arbeiderscategorieën.
Arbeiderscategorieën
Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
```

### pc124-minimum-wages-2026 p-f82e345e1b904a316887d7eb (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
1. LONEN : MEERDERJARIGEN
De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid, en ten minste 10% hoger dan het conventioneel loon van de arbeider in zijn ploeg met de hoogste beroepsbekwaamheid.
Categorie Uurstelsel (op weekbasis)
40u
I 18,747
I A (Cat. I + 5%) 19,680
II 19,985
II A (Cat. II + 5%) 20,984
III 21,254
IV 22,561
Ploegbaas (III) (Cat. III + 10%) 23,379
Ploegbaas (IV) (Cat. IV + 10%) 24,790
Meestergast (IV) (Cat. IV + 20%) 27,003
↑ Top
```

### pc124-minimum-wages-2026 p-3a1bd92628469743c83d640c (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
2. LONEN : JONGEREN ONDERWORPEN AAN DE DEELTIJDSE LEERPLICHT
De lonen zijn een % van cat. I.
Leeftijd
15 54% 10,123
15,5 59% 11,061
16 64% 11,998
16,5 74% 13,873
17 84% 15,747
17,5 94% 17,622
18 100% 18,747
↑ Top
```

### pc124-minimum-wages-2026 p-df83450e35479e764bf6ae6f (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
5. LONEN : VERGOEDINGEN KOST EN HUISVESTING
Categorie
Huisvestingsvergoeding (per dag) 16,9503
Kostvergoeding (per dag) 35,4838
↑ Top
```

### pc124-minimum-wages-2026 p-6eac5af87b072bbd76189866 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
6. LONEN : Studenten
Minimum uurloon 16,1755
↑ Top
X
CAO's van toepassing op het loonbarema
beloning van de arbeiders onderworpen aan de deeltijdse leerplicht
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Datum ondertekening: 14/05/2009
Einde geldigheidsduur:
Neerleggingsdatum: 25/05/2009
Registratiedatum: 03/08/2009
Registratienummer: 93292
Datum bericht van neerlegging Belgisch Staatsblad: 14/08/2009
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 28/04/2010
Datum Belgisch Staatsblad: 16/06/2010
inforco.col.subjects: JONGERENLONEN (NIET STUDENTENLONEN), LONEN, JONGE WERKNEMERS: LONEN
Sluiten
X
```

### pc124-minimum-wages-2026 p-8ef5530aac2a40f14c624623 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
CAO's van toepassing op het loonbarema
loon- en arbeidsvoorwaarden
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Toepassingsgebied: werkliedenpersoneel in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken
Datum ondertekening: 13/06/2013
Einde geldigheidsduur:
Neerleggingsdatum: 28/06/2013
Registratiedatum: 10/07/2013
Registratienummer: 116029
Datum bericht van neerlegging Belgisch Staatsblad: 06/08/2013
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 21/02/2014
Datum Belgisch Staatsblad: 05/08/2014
inforco.col.subjects: ALLE PREMIES EN VERGOEDINGEN VOOR DE ACTIEVE WERKNEMER, FUNCTIECLASSIFICATIE, MINIMUMUUR- EN MAANDLONEN, NACHTARBEID (EXCL. E-COMMERCE), PREMIE EIGEN AAN DE SECTOR OF AAN DE ONDERNEMING, SYNDICALE AFVAARDIGING, SYNDICALE AFVAARDIGING, WERKKLEDIJ, ARBEID TIJDENS WEEKENDS EN OP FEESTDAGEN (EXCL. E-COMMERCE), OVERUREN - VERGOEDING EN/OF RECUPERATIE, OVERLOON, WACHTTIJD, WACHTTIJD - PREMIE, LONEN, ALTERNATIEVE VOORDELEN EN BELONINGSWIJZEN (EXCL. PREMIES, CHEQUES, BON, FUNCTIECLASSIFICATIE, PLOEGEN- EN NACHTARBEID, KOSTENVERGOEDINGEN (EXCL. VERPLAATSINGSKOSTEN), PREMIE EIGEN AAN DE SECTOR OF AAN DE ONDERNEMING, ARBEID TIJDENS WEEKENDS EN OP FEESTDAGEN, ARBEIDSDUURFLEXIBILITEIT, OVERUREN, WERKING ONDERNEMING/OVERLEGORGANEN, SYNDICALE AFVAARDIGING
Sluiten
X
CAO's van toepassing op het loonbarema
sectorale loonschalen
Nummer paritair comité: 1240000
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-af16c06ac84c0dffaf60f039 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-559ea82fb4991c1eda4dda4c (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst.
HOOFDSTUK II. - Lonen, basisschalen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-8434fbfd7071750e6c344477 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 juli 2014 als volgt vastgesteld :
Categorie/Catégorie I : 13,379 EUR
Categorie/Catégorie I A : 14,045 EUR
Categorie/Catégorie II : 14,261 EUR
Categorie/Catégorie II A : 14,973 EUR
Categorie/Catégorie III : 15,168 EUR
Categorie/Catégorie IV : 16,099 EUR
HOOFDSTUK III. - Koppeling aan het gezondheidsindexcijfer
```

### pc124-wage-scales-cao-binding-2026-09-15 p-02d65746d8bb6bf349f2f645 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 3. Hoofdstuk V (Vaststelling van de lonen) van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen, wordt aangevuld met een artikel 8/1, dat als volgt luidt :
"Art. 8/1. In overeenstemming met artikel I.4-11 van de Codex over het welzijn op het werk, moet het gezondheidstoezicht op de arbeiders plaatsvinden tijdens de arbeidstijd. De tijd die de arbeider hieraan besteed wordt als arbeidstijd bezoldigd en de verplaatsingskosten zijn ten laste van de werkgever.".
```

### pc124-wage-scales-cao-binding-2026-09-15 p-075400cfd85e849c087911a7 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 4. Artikel 10 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt vervangen door de volgende bepalingen :
"Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt vastgesteld op 16,000 EUR, ongeacht de periode van tewerkstelling.
Dit uurloon wordt ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "Basisbedrag" : het bedrag geldig op 1 april 2026;
- "Het nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- "Het aanvangsindexcijfer" : 98,935 (basisjaar 2025 = 100).".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2026-09-15 p-119270b42376ae94f319fa92 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2026.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-wage-scales-cao-binding-2026-09-15 p-39be859d5fa10df36c3d8d33 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2026-09-15 p-129446ddbf8be24ffa04c06a (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199089/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2026-09-15 p-e973d331f6ba81f33f3f0096 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2026-09-15 p-f2ccec3880456e06204156cf (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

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
Belgisch Staatsblad
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2026202196
Publicatie van 7 oktober 2026
2026202196
```

### pc124-wage-scales-cao-binding-2026-09-15 p-9d4962d4f1f47897d048447e (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-00407e8b060a8b7ea89297ad (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 7. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiders-categorieën);
b) de leeftijd van de jonge arbeiders (zie artikel 9).
```

### fps-economy-wage-social-charges-s-values-2026 p-a1ef46b9b24693149edc97a2 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
categorie D : Andere werken [RSZ-kencijfer 26].
5/5
* Voor de aanbestedingen gehouden voor 27/04/1964 , gelieve contact
op te nemen met de Dienst Erkenning van Aannemers in de bouw – e-
mail: erkenning.aannemers@economie.fgov.be - fax. 02/277.54.45.
Opmerking: Wanneer het in de tekst gaat over "contracten gesloten" dient
men onder deze term te verstaan :
contracten gesloten voor de gestelde datum of gesloten op
grond van ingediende vaste of onherroepelijke offerten
neergelegd voor dezelfde datum.
1000 Brussel,
E6
Aannemingen van werken die onder het Paritair Comité voor het
Bouwbedrijf ressorteren.
Herziening van de prijs der aannemingen. Wijziging van de lonen en
sociale lasten van 01/04/2026 tot 30/06/2026.
Waarden S en s.
OMZENDBRIEF nr. 544.897 [samenvatting]
E6/BOCOEA/26/ Aan de Diensthoofden
De omzendbrief nr. 544-897 van heden geeft de nodige aanwijzigingen omtrent de
```

### fps-economy-wage-social-charges-s-values-2026 p-3c8cfff94825cab20ffe5b69 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
met ingang van 01/04/2026 voor het bouwbedrijf geldende loonschalen en
percentages van sociale lasten en verzekeringen.
LONEN
De minimumlonen in de bouwnijverheid zijn op 01/04/2026 vastgesteld als volgt :
Kwalificatie Bedrag
Categorie I 18,390
Categorie I A 19,305
Categorie II 19,605
Categorie II A 20,584
Categorie III 20,849
Categorie IV 22,131
De waarden S en s (voor de werken aanbesteed na 26/04/1964*), berekend op
grond van de nieuwe gegevens vindt U hieronder.
NG II - 2de verdieping
Koning Albert II – laan 16 erkenning.aannemers@economie.fgov.be
1000 BRUSSEL http://economie.fgov.be/bouw
2/5
Waarden kleine "s" op 01/04/2026 voor de offerten neergelegd vanaf
11/06/2007 en grote "S" voor de aanbestedingen vanaf 11/04/2026.
a) voor werkgevers die minder dan 10 werklieden tewerkstellen.
```

### fps-economy-wage-social-charges-s-values-2026 p-361e3183357ddd20032b37fa (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,14400 A= 90,76% s op 38,427 38,396 37,538 37,041
B= 90,61% 01/04/2026
C= 86,35% S vanaf
D= 83,88% 11/04/2026
b) voor werkgevers die 10 tot 20 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,14400 A= 96,31% s op 39,545 39,514 38,656 38,159
B= 96,16% 01/04/2026
C= 91,90% S vanaf
D= 89,43% 11/04/2026
c) voor werkgevers die meer dan 20 werklieden tewerkstellen.
```

### fps-economy-wage-social-charges-s-values-2026 p-8cd45b78874af2c2b06b70f4 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
betonwerken, baggerwerken, asfalterings-en bitumenwerken [RSZ-
kencijfer 24].
categorie B : Dakbedekkingswerken en opvoegen van gevels [RSZ-kencijfer 54].
categorie C : Bevloerings-, plafonnerings-en bepleisteringswerken [RSZ-kencijfer
44].
categorie D : Andere werken [RSZ-kencijfer 26].
5/5
* Voor de aanbestedingen gehouden voor 27/04/1964 , gelieve contact
op te nemen met de Dienst Erkenning van Aannemers in de bouw – e-
mail: erkenning.aannemers@economie.fgov.be - fax. 02/277.54.45.
Opmerking: Wanneer het in de tekst gaat over "contracten gesloten" dient
men onder deze term te verstaan :
contracten gesloten voor de gestelde datum of gesloten op
grond van ingediende vaste of onherroepelijke offerten
neergelegd voor dezelfde datum.
1000 Brussel,
E6
Aannemingen van werken die onder het Paritair Comité voor het
Bouwbedrijf ressorteren.
Herziening van de prijs der aannemingen. Wijziging van de lonen en
```

### fps-economy-wage-social-charges-s-values-2026 p-e55303fa54d43eea150fd575 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
sociale lasten van 01/07/2026 tot 30/09/2026.
Waarden S en s.
OMZENDBRIEF nr. 544.899 [samenvatting]
E6/BOCOEA/26/ Aan de Diensthoofden
De omzendbrief nr. 544-899 van heden geeft de nodige aanwijzigingen omtrent de
met ingang van 01/07/2026 voor het bouwbedrijf geldende loonschalen en
percentages van sociale lasten en verzekeringen.
LONEN
De minimumlonen in de bouwnijverheid zijn op 01/07/2026 vastgesteld als volgt :
Kwalificatie Bedrag
Categorie I 18,592
Categorie I A 19,517
Categorie II 19,820
Categorie II A 20,810
Categorie III 21,078
Categorie IV 22,374
De waarden S en s (voor de werken aanbesteed na 26/04/1964*), berekend op
grond van de nieuwe gegevens vindt U hieronder.
NG II - 2de verdieping
Koning Albert II – laan 16 erkenning.aannemers@economie.fgov.be
```

### fps-economy-wage-social-charges-s-values-2026 p-40bf4812c7361a7329469bbb (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
1000 BRUSSEL http://economie.fgov.be/bouw
2/5
Waarden kleine "s" op 01/07/2026 voor de offerten neergelegd vanaf
11/06/2007 en grote "S" voor de aanbestedingen vanaf 11/07/2026.
a) voor werkgevers die minder dan 10 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,36517 A= 91,00% s op 38,897 38,867 37,999 37,496
B= 90,85% 01/07/2026
C= 86,59% S vanaf
D= 84,12% 11/07/2026
b) voor werkgevers die 10 tot 20 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-9cf39851-dd75-45ad-a20b-92193a11f351)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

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
Belgisch Staatsblad
Inhoudstafel van 7 januari 2025
Numac : 2024007948
2024007948
```

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 september 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-travel-cao-binding-2024-09-01 p-e05501551ca4f67864fda369 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
de collectieve arbeidsovereenkomst nr. 164 conformément à l'article 6 de la convention
betreffende de tegemoetkoming van de collective de travail n° 164, conclu par le Conseil
werkgever voor de verplaatsingen per fiets van national du Travail le 24 janvier 2023,
de werknemer tussen zijn woonplaats en zijn concernant l'intervention de l'employeur pour
plaats van tewerkstelling, gesloten op 24 januari les déplacements effectués à vélo par le
2023 in de Nationale Arbeidsraad, wanneer dit travailleur entre son domicile et son lieu de
bedrag hoger zou zijn dan het in vorige lid travail, si ce montant serait supérieur au
bepaalde bedrag." montantfixé à l'alinéa précédent."
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-deposit-notice-2026-04-01 p-ed1aea246f83e2481c787390 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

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
Belgisch Staatsblad
Inhoudstafel van 1 april 2026
Numac : 2026200879
2026200879
```

### pc124-deposit-notice-2026-04-01 p-acc3cc21040ffcb18262bd3c (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Recht op tijdskrediet, loopbaanvermindering en landingsbanen
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- vervanging van overeenkomst nummer 194549 van 08/07/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198440/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide werknemers en werknemers met ernstige lichamelijke problemen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 198441/CO/1490100.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Landingsbanen 2028-2029
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
```

### pc124-deposit-notice-2026-04-01 p-ae128e204eef00d406019586 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
- registratienummer : 198491/CO/2250100.
PARITAIR SUBCOMITE VOOR DE BEDIENDEN VAN DE INRICHTINGEN VAN HET GESUBSIDIEERD VRIJ ONDERWIJS VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 02/03/2026, neergelegd op 03/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- Inrichtingen van het gesubsidieerd vrij onderwijs waarvan de maatschappelijke zetel gevestigd is in het Vlaams Gewest, en inrichtingen gesubsidieerd door de Vlaamse Gemeenschap, waarvan de maatschappelijke zetel in het Brussel Hoofdstedelijk Gewest gevestigd is en die bij de Rijksdienst voor Sociale Zekerheid ingeschreven zijn op de Nederlandse taalrol
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige mindervalide werknemers en werknemers met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 198492/CO/2250100.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- niet van toepassing op :
- Handel in bier en drinkwaters en technische functies in de slagerij, spekslagerij en penserij
- onderwerp : Lonen
- vervanging van overeenkomst nummer 191692 van 15/01/2025
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 198493/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Maaltijdcheques
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### pc124-deposit-notice-2026-04-01 p-83cc8f26ed3a0eb4a76c103f (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
- registratienummer : 198494/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Gebruik van de responsabiliseringsbijdrage
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 198495/CO/1190000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978
- onderwerp : Wijziging van de cao van 30 september 2019 betreffende de tegemoetkoming in de reiskosten
- wijziging van overeenkomst nummer 156421 van 30/09/2019
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198496/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Wijziging en verlenging van de cao's over tewerkstelling en opleidingen het sectoraal outplacement
- wijziging van overeenkomst nummer 176761 van 17/11/2022
- verlenging van overeenkomst nummer 176761 van 17/11/2022
- wijziging van overeenkomst nummer 181690 van 26/06/2023
```

### pc124-deposit-notice-2026-04-01 p-47f8677e9bf403c017b835b9 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
- verlenging van overeenkomst nummer 181690 van 26/06/2023
- wijziging van overeenkomst nummer 181689 van 26/06/2023
- verlenging van overeenkomst nummer 181689 van 26/06/2023
- wijziging van overeenkomst nummer 181722 van 26/06/2023
- verlenging van overeenkomst nummer 181722 van 26/06/2023
- wijziging van overeenkomst nummer 181720 van 26/06/2023
- verlenging van overeenkomst nummer 181720 van 26/06/2023
- wijziging van overeenkomst nummer 183902 van 14/09/2023
- verlenging van overeenkomst nummer 183902 van 14/09/2023
- geldigheidsduur : van 01/04/2026 tot 31/12/2026
- registratienummer : 198497/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Toekenning aan sommige oudere arbeiders van een aanvullende vergoeding
- vervanging van overeenkomst nummer 197250 van 11/12/2025
- geldigheidsduur : van 01/01/2026 tot 31/12/2026
- registratienummer : 198498/CO/1240000.
PARITAIR SUBCOMITE VOOR DE ERKENDE MAATSCHAPPIJEN VOOR SOCIALE HUISVESTING VAN HET WAALSE GEWEST
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 10/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

