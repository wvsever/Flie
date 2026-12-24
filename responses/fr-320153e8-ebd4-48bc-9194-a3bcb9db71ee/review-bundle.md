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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 }
]
```

## lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9

- inputSha256: `651284c18b0abb78e3ab7364089327321370c43e274a038a58727cafd2c6e231`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-10bd269bc9ac16cce5d469ad (cited), flemish-energy-decree-2010/p-24f323d9f76b3516c90d3851 (cited), flemish-energy-decree-2010/p-ce1cd28c53493f98daa5c38f (context), flemish-energy-decree-2010/p-b5c3924ce471657b537a09c3 (context), flemish-energy-decree-2010/p-4d081d0bea5726fed372247b (cited), flemish-energy-decree-2010/p-c4eac6a1c28cc43b0e2999ee (context), flemish-energy-decree-2010/p-cf31c7ae6e2f1da10fde58ba (context), flemish-energy-decree-2010/p-f4ef2c8109a2f8c266326039 (cited), flemish-energy-decree-2010/p-db06daf4ebb5fdc9dc731857 (cited), flemish-energy-decree-2010/p-6a077dafb3719aa7f53117c9 (context), flemish-energy-decree-2010/p-8e55be03def2acda0a1ddee4 (cited), flemish-energy-decree-2010/p-b589253a5f06ef61c54663e9 (context), flemish-energy-decree-2010/p-bf3cecf6427596028939939b (context), flemish-energy-decree-2010/p-cb22eddf04782123d78b1640 (context), flemish-energy-decree-2010/p-3f51cda80debefbb7ace5494 (cited), flemish-energy-decree-2010/p-f9b878520cceecf939adbf42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9","kind":"deadline","title":"Flemish Energiebesluit art. 7.9.3/1, § 4 (unchanged from 1 January 2027): the energy house files its compensation claim with VEKA by 15 March of each calendar year, except for the coaching compensations paid per quarter under §§ 4/1 to 4/3","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"De vergoedingen, vermeld in paragraaf 2, worden op de volgende wijze beschikbaar gesteld na indiening van een schuldvordering door het energiehuis bij het VEKA uiterlijk op 15 maart van elk kalenderjaar:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"In afwijking van paragraaf 4 wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 4°, en vijfde lid, op de volgende wijze beschikbaar gesteld:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"In afwijking van paragraaf 4 en met behoud van toepassing van paragraaf 4/1 wordt de vergoeding, vermeld in paragraaf 2, tweede lid, 6°, op de volgende wijze beschikbaar gesteld:"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"In afwijking van paragraaf 4 en met behoud van toepassing van paragrafen 4/1 en 4/2, wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 7°, en zevende lid, op de volgende wijze beschikbaar gesteld:"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Het energiehuis rapporteert per trimester aan het VEKA, dat daarvoor een sjabloon beschikbaar stelt"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-4d081d0bea5726fed372247b","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Aan energiehuizen die een samenwerkingsovereenkomst hebben gesloten, als vermeld in artikel 7.9.1, § 1, eerste lid, wordt, binnen de begrotingskredieten en maximaal tot in het kalenderjaar 2029, voor de uitvoering van de basistaken, vermeld in artikel 7.9.2/1, § 1, een jaarlijkse vergoeding toegekend voor de personeels- en werkingsmiddelen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"1° -een voorschot van 70 % wordt uiterlijk tegen 15 april van elk kalenderjaar betaald;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"2° -het saldo van 30 % wordt uitbetaald nadat het VEKA heeft vastgesteld dat de voorwaarden waaronder de vergoeding is toegekend, nageleefd zijn en dat de vergoeding aangewend is voor de doeleinden waarvoor ze is verleend nadat een financieel verslag is ingediend, waarvan de minister het model bepaalt, en een functionele verantwoording."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-f4ef2c8109a2f8c266326039","versionId":"1552306","versionStart":"2027-01-01","quote":"De vergoedingen, vermeld in paragraaf 2, worden op de volgende wijze beschikbaar gesteld na indiening van een schuldvordering door het energiehuis bij het VEKA uiterlijk op 15 maart van elk kalenderjaar:"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-f4ef2c8109a2f8c266326039","versionId":"1552306","versionStart":"2027-01-01","quote":"1° -een voorschot van 70 % wordt uiterlijk tegen 15 april van elk kalenderjaar betaald;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-f4ef2c8109a2f8c266326039","versionId":"1552306","versionStart":"2027-01-01","quote":"2° -het saldo van 30 % wordt uitbetaald nadat het VEKA heeft vastgesteld dat de voorwaarden waaronder de vergoeding is toegekend, nageleefd zijn en dat de vergoeding aangewend is voor de doeleinden waarvoor ze is verleend nadat een financieel verslag is ingediend, waarvan de minister het model bepaalt, en een functionele verantwoording."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-f4ef2c8109a2f8c266326039","versionId":"1552306","versionStart":"2027-01-01","quote":"In afwijking van paragraaf 4 wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 4°, en zevende lid, op de volgende wijze beschikbaar gesteld:"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-f4ef2c8109a2f8c266326039","versionId":"1552306","versionStart":"2027-01-01","quote":"In afwijking van paragraaf 4 en met behoud van toepassing van paragraaf 4/1 wordt de vergoeding, vermeld in paragraaf 2, tweede lid, 6°, op de volgende wijze beschikbaar gesteld:"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-f4ef2c8109a2f8c266326039","versionId":"1552306","versionStart":"2027-01-01","quote":"In afwijking van paragraaf 4 en met behoud van toepassing van paragrafen 4/1 en 4/2, wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 7°, en negende lid, op de volgende wijze beschikbaar gesteld:"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-8e55be03def2acda0a1ddee4","versionId":"1552306","versionStart":"2027-01-01","quote":"Aan energiehuizen die een samenwerkingsovereenkomst hebben gesloten, als vermeld in artikel 7.9.1, § 1, eerste lid, wordt, binnen de begrotingskredieten en maximaal tot in het kalenderjaar 2029, voor de uitvoering van de basistaken, vermeld in artikel 7.9.2/1, § 1, een jaarlijkse vergoeding toegekend voor de personeels- en werkingsmiddelen."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Het VEKA betaalt op basis van de rapportering, vermeld in het tweede lid, per trimester de bedragen, vermeld in het eerste lid, uit aan het energiehuis."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-24f323d9f76b3516c90d3851","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Het VEKA betaalt op basis van de rapportage, vermeld in het tweede lid, per trimester de vergoedingen uit aan het energiehuis."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-db06daf4ebb5fdc9dc731857","versionId":"1552306","versionStart":"2027-01-01","quote":"Het VEKA betaalt op basis van de rapportering, vermeld in het tweede lid, per trimester de bedragen, vermeld in het eerste lid, uit aan het energiehuis."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-3f51cda80debefbb7ace5494","versionId":"1552303","versionStart":"2026-10-26","versionEnd":"2026-12-31","quote":"kan de minister met een energiehuis, dat optreedt als kredietgever, als erkenning een samenwerkingsovereenkomst sluiten."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-10bd269bc9ac16cce5d469ad","versionId":"1535851","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Het bedrag van de totale uitbetaalde vergoeding is afhankelijk van het behalen van streefwaarden en mijlpalen voor de prestaties die verbonden zijn aan de basistaken"}],"actor":{"text":"Energy house (energiehuis) that has concluded the cooperation agreement of art. 7.9.1, § 1, first paragraph with the minister and receives the annual compensation for its basic tasks under art. 7.9.3/1","evidenceIds":["e1","e6","e9","e15","e19"]},"action":{"text":"Files a claim (schuldvordering) with VEKA no later than 15 March of each calendar year; the compensations of § 2 are then made available as a 70% advance, paid by 15 April, and a 30% balance after VEKA's check of compliance and use on the basis of a financial report and a functional justification","evidenceIds":["e1","e7","e8","e9","e10","e11"]},"conditions":[{"text":"The total compensation paid depends on reaching the targets and milestones agreed for the basic tasks (§ 3).","evidenceIds":["e20"]}],"exceptions":[{"text":"By derogation from § 4, the compensations covered by §§ 4/1, 4/2 and 4/3 (in substance, the coaching for energy renovation under art. 7.9.2/1, § 1, first paragraph, 6°, the photovoltaic and energy-community coaching, and the collective coaching under 7.9.2/1, § 1, first paragraph, 9°) are paid by VEKA per quarter on the basis of the energy house's quarterly reporting on a VEKA template, not on the 15 March claim. The cross-references to § 2 in §§ 4/1 and 4/3 are reproduced as written; their exact mapping onto the paragraphs of § 2 is a reading.","evidenceIds":["e2","e3","e4","e5","e12","e13","e14","e16","e17","e18"]}],"timing":[{"text":"Claim no later than 15 March of each calendar year; advance of 70% paid by 15 April of that year. § 4 has the same text in the version from 1 January 2027.","evidenceIds":["e1","e7","e9","e10"]},{"text":"The compensation is granted at most until calendar year 2029 (§ 1; same in the version from 1 January 2027).","evidenceIds":["e6","e15"]}],"limitations":["Archived article 7.9.3/1 is quoted in version 1535851 (1 January to 31 December 2026) and version 1552306 (from 1 January 2027). These are the publisher's dates, not verified commencement dates.","From 1 January 2027 the amounts and calculation rules of § 2, the ceiling in § 1 (from 15 to 20 million euro a year), the cross-references in §§ 4/1 and 4/3 and the indexation in § 6 change; § 4 does not. The decree that makes these changes is not archived, so whether it has a transitional rule for the 2026 compensations is UNKNOWN.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","LR5 improvement 2026-12-17: added the §§ 4/1-4/3 derogations (quarterly payment on reporting) as exceptions, the art. 7.9.1 cooperation-agreement scope and the 2029 end of the scheme (§ 1), and the 2027 future version keeping § 4. Quotations re-checked against the archived text.","LR7 improvement 2026-12-24: the version from 1 January 2027 is now quoted next to the one ending on 31 December 2026, because § 4 continues. The 70% and 30% instalments and the quarterly payment are now supported by quotes, the agreement is with the minister (the record said the Flemish Region), and the dependence on targets in § 3 is stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.9.3/1 (1 January 2026). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version from 1 January 2027 shows no end date; later amendments not checked. § 1 grants the compensation at most until calendar year 2029."},"verifiedOn":"2026-12-24"}}
```

## lk-c8c22825-c590-4228-a000-13bbc3d4e5f6

- inputSha256: `2c72d8f0bc6b7efc2db3269af2fc633cf91627d04dbd49979b76855fcedaff79`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-0b75e7832d44e4e17136701f (context), flemish-energy-decree-2010/p-c8c22825c5901228700013bb (cited), flemish-energy-decree-2010/p-bb395840a5aba82816657dca (context), flemish-energy-decree-2010/p-2a1acc49ff737f3dd350cc60 (cited), flemish-energy-decree-2010/p-e330c2f301946885529868c7 (cited), flemish-energy-decree-2010/p-8b96a4e8fc53106f21a3956f (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (cited), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (context), flemish-energy-decree-2010/p-c1bd7ff91e1e6804818b7f0f (context), flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-decree-2010/p-340f1787b5a6bce02506ad24 (cited), flemish-energy-decree-2010/p-e750025e269678049f07e8e4 (cited), flemish-energy-decree-2010/p-db54228601a030646c1d5822 (context), flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-1f0f79bf74edb0703a48bbfc (context), flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-5cf67ef2fa6c30d992eaa375 (cited), flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-5d0c73a3ee69cd1d213a4549 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8c22825-c590-4228-a000-13bbc3d4e5f6","kind":"financial","title":"Flemish Energiebesluit art. 6.4.1/1/5: premium of 50%, at most 400 euro, for a control device for existing accumulation heating, electric boilers or heat pumps, only for investments carried out and invoiced from 1 January 2021 to 31 December 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024 een premie aan de investeerder in de installatie van apparaten die de bestaande apparatuur bij accumulatieverwarming, elektrische boilers en warmtepompen sturen om het eigenverbruik in bijna-realtime te verhogen, elektrische belastingen te verschuiven naar perioden waarin er een overvloed aan elektriciteit wordt geproduceerd of het energieverbruik van de afnemer te verminderen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De premie bedraagt 50% van het factuurbedrag voor het sturingsapparaat, vermeld in het eerste lid, met een maximum van 400 euro."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"Per EAN-code kan maximaal één premie, als vermeld in het eerste lid, worden toegekend."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-e330c2f301946885529868c7","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-4577b1a19432b7e0c57f1fbb","versionId":"1536095","versionStart":"2026-01-01","quote":"§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:\n1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;\n2° de individuele investeerder, voor werkzaamheden aan privatieve delen."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-4577b1a19432b7e0c57f1fbb","versionId":"1536095","versionStart":"2026-01-01","quote":"In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1acc49ff737f3dd350cc60","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1acc49ff737f3dd350cc60","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-e750025e269678049f07e8e4","versionId":"1545978","versionStart":"2027-01-01","quote":"§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021."},{"id":"e14","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-5cf67ef2fa6c30d992eaa375","quote":"het ministerieel besluit van 23 mei 2022 tot vaststelling van de nadere regels en technische vereisten en de hoogten van de premies, trajectbegeleidingen en collectieve renovatieprojecten, vermeld in artikels 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/5, 6.4.1/5/2"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in dit artikel moeten voldoen om in aanmerking te komen voor de premie, vermeld in het eerste lid."}],"actor":{"text":"Investor installing a qualifying control device for existing accumulation heating, electric boilers or heat pumps (in a co-owned residential building with an association of co-owners: the association for common parts, the individual investor for private parts)","evidenceIds":["e1","e7"]},"action":{"text":"May receive the premium from the electricity distribution system operator for a qualifying installation","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Investment executed and invoiced from 1 January 2021 through 31 December 2024; the premium can only be paid for invoices dated within the 24 months before the application date.","evidenceIds":["e1","e4"]},{"text":"The premium can only be applied for after the final invoice for the works has been issued (art. 6.4.1/6, § 5, first paragraph; the version from 1 January 2027 still covers this premium).","evidenceIds":["e9","e11"]},{"text":"The minister can set technical requirements that the works, products and installations must meet; a ministerial decree of 23 May 2022 sets such rules for this premium among others.","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"By derogation from art. 6.4.1/1/5, the premium is not granted to woonmaatschappijen for dwellings, housing units and residential buildings covered by their tasks under art. 4.40 of the Vlaamse Codex Wonen van 2021 (art. 6.4.1/6, § 6; same wording in the version from 1 January 2027).","evidenceIds":["e5","e13"]},{"text":"In residential buildings in forced co-ownership with an association of co-owners, the premium goes to the association for works on common parts and to the individual investor for works on private parts; for a joint investment with a joint invoice and the written agreement of all individual investors, the association may apply in their name and for their account (art. 6.4.1/2, § 1, version from 1 January 2026).","evidenceIds":["e7","e8"]}],"timing":[{"text":"No new investments qualify (works and invoices after 31 December 2024 are excluded). Because only invoices dated within the 24 months before the application can be paid, the last applications for invoices dated 31 December 2024 fall at about the end of December 2026; the exact last day depends on how the 24-month period is counted, which the text does not specify.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"50% of the invoice amount for the control device, capped at EUR 400; one premium per EAN code.","evidenceIds":["e2","e3"]},{"text":"Each premium, and the sum of premiums paid under the listed articles, can never exceed the total invoice amount excluding VAT for the eligible investment costs (art. 6.4.1/6, § 5, fourth paragraph; same wording in the version from 1 January 2027).","evidenceIds":["e10","e12"]}],"limitations":["Archived article 6.4.1/1/5, publisher version 1454224, starts on 10 September 2022 and has no recorded end date. This is the publisher's date, not a verified commencement date.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical investment window ended on 31 December 2024; not an open scheme for new investments (see timing for the last application date).","LR5 improvement 2026-12-17: added the woonmaatschappij exclusion of art. 6.4.1/6, § 6 (quoted in version 1527401, to 2026-12-31; version 1545978 from 2027-01-01 has the same wording; the exclusion is also stated in lk-886f278a-b436-49d1-9fff-245841989d20 and its 2027 successor lk-d33d491d-5d84-4b7d-b8f6-a04470e36413), the co-ownership allocation of art. 6.4.1/2, § 1 (version 1536095 from 2026-01-01, the only archived version; the allocation rule before 2026 was not read), the final-invoice rule and invoice-amount cap of art. 6.4.1/6, § 5, and the last application date derived from the 24-month invoice window. Art. 6.4.1/1/5 has one archived version and is not amended by the decree of 29 May 2026.","The minister could set technical requirements (last paragraph of art. 6.4.1/1/5). A ministerial decree of 23 May 2022 did so for this premium among others; its text is not archived and its requirements are UNKNOWN. Distribution network operator forms and pages are not law.","LR7 improvement 2026-12-24: the 2027 version of art. 6.4.1/6, §§ 5 and 6 is now quoted next to the version that ends on 31 December 2026 (the rules used here do not change), the title states the amount and the investment period, and the legal validity is recorded. The ministerial decree of 23 May 2022 is known only from the title of its amending decree of 29 June 2022 (e14)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-09-10","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.1/1/5, the main passage. It covers investments carried out and invoiced from 1 January 2021. The co-ownership rule is quoted from a version starting on 1 January 2026."},"applicationUntil":{"status":"UNKNOWN","note":"The article has no recorded end date. Its invoice window makes it unusable for applications made more than 24 months after 31 December 2024; the text does not say how the 24 months are counted, so no exact last day is stated."},"verifiedOn":"2026-12-24"}}
```

## lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f

- inputSha256: `340a9d7c58ebbf5225ff19d498034acbab827b357e6ec00f66d7c19a602d3616`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2a25f128679f322b5e3df4a2 (context), flemish-vlarel-2010/p-efaba3f47c17a52d8a6294cc (cited), flemish-vlarel-2010/p-fdac1d6257da55cc3161f15a (cited), flemish-vlarel-2010/p-04860d613f02cc62d8c15e96 (cited), flemish-vlarel-2010/p-24139afa5fda34afe0bffdc9 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a948a532dd75c9691d9488ba (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ebd2c53ff3e35551fd2835fa (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (context), flemish-vlarel-2010/p-55aeb75fec277ebf43872f2b (cited), flemish-vlarel-2010/p-482fa78652b49843b57c8df2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-0e8c2a379fa91ff41f199a3a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9c71cff23ff7ea37b50ee366 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ffd13984297c0ee266b3748e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aa74449171bcb7b198ee4ed7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-92aed85c975801910d0c3d5c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3a03fceab1e064b7456bbe8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f2816fb8b96d4590983c61b3 (cited), flemish-environment-amendment-decree-2016-03-18/p-273fe3dfb2a358c06abddf02 (context), flemish-environment-amendment-decree-2016-03-18/p-602912bee6da37721e2e4b51 (cited), flemish-environment-amendment-decree-2016-03-18/p-cfd31091414cd62585632fdd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f","kind":"obligation","title":"VLAREL art. 41, §§ 1-2, applicable until 31 December 2026 (repealed from 1 January 2027): a recognised environmental coordinator (art. 6, 3°, a)) follows continuing training in environmental science, including environmental technology and law, and in the tasks under the decree on environmental policy, at least thirty hours per calendar year; seminars, study days and the like count only if their content concerns environmental issues in general; the hours of the supplementary course of annex 2 followed that year are credited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-efaba3f47c17a52d8a6294cc","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"ART. 41. (vanaf 2016-09-05 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht, alsook inzake de taken, vermeld in het decreet Milieubeleid door cursussen, seminaries, studiedagen, en dergelijke te volgen. Seminaries, studiedagen en dergelijke komen alleen in aanmerking als de inhoud van de bijscholing betrekking heeft op de leefmilieuproblematiek in het algemeen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-04860d613f02cc62d8c15e96","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De milieucoördinator is evenwel vrijgesteld van het volgen van de bijscholing in een bepaald kalenderjaar voor het aantal uren dat hij in datzelfde kalenderjaar de aanvullende vorming volgt, als vermeld in bijlage 2, die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ebd2c53ff3e35551fd2835fa","versionStart":"2027-01-01","quote":"wordt onderafdeling 3, die bestaat uit artikel 41, opgeheven."},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-55aeb75fec277ebf43872f2b","versionStart":"2027-01-01","quote":"ART. 41. (vanaf 2027-01-01)\n..."},{"id":"e14","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"1° punt 3° wordt opgeheven;"},{"id":"e15","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-aa74449171bcb7b198ee4ed7","versionStart":"2026-11-03","quote":"De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar"},{"id":"e16","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e17","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e18","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-602912bee6da37721e2e4b51","versionStart":"2016-09-05","quote":"Aan artikel 41 van hetzelfde besluit wordt een paragraaf 3 toegevoegd, die luidt als volgt :"}],"actor":{"text":"An environmental coordinator recognised under VLAREL art. 6, 3°, a).","evidenceIds":["e2","e10"]},"action":{"text":"Follows continuing training in environmental science, including environmental technology and law, and in the tasks under the decree on environmental policy, through courses, seminars, study days and the like, at least thirty hours per calendar year.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Seminars, study days and the like count only if the content of the training concerns environmental issues in general.","evidenceIds":["e2"]}],"exceptions":[{"text":"The coordinator is exempt from the training in a calendar year for the number of hours it follows the supplementary course of annex 2 in that same year.","evidenceIds":["e4"]}],"timing":[{"text":"The quoted art. 41 version is dated from 5 September 2016 to 31 December 2026. On 5 September 2016 a third paragraph was added; the text read for that date does not say that §§ 1 and 2 changed.","evidenceIds":["e1","e18"]},{"text":"Art. 41 is repealed from 1 January 2027, together with the recognition category of art. 6, 3°.","evidenceIds":["e11","e12","e13","e14"]},{"text":"VLAREM II art. 4.1.9.2.2, § 4 requires at least thirty hours of continuing training per calendar year of every environmental coordinator from 3 November 2026, recognised or not, and has no end date in the archived text.","evidenceIds":["e15"]},{"text":"A person recognised by the Flemish minister on an application filed before 1 January 2027 may, by derogation from the degree and experience conditions of VLAREM II art. 4.1.9.2.2, §§ 2 and 3, be or stay appointed as environmental coordinator at the level and for the installations for which that was possible before, and for similar ones.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"At least thirty hours per calendar year.","evidenceIds":["e3"]}],"limitations":["The conflict-of-interest bar of art. 41, § 3 is in the separate proposition lk-c25a0221-8219-47d1-a83f-4a8a194fa779.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","Art. 6, 3°, a) is quoted from the version from 11 to 31 December 2026; the version from 1 January to 10 December 2026 has the same wording. Annex 2 (content of the supplementary course) was not read.","Art. 6, 3°, a) still refers to VLAREM II art. 4.1.9.1.2, § 2, 2°, d), although section 4.1.9 of VLAREM II was replaced from 3 November 2026 (art. 15 of the decree of 1 October 2026). Until 1 January 2027 the new art. 4.1.9.2.2, §§ 2 and 3 requires VLAREL recognition for a coordinator who is not the operator's employee and is appointed for two or more installations that do not form one environmental technical unit (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde).","Only the recognition ends. The duty of certain operators to appoint an environmental coordinator stays: art. 3.2.1 of the decree of 5 April 1995 (version from 3 November 2026, lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b) and VLAREM II art. 4.1.9.2.1 (lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a).","The training duty of VLAREM II art. 4.1.9.2.2, § 4 is stated in lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a.","The rule binds the recognised coordinator, not the company that hires it. Flie may record the name, recognition number and documents the company enters as the company's own unvalidated entry, but must not mark a coordinator as recognised, compliant or suitable on that basis.","Split on 23 December 2026 from lk-d504a903-dbd9-4052-98d0-78575e0a1e94, which joined the training duty of §§ 1-2 and the prohibition of § 3.","LR7 improvement 2026-12-24: the end date and repeal are recorded with the amending articles, the parallel duty in VLAREM II and the transitional rule for recognised persons are quoted, and the start date is corrected: 5 September 2016 is the start of the article version, not shown to be the start of §§ 1-2.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d504a903-dbd9-4052-98d0-78575e0a1e94","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor (art. 41, §§ 1-2, training duty) of the compound original, from the same archived text."}],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The version is dated from 5 September 2016 because § 3 was added on that date; when §§ 1 and 2 first applied in this wording was not checked."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11","e12","e13"],"note":"Exclusive end: art. 56 of the decree of 1 October 2026, in force on 1 January 2027 under its art. 75."},"repeal":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11","e12"],"note":"Art. 56 of the decree of 1 October 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-c25a0221-8219-47d1-a83f-4a8a194fa779

- inputSha256: `f2ffc27500ca47f0357e692b7e3d625bfaa9b85412cb2a92c44ba7743969b018`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2a25f128679f322b5e3df4a2 (context), flemish-vlarel-2010/p-efaba3f47c17a52d8a6294cc (cited), flemish-vlarel-2010/p-fdac1d6257da55cc3161f15a (cited), flemish-vlarel-2010/p-04860d613f02cc62d8c15e96 (context), flemish-vlarel-2010/p-24139afa5fda34afe0bffdc9 (cited), flemish-vlarel-2010/p-b0742bf4b13ffe39e5225459 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a948a532dd75c9691d9488ba (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ebd2c53ff3e35551fd2835fa (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (context), flemish-vlarel-2010/p-55aeb75fec277ebf43872f2b (cited), flemish-vlarel-2010/p-482fa78652b49843b57c8df2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-0e8c2a379fa91ff41f199a3a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9c71cff23ff7ea37b50ee366 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ffd13984297c0ee266b3748e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fd99bcfdc7dd74bef04b522a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-dc46505f55679f063b3a7d2b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d5be4561dea918922e66005a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3a03fceab1e064b7456bbe8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f2816fb8b96d4590983c61b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aa74449171bcb7b198ee4ed7 (context), flemish-environment-amendment-decree-2016-03-18/p-273fe3dfb2a358c06abddf02 (context), flemish-environment-amendment-decree-2016-03-18/p-602912bee6da37721e2e4b51 (cited), flemish-environment-amendment-decree-2016-03-18/p-cfd31091414cd62585632fdd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1cc554df50c6197ef1bec824 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f8a3ba5f2b829d2e7c74c4a3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c25a0221-8219-47d1-a83f-4a8a194fa779","kind":"prohibition","title":"VLAREL art. 41, § 3, applicable from 5 September 2016 until 31 December 2026 (repealed from 1 January 2027): a recognised environmental coordinator (art. 6, 3°, a)) may not use its recognition where it holds, in law or in fact, a management mandate or function at the client; the client, itself or through an intermediary, holds one at the recognised person; it is related by blood or marriage to the client up to the third degree in the direct line or the fourth degree collaterally; there are financial ties between it and the client; or it is directly or indirectly, wholly or partly, controlled or managed by the client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-efaba3f47c17a52d8a6294cc","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"ART. 41. (vanaf 2016-09-05 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-24139afa5fda34afe0bffdc9","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator mag zijn erkenning niet gebruiken als :\n1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;\n2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;\n3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;\n4° er financiële banden zijn tussen hem en de opdrachtgever;\n5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ebd2c53ff3e35551fd2835fa","versionStart":"2027-01-01","quote":"wordt onderafdeling 3, die bestaat uit artikel 41, opgeheven."},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-55aeb75fec277ebf43872f2b","versionStart":"2027-01-01","quote":"ART. 41. (vanaf 2027-01-01)\n..."},{"id":"e14","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"1° punt 3° wordt opgeheven;"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-dc46505f55679f063b3a7d2b","versionStart":"2026-11-03","quote":"De milieucoördinator neemt daarbij een objectieve en onafhankelijke houding aan."},{"id":"e16","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e17","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e18","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-602912bee6da37721e2e4b51","versionStart":"2016-09-05","quote":"§ 3. De erkende milieucoördinator mag zijn erkenning niet gebruiken als :"},{"id":"e19","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-602912bee6da37721e2e4b51","versionStart":"2016-09-05","quote":"ART 236. (vanaf 2016-09-05)"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f8a3ba5f2b829d2e7c74c4a3","versionStart":"2026-11-03","quote":"oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als"}],"actor":{"text":"An environmental coordinator recognised under VLAREL art. 6, 3°, a).","evidenceIds":["e2","e5","e10"]},"action":{"text":"May not use its recognition for a client with which one of the five listed links exists.","evidenceIds":["e5"]},"conditions":[{"text":"The links are: (1) the coordinator holds, in law or in fact, management mandates or functions at the client; (2) the client, itself or through an intermediary, holds, in law or in fact, management mandates or functions at the recognised person; (3) the coordinator is related by blood or marriage to the client up to the third degree in the direct line and up to the fourth degree collaterally; (4) there are financial ties between the coordinator and the client; (5) the coordinator is directly or indirectly, wholly or partly, controlled or managed by the client.","evidenceIds":["e5"]}],"timing":[{"text":"The prohibition was added to art. 41 from 5 September 2016 and applies until 31 December 2026.","evidenceIds":["e1","e18","e19"]},{"text":"Art. 41 is repealed from 1 January 2027, together with the recognition category of art. 6, 3°.","evidenceIds":["e11","e12","e13","e14"]},{"text":"From 3 November 2026 VLAREM II art. 4.1.9.2.2 sets its own rules for every environmental coordinator: an objective and independent attitude (§ 7), and no advisory, supervisory or deciding function as public staff that can concern the appointment or tasks as coordinator, with an exception for staff of an association of municipalities (§ 5). The archived text of that article does not repeat the five links listed here.","evidenceIds":["e15","e20"]},{"text":"A person recognised by the Flemish minister on an application filed before 1 January 2027 may, by derogation from the degree and experience conditions of VLAREM II art. 4.1.9.2.2, §§ 2 and 3, be or stay appointed as environmental coordinator at the level and for the installations for which that was possible before, and for similar ones.","evidenceIds":["e16","e17"]}],"limitations":["The training duty of art. 41, §§ 1-2 is in the separate proposition lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","Art. 6, 3°, a) is quoted from the version from 11 to 31 December 2026; the version from 1 January to 10 December 2026 has the same wording.","Art. 6, 3°, a) still refers to VLAREM II art. 4.1.9.1.2, § 2, 2°, d), although section 4.1.9 of VLAREM II was replaced from 3 November 2026 (art. 15 of the decree of 1 October 2026). Until 1 January 2027 the new art. 4.1.9.2.2, §§ 2 and 3 requires VLAREL recognition for a coordinator who is not the operator's employee and is appointed for two or more installations that do not form one environmental technical unit (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde).","Only the recognition ends. The duty of certain operators to appoint an environmental coordinator stays: art. 3.2.1 of the decree of 5 April 1995 (version from 3 November 2026, lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b) and VLAREM II art. 4.1.9.2.1 (lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a).","The terms used (management mandate, financial ties, control) are not defined in art. 41; their meaning for a given relationship is a question for a human. Whether one of these links can still conflict with the independence required by VLAREM II after 31 December 2026 is not stated in the text.","The rule binds the recognised coordinator, not the company that hires it. Flie may record the name, recognition number and documents the company enters as the company's own unvalidated entry, but must not mark a coordinator as recognised, compliant or suitable on that basis.","Split on 23 December 2026 from lk-d504a903-dbd9-4052-98d0-78575e0a1e94, which joined the training duty of §§ 1-2 and the prohibition of § 3.","LR7 improvement 2026-12-24: the start date (art. 236 of the decree of 18 March 2016), the end date and the repeal are recorded with evidence, and the open question about VLAREM II is answered from art. 4.1.9.2.2, §§ 5 and 7.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d504a903-dbd9-4052-98d0-78575e0a1e94","evidenceIds":["e1","e5"],"note":"Atomic successor (art. 41, § 3, prohibition) of the compound original, from the same archived text."}],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e18","e19"],"note":"Art. 236 of the Flemish Government decree of 18 March 2016 added § 3 from this date."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11","e12","e13"],"note":"Exclusive end: art. 56 of the decree of 1 October 2026, in force on 1 January 2027 under its art. 75."},"repeal":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11","e12"],"note":"Art. 56 of the decree of 1 October 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae

- inputSha256: `f93af39cf6e65118cdd79db9e8b8decc14a0ff02f3539de1949b6495dc94493f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (context), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (cited), flemish-vlarebo-2007/p-d4d76ff88a70c20acd83373a (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-environment-technical-amending-decree-2026-10-16/p-d3dd41999c4ea68c3bfe54d5 (context), flemish-environment-technical-amending-decree-2026-10-16/p-1612002cee4a8046ecec32ac (cited), flemish-environment-technical-amending-decree-2026-10-16/p-d4f8dde7c5de25cdcafcbd45 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context), flemish-vlarebo-2007/p-275a7ab8bc2dc879000dafe7 (context), flemish-vlarebo-2007/p-b2fec9a6ae9ef50980dfefdd (cited), flemish-vlarebo-2007/p-274654b9aaab19d3017fdebb (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae","kind":"deadline","title":"VLAREBO art. 62 (wording of 23 February 2017 to 5 December 2026): operators of category A risk installations had to carry out a first exploratory soil investigation by set dates and then one every twenty years","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-5c3e48a5bca3b385c4cebe29","versionId":"1310286","versionStart":"2017-02-23","versionEnd":"2026-12-05","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-5c3e48a5bca3b385c4cebe29","versionId":"1310286","versionStart":"2017-02-23","versionEnd":"2026-12-05","quote":"1° een eerste maal :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-5c3e48a5bca3b385c4cebe29","versionId":"1310286","versionStart":"2017-02-23","versionEnd":"2026-12-05","quote":"a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-5c3e48a5bca3b385c4cebe29","versionId":"1310286","versionStart":"2017-02-23","versionEnd":"2026-12-05","quote":"b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-5c3e48a5bca3b385c4cebe29","versionId":"1310286","versionStart":"2017-02-23","versionEnd":"2026-12-05","quote":"c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-5c3e48a5bca3b385c4cebe29","versionId":"1310286","versionStart":"2017-02-23","versionEnd":"2026-12-05","quote":"d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-5c3e48a5bca3b385c4cebe29","versionId":"1310286","versionStart":"2017-02-23","versionEnd":"2026-12-05","quote":"2° vervolgens periodiek om de twintig jaar."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid"},{"id":"e9","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1612002cee4a8046ecec32ac","quote":"wordt de zinsnede \"de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO'\" vervangen door de zinsnede \"kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid,\"."},{"id":"e10","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e11","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b2fec9a6ae9ef50980dfefdd","versionId":"1106293","versionStart":"2008-06-01","quote":"Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Operators of risk installations marked A in the category column of annex I to VLAREBO or in the VLAREBO column of annex 1 to VLAREM I, and of those marked A* or B* with the storage named in the conditions","evidenceIds":["e1"]},"action":{"text":"Had to carry out exploratory soil investigations at their own cost according to the schedule of art. 62.","evidenceIds":["e1"]},"conditions":[{"text":"A* counted for an installation with underground storage or a combination of underground and aboveground storage; B* counted here for an installation with only aboveground storage.","evidenceIds":["e1"]}],"exceptions":[{"text":"Some installations are not regarded as risk installations: those closed before 11 February 1946, temporary installations, mobile or movable installations, certain functional paving with waste materials, and installations within soil remediation works covered by a declaration of conformity (art. 21, second paragraph, in the version from 12 February 2024).","evidenceIds":["e13"]}],"timing":[{"text":"First investigation, operation started before 29 October 1995: before 31 December 2013. Started between 29 October 1995 and the entry into force of VLAREBO (1 June 2008): before 31 December 2017.","evidenceIds":["e2","e3","e4","e12"]},{"text":"First investigation, operation started after the entry into force of VLAREBO: within twelve years after the start if no exploratory soil investigation was carried out on the land in the ten years before the start; within twenty years after the start if there was one.","evidenceIds":["e2","e5","e6","e12"]},{"text":"After that: every twenty years.","evidenceIds":["e7"]},{"text":"This wording ended on 5 December 2026. Art. 22 of the decree of 16 October 2026 replaced the reference to the VLAREM I list from 6 December 2026; that decree was published on 26 November 2026 and binds from the tenth day after publication. The duty and its schedule continue in the new wording.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Codex Vlaanderen version 1310286 of art. 62 (23 February 2017 to 5 December 2026). The start date is the publisher's; the decree of 10 February 2017 that led to this version was not read.","No executable rule, eligibility determination or government submission.","The wording from 6 December 2026 is in lk-7f3e39cc-e918-4491-a7e2-f38299378b16.","The quoted text names annex 1 of VLAREM I, which is not archived. The saved texts place the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 in annex 1 to VLAREM II (VLAREM II art. 1.1bis/1, version from 23 February 2017). Which rubrics carry the letters A, A* or B* was not read for this proposition.","LR7 improvement 2026-12-24: marked as a past wording with its end date and the text that ended it, the vague timing is replaced by the four start cases of art. 62, the exclusions of art. 21 are added, and each statement cites only the quotes that support it."],"lifecycle":{"state":"HISTORICAL","reason":"The wording ended on 5 December 2026. The duty continues with a new reference to the classification list in lk-7f3e39cc-e918-4491-a7e2-f38299378b16."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 62 (23 February 2017), the main passage. An earlier version may have applied before this date."},"applicationUntil":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e8","e9","e10","e11"],"note":"Exclusive, for this wording. Amended by art. 22 of the decree of 16 October 2026 without a separate commencement date, so from the tenth day after publication on 26 November 2026; this matches the Codex version date."},"verifiedOn":"2026-12-24"}}
```

## lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e

- inputSha256: `34314d812a9adf27d97a458c7754eb9ffb2be5e8787d5ca318b39fdfc46c7109`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (context), flemish-vlarem-ii-1995/p-e76e9843b113dddfa4e23507 (context), flemish-vlarem-ii-1995/p-2a4c5550dfc1173989d4f4f4 (cited), flemish-vlarem-ii-1995/p-9d6ec49501613d70f7803e6a (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-5fd40b9b6dd8fc2bb87ba737 (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-399e45470874fe8d9650c3a5 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-a6c7a841032d0aab62cdd0e3 (cited), flemish-vlarem-ii-1995/p-e8ce2e1eb0d0e72cd9d78dae (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-e4f523f4127488c874135744 (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-4b1a0de88dc34aeea92c3efb (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-f30ee0f8ffdd42bd60858c16 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-d68822e13a3dba0df44cceb3 (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-03d169e42b938a211fcfdf6d (context), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-468d1a7761cd6bc3ecd596d9 (cited), flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10/p-0532e8c87afddd55a6bf4b45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e","kind":"definition","title":"VLAREM II art. 1.1.2, definitions for dangerous products and combustible liquids (chapters 4.1, 5.17 and 6.5, sections 5.6.2 and 5.6.3; in force, version from 12 December 2026): a store (opslagplaats) is any room or place, in a building, underground or in the open air, where dangerous products or combustible liquids are kept in fixed tanks, portable containers or unpacked in a quantity exceeding the daily use per 24 hours; transport vehicles, production equipment, public shops for packagings up to 30 l or 30 kg (except products with hazard pictogram GHS01), integrated fuel tanks of fixed engines such as generators and pumps up to 2000 l, and fixed tanks for extinguishing or foam agents connected to an extinguishing or sprinkler installation are not stores","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)"},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :"},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;\nb) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :\na) transportvoertuigen;\nb) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-ee0fe76b5c0553a5cfea86c9","versionId":"1533300","versionStart":"2026-12-12","quote":"c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;\nd) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;\ne) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a4c5550dfc1173989d4f4f4","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :"},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-399e45470874fe8d9650c3a5","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a4c5550dfc1173989d4f4f4","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :\na) transportvoertuigen;\nb) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e12","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-399e45470874fe8d9650c3a5","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :\na) transportvoertuigen;\nb) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d6ec49501613d70f7803e6a","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;\nd) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;\ne) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;"},{"id":"e14","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-a6c7a841032d0aab62cdd0e3","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;\nd) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;\ne) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;"},{"id":"e15","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-f30ee0f8ffdd42bd60858c16","versionStart":"2017-02-23","quote":"8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :"},{"id":"e16","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-f30ee0f8ffdd42bd60858c16","versionStart":"2017-02-23","quote":"d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;"},{"id":"e17","sourceId":"flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10","passageId":"p-468d1a7761cd6bc3ecd596d9","versionStart":"2017-02-23","quote":"Dit besluit treedt in werking op 23 februari 2017 met uitzondering van :\n1° artikel 112;\n2° artikel 148, dat in werking treedt op 22 februari 2017;\n3° artikel 4 tot en met 6, die in werking treden op 1 januari 2018."}],"actor":{"text":"Anyone who keeps dangerous products or combustible liquids (for a contractor: fuel, oils, paints, gas cylinders, chemicals at a yard or site) and must decide whether the place is a 'store' for VLAREM II.","evidenceIds":["e2","e3"]},"action":{"text":"Treats as a store every room or place, in a building, underground or in the open air, where dangerous products or combustible liquids are kept in fixed tanks (filled at the place of use), portable containers (filled elsewhere) or unpacked, in a quantity exceeding the daily use per 24 hours.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The quantity kept exceeds the daily consumption per 24 hours.","evidenceIds":["e3"]},{"text":"Dangerous products are the substances and mixtures of art. 3 of the CLP Regulation (1272/2008). Combustible liquids (brandbare vloeistoffen) are liquids with a flash point above 60 °C and up to 250 °C that carry no CLP hazard pictogram on the basis of their labelling, and liquid fuels with such a flash point that do not carry pictogram GHS02.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Not stores: transport vehicles; production equipment in which the products are processed, with production-linked pumps and buffer tanks.","evidenceIds":["e5"]},{"text":"Not stores: shops open to the public selling dangerous products in packagings of at most 30 l or 30 kg (except GHS01 products); integrated fuel tanks of fixed engines such as generators, pumps and emergency generators with a water capacity of at most 2000 l; fixed tanks (including bladder tanks) for extinguishing or foam agents connected to an extinguishing or sprinkler installation.","evidenceIds":["e6"]}],"timing":[{"text":"The definition of a store, with the exclusions a) to d), was inserted in this wording by art. 3 of the decree of 10 February 2017 and has applied since 23 February 2017. Exclusion e) (tanks for extinguishing or foam agents) is not in that text; when it was added is not known.","evidenceIds":["e15","e16","e17","e6"]},{"text":"The current version of art. 1.1.2 starts on 12 December 2026; the definition and all five exclusions read the same in the versions from 3 November to 10 December 2026 and of 11 December 2026.","evidenceIds":["e1","e3","e5","e6","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"Shop packagings of at most 30 l or 30 kg; integrated engine fuel tanks of at most 2000 l water capacity.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen texts of VLAREM II art. 1.1.2. The version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) is quoted as current; it has no end date in the archive. The whole article was compared in its versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026: from 11 December only the air-quality definitions (deel 2) differ (art. 1 of the decree of 1 October 2026 on air quality), and from 12 December only the definitions on fugitive VOC emissions (art. 2, 4° to 14°, of the decree of 12 September 2025) and the spelling of one word in the definition 'locatie'. The definitions stated here, the other definitions of art. 1.1.2 they use and the articles and laws they name are written the same in all three versions. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Flammable liquids in the CLP sense fall under 'dangerous products' and not under 'brandbare vloeistoffen'; the English term 'combustible liquids' is used here to keep the two apart.","Whether a store is classified, and in which class, depends on the quantities in rubrics 6.4 and 17 of the classification list. Versions of art. 1.1.2 between 23 February 2017 and 3 November 2026 are not archived.","LR7 improvement 2026-12-24: moved the evidence to the version of art. 1.1.2 from 12 December 2026 after comparing the three versions (the definition is unchanged), added the start date of the definition (23 February 2017, except exclusion e)), removed the statement that no later version was archived, replaced the translation 'flammable liquids' by 'combustible liquids' with the statutory definition, and put the GHS01 limit of the shop exclusion in the title.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e15","e16","e17"],"note":"Start of the definition with exclusions a) to d); exclusion e) was added later, on a date not known from the archive."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 12 December 2026 has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6

- inputSha256: `56d1c6802b573ccafdfbfe27d99821348d9ce5c2c592dd3ee4fff4decabb259c`
- dependencyDigests: `{"lk-c3a006e8-ae94-428e-9469-85c41e2e846c": "c17d81262e983647865fe465a3f5ae4a22f5b0079a00c3147072eaddc14c6688"}`
- passages: flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (context), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (context), flemish-vlarel-2010/p-25a282975625d7921b7f5234 (context), flemish-vlarel-2010/p-6a50d54d2fddfcefb4c8a905 (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6","kind":"obligation","title":"VLAREL art. 55, § 2/2 (wording from 1 January 2025 to 31 December 2026; same wording in the version from 1 January 2027): a recognition is suspended by right if the yearly supervision fee of art. 54/1, § 2 is not paid after the recognised person has been given formal notice; the suspension starts thirty days after the date the notice is sent and lasts until the day the fee is paid, and the recognition lapses by right if the fee is still unpaid thirty days after the suspension began","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven"}],"actor":{"text":"A holder of a VLAREL recognition who owes the yearly supervision fee of art. 54/1, § 2.","evidenceIds":["e1","e3"]},"action":{"text":"Pay the supervision fee after the formal notice; if it stays unpaid, the recognition is suspended by right and then lapses by right.","evidenceIds":["e1"]},"conditions":[{"text":"The consequence follows only after a formal notice (ingebrekestelling) of the recognised person; § 2/2 does not say who sends it or in what form.","evidenceIds":["e1"]}],"timing":[{"text":"Suspension from thirty days after the date the formal notice is sent until the day the fee is paid; lapse by right if the fee is still unpaid thirty days after the suspension began.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Thirty days from sending the notice to the start of the suspension; thirty more days from the start of the suspension to the lapse.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): § 2/2 keeps the same wording in the art. 55 version from 1 January 2027 (passage p-40af349db8ce4902ccd16f5e, e2).","How a lapsed recognition is obtained again, and what follows for works carried out during the suspension, is not stated in § 2/2 and was not researched.","Art. 55, § 4 (versions from 1 January 2025 and from 1 January 2027, passages p-90bb5697c77a526a3d608f02 and p-ee65ef8e6b5eb45aab9672b2) obliges the competent division to inform the person of the suspension or lapse by right of the recognition; that paragraph is stated in lk-97f53fc1-6bea-4407-9767-4d84a566f683 and does not say that the suspension or lapse depends on the information. The force-majeure derogations of art. 55, §§ 3 and 3/0 (version from 1 January 2025) do not mention § 2/2.","LR5 improvement 2026-12-23: split from the compound record lk-47315b62-9bf3-4f48-9df3-9829e368f487, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined the yearly supervision fee of art. 54/1, § 2 with the separate suspension and lapse rule of art. 55, § 2/2 and presented the annex 18, B base amounts as the amounts payable; this record states only the suspension and lapse by right of art. 55, § 2/2. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","LR5 improvement 2026-12-24: after two blind Opus initial reviews of package lp-40ec0ace09328048f9a833ae (claude-w25-rev-a and claude-w25-rev-b) (one MINOR coverage finding), added the limitation on the information duty of art. 55, § 4. The rule stated is unchanged.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47315b62-9bf3-4f48-9df3-9829e368f487","evidenceIds":["e1"],"note":"Successor for the suspension and lapse rule of art. 55, § 2/2."},{"type":"DEPENDS_ON","target":"lk-c3a006e8-ae94-428e-9469-85c41e2e846c","evidenceIds":["e1","e3"],"note":"§ 2/2 applies to 'de retributie, vermeld in artikel 54/1, § 2', the yearly supervision fee recorded in the target."}]}
```

## lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde

- inputSha256: `b6e5a40f1cfaf6aa6b779a870b44be50007a84704c075f68bd96ecd3faa4a5d3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3a03fceab1e064b7456bbe8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f2816fb8b96d4590983c61b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-0e8c2a379fa91ff41f199a3a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9c71cff23ff7ea37b50ee366 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ffd13984297c0ee266b3748e (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-450c9af4a634cdc988605120 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-94e6a3a7c2f4cc3db956e103 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-59b06e74dbfee9427c9cc544 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3e6d1224b7c2e4595cb14930 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aa74449171bcb7b198ee4ed7 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-81502f1a4bb6c1c8a0fec8e9 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a948a532dd75c9691d9488ba (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ebd2c53ff3e35551fd2835fa (cited), flemish-vlarel-2010/p-15816095063903bab7f00bb9 (context), flemish-vlarel-2010/p-61589741969e7d047a5f0253 (cited), flemish-vlarel-2010/p-b5a98072ab1244c4ff762767 (context), flemish-vlarel-2010/p-efaba3f47c17a52d8a6294cc (context), flemish-vlarel-2010/p-fdac1d6257da55cc3161f15a (cited), flemish-vlarel-2010/p-04860d613f02cc62d8c15e96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde","kind":"amendment","title":"VLAREM II art. 4.1.9.2.2 §§ 2-3 and VLAREL amendments of the decree of 1 October 2026 (arts. 52, 53, 56, 59 and 64, in force 1 January 2027 under art. 75): only until 1 January 2027 must an environmental coordinator who is not the operator's employee and is appointed for two or more installations that do not form one technical unit be recognised under VLAREL; from 1 January 2027 VLAREL no longer has a recognition category, recognition conditions or a fee for environmental coordinators","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"1° punt 3° wordt opgeheven;"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-450c9af4a634cdc988605120","versionStart":"2027-01-01","quote":"1° in het eerste lid wordt de zinsnede “of een milieucoördinator als vermeld in artikel 6, 3°, a),” opgeheven;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3e6d1224b7c2e4595cb14930","versionStart":"2027-01-01","quote":"- milieucoördinatoren | 50 euro"},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3e6d1224b7c2e4595cb14930","versionStart":"2027-01-01","quote":"ART 64. (vanaf 2027-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"ART 52. (vanaf 2027-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :\na) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"3°...;"},{"id":"e15","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ffd13984297c0ee266b3748e","versionStart":"2027-01-01","quote":"wordt onderafdeling 3, die bestaat uit artikel 18 en 19, opgeheven."},{"id":"e16","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ebd2c53ff3e35551fd2835fa","versionStart":"2027-01-01","quote":"wordt onderafdeling 3, die bestaat uit artikel 41, opgeheven."},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-61589741969e7d047a5f0253","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 1. De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de milieucoördinator, vermeld in artikel 6, 3°, a)"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"§ 1. De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij"}],"actor":{"text":"Operator appointing an external (non-employee) environmental coordinator for two or more installations that do not together form one environmental technical unit.","evidenceIds":["e1","e8"]},"action":{"text":"Until 1 January 2027 that coordinator must be recognised as environmental coordinator under VLAREL. From 1 January 2027 VLAREL art. 6, 3° (environmental coordinators, and the verifiers of the statutory environmental audit) is repealed, together with the special recognition conditions (art. 18), the continuing-training and independence rules for recognised coordinators (art. 41), the reference to coordinators in art. 55, § 2/1 and the 50 euro fee row for environmental coordinators in annex 18.","evidenceIds":["e1","e8","e3","e4","e5","e13","e14","e15","e16","e17","e18"]},"timing":[{"text":"The recognition requirement of art. 4.1.9.2.2 §§ 2 and 3 applies from 3 November 2026 until 1 January 2027, so its last day is 31 December 2026; arts. 52, 53, 56, 59 and 64 of the decree take effect on 1 January 2027.","evidenceIds":["e1","e8","e2","e6","e7"]}],"quantities":[{"text":"Fee row removed: 50 euro for environmental coordinators.","evidenceIds":["e5"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","VLAREL is archived (flemish-vlarel-2010, Codex Vlaanderen, saved 9 December 2026) and was compared: art. 6, 3°, a) lists the environmental coordinator to 31 December 2026, and in the version from 1 January 2027 point 3° and arts. 18 and 41 have no content. The Official Gazette text of the amending decree was not compared.","Arts. 54, 55, 58 and 60 of the decree also change VLAREL from 1 January 2027 (references in arts. 28, 32 and 54/1, among others); they are not restated. The wording of VLAREL arts. 41 and 55 to 31 December 2026 is recorded in lk-d504a903-dbd9-4052-98d0-78575e0a1e94 and lk-7d67a560-96d0-4bf9-847d-2d2765587650 and their successors.","The joint appointment of one coordinator for several installations is governed by art. 3.2.1, §§ 4-5, of the DABM, stated in lk-83095565-0069-4baf-8f81-9b74e200b3d9. The qualification requirements that continue after 1 January 2027 are in lk-e3229298-5344-4f2b-acdf-0ff466ed524d.","LR7 improvement 2026-12-24: removed the remark that VLAREL is not archived and checked the record against it; the recognition category, conditions and continuing-training articles that end are now quoted; § 3 of art. 4.1.9.2.2 is quoted beside § 2; the end of the recognition requirement and the transitional rule for persons already recognised were added.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e8"],"note":"Start of the replaced section 4.1.9, which contains the quoted sentence. An earlier rule with a similar requirement was not examined for this record."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e8","e2","e3"],"note":"Exclusive end of the recognition requirement: its last day is 31 December 2026. The repeal of the VLAREL provisions takes effect on the same 1 January 2027 and has no end."},"transitional":[{"text":"A person recognised as environmental coordinator on an application filed before 1 January 2027 may, in derogation from the degree and experience requirements of the first subparagraph of §§ 2 and 3, be appointed and stay appointed for the level, installation, activity or technical unit for which that person was or could be appointed before, and for similar ones.","evidenceIds":["e9","e11","e10","e12"]}],"verifiedOn":"2026-12-24"}}
```

## lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b

- inputSha256: `da0e8e7f48439be2b23120759b561432804d082e975f818a6ea35c06244dd683`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (cited), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (context), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (cited), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (context), flemish-vlarel-2010/p-0332497988aacaed421cf48f (context), flemish-vlarel-2010/p-841d56a1f20c4cf7b72c1a7b (cited), flemish-vlarel-2010/p-9f4d0be9119fdb71d977fa93 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (cited), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (context), flemish-vlarel-2010/p-32af783b4909785f1322ab00 (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (cited), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b","kind":"definition","title":"Historical VLAREL art. 6, 5°, a), b), e) and f) (laboratory recognition categories, version from 1 January to 10 December 2026): a water laboratory sampled, measured, tested and analysed wastewater, surface water, groundwater and drinking water under the water acts, the groundwater decree and VLAREM titles II and III and could be recognised per subdomain; an air laboratory did so under the act of 28 December 1964 on air pollution and VLAREM titles II and III; a laboratory for waste and other materials did so under VLAREM titles II and III and the Materials Decree; a soil-remediation laboratory carried out analyses of soil under the Soil Decree and for VLAREM titles II and III; each recognition covered one or more packages of annex 3; the Flemish reference laboratory was deemed recognised in all laboratory disciplines","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"ART. 6. (vanaf 2026-01-01 tot 2026-12-10)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-418a79f396dce43d026840f9","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-418a79f396dce43d026840f9","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :\n1) afvalwater;\n2) oppervlaktewater;\n3) grondwater;\n4) drinkwater;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-418a79f396dce43d026840f9","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-841d56a1f20c4cf7b72c1a7b","versionStart":"2013-05-03","quote":"Het referentielaboratorium van het Vlaamse Gewest wordt geacht erkend te zijn als laboratorium in de verschillende disciplines en deeldomeinen als vermeld in artikel 6, 5°."},{"id":"e8","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”."},{"id":"e9","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-12ac68192c4242feb91982df","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-418a79f396dce43d026840f9","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"De minister kan de deeldomeinen voor een pakket vastleggen;"}],"actor":{"text":"Laboratories recognised under VLAREL art. 6, 5°, a) (water), b) (air), e) (waste and other materials) and f) (soil, subdomain soil remediation).","evidenceIds":["e2","e4","e5","e6"]},"action":{"text":"The water, air and waste categories covered sampling, measurements, tests and analyses in their field; the soil-remediation category covered analyses of soil only. Each recognition was for one or more packages of annex 3. A water laboratory could be recognised for one or more of the subdomains wastewater, surface water, groundwater and drinking water.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"The minister could set the subdomains for a package of the water discipline.","evidenceIds":["e12"]}],"exceptions":[{"text":"The reference laboratory of the Flemish Region (VITO, the Flemish Institute for Technological Research) was deemed recognised as a laboratory in the disciplines and subdomains of art. 6, 5°.","evidenceIds":["e7","e11"]}],"timing":[{"text":"This version of art. 6 applied from 1 January to 10 December 2026.","evidenceIds":["e1"]},{"text":"From 11 December 2026 point b) refers to title V, chapter 6, and title IX of the decree of 5 April 1995 instead of the act of 28 December 1964. Points a), e) and f) keep their wording.","evidenceIds":["e8","e9","e10"]}],"limitations":["Construction-relevant uses found elsewhere in this repository: dewatering water analysed by a VLAREL-recognised water laboratory (lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c) and IR-camera leak checks of tanks by a recognised air laboratory (lk-c50f66c2-0170-47fc-af45-e9555aa98701). VLAREM II art. 1.3.1.1 links these categories to environmental conditions (lk-c9826de5-f288-4254-b297-c9a715f62071).","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","Points 5°, c) (soil protection under the agricultural payments decree) and d) (fertilisation, manure and animal feed) were read and left out as not relevant to construction work.","The change of 11 December 2026 is stated in lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, and the categories from that date in lk-90369a01-246c-4c8d-93a1-5c5252ba4b03. The amending decree has no transitional rule on existing laboratory recognitions.","LR7 improvement 2026-12-24: marked as historical with the end date 11 December 2026 (exclusive) and evidence for the change. Corrected: the soil-remediation category covers analyses only, not sampling, measurements or tests; the air category also rests on VLAREM titles II and III. The package clauses, the minister's power to set subdomains and the definition of the reference laboratory are now quoted.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"The art. 6 version stated here ended on 10 December 2026: art. 40 of the Flemish Government decree of 1 October 2026 replaced the legal basis of the air category from 11 December 2026. The current categories are stated in lk-90369a01-246c-4c8d-93a1-5c5252ba4b03."},"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The version is dated from 1 January 2026; whether the quoted points had the same wording earlier was not checked."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e8","e9","e10"],"note":"Exclusive end of the combined statement: only the legal basis in point b) (air) changed. Points a), e) and f) go on with the same wording."},"verifiedOn":"2026-12-24"}}
```

## lk-90369a01-246c-4c8d-93a1-5c5252ba4b03

- inputSha256: `d4e17f4e7a546c47c58b90d2be4e233f6d17a3a1f95b2f116eae280107629847`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (cited), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (cited), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (context), flemish-vlarel-2010/p-0332497988aacaed421cf48f (context), flemish-vlarel-2010/p-841d56a1f20c4cf7b72c1a7b (cited), flemish-vlarel-2010/p-9f4d0be9119fdb71d977fa93 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (cited), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (cited), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (context), flemish-vlarel-2010/p-cdda0e62ad1fd1fad6b85136 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (cited), flemish-vlarel-2010/p-32af783b4909785f1322ab00 (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (cited), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (context), flemish-vlarel-2010/p-10feb13475555b3adcffdb45 (context), flemish-vlarel-2010/p-2bdcd3c7fe1ec29387601495 (cited), flemish-vlarel-2010/p-dd21ee0031dfe004fad89eaa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90369a01-246c-4c8d-93a1-5c5252ba4b03","kind":"definition","title":"VLAREL art. 6, 5°, a), b), e) and f) (laboratory recognition categories, wording from 11 December 2026, repeated in the version from 1 January 2027): a water laboratory samples, measures, tests and analyses wastewater, surface water, groundwater and drinking water under the water acts, the groundwater decree and VLAREM titles II and III and can be recognised per subdomain; an air laboratory samples, measures, tests and analyses under title V, chapter 6, and title IX of the DABM and VLAREM titles II and III; a laboratory for waste and other materials does so under VLAREM titles II and III and the Materials Decree; a soil-remediation laboratory only carries out analyses on soil, under the Soil Decree and for VLAREM titles II and III; each category covers one or more packages of annex 3; the Flemish reference laboratory is deemed recognised in all laboratory disciplines and subdomains","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"ART. 6. (vanaf 2026-12-11 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :\n1) afvalwater;\n2) oppervlaktewater;\n3) grondwater;\n4) drinkwater;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-841d56a1f20c4cf7b72c1a7b","versionStart":"2013-05-03","quote":"Het referentielaboratorium van het Vlaamse Gewest wordt geacht erkend te zijn als laboratorium in de verschillende disciplines en deeldomeinen als vermeld in artikel 6, 5°."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"De minister kan de deeldomeinen voor een pakket vastleggen;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-8cf2fac7aba6445c6e654217","versionStart":"2027-01-01","quote":"a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-8cf2fac7aba6445c6e654217","versionStart":"2027-01-01","quote":"Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :\n1) afvalwater;\n2) oppervlaktewater;\n3) grondwater;\n4) drinkwater;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-8cf2fac7aba6445c6e654217","versionStart":"2027-01-01","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-8cf2fac7aba6445c6e654217","versionStart":"2027-01-01","quote":"e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-ae87c213ab2f86a7df251f40","versionStart":"2027-01-01","quote":"f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-d62194cccf309d6badd7ce17","versionStart":"2027-01-01","quote":"ART. 6. (vanaf 2027-01-01)"},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-12ac68192c4242feb91982df","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;"},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-2bdcd3c7fe1ec29387601495","versionStart":"2027-01-01","quote":"36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;"}],"actor":{"text":"Laboratories recognised under VLAREL art. 6, 5°, a) (water), b) (air), e) (waste and other materials) and f) (soil, subdomain soil remediation).","evidenceIds":["e2","e4","e5","e6","e9","e11","e12","e13"]},"action":{"text":"The water, air and waste-and-other-materials categories (points a, b and e) cover sampling, measurements, tests and analyses in their field; the soil-remediation category (point f) covers analyses on soil only, not sampling, measurements or tests. Each category is for one or more of the packages of annex 3.","evidenceIds":["e2","e4","e5","e6","e9","e11","e12","e13"]},"conditions":[{"text":"A water laboratory can be recognised for one or more of the subdomains wastewater, surface water, groundwater and drinking water; the minister can set the subdomains for a package.","evidenceIds":["e3","e8","e10"]}],"exceptions":[{"text":"The reference laboratory of the Flemish Region (the Vlaamse Instelling voor Technologisch Onderzoek, VITO) is deemed recognised as a laboratory in the disciplines and subdomains of art. 6, 5° (art. 5).","evidenceIds":["e7","e15","e16"]}],"timing":[{"text":"Point b) has its present legal basis (DABM title V, chapter 6, and title IX) from 11 December 2026. The version of art. 6 from 11 to 31 December 2026 and the version from 1 January 2027 word points a), b), e) and f) the same, so the categories continue.","evidenceIds":["e1","e4","e14","e9","e11","e12","e13"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Points 5°, c) (soil protection under the agricultural payments decree) and d) (fertilisation, manure and animal feed) were read and left out as not relevant to construction work. The 11 December 2026 change to point b) is the amendment studied in lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141 (art. 40 of the Flemish Government decree of 1 October 2026); the other laboratory categories keep the wording of the version from 1 January to 10 December 2026, recorded in the predecessor proposition lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b.","Construction-relevant uses found elsewhere in this repository: dewatering water analysed by a VLAREL-recognised water laboratory (lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c) and IR-camera leak checks of tanks by a recognised air laboratory (lk-c50f66c2-0170-47fc-af45-e9555aa98701). VLAREM II art. 1.3.1.1 links these categories to environmental conditions (lk-c9826de5-f288-4254-b297-c9a715f62071).","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","The version of art. 6 from 1 January 2027 differs from that of 11 to 31 December 2026 only in point 3° (environmental coordinators and verifiers, without content) and in the reference in point 4°, a). Title V, chapter 6, and title IX of the DABM were not read for this proposition. The content of the packages of annex 3 is not stated here.","LR7 improvement 2026-12-24: the action said that every category covers sampling and measurement, but point f) covers analyses only; corrected. The timing said that the wording applies from 11 to 31 December 2026; the version from 1 January 2027 repeats it and is now quoted. The packages, the minister's power over subdomains and the identity of the reference laboratory are now supported by quotations.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e1","e4"],"note":"Start of the version of art. 6 with the present wording of point b). Points a), e) and f) already read the same in the version from 1 January to 10 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The version from 1 January 2027 repeats the wording and shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

### flemish-energy-decree-2010 p-cf31c7ae6e2f1da10fde58ba (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 3. Het bedrag van de totale uitbetaalde vergoeding is afhankelijk van het behalen van streefwaarden en mijlpalen voor de prestaties die verbonden zijn aan de basistaken die in een meerjarig perspectief in een addendum bij de samenwerkingsovereenkomst, vermeld in artikel 7.9.1, § 1, zijn overeengekomen.
```

### flemish-energy-decree-2010 p-f4ef2c8109a2f8c266326039 (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 4. De vergoedingen, vermeld in paragraaf 2, worden op de volgende wijze beschikbaar gesteld na indiening van een schuldvordering door het energiehuis bij het VEKA uiterlijk op 15 maart van elk kalenderjaar:
1° -een voorschot van 70 % wordt uiterlijk tegen 15 april van elk kalenderjaar betaald;
2° -het saldo van 30 % wordt uitbetaald nadat het VEKA heeft vastgesteld dat de voorwaarden waaronder de vergoeding is toegekend, nageleefd zijn en dat de vergoeding aangewend is voor de doeleinden waarvoor ze is verleend nadat een financieel verslag is ingediend, waarvan de minister het model bepaalt, en een functionele verantwoording. Kosten die reeds het voorwerp uitmaken van een andere financiële tegemoetkoming vanwege de Vlaamse overheid kunnen niet in rekening worden gebracht.
§4/1. In afwijking van paragraaf 4 wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 4°, en zevende lid, op de volgende wijze beschikbaar gesteld:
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
§4/3. In afwijking van paragraaf 4 en met behoud van toepassing van paragrafen 4/1 en 4/2, wordt de vergoeding, vermeld in paragraaf 2, eerste lid, 7°, en negende lid, op de volgende wijze beschikbaar gesteld:
```

### flemish-energy-decree-2010 p-db06daf4ebb5fdc9dc731857 (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
1° één vijfde van de vergoeding wordt uitbetaald nadat de taken a) tot en met c), vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, zijn uitgevoerd;
2° vier vijfde van de vergoeding wordt uitbetaald nadat de taken d) tot en met i), vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, zijn uitgevoerd.
Het energiehuis rapporteert per trimester aan het VEKA, dat daarvoor een sjabloon beschikbaar stelt, al de volgende elementen:
a) het cumulatieve overzicht van de opgestarte begeleidingen, vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, met per begeleiding de startdatum en de verklaring op eer dat de taken a) tot en met c) zijn uitgevoerd;
c) het cumulatieve overzicht van de afgewerkte begeleidingen, vermeld in artikel 7.9.2/1, §1, eerste lid, 9°, met per begeleiding de einddatum en de verklaring op eer dat de taken d) tot en met i) zijn uitgevoerd.
Het VEKA betaalt op basis van de rapportering, vermeld in het tweede lid, per trimester de bedragen, vermeld in het eerste lid, uit aan het energiehuis.
```

### flemish-energy-decree-2010 p-6a077dafb3719aa7f53117c9 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 2. Om in de dienstverlening, vermeld in § 1, te kunnen voorzien en om die dienstverlening te kunnen garanderen, kan het energiehuis een beroep doen op en samenwerkingsverbanden aangaan met partners. Hierbij wordt gewaakt over het maximaal bewerkstelligen van synergiën en een duidelijke afbakening van taken met het oog op het vermijden van overlappingen in de uitgevoerde taken
```

### flemish-energy-decree-2010 p-8e55be03def2acda0a1ddee4 (cited by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 1. Aan energiehuizen die een samenwerkingsovereenkomst hebben gesloten, als vermeld in artikel 7.9.1, § 1, eerste lid, wordt, binnen de begrotingskredieten en maximaal tot in het kalenderjaar 2029, voor de uitvoering van de basistaken, vermeld in artikel 7.9.2/1, § 1, een jaarlijkse vergoeding toegekend voor de personeels- en werkingsmiddelen. De totaliteit van de gecumuleerde vergoedingen, vermeld in artikel 7.9.3 tot en met artikel 7.9.3/3, kan voor elk energiehuis met toepassing van het besluit (EU) 2025/2630 nooit meer bedragen dan 20 miljoen euro per jaar.
```

### flemish-energy-decree-2010 p-b589253a5f06ef61c54663e9 (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9; excerpt; retrieve the complete passage with source.passages)

```text
§ 2. Bij de berekening van de vergoeding, vermeld in paragraaf 1, wordt rekening gehouden met :
1° het aantal private huishoudens binnen het werkingsgebied van het energiehuis;
2° het aantal steden en gemeenten binnen het werkingsgebied van het energiehuis.
De volgende vergoedingen kunnen cumulatief worden toegekend:
1° 3 euro voor elk privaat huishouden binnen de gemeenten die tot het werkingsgebied van het energiehuis behoren, vermeerderd met 1 euro bonusvergoeding voor elk privaat huishouden binnen de gemeente die tot het werkingsgebied van het energiehuis behoort en die een substantiële bijdrage levert aan de dienstverlening van het energiehuis;
2° 40.000 euro voor energiehuizen met een werkingsgebied van één tot vijf gemeenten, vermeerderd met 8.000 euro per bijkomende stad of gemeente die deel uitmaakt van het werkingsgebied van het energiehuis;
3° 1000 euro voor elke eerste renovatiebegeleiding, vermeld in artikel 7.9.2/1, §1, eerste lid, 5°, per huishoudelijke afnemer waarvoor een adviesrapport wordt voorgelegd en die leidt tot minstens één uitgevoerde energiebesparende renovatiemaatregel waarvoor een eindfactuur wordt voorgelegd. Voor elke bijkomende renovatiebegeleiding, vermeld in artikel 7.9.2/1, §1, tweede lid, per huishoudelijke afnemer een bijkomende vergoeding van 700 euro indien deze leidt tot minstens één bijkomende uitgevoerde energiebesparende renovatiemaatregel waarvoor een eindfactuur wordt voorgelegd;
4° 1500 euro voor elke renovatiebegeleiding als vermeld in artikel 7.9.2/1, § 1, eerste lid, 6°, bij een energetische renovatie binnen maximaal vijf jaar van een eengezinswoning of collectief woongebouw tot label C of van een wooneenheid tot label B, vermeerderd met een bijkomende vergoeding van 500 euro per labelsprong tot en met A;
5° 250 euro voor elke opgestarte begeleiding als vermeld in artikel 7.9.2/1, §1, eerste lid, 7°. Van het voormelde bedrag wordt maximaal 180 euro gebruikt om de uitvoering van het onderhoud van de verwarmingsinstallatie te betalen;
6° 700 euro voor elke opgestarte begeleiding als vermeld in artikel 7.9.2/1, §1, eerste lid, 8°;
7° 600 euro voor elke opgestarte begeleiding als vermeld in artikel 7.9.2/1, § 1, eerste lid, 9°.
De vergoeding, vermeld in het tweede lid, 1°, wordt berekend op basis van het vastgestelde aantal private huishoudens binnen de gemeente of de gemeenten die in het werkingsjaar waar de vergoeding betrekking op heeft, tot het werkingsgebied van het energiehuis behoort of behoren. Het aantal private huishoudens, vermeld in het tweede lid, 1°, wordt tot en met 31 december 2031 gelijkgesteld aan het aantal private huishoudens dat op 1 januari 2026 binnen een gemeente gevestigd is.
Van 1 januari 2027 tot en met 31 december 2027 is aan de substantiële bijdrage, vermeld in het tweede lid, 1°, voldaan als de gemeente zich in samenwerking met het energiehuis voorbereidt om uiterlijk op 1 januari 2028 een laagdrempelig woon- en energieloket aan te bieden. Het energiehuis toont aan dat de gemeente aan de vereiste voorbereiding voldoet door tegen uiterlijk 30 september 2027 een overeenkomst af te sluiten met de gemeente over de taakverdeling en samenwerking over het laagdrempelige geïntegreerde woon- en energieloket. Indien de gemeente erkend is als energiehuis, wordt aan de vereiste voorbereiding voldaan door het voorleggen van een beslissing van de gemeenteraad met hetzelfde voorwerp.
Van 1 januari 2028 tot en met 31 december 2031 wordt aan de substantiële bijdrage, vermeld in het tweede lid, 1°, voldaan als de gemeente zich uiterlijk voor aanvang van het desbetreffende werkingsjaar in een overeenkomst met het energiehuis verbindt om, naast het aanbieden van een laagdrempelig woon- en energieloket, een bijdrage te leveren tot de dienstverlening van het energiehuis voor de taken, vermeld in artikel 7.9.2/1, §1, eerste lid, 2° en 3°. Indien de gemeente erkend is als energiehuis, wordt aan de substantiële bijdrage voldaan als de gemeente deze verplichting aangaat in een beslissing van de gemeenteraad. De substantiële bijdrage, vermeld in het tweede lid, 1°, bedraagt minstens 1 euro voor elk privaat huishouden van de gemeente, vermeld in het derde lid, of het equivalent in personeelsinzet. Het VEKA stelt het equivalent in personeelsinzet vast op basis van gemeentelijke weddeschalen. Aan de voorwaarde van de bonusvergoeding, vermeld in het tweede lid, 1°, wordt niet voldaan als het energiehuis de gemeente vergoedt voor het uitvoeren van de taken, vermeld in artikel 7.9.2/1, §1.
Het energiehuis gebruikt de bonusvergoeding, vermeld in het tweede lid, 1°, om in de gemeenten die voldoen aan de voorwaarden, vermeld in het vierde en vijfde lid, de taken, vermeld in artikel 7.9.2/1, §1, eerste lid, 1° tot en met 3°, met betrekking tot collectieve renovaties, aanvullend uit te voeren. Het VEKA stelt een kader ter beschikking dat de opties bevat waaruit de aanvullende dienstverlening inzake collectieve renovaties kan bestaan, op basis waarvan een actualisatie van het addendum bij de samenwerkingsovereenkomst, vermeld in artikel 7.9.1, §1, wordt overeengekomen.
Het adviesrapport, vermeld in het tweede lid, 3°, heeft als doel om de huishoudelijke afnemer aan de hand van een gepersonaliseerd stappenplan te informeren over de werken die noodzakelijk zijn om de woning energiezuiniger te maken en de voorbereidende werken in het kader van de woningkwaliteit die hiervoor nodig zijn in kaart te brengen.
De minister bepaalt de minimale inhoudelijke vereisten van het adviesrapport, vermeld in het tweede lid, 3°.
In afwijking van het tweede lid, 3°, bedraagt de vergoeding voor de renovatiebegeleiding, vermeld in artikel 7.9.2/1, §1, eerste lid, 5°, die leidt tot minstens één uitgevoerde energiebesparende renovatiemaatregel waarvoor een eindfactuur wordt voorgelegd, indien het gebouw waarop de begeleiding betrekking heeft bestaat uit twee of meer wooneenheden, 700 euro per wooneenheid voor de eerste vijf wooneenheden en 350 euro per wooneenheid vanaf de ze
[... 1101 more characters]
```

### flemish-energy-decree-2010 p-bf3cecf6427596028939939b (context by lk-c22e0d9e-2a19-4612-bae1-ea2fff6254c9)

```text
§ 5. Het VEKA is belast met de uitbetaling van de vergoedingen, vermeld in paragraaf 2.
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

### flemish-energy-decree-2010 p-0b75e7832d44e4e17136701f (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
De minister kan nadere regels vaststellen betreffende de indeling van biogasinstallaties en verbrandingsinstallaties die gebruik maken van gemengde inputstromen, en legt het betreffende ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
Het VEKA gebruikt voor haar berekening de berekeningsmethodiek en de parameters, zoals bepaald in bijlage III/2.
Voor projecten die ook groenestroomcertificaten ontvangen, wordt eerst de onrendabele top en bandingfactor voor de toekenning van warmtekrachtcertificaten berekend zonder steun via de groenestroomcertificaten. Indien de onrendabele top niet volledig gedekt wordt door de toekenning van warmtekrachtcertificaten, wordt vervolgens de onrendabele top en bandingfactor voor de toekenning van groenestroomcertificaten berekend.
Een aanvraag om bijkomende representatieve projectcategorieën toe te voegen, kan ingediend worden bij het VEKA. Het VEKA stelt daarvoor een aanvraagformulier ter beschikking.
```

### flemish-energy-decree-2010 p-c8c22825c5901228700013bb (cited by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024 een premie aan de investeerder in de installatie van apparaten die de bestaande apparatuur bij accumulatieverwarming, elektrische boilers en warmtepompen sturen om het eigenverbruik in bijna-realtime te verhogen, elektrische belastingen te verschuiven naar perioden waarin er een overvloed aan elektriciteit wordt geproduceerd of het energieverbruik van de afnemer te verminderen.
De premie bedraagt 50% van het factuurbedrag voor het sturingsapparaat, vermeld in het eerste lid, met een maximum van 400 euro.
Per EAN-code kan maximaal één premie, als vermeld in het eerste lid, worden toegekend.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in dit artikel moeten voldoen om in aanmerking te komen voor de premie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-bb395840a5aba82816657dca (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
Op initiatief en onder de verantwoordelijkheid van de exploitant stellen aanvaarde energiedeskundigen het energieplan en de energiestudie op. De exploitant stelt de energiedeskundigen alle nodige informatie ter beschikking en verleent de nodige medewerking.
```

### flemish-energy-decree-2010 p-2a1acc49ff737f3dd350cc60 (cited by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e330c2f301946885529868c7 (cited by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-8b96a4e8fc53106f21a3956f (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (cited by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-340f1787b5a6bce02506ad24 (cited by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e750025e269678049f07e8e4 (cited by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-db54228601a030646c1d5822 (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-1f0f79bf74edb0703a48bbfc (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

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
Dossiernummer : 2022062901
Naar boven
Naar boven
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-5cf67ef2fa6c30d992eaa375 (cited by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
Titel
2022015167
29 JUNI 2022. - Ministerieel besluit tot wijziging van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 en het ministerieel besluit van 23 mei 2022 tot vaststelling van de nadere regels en technische vereisten en de hoogten van de premies, trajectbegeleidingen en collectieve renovatieprojecten, vermeld in artikels 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/5, 6.4.1/5/2, 6.4.1/9, 6.4.1/9/1 en 12.3.29 van het Energiebesluit van 19 november 2010 en tot inwerkingtreding van diverse bepalingen aangaande de premie voor hybride warmtepompen
Bron: Vlaamse Overheid
Publicatie: 6 juli 2022
Nummer: 2022015167
bladzijde: 54695
Dossiernummer: 2022-06-29/01
Inwerkingtreding : 1 juli 2022
Deze tekst heeft de volgende teksten gewijzigd:
2022032279 2022032572 2022020665 2022032229
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-5d0c73a3ee69cd1d213a4549 (context by lk-c8c22825-c590-4228-a000-13bbc3d4e5f6)

```text
Inhoudstafel
```

### flemish-vlarel-2010 p-2a25f128679f322b5e3df4a2 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
d) de nominale inhoud van de brandbeveiligingsapparatuur, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
2° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
3° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
4° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
5° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-efaba3f47c17a52d8a6294cc (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART. 41. (vanaf 2016-09-05 tot 2026-12-31)
```

### flemish-vlarel-2010 p-fdac1d6257da55cc3161f15a (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
§ 1. De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht, alsook inzake de taken, vermeld in het decreet Milieubeleid door cursussen, seminaries, studiedagen, en dergelijke te volgen. Seminaries, studiedagen en dergelijke komen alleen in aanmerking als de inhoud van de bijscholing betrekking heeft op de leefmilieuproblematiek in het algemeen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar.
```

### flemish-vlarel-2010 p-04860d613f02cc62d8c15e96 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
§ 2. De milieucoördinator is evenwel vrijgesteld van het volgen van de bijscholing in een bepaald kalenderjaar voor het aantal uren dat hij in datzelfde kalenderjaar de aanvullende vorming volgt, als vermeld in bijlage 2, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-24139afa5fda34afe0bffdc9 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
§ 3. De erkende milieucoördinator mag zijn erkenning niet gebruiken als :
1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
4° er financiële banden zijn tussen hem en de opdrachtgever;
5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde, lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde, lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-a948a532dd75c9691d9488ba (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 55. (vanaf 2027-01-01)
In artikel 32, §2, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden punt 5° en punt 15° opgeheven;
2° in het derde lid wordt de laatste zin opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ebd2c53ff3e35551fd2835fa (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 56. (vanaf 2027-01-01)
In hoofdstuk 8, afdeling 3, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt onderafdeling 3, die bestaat uit artikel 41, opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3016bfd2fa006a2eabd3c424 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 58. (vanaf 2027-01-01)
In artikel 54/1, §2, eerste lid, 1°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013, vervangen bij het besluit van de Vlaamse Regering van 18 maart 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt de zinsnede “1° tot en met 10°, 12°, b), 13° en 15°” vervangen door de zinsnede “1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-320a489a5918e8f01b126bcd (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 75. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarel-2010 p-f3fa961199e40ec881d162ff (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-55aeb75fec277ebf43872f2b (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
ART. 41. (vanaf 2027-01-01)
...
```

### flemish-vlarel-2010 p-482fa78652b49843b57c8df2 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
ART. 54/1. (vanaf 2027-01-01)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-0e8c2a379fa91ff41f199a3a (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 51. (vanaf 2027-01-01)
In artikel 4, 43°, a), van het VLAREL van 19 november 2010, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en vervangen bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt de zinsnede “2°, d), 3°, 4°, a) en e)” vervangen door de zinsnede “2°, d), 4°, a) en e)”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-9c71cff23ff7ea37b50ee366 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 52. (vanaf 2027-01-01)
In artikel 6 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 3° wordt opgeheven;
2° in punt 4° wordt de zinsnede “artikel 4.1.9.1.2, §3,” vervangen door de zinsnede “artikel 4.1.9.2.2, §2 en 3,”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ffd13984297c0ee266b3748e (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 53. (vanaf 2027-01-01)
In hoofdstuk 4, afdeling 3, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 december 2024, wordt onderafdeling 3, die bestaat uit artikel 18 en 19, opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ae9c7e6c4331f20c3e1b730c (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechnische een-heid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin-terne milieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aa74449171bcb7b198ee4ed7 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake milieuweten-schappen, inclusief milieutechnologie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, worden vergoed door de exploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-92aed85c975801910d0c3d5c (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f)

```text
§5. De milieucoördinator heeft drie jaar voorafgaand aan de aanstelling geen strafrechtelijke veroordeling opgelopen voor overtredingen die verband houden met de uitvoering van de taken van de milieucoördinator.
De milieucoördinator oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als milieucoördinator. Dat geldt niet voor werknemers van een vereniging van gemeenten met betrekking tot ingedeelde inrichtingen of activiteiten die geëxploiteerd worden door de gemeenten die bij die vereniging aangesloten zijn, of door een instelling die of bestuur dat onder die gemeenten ressorteert.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3a03fceab1e064b7456bbe8b (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
Art. 4.1.9.2.2. §1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördinator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f2816fb8b96d4590983c61b3 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779, lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-environment-amendment-decree-2016-03-18 p-273fe3dfb2a358c06abddf02 (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
Art. 40/3. De erkende technicus, vermeld in artikel 6, 2°, g) tot en met i) :
1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
2° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
3° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
4° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.".
```

### flemish-environment-amendment-decree-2016-03-18 p-602912bee6da37721e2e4b51 (cited by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
ART 236. (vanaf 2016-09-05)
Aan artikel 41 van hetzelfde besluit wordt een paragraaf 3 toegevoegd, die luidt als volgt :
" § 3. De erkende milieucoördinator mag zijn erkenning niet gebruiken als :
1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
4° er financiële banden zijn tussen hem en de opdrachtgever;
5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.".
```

### flemish-environment-amendment-decree-2016-03-18 p-cfd31091414cd62585632fdd (context by lk-4b5c7ae1-3f83-46ce-953f-d431c8f1cd1f, lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
ART 237. (vanaf 2016-09-05)
In artikel 42 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 1 maart 2013, worden de volgende wijzigingen aangebracht :
1° aan punt 2°, c), wordt het woord "bezitten" toegevoegd;
2° in punt 7° wordt het woord "ambtenaren" vervangen door het woord "personeelsleden".
```

### flemish-vlarel-2010 p-b0742bf4b13ffe39e5225459 (context by lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
ART. 50. (vanaf 2016-09-05)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fd99bcfdc7dd74bef04b522a (context by lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
§6. Als de milieucoördinator een werknemer is van de exploitant, beschikt die voor de uitvoering van de taken als milieucoördinator over een verzekering burgerrechtelijke aansprakelijkheid. De exploitant neemt de kosten van de verzekering burgerrechtelijke aansprakelijkheid voor eigen rekening.
Als de milieucoördinator geen werknemer is van de exploitant, beschikt die over een verzekering burgerrechtelijke aansprakelijkheid, inclusief beroepsaansprakelijkheid.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dc46505f55679f063b3a7d2b (cited by lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
§7. De milieucoördinator past de normen en codes van goede praktijk toe die voor de uitvoering van de taken in het Vlaamse Gewest van toepassing zijn.
De documenten die de milieucoördinator aflevert, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om minstens na te gaan of aan de reglementaire voorschriften is voldaan. De verslagen van de trimestriële controles en de jaarverslagen worden ondertekend door de milieucoördinator.
Het is de milieucoördinator verboden vertrouwelijke gegevens kenbaar te maken aan derden, zelfs na het beëindigen van de functie, waarvan die ten gevolge van de opdrachten kennis heeft gekregen.
De milieucoördinator voert de taken kwalitatief goed uit. De milieucoördinator neemt daarbij een objectieve en onafhankelijke houding aan.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d5be4561dea918922e66005a (context by lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
§8. Als de verandering van een ingedeelde inrichting of activiteit of de wijziging van de indelingslijst tot gevolg heeft dat een ingedeelde inrichting of activiteit voor het eerst inrichtingen of activiteiten omvat die in de vijfde kolom van de indelingslijst met de letter "A" zijn aangeduid, kan de milieucoördinator die op dat ogenblik is aangesteld voor een inrichting of activiteit die in de vijfde kolom van de indelingslijst met de letter "B" is aangeduid, voor het geheel van de inrichtingen en activiteiten die aan de milieucoördinatorplicht onderworpen zijn, verder aangesteld blijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1cc554df50c6197ef1bec824 (context by lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake mi­lieu­we­ten­schappen, inclusief milieutech­nolo­gie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördi­nator be­draagt ten minste dertig uur per kalender­jaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als nor­male werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, wor­den ver­goed door de ex­ploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f8a3ba5f2b829d2e7c74c4a3 (cited by lk-c25a0221-8219-47d1-a83f-4a8a194fa779)

```text
§5. De milieucoördinator heeft drie jaar voorafgaand aan de aanstelling geen strafrechtelijke veroordeling opgelopen voor overtredingen die verband houden met de uitvoering van de taken van de milieucoördinator.
De milieucoördinator oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als milieucoördinator. Dat geldt niet voor werknemers van een ver­eniging van ge­meen­ten met betrekking tot ingedeelde inrich­tin­gen of activiteiten die geëxploi­teerd worden door de gemeenten die bij die ver­eniging aange­sloten zijn, of door een instelling die of bestuur dat onder die ge­meenten ressor­teert.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (cited by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-d4d76ff88a70c20acd83373a (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Als het bodemsaneringsproject de exploitatie van ingedeelde inrichtingen omvat die overeenkomstig artikel 6, eerste lid, van het decreet betreffende de omgevingsvergunning vergunningsplichtig zijn, legt de OVAM het ontvankelijke en volledige bodemsaneringsproject binnen een termijn van veertien dagen na ontvangst ervan voor advies voor aan de volgende instanties :
1° het college van burgemeester en schepenen van de gemeente waar de gronden gelegen zijn waarop de vergunningsplichtige inrichtingen worden gevestigd;
2° de andere overheidsorganen die krachtens artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning aangewezen zijn om advies uit te brengen over een omgevingsvergunningsaanvraag voor die inrichtingen, met uitzondering van de OVAM.
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
29.5.8. Inrichting voor het uitstampen van metalen door middel van springstoffen O
29.5.9. Installaties voor de verwerking van ferrometalen door:
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer. B
29.5.10. Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2° Overige:
a) tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden; O
b) meer dan 0,2 MW. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-d3dd41999c4ea68c3bfe54d5 (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Art. 21. In artikel 68, § 1, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 7 maart 2008, wordt punt 2° vervangen door wat volgt:
"2° een vertegenwoordiger van beheerders van erkende natuurreservaten of als er geen dergelijke vertegenwoordiger is, een vertegenwoordiger van een erkende bosgroep in het gebied waarvoor een natuurrichtplan is opgesteld;".
HOOFDSTUK 5. - Wijzigingen van het VLAREBO-besluit van 14 december 2007
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1612002cee4a8046ecec32ac (cited by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Art. 22. In artikel 62 van het VLAREBO-besluit van 14 december 2007, gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 10 februari 2017, wordt de zinsnede "de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO'" vervangen door de zinsnede "kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-d4f8dde7c5de25cdcafcbd45 (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister," vervangen door de woorden "minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister".
2° in het tweede lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister," vervangen door de zinsnede "op digitale wijze een aanvraag tot subsidiëring indienen bij de minister,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-f7256827d9c91e8361726c4c (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Art. 70. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Brussel, 16 oktober 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1c39761fa44d1b10bf4d56bf (cited by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/16/2026008436/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026
JUSTEL - Geconsolideerde wetgeving
```

### flemish-environment-technical-amending-decree-2026-10-16 p-3de8c3d018b2c75f37b60e31 (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Externe link
Raad van State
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

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Art. 83. § 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2° Stelt de bestemming van de begrotingskredieten voor;
3° Ontwerpt en coördineert het beleid van de Gemeenschap of het Gewest.
§ 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomité, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
§ 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
```

### flemish-vlarebo-2007 p-275a7ab8bc2dc879000dafe7 (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Met behoud van de toepassing van artikelen 61 en 62 zijn de exploitanten die hun periodieke onderzoeksplicht als bepaald in artikel 2 en 4 van het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering nog niet zijn nagekomen voor de inwerkingtreding van dit besluit, ertoe gehouden om die verplichting alsnog uit te voeren binnen een termijn van twee jaar na de inwerkingtreding van dit besluit.
```

### flemish-vlarebo-2007 p-b2fec9a6ae9ef50980dfefdd (cited by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008.
```

### flemish-vlarebo-2007 p-274654b9aaab19d3017fdebb (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
De Minister, bevoegd voor het Leefmilieu en het Waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-1995 p-e76e9843b113dddfa4e23507 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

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

### flemish-vlarem-ii-1995 p-2a4c5550dfc1173989d4f4f4 (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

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

### flemish-vlarem-ii-1995 p-9d6ec49501613d70f7803e6a (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-5fd40b9b6dd8fc2bb87ba737 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-399e45470874fe8d9650c3a5 (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-a6c7a841032d0aab62cdd0e3 (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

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

### flemish-vlarem-ii-1995 p-e8ce2e1eb0d0e72cd9d78dae (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-e4f523f4127488c874135744 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-4b1a0de88dc34aeea92c3efb (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
ART 2. (vanaf 2017-02-23)
In het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" telkens vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-f30ee0f8ffdd42bd60858c16 (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
ART 3. (vanaf 2017-02-23)
In artikel 1.1.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht :
1° tussen het opschrift " DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)" en de subtitel "GEVAARLIJKE GASSEN" wordt een subtitel "ALGEMENE DEFINITIES" ingevoegd, die luidt als volgt :
" - ALGEMENE DEFINITIES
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
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;";
2° in "DEFINITIES OPPERVLAKTE- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (Hoofdstukken 2.3., 4.2., 5.3., en 6.2. (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55. en 6.9. (grondwater)), wordt de definitie "prioritaire stoffen" vervangen door wat volgt :
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-d68822e13a3dba0df44cceb3 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
"- prioritaire stoffen : de stoffen die conform artikel 3, § 2, 19°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 5, eerste lid, 2°, van het voormelde decreet;".
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-03d169e42b938a211fcfdf6d (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
Artikel 28 en 29 van het decreet van 18 december 2015 houdende diverse bepalingen inzake omgeving, natuur en landbouw en energie treden in werking op 1 januari 2018.
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-468d1a7761cd6bc3ecd596d9 (cited by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
ART 176. (vanaf 2017-02-23)
Dit besluit treedt in werking op 23 februari 2017 met uitzondering van :
1° artikel 112;
2° artikel 148, dat in werking treedt op 22 februari 2017;
3° artikel 4 tot en met 6, die in werking treden op 1 januari 2018.
```

### flemish-environmental-permit-entry-into-force-amendment-decree-2017-02-10 p-0532e8c87afddd55a6bf4b45 (context by lk-23c27a0f-3e8b-432b-aa61-9e2e6359447e)

```text
ART 177. (vanaf 2017-02-23)
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2017-02-23)
http://www.ejustice.just.fgov.be/mopdf/2017/02/23_3.pdf#page=66
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-5e66257c3c50671a5a39ea76 (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-40af349db8ce4902ccd16f5e (cited by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-92c93f871f810ae9ca235d5a (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-25a282975625d7921b7f5234 (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 1. Voor de behandeling van een aanvraag tot erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die een aanvraag tot erkenning als vermeld in artikel 6, indient.
De bedragen van die retributie worden vastgesteld in bijlage 18, A, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-6a50d54d2fddfcefb4c8a905 (cited by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :
1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;
2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;
3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar.
De bedragen van die retributie worden vastgesteld in bijlage 18, B, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-1ffdbd49b3cf6a7806733f38 (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-450c9af4a634cdc988605120 (cited by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 59. (vanaf 2027-01-01)
In artikel 55, §2/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019 worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede “of een milieucoördinator als vermeld in artikel 6, 3°, a),” opgeheven;
2° het derde en het vierde lid worden opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-94e6a3a7c2f4cc3db956e103 (context by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 60. (vanaf 2027-01-01)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-59b06e74dbfee9427c9cc544 (context by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
Artikel 94, 96 en 97 van hetzelfde besluit worden opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3e6d1224b7c2e4595cb14930 (cited by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 64. (vanaf 2027-01-01)
In bijlage 18 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaams Regering van 1 maart 2013, vervangen bij het besluit van de Vlaamse Regering van 18 maart 2016 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, worden in punt B in de tabel de volgende rijen opgeheven:
“
milieucoördinatoren en milieuverificateurs
- milieucoördinatoren | 50 euro
- milieuverificateurs | 50 euro
”.
```

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (cited by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
ART. 6. (vanaf 2027-01-01)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (cited by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3°...;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.2.2, §2 en 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (cited by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-81502f1a4bb6c1c8a0fec8e9 (context by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART 54. (vanaf 2027-01-01)
In artikel 28, §6, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, vervangen bij het besluit van de Vlaamse Regering van 18 maart 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, wordt de zinsnede “3°, a),” opgeheven.
```

### flemish-vlarel-2010 p-15816095063903bab7f00bb9 (context by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
ART. 18. (vanaf 2025-03-02 tot 2026-12-31)
```

### flemish-vlarel-2010 p-61589741969e7d047a5f0253 (cited by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
§ 1. De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de milieucoördinator, vermeld in artikel 6, 3°, a), voor het uitoefenen van de functie bij inrichtingen, aangeduid met de kenletter A in de vijfde kolom van de lijst van de als hinderlijk beschouwde inrichtingen, vastgesteld in de indelingslijst vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid:
1° een natuurlijke persoon zijn;
2° de graad van master of een daarmee gelijkgeschakelde graad bezitten;
3° in het bezit zijn van een getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste niveau of van het overgangsniveau dat, nadat de persoon het vastgelegde onderricht heeft gevolgd en geslaagd is voor het examen, vermeld in bijlage 2, die bij dit besluit is gevoegd, uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, a) ;
4° ...
```

### flemish-vlarel-2010 p-b5a98072ab1244c4ff762767 (context by lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde)

```text
§ 2. De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de milieucoördinator, vermeld in artikel 6, 3°, a), voor het uitoefenen van de functie bij inrichtingen, aangeduid met de kenletter B in de vijfde kolom van de lijst van de als hinderlijk beschouwde inrichtingen, vastgesteld in de indelingslijst vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid:
1° een natuurlijke persoon zijn;
2° minstens de graad van bachelor of een daarmee gelijkgeschakelde graad bezitten;
3° in het bezit zijn van een getuigschrift van aanvullende vorming voor milieucoördinatoren van het tweede niveau dat, nadat de persoon het vastgelegde onderricht heeft gevolgd en geslaagd is voor het examen, vermeld in bijlage 2, die bij dit besluit is gevoegd, uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, a) ;
4° ...
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (cited by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (cited by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-0332497988aacaed421cf48f (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
ART. 1. (vanaf 2013-05-03)
Dit besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt, in de gedeeltelijke omzetting van Richtlijn 2005/36/EG van het Europees Parlement en de Raad van 7 september 2005 betreffende de erkenning van beroepskwalificaties en in de gedeeltelijke omzetting van Richtlijn 2009/90/EG van de Commissie van 31 juli 2009 tot vaststelling van technische specificaties voor de chemische analyse en monitoring van de watertoestand krachtens Richtlijn 2000/60/EG van het Europees Parlement en de Raad en in de gedeeltelijke omzetting van Richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen (herschikking).
```

### flemish-vlarel-2010 p-841d56a1f20c4cf7b72c1a7b (cited by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
ART. 5. (vanaf 2013-05-03)
Het referentielaboratorium van het Vlaamse Gewest publiceert op zijn website :
1° de beoordelingscriteria van ringtesten en technische proeven, vermeld in bijlage 10, die bij dit besluit is gevoegd, per pakket;
2° de voorwaarden waaraan ringtesten moeten voldoen, vermeld in bijlage 10/1, die bij dit besluit is gevoegd;
3° welke ringtesten of technische proeven het organiseert.
Het referentielaboratorium van het Vlaamse Gewest brengt een laboratorium schriftelijk per brief of per e-mail op de hoogte van de beoordelingscriteria, voorafgaand aan de deelname aan een ringtest of technische proef, als die georganiseerd wordt door het referentielaboratorium van het Vlaamse Gewest.
Het referentielaboratorium van het Vlaamse Gewest wordt geacht erkend te zijn als laboratorium in de verschillende disciplines en deeldomeinen als vermeld in artikel 6, 5°.
```

### flemish-vlarel-2010 p-9f4d0be9119fdb71d977fa93 (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
ART. 11. (vanaf 2013-05-03)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c) :
1° een natuurlijke persoon zijn;
2° a) hetzij minstens de graad van master of een daarmee gelijkgeschakelde graad hebben behaald en minstens drie jaar praktische ervaring hebben met het uitvoeren van opdrachten in het kader van de erkenning, verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
b) hetzij minstens de graad van bachelor of een daarmee gelijkgeschakelde graad hebben behaald en minstens vijf jaar praktische ervaring hebben met het uitvoeren van opdrachten in het kader van de erkenning, verworven binnen zeven jaar voorafgaand aan de erkenningsaanvraag;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 9, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (cited by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (cited by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-32af783b4909785f1322ab00 (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
§ 1. Voor de toepassing van dit besluit wordt verstaan onder :
1° wet Geluidshinder : de wet van 18 juli 1973 betreffende de bestrijding van de geluidshinder;
2° decreet Milieubeleid : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° ...;
4° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;
6° het departement: het Departement Omgeving;
7° ...
8° ...
9° ...
10° ...
11°...
12° ...
13° ...
14° ...
15° het één-loket : het ondernemingsloket, vermeld in het besluit van de Vlaamse Regering van 11 december 2009 tot gedeeltelijke omzetting van artikel 6 en 8 van Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt;
16° de minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
17° gebruik van de erkenning : het uitvoeren van bepaalde werkzaamheden of keuringen, het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses waarvoor de erkenning geldt;
18° referentielaboratorium : geaccrediteerde organisatie of internationaal of nationaal erkende organisatie die voldoet aan de eisen van ISO/IEC 17043 en die programma's van geschiktheidsbeproeving organiseert voor de laboratoria, vermeld in artikel 6, 5°, voor een gedeelte van een pakket of een volledig pakket als vermeld in bijlage 3, die bij dit besluit is gevoegd, in voorkomend geval op concentratieniveaus die door de minister vastgelegd kunnen worden;
19° drinkwater : water, bestemd voor menselijke consumptie, als vermeld in het artikel 2.1.2. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (cited by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (context by lk-82d346f3-b9c5-4a1d-b6e0-7c0231991d3b, lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-eeeb36bf7260f9a9679f5e85 (context by lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (context by lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-ae87c213ab2f86a7df251f40 (cited by lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
```

### flemish-vlarel-2010 p-62eea6bc0b13542b0a4da616 (context by lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-cdda0e62ad1fd1fad6b85136 (context by lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
§ 2. Voor de toepassing van artikel 25/1, 25/2 en 53/3, § 1, 10° wordt verstaan onder beschikken over : ofwel zelf beschikken over, ofwel op continue basis ter beschikking hebben via :
1° een werknemer die zich via arbeidsovereenkomst ertoe verbindt om tegen loon en onder het gezag van de bodemsaneringsdeskundige arbeid te verrichten;
2° een zelfstandige op voorwaarde dat hij zijn dienstverlening met betrekking tot die kennis of ervaring maximaal aan drie bodemsaneringsdeskundigen ter beschikking stelt.
```

### flemish-vlarel-2010 p-10feb13475555b3adcffdb45 (context by lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
§ 1. Voor de toepassing van dit besluit wordt verstaan onder :
1° wet Geluidshinder : de wet van 18 juli 1973 betreffende de bestrijding van de geluidshinder;
2° decreet Milieubeleid : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° ...;
4° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;
6° het departement: het Departement Omgeving;
7° ...
8° ...
9° ...
10° ...
11°...
12° ...
13° ...
14° ...
15° het één-loket : het ondernemingsloket, vermeld in het besluit van de Vlaamse Regering van 11 december 2009 tot gedeeltelijke omzetting van artikel 6 en 8 van Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt;
16° de minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
17° gebruik van de erkenning : het uitvoeren van bepaalde werkzaamheden of keuringen, het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses waarvoor de erkenning geldt;
18° referentielaboratorium : geaccrediteerde organisatie of internationaal of nationaal erkende organisatie die voldoet aan de eisen van ISO/IEC 17043 en die programma's van geschiktheidsbeproeving organiseert voor de laboratoria, vermeld in artikel 6, 5°, voor een gedeelte van een pakket of een volledig pakket als vermeld in bijlage 3, die bij dit besluit is gevoegd, in voorkomend geval op concentratieniveaus die door de minister vastgelegd kunnen worden;
19° drinkwater : water, bestemd voor menselijke consumptie, als vermeld in het artikel 2.1.2. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
```

### flemish-vlarel-2010 p-2bdcd3c7fe1ec29387601495 (cited by lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-dd21ee0031dfe004fad89eaa (context by lk-90369a01-246c-4c8d-93a1-5c5252ba4b03)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

