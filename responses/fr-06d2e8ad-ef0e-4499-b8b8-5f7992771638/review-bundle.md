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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 }
]
```

## lk-805d9412-7638-4f5c-bc2a-66b157e7c063

- inputSha256: `2c2fb4337f3f63f26894496b9dbb2ddaf5263d3fb1017ae009948ebdfbb7251a`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (context), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-805d9412-7638-4f5c-bc2a-66b157e7c063","kind":"financial","title":"KB/WIB 92 art. 95/1 (version for income 2026): the part of payroll withholding tax on overtime that the employer need not pay over (art. 275/1 ITC 1992) is raised from 24.75% to 32.19% for an hour with a 20% statutory premium and to 41.25% for an hour with a 50 or 100% premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden."},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e3","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e4","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e5","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e6","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e7","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:"},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:"},{"id":"e9","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e10","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e11","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e12","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"}],"actor":{"text":"Employers that withhold payroll tax on the pay for overtime that gives a right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 of 26 September 1983 (construction joint committee), within the scope of art. 275/1 ITC 1992.","evidenceIds":["e1","e2"]},"action":{"text":"Need not pay over a part of the withholding tax, at a percentage of the gross pay used as the calculation base for the overtime premium that art. 95/1 raises above the 24.75% of the Code.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The raised rates apply within the hour ceilings of the Code, which the decree does not change: 180 hours per year and worker, 280 hours in the cases the Code lists. The ceilings are recorded in lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7.","evidenceIds":["e6","e7"]},{"text":"No construction-specific rate: the decree distinguishes only by the statutory overtime premium of the hour (20%, or 50 or 100%). Construction enters only through art. 7 of royal decree no. 213 as a source of a statutory premium and through the hour ceilings.","evidenceIds":["e4","e5","e1"]},{"text":"The rates are the maxima the Code allows the King to set (art. 275/1, fourth paragraph, which art. 95/1 cites).","evidenceIds":["e3","e8"]}],"exceptions":[{"text":"Not for overtime that qualifies for the exemption of art. 38, § 1, first paragraph, 29°/1 or 30° (exempt voluntary overtime).","evidenceIds":["e9"]}],"timing":[{"text":"Set by the royal decree of 3 June 2007 for overtime pay paid or granted from 1 April 2007, confirmed by the Act of 24 July 2008 (art. 12).","evidenceIds":["e10","e11"]},{"text":"In the version for income 2026 the overtime rates are the only paragraph left; the second paragraph was repealed for remuneration from 1 January 2022. The amendment history of art. 95/1 is recorded in lk-61fd2755-c590-4499-aa69-d5eb053452ee.","evidenceIds":["e12"]},{"text":"From 1 January 2027 the amount not paid over is reduced in proportion to the correction factor of art. 2750/2 ITC (version for income 2027; recorded in lk-711fc805-b672-4921-a249-07837543b912).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"32.19% for an overtime hour with a 20% statutory premium; 41.25% for an hour with a 50 or 100% premium; instead of 24.75%.","evidenceIds":["e4","e5","e2"]}],"limitations":["Source: FisconetPlus consolidated text of the royal decree implementing the Income Tax Code 1992 (KB/WIB 92), version for income 2026, read with the FisconetPlus versions of the Code and the Justel text of the royal decree of 3 June 2007. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Read 9 December 2026.","Which statutory premium an hour carries (20%, 50% or 100%), and therefore which rate applies, follows from the Labour Act and royal decree no. 213, not from this decree; not examined here.","For Flie: overtime hours recorded in approved time entries can be totalled per worker for payroll, but the tax reduction and the withholding exemption are computed by the employer or social secretariat; Flie must not compute or claim them.","Split on 23 December 2026 from lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7; this record states only the employer's withholding tax not paid over (art. 95/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7","evidenceIds":["e2"],"note":"Atomic successor: the employer's withholding tax not paid over (art. 95/1)."},{"type":"IMPLEMENTS","target":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","evidenceIds":["e2"],"note":"Art. 95/1 implements art. 275/1 ITC 1992, whose hour ceilings that record holds."}]}
```

## lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01

- inputSha256: `6059bc474f9873b4968d77d691b9d17301a98959cb64b59e34255d2f266659f5`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (context), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01","kind":"definition","title":"Labour Act art. 35, §§ 1 and 2: night work is work between 20:00 and 06:00; for undertakings in the distribution and related sectors, including e-commerce, work between 23:00 and 06:00","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"Employers and employees under the Labour Act.","evidenceIds":["e1"]},"action":{"text":"Night work means work performed between 20:00 and 06:00.","evidenceIds":["e1"]},"exceptions":[{"text":"For undertakings in the distribution sector and related sectors, including e-commerce, night work means work performed between 23:00 and 06:00.","evidenceIds":["e2"]},{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e7"]}],"quantities":[{"text":"20:00 to 06:00 in general; 23:00 to 06:00 in the distribution and related sectors.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report or advice in 2027 (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the definition of night work (art. 35, §§ 1 and 2, first sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the definition of night work (art. 35, §§ 1 and 2, first sentence)."}]}
```

## lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204

- inputSha256: `8169df100c6176abb35f0f8b95f858c3f1a29fa7f5374c3dec50b4fc8c5fd640`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-4fce7332db1b891ec9638fa3 (context), joint-committees-royal-decree-1978-07-05/p-099029947e73c2df4240957d (cited), joint-committees-royal-decree-1978-07-05/p-330d24306aef1e574e5d64db (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (cited), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204","kind":"definition","title":"Joint Committee for metal, machine and electrical construction: manual workers of undertakings working metal and similar materials with its own techniques","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-099029947e73c2df4240957d","quote":"Inwerkingtreding : 7 augustus 1978"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"fabriceren, verwerken, bewerken, ineenzetten of slechts"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"_ bouw, montage en controle van bruggen, gebinten en liften;"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);"},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit"},{"id":"e10","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten."},{"id":"e11","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003>"},{"id":"e12","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e13","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e14","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en in elke andere vervangingsstof"},{"id":"e15","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :\n- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;\n- het uitvoeren van allerlei hijswerken.)"},{"id":"e16","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;)"},{"id":"e17","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"<KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>"}],"actor":{"text":"Joint Committee for metal, machine and electrical construction (art. 1, § 1, 1).","evidenceIds":["e2"]},"action":{"text":"Covers manual workers of undertakings that mainly make, process, work or assemble elements in ferrous and non-ferrous metal, precious metal, plastics, composites or any other substitute material (or carry out only one of these operations) where the materials, techniques or knowledge are those of metal, machine and electrical construction, and related design offices, and also undertakings whose main activity is storage or distribution of raw materials, goods or products on behalf of undertakings under this committee or of foreign-based manufacturers of metal products, machines, electrical or electronic equipment or means of transport, when these logistics activities are an inseparable part of a production activity, and undertakings whose main activity is hiring out services or equipment for lifting work or carrying out lifting work; examples include making and fitting metal joinery, building, assembling and inspecting bridges, trusses and lifts, making ventilation and air-treatment elements, and the electromechanical part of water-treatment installations.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e14","e15","e16"]},"exceptions":[{"text":"Contrary to the definition, the committee does not cover undertakings under the joint committee for the port sector, undertakings whose main activity is metal trade, or undertakings under the joint committee for the chemical industry whose activity is the distribution of chemical products.","evidenceIds":["e10"]},{"text":"Lifting undertakings that fall under the Joint Committee for construction (see lk-972c3047-b518-4d5f-8afe-192a94863fa6).","evidenceIds":["e15"]},{"text":"Making and fitting metal joinery is not covered for undertakings whose own staff fit more than half of the yearly production, where fitting on sites takes more than 35% of the hours worked by all the undertaking's manual workers (see lk-957d083e-260c-4089-bbe2-5cffb2587554).","evidenceIds":["e16"]}],"timing":[{"text":"Decree in force 7 August 1978.","evidenceIds":["e1"]},{"text":"The logistics extension and the exclusion paragraph of art. 1, § 1, 1 carry amendment markers of the royal decree of 10 January 2003 (art. 1, in force 1 February 2003) and of the royal decree of 7 May 2007 (art. 1, 1° and 2°, in force 10 June 2007); the consolidation does not say which words each decree inserted.","evidenceIds":["e11","e12","e13"]},{"text":"The lifting clause carries the marker of the royal decree of 12 December 1991, in force 30 December 1991.","evidenceIds":["e17"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The example list is long; only construction-adjacent items are summarised.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: added the express exclusion of port-committee undertakings, metal traders and chemical-committee distributors as an exception, the storage and distribution extension to the action, and the 2003 and 2007 amendment dates to the timing, all from p-c4853f5050fa1c3503282af3. The '(...)' in the exclusion paragraph marks words removed by an amendment that the consolidation does not show. Amendments after the archived consolidation (updated to 17 March 2015) are unverified.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-committees-royal-decree-1978-07-05 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the lifting clause, the metal-joinery boundary and \"any other substitute material\" are now stated."]}
```

## lk-aadae1ff-9227-46c7-9e8e-b62b49af13da

- inputSha256: `362431340986db31a1dd35921aa2eebaaec9b689f803b4dedea5c83f118cf357`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context), flemish-vlarel-2010/p-f7f08c3ed3758e785c6f3f9b (context), flemish-vlarel-2010/p-16e9d3ca9cba3292df37f583 (cited), flemish-vlarel-2010/p-ee93d5869b05ba42c4aeac54 (cited), flemish-vlarel-2010/p-8dd661c83759ed039a3bf548 (context), flemish-vlarel-2010/p-fb4a33de1209b7572b17229a (context), flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (cited), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (context), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (context), flemish-vlarel-2010/p-973ef77545704b99a006f985 (context), flemish-vlarel-2010/p-c2e52a9041e9e6698f0693f9 (cited), flemish-vlarel-2010/p-1d38b99ade3ee9fdcc16de03 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-fde56b28a1cff9f1f50d0f17 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-5d04eb0b383c6b31cff47666 (cited), eu-fgas-certification-implementing-regulation-2024-2215/p-d4321230bb365cd07d0fc5d8 (context), eu-fgas-certification-implementing-regulation-2024-2215/p-6ec293cc9b28631d9ff0d24a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aadae1ff-9227-46c7-9e8e-b62b49af13da","kind":"obligation","title":"VLAREL art. 53/7, 6°, with annex 21 (wording from 26 November 2022 and 1 October 2019), subject to the art. 33, § 2 derogation for service providers established in another Belgian region or another EEA state: a recognised refrigeration company ensures that the refrigeration technician has the necessary equipment, instruments and materials during work requiring recognition on stationary refrigeration installations or heat pumps, including calibrated measuring equipment and at least the annex 21 minimum equipment for the category","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"Minimale technische uitrusting als vermeld in artikel 53/7, 6°"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"| cat. I | cat. II | cat. III | cat. IV"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"manifold met soepele verbindingen | X | X | X"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"tweetrapsvacuümpomp | X | X"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"vacuümmeter | X | X"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"zeepoplossing of een vergelijkbaar product | X | X"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X"},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"digitale thermometer met contactsonde of infraroodthermometer | X | X"},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektrische multimeter | X | X"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"ampèremeter | X | X"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"BIJLAGE 21 (vanaf 2019-10-01)"},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-1f4fd8383f69e5caead85efd","versionStart":"2011-01-01","quote":"§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht."},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :\na) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;\nb) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;"},{"id":"e22","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"a) in geval van categorie I : de werkzaamheden, vermeld in artikel 3, lid 2, a), van verordening nr. 2015/2067;"},{"id":"e23","sourceId":"flemish-vlarel-2010","passageId":"p-c2e52a9041e9e6698f0693f9","versionStart":"2022-11-26","quote":"b) in geval van categorie II : de werkzaamheden, vermeld in artikel 3, lid 2, b), van verordening nr. 2015/2067;\nc) in geval van categorie III : de werkzaamheden, vermeld in artikel 3, lid 2, c), van verordening nr. 2015/2067;\nd) in geval van categorie IV : de werkzaamheden, vermeld in artikel 3, lid 2, d), van verordening nr. 2015/2067;"},{"id":"e24","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-5d04eb0b383c6b31cff47666","quote":"Uitvoeringsverordening (EU) 2015/2067 wordt ingetrokken."},{"id":"e25","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-5d04eb0b383c6b31cff47666","quote":"Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening en worden gelezen volgens de concordantietabel in bijlage II."},{"id":"e26","sourceId":"eu-fgas-certification-implementing-regulation-2024-2215","passageId":"p-fde56b28a1cff9f1f50d0f17","quote":"a) | houders van certificaten van categorie I en categorie II overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor respectievelijk certificaat A1 en certificaat A2, zoals bedoeld in artikel 3, lid 2, punten a) en b), van deze verordening en zoals vermeld in bijlage I bij deze verordening;\nb) | houders van certificaten van categorie III overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat D, zoals bedoeld in artikel 3, lid 2, punt e), van deze verordening en zoals vermeld in bijlage I bij deze verordening;\nc) | houders van certificaten van categorie IV overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat E, zoals bedoeld in artikel 3, lid 2, punt f), van deze verordening en zoals vermeld in bijlage I bij deze verordening."}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Ensure that the refrigeration technician has the necessary equipment, instruments and materials during work requiring recognition on stationary refrigeration installations or heat pumps, including calibrated measuring equipment and at least the equipment of annex 21.","evidenceIds":["e3"]},"conditions":[{"text":"Applies during work requiring recognition on stationary refrigeration installations or heat pumps.","evidenceIds":["e3"]},{"text":"Annex 21, categories I, II and III: manifold with flexible connections; refrigerant recovery unit reaching 0.5 bar absolute after transfer; new or recycled refrigerant cylinder with valid inspection for the gas needed, plus an empty, validly inspected cylinder with double valves suitable for recovery and waste collection; scale.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Annex 21, categories I, II and IV: electronic leak detector.","evidenceIds":["e5","e10"]},{"text":"Annex 21, categories I and II only: two-stage vacuum pump; vacuum gauge; soap solution or similar product; cylinder of inert gas (dry nitrogen, argon or helium) with reducing valve and flow meter; digital thermometer with contact probe or infrared thermometer; brazing set with gas and oxygen pressure regulators and hoses with non-return valves; electric multimeter; ammeter.","evidenceIds":["e5","e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"The duty follows the recognition, which also exists by right for companies holding a valid certificate obtained in another Belgian region or EEA state (art. 32, § 2, first subparagraph, 12°, b)). For those established there, the art. 33, § 2 derogation can apply.","evidenceIds":["e21","e20"]},{"text":"Categories I to IV are defined in VLAREL art. 40/1, 1°, by art. 3(2) of Implementing Regulation (EU) 2015/2067. Implementing Regulation (EU) 2024/2215 repealed that regulation and reads references to it under its correlation table (art. 11). Holders of category I to IV certificates may keep using them only under the upgrade conditions of its art. 10.","evidenceIds":["e22","e23","e24","e25","e26"]}],"exceptions":[{"text":"Art. 33, § 2 (wording from 1 January 2011): the requirements on the use of equipment and material, here art. 53/7, 6°, and annex 21, do not apply to service providers established in another member state of the European Economic Area or in another Belgian region, provided the good quality of the tasks to be performed is not compromised.","evidenceIds":["e20"]}],"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]},{"text":"Annex 21 is quoted in its wording from 1 October 2019.","evidenceIds":["e19"]}],"quantities":[{"text":"Leak detector: detection sensitivity of at least 5 g/year.","evidenceIds":["e10"]},{"text":"Scale: reading accuracy of at least 0.01 kg for cylinders holding less than 30 kg of refrigerant, at least 0.1 kg for cylinders holding 30 kg or more, and at least 0.3% of the refrigerant content for cylinders holding 300 kg or more.","evidenceIds":["e9"]},{"text":"Recovery unit: 0.5 bar absolute after transfer.","evidenceIds":["e7"]}],"limitations":["The categories per item are read from the 'X' columns of the archived plain-text table, which leaves out empty cells at the end of a row. On 23 December 2026 the columns were compared with the HTML table of annex 21 in the Codex Vlaanderen open data (document 1019973, article version 1387539): all 13 rows were the same. That HTML copy is not archived and is not evidence here.","Annex 21 only says 'cat. I' to 'cat. IV'; they are read as the technician's certificate categories I to IV of VLAREL arts. 6, 2°, e), and 40/1, 1°, which defines them by art. 3(2) of Implementing Regulation (EU) 2015/2067. Annex 21 does not mention the new certificate types; the minimum equipment for a technician who holds only a new-type certificate is UNKNOWN.","Art. 33, § 2, does not say who judges whether the good quality of the tasks is compromised, or how; that is UNKNOWN. It is read as covering art. 53/7, 6°, because that point is one of the special use requirements and prescribes the equipment to be available during the work.","Point 6° does not say how often measuring equipment must be calibrated; that is UNKNOWN.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7; states only the equipment duty of art. 53/7, 6°, with annex 21.","LR5 improvement 2026-12-23: added the art. 33, § 2 derogation and the effect of Implementing Regulation (EU) 2024/2215 on the certificate categories.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the equipment duty of art. 53/7, 6°, with annex 21."}]}
```

## lk-b06e7bf8-f75c-4a49-929a-26e0d360a567

- inputSha256: `a720db20b0d36c78819768233132edbd5a127433bc86a605341464876878fe4d`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (context), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b06e7bf8-f75c-4a49-929a-26e0d360a567","kind":"obligation","title":"Labour Act art. 35, § 4: an employer in the distribution and related sectors that plans, for economic reasons, to change the existing night premiums refers the plan to the joint committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"An employer in the distribution sector or related sectors, including e-commerce, that intends for economic reasons to change the existing premiums and benefits of workers who started before 1 June 2026.","evidenceIds":["e1","e2"]},"action":{"text":"Refers the matter to the joint committee, so that the committee can test the planned changes against the sector agreements and make recommendations to support the social dialogue in the undertaking.","evidenceIds":["e1"]},"conditions":[{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e6"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report or advice in 2027 (§ 6); no such decree is archived.","Art. 35 sets no time limit, form or sanction for the referral in the passage read.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the duty to refer planned changes to the joint committee (art. 35, § 4, second sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the duty to refer planned changes to the joint committee (art. 35, § 4, second sentence)."}]}
```

## lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988

- inputSha256: `e310b6440dc9c5485383e36acf02182cc0f6b55829cdf0ed318cecb6c84ec792`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-d625ce3f9b0ea9628688c485 (context), flemish-enforcement-framework-decree-2023/p-85fe6779ec4eab71a7ce8efb (cited), flemish-enforcement-framework-decree-2023/p-a836f2c096ebf9638cc463da (context), flemish-enforcement-framework-decree-2023/p-fa7723ef1ea9db8565432c76 (context), flemish-enforcement-framework-decree-2023/p-1417ddfc7bfa27768abb48a8 (cited), flemish-enforcement-framework-decree-2023/p-bf42ff51af49705fb805ac38 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988","kind":"prohibition","title":"Flemish enforcement decree arts. 65 § 4 and 104, third paragraph: disregarding an administrative security decision of general scope is punished with an administrative fine of EUR 100 to 10,000","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-85fe6779ec4eab71a7ce8efb","quote":"De miskenning van een bestuurlijke beveiligingsbeslissing met algemene strekking wordt ten aanzien van personen die niet in die beveiligingsbeslissing worden geïdentificeerd, gesanctioneerd met de sanctie, vermeld in artikel 104, derde lid, onverminderd de mogelijkheid tot toepassing van bestuursdwang, maar met uitsluiting van de dwangsom."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-85fe6779ec4eab71a7ce8efb","quote":"Hetzelfde geldt voor de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, wanneer hen geen dwangsom werd opgelegd of zolang de hen opgelegde dwangsom niet kan verbeuren met toepassing van artikel 70, § 4."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Persons who are not identified in the security decision; also individually identified addressees on whom no penalty payment was imposed, or as long as the penalty payment imposed on them cannot be forfeited (art. 65 § 4, second paragraph).","evidenceIds":["e1","e2"]},"action":{"text":"Disregarding an administrative security decision of general scope is sanctioned with the administrative fine of art. 104, third paragraph.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e4"]}],"exceptions":[{"text":"For these persons a penalty payment (dwangsom) is excluded; administrative coercion remains possible.","evidenceIds":["e1"]}],"quantities":[{"text":"Administrative fine of EUR 100 to 10,000.","evidenceIds":["e3"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The third paragraph reads the same in the versions before and from 8 September 2026.","Split on 23 December 2026 from lk-346b55f3-7e10-4449-9834-6ef55c25bb11; this record states only disregarding a general security decision (art. 104, third paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-346b55f3-7e10-4449-9834-6ef55c25bb11","evidenceIds":["e1"],"note":"Atomic successor: disregarding a general security decision (art. 104, third paragraph)."}]}
```

## lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882

- inputSha256: `b92ceadc7ec5125b7a35f33335e50df3d67eca9aa278782d53759fc7524698f5`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-amendment-2024-04-26/p-cff6e523b84a916ed8bdb3dd (context), flemish-foreign-workers-amendment-2024-04-26/p-94695c74fea9c5629d42f6c6 (cited), flemish-foreign-workers-amendment-2024-04-26/p-e17a667ea6a931b334f1d51f (context), flemish-social-supervision-amendment-decree-2023-10-27/p-8095ef04504b79054e1ff000 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-4850a00d0dfa9caa77eaaab2 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-386eb0535ffd1a70e846ea91 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-7cced9f068becbbf3c6c634d (context), flemish-social-supervision-amendment-decree-2023-10-27/p-466ae65c68eba9c12bcd3c72 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-548b2ce54fac4d2c47aa8152 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-4cb7e19a25de7e73d296a709 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-9bd465e8d6ac9df0f73e5c74 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f55da3ffd7c936379c4113ff (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (cited), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (cited), flemish-foreign-workers-amendment-2024-12-20/p-dd93c4d1190dfdc98c4752b3 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (context), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (cited), foreign-workers-act-1999/p-5a3b1dfa4c688a1d5462a504 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882","kind":"deadline","title":"Entry into force of the Flemish due-diligence duty: 1 January 2026 after the decree of 20 December 2024 postponed the 1 January 2025 of the decree of 26 April 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-94695c74fea9c5629d42f6c6","versionId":"1504348","versionStart":"2026-01-01","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2026:"},{"id":"e2","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-94695c74fea9c5629d42f6c6","versionId":"1504348","versionStart":"2026-01-01","quote":"1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers"},{"id":"e3","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-4850a00d0dfa9caa77eaaab2","quote":"Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt."},{"id":"e4","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-466ae65c68eba9c12bcd3c72","quote":"Besluit Vlaamse Regering van 26-04-2024 gepubliceerd op 04-06-2024"},{"id":"e6","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-9bd465e8d6ac9df0f73e5c74","quote":"Les textes réglementaires suivants entrent en vigueur le 1er janvier 2025"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023"},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-2c7a94324071413467302c5e","versionId":"1521433","versionStart":"2024-12-31","quote":"Dit besluit treedt in werking op 31 december 2024."},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-4772b98c8efc917e6930d370","versionId":"1521431","quote":"wordt uitgesteld naar 1 januari 2026"},{"id":"e12","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten"},{"id":"e13","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend"},{"id":"e14","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e15","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e16","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>"}],"actor":{"text":"Contractors and intermediate contractors in a chain (Act of 30 April 1999, Flemish art. 12/4 as amended by art. 6 of the decree of 27 October 2023) and, from the same 1 January 2026, principals (opdrachtgevers), added by art. 3 of the decree of 27 June 2025.","evidenceIds":["e2","e12","e15"]},"action":{"text":"The amended art. 12/4 (written statement plus due diligence, request and report) and the art. 8, 2° amendment enter into force on the date the Flemish Government set in art. 2 of its decree of 26 April 2024: originally 1 January 2025, replaced by 1 January 2026 by the decree of 20 December 2024 before that date arrived.","evidenceIds":["e6","e9","e10","e1"]},"conditions":[{"text":"The decree of 27 October 2023, art. 15, leaves the entry into force of arts. 6, 8, 2° and 14 to the Flemish Government; the Vlaamse Codex record names the government decree of 26 April 2024 (published 4 June 2024) for arts. 6 and 8.","evidenceIds":["e3","e4"]},{"text":"In the wording that applies from 1 January 2026 the due diligence is required where the direct contractor or subcontractor belongs to the risk sectors; since 19 July 2026 (decree of 19 June 2026, art. 2) the text refers to risk sectors or risk activities, which the Flemish Government determines.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"Art. 12/4, § 1 does not apply to a principal who is a natural person and uses a contractor only for private purposes.","evidenceIds":["e13","e15"]}],"timing":[{"text":"Originally 1 January 2025 under art. 2, 1° of the decree of 26 April 2024 as published in the Gazette of 4 June 2024 (Dutch and French).","evidenceIds":["e6","e7","e8"]},{"text":"Postponed to 1 January 2026 by art. 1 of the decree of 20 December 2024, in force 31 December 2024, because the reporting application would not be operational on 1 January 2025; the Vlaamse Codex shows the amended art. 2 from 1 January 2026.","evidenceIds":["e9","e10","e11","e1","e2"]},{"text":"Art. 12/4 was amended again by art. 3 of the decree of 27 June 2025, in force on 1 January 2026, the same day as the amendment of 2023. The wording of 2023, addressed to contractors only, therefore never applied unchanged.","evidenceIds":["e15"]}],"limitations":["Research package rq-86d1d8da2fa8068fd8c5cd4c953a9e5f; Flemish government decree of 26 April 2024, art. 2 (version 1504348), read with the decree of 27 October 2023 (Vlaamse Codex HTML), art. 15 and its amendment record, and Justel's consolidated Act of 30 April 1999.","Two archived texts give 1 January 2025: art. 2 of the government decree of 26 April 2024 as first published (Gazette of 4 June 2024) and Justel's note to the consolidated Act for art. 6 of the decree of 27 October 2023. That date never took effect: art. 1 of the decree of 20 December 2024 (Gazette of 10 January 2025), in force 31 December 2024, replaced 2025 by 2026. The date is 1 January 2026; Justel's note does not show the postponement.","The wording quoted for the principal and the risk sectors comes from the version of art. 12/4 that the archived consolidation prints under the heading 'Toekomstig recht'. The decrees of 27 June 2025 and 19 June 2026 were read only through that consolidation.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-social-supervision-amendment-decree-2023-10-27 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the principal, the exclusion for private purposes and the risk sectors were added from the wording in force on 1 January 2026; superseded remarks on the date were replaced by the settled explanation."]}
```

## lk-db838fb0-2e22-4568-9299-9f87b45c3612

- inputSha256: `6a2cc2b42a2ebeadd269fc3ffadcb2e6894ee66a8bda4b3df872563098ca115d`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-a52a327e2e055e740903b4bb (context), flemish-enforcement-framework-decree-2023/p-4afd6041582b60248bdea64e (cited), flemish-enforcement-framework-decree-2023/p-f744e31c03d8860b622c3226 (cited), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-50f3a7d49dc7727cdbf7cc31 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db838fb0-2e22-4568-9299-9f87b45c3612","kind":"obligation","title":"Flemish enforcement decree art. 85 § 1: summonses seeking public restoration measures with direct impact on real estate are transcribed on pain of inadmissibility; notifications and settlements within sixty days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"1° kennisgevingen als vermeld in artikel 53 en 57;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"2° herstelschikkingen."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-f744e31c03d8860b622c3226","quote":"[1 3° leiden tot het gedogen van een aan een onroerend goed verbonden onregelmatigheid in de zin van artikel 70, § 7]1."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-f744e31c03d8860b622c3226","quote":"(1)<DVR 2026-06-05/07, art. 83, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81."},{"id":"e12","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister."}],"actor":{"text":"Not named in the text; it concerns whoever brings the claim, and the restoration authority for notifications and settlements.","evidenceIds":["e1","e2"]},"action":{"text":"Summonses and other documents starting proceedings that seek public restoration measures with direct impact on specific real estate, or on real rights in it, are transcribed under art. 84 of the Mortgage Act of 16 December 1851, on pain of inadmissibility. Notifications under arts. 53 and 57 and restoration settlements with such impact are transcribed too.","evidenceIds":["e3","e1","e2","e4","e5"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e6"]},{"text":"Direct impact means that the intended or imposed measures require works that in principle need a permit or authorisation under Flemish regulation, or require stopping or changing an activity tied to the property that in principle needs one; from 8 September 2026 also that they lead to tolerating an irregularity tied to the property within the meaning of art. 70 § 7.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Transcription is not required if the document is already in the register of measures of art. 81. The duty of the notary to draw up a separate deed (§ 4) then remains.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Notifications and settlements: within sixty days of their date.","evidenceIds":["e2"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The actor for the transcription is an inference; the text is passive.","Split on 23 December 2026 from lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f; this record states only transcription in the mortgage register (art. 85 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f","evidenceIds":["e3"],"note":"Atomic successor: transcription in the mortgage register (art. 85 § 1)."}]}
```

## lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e

- inputSha256: `8be786c93ad44e4f50fe0d0b1ef286197f74f7963cbad2a3cddb65f7b9b13d44`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (cited), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (cited), joint-committees-royal-decree-1978-07-05/p-13e62444c095453b7a842f99 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e","kind":"definition","title":"Joint Committee for white-collar staff of the chemical industry (royal decree of 5 July 1978, art. 1, § 2, 2): undertakings that make, process, pack, trade or distribute chemical products, medicines excluded, or make and process synthetic products","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden."},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-7261c85e9c68e6560900f98c","quote":"_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"geneesmiddelen voor mens of dier uitgesloten"}],"actor":{"text":"Employees who mainly do intellectual work, and their employers.","evidenceIds":["e1"]},"action":{"text":"Fall under this committee where the undertaking, for its own account or for third parties, makes, processes, works, packs, trades or distributes chemical products, or makes synthetic products and processes them when no technique or skill proper to another branch is needed; related design offices are included.","evidenceIds":["e2"]},"conditions":[{"text":"The text lists sectors as examples; they include products for the construction industry, such as paint, varnish and sealants.","evidenceIds":["e3"]}],"exceptions":[{"text":"Undertakings under the Joint Committee for large retail businesses, for department stores, or for food businesses with many branches.","evidenceIds":["e4"]},{"text":"Medicines for humans or animals.","evidenceIds":["e5"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Amendments after the archived consolidation (updated to 17 March 2015) are not verified, so current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The definition excludes medicines for humans or animals, yet the example list (p-7261c85e9c68e6560900f98c) still names the production of medicines; the text does not reconcile the two and this record does not resolve it.","The manual-worker chemical committee (art. 1, § 1, 2) has other exclusions: undertakings under the committees for pharmacies and tarification services and for wholesale distributors of medicines.","Split on 23 December 2026 from lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d; this record states only the scope of the committee for white-collar staff of the chemical industry.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d","evidenceIds":["e2"],"note":"Atomic successor: the scope of the committee for white-collar staff of the chemical industry."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Inhoudstafel
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (context by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567)

```text
Art. 35.[1 § 1. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
§ 2. In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur. Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur. Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026.
§ 3. Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties.
§ 4. Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing. De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming.
§ 5. Voor de toepassing van dit artikel, wordt begrepen onder:
1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2. Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;
2° distributiesector en aanverwante sectoren, met inbegrip van de elektronische handel:
a) de ondernemingen die, cumulatief:
1° al naargelang het geval, onder de bevoegdheid vallen van:
- het aanvullend paritair comité voor de werklieden;
- het paritair comité voor de handel in voedingswaren;
- het paritair subcomité voor de houthandel;
- het paritair comité voor de handel in brandstoffen;
- het paritair subcomité voor het wegvervoer en de logistiek voor rekening van derden;
- het paritair subcomité voor de elektriciens: installatie en distributie;
- het paritair subcomité voor de metaalhandel;
- het aanvullend paritair comité voor de bedienden;
- het paritair comité voor de zelfstandige kleinhandel;
- het paritair comité voor de bedienden uit de kleinhandel in voedingswaren;
- het paritair subcomité voor de middelgrote levens- middelenbedrijven;
```

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567)

```text
- het paritair comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
- het paritair comité voor de grote kleinhandelszaken;
- het paritair comité voor de warenhuizen, en die
2° al naargelang het geval, een van de volgende activiteiten uitoefenen:
- de kleinhandel.
Onder kleinhandel wordt verstaan: het gewoonlijk produceren of aankopen en doorverkopen van goederen onder eigen naam en voor eigen rekening aan consumenten, aan particulieren en, behalve voor wat de dagbladhandelaars, nachtwinkels en winkels in tankstations betreft, op voorwaarde dat dit geheel of gedeeltelijk online gebeurt;
- de groothandel.
Onder groothandel wordt verstaan: de aankoop en de verkoop van goederen, hetzij aan handelaars die de goederen op hun beurt gaan doorverkopen, hetzij aan beroepsgebruikers, zijnde aan natuurlijke personen of rechtspersonen die deze goederen gaan gebruiken in het kader van hun beroep, voor de uitoefening van hun activiteit;
- de logistieke activiteiten voor rekening van derden.
Onder logistieke activiteiten wordt verstaan: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten in de verschillende stadia van hun economische cyclus, zonder dat er nieuwe halfafgewerkte of afgewerkte grondstoffen, goederen of producten worden voortgebracht;
- de elektronische handel.
Onder elektronische handel wordt verstaan: de handel die behoort tot de klein- en groothandel en die verloopt via het internet;
a) bpost.
§ 6. Vanaf 1 april 2027, maar uiterlijk op 30 september 2027, bezorgen de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad op eigen initiatief een evaluatierapport aan de minister van Werk over de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°. Na ontvangst van een dergelijk evaluatierapport kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, deze definitie wijzigen.
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan]1.
----------
(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 2. [1 Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4.]1
----------
(1)<W 2026-05-18/10, art. 13, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (context by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### joint-committees-royal-decree-1978-07-05 p-4fce7332db1b891ec9638fa3 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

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
Dossiernummer : 1978070501
Naar boven
Naar boven
```

### joint-committees-royal-decree-1978-07-05 p-099029947e73c2df4240957d (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Titel
1978070501
5 JULI 1978. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 02-07-1981 en tekstbijwerking tot 17-03-2015)
Publicatie: 28 juli 1978
Nummer: 1978070501
bladzijde: 8608
Dossiernummer: 1978-07-05/01
Inwerkingtreding : 7 augustus 1978
12 gearchiveerde versies
7 uitvoeringbesluiten
```

### joint-committees-royal-decree-1978-07-05 p-330d24306aef1e574e5d64db (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Inhoudstafel
```

### joint-committees-royal-decree-1978-07-05 p-99f071de0f1f3e4e2a77b531 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Tekst
```

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers, waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :
1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :
de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden (en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten voor rekening van ondernemingen die vallen onder de bevoegdheid van het Paritair Comité voor de metaal-, machine- en elektrische bouw of voor rekening van in het buitenland gevestigde ondernemingen die behoren tot de bedrijfstakken van de vervaardiging van producten van metaal, van machines, apparaten of werktuigen, van elektrische of elektronische apparaten of instrumenten of van transportmiddelen) (wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit). <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>
(In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten.) <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
- ijzer- en staalvormgieterijen;
- draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
- smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
- plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metale ondermatrassen en matrassen;
(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;) <KB 1982-05-10/02, art. 1, 003>
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammateriaal;
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriéele fabricages van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriëele technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken , lichte machinebouw;
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### joint-committees-royal-decree-1978-07-05 p-cd252bf94ee90b30bcd5f586 (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [1 wapens en munitie]1;
_ studiebureaus betreffende voornoemde bedrijfssectors.
(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;
- het uitvoeren van allerlei hijswerken.) <KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>
(2. Paritair Comité voor de scheikundige nijverheid te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de apotheken en de tarificatiediensten of onder het Paritair Comité voor de groothandelaars-verdelers in geneesmiddelen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.) <KB 1981-06-05/02, art. 1, 002>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle chemische produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische chemie : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie, elektrothermie;
_ organische chemie en petrochemie;
_ produktie, synthese, biosynthese, cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde, met inbegrip van de produktie tegen maakloon en de verpakking;
```

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204, lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ produktie van pesticiden, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten, verglaasde brandverf;
_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences, additieprodukten voor de menselijke voeding en voor het veevoeder, voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwater, kosmetische produkten, produkten voor de hygiëne en toiletprodukten, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen, kleefmiddelen;
_ kruit, springstoffen, vuurwerk, met inbegrip van de bijbenodigdheden, lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen, met inbegrip van de cellulosederivaten, doch met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden, zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en de verontreiniging;
```

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART. 54. (vanaf 2022-11-26)
```

### flemish-vlarel-2010 p-f7f08c3ed3758e785c6f3f9b (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
4) energetische aspecten van koeltechniek:
- invloed van verschillende parameters;
- met betrekking tot de verschillende onderdelen van een koelinstallatie;
- met betrekking tot de werking en regeling van een koelinstallatie;
- energiebesparing bij koelinstallaties;
- soorten koelafgiftesystemen en hun invloed op het energieverbruik;
- met betrekking tot directe en indirecte koelsystemen;
- met betrekking tot warmtepompen;
5) soorten, opbouw, werking en regeling van luchtbehandelingssystemen en hun invloed op het energieverbruik;
6) warmteafgiftesystemen: soorten warmteafgiftesystemen en hun invloed op het energieverbruik;
c) module 3: het correct uitvoeren van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM.
2° De bijscholing met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 6 uren. De bijscholing bestaat uit een herhaling van de belangrijkste aspecten, vermeld in punt 1°, rekening houdend met de evolutie van de regelgeving en de technieken, en eventuele wijzigingen in de uitvoering van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel Il van het VLAREM.
BIJLAGE 16. (vanaf 2019-10-01)
Inhoud van de algemene opleiding en bijscholing, vermeld in artikel 25/3, 1°, b), en artikel 53/6, 2° en 3°
De programma's van de algemene opleiding en bijscholing beantwoorden ten minste aan de volgende voorwaarden:
1° ze zijn zo opgevat dat ze de kandidaat in staat stellen de nodige kennis en bekwaamheid te verwerven voor het vervullen van het geheel van de decretale en reglementaire taken;
2° ze omvatten ten minste:
- 16 uur theoretisch onderricht en 8 uur praktisch onderricht voor de algemene opleiding;
- 4 uur theoretisch onderricht en 4 uur praktisch onderricht voor een bijscholing.
In de algemene opleiding komen, als dat relevant is, de volgende onderwerpen aan bod:
```

### flemish-vlarel-2010 p-16e9d3ca9cba3292df37f583 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
1° wetgeving:
a) titel Il van het VLAREM met betrekking tot de werken, vermeld in artikel 6, 7°, a), van het VLAREL;
b) het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en de uitvoeringsbesluiten ervan met betrekking tot de werken, vermeld in artikel 6, 7°, a) van het VLAREL;
c) VLAREL met betrekking tot boorbedrijven;
2° de verschillende boortechnieken;
3° de bediening en werking van de machines;
4° (hydro)geologie;
5° geotechniek;
6° de monsternames;
7° de afwerking van pomp- en peilputten en boringen;
8° het buiten gebruik stellen van pomp- en peilputten en boringen;
9° het boorverslag;
10° informatiebronnen.
De bijscholing bestaat uit een herhaling van de belangrijkste aspecten van de algemene opleiding, rekening houdend met de evolutie van de regelgeving en de technieken, en de disciplines waarvoor het boorbedrijf erkend is.
BIJLAGE 21 (vanaf 2019-10-01)
Minimale technische uitrusting als vermeld in artikel 53/7, 6°
| cat. I | cat. II | cat. III | cat. IV
manifold met soepele verbindingen | X | X | X
recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X
koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X
```

### flemish-vlarel-2010 p-ee93d5869b05ba42c4aeac54 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
tweetrapsvacuümpomp | X | X
weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X
vacuümmeter | X | X
elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X
zeepoplossing of een vergelijkbaar product | X | X
cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X
digitale thermometer met contactsonde of infraroodthermometer | X | X
hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X
elektrische multimeter | X | X
ampèremeter | X | X
BIJLAGE 24 (vanaf 2019-10-01)
Bijlage 24. Lijst met minimumgegevens van het certificaat als vermeld in artikel 53/9, 3°
1° de naam, het adres, het telefoonnummer en het e-mailadres van de keuringsinstelling;
2° het erkenningsnummer dat is toegekend door de Vlaamse overheid aan de keuringsinstelling;
3° het logo van de keuringsinstelling;
4° de naam van het koeltechnisch bedrijf;
5° de rechtsvorm van het bedrijf;
6° het adres van de maatschappelijke zetel van het bedrijf;
7° de voor- en achternaam en de handtekening van de directeur van de keuringsinstelling;
8° het certificaat- en erkenningsnummer die toegekend worden aan het bedrijf en de aanvangsdatum van de erkenning;
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
9° de activiteiten die de houder mag verrichten.
```

### flemish-vlarel-2010 p-fb4a33de1209b7572b17229a (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 1. Het gebruik van de erkenning, met inbegrip van de erkenning van rechtswege, is onderworpen aan de naleving van de algemene en bijzondere gebruikseisen.
```

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit, vermeld in artikel 6, 3°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 19.
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° milieucoördinator als vermeld in artikel 6, 3°, a), van dit besluit: de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 18 van dit besluit.
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon, vermeld in het eerste lid, 15°, legt zijn getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste, het tweede of overgangsniveau voor aan de bevoegde afdeling, bij melding van het gebruik van de erkenning.
```

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-973ef77545704b99a006f985 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 10. De erkende natuurlijke persoon toont op verzoek van de klant een geldig identiteitsbewijs.
```

### flemish-vlarel-2010 p-c2e52a9041e9e6698f0693f9 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART 40/1. (vanaf 2022-11-26)
De erkende koeltechnicus, vermeld in artikel 6, 2°, e) :
1° die in het bezit is van een certificaat van categorie I, II, III of IV mag de volgende werkzaamheden uitvoeren aan stationaire koelinstallaties of warmtepompen met zowel gefluoreerde broeikasgassen als ozonlaagafbrekende stoffen of aan koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten :
a) in geval van categorie I : de werkzaamheden, vermeld in artikel 3, lid 2, a), van verordening nr. 2015/2067;
b) in geval van categorie II : de werkzaamheden, vermeld in artikel 3, lid 2, b), van verordening nr. 2015/2067;
c) in geval van categorie III : de werkzaamheden, vermeld in artikel 3, lid 2, c), van verordening nr. 2015/2067;
d) in geval van categorie IV : de werkzaamheden, vermeld in artikel 3, lid 2, d), van verordening nr. 2015/2067;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert ze, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
```

### flemish-vlarel-2010 p-1d38b99ade3ee9fdcc16de03 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
4° slaagt vijfjaarlijks voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen dat aanvaard is door de bevoegde afdeling. Als het certificaat van bekwaamheid als vermeld in artikel 17/1, 2°, of artikel 32, § 2, eerste lid, 7°, b), ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, slaagt hij voor het actualisatie-examen of voor een gelijkwaardig examen vóór hij de erkenning kan gebruiken. De examens die gelijkwaardig worden bevonden, worden gepubliceerd op de website van de bevoegde afdeling;
5° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
6° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
7° beschikt over een vertaling van zijn certificaat van categorie I, II, III of IV naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven;
8° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de koelwagen of koelaanhangwagen die een koeleenheid met gefluoreerde broeikasgassen bevat:
a) bij de initiële installatie of een aanpassing van de koeleenheid waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt:
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid en eveneens in ton CO2-equivalent;
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-fde56b28a1cff9f1f50d0f17 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
Artikel 10
Bestaande certificaten, opfriscursussen of evaluatieprocessen
De lidstaten zorgen ervoor dat de in artikel 10, lid 9, van Verordening (EU) 2024/573 voorgeschreven opfriscursussen of evaluatieprocedures de in bijlage I bij deze verordening vermelde praktische vaardigheden en theoretische kennis van de gecertificeerde natuurlijke personen aantonen. Daartoe zien zij erop toe dat:
a) | houders van certificaten van categorie I en categorie II overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor respectievelijk certificaat A1 en certificaat A2, zoals bedoeld in artikel 3, lid 2, punten a) en b), van deze verordening en zoals vermeld in bijlage I bij deze verordening;
b) | houders van certificaten van categorie III overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat D, zoals bedoeld in artikel 3, lid 2, punt e), van deze verordening en zoals vermeld in bijlage I bij deze verordening;
c) | houders van certificaten van categorie IV overeenkomstig artikel 3, lid 2, van Uitvoeringsverordening (EU) 2015/2067 deze certificaten alleen mogen blijven gebruiken als zij hun kennis en vaardigheden verbeteren tot het niveau dat vereist is voor certificaat E, zoals bedoeld in artikel 3, lid 2, punt f), van deze verordening en zoals vermeld in bijlage I bij deze verordening.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-5d04eb0b383c6b31cff47666 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
Artikel 11
Uitvoeringsverordening (EU) 2015/2067 wordt ingetrokken.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening en worden gelezen volgens de concordantietabel in bijlage II.
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-d4321230bb365cd07d0fc5d8 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 12
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 6 september 2024.
Voor de Commissie
De voorzitter
Ursula VON DER LEYEN
(1) PB L, 2024/573, 20.2.2024, ELI: http://data.europa.eu/eli/reg/2024/573/oj.
(2) Uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat (PB L 301 van 18.11.2015, blz. 28, ELI: http://http://data.europa.eu/eli/reg_impl/2015/2067/oj).
(3) Richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA) (PB L 197 van 24.7.2012, blz. 38, ELI: http://data.europa.eu/eli/dir/2012/19/oj).
BIJLAGE I
Minimumeisen ten aanzien van de vaardigheden en kennis die de evalueringsinstanties moeten testen
1) | Het examen voor elk van de in artikel 3, lid 2, genoemde certificaten omvat het volgende: a) | een theoretische test met een of meer vragen om die vaardigheid of kennis te testen, zoals in de categoriekolommen aangegeven met “T”. In verband met de certificaten A1 en A2 heeft ten minste één vraag betrekking op de specifieke kenmerken van CO2 en ammoniak en heeft ten minste één vraag betrekking op de energie-efficiëntie van apparatuur; in verband met de certificaten B en C heeft ten minste één vraag betrekking op de specifieke kenmerken van koolwaterstoffen; b) | een praktische test waarbij de aanvrager de overeenkomstige taak verricht met de relevante materialen, instrumenten en apparatuur, zoals in de categoriekolommen aangegeven met “P”.
2) | Het examen heeft betrekking op elk van de in de rubrieken 1, 2, 3, 4, 5, 10 en 11 van onderstaande tabel genoemde vaardigheids- en kennisgroepen. Daarnaast omvat het voor de certificaten A1 en A2 de in rubriek 12 van die tabel vermelde vaardigheids- en kennisgroep, voor certificaat B de in rubriek 13 van die tabel vermelde vaardigheids- en kennisgroep en voor certificaat C de in rubriek 14 van die tabel vermelde vaardigheids- en kennisgroep.
3) | Het examen heeft betrekking op ten minste één van de in de rubrieken 6, 7, 8 of 9 van onderstaande tabel genoemde vaardigheids- en kennisgroepen. De kandidaat weet vóór het examen niet in welke van deze vier onderdelen hij/zij zal worden geëxamineerd.
4) | De lidstaten zorgen ervoor dat hun certificerings- en opleidingsprogramma’s in overeenstemming zijn met de toepasselijke normen. | Certificaat VAARDIGHEDEN EN KENNIS | A1 | A2 | B | C | D | E 1 | Wetgeving en elementaire thermodynamica 1.00 | Basiskennis van de toepasselijke EU- en nationale wetgeving, met name de F-gassenverordening, de richtlijn afgedankte elektrische en elektronische apparatuur (AEEA) en de richtlijn ecologisch ontwerp | T | T | T | T | T | T 1.01 | Kennis van de elementaire ISO-standaardeenheden voor temperatuur, druk, massa, dichtheid en energie | T | T | T | T | T | T 1.02 | Begrip van de basistheorie van koelsystemen: elementaire thermodynamica (kernbegrippen, -parameters en -processen zoals oververhitting, hogedrukzijde, compressiewarmte, enthalpie, koelwerking, lagedrukzijde, onderkoeling), eigenschappen en thermodynamische transformaties van koelmiddelen inclusief identificatie van zeotropische mengsels en vloeibare toestanden | T | T | T | T | T | — 1.03 | Gebruik van relevante tabellen en diagrammen en interpretatie ervan in de context van indirecte lekkagecontrole (inclusief controle van de goede werking van het systeem): log (p),h-diagram, verzadigingstabellen voor een koelmiddel, diagram van één compressiekoelkringloop | T | T | T | T | — | T 1.04 | Beschrijving van de functie van de hoofdonderdelen van het systeem (compressor, verdamper, condensor, thermostatische expansieventielen) en de thermodynamische transformaties van het koelmiddel | T | T | T | T | T | — 1.05 | Kennis van de basiswerking van de volgende onderdelen van een koelsysteem en de rol en het belang ervan voor de preventie en identificatie van koelmiddellekkage: a) ventielen (kogelventielen, membranen, bolventielen, ontlastventielen), b) temperatuur- en drukregelaars, c) kijkglazen en vochtindicators, d) ontdooiingsregelaars, e) systeembeschermers, f) meetinstrumenten zoals een manifoldthermometer, g) olieregelsystemen, h) ontvangers, i) vloeistof- en olieafscheiders, rekening houdend met de specifieke kenmerken van de werking met licht ontvlambare of giftige koelmiddelen (koolwaterstoffen of NH3) en onder hoge druk staande koelmiddelen (CO2) | T | T | T | T | — | — 1.06 | Kennis van het specifieke gedrag, de fysieke parameters, de oplossingen, de systemen, afwijkingen van alle alternatieve koelmiddelen in de koelkringloop en van de onderdelen voor het gebruik ervan | T | T | T | T | T | T 1.07 | Kennis van de eigenschappen van koolwaterstoffen, CO2, NH3 en andere niet-gefluoreerde koelmiddelen in vergelijking met koelmiddelen met F-gas | T | T | T | T | T | T 1.08 | Kennis van ontvlambaarheid, vlamverspreiding, beperkingen van de hoeveelheid vulling, maximale personeelsbezetting bij aanwezigheid van HFK’s, H(C)FO’s en koolwaterstoffen | T | T | T | T | T | T 1.09 | Kennis van de druk van CO2, transkritische en subkritische processen, log (p),h-diagram, verzadigingstabellen van CO2, aggregatietoestand van CO2 (vorming van droogijs) | — | — | T | — | — | — 1.10 | Kennis van de toxiciteit van NH3, de verschillen tussen systemen
[... 23192 more characters]
```

### eu-fgas-certification-implementing-regulation-2024-2215 p-6ec293cc9b28631d9ff0d24a (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
Artikel 9
Voorwaarden voor wederzijdse erkenning
1. De wederzijdse erkenning van certificaten tussen de lidstaten geldt alleen voor certificaten die overeenkomstig artikel 4 voor natuurlijke personen en artikel 6 voor rechtspersonen zijn afgegeven voor de in die certificaten vermelde activiteiten.
2. De lidstaten mogen houders van in een andere lidstaat afgegeven certificaten geen evaluatie- of andere beoordelingsprocedures of onevenredige administratieve eisen opleggen met het oog op de erkenning van deze certificaten of met het oog op het in dienst nemen van houders van deze certificaten voor de daarin vermelde activiteiten.
3. De lidstaten mogen houders van een in een andere lidstaat afgegeven certificaat om een vertaling vragen van dat certificaat in een andere officiële taal van de Unie.
```

### flemish-enforcement-framework-decree-2023 p-d625ce3f9b0ea9628688c485 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 64. Een bestuurlijk opgelegde publieke beveiligingsmaatregel kan op elk moment worden opgeheven of gewijzigd door een bevoegde toezichthouder of herstelinstantie van hetzelfde bestuursniveau als de toezichthouder of herstelinstantie die ze heeft opgelegd of bekrachtigd. Een bestuurlijk opgelegde publieke beveiligingsmaatregel wordt onmiddellijk opgeheven of gewijzigd als ze niet langer noodzakelijk of actueel is, of niet langer beantwoordt aan de vereisten, vermeld in artikel 63.
Publieke herstelbeslissingen die regelmatig zijn opgelegd na de tussenkomst van een bestuurlijk beveiligingsbevel, heffen dat bevel op in de mate waarin ze er strijdig mee zijn.
Afdeling 2. - Bestuurlijke beveiligingsprocedure
```

### flemish-enforcement-framework-decree-2023 p-85fe6779ec4eab71a7ce8efb (cited by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 65. § 1. Een beveiligingsmaatregel wordt opgelegd in een bestuurlijke beveiligingsbeslissing, in de vorm van bestuursdwang of een bestuurlijk beveiligingsbevel.
§ 2. Bestuursdwang laat de toezichthouder of de herstelinstantie toe om onmiddellijk tot de uitvoering van de beveiligingsmaatregel over te gaan.
§ 3. In een bestuurlijk beveiligingsbevel wordt aan de adressant van de bestuurlijke beveiligingsbeslissing een termijn toegekend om de opgelegde beveiligingsmaatregel zelf uit te voeren. De overschrijding van die termijn geeft in hoofde van de adressant aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
In afwijking van het eerste lid, moeten bestuurlijke beveiligingsbevelen die een verbod inhouden tot handelen, niet voorzien in een termijn wanneer de spoedeisendheid van de situatie dat vereist. De miskenning van het verbod geeft in hoofde van de adressant aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
Een bestuurlijk beveiligingsbevel waarin tot een dwangsom wordt beslist als vermeld in het eerste lid, vermeldt het bedrag van de dwangsom, en of ze hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding wordt vastgesteld. De dwangsom kan worden verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat ze betrekking kan hebben op de betaling van geldsommen.
§ 4. Dwangsommen kunnen alleen worden opgelegd aan een in de beveiligingsbeslissing individueel geïdentificeerde adressant.
De miskenning van een bestuurlijke beveiligingsbeslissing met algemene strekking wordt ten aanzien van personen die niet in die beveiligingsbeslissing worden geïdentificeerd, gesanctioneerd met de sanctie, vermeld in artikel 104, derde lid, onverminderd de mogelijkheid tot toepassing van bestuursdwang, maar met uitsluiting van de dwangsom. Hetzelfde geldt voor de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, wanneer hen geen dwangsom werd opgelegd of zolang de hen opgelegde dwangsom niet kan verbeuren met toepassing van artikel 70, § 4.
§ 5. Kosten van bestuursdwang worden hoofdelijk verhaald op de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, of, als er geen individueel geïdentificeerde adressanten zijn, op de personen aan wie de noodzaak tot toepassing van bestuursdwang toerekenbaar is.
```

### flemish-enforcement-framework-decree-2023 p-a836f2c096ebf9638cc463da (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 66. Vooraleer beveiligingsmaatregelen op te leggen, kunnen toezichthouders en herstelinstanties raadgevingen en waarschuwingen geven als vermeld in artikel 10, of raadgevingen geven om de dreigende publieke schade te vermijden.
```

### flemish-enforcement-framework-decree-2023 p-fa7723ef1ea9db8565432c76 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 104. Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld in artikel 284 tot en met 288 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
```

### flemish-enforcement-framework-decree-2023 p-1417ddfc7bfa27768abb48a8 (cited by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 104 TOEKOMSTIG RECHT.
Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een [1 straf van niveau 1. In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek bedraagt de maximale geldboete 2.000.000 euro]1.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld [1 artikel 666 en 667]1 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
----------
(1)<DVR 2026-06-05/07, art. 86, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 12. - Slotbepalingen
```

### flemish-enforcement-framework-decree-2023 p-bf42ff51af49705fb805ac38 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 105. § 1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
§ 2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
§ 4. Publieke herstelvorderingen die bij het parket regelmatig zijn ingeleid of bij de rechter aanhangig zijn gemaakt voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden beoordeeld volgens de regels van dit decreet, zonder dat de herstelvordering moet worden hernomen of de motivering ervan moet worden aangepast.
Jurisdictionele beroepen in procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, en die al formeel waren ingesteld voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 5. Voor de toepassing van artikel 9, § 3, sturen toezichthouders die kennis krijgen van een schending van Vlaamse regelgeving waarop dit decreet niet toepassing is, hun administratief verslag naar de Vlaamse inspectiedienst die belast is met de handhaving van de geschonden Vlaamse regelgeving.
```

### flemish-enforcement-framework-decree-2023 p-3ef2416e7e6f31b79f75d3f7 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
----------
(1)<DVR 2026-06-05/07, art. 68, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-0684d32fe3afaa69f10edd69 (cited by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 3. Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet.
In afwijking van het eerste lid zijn artikel 25, 26 en 84 van toepassing op alle Vlaamse regelgeving.
In afwijking van het eerste lid zijn artikel 4, 6 en 77 tot en met 83 van toepassing op Vlaamse regelgeving als de Vlaamse Regering dat bepaalt conform de voorwaarden die de Vlaamse Regering bepaalt.
Dit decreet is niet van toepassing bij de uitoefening van het administratief toezicht, vermeld in artikel 7 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-enforcement-framework-decree-2023 p-c1c60852399454e8235df631 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 4. § 1. Met behoud van de mogelijkheid om afschriften op analoge informatiedragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, § 2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, § 3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
§ 2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid.
§ 3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
```

### flemish-foreign-workers-amendment-2024-04-26 p-cff6e523b84a916ed8bdb3dd (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
In het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, gewijzigd bij de besluiten van de Vlaamse Regering van 27 maart 2020 en 8 januari 2021, wordt een hoofdstuk 11/1, dat bestaat uit artikel 79/1 tot en met 79/2, ingevoegd, dat luidt als volgt:
“Hoofdstuk 11/1. Bepalingen over de gegevens die aangebracht moeten worden bij onderaanneming
Art. 79/1. Om aan te tonen dat de voorwaarde, vermeld in artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, is vervuld, laten de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse onderaannemer:
1° in geval van de dienstverrichting, vermeld in artikel 16, §1, eerste lid, 7°, van dit besluit, of artikel 2, §2, 5°, van het besluit van de Vlaamse Regering van 17 december 2021 tot uitvoering van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen:
a) het bewijs van een geldig paspoort of een daarmee gelijkgestelde reistitel van alle onderdanen van derde landen die worden tewerkgesteld door de rechtstreekse onderaannemer of die zelfstandige beroepsactiviteiten uitoefenen in opdracht van de rechtstreekse onderaannemer. Als de rechtstreekse onderaannemer een natuurlijke persoon betreft die onderdaan is van een derde land, wordt ook een bewijs van zijn geldige paspoort of een daarmee gelijkgestelde reistitel aangebracht;
b) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;
c) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;
d) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;
2° in geval van de tewerkstelling van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is met toepassing van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan, worden de volgende gegevens aangebracht door de rechtstreekse onderaannemer:
a) het gegeven, vermeld in punt 1°, a);
b) het bewijs van het wettig verblijf;
c) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;
d) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen als vermeld in het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
In het geval het document, vermeld in punt 1°, d), niet aanwezig is bij de aanvang van de dienstverrichting, vermeld in het eerste lid, punt 1°, volstaat het dat het ontvangstbewijs van de aanvraag van voormeld document aangebracht wordt door de rechtstreekse onderaannemer.
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie, vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°, a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, §2, 1° en 2° van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26 p-94695c74fea9c5629d42f6c6 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
De volgende regelgevende teksten treden in werking op 1 januari 2026:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26 p-e17a667ea6a931b334f1d51f (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-8095ef04504b79054e1ff000 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 14. In artikel 3 van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, gewijzigd bij de decreten van 13 juli 2012 en 29 maart 2019, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° werknemer:
a) de natuurlijke persoon die een beroepsactiviteit uitoefent of wil uitoefenen onder het gezag van een werkgever. Met werknemer worden zowel werkzoekende als zelfstandige gelijkgesteld;
b) de jonge au pair;";
2° er wordt een punt 14° toegevoegd, dat luidt als volgt:
"14° jonge au pair: de Unieburger, vermeld in artikel 2, 5, van verordening (EU) 2016/399 van het Europees Parlement en de Raad van 9 maart 2016 betreffende een Uniecode voor de overschrijding van de grenzen door personen (Schengengrenscode), of de onderdaan van een derde land, vermeld in artikel 2, 6, van de voormelde verordening (EU) 2016/399, die tijdelijk in een gastgezin wordt opgenomen waar hij kost en inwoning geniet in ruil voor lichte dagdagelijkse huishoudelijke taken, om zijn taalkennis te vervolmaken en zijn algemene ontwikkeling te verruimen door een betere kennis van het land door deel te nemen aan het gezinsleven van het gastgezin.".
HOOFDSTUK 6. - Slotbepaling
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-4850a00d0dfa9caa77eaaab2 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-386eb0535ffd1a70e846ea91 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Artikel 7 treedt in werking op 1 januari 2024.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-7cced9f068becbbf3c6c634d (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Aanhef
Het VLAAMS PARLEMENT heeft aangenomen en Wij, REGERING, bekrachtigen hetgeen volgt:
Decreet tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-466ae65c68eba9c12bcd3c72 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Wijziging(en)
INWERKINGTREDING DOOR
Besluit Vlaamse Regering van 26-04-2024 gepubliceerd op 04-06-2024
BETROKKEN ART. : 6; 8
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-548b2ce54fac4d2c47aa8152 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Links
https://www.ejustice.just.fgov.be/eli/decreet/2023/10/27/2023047351/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-4cb7e19a25de7e73d296a709 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 79/2. L’entrepreneur et l’entrepreneur intermédiaire vérifient que les données visées à l’article 79/1, sont
présentes dans l’application prévue à cet effet.
70072 BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE
L’entrepreneur et l’entrepreneur intermédiaire demandent à leur sous-traitant direct les données visées à
l’article 79/1, pour lesquelles l’application visée à l’alinéa 1er, ne prévoit pas la possibilité de vérifier leur présence, et
vérifient leur présence. L’entrepreneur et l’entrepreneur intermédiaire tiennent les données précitées à la disposition
des services d’inspection sociale.
L’alinéa 2 ne s’applique pas aux données visées à l’article 79/1, alinéa 1er, 1°, a) et 2°, a). L’entrepreneur et
l’entrepreneur intermédiaire ne doivent vérifier la présence de ces données que si la possibilité de procéder à cette
vérification est prévue par l’application visée à l’alinéa 1er.
L’entrepreneur et l’entrepreneur intermédiaire peuvent se faire assister pour les tâches visées à l’alinéa 1er, par un
prestataire de services sociaux ou un secrétariat social agréé tels que visés à l’article 31ter, § 2, 1° et 2°, de la loi du
29 juin 1981 établissant les principes généraux de la sécurité sociale des travailleurs salariés. ».
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-9bd465e8d6ac9df0f73e5c74 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 2. Les textes réglementaires suivants entrent en vigueur le 1er janvier 2025 :
1° les articles 6 et 8, 2°, du décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des
travailleurs étrangers, le décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décem-
bre 2017 portant une prime pour stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du
10 décembre 2010 relatif au placement privé ;
2° le présent arrêté.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f55da3ffd7c936379c4113ff (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 3. Le ministre flamand qui a l’emploi dans ses attributions est chargé de l’exécution du présent arrêté.
Bruxelles, le 26 avril 2024.
Le ministre-président du Gouvernement flamand,
J. JAMBON
Le ministre flamand de l’Économie, de l’Innovation, de l’Emploi, de l’Économie sociale et de l’Agriculture,
J. BROUNS
*
VLAAMSE OVERHEID
Werk, Economie, Wetenschap, Innovatie, Landbouw en Sociale Economie
[C − 2024/005065]
19 APRIL 2024. — Ministerieel besluit tot wijziging van het ministerieel besluit van 23 december 2015 tot uitvoering
van diverse bepalingen van het besluit van de Vlaamse Regering van 26 april 2013 houdende vaststelling en
organisatie van de indeling van geslachte runderen en van geslachte varkens
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 28 juni 2013 betreffende het landbouw- en visserijbeleid, artikel 4, 1°, vervangen bij het decreet
van 26 april 2019, 2°, a) en b), en 8°;
- het besluit van de Vlaamse Regering van 26 april 2013 houdende vaststelling en organisatie van de indeling van
geslachte runderen en van geslachte varkens, artikel 47, § 2, derde lid, artikel 48, tweede lid, artikel 51, § 2, § 5, vierde
lid, en § 6, vijfde lid, ingevoegd bij het besluit van de Vlaamse Regering van 18 oktober 2019, en artikel 58, § 2, gewijzigd
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-foreign-workers-amendment-2024-12-20 p-dd93c4d1190dfdc98c4752b3 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten de aannemer en de intermediaire aannemer de volgende categorie�n van gegevens aanbrengen door de rechtstreekse onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882; excerpt; retrieve the complete passage with source.passages)

```text
[... 1716 characters before]
se onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2� de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1� [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorie�n van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit
[... 70 characters after]
```

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882; excerpt; retrieve the complete passage with source.passages)

```text
[... 986 characters before]
roepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden.]4
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, � 1, en artikel 12/2 van deze wet, en in artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### foreign-workers-act-1999 p-5a3b1dfa4c688a1d5462a504 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 12/5_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van ��n maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van ��n maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### flemish-enforcement-framework-decree-2023 p-a52a327e2e055e740903b4bb (context by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 84. § 1. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving neemt alle rechtspraak over de handhaving van Vlaamse regelgeving, met inbegrip van de beslissingen die het met toepassing van paragraaf 2 heeft ontvangen, op in een elektronische databank, die via het internet vrij raadpleegbaar is. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving is voor deze databank de verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming.
De arrestendatabank biedt een inzicht in de rechterlijke beoordeling van concrete acties van toezicht, opsporing, vervolging, sanctionering, beveiliging en herstel op grond van Vlaamse regelgeving, zowel voor het verleden als het heden.
De beslissingen, vermeld in het eerste lid, kunnen persoonsgegevens bevatten met betrekking tot vervolgde personen, getuigen, magistraten, deskundigen, toezichthouders of andere vaststellers, beboetingsinstanties, herstelinstanties, houders van zakelijke rechten en burgerlijke of tussenkomende partijen.
De beslissingen, vermeld in het eerste lid, worden bekendgemaakt volgens de regels die van toepassing zijn op het rechtscollege dat ze heeft gewezen. Als de voormelde regels ontbreken, worden de beslissingen, vermeld in het eerste lid geanonimiseerd, tenzij hierdoor het doel, vermeld in het tweede lid, niet kan worden bereikt. In dat laatste geval worden gepseudonimiseerde gegevens gebruikt, of, wanneer ook dit niet volstaat, niet-gepseudonimiseerde gegevens.
§ 2. De griffies van de hoven en rechtbanken bezorgen alle beslissingen op strafgebied die gegrond zijn op strafbaarstellingen in Vlaamse regelgeving aan de entiteit, vermeld in paragraaf 1.
De entiteit, vermeld in paragraaf 1, bezorgt de ontvangen beslissingen onmiddellijk aan de bevoegde administratie, die oordeelt of er burgerlijke of administratieve gevolgen aan moeten worden verbonden.
De entiteit, vermeld in paragraaf 1, houdt alleen de volgende gegevens bij over de ontvangen beslissingen:
1° de datum van ontvangst;
2° het rolnummer;
3° de datum van de beslissing;
4° de naam van het rechtscollege;
5° de datum waarop de eindbeslissing is bezorgd aan de bevoegde administratie.
Afdeling 4. - Publiciteitsverplichtingen
```

### flemish-enforcement-framework-decree-2023 p-4afd6041582b60248bdea64e (cited by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 85. § 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
```

### flemish-enforcement-framework-decree-2023 p-f744e31c03d8860b622c3226 (cited by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 85 TOEKOMSTIG RECHT.
§ 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen;
[1 3° leiden tot het gedogen van een aan een onroerend goed verbonden onregelmatigheid in de zin van artikel 70, § 7]1.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
----------
(1)<DVR 2026-06-05/07, art. 83, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 10. - Aanvullende bepalingen
```

### flemish-enforcement-framework-decree-2023 p-50f3a7d49dc7727cdbf7cc31 (context by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Afdeling 1. - Algemene bepalingen
```

### joint-committees-royal-decree-1978-07-05 p-33c70f62a610c81af3733292 (cited by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ de studiebureaus die materies behandelen welke verband houden met de chemische nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, exclusief de centrales die energie voortbrengen;
_ chemische technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-chemische en/of chemische procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
(_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage in hoofdzaak , van kunstbloemen in plastiek;) <KB 1981-06-05/02, art. 2, 002>
_ reinigen van opslagtanks door fysico-chemische en/of chemische procédés.
(_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 3, 002>
§ 2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers.
1. (Paritair Comité voor de bedienden der metaalfabrikatennijverheid, te weten: de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden, exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen.
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:
_ ijzer- en staalvormgieterijen;
_ draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
_ smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
_ plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metalen ondermatrassen en matrassen;
_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammaterieel;
```

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (context by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (cited by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### joint-committees-royal-decree-1978-07-05 p-7261c85e9c68e6560900f98c (cited by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie en elektrothermie;
_ organische scheikunde en petrochemie;
_ produktie, synthese, biosynthese en cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;
_ produktie van pesticiden met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten en verglaasde brandverf;
_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences en additieprodukten voor de menselijke voeding en voor het veevoeder voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwaters, kosmetische produkten, produkten voor de hygiëne en toiletprodukten met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, waspoeders, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen en kleefmiddelen;
_ kruit, springstoffen, vuurwerk met inbegrip van de bijbenodigdheden en lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen met inbegrip van de cellulosederivaten, maar met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
```

### joint-committees-royal-decree-1978-07-05 p-13e62444c095453b7a842f99 (context by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en van de verontreiniging;
_ de studiebureaus die materies behandelen welke verband houden met de scheikundige nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, de centrales die energie voortbrengen uitgezonderd;
_ scheikundige technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-scheikundige en/of scheikundige procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage, in hoofdzaak, van kunstbloemen in plastiek;
_ reinigen van opslagtanks door fysico-scheikundige en/of scheikundige procédés;
_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 4, 002>
----------
(1)<KB 2014-07-21/07, art. 1, 012; Inwerkingtreding : 15-08-2014>
(2)<KB 2015-02-26/16, art. 1, 013; Inwerkingtreding : 15-08-2014>
```

