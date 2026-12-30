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
  "seconds": 15.5,
  "detail": "run by the remote factory executor at 68964bd5e0dd4e1287920238d93443f231763a7c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.0,
  "detail": "run by the remote factory executor at 68964bd5e0dd4e1287920238d93443f231763a7c"
 }
]
```

## lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9

- inputSha256: `c5ad5371c783b4ce50fff97896656081ee3392c57ffdff16f5af87418127e128`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-10bd269bc9ac16cce5d469ad (cited), flemish-energy-decree-2010/p-24f323d9f76b3516c90d3851 (cited), flemish-energy-decree-2010/p-ce1cd28c53493f98daa5c38f (context), flemish-energy-decree-2010/p-b5c3924ce471657b537a09c3 (context), flemish-energy-decree-2010/p-4d081d0bea5726fed372247b (cited), flemish-energy-decree-2010/p-c4eac6a1c28cc43b0e2999ee (context), flemish-energy-decree-2010-codex-2027-01-07/p-0e8f30585b89bd33041a6dfc (cited), flemish-energy-decree-2010-codex-2027-01-07/p-a978e6a1fc0181840855741e (cited), flemish-energy-decree-2010-codex-2027-01-07/p-5d8591789b2b82fd694ad78c (context), flemish-energy-decree-2010-codex-2027-01-07/p-bbef8a7c2cd17006c73d46f7 (context), flemish-energy-decree-2010-codex-2027-01-07/p-920a5dbf3fc84f91240eb5a3 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-f3bee145dc7e8c84c458e56f (cited), flemish-energy-decree-2010/p-cb22eddf04782123d78b1640 (context), flemish-energy-decree-2010/p-3f51cda80debefbb7ace5494 (cited), flemish-energy-decree-2010/p-f9b878520cceecf939adbf42 (context), flemish-energy-efficiency-renovation-loan-amendment-2026-12-11/p-a54277c9dc00f949c974d7d7 (context), flemish-energy-efficiency-renovation-loan-amendment-2026-12-11/p-743d1b37e9faf4fa39d53bc5 (cited), flemish-energy-efficiency-renovation-loan-amendment-2026-12-11/p-353e25b4aca60287dc1bf81c (context), flemish-energy-efficiency-renovation-loan-amendment-2026-12-11/p-f0cde14feb16e5fc8337e753 (context), flemish-energy-efficiency-renovation-loan-amendment-2026-12-11/p-58c28ca84b3495d774ee000a (cited), flemish-energy-efficiency-renovation-loan-amendment-2026-12-11/p-3c61f4a7ab5d4ab1baee847e (cited), flemish-energy-efficiency-renovation-loan-amendment-2026-12-11/p-6c6ae70e8bf4f7eb9d132449 (context), flemish-energy-efficiency-renovation-loan-amendment-2026-12-11/p-c8e962f416061b787df76734 (context), flemish-energy-efficiency-renovation-loan-amendment-2026-12-11/p-4e062233852bb899ef11642c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9","kind":"deadline","title":"Flemish Energiebesluit art. 7.9.3/1, § 4 (unchanged from 1 January 2027): the energy house files its compensation claim with VEKA by 15 March of each calendar year, except for the coaching compensations paid per quarter (§§ 4/1 to 4/3 until 31 December 2026; §§ 4/2 and 4/3 from 1 January 2027, when § 4/1 is repealed)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"De vergoedingen, vermeld in paragraaf 2, worden op de volgende wijze beschikbaar gesteld na indiening van een schuldvordering door het energiehuis bij het VEKA uiterlijk op 15 maart van elk kalenderjaar:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"In afwijking van paragraaf 4 wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 4°, en vijfde lid, op de volgende wijze beschikbaar gesteld:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"In afwijking van paragraaf 4 en met behoud van toepassing van paragraaf 4/1 wordt de vergoeding, vermeld in paragraaf 2, tweede lid, 6°, op de volgende wijze beschikbaar gesteld:"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"In afwijking van paragraaf 4 en met behoud van toepassing van paragrafen 4/1 en 4/2, wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 7°, en zevende lid, op de volgende wijze beschikbaar gesteld:"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Het energiehuis rapporteert per trimester aan het VEKA, dat daarvoor een sjabloon beschikbaar stelt"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-4d081d0bea5726fed372247b","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Aan energiehuizen die een samenwerkingsovereenkomst hebben gesloten, als vermeld in artikel 7.9.1, § 1, eerste lid, wordt, binnen de begrotingskredieten en maximaal tot in het kalenderjaar 2029, voor de uitvoering van de basistaken, vermeld in artikel 7.9.2/1, § 1, een jaarlijkse vergoeding toegekend voor de personeels- en werkingsmiddelen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"1° -een voorschot van 70 % wordt uiterlijk tegen 15 april van elk kalenderjaar betaald;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"2° -het saldo van 30 % wordt uitbetaald nadat het VEKA heeft vastgesteld dat de voorwaarden waaronder de vergoeding is toegekend, nageleefd zijn en dat de vergoeding aangewend is voor de doeleinden waarvoor ze is verleend nadat een financieel verslag is ingediend, waarvan de minister het model bepaalt, en een functionele verantwoording."},{"id":"e9","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-a978e6a1fc0181840855741e","quote":"De vergoedingen, vermeld in paragraaf 2, worden op de volgende wijze beschikbaar gesteld na indiening van een schuldvordering door het energiehuis bij het VEKA uiterlijk op 15 maart van elk kalenderjaar:"},{"id":"e10","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-a978e6a1fc0181840855741e","quote":"1° -een voorschot van 70 % wordt uiterlijk tegen 15 april van elk kalenderjaar betaald;"},{"id":"e11","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-a978e6a1fc0181840855741e","quote":"2° -het saldo van 30 % wordt uitbetaald nadat het VEKA heeft vastgesteld dat de voorwaarden waaronder de vergoeding is toegekend, nageleefd zijn en dat de vergoeding aangewend is voor de doeleinden waarvoor ze is verleend nadat een financieel verslag is ingediend, waarvan de minister het model bepaalt, en een functionele verantwoording."},{"id":"e12","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-a978e6a1fc0181840855741e","quote":"§4/1. ..."},{"id":"e13","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-a978e6a1fc0181840855741e","quote":"In afwijking van paragraaf 4 en met behoud van toepassing van paragraaf 4/1 wordt de vergoeding, vermeld in paragraaf 2, tweede lid, 6°, op de volgende wijze beschikbaar gesteld:"},{"id":"e14","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-a978e6a1fc0181840855741e","quote":"In afwijking van paragraaf 4 en met behoud van toepassing van paragrafen 4/1 en 4/2, wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 7°, en negende lid, op de volgende wijze beschikbaar gesteld:"},{"id":"e15","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-920a5dbf3fc84f91240eb5a3","quote":"Aan energiehuizen die een samenwerkingsovereenkomst hebben gesloten, als vermeld in artikel 7.9.1, § 1, eerste lid, wordt, binnen de begrotingskredieten en maximaal tot in het kalenderjaar 2029, voor de uitvoering van de basistaken, vermeld in artikel 7.9.2/1, § 1, een jaarlijkse vergoeding toegekend voor de personeels- en werkingsmiddelen."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Het VEKA betaalt op basis van de rapportering, vermeld in het tweede lid, per trimester de bedragen, vermeld in het eerste lid, uit aan het energiehuis."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Het VEKA betaalt op basis van de rapportage, vermeld in het tweede lid, per trimester de vergoedingen uit aan het energiehuis."},{"id":"e18","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-a978e6a1fc0181840855741e","quote":"Het VEKA betaalt op basis van de rapportering, vermeld in het tweede lid, per trimester de bedragen, vermeld in het eerste lid, uit aan het energiehuis."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-3f51cda80debefbb7ace5494","versionId":"1552303","versionStart":"2026-10-26","versionEnd":"2026-12-31","quote":"kan de minister met een energiehuis, dat optreedt als kredietgever, als erkenning een samenwerkingsovereenkomst sluiten."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-10bd269bc9ac16cce5d469ad","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Het bedrag van de totale uitbetaalde vergoeding is afhankelijk van het behalen van streefwaarden en mijlpalen voor de prestaties die verbonden zijn aan de basistaken"},{"id":"e21","sourceId":"flemish-energy-efficiency-renovation-loan-amendment-2026-12-11","passageId":"p-743d1b37e9faf4fa39d53bc5","quote":"2° paragraaf 4/1 wordt opgeheven;"},{"id":"e22","sourceId":"flemish-energy-efficiency-renovation-loan-amendment-2026-12-11","passageId":"p-743d1b37e9faf4fa39d53bc5","quote":"b) in het tweede lid wordt in punt 5° en in punt 6° tussen de woorden “elke” en “opgestarte” de zinsnede “tot en met 31 december 2026” ingevoegd;"},{"id":"e23","sourceId":"flemish-energy-efficiency-renovation-loan-amendment-2026-12-11","passageId":"p-58c28ca84b3495d774ee000a","quote":"Artikel 22, artikel 26 tot en met artikel 33, artikel 34, artikel 35 en artikel 36, 1° en 2°, treden in werking op 1 januari 2027."},{"id":"e24","sourceId":"flemish-energy-efficiency-renovation-loan-amendment-2026-12-11","passageId":"p-3c61f4a7ab5d4ab1baee847e","quote":"Artikel 36, 3° treedt in werking op de door de minister bepaalde datum"},{"id":"e25","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-f3bee145dc7e8c84c458e56f","quote":"6° 700 euro voor elke tot en met 31 december 2026 opgestarte begeleiding als vermeld in artikel 7.9.2/1, §1, eerste lid, 8°;"},{"id":"e26","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-0e8f30585b89bd33041a6dfc","quote":"Het bedrag van de totale uitbetaalde vergoeding is afhankelijk van het behalen van streefwaarden en mijlpalen voor de prestaties die verbonden zijn aan de basistaken"},{"id":"e27","sourceId":"flemish-energy-efficiency-renovation-loan-amendment-2026-12-11","passageId":"p-4e062233852bb899ef11642c","quote":"a) punt 6° wordt opgeheven;"}],"actor":{"text":"Energy house (energiehuis) that has concluded the cooperation agreement of art. 7.9.1, § 1, first paragraph with the minister and receives the annual compensation for its basic tasks under art. 7.9.3/1","evidenceIds":["e1","e6","e9","e15","e19"]},"action":{"text":"Files a claim (schuldvordering) with VEKA no later than 15 March of each calendar year; the compensations of § 2 are then made available as a 70% advance, paid by 15 April, and a 30% balance after VEKA's check of compliance and use on the basis of a financial report and a functional justification","evidenceIds":["e1","e7","e8","e9","e10","e11"]},"conditions":[{"text":"The total compensation paid depends on reaching the targets and milestones agreed for the basic tasks (§ 3).","evidenceIds":["e20","e26"]}],"exceptions":[{"text":"Until 31 December 2026: by derogation from § 4, the compensations covered by §§ 4/1, 4/2 and 4/3 (in substance, the coaching for energy renovation under art. 7.9.2/1, § 1, first paragraph, 6°, the photovoltaic and energy-community coaching, and the coaching of associations of co-owners under 9°) are paid by VEKA per quarter on the basis of the energy house's quarterly reporting on a VEKA template, not on the 15 March claim. The cross-references to § 2 are reproduced as written; their exact mapping onto the paragraphs of § 2 is a reading.","evidenceIds":["e2","e3","e4","e5","e16","e17"]},{"text":"From 1 January 2027 § 4/1 is repealed, together with the coaching of art. 7.9.2/1, § 1, first paragraph, 6° that it paid for. Only §§ 4/2 and 4/3 still derogate from § 4 with payment per quarter. The compensation to which § 4/2 refers (§ 2, second paragraph, 6°) is then granted only for coaching started up to and including 31 December 2026. §§ 4/2 and 4/3 still mention § 4/1, which no longer has any content.","evidenceIds":["e12","e13","e14","e18","e21","e22","e23","e25","e27"]}],"timing":[{"text":"Claim no later than 15 March of each calendar year; advance of 70% paid by 15 April of that year. § 4 has the same text in the version from 1 January 2027.","evidenceIds":["e1","e7","e9","e10"]},{"text":"The compensation is granted at most until calendar year 2029 (§ 1; same in the version from 1 January 2027).","evidenceIds":["e6","e15"]},{"text":"The new wording of the quarterly report in § 4/3 (art. 36, 3° of the decree of 11 December 2026) starts on a date that the minister still has to set; it does not start on 1 January 2027.","evidenceIds":["e24"]}],"limitations":["Art. 7.9.3/1 is quoted in its version of 1 January to 31 December 2026 (flemish-energy-decree-2010, version 1535851) and in its version from 1 January 2027 (flemish-energy-decree-2010-codex-2027-01-07). The older archived copy of the Energiebesluit also holds a version from 1 January 2027 (1552306) that still contains § 4/1; it was made before the decree of 11 December 2026 and must not be used.","From 1 January 2027 the amounts and calculation rules of § 2, the ceiling in § 1 (from 15 to 20 million euro a year) and the indexation in § 6 also change; § 4 does not. The decree of 11 December 2026 (flemish-energy-efficiency-renovation-loan-amendment-2026-12-11) has no transitional rule for compensations under the repealed § 4/1 for coaching started before 2027, so how these are paid out after 31 December 2026 is UNKNOWN.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","LR5 improvement 2026-12-17: added the §§ 4/1-4/3 derogations (quarterly payment on reporting) as exceptions, the art. 7.9.1 cooperation-agreement scope and the 2029 end of the scheme (§ 1), and the 2027 future version keeping § 4. Quotations re-checked against the archived text.","LR7 improvement 2026-12-24: the version from 1 January 2027 is now quoted next to the one ending on 31 December 2026, because § 4 continues. The 70% and 30% instalments and the quarterly payment are now supported by quotes, the agreement is with the minister (the record said the Flemish Region), and the dependence on targets in § 3 is stated.","LR7 improvement 2026-12-30: § 4/1 is shown as repealed from 1 January 2027, on the basis of art. 36 of the decree of 11 December 2026, which was not archived before; the 2027 quotes now come from the Codex version that includes that decree."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.9.3/1 (1 January 2026). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","evidenceIds":["e9","e23"],"note":"§ 4 continues in the version from 1 January 2027. § 1 grants the compensation at most until calendar year 2029."},"verifiedOn":"2026-12-30"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-10bd269bc9ac16cce5d469ad (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 3. Het bedrag van de totale uitbetaalde vergoeding is afhankelijk van het behalen van streefwaarden en mijlpalen voor de prestaties die verbonden zijn aan de basistaken die in een meerjarig perspectief in een addendum bij de samenwerkingsovereenkomst, vermeld in artikel 7.9.1, § 1, zijn overeengekomen.
```

### flemish-energy-decree-2010 p-24f323d9f76b3516c90d3851 (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 4. De vergoedingen, vermeld in paragraaf 2, worden op de volgende wijze beschikbaar gesteld na indiening van een schuldvordering door het energiehuis bij het VEKA uiterlijk op 15 maart van elk kalenderjaar:
1° -een voorschot van 70 % wordt uiterlijk tegen 15 april van elk kalenderjaar betaald;
2° -het saldo van 30 % wordt uitbetaald nadat het VEKA heeft vastgesteld dat de voorwaarden waaronder de vergoeding is toegekend, nageleefd zijn en dat de vergoeding aangewend is voor de doeleinden waarvoor ze is verleend nadat een financieel verslag is ingediend, waarvan de minister het model bepaalt, en een functionele verantwoording. Kosten die reeds het voorwerp uitmaken van een andere financiële tegemoetkoming vanwege de Vlaamse overheid kunnen niet in rekening worden gebracht.
§4/1. In afwijking van paragraaf 4 wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 4°, en vijfde lid, op de volgende wijze beschikbaar gesteld:
1° voor elke opgestarte begeleiding wordt een bedrag van 1.000 euro uitbetaald zodra er voldaan is aan één van de volgende voorwaarden:
a) de eigenaar een verklaring heeft ondertekend waarmee hij zich engageert tot een energetische renovatie als vermeld in artikel 7.9.2/1, §1, eerste lid, 6°, en er is aan de eigenaar een eerste schijf van een toegekende verbouwlening als vermeld in artikel 7.9.2/0/8, uitbetaald;
b) de eigenaar heeft voor minstens één van de uit te voeren energiebesparende investeringen een eindfactuur voorgelegd;
2° het resterende saldo, wat wordt berekend als het verschil tussen het uitgekeerde bedrag, vermeld in 1°, en de vergoeding op basis van het behaalde label, vermeld in paragraaf 2, tweede lid, 4°, wordt uitbetaald als uit een geldig energieprestatiecertificaat blijkt dat de vereiste energetische verbetering gerealiseerd is.
Het energiehuis rapporteert per trimester aan het VEKA, dat daarvoor een sjabloon beschikbaar stelt, al de volgende elementen:
a) het cumulatieve overzicht van de opgestarte begeleidingen, vermeld in artikel 7.9.2/1, §1, eerste lid, 6°, met per begeleiding de startdatum en de vermelding of aan de voorwaarden vermeld in het tweede lid, 1°, a) en b), is voldaan;
b) het cumulatieve overzicht van de afgewerkte begeleidingen, met vermelding van het behaalde energielabel.
Het VEKA betaalt op basis van de rapportering, vermeld in het tweede lid, per trimester de bedragen, vermeld in het eerste lid, uit aan het energiehuis.
In afwijking van het eerste lid, wordt, indien een opgestarte begeleiding als vermeld in artikel 7.9.2/1, §1, eerste lid, 6°, na de uitvoering van de werken niet leidt tot het behalen van het energielabel D of beter voor een eengezinswoning of het collectief woongebouw of energielabel C of beter voor een wooneenheid, de kost van het uitbetaalde bedrag, vermeld in het eerste lid, 1°, verrekend in de vergoeding voor de andere basistaken.
§4/2. In afwijking van paragraaf 4 en met behoud van toepassing van paragraaf 4/1 wordt de vergoeding, vermeld in paragraaf 2, tweede lid, 6°, op de volgende wijze beschikbaar gesteld:
1° voor elke ondertekende offerte voor de plaatsing van een fotovoltaïsche installatie wordt een voorschot van 350 euro uitbetaald;
2° het resterende saldo van 350 euro wordt uitbetaald als de factuur voor de plaatsing van een fotovoltaïsche installatie is betaald;
3° in geval van het faciliteren van de aansluiting bij een energiegemeenschap wordt het volledige bedrag van 700 euro uitbetaald als het lidmaatschap bij een energiegemeenschap wordt bewezen en dit voor de eerste vijf gezinnen die onder de voorwaarden van de begeleiding voor aansluiting bij dezelfde energiegemeenschap vallen. Voor de begeleiding van de overige gezinnen binnen dezelfde energiegemeenschap is er een maximale begeleidingsvergoeding van 250 euro per gezin. Het maximumbedrag voor de begeleiding van gezinnen binnen dezelfde energiegemeenschap bedraagt 10.000 euro.
Het energiehuis rapporteert per trimester aan het VEKA, dat daarvoor een sjabloon beschikbaar stelt, minstens het cumulatieve overzicht van de begeleidingen met realisaties, vermeld in artikel 7.9.2/1, §1, eerste lid, 7° en 8°, met per begeleiding de startdatum en de vermelding of aan de voorwaarden, van de basistaken, is voldaan.
Het VEKA betaalt op basis van de rapportage, vermeld in het tweede lid, per trimester de vergoedingen uit aan het energiehuis.
§4/3. In afwijking van paragraaf 4 en met behoud van toepassing van paragrafen 4/1 en 4/2, wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 7°, en zevende lid, op de volgende wijze beschikbaar gesteld:
```

### flemish-energy-decree-2010 p-ce1cd28c53493f98daa5c38f (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
1° één vijfde van de vergoeding wordt uitbetaald nadat de taken a) tot en met c), vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, zijn uitgevoerd;
2° vier vijfde van de vergoeding wordt uitbetaald nadat de taken d) tot en met i), vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, zijn uitgevoerd.
Het energiehuis rapporteert per trimester aan het VEKA, dat daarvoor een sjabloon beschikbaar stelt, al de volgende elementen:
a) het cumulatieve overzicht van de opgestarte begeleidingen, vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, met per begeleiding de startdatum en de verklaring op eer dat de taken a) tot en met c) zijn uitgevoerd;
c) het cumulatieve overzicht van de afgewerkte begeleidingen, vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, met per begeleiding de einddatum en de verklaring op eer dat de taken d) tot en met i) zijn uitgevoerd.
Het VEKA betaalt op basis van de rapportering, vermeld in het tweede lid, per trimester de bedragen, vermeld in het eerste lid, uit aan het energiehuis.
```

### flemish-energy-decree-2010 p-b5c3924ce471657b537a09c3 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 2. Om in de dienstverlening, vermeld in § 1, te kunnen voorzien en om die dienstverlening te kunnen garanderen, kan het energiehuis een beroep doen op en samenwerkingsverbanden aangaan met partners. Hierbij wordt gewaakt over het maximaal bewerkstelligen van synergiën en een duidelijke afbakening van taken met het oog op het vermijden van overlappingen in de uitgevoerde taken
```

### flemish-energy-decree-2010 p-4d081d0bea5726fed372247b (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 1. Aan energiehuizen die een samenwerkingsovereenkomst hebben gesloten, als vermeld in artikel 7.9.1, § 1, eerste lid, wordt, binnen de begrotingskredieten en maximaal tot in het kalenderjaar 2029, voor de uitvoering van de basistaken, vermeld in artikel 7.9.2/1, § 1, een jaarlijkse vergoeding toegekend voor de personeels- en werkingsmiddelen. De totaliteit van de gecumuleerde vergoedingen, vermeld in artikel 7.9.3 tot en met artikel 7.9.3/3, kan voor elk energiehuis met toepassing van het besluit 2012/21/EU nooit meer bedragen dan 15 miljoen euro per jaar.
```

### flemish-energy-decree-2010 p-c4eac6a1c28cc43b0e2999ee (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 2. Bij de berekening van de vergoeding, vermeld in paragraaf 1, wordt rekening gehouden met :
1° het aantal private huishoudens binnen het werkingsgebied van het energiehuis;
2° het aantal steden en gemeenten binnen het werkingsgebied van het energiehuis.
De volgende vergoedingen kunnen cumulatief worden toegekend:
1° 20.000 euro per begonnen schijf van 50.000 private huishoudens;
2° een vergoeding van 20.000 euro voor energiehuizen met een werkingsgebied van één tot vijf gemeenten, vermeerderd met 3.000 euro per bijkomende stad of gemeente die deel uitmaken van het werkingsgebied;
3° 1000 euro voor elke eerste renovatiebegeleiding, vermeld in artikel 7.9.2/1, §1, eerste lid, 5°, per huishoudelijke afnemer waarvoor een adviesrapport wordt voorgelegd en die leidt tot minstens één uitgevoerde energiebesparende renovatiemaatregel waarvoor een eindfactuur wordt voorgelegd. Voor elke bijkomende renovatiebegeleiding, vermeld in artikel 7.9.2/1, §1, tweede lid, per huishoudelijke afnemer een bijkomende vergoeding van 700 euro indien deze leidt tot minstens één bijkomende uitgevoerde energiebesparende renovatiemaatregel waarvoor een eindfactuur wordt voorgelegd;
4° 1500 euro voor elke renovatiebegeleiding als vermeld in artikel 7.9.2/1, § 1, eerste lid, 6°, bij een energetische renovatie binnen maximaal vijf jaar van een eengezinswoning of collectief woongebouw tot label C of van een wooneenheid tot label B, vermeerderd met een bijkomende vergoeding van 500 euro per labelsprong tot en met A;
5° 250 euro voor elke opgestarte begeleiding als vermeld in artikel 7.9.2/1, §1, eerste lid, 7°. Van het voormelde bedrag wordt maximaal 180 euro gebruikt om de uitvoering van het onderhoud van de verwarmingsinstallatie te betalen;
6° 700 euro voor elke opgestarte begeleiding als vermeld in artikel 7.9.2/1, §1, eerste lid, 8°;
7° 600 euro voor elke opgestarte begeleiding als vermeld in artikel 7.9.2/1, § 1, eerste lid, 9°.
In afwijking van het eerste en tweede lid, 1° en 2°, bedragen de vergoedingen voor de periode van 1 januari 2023 tot en met 31 december 2026:
1° 30.000 euro per begonnen schijf van 25.000 private huishoudens;
2° 60.000 euro voor energiehuizen met een werkingsgebied van één tot vijf gemeenten, vermeerderd met 9.000 euro per bijkomende stad of gemeente die deel uitmaakt van het werkingsgebied.
Met behoud van toepassing van het eerste tot en met het derde lid, kunnen, voor de periode van 1 juli 2022 tot en met 31 december 2022, de vergoedingen, vermeld in het tweede lid, 1° en 2°, naargelang het aantal gemeenten en huishoudens in hun werkingsgebied met 50% verhoogd worden. Voor de periode van 1 januari 2023 tot en met 31 december 2026 kunnen de vergoedingen, vermeld in het tweede lid, 1° en 2°, naargelang het aantal gemeenten en huishoudens in hun werkingsgebied met 25% verhoogd worden. Het VEKA kent de voormelde verhogingen toe afhankelijk van het behalen van streefwaarden en mijlpalen die gericht zijn op de verdere integratie van de woon- en energieloketten, die worden opgenomen in een actualisatie van de meerjarige overeenkomst van elk energiehuis.
Het adviesrapport, vermeld in het tweede lid, 3°, heeft als doel om de huishoudelijke afnemer aan de hand van een gepersonaliseerd stappenplan te informeren over de werken die noodzakelijk zijn om de woning energiezuiniger te maken en de voorbereidende werken in het kader van de woningkwaliteit die hiervoor nodig zijn in kaart te brengen.
De minister bepaalt de minimale inhoudelijke vereisten van het adviesrapport, vermeld in het tweede lid, 3°.
In afwijking van het tweede lid, 3°, bedraagt de vergoeding voor de renovatiebegeleiding, vermeld in artikel 7.9.2/1, §1, eerste lid, 5°, die leidt tot minstens één uitgevoerde energiebesparende renovatiemaatregel waarvoor een eindfactuur wordt voorgelegd, indien het gebouw waarop de begeleiding betrekking heeft bestaat uit twee of meer wooneenheden, 700 euro per wooneenheid voor de eerste vijf wooneenheden en 350 euro per wooneenheid vanaf de zesde wooneenheid. Het totale bedrag van de vergoeding, inclusief de verhoging, kan per opgestarte renovatiebegeleiding niet hoger zijn dan 7500 euro.
In afwijking van het tweede lid, 4°, bedraagt, in het geval de huishoudelijke afnemer voldoet aan de inkomensgrenzen, vermeld in artikel 6.4.1/6/3, derde lid, van dit besluit, de vergoeding 1800 euro voor elke opgestarte begeleiding als vermeld in artikel 7.9.2/1, § 1, eerste lid, 6°, bij een energetische renovatie binnen maximaal vijf jaar van een eengezinswoning of collectief woongebouw tot label C of van een wooneenheid tot label B, vermeerderd met een bijkomende vergoeding van 600 euro per labelsprong tot en met A.
In afwijking van het tweede lid, 7°, wordt, indien het gebouw waarop de begeleiding betrekking heeft, bestaat uit meer dan 5 wooneenheden, de vergoeding voor de renovatiebegeleiding, vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, vanaf de zesde wooneenheid beperkt tot 150 euro per wooneenheid. Het totale bedrag van de vergoeding, inclusief de verhoging, kan per opgestarte renovatiebegeleiding niet hoger zijn dan 7500 euro.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-0e8f30585b89bd33041a6dfc (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 3. Het bedrag van de totale uitbetaalde vergoeding is afhankelijk van het behalen van streefwaarden en mijlpalen voor de prestaties die verbonden zijn aan de basistaken die in een meerjarig perspectief in een addendum bij de samenwerkingsovereenkomst, vermeld in artikel 7.9.1, § 1, zijn overeengekomen.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-a978e6a1fc0181840855741e (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 4. De vergoedingen, vermeld in paragraaf 2, worden op de volgende wijze beschikbaar gesteld na indiening van een schuldvordering door het energiehuis bij het VEKA uiterlijk op 15 maart van elk kalenderjaar:
1° -een voorschot van 70 % wordt uiterlijk tegen 15 april van elk kalenderjaar betaald;
2° -het saldo van 30 % wordt uitbetaald nadat het VEKA heeft vastgesteld dat de voorwaarden waaronder de vergoeding is toegekend, nageleefd zijn en dat de vergoeding aangewend is voor de doeleinden waarvoor ze is verleend nadat een financieel verslag is ingediend, waarvan de minister het model bepaalt, en een functionele verantwoording. Kosten die reeds het voorwerp uitmaken van een andere financiële tegemoetkoming vanwege de Vlaamse overheid kunnen niet in rekening worden gebracht.
§4/1. ...
§4/2. In afwijking van paragraaf 4 en met behoud van toepassing van paragraaf 4/1 wordt de vergoeding, vermeld in paragraaf 2, tweede lid, 6°, op de volgende wijze beschikbaar gesteld:
1° voor elke ondertekende offerte voor de plaatsing van een fotovoltaïsche installatie wordt een voorschot van 350 euro uitbetaald;
2° het resterende saldo van 350 euro wordt uitbetaald als de factuur voor de plaatsing van een fotovoltaïsche installatie is betaald;
3° in geval van het faciliteren van de aansluiting bij een energiegemeenschap wordt het volledige bedrag van 700 euro uitbetaald als het lidmaatschap bij een energiegemeenschap wordt bewezen en dit voor de eerste vijf gezinnen die onder de voorwaarden van de begeleiding voor aansluiting bij dezelfde energiegemeenschap vallen. Voor de begeleiding van de overige gezinnen binnen dezelfde energiegemeenschap is er een maximale begeleidingsvergoeding van 250 euro per gezin. Het maximumbedrag voor de begeleiding van gezinnen binnen dezelfde energiegemeenschap bedraagt 10.000 euro.
Het energiehuis rapporteert per trimester aan het VEKA, dat daarvoor een sjabloon beschikbaar stelt, minstens het cumulatieve overzicht van de begeleidingen met realisaties, vermeld in artikel 7.9.2/1, §1, eerste lid, 7° en 8°, met per begeleiding de startdatum en de vermelding of aan de voorwaarden, van de basistaken, is voldaan.
Het VEKA betaalt op basis van de rapportage, vermeld in het tweede lid, per trimester de vergoedingen uit aan het energiehuis.
§4/3. In afwijking van paragraaf 4 en met behoud van toepassing van paragrafen 4/1 en 4/2, wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 7°, en negende lid, op de volgende wijze beschikbaar gesteld:
1° één vijfde van de vergoeding wordt uitbetaald nadat de taken a) tot en met c), vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, zijn uitgevoerd;
2° vier vijfde van de vergoeding wordt uitbetaald nadat de taken d) tot en met i), vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, zijn uitgevoerd.
Het energiehuis rapporteert per trimester aan het VEKA, dat daarvoor een sjabloon beschikbaar stelt, al de volgende elementen:
a) het cumulatieve overzicht van de opgestarte begeleidingen, vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, met per begeleiding de startdatum en de verklaring op eer dat de taken a) tot en met c) zijn uitgevoerd;
c) het cumulatieve overzicht van de afgewerkte begeleidingen, vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, met per begeleiding de einddatum en de verklaring op eer dat de taken d) tot en met i) zijn uitgevoerd.
Het VEKA betaalt op basis van de rapportering, vermeld in het tweede lid, per trimester de bedragen, vermeld in het eerste lid, uit aan het energiehuis.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-5d8591789b2b82fd694ad78c (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 5. Het VEKA is belast met de uitbetaling van de vergoedingen, vermeld in paragraaf 2.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-bbef8a7c2cd17006c73d46f7 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Artikel 7.9.3/1. ( 01/01/2027 - Datum te bepalen door de minister )
```

### flemish-energy-decree-2010-codex-2027-01-07 p-920a5dbf3fc84f91240eb5a3 (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 1. Aan energiehuizen die een samenwerkingsovereenkomst hebben gesloten, als vermeld in artikel 7.9.1, § 1, eerste lid, wordt, binnen de begrotingskredieten en maximaal tot in het kalenderjaar 2029, voor de uitvoering van de basistaken, vermeld in artikel 7.9.2/1, § 1, een jaarlijkse vergoeding toegekend voor de personeels- en werkingsmiddelen. De totaliteit van de gecumuleerde vergoedingen, vermeld in artikel 7.9.3 tot en met artikel 7.9.3/3, kan voor elk energiehuis met toepassing van het besluit (EU) 2025/2630 nooit meer bedragen dan 20 miljoen euro per jaar.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-f3bee145dc7e8c84c458e56f (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9; excerpt; retrieve the complete passage with source.passages)

```text
[... 216 characters before]
n het werkingsgebied van het energiehuis.
De volgende vergoedingen kunnen cumulatief worden toegekend:
1° 3 euro voor elk privaat huishouden binnen de gemeenten die tot het werkingsgebied van het energiehuis behoren, vermeerderd met 1 euro bonusvergoeding voor elk privaat huishouden binnen de gemeente die tot het werkingsgebied van het energiehuis behoort en die een substantiële bijdrage levert aan de dienstverlening van het energiehuis;
2° 40.000 euro voor energiehuizen met een werkingsgebied van één tot vijf gemeenten, vermeerderd met 8.000 euro per bijkomende stad of gemeente die deel uitmaakt van het werkingsgebied van het energiehuis;
3° 1000 euro voor elke eerste renovatiebegeleiding, vermeld in artikel 7.9.2/1, §1, eerste lid, 5°, per huishoudelijke afnemer waarvoor een adviesrapport wordt voorgelegd en die leidt tot minstens één uitgevoerde energiebesparende renovatiemaatregel waarvoor een eindfactuur wordt voorgelegd. Voor elke bijkomende renovatiebegeleiding, vermeld in artikel 7.9.2/1, §1, tweede lid, per huishoudelijke afnemer een bijkomende vergoeding van 700 euro indien deze leidt tot minstens één bijkomende uitgevoerde energiebesparende renovatiemaatregel waarvoor een eindfactuur wordt voorgelegd;
4° ...;
5° 250 euro voor elke tot en met 31 december 2026 opgestarte begeleiding als vermeld in artikel 7.9.2/1, §1, eerste lid, 7°. Van het voormelde bedrag wordt maximaal 180 euro gebruikt om de uitvoering van het onderhoud van de verwarmingsinstallatie te betalen;
6° 700 euro voor elke tot en met 31 december 2026 opgestarte begeleiding als vermeld in artikel 7.9.2/1, §1, eerste lid, 8°;
7° 600 euro voor elke opgestarte begeleiding als vermeld in artikel 7.9.2/1, § 1, eerste lid, 9°.
De vergoeding, vermeld in het tweede lid, 1°, wordt berekend op basis van het vastgestelde aantal private huishoudens binnen de gemeente of de gemeenten die in het werkingsjaar waar de vergoeding betrekking op heeft, tot het werkingsgebied van het energiehuis behoort of behoren. Het aantal private huishoudens, vermeld in het tweede lid, 1°, wordt tot en met 31 december 2031 gelijkgesteld aan het aantal private huishoudens dat op 1 januari 2026 binnen een gemeente gevestigd is.
Van 1 januari 2027 tot en met 31 december 2027 is aan de substantiële bijdrage, vermeld in het tweede lid, 1°, voldaan als de gemeente zich in samenwerking met het energiehuis voorbereidt om uiterlijk op 1 januari 2028 een laagdrempelig woon- en energieloket aan te bieden. Het energiehuis toont aan dat de gemeente aan de vereiste voorbereiding voldoet door tegen uiterlijk 30 september 2027 een overeenkomst af te sluiten met de gemeente over de taakverdeling en samenwerking over het laagdrempelige geïntegreerde woon- en energieloket. Indien de gemeente erkend is als energiehuis, wordt aan de vereiste voorbereiding voldaan door het voorleggen van een beslissing van de gemeenteraad met hetzelfde voorwerp.
Van 1 januari 2028 tot en met 31 december 2031 wordt aan de substantiële bijdrage, vermeld in het tweede lid, 1°, voldaan als de gemeente zich uiterlijk voor aanvang van het desbetreffende werkingsjaar in ee
[... 2964 characters after]
```

### flemish-energy-decree-2010 p-cb22eddf04782123d78b1640 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Ventilatievoorzieningen in niet-residentiële gebouwen. Bepalingsmethode en eisen
Bij artikel 54 van het besluit van de Vlaamse Regering van 29 mei 2026 wordt in bijlage X de volgende wijziging aangebracht:
In tabel 1 wordt tussen de rij:
“
Sport en ontspanning Cinemazaal, concertzaal 1
”
en de rij:
“
Werkruimten Fotostudio, donkere kamer, … 10
”
de volgende rij ingevoegd:
“
tennishal, padelhal, petanquehal 10
”.
```

### flemish-energy-decree-2010 p-3f51cda80debefbb7ace5494 (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 1. Met het oog op het verstrekken van leningen ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik en de woningkwaliteit, kan de minister met een energiehuis, dat optreedt als kredietgever, als erkenning een samenwerkingsovereenkomst sluiten.
Een energiehuis wordt door de gemeente voorgesteld, na overleg met het openbaar centrum voor maatschappelijk welzijn, wat wordt aangetoond met een kopie van het verslag van de gemeenteraad en de OCMW-raad. Als de territoriale werking van een energiehuis zich situeert op het grondgebied van verschillende gemeenten, wordt het energiehuis voorgesteld door alle betrokken gemeenten, na overleg met de betrokken openbare centra voor maatschappelijk welzijn. Wijzigingen in de territoriale werking van een energiehuis kunnen enkel in werking treden op 1 januari. Het bewijs van de beslissing van de gemeente tot wijziging van de territoriale werking wordt uiterlijk op 1 oktober van het kalenderjaar voorafgaand aan de inwerkingtreding van de wijziging aan het VEKA voorgelegd.
Het werkingsgebied van het energiehuis bedraagt op het moment van de inwerkingtreding van de samenwerkingsovereenkomst minimaal 25.000 private huishoudens.
Een energiehuis beschikt over de nodige kennis en expertise, alsook over de erkenning van de bevoegde diensten om als kredietgever op te treden. Het bewijs van de erkenning van de bevoegde diensten wordt minstens drie maanden voor de beoogde datum van inwerkingtreding van de samenwerkingsovereenkomst voorgelegd aan het VEKA.
Het energiehuis verliest van rechtswege zijn erkenning zodra de samenwerkingsovereenkomst, vermeld in het eerste lid, met inachtneming van de in de overeenkomst bepaalde voorwaarden is beëindigd.
Uiterlijk op 1 januari 2026 is de territoriale werking van een energiehuis in overeenstemming met de principes, vermeld in artikel 6 van het Regiodecreet van 3 februari 2023. Artikel 7 van het Regiodecreet van het voormelde decreet is van overeenkomstige toepassing, met dien verstande dat het bevoegde orgaan van een energiehuis de aanvraag tot afwijking indient.
```

### flemish-energy-decree-2010 p-f9b878520cceecf939adbf42 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 2. De samenwerkingsovereenkomst, vermeld in paragraaf 1, bevat een verwijzing naar de bepalingen van afdeling II, III en IV, omschrijft de wijze waarop het Vlaamse Gewest praktische ondersteuning biedt, bepaalt de nadere regelen inzake controle en rapportering en bevat ten minste de volgende verplichtingen voor het energiehuis :
1° bij de kredietverlening een of meer type-contracten gebruiken waarvan het model door het VEKA wordt vastgesteld. Het type-contract bevat een bepaling die :
a) de particulier die behoort tot de prioritaire doelgroep van de energieleningen en van de verbouwlening, verplicht om budgetbegeleiding of -beheer te aanvaarden van het OCMW van de gemeente waar de particulier zijn woonplaats heeft, als er een probleem van terugbetaling rijst
b) de niet-commerciële instelling of coöperatieve vennootschap verplicht om hun schuld af te lossen via een domiciliëring;
2° de nodige ondersteuning bieden aan de particulier, niet-commerciële instelling of coöperatieve vennootschap met betrekking tot de beoordeling van de investering op het vlak van energiebesparing en woningkwaliteit en voorzien in sociale begeleiding van de meest behoeftige particulieren;
3° de toekenning van een lening aan een particulier van wie het inkomen, berekend conform artikel 5.186, eerste lid, 6° en 7°, tweede, derde en vierde lid, en artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, niet hoger is dan de grenzen, vermeld in artikel 5.187, tweede lid, 4°, van het voormelde besluit, afhankelijk maken van een gunstig advies vanwege het OCMW van de gemeente waarin de particulier zijn woonplaats heeft of van een erkende en bevoegde dienst, betreffende de haalbaarheid van de terugbetaling;
4° ...
5° ...
6° voor het beheer van de leningen gebruik maken van het kredietbeheerssysteem "Galop" dat door PMV/z-Leningen ter beschikking wordt gesteld;
7° de voorwaarden die gekoppeld zijn aan de vergoedingen, vermeld in artikel 7.9.3 tot en met 7.9.3/3, alsook de wijze van evaluatie en de gevolgen die daaruit voortvloeien voor de uitbetaalde vergoedingen.
```

### flemish-energy-efficiency-renovation-loan-amendment-2026-12-11 p-a54277c9dc00f949c974d7d7 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Artikel 35.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 01/01/2027 - ... )
In artikel 7.9.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 mei 2017 en het laatste gewijzigd bij het besluit van de Vlaamse Regering van 8 juli 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de volgende wijzigingen aangebracht:
a) het jaartal “2027” vervangen door het jaartal “2037”;
b) de zinsnede “besluit 2012/21/EU” vervangen door de zinsnede “besluit (EU) 2025/2630”;
c) het bedrag “15 miljoen euro” wordt vervangen door het bedrag “20 miljoen euro”;
2° in paragraaf 2 worden de volgende wijzigingen aangebracht:
a) in het zesde lid wordt punt 3° vervangen door wat volgt:
“3° 800 euro per lening aan een niet-commerciële instelling, een coöperatieve vennootschap of een tweede of derde lening aan een vereniging van mede-eigenaars;”;
b) aan het zesde lid wordt een punt 4° toegevoegd dat luidt als volgt:
“4° 1250 euro per eerste lening aan een vereniging van mede-eigenaars;”;
c) in het zevende lid wordt de zinsnede “vermeld in het zesde lid,” vervangen door de zinsnede “vermeld in het zesde lid, 1° tot en met 3°,”;
d) er wordt een achtste lid toegevoegd dat luidt als volgt:
“De bedragen, vermeld in het zesde lid, 4°, worden vanaf 2028 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar voor de aanpassing, met als basisindexcijfer het cijfer van de gezondheidsindex van december 2027.”.
```

### flemish-energy-efficiency-renovation-loan-amendment-2026-12-11 p-743d1b37e9faf4fa39d53bc5 (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Artikel 36. ( ... - ... )
In artikel 7.9.3/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 december 2018 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 september 2026, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de volgende wijzigingen aangebracht:
a) in het tweede lid wordt punt 4° opgeheven;
b) in het tweede lid wordt in punt 5° en in punt 6° tussen de woorden “elke” en “opgestarte” de zinsnede “tot en met 31 december 2026” ingevoegd;
c) Het tiende lid wordt opgeheven;
2° paragraaf 4/1 wordt opgeheven;
3° in paragraaf 4/3 worden de volgende wijzigingen aangebracht:
a) het tweede lid wordt vervangen door wat volgt:
“Het energiehuis rapporteert per trimester aan het VEKA, dat daarvoor een sjabloon beschikbaar stelt, al de volgende elementen:
1° het cumulatieve overzicht van de begeleidingen, vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, waarvan de taken a) tot en met c) zijn uitgevoerd;
2° het cumulatieve overzicht van de begeleidingen, vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, waarvan de taken d) tot en met i) zijn uitgevoerd.”;
b) tussen het tweede en het derde lid wordt een lid ingevoegd, dat luidt als volgt:
“Voor elke gerapporteerde begeleiding, vermeld in het tweede lid, bezorgt het energiehuis aan het VEKA per trimester een verslag over de uitgevoerde taken per begeleiding. De minister kan de minimale gegevens die moeten worden opgenomen in dat verslag vastleggen.”.
```

### flemish-energy-efficiency-renovation-loan-amendment-2026-12-11 p-353e25b4aca60287dc1bf81c (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Artikel 37.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 07/01/2027 - ... )
In artikel 7.9.4, §1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 mei 2017 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 juni 2023, wordt tussen het derde en het vierde lid een lid ingevoegd dat luidt als volgt::
“In afwijking van het derde lid, bedraagt de termijn om tot een minnelijk akkoord te komen als de kredietnemer een vereniging van mede-eigenaars is, zoals vermeld in artikel 7.9.2/0/8, eerste lid, 8°, twaalf maanden.”.
```

### flemish-energy-efficiency-renovation-loan-amendment-2026-12-11 p-f0cde14feb16e5fc8337e753 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Artikel 46.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 07/01/2027 - ... )
```

### flemish-energy-efficiency-renovation-loan-amendment-2026-12-11 p-58c28ca84b3495d774ee000a (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Artikel 22, artikel 26 tot en met artikel 33, artikel 34, artikel 35 en artikel 36, 1° en 2°, treden in werking op 1 januari 2027.
```

### flemish-energy-efficiency-renovation-loan-amendment-2026-12-11 p-3c61f4a7ab5d4ab1baee847e (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Artikel 36, 3° treedt in werking op de door de minister bepaalde datum, zoals bedoeld in artikel 119, twaalfde lid van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-energy-efficiency-renovation-loan-amendment-2026-12-11 p-6c6ae70e8bf4f7eb9d132449 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Artikel 47.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 07/01/2027 - ... )
De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn ieder wat de eigen bevoegdheden betreft, belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 30/12/2026
```

### flemish-energy-efficiency-renovation-loan-amendment-2026-12-11 p-c8e962f416061b787df76734 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§2. Indien het VEKA vaststelt dat de toekenning van de verbouwlening door een energiehuis niet in overeenstemming met de bepalingen van deze onderafdeling heeft plaatsgevonden, kan het VEKA het bedrag dat ten onrechte aan de lener werd uitbetaald terugvorderen bij het energiehuis. Indien het energiehuis het ten onrechte uitbetaalde bedrag niet heeft terugbetaald binnen de 30 dagen nadat het energiehuis hiervan door het VEKA op de hoogte werd gesteld, heeft het VEKA het recht om het ten onrechte uitbetaalde bedrag, op grond van het principe van schuldvergelijking, in mindering te brengen van de vergoeding die het energiehuis ontvangt op basis van artikel 7.9.3 en 7.9.3/1.”.
```

### flemish-energy-efficiency-renovation-loan-amendment-2026-12-11 p-4e062233852bb899ef11642c (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
Artikel 34.
Dit artikel is nog niet in werking. Hieronder vindt u de eerste "toekomstige versie".
( 01/01/2027 - ... )
In artikel 7.9.2/1, §1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 juni 2023, en gewijzigd bij de besluiten van de Vlaamse Regering van 28 februari 2025, 23 mei 2025, 12 december 2025, en 18 september 2026, worden de volgende wijzigingen aangebracht:
1° In het eerste lid worden de volgende wijzigingen aangebracht:
a) punt 6° wordt opgeheven;
b) in punt 7° wordt de zinsnede “artikel 6.4.1/6/3, derde lid” vervangen door de zinsnede “artikel 6.4.1/6/3, tweede lid”;
c) in punt 9° wordt de eerste zinsnede “verenigingen van mede-eigenaars die zich willen voorbereiden op een grondige renovatie van de gemeenschappelijke delen van een woongebouw met minstens 15 wooneenheden tot en met 31 december 2026 informeren, adviseren en begeleiden bij het proces dat leidt tot een renovatiebeslissing.” vervangen door de zinsnede “het opstarten tot en met 31 december 2029 van een begeleidingstraject dat uiterlijk op 31 december 2030 wordt afgerond en zich richt op verenigingen van mede-eigenaars die zich willen voorbereiden op een grondige renovatie van de gemeenschappelijke delen van een woongebouw met minstens 10 wooneenheden, en dat bestaat uit het informeren, adviseren en begeleiden van de vereniging van mede-eigenaars bij het proces dat leidt tot een renovatiebeslissing.”;
d) in punt 9° wordt de zinsnede “De taken die moeten worden uitgevoerd, zijn minstens de volgende” vervangen door de zinsnede “De taken die worden uitgevoerd, zijn de volgende”;
2° het vierde en het zesde lid worden opgeheven;
3° in het vijfde lid, dat het vierde lid wordt, wordt de zinsnede “en 6°” opgeheven;
4° in het vijfde lid, dat het vierde lid wordt, wordt de zin “De begeleiding, vermeld in het eerste lid, 6°, kan niet worden gecumuleerd met de begeleiding, vermeld in het eerste lid, 5°.” opgeheven;
5° in het zevende lid, dat het vijfde lid wordt, wordt de zinsnede “, 6°” opgeheven;
6° in het elfde lid, dat het negende lid wordt, wordt de datum “31 december 2029” vervangen door de datum “31 december 2026”.
```

