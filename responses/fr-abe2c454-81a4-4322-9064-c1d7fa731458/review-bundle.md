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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 }
]
```

## lk-156a515b-746e-4fd9-8be5-4cb2c589720b

- inputSha256: `5ecfbb440e3de8308387f2878673dc0198261febacace26e54970e618ffd4df1`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d7075bb4c2744bd5b5d01845 (cited), economic-law-code-2013/p-5e31d9180c5f305c5825fb75 (cited), economic-law-code-2013/p-9794f1b7686cf48995297390 (cited), economic-law-code-2013/p-6b486450fa2c0652d6ea10fd (context), economic-law-code-2013/p-0b5f32578c84bcbf56762c5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-156a515b-746e-4fd9-8be5-4cb2c589720b","kind":"obligation","title":"Before a consumer is bound by a distance contract, the enterprise gives the listed pre-contract information, including identity, address, telephone and e-mail, total price, withdrawal conditions with the model form or the absence of a withdrawal right; it bears the burden of proof (Code of Economic Law art. VI.45)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"Voordat de consument door een overeenkomst op afstand daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"de totale prijs van de goederen of diensten, met inbegrip van alle belastingen"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.49"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.53, de informatie dat de consument geen herroepingsrecht heeft"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de overeenkomst op afstand en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"draagt de consument deze lasten of kosten niet."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in bijlage 1 bij dit boek"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"(4)<W 2026-07-19/05, art. 9, 147; Inwerkingtreding : 14-08-2026>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"alsmede het modelformulier voor herroeping opgenomen als bijlage 2 bij dit boek"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-d7075bb4c2744bd5b5d01845","quote":"Deze afdeling is van toepassing op overeenkomsten die geen betrekking hebben op"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"<W 2026-07-19/05, art. 9, 147; Inwerkingtreding : 14-08-2026>"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-d7075bb4c2744bd5b5d01845","quote":"<Ingevoegd bij W 2026-07-19/05, art. 8, 147; Inwerkingtreding : 14-08-2026>"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-5e31d9180c5f305c5825fb75","quote":"of, als door de aard van het goed of de dienst de prijs redelijkerwijs niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend, en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn."}],"actor":{"text":"An enterprise concluding a distance contract (not concerning financial services) with a consumer.","evidenceIds":["e1","e13"]},"action":{"text":"Gives the consumer, clearly and comprehensibly before the consumer is bound, the information listed in art. VI.45 § 1, including its identity and company number, geographic address, telephone number and e-mail address, the total price including all taxes or, where the nature of the goods or service means that the price cannot reasonably be calculated in advance, the way it is to be calculated, together with any extra delivery and other costs (or, where these cannot reasonably be calculated in advance, the fact that they may be due), the conditions, deadline and procedure for withdrawal with the model withdrawal form, or the information that no withdrawal right exists.","evidenceIds":["e1","e11","e2","e3","e4","e5","e12","e16"]},"conditions":[{"text":"The information forms an integral part of the contract and cannot be changed unless the parties expressly agree otherwise.","evidenceIds":["e6"]},{"text":"The withdrawal information may be given with the model instructions of annex 1 to Book VI.","evidenceIds":["e9"]},{"text":"The enterprise bears the burden of proving that it complied with the information requirements.","evidenceIds":["e8"]}],"exceptions":[{"text":"If the enterprise did not inform about additional charges or return costs, the consumer does not bear them.","evidenceIds":["e7"]}],"timing":[{"text":"Item 8 was amended with effect from 14 August 2026 (reference to the online withdrawal function of art. VI.61/2).","evidenceIds":["e10"]}],"limitations":["Research package rq-077921129c6531e832feb9dd8bb9659b. Since 14 August 2026 art. VI.44/4 limits this section to contracts not concerning financial services; financial services have their own regime (arts. VI.55 ff.). The definition of distance contract (art. I.8) was not read in full.","Items 7, 12 and 22 to 25 and § 1/1 of art. VI.45 (form of the harmonised notice and label) changed or were added with effect from 27 September 2026 (note 5, W 2026-07-22/06).","For Flie: a quotation accepted by e-mail or online without the parties meeting may be a distance contract; Flie could show the information and the withdrawal notice on such quotations and keep proof that they were sent, but whether a given contract is a distance contract is decided by the company.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-14","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.45, Art. VI.44/4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17197679-8367-4b7a-9547-7dd4b539ba72

- inputSha256: `0acc4cd04c685edeabfd0e0e190b2d50d3b5999fe6b9984c6970f9e3f2d185c4`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-e227b65353987df4125534cd (context), pc124-training-employment-cao-2021-12-16/p-3402db1ee9ff81d19e6cb4bf (cited), pc124-training-employment-cao-2021-12-16/p-487f8fecee715df57b1bdb26 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-445f55e2ce3e3b5f034c665d (context), employment-contracts-act-1978/p-46aa00c0ca055ed8df1ce0d9 (cited), employment-contracts-act-1978/p-ce2dd41a05b3df89c035d6bb (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (cited), work-transparency-directive-transposition-act-2022-10-07/p-79b24d63b2aa0329459d6b05 (context), work-transparency-directive-transposition-act-2022-10-07/p-0ce63d34d81bea3502263cf9 (context), work-transparency-directive-transposition-act-2022-10-07/p-f0c47c85993cca91ca12cc36 (cited), work-transparency-directive-transposition-act-2022-10-07/p-c6e2909bca0ed78178c0a625 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-e64f2b303cd1218bcf6c32ec (context), collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (cited), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17197679-8367-4b7a-9547-7dd4b539ba72","kind":"obligation","title":"PC 124 training CAO 2021 art. 52 (historical, 2021-2022): worker repays employer-paid competence certificate or VCA attestation cost on leaving voluntarily or being dismissed for serious cause within one year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3402db1ee9ff81d19e6cb4bf","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-46aa00c0ca055ed8df1ce0d9","quote":"Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e25","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e26","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-b81dc7cad52b4da4f61a9c44","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding"},{"id":"e27","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-f0c47c85993cca91ca12cc36","quote":"Inwerkingtreding : 10 november 2022"},{"id":"e28","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"wanneer het jaarloon 16 100 euro niet overschrijdt;\n- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;\n[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;\n- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen"},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e30","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005"},{"id":"e31","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.\nDeze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-03e4b22bcc9d54648c854b1d","quote":"De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf."}],"actor":{"text":"PC 124 worker whose certificate of acquired competences or VCA attestation was paid for by the employer.","evidenceIds":["e1","e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Under art. 52 of the agreement the worker must repay those costs to the employer. Whether the full repayment was enforceable against mandatory statute is unknown (see exceptions).","evidenceIds":["e3","e4"]},"conditions":[{"text":"The worker leaves the company voluntarily, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Possible limit, not settled by the archived texts: art. 22bis of the Employment Contracts Act of 3 July 1978 defines a training clause (scholingsbeding) as the worker's undertaking to repay part of employer-paid training costs if he leaves before the agreed period. On pain of nullity it requires an individual written clause made at the latest when the training starts, only in an open-ended contract, with repayment capped at 80/50/20 % of the cost and never above 30 % of annual pay. Under § 4 the clause is deemed not to exist where annual pay does not exceed an indexed threshold, where the training does not give new professional skills that can also be used outside the company, where the training follows from a legal or regulatory rule for the occupation the worker was hired for, and where the training reaches neither 80 hours nor a value of twice the average minimum monthly income; under § 8 the first and third of these do not apply to training for an occupation or function on the regional lists of shortage occupations. Under § 6 the clause has no effect when the contract ends in its first six months, when the employer ends it later without serious cause, when the worker ends it for serious cause, or when it ends in a restructuring. Clauses contrary to that Act are void insofar as they increase the worker's obligations (art. 6), and mandatory statute ranks above a generally binding sectoral agreement (art. 51 of the Act of 5 December 1968). Art. 52 requires repayment of the whole cost without those conditions. Whether art. 52 is a training clause within art. 22bis, and so whether the repayment was enforceable in full, limited or not at all, is unknown.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e28","e29","e30","e31"]},{"text":"From 10 November 2022, within the term of this agreement, art. 21 of the Act of 7 October 2022 requires the employer to offer free of charge the training that the worker needs for the work he was hired for and that the employer must provide under a statutory rule or a collective agreement; art. 22bis § 9 of the Employment Contracts Act, added by art. 22 of the same Act, excludes such training from a training clause. Whether the cost of a certificate or VCA attestation falls under it is not settled by the archived texts.","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"Within one year after obtaining the certificate or attestation; agreement in force 1 September 2021 to 31 December 2022. For a worker who leaves from 1 January 2023, art. 59 of the successor agreement (lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07) must be read. Art. 23 of the Act of 5 December 1968 also keeps an individual contract that a collective agreement tacitly changed unaltered when that agreement ends, unless the agreement says otherwise. These texts do not expressly settle certificates obtained before 1 January 2023.","evidenceIds":["e5","e8","e34"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations, their member employers and all workers of a bound employer (art. 19). Under art. 26 its clauses on individual relations between employer and worker also bind other employers and workers in its scope, unless the individual contract contains a written clause to the contrary, from fifteen days after the Gazette notice of art. 25. That notice is not archived, so from which date art. 26 applied is unknown.","evidenceIds":["e9","e10","e11","e12","e14","e15","e16","e32","e33"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-3402db1ee9ff81d19e6cb4bf (art. 52, Title III chapter 6 common provisions). Art. 53 (a training clause may be added under art. 22bis of the Employment Contracts Act of 3 July 1978) follows; it was read but is outside the package.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (training and employment of young people, and the master-mentor track). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the continued effect for agreements concluded in that period under Title II and Chapter 5 of Title III).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Successor 2023 rule: existing proposition lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07 (art. 59 of the CAO of 26 June 2023). Whether a full or partial repayment is due, and how it interacts with the Wage Protection Act limits on deductions, is not stated in the text and was not checked.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the certificate date and the employer-paid cost are the facts needed to show a possible repayment; Flie should not deduct anything automatically.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e13"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e13"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for the duration of agreements concluded in that period under Title II (training and employment of young people) and Chapter 5 of Title III (master-mentor track)."},"verifiedOn":"2026-12-24"}}
```

## lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7

- inputSha256: `c9eb6febc2e69e8fbd334aa235fca1a0147fd496ee3c59a0b83cdd82e248c26b`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-0a10013468a3d2270fcb8979 (context), flemish-materials-decree-2011/p-53edace37665231e73ef188a (cited), flemish-materials-decree-2011/p-f2742eb930416eb13e0b2686 (context), flemish-materials-decree-2011/p-5c2da223b17177e19e138b40 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (cited), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context), flemish-materials-decree-2011/p-3a06740228cef90a730b76c8 (context), flemish-materials-decree-2011/p-20488a47ae988cacdc628ca9 (cited), flemish-materials-decree-2011/p-6f5bf045fae89160643411c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7","kind":"prohibition","title":"Materials Decree art. 33/1 § 2 (version from 20 July 2024): enclosing or covering asbestos-containing materials is allowed only as a risk-control or safe-management measure and only if it does not increase the risk of later removal, does not make removal technically harder and does not increase the volume of asbestos waste (except a thin layer applied to stop fibre release); enclosing or covering asbestos-containing roof and facade cladding with other materials is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"§ 2. Het insluiten of bedekken van asbesthoudende materialen is alleen toegestaan als risicobeheersmaatregel of maatregel voor een veilig beheer. Het insluiten of bedekken is enkel toegelaten indien:"},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"1° dit het risico bij de verwijdering van het asbesthoudende materiaal niet vergroot;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"2° dit de verwijdering technisch niet bemoeilijkt;"},{"id":"e4","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"3° het volume asbesthoudende afval bij verwijdering niet vergroot wordt, met uitzondering van een dunne laag aangebracht om het vrijkomen van asbestvezels uit het asbesthoudende materiaal te verhinderen."},{"id":"e5","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"In afwijking van het eerste lid is het verboden asbesthoudende dak- en gevelbekleding in te sluiten of te bedekken met andere materialen."},{"id":"e6","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;"},{"id":"e7","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;"},{"id":"e8","sourceId":"flemish-materials-decree-2011","passageId":"p-20488a47ae988cacdc628ca9","versionId":"1548713","versionStart":"2026-08-20","quote":"8° /1 risicobeheersmaatregel: een tijdelijke maatregel die erop gericht is om voor een asbesthoudend materiaal een laag risico te verkrijgen in afwachting van het wegnemen van het asbesthoudende materiaal;"},{"id":"e9","sourceId":"flemish-materials-decree-2011","passageId":"p-20488a47ae988cacdc628ca9","versionId":"1548713","versionStart":"2026-08-20","quote":"10° /1 veilig beheer: voor laag risico asbesthoudende materialen maatregelen nemen zodat ze deze status behouden"},{"id":"e10","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;"},{"id":"e11","sourceId":"flemish-materials-decree-2011","passageId":"p-20488a47ae988cacdc628ca9","versionId":"1548713","versionStart":"2026-08-20","quote":"voor niet eenvoudig bereikbare materialen die een afvalstof zijn alle maatregelen nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken;"}],"actor":{"text":"Anyone who encloses or covers asbestos-containing materials (no actor is named).","evidenceIds":["e1"]},"action":{"text":"Encloses or covers asbestos-containing materials only as a risk-control or safe-management measure meeting all three conditions, and never encloses or covers asbestos-containing roof or facade cladding with other materials.","evidenceIds":["e1","e5"]},"conditions":[{"text":"The enclosure or cover does not increase the risk at removal.","evidenceIds":["e2"]},{"text":"It does not make removal technically harder.","evidenceIds":["e3"]},{"text":"It does not increase the volume of asbestos waste at removal, except a thin layer applied to prevent fibre release.","evidenceIds":["e4"]},{"text":"\"Asbestos-containing materials\" (art. 3 § 1, 5°/1, version from 20 August 2026, applying to the whole decree) covers materials that contain asbestos on prior knowledge and visual assessment or on valid sampling and analysis, and also suspected asbestos materials (materials that may contain asbestos on prior knowledge and visual assessment, 5°/2) unless valid sampling and analysis show with certainty that there is no asbestos. The three conditions and the ban on enclosing or covering roof and facade cladding therefore also apply to suspected materials that have not been cleared by sampling and analysis.","evidenceIds":["e10","e6","e7"]},{"text":"A risk-control measure (art. 3 § 2, 8°/1) is a temporary measure aimed at obtaining a low risk for an asbestos-containing material pending its removal. Safe management (art. 3 § 2, 10°/1) means, for low-risk asbestos-containing materials, taking measures so that they keep that status and, for materials that are not easily accessible and are a waste, taking all measures that can reasonably be taken to prevent or limit as far as possible the danger to human health or the environment. Enclosing or covering is allowed only as a measure of one of these two kinds, and only if the three conditions are met.","evidenceIds":["e1","e8","e9","e11"]}],"exceptions":[{"text":"Asbestos-containing roof and facade cladding may not be enclosed or covered with other materials at all.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 33/1 § 2 is shown in its version from 20 July 2024. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Enclosed or covered materials remain relevant later: the owner must report them to the inventory expert (art. 33/10 § 3) and easily accessible enclosed materials count in the asbestos-safe state (art. 3 § 2, 1°/1, a), 5)). These links were read but are not part of this claim.","Art. 3 § 2 applies to section 6 of chapter 3 (asbestos-containing materials), which holds art. 33/1. Art. 3 is shown in its version from 20 August 2026; whether the quoted definitions already applied before that date was not established, and they are replaced from 24 December 2026 (see the legal validity).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, which holds the quoted definitions. The duty and the prohibition in Art. 33/1, § 2 are archived in their version from 20 July 2024. Whether the definitions had the same wording before 20 August 2026 was not established. Read in the Codex open data, not archived and so unverified: the decree of 26 June 2026 behind this version changed only the definition of waste (Art. 3, § 1, 1°)."},"applicationUntil":{"status":"UNKNOWN","note":"The rule in Art. 33/1, § 2 shows no end date and continues, but the definitions quoted here do not. Read in the Codex open data on 24 December 2026, not archived and so unverified: the decree of 13 November 2026 (Belgian Official Gazette 14 December 2026) gives Art. 3 a new version from 24 December 2026. For suspected materials (§ 1, 5°/2) the assessment with the naked eye becomes an auditory and/or visual examination. Safe management (§ 2, 10°/1) then also covers asbestos-containing materials without a low risk, and materials that are not easily accessible no longer have to be a waste. Because that decree is not archived, no end date is recorded; do not use the definitions as worded here from 24 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9

- inputSha256: `09264525663b45882fae89b16962c66515f182f7c6d474c1af93587efe1e5e86`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8a16eb178b88f5a202741afe (context), flemish-vlarem-ii-1995/p-6b334ae5b20e77d351934b0b (cited), flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (cited), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-58f77494570b7ecff5f758a6 (context), flemish-vlarem-ii-1995/p-c4cb2363e2a5488d89690daa (cited), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (cited), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (context), flemish-vlarem-ii-1995/p-642a4a98d289d9215498b0fa (context), flemish-vlarem-ii-1995/p-5a4d8e12a56114b773aeb567 (cited), flemish-vlarem-ii-1995/p-c62cb2d4d53722322bac7b4d (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (cited), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (cited), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (context), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (cited), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (context), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-52813df46a95f22538307606 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-af163b94fc50ba387ec7901b (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-beec422cc8c8786bdc58e25e (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9","kind":"obligation","title":"VLAREM II art. 5.17.4.1.16, first subparagraph 6°, and second to fourth subparagraphs (stores of dangerous liquids, version from 1 January 2025): the tanker standing place, grouped filling and emptying points and dispenser filling zones lie on the installation's own site, are load-bearing, resistant to the liquids and fire-resistant for group 1 or 2 liquids, with a fixed, marked liquid-tight zone of at least 8 m² under the tanker pumps and connections when filling fixed tanks, a fully liquid-tight standing place when filling tankers, liquid-tight dispenser zones and drainage to a collection system; for group 1 liquids these areas are in the open air or under a canopy with no pits, crawl spaces or rooms beneath; the permit may allow equivalents, 6° does not apply to heating-only storage or class 3 group 2 stores, and tanks permitted before 1 January 2025 keep the former fire-resistance conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"ART. 5.17.4.1.16. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"Het eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"ART. 5.17.4.1.16. (vanaf 2025-01-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4cb2363e2a5488d89690daa","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-90ed657e14799e3bee4d4026","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5a4d8e12a56114b773aeb567","versionStart":"2017-02-23","quote":"§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.\nDeze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nIn afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e27","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de4c898266316b00a8a4a4b","versionStart":"2025-01-01","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid."},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.\nDie houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nIn afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9a210e837452422877c7c3c","versionStart":"2026-12-06","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e30","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e31","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e32","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-af163b94fc50ba387ec7901b","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e33","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"},{"id":"e34","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"}],"actor":{"text":"Operator of a classified store of dangerous liquids with a tanker standing place, grouped filling and emptying points or a dispensing installation.","evidenceIds":["e2","e14"]},"action":{"text":"Keeps the tanker standing place, grouped filling and emptying points and dispenser filling zones on the installation's own site, sufficiently load-bearing, resistant to the liquids handled and fire-resistant for group 1 or 2 liquids, and equips them to collect and drain leaked liquids.","evidenceIds":["e2"]},"conditions":[{"text":"Filling fixed tanks: a fixed liquid-tight zone of at least 8 m² under the tanker's pumps and connections, clearly and indelibly marked unless the whole standing place is liquid-tight, sloped or kerbed so all leaks run to a collection system under annex 5.17.7.","evidenceIds":["e3"]},{"text":"Filling tank vehicles: the whole standing place is a fixed liquid-tight zone draining to a collection system.","evidenceIds":["e4"]},{"text":"Dispenser filling zones are liquid-tight; collected liquids are disposed of under the waste rules.","evidenceIds":["e5","e6"]},{"text":"Group 1 liquids: the standing place, the grouped filling and emptying points and the dispenser filling zones are in the open air or under a canopy; no pits, crawl spaces or rooms may be built beneath them, and weighbridges get measures against leak spread and explosion risk.","evidenceIds":["e7","e8"]},{"text":"Filling and emptying points of the fixed tanks that lie outside the bund and outside the fixed liquid-tight zone have a fixed liquid-tight provision around them (point c); any pipe couplings between the tanker and those points that lie outside the bund and outside that zone have a liquid-tight provision (point d).","evidenceIds":["e12","e13"]},{"text":"The operator sets the capacity and layout of the collection system according to the properties of the stored products and the manner and frequency of transfer, and takes the necessary additional measures to protect people and the environment, taking annex 5.17.7 into account (point g).","evidenceIds":["e17"]}],"exceptions":[{"text":"The environmental permit may allow equivalent facilities or measures.","evidenceIds":["e9"]},{"text":"Point 6° does not apply to storage intended exclusively for heating buildings or to class 3 stores of group 2 dangerous liquids.","evidenceIds":["e10"]},{"text":"Fixed tanks permitted for group 1 or 2 liquids before 1 January 2025 and still permitted are not subject to the stricter fire-resistance conditions and keep meeting the sectoral conditions as they applied before that date.","evidenceIds":["e11"]},{"text":"Tanks that were not classified before 1 June 2015 and are classified in rubric 17.2 or 17.3 from that date: the distance and prohibition rules, the separation distances and the rules of the section on how the tanks, their pipes, the filling point (vulpunt) and the filling place (vulplaats) are built and installed do not apply (art. 5.17.4.2.12 § 1, underground; art. 5.17.4.3.20 § 1, above-ground). A new tank that replaces one must meet all rules of the chapter, except the distance and prohibition rules and the separation distances (art. 5.17.4.2.12 § 4 and art. 5.17.4.3.20 § 2).","evidenceIds":["e18","e19","e20","e21"]},{"text":"Tanks permitted on 1 June 2015, or for which a permit application or notification of a small change was filed before that date, under rubric 17.2 or 17.3 as it then read, and that fall under stricter conditions in the changed rubrics from that date: for those stricter conditions the same transitional rules apply, without prejudice to special conditions in the permit (art. 5.17.4.2.12 § 6, underground; art. 5.17.4.3.20 § 7, above-ground).","evidenceIds":["e22","e23"]},{"text":"Existing tanks: the distance and prohibition rules and the rules of the section on how the tanks, their pipes and the filling point are built and installed do not apply (art. 5.17.4.2.11 § 3, underground; art. 5.17.4.3.19 § 3, above-ground). These paragraphs do not name the filling place. For groups 1 and 2, existing means in general: permitted on 1 January 1993 or with a renewal application pending on that date, in use on 1 September 1991 and not classified then, or notified before 1 July 1993; for gas oil and heating oil in rubric 17.3.2.1.1, 1°, a) also first filled before 1 August 1995 (§ 1 of both articles). Group 3 has its own reference dates (§ 2). A new tank that replaces an existing one must meet all rules except the separation distances (art. 5.17.4.2.11 § 7 and art. 5.17.4.3.19 § 6).","evidenceIds":["e24","e25","e26","e28","e27","e29","e30","e31"]},{"text":"Unknown: the text does not say which parts of point 6° (for example the location on the installation's own site, the 8 m² liquid-tight zone or the drainage) count as rules on the filling point or the filling place, nor how these exemptions relate to the rule for tanks permitted before 1 January 2025, which names only the fire resistance.","evidenceIds":["e2","e11","e18","e19","e24","e25"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Liquid-tight zone of at least 8 m².","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.17.4.1.16 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","Annex 5.17.7 part 3 on hydrocarbon separators and other collection systems is covered by separate propositions. The comparable rule for flammable liquids (art. 5.6.1.1.10, 6°) is lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a.","Relevant to contractors who build or pave fuel-filling areas at depots: the text sets outcomes (liquid-tight, sloped, collection), not a construction method.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15","e16","e34","e32","e33"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.4.1.16, Art. 5.17.4.1.1. An earlier version may have applied before this date. Art. 5.17.4.3.19, quoted for an exemption, is printed in its version from 6 December 2026; its § 3 already stood in the same words in the decree of 16 May 2014 (art. 271, from 1 June 2015)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4cd47314-13d8-4643-877e-f1afcc2f9432

- inputSha256: `953d32d5aee05d227cd93d07a8f671e7f8f6adfff35ae53f3961825e8f876ab6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-5-6-1-2015-06-01/p-57b2da3e437b926776f51365 (cited), flemish-vlarem-ii-annex-5-6-1-2015-06-01/p-ffabfb94dc3c853aa7b52606 (cited), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-de7c8eefa9398b2695673cf0 (context), flemish-vlarem-ii-1995/p-39b7291fbc8868f889b8e172 (cited), flemish-vlarem-ii-1995/p-3fed11238640e1d08f6acfd7 (cited), flemish-vlarem-ii-1995/p-17d982d9f9ffcef5b6650671 (cited), flemish-vlarem-ii-1995/p-f1328fb63b2f550b740cbe3b (cited), flemish-vlarem-ii-1995/p-510ca9060287ff28d3f6c841 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-1995/p-6eb43c8135d96dc4eb594228 (cited), flemish-vlarem-ii-1995/p-8a40a1b7bbd188ce192e4be8 (context), flemish-vlarem-ii-1995/p-14ba36fcaf5dffc883f50f19 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-annex-5-6-1-clp-decree-2014-05-16-gazette/p-3ba89b406123cce444dbd4d2 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4cd47314-13d8-4643-877e-f1afcc2f9432","kind":"threshold","title":"VLAREM II annex 5.6.1 (version from 1 June 2015) with art. 5.6.1.1.4, separation distances for above-ground storage of flammable liquids (rubric 6.4): explosive products (GHS01) must be stored apart from flammable liquids, normally in a separate room unless a code of good practice allows otherwise; where the distance is 0 m products may share one compartment; the distance follows the label pictogram that takes precedence: GHS03 (oxidising) 5 m, GHS06 and GHS08 2 m, GHS02, GHS05, GHS07 and GHS09 0 m; 3 m to tanks of liquid inert gas or liquid oxygen, to more than 3,000 l of hydrogen in a battery and to the property boundary; a safety screen may shorten the distances if the distance measured around it is met; the permit may deviate from the distances between flammable liquids and hazardous products; unless the permit says otherwise, the distances do not apply to laboratories, to stores below the lower limit of rubric 6.4, or to at most 5,000 l of flammable liquids in packaging of at most 30 l","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Bijlage 5.6.1. Scheidingsafstanden voor de bovengrondse opslag van brandbare vloeistoffen"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"a) de opslag van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 moet gescheiden worden van brandbare vloeistoffen. Deze scheiding betekent een afzonderlijk lokaal tenzij op basis van een code van goede praktijk voor vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 andere situaties kunnen toegelaten worden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"b) als de scheidingsafstand gelijk is aan 0 m, mogen de betrokken producten samen in één compartiment opgeslagen worden;"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"d) Bepaal de scheidingsafstanden volgens onderstaande tabel aan de hand van het gevarenpictogram dat voorrang heeft"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"De opslag van brandbare vloeistoffen respecteert de scheidingsafstanden (uitgedrukt in meter) in onderstaande tabel:"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS03 | 5"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS06 | 2"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS08 | 2"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS02 | 0"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Tank vloeibare inerte gassen (bv. N2, Ar, ...) | 3"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-ffabfb94dc3c853aa7b52606","versionId":"1255933","versionStart":"2015-06-01","quote":"Opslag van meer dan 3.000 l H2 in een batterij | 3"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-ffabfb94dc3c853aa7b52606","versionId":"1255933","versionStart":"2015-06-01","quote":"Limieten eigendom | 3"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Scheid producten die onderling gevaarlijk kunnen reageren"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Tank vloeibare zuurstof | 3"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"Gevaarlijk product gekenmerkt door gevarenpictogram | Brandbare vloeistoffen"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS05 | 0"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS07 | 0"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"GHS09 | 0"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-5-6-1-2015-06-01","passageId":"p-57b2da3e437b926776f51365","versionId":"1255933","versionStart":"2015-06-01","quote":"(pictogram: niet opgenomen)"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-39b7291fbc8868f889b8e172","versionStart":"2017-02-23","quote":"§2. Als in de inrichting naast brandbare vloeistoffen ook gevaarlijke producten ingedeeld in rubriek 17 worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten volgens bijlage 5.6.1."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"§6. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn de scheidingsafstanden niet van toepassing op:"},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"1° de producten opgeslagen in laboratoria;"},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"2° de producten waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in rubriek 6.4.1;"},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting."},{"id":"e26","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:"},{"id":"e27","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3"},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fed11238640e1d08f6acfd7","versionStart":"2017-02-23","quote":"§3. Ten opzichte van bovengrondse compartimenten voor de opslag van brandbare vloeistoffen en gevaarlijke producten worden minimale scheidingsafstanden gerespecteerd zoals vermeld in bijlage 5.6.1."},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6eb43c8135d96dc4eb594228","versionStart":"2017-02-23","quote":"§4. De afstanden, vermeld in paragraaf 3, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand, die horizontaal omheen dit scherm wordt gemeten, tussen het beschouwde compartiment en de elementen, vermeld in bijlage 5.6.1, minstens gelijk is aan de minimale scheidingsafstanden, vermeld in paragraaf 3."},{"id":"e30","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17d982d9f9ffcef5b6650671","versionStart":"2017-02-23","quote":"§5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden tussen brandbare vloeistoffen en gevaarlijke producten onderling:"},{"id":"e31","sourceId":"flemish-vlarem-ii-1995","passageId":"p-14ba36fcaf5dffc883f50f19","versionStart":"2017-02-23","quote":"ART. 5.6.1.1.4. (vanaf 2017-02-23)"},{"id":"e32","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"},{"id":"e33","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e34","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e35","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e36","sourceId":"flemish-vlarem-ii-annex-5-6-1-clp-decree-2014-05-16-gazette","passageId":"p-3ba89b406123cce444dbd4d2","quote":"75302 BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE"}],"actor":{"text":"The operator of a classified above-ground storage of flammable liquids (rubric 6.4; section 5.6.1 of VLAREM II).","evidenceIds":["e1","e5","e20"]},"action":{"text":"Respects the separation distances of annex 5.6.1 between the flammable liquids and other hazardous products, gas tanks and the property boundary, divides a store that also holds rubric 17 products into compartments according to the annex, and keeps explosive (GHS01) products separate.","evidenceIds":["e2","e5","e13","e21","e28"]},"conditions":[{"text":"The distance to another hazardous product is determined by the hazard pictogram on its label that takes precedence. The order of precedence of point c) is GHS03, GHS02, GHS06, GHS05, GHS08, GHS07, GHS09: it is a picture that Codex leaves out ('pictogram: niet opgenomen') and was read from the scanned Official Gazette page 75302. A product with GHS02 and GHS06 therefore follows GHS02 (0 m).","evidenceIds":["e4","e19","e9","e36"]},{"text":"Where the separation distance is 0 m, the products may be stored together in one compartment.","evidenceIds":["e3"]},{"text":"A safety screen may reduce the distances if the distance measured horizontally around the screen still meets the minimum.","evidenceIds":["e29"]}],"exceptions":[{"text":"A code of good practice for GHS01 products may allow situations other than a separate room.","evidenceIds":["e2"]},{"text":"The environmental permit may deviate from the distances between flammable liquids and hazardous products (code of good practice, safety report or risk analysis).","evidenceIds":["e30"]},{"text":"Unless the permit says otherwise, the distances do not apply to products in laboratories, to products whose total capacity per store is below the lower limit of rubric 6.4 (200 l), or to stores of at most 5,000 l of flammable liquids in packaging of at most 30 l.","evidenceIds":["e22","e23","e24","e25","e26","e27"]},{"text":"The separation distances do not apply to above-ground tanks for flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date (art. 5.6.1.3.18 § 1). New tanks that replace them must meet the rules of the section, except the distance and prohibition rules and the separation distances (§ 2).","evidenceIds":["e34","e35"]}],"quantities":[{"text":"Column 'flammable liquids': oxidising products (GHS03) 5 m; toxic (GHS06) and health-hazard (GHS08) products 2 m; GHS02, GHS05, GHS07 and GHS09 products 0 m.","evidenceIds":["e15","e6","e7","e8","e9","e16","e17","e18"]},{"text":"Tank of liquid inert gas (e.g. N2, Ar), tank of liquid oxygen, storage of more than 3,000 l H2 in a battery, and the property boundary: 3 m.","evidenceIds":["e10","e14","e11","e12"]}],"limitations":["Research package rq-03e52981206270275c2aa4e7aca4d57c (flemish-vlarem-ii-1995). Assigned passages p-3c384c85551ff98813e18ced, p-db0eff04a22c2e2341268802. Phase 2 (9 December 2026): the annex is now quoted from the separately archived Codex article version (flemish-vlarem-ii-annex-5-6-1-2015-06-01, version ID 1255933, passages p-57b2da3e437b926776f51365 and p-ffabfb94dc3c853aa7b52606), whose extraction keeps one table row per line under the header 'Gevaarlijk product gekenmerkt door gevarenpictogram | Brandbare vloeistoffen'. Every distance of the earlier reading was checked against those rows and is unchanged; the rows GHS05, GHS07 and GHS09 (0 m) are now quoted. Art. 5.6.1.1.1 § 1 and art. 5.6.1.1.4 §§ 2-6 (context passages of flemish-vlarem-ii-1995) and rubric 6.4 of the classification list (flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03, version ID 1553163) were added.","Source: Codex Vlaanderen open data. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of annex 5.6.1 (from 1 June 2015, version ID 1255933, no end date), art. 5.6.1.1.1 (from 1 June 2015), art. 5.6.1.1.4 (from 23 February 2017) and annex 1, rubrics 4 to 7.14 (from 3 November 2026, version ID 1553163) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends annex 5.6.1, art. 5.6.1.1.1 or art. 5.6.1.1.4. Annex 1 in the version from 3 November 2026 is the result of arts. 40 and 41 of the industrial-emissions decree: column 6 is renamed 'MBS' (environmental management systems), its codes M1 (system checked by an external auditor) and M2 (own system), both under DABM art. 3.3.2, replace the audit letters E and P, the former column 7 (annual reporting under Regulation (EC) No 166/2006) is removed and the VLAREBO column becomes column 7. In rubric 6.4 only point 3° (more than 5,000,000 l, class 1) changes: art. 41, 53° adds the code M2; the rows of rubric 6.4 quoted here (heading and 1°) are not amended. The version from 23 February 2017 of art. 5.6.1.1.4 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 338 (p-a5848d25454a6dd101e7b01e) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in §§ 5 and 6, and states that the article was inserted by the decree of 16 May 2014. That decree of 16 May 2014 is archived (flemish-environment-clp-technical-update-decree-2014-05-16): from 1 June 2015 its art. 158 inserts chapter 5.6 (p-090402b9f017dd6a114719f9) and its art. 547 inserts annex 5.6.1 (p-91cc0e54c06507ffeefa2373). That Codex copy does not contain the text of the annex; the annex as published is archived separately as a scan without a text layer (flemish-vlarem-ii-annex-5-6-1-clp-decree-2014-05-16-gazette, printed pages 75302 and 75303). Only the order of the pictograms was read from it.","The order of the pictograms in point c) stands only in a picture; the evidence can quote only the page header of the scanned Official Gazette page, so check the page image. Art. 5.6.1.1.4 § 6, 2° refers to 'rubriek 6.4.1', which the classification list does not number as such; it is read here as the lower limit of rubric 6.4, 1° (200 l), which is an inference. § 4 also fixes the build of the safety screen (18 cm masonry, 10 cm concrete or equivalent, at least 2 m high and 0.5 m above the containers); it is not repeated here.","Scope: section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 (art. 5.6.1.1.1 § 1); rubric 6.4, 1° (200 l to 50,000 l) is class 3, with an exclusion only for under 5 tonnes of gas oil, diesel or heating oil at a dwelling. Note that 'flammable liquids' (brandbare vloeistoffen) in VLAREM II are liquids with a flash point above 60 °C up to 250 °C not labelled with a hazard pictogram (art. 1.1.2); diesel labelled GHS02 may instead fall under rubric 17.3.2.1.1. Art. 3.1.1 § 5 (third paragraph) exempts existing storage from siting rules that became applicable or stricter only through the CLP adaptation (see lk-4183d9ab-3497-4013-acc8-fed04e61e406 and lk-3743e9a6-f647-4ec1-a247-d8727da5766f). For older above-ground tanks, art. 5.6.1.3.17 (version from 1 October 2019) must also be read: § 1 defines existing tanks by cut-off dates in 1991 and 1993 (p-5d2ef5fe76f7d45d0855075e), § 2 exempts them from the distance and prohibition rules (p-e1961126c2102ffaadb4764c) and § 5 exempts tanks that replace them from the separation distances (p-8a8d08413bff1aae8efb638f).","For Flie: a yard checklist could remind the office of these distances when it records a fuel or product store; Flie must not certify that a store complies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e31","e32","e33"],"note":"Start of the archived version of Art. 5.6.1.1.4, the latest start among the quoted rules; annex 5.6.1 applies since 1 June 2015. The quoted wording of rubric 6.4, 1° was already in the Flemish government decree of 16 May 2014, and the change of rubric 6.4 on 3 November 2026 concerned only point 3°. An earlier version may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-577ae462-a20c-410c-817e-be20f4f4774e

- inputSha256: `d960344d13e56ac198ae19f4d3830f0d1a5d13350dd4304815f36d6cb5255dac`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (context), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (cited), pc124-cao-2026-07-02-rest-days/p-e2a944e169d37944f68e92c7 (cited), pc124-cao-2026-07-02-rest-days/p-7bf155de1d511babb4a9e538 (cited), pc124-cao-2026-07-02-rest-days/p-540370a5781371c6cb256050 (context), pc124-cao-2026-07-02-rest-days/p-810de7150d9e4e2934dbbe79 (cited), pc124-cao-2026-07-02-rest-days/p-1b77037521bf22e20af40105 (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (cited), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited), pc124-cao-2026-07-02-rest-days/p-be7941f28631eaec1b8d4ceb (context), pc124-cao-2026-07-02-rest-days/p-5d019273b4502c41c5e01d68 (cited), pc124-cao-2026-07-02-rest-days/p-4d0dd4d632b9d618a503e4f4 (context), pc124-cao-2026-07-02-rest-days/p-28ca13532709006a4eee1ff3 (context), pc124-cao-2026-07-02-rest-days/p-cc21ec9d2c481c6a4295132d (cited), pc124-cao-2026-07-02-rest-days/p-3bd71be70e2db8797a71390b (context), pc124-cao-2026-07-02-rest-days/p-cbe1b8ae40c4ec86349a2d3b (cited), pc124-cao-2026-07-02-rest-days/p-e8be9542b1ff959dc7b5a215 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-577ae462-a20c-410c-817e-be20f4f4774e","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 9 §§ 1-3): rest days suspend the contract and give a daily flat allowance (unemployment benefit plus Constructiv supplement) paid by Constructiv; workers dismissed within 60 days before the main period keep it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"op datum van de rustdag door een arbeids­ employeur visé à l'article 1er."},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"werkloos is bij het begin van de hoofdperiode. principale."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"2027 en op 27 december 2028 in 2028. décembre 2028 en 2028."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-810de7150d9e4e2934dbbe79","quote":"rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"arbeiders die tijdens de referteperiode ouvriers qui, pendant la période de\ngedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage\nwerkloos werden gesteld bij gebrek aan werk temporaire pour manque de travail résultant\nwegens economische oorzaken;"},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"werkloos werd gesteld, wordt hetdagbedragvan cours de la période de référence, le montant\nde rustdagen pro rata berekend volgens de journalier des jours de repos est calculé au\nvolgende formule"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant\nforfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les"},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"referteperiode ten minste 50 dagen économique pendant au moins 50 jours au"},{"id":"e23","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"forfaitair bedrag van €60 terug voor elke rustdag forfaitaire de € 60 pour chaque jour de repos qui"},{"id":"e24","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu\novermatig gebruik van economische une utilisation excessive du chômage"}],"actor":{"text":"PC 124 blue-collar worker who, on the date of a collective rest day, is bound by an employment contract to a PC 124 employer; by derogation also a worker dismissed (other than for serious cause) by such an employer within 60 days before the start of the main period and still fully unemployed at its start.","evidenceIds":["e5","e6","e8","e9","e10"]},"action":{"text":"Receives for each rest day a daily flat allowance equal to the unemployment benefit plus Constructiv's supplementary unemployment allowance; the rest day suspends performance of the contract. The allowance is borne by Constructiv and paid through the signatory organisations and the employers' office (Patronale Dienst) of Constructiv, not by the employer; in the case of arts. 13, 2° and 16 to 18 Constructiv recovers a flat amount from the employer afterwards (see exceptions).","evidenceIds":["e1","e2","e3","e4","e5","e21"]},"conditions":[{"text":"For a dismissed worker the allowance covers the rest days from the first rest day of the main period up to and including the last rest day granted for the calendar year in which the contract ended.","evidenceIds":["e6","e7","e11"]}],"exceptions":[{"text":"No § 3 entitlement after dismissal for serious cause (dringende redenen).","evidenceIds":["e8"]},{"text":"By derogation from art. 9, a worker with at least 75 days of temporary unemployment for economic reasons in the reference period receives a daily amount calculated pro rata instead of the normal flat allowance (arts. 13 and 15; see lk-e503c5de-074e-4fa2-ba5c-3e01308b232d for the formula and the minimum).","evidenceIds":["e18","e19","e20"]},{"text":"Recovery from the employer: where the worker had at least 50 days of economic unemployment in the reference period, Constructiv recovers a flat amount of EUR 60 from the employer for each rest day for which the worker received the allowance (arts. 13, 2° and 16 to 18). With several employers it recovers only from those with excessive use of economic unemployment (art. 18). The reference period and the calculation are in lk-178827a3-c5fd-4003-8461-f63459daa570.","evidenceIds":["e21","e22","e23","e24"]}],"timing":[{"text":"The main period begins on 24 December 2027 for 2027 and on 27 December 2028 for 2028.","evidenceIds":["e12","e13"]},{"text":"For 2027 rest days that differ between regimes A and B, Constructiv's management committee sets the rules for special cases such as a change of employer and for agency workers (art. 9 § 5).","evidenceIds":["e14"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"60 days before the start of the main period (dismissal window).","evidenceIds":["e9"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-7bf155de1d511babb4a9e538 (art. 9 § 3). Art. 9 §§ 1, 2 and 5 (p-4ac674d93e127c7d50961746, p-e2a944e169d37944f68e92c7, p-810de7150d9e4e2934dbbe79) are context passages.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Workers with at least 75 days of economic unemployment in the reference period receive a pro rata amount instead (arts. 13-15, separate proposition). The amounts of the unemployment benefit and of Constructiv's supplement are not in this agreement.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: collective rest days are not paid by the employer as wages; payroll exports should record them as rest days (DmfA code 12 per art. 14, 2°) rather than worked or paid-leave days. Flie should not compute the allowance.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e17"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e17"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-61ecc235-7088-42b1-831c-436f5138a34f

- inputSha256: `30ed7dd0a9d122fd40c5b6d9cff735b2948cb6db06472618ae7643289b61c07d`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-27598813d5bf32fcd71fcd68 (context), economic-law-code-2013/p-098d024696723d298aad7a76 (cited), economic-law-code-2013/p-27ceb1588b732a9e8f9eae5e (cited), economic-law-code-2013/p-1efe7094e9cea2b38e9d4ca1 (context), economic-law-code-2013/p-44f22471414006c03df69cd9 (cited), economic-law-code-2013/p-2782542af267046fd61f838d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61ecc235-7088-42b1-831c-436f5138a34f","kind":"definition","title":"Code of Economic Law art. I.1, 1°-2°: “enterprise” covers every self-employed natural person, every legal person and other organisations without legal personality (with exclusions); a “consumer” is a natural person acting outside a trade or profession","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(a) iedere natuurlijke persoon die zelfstandig een beroepsactiviteit uitoefent;"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(b) iedere rechtspersoon;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) iedere andere organisatie zonder rechtspersoonlijkheid."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"iedere publiekrechtelijke rechtspersoon die geen goederen of diensten aanbiedt op een markt;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"consument : iedere natuurlijke persoon die handelt voor doeleinden die buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit vallen;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"Behoudens andersluidende bepaling"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) de Federale Staat, de gewesten, de gemeenschappen, de provincies, de hulpverleningszones, de prezones, de Brusselse Agglomeratie, de gemeenten"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-44f22471414006c03df69cd9","quote":"<W 2018-04-15/14, art. 36, 059; Inwerkingtreding : 01-11-2018>"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"Het eerste lid, 1�, 4�, en 5�, is niet van toepassing op boek XI."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"<W 2018-07-08/06, art. 3, 061; Inwerkingtreding : 01-12-2020>"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft en die ook in feite geen uitkeringen verricht aan haar leden of aan personen die een beslissende invloed uitoefenen op het beleid van de organisatie;"}],"actor":{"text":"Parties classified under the Code of Economic Law and laws referring to it (for example Civil Code Book 8 art. 8.11).","evidenceIds":["e7"]},"action":{"text":"An enterprise is any self-employed natural person, any legal person and any other organisation without legal personality; a consumer is any natural person acting for purposes outside his trade, business, craft or profession.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"Not enterprises, unless provided otherwise: organisations without legal personality that have no aim to make distributions and that in fact make none to their members or to persons with a decisive influence on their policy (both conditions must be met), public-law legal persons that offer no goods or services on a market, and the listed public authorities (State, regions, communities, provinces, municipalities, public social welfare centres and others).","evidenceIds":["e4","e5","e8","e9","e14"]},{"text":"The definition of enterprise (point 1°) does not apply to Book XI of the Code (art. I.1, last paragraph).","evidenceIds":["e12"]}],"limitations":["Research package rq-3e7e017257813eb61ea0117ffb9a90ef.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Several books of the Code use their own enterprise definitions (for example art. I.4/1 and art. I.20, 7°: any natural or legal person pursuing an economic purpose on a lasting basis; and, for the consumer-protection rules of Book VI, art. I.8, 39°: any natural or legal person pursuing an economic purpose on a lasting basis, and its associations); the general definition applies only “unless otherwise provided”.","For Flie: customer records could distinguish business customers (enterprises) from consumers because evidence (art. 8.9 / 8.11 Book 8) and consumer-protection rules differ; no such field is claimed to exist.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e10","e11","e13"],"note":"Start of the general application of this wording. Justel shows 1 May 2018 for Art. I.1 (art. 35 of the Act of 15 April 2018) and 1 November 2018 for the neighbouring definitions changed by the same Act. According to its art. 260, read in the text adopted by the Chamber (DOC 54 2828/010) and not archived here, the new definition applied from 1 May 2018 only for Book XX (insolvency) and from 1 November 2018 for everything else. An earlier wording applied before this date. The exclusion of Book XI (art. I.1, last paragraph) dates from 1 December 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-644cebcc-c752-4eec-85fc-0829830115bf

- inputSha256: `ab213b2155ff083843be494dc07f5fde3ae3c445b090a4a6b30cc24d7c767ec9`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-8e340f117f31188450091c88 (context), vat-royal-decree-1-1992/p-e01e5c7df24997a8d99795fe (cited), vat-royal-decree-1-1992/p-399ff3d2e901e953c78d07f0 (cited), vat-royal-decree-1-1992/p-14927676543e80804e3e7051 (cited), vat-royal-decree-1-1992/p-6737430bf320608acbe5bc5b (context), vat-royal-decree-2025-12-17/p-6c510f4c04550cba373b9b51 (context), vat-royal-decree-2025-12-17/p-da5c6d5516a64edb8065d836 (cited), vat-royal-decree-2025-12-17/p-c47ed7a6ab82fd96c92b251e (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-644cebcc-c752-4eec-85fc-0829830115bf","kind":"obligation","title":"Royal decree no. 1 on VAT art. 14: taxable persons keep accounts suited to their activity, including an incoming-invoice book, an outgoing-invoice book (invoices, art. 2, 3, 6 and 11 documents and correcting documents) and, for receipts without an invoice, a daily receipts book per business seat, which an electronic cash register that produces daily financial reports and gives the customer a ticket can replace; the receipts book and its supporting documents stay at the seat until the end of the third month after it is closed; taxable persons of VAT Code art. 56ter may keep numbered files instead of the two invoice books","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"De belastingplichtigen moeten een aan de omvang van hun activiteiten aangepaste boekhouding voeren om de belasting over de toegevoegde waarde te kunnen toepassen en controleren."},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"een boek voor inkomende facturen waarin zij aangaande de volgende verrichtingen de facturen en de stukken inschrijven met betrekking tot hun economische activiteit"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"een boek voor uitgaande facturen waarin zij de facturen, de stukken bedoeld in de artikelen 2, 3, 6 en 11"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"evenals de ermee verband houdende verbeterende stukken;"},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"een dagboek per bedrijfszetel waarin zij de ontvangsten inschrijven met betrekking tot de handelingen waarvoor zij niet verplicht zijn een factuur"},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"wordt gelijkgesteld met het voor hun bedrijfszetel digitaal gehouden dagboek van ontvangsten."},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"dienen zich op die bedrijfszetel te bevinden tot het verstrijken van de derde maand volgend op die waarin het genoemd dagboek van ontvangsten werd afgesloten."},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"bedoelde boeken te houden, wanneer zij de facturen en de stukken of, in voorkomend geval, de dubbels van de door deze bepalingen beoogde facturen en stukken, bewaren volgens een ononderbroken reeks volgnummers die zij eraan toekennen bij hun ontvangst, hun uitreiking of het opmaken ervan"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"van het Wetboek ervan ontheven het bedoelde dagboek te houden."},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-14927676543e80804e3e7051","quote":"<KB 2024-12-15/05, art. 4, 052; Inwerkingtreding : 01-01-2025>"},{"id":"e11","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-da5c6d5516a64edb8065d836","quote":"De boekhouding van de belastingplichtigen, behalve van degenen die uitsluitend in artikel 8 en 8bis van het Wetboek bedoelde handelingen verrichten, bevat ten minste de volgende registers:"},{"id":"e12","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"},{"id":"e13","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"behalve van degenen die uitsluitend handelingen verrichten bedoeld in artikel 8bis van het Wetboek"},{"id":"e14","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"De belastingplichtigen die over meerdere bedrijfszetels beschikken moeten bovendien een centralisatiedagboek bijhouden waarin zij op het einde van elke aangifteperiode, per tarief, het totaalbedrag van de ontvangsten inschrijven van dat tijdvak, ingeschreven in de verschillende dagboeken van ontvangsten."},{"id":"e15","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"Indien het dagboek van ontvangsten op elektronische wijze wordt gehouden, dient het binnen voornoemde periode elektronisch toegankelijk te zijn op de bedrijfszetel. Indien een elektronisch kasregister wordt gebruikt, moet dit gedurende bovengenoemde periode op de bedrijfszetel elektronisch toegankelijk zijn."}],"actor":{"text":"Taxable persons. The books of § 2 are not required of persons who only perform operations referred to in VAT Code art. 8 or art. 8bis.","evidenceIds":["e1","e11"]},"action":{"text":"Keep accounts adapted to the size of their activities, including the incoming-invoice book, the outgoing-invoice book and, where applicable, the daily receipts book.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The daily receipts book per business seat records receipts for operations for which no invoice is required and none was issued; using an electronic cash register that generates financial reports at the end of each daily opening period and systematically gives the customer a ticket is treated as keeping it digitally.","evidenceIds":["e5","e6"]},{"text":"Taxable persons with several business seats must also keep a centralisation daybook (centralisatiedagboek), in which they enter at the end of each return period, per VAT rate, the total receipts of that period from the different daily receipts books.","evidenceIds":["e14"]}],"exceptions":[{"text":"Taxable persons of VAT Code art. 56ter are exempted from the two invoice books if they keep the invoices and documents in an uninterrupted series of numbers assigned on receipt or issue and keep the book of § 5.","evidenceIds":["e8"]},{"text":"Taxable persons under the flat-rate scheme of VAT Code art. 56 are exempted from the daily receipts book.","evidenceIds":["e9"]}],"timing":[{"text":"The receipts book and its supporting documents must be at the business seat until the end of the third month after the month in which the receipts book was closed. During the same period a receipts book kept electronically, or an electronic cash register if one is used, must be electronically accessible at the business seat.","evidenceIds":["e7","e15"]},{"text":"The exclusion of persons who only perform operations of VAT Code art. 8 applies from 10 January 2026 (royal decree of 17 December 2025, art. 17). Before that date the exclusion covered only persons whose sole operations were those of art. 8bis.","evidenceIds":["e11","e12","e13"]}],"limitations":["Research package rq-b4f2f20e4e6568a29cc765c01d90cfa3. Assigned passages cited: p-e01e5c7df24997a8d99795fe, p-399ff3d2e901e953c78d07f0.","Source: royal decree no. 1 of 29 December 1992 on the payment of VAT, Justel consolidated Dutch text marked 'tekstbijwerking tot 31-12-2025'. The Justel copy replaces section signs, degree signs and accented letters with U+FFFD; quotes avoid those characters. Whether every amendment up to that date is included was not verified: art. 28 already shows the change made by the royal decree of 17 December 2025, art. 17, § 2 does not (see the art. 17 proposition).","The cash-register ticket and financial-report data (art. 14, § 2, 3°) and §§ 5-6 (exempt taxable persons and non-taxable legal persons) are not summarised. Art. 17 of the royal decree of 17 December 2025 replaced the opening sentence of § 2 from 10 January 2026 (report passage p-7ae077d8565f985aa4d811b4). It also calls the books 'registers'; this record keeps the word 'book', which the rest of art. 14 still uses in the archived copy. The archived Justel text of art. 14 does not yet carry that change. Which persons VAT Code arts. 56 and 56ter cover was not read here.","For Flie: invoices Flie produces would be entries for the company's outgoing-invoice book kept by its accounting; Flie is not that book and must not claim to be.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e10","e12"],"note":"Start of the newest wording stated in this record: the opening sentence of Art. 14, § 2, as replaced by the royal decree of 17 December 2025 (art. 17). The other quoted parts of Art. 14 applied earlier; the latest of their footnotes gives 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07

- inputSha256: `b69897d4be108d0901af1e1bca72a212745679b12abe74c1f70431668a6accfb`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-7c4916a697ae1524159d220e (context), pc124-cao-2023-06-26-training-employment/p-4896ce0289f032161d25194e (cited), pc124-cao-2023-06-26-training-employment/p-ce8d444012dc6704ab7a7acd (cited), pc124-cao-2023-06-26-training-employment/p-1674c477262a19cf2ed8a9d4 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-29cb04cc16e9964cbf6c29ff (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-c2b02aba753f12e84d37f0ee (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-68b43383ad0fca03262c0083 (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-445f55e2ce3e3b5f034c665d (context), employment-contracts-act-1978/p-46aa00c0ca055ed8df1ce0d9 (cited), employment-contracts-act-1978/p-ce2dd41a05b3df89c035d6bb (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (cited), work-transparency-directive-transposition-act-2022-10-07/p-79b24d63b2aa0329459d6b05 (context), pc124-cao-2022-05-12-basic-safety/p-0fa0685116ca1e8053f0f133 (context), pc124-cao-2022-05-12-basic-safety/p-ad9afc4f96ab8250a964f87c (cited), pc124-cao-2022-05-12-basic-safety/p-a6fae2eced797018dbc5cbf3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07","kind":"obligation","title":"PC 124: worker repays employer-paid competence certificate or VCA attestation cost on leaving within one year (CAO 26 June 2023 art. 59; limit by art. 22bis Employment Contracts Act unresolved)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"Artikel59. Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-ce8d444012dc6704ab7a7acd","quote":"Artikel 60. Op het ogenblik dat de arbeider een"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-c2b02aba753f12e84d37f0ee","quote":"dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-46aa00c0ca055ed8df1ce0d9","quote":"Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e21","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e22","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e23","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-b81dc7cad52b4da4f61a9c44","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding"},{"id":"e24","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"bouwplaatsen waar een veiligheidscoördinator"},{"id":"e25","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"arbeidsovereenkomst een basisopleiding VCA of"},{"id":"e26","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen"}],"actor":{"text":"PC 124 worker for whom the employer paid the cost of obtaining a certificate of acquired competences or a VCA attestation.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must, under art. 59 of the generally binding CAO, repay that cost to the employer. Whether this full repayment can be enforced where the mandatory training-clause rules of art. 22bis of the Employment Contracts Act are not met is unknown (see exceptions); it is a possible claim for the company to check with its advisor, not a computed amount owed or a deduction.","evidenceIds":["e4","e10","e11"]},"conditions":[{"text":"The worker voluntarily leaves the company, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Possible limit, not settled by the archived texts: art. 22bis of the Employment Contracts Act of 3 July 1978 defines a training clause (scholingsbeding) as the worker's undertaking to repay part of employer-paid training costs if he leaves before the agreed period, and requires, on pain of nullity, an individual written clause made at the latest when the training starts, only in an open-ended contract, with repayment capped degressively at 80/50/20 % of the cost and never above 30 % of annual pay (§ 4 also deems the clause non-existent below an indexed pay threshold, for training required by law, and where the training reaches neither 80 hours nor a value of twice the average minimum monthly income; under § 8 the pay threshold and the exclusion of training required by law do not apply to training for an occupation or function on the regional lists of shortage occupations). Clauses contrary to that Act are void insofar as they increase the worker's obligations (art. 6), and mandatory statute ranks above a generally binding sectoral CAO (art. 51 of the Act of 5 December 1968). Art. 59 requires repayment of the whole cost without those conditions. Whether art. 59 is a training clause within art. 22bis, and so whether the repayment is enforceable in full, limited or not at all, is unknown. Art. 60 of the same CAO separately allows a training clause under art. 22bis to be added to the contract when the worker follows training.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e8","e26","e27"]},{"text":"Mandatory training must be free for the worker. Under art. 21 of the Act of 7 October 2022 the employer must offer free of charge the training that the worker needs for the work he was hired for and that the employer must provide under a statutory rule or a collective agreement. Art. 22bis § 9 of the Employment Contracts Act, added by art. 22 of the same Act, excludes such training from a training clause. The basic safety agreement of 12 May 2022 (art. 4) requires basic VCA training or an equivalent on sites where a safety coordinator is mandatory. Where the training behind the certificate or attestation falls under art. 21, art. 59 may therefore not support repayment of its cost. Whether the cost of the VCA examination or attestation itself counts as part of that training is not settled by the archived texts.","evidenceIds":["e22","e23","e24","e25"]}],"timing":[{"text":"Repayment window: the year following the date the certificate or attestation was obtained; agreement period from 1 January 2023, originally to 31 December 2024 and extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e5","e9"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. Index label \"Art. 48 § 2\" is mechanical; the passage contains the end of art. 58 (Constructiv evaluation report, institutional) and art. 59.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 (181689/CO/124); it is not legislation. The CAO of 26 June 2023 was declared generally binding by royal decree of 12 August 2024 (archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12, Gazette 27 August 2024, art. 1), whose annexed text reproduces art. 59 unchanged; the three extension agreements are also generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Whether the employer may set off this amount against final pay is governed by the Wage Protection Act of 12 April 1965 (art. 23 limits on deductions), which was not checked; Flie should at most flag the repayment, not deduct automatically.","LR5 improvement 2026-12-15: corrected the CURRENCY note: the royal decree of 12 August 2024 declaring the CAO generally binding is archived and was read (art. 1 and annexed art. 59); evidence e10-e11 added.","LR5 improvement 2026-12-15: replaced the art. 60 'exception' (not an exception) with the unresolved relation between art. 59 and the mandatory conditions of art. 22bis of the Employment Contracts Act (with arts. 6 of that Act and 51 of the Act of 5 December 1968), qualified the action and title accordingly; evidence e12-e19 added. The relation was not analysed against case law or doctrine, which were not archived. This possible conflict between sources is not yet recorded in the open-question register; it should be recorded there with both readings (art. 59 enforceable in full; art. 59 limited or void under art. 22bis) and the company decides the reading it applies with its advisor. Flie should at most flag a possible repayment, never compute an amount owed or deduct it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For a certificate or attestation obtained in 2026 the one-year window runs into 2027, after the agreement ends on 31 December 2026. The archived texts do not settle the effect on windows still open then. Art. 23 of the Act of 5 December 1968 keeps an individual contract that a collective agreement tacitly changed unaltered when that agreement ends, unless the agreement says otherwise (p-03e4b22bcc9d54648c854b1d); its effect here was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e20"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e21"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef

- inputSha256: `ed4080d246d56c654c03ed04537b2efe9cf43bcd9236dd0977beaeabbf374ab7`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-cb9be3cbb3472dff2c998ac4 (context), civil-code-book-7-act-2026/p-183a071167ff456aafeff449 (cited), civil-code-book-7-act-2026/p-4081275645d80e1c3931ac91 (context), civil-code-book-7-act-2026/p-a8d3302465ad0bd53eeb65d0 (cited), civil-code-book-7-act-2026/p-a5640cb7f37f664b9a0f6970 (cited), civil-code-book-7-act-2026/p-91183db713c34dbf3392c9a9 (cited), civil-code-book-7-act-2026/p-c828c2b1535ab4194a1e0fea (cited), civil-code-book-7-act-2026/p-da7fc77a3b434ca983db4573 (context), civil-code-book-7-act-2026/p-ec46c4ae949e511c298c3bf4 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef","kind":"obligation","title":"Consumer contracts for goods with digital elements or digital products (Civil Code Book 7, art. 7.2.44 § 1, 2°, and § 2; scope arts. 7.2.38 to 7.2.41): the undertaking must ensure that updates needed to keep them in conformity are notified and supplied to the consumer during the agreed continuous-supply period (for goods with digital elements at least two years from delivery) or otherwise the period the consumer can reasonably expect, with an exemption for defects caused solely by the consumer not installing an update; applies from 1 September 2027 subject to the transition of art. 49 of the Act of 22 July 2026","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"Opdat een goed met digitale elementen of een digitaal product zou beantwoorden aan wat het contract bepaalt en aan wat de consument redelijkerwijze kan verwachten, is, onverminderd artikel 7.2.42, vereist dat:"},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"updates en daarmee verbonden informatie worden verstrekt overeenkomstig paragraaf 2."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"De onderneming zorgt ervoor dat de updates die nodig zijn om het goed met digitale elementen of het digitale product conform te houden, aan de consument worden gemeld en geleverd, gedurende de periode:"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"die werd overeengekomen wanneer het contract de continue levering van het digitale product omvat, zonder dat deze periode bij een goed met digitale elementen minder dan twee jaar vanaf de levering bedraagt;"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"in andere gevallen, die de consument redelijkerwijze kan verwachten."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"Wanneer de consument de updates die de onderneming verstrekt, niet binnen een redelijke termijn installeert, is de onderneming niet aansprakelijk voor een conformiteitsgebrek dat het uitsluitend gevolg is van de niet-installatie van de desbetreffende update, mits:"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"de onderneming de consument in kennis heeft gesteld van de beschikbaarheid van de update en de gevolgen als de consument die niet installeert;"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"het niet of verkeerd installeren door de consument niet te wijten was aan tekortkomingen in de installatie-instructies die aan de consument werden verstrekt."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-a5640cb7f37f664b9a0f6970","quote":"de verkoop van een consumptiegoed door een onderneming aan een consument;"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a5640cb7f37f664b9a0f6970","quote":"het contract tot levering van een digitaal product door een onderneming aan een consument."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a5640cb7f37f664b9a0f6970","quote":"en dat wordt meegeleverd met dit goed met digitale elementen op grond van een koopcontract, ongeacht of het digitaal product wordt geleverd door de onderneming of een derde."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-a5640cb7f37f664b9a0f6970","quote":"Wanneer een contract zowel de levering van een digitaal product als elementen van andere diensten of goederen omvat, zijn de regels van deze afdeling met betrekking tot digitale producten alleen van toepassing op de elementen van het contract die betrekking hebben op het digitaal product."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-91183db713c34dbf3392c9a9","quote":"De regels met betrekking tot het contract tot levering van een digitaal product zijn niet van toepassing op contracten met betrekking tot:"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-91183db713c34dbf3392c9a9","quote":"het verstrekken van andere diensten dan digitale diensten, ongeacht of de ondernemer digitale formaten of middelen gebruikt om het resultaat van de dienst te behalen of aan de consument te leveren of door te geven;"},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-c828c2b1535ab4194a1e0fea","quote":"Deze afdeling is van dwingend recht ten voordele van de consument."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-a8d3302465ad0bd53eeb65d0","quote":"of dat met een dergelijk digitaal product onderling verbonden is, op zodanige wijze dat het ontbreken van het digitale product ertoe zou leiden dat het goed zijn functies niet kan vervullen;"},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-a8d3302465ad0bd53eeb65d0","quote":"digitaal product: digitale inhoud of digitale dienst;"},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e20","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e21","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e22","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e23","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e24","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e25","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e26","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e27","sourceId":"civil-code-book-7-act-2026","passageId":"p-91183db713c34dbf3392c9a9","quote":"software die de onderneming aanbiedt op basis van een vrije en open licentie waarvoor de consument geen prijs betaalt en wanneer de onderneming de persoonsgegevens die de consument verstrekt alleen verwerkt om de beveiliging, compatibiliteit of interoperabiliteit van die specifieke software te verbeteren;"},{"id":"e28","sourceId":"civil-code-book-7-act-2026","passageId":"p-a8d3302465ad0bd53eeb65d0","quote":"contract tot levering van een digitaal product: een contract waarbij door een onderneming aan een consument een digitaal product ter beschikking wordt gesteld tegen een prijs in geld of tegen persoonsgegevens, tenzij de onderneming deze uitsluitend verwerkt om het digitale product te leveren of te voldoen aan de wettelijke vereisten waaraan zij onderworpen is en die gegevens niet voor andere doeleinden verwerkt;"}],"actor":{"text":"An undertaking that sells goods with digital elements to a consumer, or supplies a digital product to a consumer.","evidenceIds":["e3","e9","e10","e11"]},"action":{"text":"The undertaking ensures that the updates needed to keep the goods with digital elements or the digital product in conformity are notified and supplied to the consumer during the applicable period; supplying updates and related information in this way is a requirement of conformity.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Period, where the contract provides for continuous supply of the digital product: the agreed period, which for goods with digital elements may not be less than two years from delivery.","evidenceIds":["e3","e4"]},{"text":"Period in other cases: the period the consumer can reasonably expect.","evidenceIds":["e3","e5"]},{"text":"Scope (arts. 7.2.38 to 7.2.41, Book 7 Title 2, Chapter 4, Section 4 on specific conformity guarantees in certain consumer contracts): the section covers the sale of consumer goods by an undertaking to a consumer and contracts for the supply of a digital product by an undertaking to a consumer; a digital product integrated in or interconnected with goods with digital elements and supplied with them under the sales contract falls under the sales rules, whoever supplies it. A \"good with digital elements\" is a consumer good that cannot perform its functions without the digital product it contains or is interconnected with; a \"digital product\" is digital content or a digital service. A contract for the supply of a digital product is one in which the undertaking makes the product available to the consumer for a price in money or for personal data; it is not one if the undertaking processes those data only to supply the digital product or to meet its legal requirements, and for no other purpose (art. 7.2.38, 7°). In a contract that also covers other services or goods, the digital-product rules apply only to the digital-product elements.","evidenceIds":["e9","e10","e11","e12","e16","e17","e28"]},{"text":"The section is mandatory law in favour of the consumer (art. 7.2.41), so this rule cannot be set aside to the consumer’s detriment other than as the article itself allows.","evidenceIds":["e15"]}],"exceptions":[{"text":"Where the consumer does not install updates supplied by the undertaking within a reasonable time, the undertaking is not liable for a lack of conformity resulting solely from the non-installation of that update, provided (both) that it informed the consumer of the availability of the update and of the consequences of not installing it, and that the non-installation or incorrect installation was not due to shortcomings in the installation instructions supplied to the consumer.","evidenceIds":["e6","e7","e8"]},{"text":"Art. 7.2.40 excludes from the digital-product supply rules, among other things, the provision of services other than digital services even where digital formats or means are used to produce or deliver the result, electronic communication services (other than number-independent interpersonal communication services), health services, gambling, financial services, free and open-source software for which the consumer pays no price and where the undertaking processes the personal data supplied by the consumer only to improve the security, compatibility or interoperability of that software, and digital content made available to the general public otherwise than by signal transmission as part of a performance or event (such as digital cinema screenings), and digital content supplied by public bodies under the open data act of 4 May 2016.","evidenceIds":["e13","e14","e27"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50, first paragraph, and the Justel header; the earlier start on the tenth day after publication, 3 October 2026, under art. 50, second paragraph, covers only arts. 6, 8, 11, 14 and 15 of the Act, not Book 7). Book 7 applies to juridical acts and facts that take place from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of juridical acts and facts that took place before that date, and to later acts and facts that relate to an obligation born from an earlier act or fact (art. 49).","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25"]},{"text":"The update period starts, for goods with digital elements under a continuous-supply contract, at delivery and lasts at least two years; otherwise its length is what the consumer can reasonably expect, which the text does not fix.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"At least two years from delivery: the minimum agreed update period for goods with digital elements where the contract includes continuous supply of the digital product.","evidenceIds":["e4"]}],"limitations":["Research package rq-a0bff649abcccae705c8ef04f7f374d5. Article read in full with arts. 7.2.38 to 7.2.42 (passages p-a8d3302465ad0bd53eeb65d0, p-a5640cb7f37f664b9a0f6970, p-91183db713c34dbf3392c9a9, p-c828c2b1535ab4194a1e0fea, p-da7fc77a3b434ca983db4573).","Source: Act of 22 July 2026 inserting Book 7 into the Civil Code (civil-code-book-7-act-2026), Justel consolidated Dutch text as archived, not the Official Gazette text; the extractor renders the section and degree signs as U+FFFD, so some quotes stop mid-sentence. The archived consolidated Book 7 (civil-code-book-7-2026) gives the same wording and lists only art. 7.2.5 as amended later (Acts of 27 August 2026 and 19 October 2026).","Do not generalise the two-year minimum to every digital product: it applies only to goods with digital elements under a contract for continuous supply; the reasonably expected period in other cases is not fixed by the text. The guarantee periods of art. 7.2.50, to which the section’s application is tied (art. 7.2.39 § 5), were not re-read for this record. The definitions of \"undertaking\" and \"consumer\" were not re-read.","The latest-version rule of § 1, 1° is lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024.","For Flie: relevant only where a company sells or installs connected devices for consumers; Flie can record update notices and their dates, but must not decide whether the exemption applies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-96596f77-cab3-4f66-918a-24cd6e878d7d, which joined two separately triggered conformity rules of art. 7.2.44; this record states the update duty with its periods and the non-installation exemption in the text’s own terms (reasonable-time trigger, no \"timely notice\" requirement), with its scope, mandatory status, exclusions and the art. 49 transition."],"relationships":[{"type":"SPLIT_FROM","target":"lk-96596f77-cab3-4f66-918a-24cd6e878d7d","evidenceIds":["e3","e6"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e26"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7771eb8a-6098-425a-94b6-ecee823ee502

- inputSha256: `c78599510471d7e4849c901113fe0167b06bd08a51f1335c3171a04fedd83dd3`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-05bc11984b259793d642925f (context), economic-law-code-2013/p-726448d68da9af4d4b143b3c (cited), economic-law-code-2013/p-92adad804eed7cc165cff70c (cited), economic-law-code-2013/p-9705091efaebe8b9f3f9b9b6 (cited), economic-law-code-2013/p-8e598df035314ef254f43f61 (cited), economic-law-code-2013/p-1573eae39ef6933e42bf803b (context), economic-law-code-2013/p-19a6cad51a92b5b1c757de61 (cited), economic-law-code-2013/p-eb21379f0360e6394b80a747 (context), economic-law-code-2013/p-1ec90dd67be181151bc14ea9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7771eb8a-6098-425a-94b6-ecee823ee502","kind":"obligation","title":"After withdrawal from an off-premises contract the enterprise refunds all payments within 14 days by the same payment method and collects bulky goods delivered at home at its own cost; a consumer who expressly asked for an early start pays a proportionate amount (Code of Economic Law arts. VI.70-VI.72)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval veertien dagen na de dag waarop ze wordt"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"haalt de onderneming, indien de goederen bij de consument thuis zijn geleverd bij het sluiten van de overeenkomst, deze op eigen kosten af indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.64"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat hij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"Behoudens wanneer de onderneming heeft aangeboden zelf de goederen af te halen"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.65"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"<W 2018-07-30/47, art. 7, 065; Inwerkingtreding : 15-09-2018>"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"behoudens de kosten bedoeld in artikel VI.70, � 2 en artikel VI.71"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"Onverminderd [2 artikel VII.92]2, stelt de uitoefening door de consument van zijn herroepingsrecht"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming geboden goedkoopste standaardlevering heeft gekozen."},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt op een duurzame gegevensdrager en verzoekt de onderneming de consument ook te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken."},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"nadat hij een uitdrukkelijk verzoek overeenkomstig artikel VI.65, � 2, tweede lid, heeft gedaan"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor :"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;"},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen."},{"id":"e21","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"<W 2022-05-08/01, art. 24, 107; Inwerkingtreding : 28-05-2022>"}],"actor":{"text":"An enterprise informed that a consumer withdraws from an off-premises contract.","evidenceIds":["e1"]},"action":{"text":"Refunds all payments received, including delivery costs where applicable, without delay and within 14 days, using the original payment method unless the consumer expressly agreed otherwise; collects at its own cost goods delivered to the consumer's home at conclusion that cannot be returned by ordinary post.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"A consumer who expressly asked, on a durable medium, for services to start during the withdrawal period (art. VI.65 § 2, second paragraph) pays an amount proportionate to what was supplied.","evidenceIds":["e4","e16","e17"]}],"exceptions":[{"text":"The consumer bears no cost for services performed during the withdrawal period if the enterprise failed to give the withdrawal information (or the information on proportionate costs) or the consumer did not expressly ask for the early start in line with art. VI.65 § 2, second paragraph, which requires a request on a durable medium.","evidenceIds":["e5","e10","e16"]},{"text":"Withdrawal automatically ends any ancillary contract without cost to the consumer, except the costs referred to in art. VI.70 § 2 and art. VI.71, and without prejudice to art. VII.92 (art. VI.72 § 2).","evidenceIds":["e6","e13","e14"]},{"text":"For sales contracts the enterprise may wait with the refund until it has received all the goods back or the consumer has shown that the goods were sent back, whichever comes first, unless it offered to collect the goods itself (art. VI.70 § 3).","evidenceIds":["e8","e9"]},{"text":"The enterprise need not refund the additional costs if the consumer expressly chose a delivery method other than the cheapest standard delivery that the enterprise offered (art. VI.70 § 2).","evidenceIds":["e15"]},{"text":"Art. VI.73 lists contracts without a right of withdrawal, so this refund rule does not arise there. Two matter for construction: contracts for the construction of new buildings and the major renovation of existing buildings (14°), and contracts where the consumer specifically asked the enterprise to visit for urgent repairs or maintenance (8°; additional services that the consumer did not expressly ask for, and goods other than the necessary replacement parts, keep the right of withdrawal). The other cases of the list, such as goods made to the consumer's specifications (3°) and fully performed services under conditions (1°), are not set out here.","evidenceIds":["e18","e19","e20"]}],"quantities":[{"text":"14 days for the refund.","evidenceIds":["e1"]}],"limitations":["Research packages rq-a0702336f78a383a6fcf66dec7af46cf (arts. VI.70-VI.71) and rq-75b08a008cd9829f652b6e21b16aa0fc (art. VI.72). The art. VI.70 quote stops before 'geïnformeerd', which the extraction renders with a replacement character. Art. VII.92, to which art. VI.72 § 2 refers, was not read.","For Flie: a refund or credit note after withdrawal and the proportionate amount for work already done are company decisions; Flie may record them but must not compute the amount as legally settled.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-05-28","evidenceIds":["e21","e11","e12"],"note":"Start of the wording quoted in this record: the requirement of a request on a durable medium in art. VI.65 § 2, second paragraph, applies from 28 May 2022, the latest start date that the cited texts show for the quoted parts of Art. VI.65, Art. VI.70, Art. VI.71, Art. VI.72 and Art. VI.73. The refund rule of art. VI.70 itself applies from 31 May 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9

- inputSha256: `c80a1aac6b1250ca0193470d5ed7ab5f3aba6fd408320549fabeda7a61f89a24`
- dependencyDigests: `{"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7": "1216b6d1f144ecb5f76d397cbf6d4d848d66de2398a815436f9f908788e3839b"}`
- passages: flemish-vlarem-ii-1995/p-dc719c6bfb40c75903eb283e (cited), flemish-vlarem-ii-1995/p-9736552cc34ff0af1e12946b (cited), flemish-vlarem-ii-1995/p-3321800c21df08a9860a0152 (cited), flemish-vlarem-ii-1995/p-45df23815e2ad8b4fc5a0050 (context), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-8b486a81b4353f45c7112551 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-5ed3eab1f78a6f9d3d9c4be5 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-14f6635e243a1d8f5d7f38ad (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9","kind":"obligation","title":"VLAREM II art. 5.12.0.2 § 1, 3° (installations of rubric 12; version from 12 December 2022): the room housing a transformer has walls with fire resistance EI 60 (except partition walls bordering the open air, floors and ceilings or roofs) and inner doors and windows of EI1 30 with an automatic closing mechanism that may not be blocked open; not for transformers placed in the open air or in closed metal cabinets","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"ART. 5.12.0.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9736552cc34ff0af1e12946b","versionStart":"2022-12-12","quote":"Transformatoren en shuntreactoren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc719c6bfb40c75903eb283e","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:\na) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;\nb) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme waarbij ze niet geblokkeerd mogen worden in open stand;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3321800c21df08a9860a0152","versionStart":"2022-12-12","quote":"De verplichting, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn."},{"id":"e8","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-5ed3eab1f78a6f9d3d9c4be5","versionStart":"2019-10-01","quote":"Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"2° | meer dan 1000 kVA | 2 | T"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"}],"actor":{"text":"The operator of an installation of rubric 12 of the classification list that has transformers.","evidenceIds":["e2","e4"]},"action":{"text":"Builds the room in which a transformer is placed with walls of fire resistance EI 60 and inner doors and windows of EI1 30 with an automatic closing mechanism, not blocked in the open position.","evidenceIds":["e6"]},"conditions":[{"text":"Applies without prejudice to the royal decree of 9 July 1986 on substances and preparations containing PCBs and PCTs (not read).","evidenceIds":["e3"]},{"text":"Chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). Rubric 12.2 covers the use of transformers with an individual nominal power of more than 1000 kVA (class 2). Other transformers of 100 kVA up to and including 1000 kVA fall under chapter 6.13 instead (art. 6.13.1.1, 2°).","evidenceIds":["e4","e9","e10","e11"]},{"text":"The EI 60 requirement does not cover partition walls bordering the open air, floors, and ceilings or roofs.","evidenceIds":["e6"]}],"exceptions":[{"text":"The room requirements (§ 1, first paragraph, 3°) do not apply to transformers placed in the open air or in closed metal cabinets.","evidenceIds":["e7"]},{"text":"Mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 of the classification list, so this chapter does not reach them through rubric 12.2.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.12.0.2 in its version from 12 December 2022; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: chapter 5.12 applies to the installations of rubric 12 of the classification list (art. 5.12.0.1). The archived copy of the list states that mobile transformers set up on a building site for the actual building, demolition or road works are not classified in rubric 12.2 (stated in lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7); rubric 12.2, 1° is shown only as \"...\" (no entry), so 12.2, 2° (more than 1000 kVA) is the only threshold shown; rubrics 12.1 to 12.6 were not read in full here. Whether a given transformer or shunt reactor is classified in rubric 12, or falls instead under art. 6.13.1.1 and art. 6.13.2.2 (lk-222bbab8-d91c-4b3c-afc5-14136ee818d9), was not checked.","Existing installations: apart from the rules inside art. 5.12.0.2 itself (the bund at the first renewal, modification, replacement or relocation of an existing transformer, and § 2, 5° for existing PCB transformers), no transitional article for chapter 5.12 was found in the archived text; arts. 3.2.3.1 to 3.2.3.4 concern existing storage of dangerous products and do not name chapter 5.12. A search is not proof; other transitional rules and running permit conditions stay unknown.","The text names transformers only, not shunt reactors, for the room requirements. The test methods behind EI 60 and EI1 30 were not read. A remaining PCB transformer has further room rules in § 2, 1° (successor lk-2c7c762d-bb23-4f66-bad4-284f64ad022f).","For Flie: relevant only to a company that operates a classified transformer or shunt reactor at its own premises; Flie can at most show this rule as advice and must not judge compliance or block a worker.","LR5 improvement 2026-12-15: split from lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b, which joined the PCB/PCT prohibition of art. 5.12.0.2 § 1, 1° with its § 2 regime and the three construction obligations of § 1, 2° to 4°; this record states art. 5.12.0.2 § 1, 3° with its open-air and metal-cabinet exception only, with the chapter scope, the rubric 12.2 site exclusion and the transitional rules. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b","evidenceIds":["e1","e3"],"note":"Successor of the compound record for one rule of art. 5.12.0.2, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","evidenceIds":["e4","e5"],"note":"The chapter applies only to installations classified in rubric 12; the rubric 12.2 site exclusion is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e1","e6","e5","e8"],"note":"Art. 5.12.0.2 applies in the quoted version from 12 December 2022. Annex 1 (classification list), rubric 12.2, is quoted in the version from 3 November 2026; it only helps to describe the scope. Its exclusion of mobile site transformers already stood in the text of 1 October 2019 (decree of 3 May 2019). When the rest of the quoted rubric got its present wording was not checked. An earlier version of the article may have applied before 12 December 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002

- inputSha256: `2c0f1d7bfc3f36db1945a66fcb5d94d92c8e07557b371ee944d30e349c215245`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (context), flemish-vlarem-ii-1995/p-40254d6378318b79cb429433 (cited), flemish-vlarem-ii-1995/p-4ec796e74e46ce39361fe3e8 (cited), flemish-vlarem-ii-1995/p-59aa0bc3814fc6be0d9a62a8 (cited), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (cited), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-10fad79515353d4647bd3442 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-ed5043d2ae17b4de0d109a53 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-5d69ebd45935f092cf6ad895 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-89118c2d3f09955af212ff02 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-9117f6a10a717232d14646b3 (context), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-d7bb7622496979dfc4c63119 (cited), flemish-vlarem-ii-annex-5-17-1-2015-06-01/p-691f6a9b1154ac250f77b9fa (context), flemish-vlarem-ii-1995/p-508ee31959387dcf8bf1b521 (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (cited), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (cited), flemish-vlarem-ii-1995/p-16812f29051c0beab89aacdb (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-573066ce750d2ea496e6145b (context), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (cited), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002","kind":"threshold","title":"Separation distances for stores of dangerous gases in fixed tanks other than liquefied commercial propane and butane (VLAREM II art. 5.17.3.3.3, version from 23 February 2017, with table C of annex 5.17.1, version from 1 June 2015): a fixed tank of one gas group keeps the distances of table C from stores of other groups and from the elements listed there; the largest applicable distance counts; a safety screen may reduce the distance if the distance measured around it still meets the minimum; the permit may set other distances for vacuum-insulated tanks. Table C (group 1 GHS02, 2 GHS06, 3 GHS03, 4 other): property boundary and rooms without an open-fire ban 3 / 5 / 7.5 m for group 1 by capacity band (up to 3,000 l, over 3,000 to 10,000 l, over 10,000 l), 7.5 m for group 2, 2 m (boundary) or 5 m (rooms) for group 3, 2 m for group 4; group 1 to group 3 5 / 5 / 7.5 m; combustible materials and above-ground flammable liquids 5 m (groups 1 and 3) or 2 m; above-ground GHS02 liquids and solids 7.5 m (groups 1 and 3) or 2 m. VLAREM II sets no distance table for propane and butane tanks","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40254d6378318b79cb429433","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.3. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40254d6378318b79cb429433","versionStart":"2017-02-23","quote":"Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ec796e74e46ce39361fe3e8","versionStart":"2017-02-23","quote":"§1. Tussen een vast opgestelde houder voor gassen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.3.1.1, §4. enerzijds en de opslagplaatsen voor gassen gerangschikt in andere van de groepen, vermeld in artikel 5.17.3.1.1, §4, alsmede elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, vermeld in de tabel in bijlage 5.17.1."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ec796e74e46ce39361fe3e8","versionStart":"2017-02-23","quote":"De scheidingsafstand tussen twee elementen die te hanteren is, is de grootste van de afstanden aangegeven in de tabel."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59aa0bc3814fc6be0d9a62a8","versionStart":"2017-02-23","quote":"§2. De scheidingsafstanden, vermeld in paragraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand die horizontaal omheen dit scherm wordt gemeten, tussen de beschouwde gashouder(s) en voornoemde zones en elementen, gelijk is aan of meer bedraagt dan de minimale scheidingsafstanden, vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8650d85109c6ddb841583765","versionStart":"2017-02-23","quote":"§3. Voor opslagplaatsen van gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste, vacuüm-geïsoleerde tanks kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit scheidingsafstanden worden opgelegd die afwijken van deze vermeld in paragraaf 1."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-ed5043d2ae17b4de0d109a53","versionId":"1255941","versionStart":"2015-06-01","quote":"C. Scheidingsafstanden voor opslagplaatsen voor vaste, ongekoelde gasreservoirs, andere dan voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-ed5043d2ae17b4de0d109a53","versionId":"1255941","versionStart":"2015-06-01","quote":"Afstand | groep 1 | groep 2 | groep 3 | groep 4\ngroep 1 | - | 0 | 1) 5 | 0\ngroep 1 | - | 0 | 2) 5 | 0\ngroep 1 | - | 0 | 3) 7,5 | 0\ngroep 2 | 0 | - | 0 | 0"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-ed5043d2ae17b4de0d109a53","versionId":"1255941","versionStart":"2015-06-01","quote":"limieten eigendom | 1) 3 | 7,5 | 2 | 2\nlimieten eigendom | 2) 5 | 7,5 | 2 | 2\nlimieten eigendom | 3) 7,5 | 7,5 | 2 | 2\nlokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2\nlokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2\nlokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-ed5043d2ae17b4de0d109a53","versionId":"1255941","versionStart":"2015-06-01","quote":"opslag brandbare stoffen | 5 | 2 | 5 | 2\nopslag brandbare vloeistoffen bovengronds | 5 | 2 | 5 | 2\nopslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 2 | 7,5 | 2"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2\ntank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2\ntank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2\ntank vloeibare stikstof of argon | 2 | 2 | 2 | 2"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"· de minimumafstand, vermeld in punt 1), geldt voor opslagcapaciteiten tot maximum 3000 l;\n· de minimumafstand, vermeld in punt 2), geldt voor opslagcapaciteiten van meer dan 3000 l tot en met 10.000 l;\n· de minimumafstand, vermeld in punt 3), geldt voor opslagcapaciteiten van meer dan 10.000 l."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-5d69ebd45935f092cf6ad895","versionId":"1255941","versionStart":"2015-06-01","quote":"De voormelde opslagcapaciteiten betreffen de inhouden van de gasrecipiënten van de groep of de subgroep en niet van het totaal van de opgeslagen gasrecipiënten."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-5-17-1-2015-06-01","passageId":"p-d7bb7622496979dfc4c63119","versionId":"1255941","versionStart":"2015-06-01","quote":"De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden aangegeven in de tabellen."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:\n1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of\n2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of\n3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a613ed7a2e04360c2a3b4c6","versionStart":"2015-06-01","quote":"§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:\n1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;\n2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;\n3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;\n4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3."}],"actor":{"text":"The operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2), for gases other than liquefied commercial propane, butane or their mixtures.","evidenceIds":["e2","e3"]},"action":{"text":"Keeps each fixed gas tank at the minimum separation distances of table C of annex 5.17.1 from stores of other gas groups and from the listed elements, applying the largest applicable distance.","evidenceIds":["e3","e4","e14"]},"conditions":[{"text":"The article and table C cover only fixed unrefrigerated tanks for gases other than liquefied commercial propane, butane or their mixtures.","evidenceIds":["e2","e7"]},{"text":"Distances depend on the stored capacity of the group or subgroup concerned, not on the total of all stored gases: band 1) up to 3,000 l, band 2) over 3,000 l up to 10,000 l, band 3) over 10,000 l.","evidenceIds":["e12","e13"]},{"text":"Gas groups (art. 5.17.3.1.1 § 4): group 1 gases with pictogram GHS02, group 2 with GHS06, group 3 with GHS03, group 4 the other gases. For a gas with several pictograms GHS02 comes before GHS06, both come before GHS03, and these three come before all others.","evidenceIds":["e20"]}],"exceptions":[{"text":"A safety screen may reduce the distances if the distance measured horizontally around the screen is at least the minimum distance.","evidenceIds":["e5"]},{"text":"For vacuum-insulated tanks of gases other than propane and butane, the environmental permit may impose other separation distances.","evidenceIds":["e6"]},{"text":"Existing storage: stricter running permit conditions on the CLP adaptation stay in force for their duration (art. 3.2.3.2), and derogations granted before 1 June 2015 stay in force until the end of the permit term (art. 3.2.3.4).","evidenceIds":["e17","e18"]},{"text":"Possible exemption for existing storage (art. 3.2.3.1): siting rules (inplantingsregels) that apply or became stricter only through the adaptation to the CLP Regulation do not apply to it, also when the permit is renewed (art. 3.1.1 § 5, third subparagraph). Unknown: the text does not say whether the distances of table C are such siting rules, nor how this relates to art. 3.2.3.3, which names art. 5.17.3.3.3 among the rules that apply to existing storage from 1 June 2018.","evidenceIds":["e19","e15","e16"]}],"timing":[{"text":"Art. 5.17.3.3.3 recorded as in force from 23 February 2017; annex 5.17.1 in the archived Codex article version from 1 June 2015.","evidenceIds":["e1","e7"]},{"text":"Storage that existed on 1 June 2015: where its running permit conditions were less strict than the rules linked to the CLP Regulation, art. 5.17.3.3.3 applies only from 1 June 2018 (art. 3.2.3.3). Existing storage means storage that was permitted, applied for or notified before that date, or that was present on it and became subject to a permit or notification under rubric 6.4 or 17 (art. 3.2.3.1). Art. 3.1.1 § 5, third subparagraph, may exempt such storage; see the exceptions.","evidenceIds":["e15","e16","e19"]}],"quantities":[{"text":"Between gas groups (table C, columns group 1 to 4): group 1 to group 3 5 m (bands 1 and 2) or 7.5 m (band 3); group 1 to groups 2 and 4, and group 2 to groups 3 and 4, 0 m.","evidenceIds":["e8"]},{"text":"Property boundary: group 1 3 / 5 / 7.5 m by band, group 2 7.5 m, groups 3 and 4 2 m. Rooms without an open-fire ban: group 1 3 / 5 / 7.5 m, group 2 7.5 m, group 3 5 m, group 4 2 m.","evidenceIds":["e9"]},{"text":"Combustible materials and above-ground flammable liquids: 5 m for groups 1 and 3, 2 m for groups 2 and 4; above-ground liquids and solids with GHS02: 7.5 m for groups 1 and 3, 2 m for groups 2 and 4.","evidenceIds":["e10"]},{"text":"Liquid oxygen tank: group 1 5 / 7.5 / 7.5 m by band, 2 m for groups 2 to 4; liquid nitrogen or argon tank 2 m for every group.","evidenceIds":["e11"]}],"limitations":["New in the phase-2 follow-up of P1-078 (2026-12-09). Sources: VLAREM II (flemish-vlarem-ii-1995) art. 5.17.3.3.3, passages p-40254d6378318b79cb429433, p-4ec796e74e46ce39361fe3e8, p-59aa0bc3814fc6be0d9a62a8, p-8650d85109c6ddb841583765; annex 5.17.1 as one Codex article version with readable table cells (flemish-vlarem-ii-annex-5-17-1-2015-06-01, version ID 1255941), passages p-d7bb7622496979dfc4c63119, p-ed5043d2ae17b4de0d109a53, p-5d69ebd45935f092cf6ad895.","Force: the Codex Vlaanderen consolidation on 9 December 2026 shows art. 5.17.3.3.3 (from 23 February 2017) and annex 5.17.1 (from 1 June 2015) as current (the archived copy's current-version headings were found identical to Codex on that day); the Official Gazette amending decrees were not read.","The table cells are read by column order of the header row (distance | group 1 | group 2 | group 3 | group 4); the new extraction repeats row-spanning cells, so the column positions are reliable, but read the official annex before relying on a distance. Rows for liquid hydrogen tanks (group 1 5 / 7.5 / 7.5 m, group 2 2 m, group 3 7.5 m, group 4 2 m) and underground GHS02 storage (group 1 2 m, others 0 m) were read and not quoted.","Propane and butane: art. 5.17.3.3.3 and table C exclude liquefied commercial propane, butane and their mixtures in fixed unrefrigerated tanks. Their distances are in art. 3 of the royal decree of 21 October 1968, whose force in Flanders is unsettled (see lk-0d248a2a-d1b9-4868-b39b-107d4dcc7081); this proposition gives no distance for an LPG tank.","Overlap: table D of annex 5.17.1 (solids and liquids) is proposed in lk-b6173ff4-186b-4592-96d9-35ee09030624 (P1-080); table B (gas cylinders) is cited in lk-8dbdc1a0-bb51-4252-8787-9b54b655f040 and table A (aerosols) in lk-252b781d-e992-47f0-a5d8-201f9ad1a263.","For Flie: a depot record for a fixed gas tank (for example oxygen, nitrogen, argon or CO2 for site work) could show these distances as an office reminder, with the gas group and capacity band as the office enters them and 'unknown' otherwise; Flie must not decide that a placement complies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e15","e16"],"note":"New stores: start of the quoted version of art. 5.17.3.3.3. Storage that existed on 1 June 2015 with less strict running permit conditions: from 1 June 2018 (art. 3.2.3.3). This field can hold only one date. An earlier version may have applied before 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8244915a-0973-4c95-b75b-19714b0b9aae

- inputSha256: `466076c5f62e3fc147e188b2d357a99c863e25ed7e90fa66be21618428db1f25`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9c68a88d9cea30c73006e2d3 (context), flemish-vlarem-ii-1995/p-750236ff5f2b8dee08f70630 (cited), flemish-vlarem-ii-1995/p-cbfc430e2c902a8a0c32d1e8 (cited), flemish-vlarem-ii-1995/p-a50cd0925ee0d97214a0d924 (cited), flemish-vlarem-ii-1995/p-4e3534c3e386bb1d38bda779 (cited), flemish-vlarem-ii-1995/p-1524a422b23409276a8da767 (cited), flemish-vlarem-ii-1995/p-4ac059135bd19e5b76dfd2f8 (cited), flemish-vlarem-ii-1995/p-17ad8f1c1312123afe34ba72 (cited), flemish-vlarem-ii-1995/p-92a7c87585a78ce829ca8453 (cited), flemish-vlarem-ii-1995/p-b75514443a3149d861ad426f (context), flemish-vlarem-ii-1995/p-9ceee4b8fe924e42f3987f26 (context), flemish-vlarem-ii-1995/p-1c05e27222905a508a4cacee (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-cc8148d916971cfc60529811 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8d5d1061bdadd98e14f507e6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-b7557745e2def74b9f41f2cf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-52813df46a95f22538307606 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-af163b94fc50ba387ec7901b (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-beec422cc8c8786bdc58e25e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c6c2f0a37a655967c85acb35 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-871e67d412c49bc796c65be4 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f63238003ca3e67490d62d0e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2522dfeb785f5a4ddaeb2adb (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f4123ec4e97628424a7ae5b0 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-ce7773307fde087dc3128ee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8244915a-0973-4c95-b75b-19714b0b9aae","kind":"prohibition","title":"Stores of dangerous solids and liquids, ignition and fire prevention (VLAREM II art. 5.17.4.1.7): measures such as earthing prevent dangerous electrostatic charges when storing or handling GHS01 or GHS02 products (not for category 3 flammable liquids with a flash point above 55 °C); rooms are heated only by appliances that sufficiently prevent fire and explosion; in storage rooms no work with open fire or spark-producing tools except maintenance or repair with precautions and written instructions drawn up or approved by the prevention adviser or the operator, no smoking with the ban posted on and in the rooms; near tanks, pumps, pipes, dispensers, filling points and tanker unloading points within the zoned areas of the zoning plan no smoking, fire or combustible storage; no spark-producing shoes or clothing in non-public places; no GHS02 liquids or solids where technological heat can exceed 40 °C; the bans are shown by regulatory safety pictograms","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-750236ff5f2b8dee08f70630","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.7. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbfc430e2c902a8a0c32d1e8","versionStart":"2015-06-01","quote":"§1. De nodige maatregelen (bijvoorbeeld aarding) worden getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen bij de opslag en behandeling van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS01 of brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbfc430e2c902a8a0c32d1e8","versionStart":"2015-06-01","quote":"Deze paragraaf is niet van toepassing op ontvlambare vloeistoffen van gevarencategorie 3 met een vlampunt van meer dan 55°C."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a50cd0925ee0d97214a0d924","versionStart":"2015-06-01","quote":"§2. De verwarming van de lokalen waar gevaarlijke vloeistoffen en vaste stoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brand- en ontploffingsrisico te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies opgesteld of geviseerd door de preventieadviseur of door de exploitant of zijn aangestelde;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"2° is het verboden te roken; dit rookverbod dient in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt te worden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"de verplichting tot het aanbrengen van het voorgeschreven pictogram \"rookverbod\" is niet van toepassing wanneer dit pictogram is aangebracht bij de ingang van het bedrijf en wanneer dit vuur- en rookverbod geldt voor het hele bedrijf;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1524a422b23409276a8da767","versionStart":"2015-06-01","quote":"1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de elektrische installaties;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1524a422b23409276a8da767","versionStart":"2015-06-01","quote":"2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1524a422b23409276a8da767","versionStart":"2015-06-01","quote":"3° brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS02 op te slaan op iedere plaats binnen de inrichting waar de temperatuur 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-92a7c87585a78ce829ca8453","versionStart":"2015-06-01","quote":"§ 1. Het is verboden producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ad8f1c1312123afe34ba72","versionStart":"2015-06-01","quote":"ART. 5.12.0.5. (vanaf 2015-06-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ac059135bd19e5b76dfd2f8","versionStart":"2015-06-01","quote":"§5. De verbodsbepalingen, vermeld in paragraaf 4, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voorzover zij beschikbaar zijn."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-750236ff5f2b8dee08f70630","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.7. (vanaf 2015-06-01)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ad8f1c1312123afe34ba72","versionStart":"2015-06-01","quote":"ART. 5.12.0.5. (vanaf 2015-06-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.\nAls de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e22","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e23","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-8d5d1061bdadd98e14f507e6","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e24","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-af163b94fc50ba387ec7901b","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e25","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-871e67d412c49bc796c65be4","quote":"Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e26","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f4123ec4e97628424a7ae5b0","quote":"Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."}],"actor":{"text":"The operator of a store of dangerous solids or liquids (section 5.17.4) and the persons working there; for the 40 °C rule also the operator of an installation of chapter 5.12 (electricity).","evidenceIds":["e1","e12"]},"action":{"text":"Prevents electrostatic charges and ignition sources, and keeps the smoking, fire, hot-work and storage bans in storage rooms and zoned areas.","evidenceIds":["e2","e5","e6","e8"]},"conditions":[{"text":"Hot work (open fire or spark-producing tools) in storage rooms only for maintenance or repair, with the necessary precautions and written instructions drawn up or approved by the prevention adviser or the operator or its appointee.","evidenceIds":["e5"]},{"text":"No smoking in storage rooms; the ban is posted legibly or by pictogram on the outside of the access doors and inside.","evidenceIds":["e6"]},{"text":"Within the zoned areas of the zoning plan under the AREI: no smoking, fire or combustible storage above or near tanks, pumps, pipes, dispensers, filling points and the tanker unloading point.","evidenceIds":["e8"]},{"text":"In places not open to the public, no shoes or clothing that can cause sparks.","evidenceIds":["e9"]},{"text":"Storage rooms are heated only by appliances whose placement and use sufficiently prevent fire and explosion risks.","evidenceIds":["e4"]},{"text":"The bans of § 4 are made clear by regulatory safety pictograms, where such pictograms are available.","evidenceIds":["e13"]}],"exceptions":[{"text":"The antistatic duty does not apply to category 3 flammable liquids with a flash point above 55 °C.","evidenceIds":["e3"]},{"text":"The 'no smoking' pictogram need not be posted on each room when it is at the company entrance and the ban covers the whole company.","evidenceIds":["e7"]},{"text":"Short-term storage linked to transport by road, rail, water or air, including loading, unloading and transfer to another mode in ports, on quays or in railway yards, is not subject to these rules, unless the store lies in a port, along a quay or in a railway yard and is meant for regular short-term storage of such products (art. 5.17.4.1.2 § 2).","evidenceIds":["e17"]},{"text":"Possible exemption for some tanks: the distance and prohibition rules (afstands- en verbodsregels) do not apply to existing tanks (art. 5.17.4.2.11 § 3, underground; art. 5.17.4.3.19 § 3, above-ground) or to tanks that were not classified before 1 June 2015 and are classified in rubric 17.2 or 17.3 from that date (art. 5.17.4.2.12 § 1 and art. 5.17.4.3.20 § 1). Unknown: the text does not say whether this includes the bans of art. 5.17.4.1.7.","evidenceIds":["e18","e19","e20","e21"]}],"timing":[{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e1","e12"]}],"quantities":[{"text":"No GHS02 products where technological heat can raise the temperature above 40 °C.","evidenceIds":["e10","e11"]}],"limitations":["Research packages rq-96ec6cf8900651f4fed0b67f95dd046e, rq-524b49bd205ec486db0d371458ea444f (flemish-vlarem-ii-1995). Assigned passages p-1524a422b23409276a8da767, p-17ad8f1c1312123afe34ba72, p-4e3534c3e386bb1d38bda779, p-750236ff5f2b8dee08f70630, p-92a7c87585a78ce829ca8453, p-cbfc430e2c902a8a0c32d1e8; context passages p-a50cd0925ee0d97214a0d924.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.1.7 and 5.12.0.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Parallel rule for liquid fuels without GHS02 (rubric 6.4, chapter 5.6): lk-1c56c10c-1a84-4bcf-b455-712f2840d74d (P1-077, art. 5.6.1.1.5); not a duplicate, as the scope differs.","Art. 5.17.4.1.7 § 2 (heating of storage rooms) is context passage p-a50cd0925ee0d97214a0d924; § 5 (the bans of § 4 are shown by regulatory safety pictograms where available) is context passage p-4ac059135bd19e5b76dfd2f8. Art. 5.12.0.5 § 1 (chapter 5.12, electricity installations) repeats the 40 °C rule and is cited only for that point; chapter 5.12 itself was not researched.","Hot work in a fuel or chemical store needs written instructions drawn up or approved by the prevention adviser, the operator or its appointee: this overlaps with the hot-work permit practice of the Code of Well-being at Work, which was not compared here.","For Flie: a work order for maintenance or repair in a customer's or own fuel store could ask the office to attach the written hot-work instructions, as advice and never as a block. Worker screens stay unchanged unless the company turns such a note on.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e14","e15","e16","e22","e23","e24","e25","e26"],"note":"Start of the version printed in the Codex Vlaanderen text for arts. 5.17.4.1.7 and 5.12.0.5. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only later: art. 5.17.4.1.7 § 1 from 1 June 2018 and the other paragraphs from 1 June 2016 (art. 3.2.3.3). Whether this rule was stricter than the earlier conditions of a given store was not determined. An earlier version may have applied before 1 June 2015. The tank exemptions are quoted from later versions of arts. 5.17.4.2.11, 5.17.4.2.12, 5.17.4.3.19 and 5.17.4.3.20, but these paragraphs already had the same words in the decree of 16 May 2014 (art. 271, from 1 June 2015)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341

- inputSha256: `658e6504c55f1130a64d42dfb98d4f60df3faef6ce08d71f95644e199437d787`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-206f22d354fc22546e70a91f (context), procurement-execution-rules-2013/p-e13312f274a00db87afcd463 (cited), procurement-execution-rules-2013/p-6ce7a2f510eb164c3afd3bdd (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-595fd861f69752e3d9d379a7 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (cited), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341","kind":"definition","title":"Public contracts, substantial modification defined (royal decree of 14 January 2013, art. 38/6, in force 30 June 2017): a modification of a contract or framework agreement during its term is substantial where it makes the contract materially different from the original; it is substantial in any case where at least one of these applies: it introduces conditions which, had they been part of the initial award procedure, would have allowed other candidates than those initially selected or the award to another tenderer, or would have attracted additional participants; it shifts the economic balance in the contractor's favour in a way not provided for in the original contract; it considerably extends the scope; or a new contractor replaces the one to whom the contract was initially awarded in cases other than those of art. 38/3","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"Een wijziging van een opdracht of een raamovereenkomst tijdens de looptijd moet als wezenlijk worden beschouwd wanneer de opdracht of raamovereenkomst hierdoor materieel verschilt van de oorspronkelijke opdracht of raamovereenkomst."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"Een wijziging moet als wezenlijk worden beschouwd wanneer tenminste aan "},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"de wijziging voorziet in voorwaarden die, als zij deel van de aanvankelijke plaatsingsprocedure hadden uitgemaakt, de toelating van andere dan de aanvankelijk geselecteerde kandidaten of de gunning van de opdracht aan een andere inschrijver mogelijk zouden hebben gemaakt dan wel bijkomende deelnemers aan de plaatsingsprocedure zouden hebben aangetrokken;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"de wijziging verandert het economisch evenwicht van de opdracht of de raamovereenkomst ten gunste van de opdrachtnemer op een wijze die niet is voorzien in de oorspronkelijke opdracht of raamovereenkomst;"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"de wijziging leidt tot een aanzienlijke verruiming van het toepassingsgebied van de opdracht of raamovereenkomst;"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"een nieuwe opdrachtnemer in de plaats is gekomen van de opdrachtnemer aan wie de aanbesteder de opdracht aanvankelijk had gegund in andere dan onder artikel 38/3 bedoelde gevallen."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-e13312f274a00db87afcd463","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing."}],"actor":{"text":"No duty-bearer: a definition applied by the contracting authority or entity (aanbesteder) when it assesses a modification of a contract or framework agreement during its term.","evidenceIds":["e1"]},"action":{"text":"Treat a modification as substantial when the contract becomes materially different from the original, and in any case when one of the four listed situations applies.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Listed situation 1°: the modification introduces conditions which, had they been part of the initial award procedure, would have allowed the admission of other candidates than those initially selected or the award to another tenderer, or would have attracted additional participants.","evidenceIds":["e3"]},{"text":"Listed situation 2°: the modification changes the economic balance of the contract or framework agreement in the contractor's favour in a way not provided for in the original contract.","evidenceIds":["e4"]},{"text":"Listed situation 3°: the modification considerably extends the scope of the contract or framework agreement.","evidenceIds":["e5"]},{"text":"Listed situation 4°: a new contractor replaces the contractor to whom the aanbesteder initially awarded the contract in cases other than those of art. 38/3.","evidenceIds":["e6"]},{"text":"Scope: a public contract whose performance the decree governs, i.e. a contract within titles 2 and 3 of the Public Procurement Act of 17 June 2016 or title 2 of the Defence and Security Act (art. 5, first paragraph), estimated at EUR 30,000 or more (art. 5, second paragraph, without prejudice to art. 6 § 5). Art. 6 § 1, 1° to 8° takes certain contracts out of the decree whatever their value (for example certain negotiated supply contracts, insurance and banking services, social and other specific services of annex III of the Act, contracts for a company auditor), but art. 6 § 2 still applies arts. 37 to 38/6 to them, so this definition also covers those contracts.","evidenceIds":["e8","e9","e10","e11","e17"]}],"exceptions":[{"text":"Art. 9 § 1, 2° lists arts. 37 to 38/6 among the provisions the contract documents may not derogate from (as far as they apply under arts. 5 to 7).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Art. 38/6 was inserted by the royal decree of 22 June 2017, art. 21, in force 30 June 2017 according to the Justel annotation.","evidenceIds":["e7"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Passages: p-e13312f274a00db87afcd463 (art. 38/6), p-13520a31e0b7068cdf33235a (art. 5), p-f883e0991051e43ee029f500 (art. 6), p-5c2d4a798845aba6825096cd (art. 9).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). An earlier extraction rendered legacy-encoded characters (§, °, é, ë) as U+FFFD, so some quotes stop before them. Amendments after 16 September 2024 and force on 16 December 2026 were not verified.","Art. 37 (p-f3f26daa404897aa8ffbfea2): contracts and framework agreements may be modified without a new award procedure only in the cases of that section (arts. 38/1 to 38/6). The definition is used by art. 38/5 (lk-8cc32bb2-753d-44f0-b2e8-a7ade2707772); arts. 38/1 (lk-469e8901-9157-4d1e-be1e-309e46b094c0) and 38/2 (lk-eb8077f2-9de2-4eb0-89d2-f3b3c7a497ae) are separate grounds with their own conditions. Art. 38/3 (replacement of the contractor) was not proposed here.","Private works for private clients are outside the decree; the contract documents of a specific contract must be read.","For Flie: Flie does not manage public tenders; this rule matters only where a company performs a public contract and keeps its own records in Flie. Flie stores no contract terms as rules and never claims a contract obligation is met.","LR5 improvement 2026-12-16: split from the compound record lk-00a6cbea-3f45-4702-9a08-c0b27bfcbb57, which joined separate rules; this record states only the art. 38/6 definition of a substantial modification, with the complete wording of 1° (additional participants). It adds the decree's scope (arts. 5 and 6) and the derogation rule of art. 9. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-00a6cbea-3f45-4702-9a08-c0b27bfcbb57","evidenceIds":["e1"],"note":"Atomic successor: art. 38/6 (definition of a substantial modification)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12","e13","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 38/6, Art. 5, Art. 6, Art. 9 § 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6

- inputSha256: `5b1844f7da6717ae38461f30ac80b1b50033928fa8f02c8c6b9ff27ded6c75ee`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-f586e6a94b2489e48c57bbc6 (context), economic-law-code-2013/p-6463277a21fcc0992062256b (cited), economic-law-code-2013/p-35935908f5795cc7c1511353 (cited), economic-law-code-2013/p-04f1b9c25fbed2fedd643c08 (cited), economic-law-code-2013/p-53853f18702b433692b4f396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6","kind":"obligation","title":"After withdrawal from a distance contract, the enterprise refunds all payments within 14 days using the same payment method; a consumer who asked for services to start during the withdrawal period pays a proportionate amount, otherwise nothing (Code of Economic Law arts. VI.50-VI.52)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval binnen14 dagen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.46"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.45"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat zij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"Behoudens wanneer de onderneming heeft aangeboden de goederen zelf af te halen"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"<W 2014-04-19/39, art. 22, 021; Inwerkingtreding : 01-04-2015>"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"behoudens de kosten bedoeld in artikel VI.50, � 2, en artikel VI.51"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"Onverminderd de toepassing van artikel VII. 92, eerste en tweede lid,"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming aangeboden goedkoopste standaardlevering heeft gekozen."},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.45, � 1, 8� of 10� te verstrekken"}],"actor":{"text":"An enterprise informed that a consumer withdraws from a distance contract.","evidenceIds":["e1"]},"action":{"text":"Refunds all payments received, including delivery costs where applicable, without delay and at the latest within 14 days, using the consumer's original payment method unless the consumer expressly agreed otherwise.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"If the consumer expressly requested that services start during the withdrawal period, the consumer pays an amount proportionate to what was supplied, based on the contract price or the market value if the price is excessive.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The consumer bears no cost for services performed during the withdrawal period if the enterprise failed to give the withdrawal information or the information that reasonable costs are due after an early start (art. VI.45 § 1, 8° or 10°), or if the consumer made no express request to start.","evidenceIds":["e5","e6","e16"]},{"text":"Withdrawal automatically ends any ancillary contract without cost to the consumer, except the costs referred to in art. VI.50 § 2 and art. VI.51, and without prejudice to art. VII.92, first and second paragraphs (art. VI.52 § 2).","evidenceIds":["e7","e13","e14"]},{"text":"For sales contracts the enterprise may wait with the refund until it has received all the goods back or the consumer has shown that the goods were sent back, whichever comes first, unless it offered to collect the goods itself (art. VI.50 § 3).","evidenceIds":["e9","e10"]},{"text":"The enterprise need not refund the additional costs if the consumer expressly chose a delivery method other than the cheapest standard delivery that the enterprise offered (art. VI.50 § 2).","evidenceIds":["e15"]}],"quantities":[{"text":"14 days for the refund.","evidenceIds":["e1"]}],"limitations":["Research package rq-a0702336f78a383a6fcf66dec7af46cf. The quote keeps the extraction's 'binnen14' without a space. Art. VII.92, to which art. VI.52 § 2 refers, was not read. Since 14 August 2026 art. VI.44/4 limits this section to contracts that do not concern financial services (passage p-d7075bb4c2744bd5b5d01845).","For Flie: a credit note or refund record after withdrawal, and a proportionate amount for work already done, are company decisions; Flie may record them but must not compute the proportionate amount as legally settled.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-04-01","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.52, Art. VI.50, Art. VI.51. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77

- inputSha256: `4a41f45392565a1e46431769fb6f6b1c4ca3524c39df46c9f94003e552b51cff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-39b7291fbc8868f889b8e172 (context), flemish-vlarem-ii-1995/p-3fed11238640e1d08f6acfd7 (cited), flemish-vlarem-ii-1995/p-6eb43c8135d96dc4eb594228 (context), flemish-vlarem-ii-1995/p-17d982d9f9ffcef5b6650671 (context), flemish-vlarem-ii-1995/p-f1328fb63b2f550b740cbe3b (cited), flemish-vlarem-ii-1995/p-510ca9060287ff28d3f6c841 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-8a3f2bbbb5eb8d9759824ae6 (context), flemish-vlarem-ii-1995/p-44e9973dcf21be4c7b1a2020 (cited), flemish-vlarem-ii-1995/p-38541cd67662003d455be2d0 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (cited), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (context), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (cited), flemish-vlarem-ii-1995/p-030301d4f9e9ab5b88e93c49 (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (context), flemish-vlarem-ii-1995/p-8a40a1b7bbd188ce192e4be8 (context), flemish-vlarem-ii-1995/p-14ba36fcaf5dffc883f50f19 (cited), flemish-vlarem-ii-1995/p-de7c8eefa9398b2695673cf0 (context), flemish-permit-government-decree-2015/p-c8ff80427fa4ace6830337e0 (context), flemish-permit-government-decree-2015/p-a5848d25454a6dd101e7b01e (cited), flemish-permit-government-decree-2015/p-e36e1bf75c307948286d4b35 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-16a0a11837f179418d37d9da (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f1c618143b89764e5c83b844 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-d2e47b6f0cd164b40fd48b87 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-508ee31959387dcf8bf1b521 (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (cited), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77","kind":"exception","title":"VLAREM II art. 5.6.1.1.4 §§ 3 and 6: the minimum separation distances of annex 5.6.1 around above-ground compartments for flammable liquids do not apply, unless the environmental permit says otherwise, to products stored in laboratories, to stores below the lower limit of rubric 6.4.1, or to stores of at most 5,000 litres of flammable liquids in packaging of at most 30 litres","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fed11238640e1d08f6acfd7","versionStart":"2017-02-23","quote":"§3. Ten opzichte van bovengrondse compartimenten voor de opslag van brandbare vloeistoffen en gevaarlijke producten worden minimale scheidingsafstanden gerespecteerd zoals vermeld in bijlage 5.6.1."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn de scheidingsafstanden niet van toepassing op:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"1° de producten opgeslagen in laboratoria;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"2° de producten waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in rubriek 6.4.1;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1328fb63b2f550b740cbe3b","versionStart":"2017-02-23","quote":"3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44e9973dcf21be4c7b1a2020","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | 200 l tot en met 50.000 l"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8d08413bff1aae8efb638f","versionStart":"2019-10-01","quote":"§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d2ef5fe76f7d45d0855075e","versionStart":"2019-10-01","quote":"§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-14ba36fcaf5dffc883f50f19","versionStart":"2017-02-23","quote":"ART. 5.6.1.1.4. (vanaf 2017-02-23)"},{"id":"e14","sourceId":"flemish-permit-government-decree-2015","passageId":"p-a5848d25454a6dd101e7b01e","versionId":"1283957","versionStart":"2017-02-23","quote":"In artikel 5.6.1.1.4, § 5 en § 6, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f1c618143b89764e5c83b844","quote":"§6. Tenzij anders vermeld in de milieuvergunning zijn de scheidingsafstanden niet van toepassing op:"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6"},{"id":"e18","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:"}],"actor":{"text":"Operator of a store of flammable liquids classified in rubric 6.4, for example a company depot that keeps liquid fuels or oils that the decree counts as flammable liquids (see the limitations).","evidenceIds":["e1","e6"]},"action":{"text":"Keep the minimum separation distances of annex 5.6.1 around above-ground compartments for flammable liquids and dangerous products, except for the stores listed in § 6.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The exemption applies unless the environmental permit for the classified installation provides otherwise.","evidenceIds":["e2"]}],"exceptions":[{"text":"Products stored in laboratories.","evidenceIds":["e3"]},{"text":"Products whose total storage capacity per store is below the lower limit of rubric 6.4.1.","evidenceIds":["e4"]},{"text":"Stores of at most 5,000 litres of flammable liquids in packaging of at most 30 litres within the installation.","evidenceIds":["e5"]},{"text":"Above-ground tanks for flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date: the separation distances do not apply (art. 5.6.1.3.18 § 1), and they do not apply to new tanks that replace them either (§ 2).","evidenceIds":["e8","e9"]},{"text":"Existing above-ground tanks (art. 5.6.1.3.17 § 1: licensed on 1 January 1993 or with a renewal application pending on that date, in use on 1 September 1991 and not classified then, or notified before 1 July 1993): the \"afstands- en verbodsregels\" (distance and prohibition rules) do not apply (§ 2), and a new tank that replaces one need not meet the separation distances (§ 5). The text does not say whether the distance rules of § 2 include the separation distances of annex 5.6.1; that stays unknown.","evidenceIds":["e12","e10","e11"]},{"text":"Possible further exemption for existing storage (art. 3.2.3.1: in general storage permitted, applied for, notified or present on 1 June 2015): siting rules (inplantingsregels) that apply or became stricter only through the adaptation to the CLP Regulation do not apply to it, also when the permit is renewed (art. 3.1.1 § 5, third subparagraph). Unknown: the text does not say whether the distances of annex 5.6.1 are such siting rules, nor how this relates to art. 3.2.3.3, which names art. 5.6.1.1.4 §§ 3 to 6 among the rules that apply to existing storage from 1 June 2018.","evidenceIds":["e19","e20","e17"]}],"quantities":[{"text":"At most 5,000 litres in total, in packaging of at most 30 litres each.","evidenceIds":["e5"]},{"text":"Rubric 6.4, 1° starts at a total storage capacity of 200 litres (up to 50,000 litres), so the second exception concerns stores below 200 litres.","evidenceIds":["e7"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.6.1.1.4 with the version '23/02/2017 - ...' (no end date recorded in the copy); the effective period on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Annex 5.6.1 is saved separately (source flemish-vlarem-ii-annex-5-6-1-2015-06-01, version from 1 June 2015) and was read: it gives the distances in metres between flammable liquids and products with a hazard pictogram (5 m to GHS03, 2 m to GHS06 and GHS08, 0 m to GHS02, GHS05, GHS07 and GHS09), 3 m to tanks of liquid inert gases or liquid oxygen, and 3 m to the property limits. The distances are not claimed here. §§ 4 and 5 of the article (a safety screen may reduce the distances; the permit may deviate from them) were read and are not claimed. The rubric row is quoted from the classification list (annex 1) as extracted; the index labels the passage mechanically as 'Art. 5.59.1.2' and the archive shows the annex in its version from 3 November 2026. Whether a given depot is classified depends on that list and on the product.","The parallel exemption for dangerous products in art. 5.17.4.1.6 § 4 is a separate proposition (lk-0c91575b-58c8-483a-95cd-1c84782bdeee). 'Brandbare vloeistoffen' is defined in art. 1.1.2 (read as context, passage p-2a4c5550dfc1173989d4f4f4, in the version from 3 November 2026 that Codex ends on 10 December 2026; not quoted): liquids that carry no hazard pictogram, or liquid fuels that do not carry pictogram GHS02, with a flash point above 60 °C up to 250 °C. Petrol, and paints and solvents that carry a flame pictogram, are not flammable liquids in this sense; they follow rubric 17 and section 5.17.4. Which regime a product falls under follows its label and safety data sheet. Art. 1 of the Flemish government decree of 1 October 2026 on air quality (in force 11 December 2026) replaces only the air-quality definitions of art. 1.1.2 according to docs/legal-knowledge/research-results/p1-081-085-amending-acts.md. The next versions of art. 1.1.2 are archived separately (flemish-vlarem-ii-art-1-1-2-2026-12-11 and flemish-vlarem-ii-art-1-1-2-2026-12-12); the version from 12 December 2026 holds the same definition (p-7b65af48da4eb66b8d6bf2f2).","Art. 5.6.1.3.18 § 7 gives the same transitional rules to above-ground tanks licensed (or applied for) before 1 June 2015 under the former rubric 17.2 or 17.3 that came under stricter conditions in rubric 6.4; it was read but is not claimed here.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e7","e13","e14","e15","e16","e17","e18"],"note":"Start of the archived version of art. 5.6.1.1.4, which contains the rule. The decree of 27 November 2015 only changed the name of the permit in §§ 5 and 6 from that date; from 1 June 2015 the same exemption referred to the \"milieuvergunning\". For storage that already existed on 1 June 2015, stricter rules of §§ 3 to 6 applied only from 1 June 2018 (art. 3.2.3.3). The classification list (annex 1, block \"Rubriek 4 tot 7.14\"), quoted only for the scope, is printed in its version from 3 November 2026; the decree of 1 October 2026 changed only 3° of rubric 6.4."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024

- inputSha256: `3fa357146cdcb7b054ffde60a10abc93838f7e34b6f03eb8f4a93b8162061902`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-cb9be3cbb3472dff2c998ac4 (context), civil-code-book-7-act-2026/p-183a071167ff456aafeff449 (cited), civil-code-book-7-act-2026/p-4081275645d80e1c3931ac91 (context), civil-code-book-7-act-2026/p-a8d3302465ad0bd53eeb65d0 (cited), civil-code-book-7-act-2026/p-a5640cb7f37f664b9a0f6970 (cited), civil-code-book-7-act-2026/p-91183db713c34dbf3392c9a9 (cited), civil-code-book-7-act-2026/p-c828c2b1535ab4194a1e0fea (cited), civil-code-book-7-act-2026/p-da7fc77a3b434ca983db4573 (cited), civil-code-book-7-act-2026/p-ec46c4ae949e511c298c3bf4 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024","kind":"obligation","title":"Consumer contracts for goods with digital elements or digital products (Civil Code Book 7, art. 7.2.44 § 1, 1°; scope arts. 7.2.38 to 7.2.41): to conform, the digital product must be supplied in the most recent version available when the contract was concluded, unless the parties agree otherwise; applies from 1 September 2027 subject to the transition of art. 49 of the Act of 22 July 2026","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"Opdat een goed met digitale elementen of een digitaal product zou beantwoorden aan wat het contract bepaalt en aan wat de consument redelijkerwijze kan verwachten, is, onverminderd artikel 7.2.42, vereist dat:"},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-183a071167ff456aafeff449","quote":"het digitale product wordt verstrekt in de meest recente versie die ten tijde van de contractsluiting beschikbaar was, tenzij partijen anders overeenkomen;"},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a5640cb7f37f664b9a0f6970","quote":"de verkoop van een consumptiegoed door een onderneming aan een consument;"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-a5640cb7f37f664b9a0f6970","quote":"het contract tot levering van een digitaal product door een onderneming aan een consument."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-a5640cb7f37f664b9a0f6970","quote":"en dat wordt meegeleverd met dit goed met digitale elementen op grond van een koopcontract, ongeacht of het digitaal product wordt geleverd door de onderneming of een derde."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a5640cb7f37f664b9a0f6970","quote":"Wanneer een contract zowel de levering van een digitaal product als elementen van andere diensten of goederen omvat, zijn de regels van deze afdeling met betrekking tot digitale producten alleen van toepassing op de elementen van het contract die betrekking hebben op het digitaal product."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-91183db713c34dbf3392c9a9","quote":"De regels met betrekking tot het contract tot levering van een digitaal product zijn niet van toepassing op contracten met betrekking tot:"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-91183db713c34dbf3392c9a9","quote":"het verstrekken van andere diensten dan digitale diensten, ongeacht of de ondernemer digitale formaten of middelen gebruikt om het resultaat van de dienst te behalen of aan de consument te leveren of door te geven;"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-c828c2b1535ab4194a1e0fea","quote":"Deze afdeling is van dwingend recht ten voordele van de consument."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a8d3302465ad0bd53eeb65d0","quote":"of dat met een dergelijk digitaal product onderling verbonden is, op zodanige wijze dat het ontbreken van het digitale product ertoe zou leiden dat het goed zijn functies niet kan vervullen;"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a8d3302465ad0bd53eeb65d0","quote":"digitaal product: digitale inhoud of digitale dienst;"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fc77a3b434ca983db4573","quote":"De onderneming kan maar afwijken van wat een consument redelijkerwijze op het vlak van conformiteit kan verwachten, als zij bij de contractsluiting uitdrukkelijk aan de consument kennis van die afwijking geeft en de consument die afwijking uitdrukkelijk en afzonderlijk aanvaardt."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e20","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e21","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e22","sourceId":"civil-code-book-7-act-2026","passageId":"p-91183db713c34dbf3392c9a9","quote":"software die de onderneming aanbiedt op basis van een vrije en open licentie waarvoor de consument geen prijs betaalt en wanneer de onderneming de persoonsgegevens die de consument verstrekt alleen verwerkt om de beveiliging, compatibiliteit of interoperabiliteit van die specifieke software te verbeteren;"},{"id":"e23","sourceId":"civil-code-book-7-act-2026","passageId":"p-a8d3302465ad0bd53eeb65d0","quote":"contract tot levering van een digitaal product: een contract waarbij door een onderneming aan een consument een digitaal product ter beschikking wordt gesteld tegen een prijs in geld of tegen persoonsgegevens, tenzij de onderneming deze uitsluitend verwerkt om het digitale product te leveren of te voldoen aan de wettelijke vereisten waaraan zij onderworpen is en die gegevens niet voor andere doeleinden verwerkt;"}],"actor":{"text":"An undertaking that sells goods with digital elements to a consumer, or supplies a digital product to a consumer.","evidenceIds":["e3","e4","e5"]},"action":{"text":"For the goods with digital elements or the digital product to conform to the contract and to what the consumer may reasonably expect, the digital product must be supplied in the most recent version that was available at the time the contract was concluded, unless the parties agree otherwise. This applies without prejudice to art. 7.2.42.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope (arts. 7.2.38 to 7.2.41, Book 7 Title 2, Chapter 4, Section 4 on specific conformity guarantees in certain consumer contracts): the section covers the sale of consumer goods by an undertaking to a consumer and contracts for the supply of a digital product by an undertaking to a consumer; a digital product integrated in or interconnected with goods with digital elements and supplied with them under the sales contract falls under the sales rules, whoever supplies it. A \"good with digital elements\" is a consumer good that cannot perform its functions without the digital product it contains or is interconnected with; a \"digital product\" is digital content or a digital service. A contract for the supply of a digital product is one in which the undertaking makes the product available to the consumer for a price in money or for personal data; it is not one if the undertaking processes those data only to supply the digital product or to meet its legal requirements, and for no other purpose (art. 7.2.38, 7°). In a contract that also covers other services or goods, the digital-product rules apply only to the digital-product elements.","evidenceIds":["e3","e4","e5","e6","e10","e11","e23"]},{"text":"The section is mandatory law in favour of the consumer (art. 7.2.41), so this rule cannot be set aside to the consumer’s detriment other than as the article itself allows.","evidenceIds":["e9"]}],"exceptions":[{"text":"The parties may agree that a version other than the most recent one is supplied (§ 1, 1°, \"tenzij partijen anders overeenkomen\"). Art. 7.2.44 § 1 applies without prejudice to art. 7.2.42, whose § 3 allows a departure from what the consumer may reasonably expect only if the undertaking expressly informs the consumer of it at contract formation and the consumer expressly and separately accepts it; art. 7.2.44 does not say whether that formality governs an agreement under § 1, 1° (see limitations).","evidenceIds":["e2","e1","e12"]},{"text":"Art. 7.2.40 excludes from the digital-product supply rules, among other things, the provision of services other than digital services even where digital formats or means are used to produce or deliver the result, electronic communication services (other than number-independent interpersonal communication services), health services, gambling, financial services, free and open-source software for which the consumer pays no price and where the undertaking processes the personal data supplied by the consumer only to improve the security, compatibility or interoperability of that software, and digital content made available to the general public otherwise than by signal transmission as part of a performance or event (such as digital cinema screenings), and digital content supplied by public bodies under the open data act of 4 May 2016.","evidenceIds":["e7","e8","e22"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50, first paragraph, and the Justel header; the earlier start on the tenth day after publication, 3 October 2026, under art. 50, second paragraph, covers only arts. 6, 8, 11, 14 and 15 of the Act, not Book 7). Book 7 applies to juridical acts and facts that take place from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of juridical acts and facts that took place before that date, and to later acts and facts that relate to an obligation born from an earlier act or fact (art. 49).","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Research package rq-a0bff649abcccae705c8ef04f7f374d5. Article read in full with arts. 7.2.38 to 7.2.42 (passages p-a8d3302465ad0bd53eeb65d0, p-a5640cb7f37f664b9a0f6970, p-91183db713c34dbf3392c9a9, p-c828c2b1535ab4194a1e0fea, p-da7fc77a3b434ca983db4573).","Source: Act of 22 July 2026 inserting Book 7 into the Civil Code (civil-code-book-7-act-2026), Justel consolidated Dutch text as archived, not the Official Gazette text; the extractor renders the section and degree signs as U+FFFD, so some quotes stop mid-sentence. The archived consolidated Book 7 (civil-code-book-7-2026) gives the same wording and lists only art. 7.2.5 as amended later (Acts of 27 August 2026 and 19 October 2026).","Whether an agreement to supply an older version under § 1, 1° must also meet the express-notice and separate-acceptance formality of art. 7.2.42 § 3 was not researched and stays unknown. The definitions of \"undertaking\" and \"consumer\" (elsewhere in the Civil Code) were not re-read for this record.","The update duty of § 2 and its non-installation exemption are lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef.","For Flie: relevant only where a company sells or installs connected devices for consumers; Flie can record which software version was supplied, but must not decide conformity.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Split from lk-96596f77-cab3-4f66-918a-24cd6e878d7d, which joined two separately triggered conformity rules of art. 7.2.44; this record states the latest-version rule with its scope, mandatory status, exclusions and the art. 49 transition."],"relationships":[{"type":"SPLIT_FROM","target":"lk-96596f77-cab3-4f66-918a-24cd6e878d7d","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e21"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b18f1288-1abf-4994-9411-b8616a268719

- inputSha256: `f0b78860a088ed2a68f6a1e5c5ec7bb264ab4f8bca713643c7a930d2aa49be88`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-0f3516436078da9655d7fa8a (cited), fps-employment-posting-sheet-pc124-en/p-8f994aea36f0b3fb7f786498 (cited), fps-employment-posting-sheet-pc124-en/p-da3dbf7067a2ca7d7b5ae579 (cited), fps-employment-posting-sheet-pc124-en/p-9f688e26c6ad8890ce8c5ea4 (context), fps-employment-posting-sheet-pc124-en/p-b44440f33bf8ec0b7fe32e8f (cited), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (cited), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (context), fps-employment-posting-sheet-pc124-en/p-dac06528176c6ee3041c7ed8 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (cited), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (cited), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (cited), pc124-cao-2005-12-22-working-time/p-e6c928bee848122efab82903 (cited), pc124-cao-2005-12-22-working-time/p-f9067ba0ac580f4270931905 (cited), fps-employment-posting-sheet-pc124-en/p-3f38561865cc3f8c9e2292f7 (context), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b18f1288-1abf-4994-9411-b8616a268719","kind":"exception","title":"PC 124 sectoral flexible week (CLA 78810 arts. 14-20 and 36-50): after accession and approval, the employer may raise the 40-hour week by up to 5 hours to meet production needs, at most 1 extra hour a day Monday to Friday; the 40-hour average over 12 months is kept by full paid rest days (one per 8 extra hours, granted as art. 17 prescribes); extra hours are paid at the normal rate when the rest days are granted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"increase up to 5 hours."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da3dbf7067a2ca7d7b5ae579","quote":"Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"The wage for these additional hours will be paid at the moment the full rest days are granted."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f3516436078da9655d7fa8a","quote":"Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"visées à l'article 1 e r , après que l'employeur ait"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"adhéré au régime sectoriel conformément aux"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"§ 4. L'employeur joint à son formulaire d'adhésion"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"dans un délai de six semaines à"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"semaine de travail flexible entraîne renonciation,"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"régime général visé à l'article 12."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail à durée indéterminée ou"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail pour un travail nettement"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"s'engage à maintenir le niveau de l'emploi dans"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Article 47. § 1 e r . L'employeur joint les horaires de"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"§ 2. Les ouvriers sont préalablement informés, par"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"la voie d'affichage dans les locaux de l'entreprise"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"§ 2. La compensation s'opère à raison d'un jour de"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"repos par tranche de 8 heures complémentaires"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"mois visée à l'article 48 dès que survient:"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une ou plusieurs journées d'intempéries qui, à"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une période de manque de travail pour causes"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"§ 3. Le repos ne peut être octroyé à d'autres"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"• la limite interne de 65 heures visée à l'article"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"le solde d'heures complémentaires avant la fin"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"17 doit coïncider avec un jour durant lequel"},{"id":"e31","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12"},{"id":"e32","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"so, the period is determined from 1 April to 31 March of the following year."},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"période est fixée du 1 e r avril au 31 mars de l'année"},{"id":"e34","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"être payée au plus tard au premier jour de paie qui"},{"id":"e35","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"concurrence d'un nombre maximum de 5 heures."},{"id":"e36","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"du lundi au vendredi à raison d'une heure par jour"},{"id":"e37","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"rémunérées au taux normal du salaire horaire de"},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"semaine de travail flexible permet à l'employeur"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"l'article 8 aux besoins de la production, en"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"de jours complets de repos rémunérés."},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e42","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la\ngesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du\narbeidstijdorganisatie. temps de travail."},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e44","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e45","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f9067ba0ac580f4270931905","quote":"porte pas préjudice à l'application de la limite"},{"id":"e46","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f9067ba0ac580f4270931905","quote":"interne des 130 heures déterminée par l'article 3"},{"id":"e47","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8afbcd50ed5009305b0cc396","quote":"de la convention collective de travail du 29"},{"id":"e48","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8afbcd50ed5009305b0cc396","quote":"septembre 2005 portant exécution de l'article 26bis"},{"id":"e49","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"comportant au minimum une période d'application"},{"id":"e50","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"et au maximum deux périodes d'application"},{"id":"e51","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"période ininterrompue de 12 mois visée à l'article"}],"actor":{"text":"PC 124 employer applying the sectoral flexible working week (alternative to Labour Act article 20bis).","evidenceIds":["e1","e7"]},"action":{"text":"May adapt the 40-hour week of art. 8 to the needs of production by raising it by up to 5 hours; the week credit is used Monday to Friday, at most 1 hour a day above the daily hours in the work rules. Compliance with the art. 8 weekly duration is achieved by granting full paid rest days.","evidenceIds":["e1","e2","e3","e4","e35","e36","e38","e39","e40"]},"conditions":[{"text":"The regime applies only after the employer has acceded to it under the procedures of chapter 6 (art. 20): act of accession or joint accession agreement, with a document listing the schedules that may be applied (art. 40 § 4), approved by the Restricted Committee, which decides within six weeks of the complete file (extendable by two); without a decision in time the accession is deemed approved, after a reasoned refusal it does not count as made under the CLA (arts. 45-46). The accession is temporary: it covers at least one and at most two application periods, each the uninterrupted 12-month period of art. 48 (art. 39).","evidenceIds":["e8","e9","e10","e11","e12","e13","e49","e50","e51"]},{"text":"Using the sectoral flexible week means waiving, during the application period, the general flexible-week regime of Labour Act art. 20bis (arts. 14-15).","evidenceIds":["e7","e14","e15"]},{"text":"The workers concerned must be employed under an open-ended contract or a contract for clearly defined work (art. 36), and the firm undertakes to maintain its level of employment during the application period (art. 38).","evidenceIds":["e16","e17","e18"]},{"text":"The schedules are added to the work rules, which amends them for the application period, and the workers are informed beforehand, by posting in the firm's premises or on the sites, of the weekly schedule resulting from the use of the credit (art. 47).","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"One rest day per 8 extra hours worked, granted during the uninterrupted 12-month period of art. 48 as soon as one or more bad-weather days, or a period of lack of work for economic reasons, occur that would otherwise have justified temporary unemployment of these workers (art. 17 § 2).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Rest may be granted at other moments only if the internal limit of 65 hours referred to in Labour Act art. 26bis is reached, or the days of § 2 are insufficient to clear the balance of extra hours before the end of the 12-month period (art. 17 § 3). Art. 19: this does not affect the internal limit of 130 hours set by art. 3 of the collective agreement of 29 September 2005 that implements Labour Act art. 26bis.","evidenceIds":["e27","e28","e29","e45","e46","e47","e48"]},{"text":"The rest day must fall on a day on which the worker would normally have worked (art. 18).","evidenceIds":["e30"]},{"text":"The 40-hour average is respected over an uninterrupted period of 12 months whose start and end the employer sets in the application deed; failing that, 1 April to 31 March of the following year (art. 48).","evidenceIds":["e31","e32","e33"]},{"text":"If the rest cannot be granted before the employment contract ends, the extra hours are paid at the latest on the first pay day after the contract ends (art. 50).","evidenceIds":["e34"]}],"quantities":[{"text":"Up to 5 extra hours a week, at most 1 extra hour a day, Monday to Friday.","evidenceIds":["e2","e3","e35","e36"]},{"text":"Extra week-credit hours are paid at the normal hourly rate when the rest days are granted (art. 49).","evidenceIds":["e5","e6","e37"]}],"limitations":["Research packages rq-5b9b1c7013e48234863d6b173d10278e, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-0f3516436078da9655d7fa8a.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Working-time organisation CLA of 22 December 2005 (78810), amended by CLAs of 8 October 2009 (96322) and 26 June 2023 (181723), as summarised on the sheet.","Application requires the procedures of the CLA (application deed, work rules), not detailed in these passages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: the kind is now 'exception' (the regime permits a derogation from the art. 8 weekly duration; the schema has no permission kind); the employer's duties are the rest days and payment. The conditions and timing of arts. 15, 17 §§ 2-3, 18, 20, 36, 38, 40 § 4, 45-48 and 50 are added from the deposited CLA of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time), and art. 16 now reads 'needs of production' instead of 'increased production'. The note that the application procedures are not detailed is superseded. The internal limits of 65 hours (art. 17 § 3) and 130 hours (art. 19) are quoted as written; whether the later changes to Labour Act art. 26bis and CLA 123050 (91/143 hours) change those limits for this regime was not settled here. The monthly statements, Fund control and the employer's specific advantage (arts. 21-28, 51-52) are not part of this record; related records: lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09. The royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) declares CLA 78810 generally binding, with effect from 1 January 2006 (art. 32 of the Act of 5 December 1968)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e41","e42","e43","e44"],"note":"Start date that the CLA of 22 December 2005 sets for itself. The royal decree of 24 September 2006 makes the CLA generally binding from the same date: it was published on 15 December 2006, less than one year after 1 January 2006 (art. 32 of the Act of 5 December 1968). The archived amending CLAs of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023 do not change the articles quoted here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3824891-1ad6-4824-9c25-b5c417771008

- inputSha256: `a4096f3260ba4bd086fa1889c0cdf7a1f09c198772a41dafdc94c3f44be03cad`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-0db8b87f75a395f4ba491d6b (context), employment-contracts-act-1978/p-bd67086c57570ba91f50d38d (cited), employment-contracts-act-1978/p-4e88dd1cc1efc333a5abf3ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3824891-1ad6-4824-9c25-b5c417771008","kind":"reference","title":"End-of-contract and other art. 21 documents may be sent and stored electronically by mutual agreement, with qualified archiving","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"In het kader van de individuele arbeidsrelatie tussen de werkgever en werknemer kunnen de documenten bedoeld in artikel 21 van deze wet elektronisch worden verstuurd en opgeslagen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"Het onderlinge akkoord geldt minstens voor het lopende kalenderjaar."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"De mededeling in papieren vorm van de in de vorige paragraaf bedoelde documenten gaat in op de eerste dag van de tweede maand die volgt op de in het vorige lid bedoelde kennisgeving."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"De verlener van een elektronische archiveringsdienst bezorgt zo snel mogelijk een elektronisch ontvangstbewijs."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"<W 2022-10-07/09, art. 8, 105; Inwerkingtreding : 10-11-2022>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"De elektronische opslag bij de verlener van een elektronische archiveringsdienst is kosteloos in hoofde van de werknemer en dient - zonder afbreuk te doen aan langere archiveringstermijnen die bepaald zijn bij wet, decreet of reglement - gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot de bewaarde documenten is te allen tijde gewaarborgd."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-bd67086c57570ba91f50d38d","quote":"De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1."}],"actor":{"text":"Employer and employee.","evidenceIds":["e1"]},"action":{"text":"May agree (also electronically) which art. 21 documents are sent and stored electronically; such documents are also sent to an electronic archiving provider, which issues an electronic receipt.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Terms of the archiving (art. 3ter § 3): storage at the archiving provider is free of charge for the employee and must be guaranteed until five years after the end of the employment contract, without prejudice to longer archiving periods set by law, decree or regulation; the employee has access to the stored documents at all times; and the provider must meet the conditions for qualified electronic archiving services of Book XII, title 2, of the Code of Economic Law.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The agreement applies at least for the current calendar year; after it, either party may unilaterally return to paper, effective the first day of the second month after notice.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Current wording of § 1 from the Act of 7 October 2022, in force 10 November 2022. Same archiving and Book XII conditions as art. 3bis.","Pending change: art. 18 of the Act of 15 January 2018 (various-labour-provisions-act-2018-01-15, passage p-799cfcf5c003805b69cb4a6b) replaces § 3 of art. 3ter (electronic archiving). According to the archived Justel title block of the Act of 3 July 1978 (p-7624e41109c28d34f01f6afb) its start date is not set. This record gives the present wording.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6

- inputSha256: `2ce25954227d1e31dab14fa4be29c1f95080b34571485052bc051a2325c49cb7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (cited), flemish-vlarem-ii-1995/p-be700103fc8829b8136b1ea3 (cited), flemish-vlarem-ii-1995/p-e2241d167f93a8b2a551daca (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-d0fb4313ed41f1982917feb9 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-82098393bc33fb962bb40abc (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 2.2.1 a), c) and e) (storage and sorting of waste, manually or with light tools; version from 3 November 2026): sorting inert waste is class 2; separating two or more streams of non-hazardous paper, cardboard, wood, textiles, plastics, metal, glass, rubber and construction and demolition waste is class 2 up to 100 tonnes and class 1 above; hazardous waste is class 2 up to 1 tonne and class 1 above, including bonded asbestos waste (asbestos cement and similar) above 1 tonne, which needs no environmental coordinator (N); 2.2.1 lapses where sorting is part of other classified waste operations; not for temporary storage and sorting at the place of production (for a contractor its operating seat) or at one seat for the same person's seats, for an organised regular removal (rubric 2 title exceptions); subrubrics b) (recycling parks) and d) (sorting of one specific stream) are not covered","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"a) | inerte afvalstoffen | 2 | O,T | | | A"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"c) | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)\n| | 1° | maximaal 100 ton | 2 | O,T | | | A\n2° | meer dan 100 ton | 1 | O,T | B | M2 | B"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"e) | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:\n1° | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T\n2° | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T\n3° | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | A | M2 | B\n4° | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | N | | B"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-82098393bc33fb962bb40abc","versionStart":"2026-11-03","quote":"Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-313e72fbca6825a3a6c88a65","versionStart":"2026-11-03","quote":"Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties)."}],"actor":{"text":"The operator of an installation storing and sorting waste manually or with light tools that is not covered by the rubric 2 title exceptions (for example a waste processor, collector or dealer, or a company sorting waste not for an organised regular removal).","evidenceIds":["e2","e4"]},"action":{"text":"Classifies the sorting installation under rubric 2.2.1 by waste type and storage capacity.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Sorting means putting waste together type by type manually or with light tools; where sorting is part of other classified waste operations, 2.2.1 does not apply.","evidenceIds":["e2"]},{"text":"Non-hazardous mixed streams (paper, cardboard, wood, textile, plastics, metal, glass, rubber, construction and demolition waste) where two or more streams are separated: up to 100 tonnes class 2 (VLAREBO A), above 100 tonnes class 1 (coordinator B, M2, VLAREBO B).","evidenceIds":["e4"]},{"text":"Hazardous waste: up to 1 tonne class 2; above 1 tonne class 1 (other hazardous waste: coordinator A, M2; bonded asbestos waste: coordinator exemption N).","evidenceIds":["e5"]},{"text":"Counting rule in the rubric 2 heading: if the operator carries out several activities of the same rubric in the same environmental-technical unit, their capacities are added up. Storage capacity means the sum of all capacities for storing the different kinds of waste (for example recovered waste and residual fractions).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Rubric 2 title exceptions (unless the annex provides otherwise): temporary storage and sorting of waste at its place of production for an organised regular removal is part of the collection and transport chain and not a waste-processing installation; for a producer whose normal business activity is carried out at external locations (such as a contractor), its operating seat or head office counts as the place of production.","evidenceIds":["e6","e7"]},{"text":"Also excepted: temporary storage and sorting, at one operating seat, of business waste from several operating seats of the same natural or legal person, for an organised regular removal; this exception does not apply to waste managed or produced by waste processors, collectors, waste dealers or brokers.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Thresholds of 100 tonnes (non-hazardous mixed streams) and 1 tonne (hazardous waste, bonded asbestos waste).","evidenceIds":["e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Mechanical treatment such as crushing and screening falls under rubric 2.2.2 (lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, including the class 3 on-site crusher of 2.2.2 h)); subrubrics b) (recycling parks) and d) (sorting of one specific non-hazardous stream: class 2 up to 100 tonnes, class 1 above) were read but are not claimed. The rubric 2 title exceptions 2 and 3 are quoted here from the rubric 2 heading (p-313e72fbca6825a3a6c88a65) and are also proposed on the separate annex-1 source in lk-d6c12e1c-9674-46c8-829e-599379e9cec3; what counts as an 'organised regular removal' is not settled by the text, and Flie must not decide that a yard is or is not classified.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Transitional rules: art. 74 of the amending decree of 1 October 2026 covers pending applications and notifications (see the legal validity). No transitional provision for installations already operating under an earlier rubric wording was found in the rubric block; whether an existing permit keeps an earlier classification is unknown.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10","e11"],"note":"Start of the archived version of annex 1 (classification list), block \"Rubriek 1 tot 2.3.4.1\", as its own heading shows. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24","transitional":[{"text":"A permit application or notification about a rubric of the classification list named in art. 41 of the decree of 1 October 2026 that was filed before that decree entered into force is handled and decided on the basis of the classification list in force on the day of filing (art. 74).","evidenceIds":["e9"]}]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-d7075bb4c2744bd5b5d01845 (cited by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
Art. VI.44/3.[1 � 1. Onverminderd het verbod op oneerlijke handelspraktijken in de zin van de artikelen VI.93 en volgende, en voordat een consument door een overeenkomst op afstand, of een overeenstemmend aanbod, op een onlinemarktplaats is gebonden, verstrekt de aanbieder van de onlinemarktplaats op een duidelijke en begrijpelijke manier die passend is voor communicatie op afstand, aan de consument de volgende informatie:
1� algemene informatie die beschikbaar wordt gesteld in een specifieke afdeling van de online interface die rechtstreeks en gemakkelijk toegankelijk is vanaf de pagina waarop de aanbiedingen worden gepresenteerd, over de belangrijkste parameters ter bepaling van de rangschikking van de aanbiedingen die aan de consument worden gepresenteerd als gevolg van de zoekopdracht, en het relatieve belang van die parameters ten opzichte van andere parameters;
2� of de derde die de goederen, diensten of digitale inhoud aanbiedt, al dan niet een onderneming is, op basis van de verklaring van deze derde aan de aanbieder van de onlinemarktplaats;
3� wanneer de derde die de goederen, diensten of digitale inhoud aanbiedt, geen onderneming is, dat de uit het Unierecht voortvloeiende consumentenrechtenbescherming niet van toepassing is op de overeenkomst;
4� indien van toepassing, de manier waarop de met de overeenkomst verband houdende verplichtingen worden verdeeld tussen de derde die de goederen, diensten of digitale inhoud aanbiedt en de aanbieder van de onlinemarktplaats, waarbij dergelijke informatie geen afbreuk doet aan de verantwoordelijkheid die de aanbieder van de onlinemarktplaats of de derde-onderneming krachtens het Unierecht of Belgisch recht heeft met betrekking tot de overeenkomst.
� 2. Onverminderd paragraaf 1, kan de Koning aanvullende informatievereisten opleggen aan de aanbieders van onlinemarktplaatsen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 6, 147; Inwerkingtreding : 14-08-2026>
Afdeling 2. [1 Overeenkomsten op afstand die geen betrekking hebben op financi�le diensten]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 7, 147; Inwerkingtreding : 14-08-2026>
Art. VI.44/4.[1 Deze afdeling is van toepassing op overeenkomsten die geen betrekking hebben op financi�le diensten.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 8, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-5e31d9180c5f305c5825fb75 (cited by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
Art. VI.45.[1 � 1. Voordat de consument door een overeenkomst op afstand daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie:
1� de voornaamste kenmerken van de goederen en de diensten voor zover aangepast is aan de gebruikte drager en de goederen of diensten;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam;
3� [3 het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming; daarnaast bevat de informatie, wanneer de onderneming andere vormen van online communicatie verstrekt waarmee de consument de schriftelijke correspondentie met de onderneming, waaronder de datum en het tijdstip van dergelijke correspondentie, op een duurzame gegevensdrager kan bewaren, gedetailleerde informatie over deze andere vormen; al deze door de onderneming aangeboden communicatiemethoden stellen de consument in staat snel contact met de onderneming op te nemen en effici�nt met haar te communiceren; indien van toepassing verstrekt de onderneming ook het geografische adres en de identiteit van de onderneming namens wie zij optreedt;]3
4� wanneer dat verschilt van het overeenkomstig punt 3� verstrekte adres, het geografische adres van de bedrijfsvestiging van de onderneming, en desgevallend dat van de onderneming voor wiens rekening ze optreedt, waaraan de consument eventuele klachten kan richten;
5� de totale prijs van de goederen of diensten, met inbegrip van alle belastingen, of, als door de aard van het goed of de dienst de prijs redelijkerwijs niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend, en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn. In het geval van een overeenkomst van onbepaalde duur of een overeenkomst die een abonnement inhoudt, omvat de totale prijs de totale kosten per factureringsperiode. Indien voor dergelijke overeenkomsten een vast tarief van toepassing is, omvat de totale prijs ook de totale maandelijkse kosten. Indien de totale kosten niet redelijkerwijze vooraf kunnen worden berekend, wordt de manier waarop de prijs moet worden berekend, meegedeeld;
6� de kosten voor het gebruik van technieken voor communicatie op afstand voor het sluiten van de overeenkomst wanneer deze kosten op een andere grondslag dan het basistarief worden berekend;
7� de [5 regelingen voor de]5 betaling, levering [5 met inbegrip van, in voorkomend geval, milieuvriendelijke leveringsopties,]5, uitvoering, de termijn waarbinnen de onderneming zich verbindt het goed te leveren of de diensten te verlenen en, desgevallend, het beleid van de onderneming inzake klachtenbehandeling;
8� wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.49, � 1, alsmede het modelformulier voor herroeping opgenomen als bijlage 2 bij dit boek [4 en, in voorkomend geval, informatie over de beschikbaarheid en de plaats van de herroepingsfunctie bedoeld in artikel VI.61/2]4;
9� desgevallend, het feit dat de consument de kosten van het terugzenden van de goederen zal moeten dragen in geval van herroeping en, indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden, de kosten van het terugzenden van de goederen;
10� ingeval de consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.46, � 8, heeft gedaan, dat de consument gebonden is de onderneming zijn redelijke kosten te vergoeden overeenkomstig artikel VI.51, � 3;
11� indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.53, de informatie dat de consument geen herroepingsrecht heeft of, desgevallend, de omstandigheden waarin de consument zijn herroepingsrecht verliest;
12� een herinnering aan het bestaan van de wettelijke waarborg van conformiteit [2 van de goederen, digitale inhoud en digitale diensten, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]2 [5 en, voor wat betreft goederen, de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar, die op een in het oog springende manier wordt verstrekt met behulp van de in paragraaf 1/1 bedoelde geharmoniseerde kennisgeving]5;
13� desgevallend, het bestaan en de voorwaarden van bijstand aan de consument na verkoop, diensten na verkoop en commerci�le garanties;
14� desgevallend, het bestaan van relevante gedragscodes en hoe kopie�n daarvan verkrijgbaar zijn;
15� de duur van de overeenkomst, desgevallend, of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
16� desgevallend, de minimumduur van de verplichtingen van de consument uit hoofde van de overeenkomst;
17� desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi�le garanties die de consument op verzoek van de onderneming moet betalen of bieden;
18� [3 desgevallend, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]3
19� [3 desgevallend, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]3
```

### economic-law-code-2013 p-9794f1b7686cf48995297390 (cited by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
20� desgevallend, de mogelijkheid van toegang tot buitengerechtelijke klachten- en geschillenbeslechtingsprocedures waaraan de onderneming is onderworpen, en de wijze waarop daar toegang toe is;
[3 21� desgevallend, dat de prijs is gepersonaliseerd op basis van geautomatiseerde besluitvorming;]3
[5 22� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in paragraaf 1/1 bedoelde geharmoniseerde etiket;
23� voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of de aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;
24� desgevallend, de repareerbaarheidsscore voor de goederen;
25� indien de bepaling onder 24� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van, en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen.]5
[5 � 1/1. De vorm en de inhoud van de in paragraaf 1, 12�, bedoelde geharmoniseerde kennisgeving en van het in paragraaf 1, 22�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]5
� 2. Bij een openbare veiling, kan de in paragraaf 1, onder 2�, 3� en 4�, bedoelde informatie vervangen worden door de overeenkomstige gegevens van de ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen.
� 3. De in paragraaf 1, 8�, 9� en 10�, bedoelde informatie kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in bijlage 1 bij dit boek. De onderneming die deze instructies correct ingevuld aan de consument heeft verstrekt, heeft voldaan aan de informatievoorschriften vastgelegd in paragraaf 1, 8�, 9� en 10�.
� 4. De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de overeenkomst op afstand en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen.
� 5. Indien de onderneming niet voldaan heeft aan de informatievoorschriften betreffende extra lasten en andere kosten zoals bedoeld in paragraaf 1, 5�, of betreffende de kosten van het terugzenden van de goederen zoals bedoeld in paragraaf 1, 9�, draagt de consument deze lasten of kosten niet.
� 6. De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(3)<W 2022-05-08/01, art. 16, 107; Inwerkingtreding : 28-05-2022>
(4)<W 2026-07-19/05, art. 9, 147; Inwerkingtreding : 14-08-2026>
(5)<W 2026-07-22/06, art. 8, 148; Inwerkingtreding : 27-09-2026>
Art. VI.45/1.
<Opgeheven bij W 2026-07-19/05, art. 10, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-6b486450fa2c0652d6ea10fd (context by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
Art. VI.45/2. [1 � 1. Onverminderd de overige verplichtingen die worden opgelegd door deze afdeling biedt de onderneming aan de consument, voordat de consument door een overeenkomst op afstand gebonden is, minstens twee verschillende leveringswijzen voor de goederen die hij te koop aanbiedt.
Deze bepaling is enkel van toepassing op overeenkomsten waarbij de levering van de bestelde goederen op Belgisch grondgebied plaatsvindt.
� 2. Paragraaf 1 is niet van toepassing indien er objectieve redenen eigen aan de aangekochte goederen of eigen aan de plaats waar de aangekochte goederen geleverd of gebruikt zijn om slechts ��n leveringswijze aan te bieden. In dat geval verstrekt de onderneming objectieve informatie over de reden waarom aan de consument geen tweede leveringswijze wordt aangeboden.
Paragraaf 1 is niet van toepassing indien de enige aangeboden leveringswijze bestaat in het ophalen van het bestelde goed in een vestigingseenheid van de onderneming.
Paragraaf 1 is niet van toepassing op ondernemingen die minder dan drie jaar geleden zijn opgericht.
De Koning kan na beraadslaging in Ministerraad de goederen of de categorie�n van goederen aanwijzen waarvoor paragraaf 1 niet van toepassing is.
� 3. Vier jaar na de datum van inwerkingtreding evalueert de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie de toepassing van deze bepaling. Het verslag van deze evaluatie wordt overgemaakt aan de minister, de minister bevoegd voor Middenstand, de minister bevoegd voor Consumenten, en de minister bevoegd voor Post.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 18, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-0b5f32578c84bcbf56762c5b (context by lk-156a515b-746e-4fd9-8be5-4cb2c589720b)

```text
Art. VI.44. [1 Voor overeenkomsten waarbij de onderneming de goederen opstuurt naar de consument, gaat het risico van verlies of beschadiging van de goederen over op de consument zodra hij of een door hem aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit heeft gekregen. Het risico gaat echter over op de consument bij levering aan de vervoerder, als deze van de consument de opdracht heeft gekregen de goederen te vervoeren en deze keuze niet door de onderneming was geboden, onverminderd de rechten van de consument ten aanzien van de vervoerder.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.44/1. [1 De artikelen VI.40 tot VI.44 zijn ook van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]1
----------
(1)<Ingevoegd bij W 2022-05-08/01, art. 14, 107; Inwerkingtreding : 28-05-2022>
HOOFDSTUK 2. - [1 Overeenkomsten op afstand]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Afdeling 1. [1 Algemene bepalingen]1
----------
(1)<W 2026-07-19/05, art. 4, 147; Inwerkingtreding : 14-08-2026>
Art. VI.44/2.[2 VI.44/2]2 [1 � 1. [3 Dit hoofdstuk]3 is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar.
[3 � 1/1. Deze afdeling is van toepassing op alle overeenkomsten op afstand.]3
� 2. [3 Dit hoofdstuk]3 is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat met toepassing van deel II, boek IIIbis, van het Gerechtelijk Wetboek.]1
[2 � 3. [3 Dit hoofdstuk]3 is van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]2
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 94, 059; Inwerkingtreding : 01-11-2018>
(2)<W 2022-05-08/01, art. 15, 107; Inwerkingtreding : 28-05-2022>
(3)<W 2026-07-19/05, art. 5, 147; Inwerkingtreding : 14-08-2026>
```

### pc124-training-employment-cao-2021-12-16 p-e227b65353987df4125534cd (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 51. Het Beheerscomité bedoeld in artikel 23 Article 51. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivan es:
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 18
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
tijdscategorieën aan de opleidingen; salariales et de toutes les catégories d'âge aux
formations;
• de VCA-opleidingen; • les formations VCA;
• een actieprogramma voor het volgende jaar. • un programme d'action pour l'année suivante.
```

### pc124-training-employment-cao-2021-12-16 p-3402db1ee9ff81d19e6cb4bf (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 52. Indien de werkgever de kosten heeft Article 52. Si, à l'occasion de l'obtention d'un eer-
betaald voor het behalen van een certificaat van tificat de compétences acquises ou d'une
verworven competenties of VCA-attest, dient de attestation VCA, le coût de ce certificat ou de cette
arbeider deze kosten terug te betalen indien hij attestation a été pris en charge par l'employeur,
tijdens het jaar na het behalen van het certificaat of l'ouvrier est tenu de rembourser ce coût si, dans
attest de onderneming vrijwillig verlaat of ontslagen l'année à compter à partir de l'obtention de ce
wordt wegens dringende redenen. certificat ou de cette attestation, il quitte
volontairement l'entreprise ou est licencié pour
motif grave.
```

### pc124-training-employment-cao-2021-12-16 p-487f8fecee715df57b1bdb26 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 53. Op het ogenblik dat de arbeider een Article 53. Au moment où l'ouvrier suit une
opleiding volgt, kan een scholingsbeding bij de formation, une clause d'écolage peut être ajoutée
arbeidsovereenkomst worden gevoegd overeen- au contrat de travail conformément à l'article 22bis
komstig artikel 22bis in de wet op de dans la loi du 3 juillet 1978 sur les contrats de
arbeidsovereenkomsten van 3 juli 1978. travail.
Titel IV - Aanvullende stelsels en Titre IV. Régimes et mesures
maatregelen ter bevordering van de complémentaires de promotion de
tewerkstelling l'emploi
Hoofdstuk 1. Ontwikkeling van specifieke Chapitre 1er• Développement de
opleidingsprogramma's programmes spécifiques de formation
Afdeling 1. De opleiding van ongeschoolde Section 1. Formation des travailleurs non quali-
arbeiders fiés
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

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

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### employment-contracts-act-1978 p-a851ebcda6c7c46f0e521e57 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-445f55e2ce3e3b5f034c665d (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 5bis. <Ingevoegd bij W 1993-06-10/32, art. 13, 029; Inwerkingtreding : 10-07-1993> Bijkomende dienstprestaties die in uitvoering van een aannemingsovereenkomst worden uitgevoerd, worden geacht te zijn uitgevoerd op basis van een arbeidsovereenkomst zonder dat het bewijs van het tegendeel kan worden geleverd, wanneer diegene die de diensten uitvoert en diegene voor wie hij die uitvoert, verbonden zijn door een arbeidsovereenkomst voor het uitvoeren van gelijkaardige prestaties.
```

### employment-contracts-act-1978 p-46aa00c0ca055ed8df1ce0d9 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 6. Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren.
```

### employment-contracts-act-1978 p-ce2dd41a05b3df89c035d6bb (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 7. De arbeidsovereenkomst wordt gesloten hetzij voor een bepaalde tijd of voor een duidelijk omschreven werk, hetzij voor onbepaalde tijd.
Zij kan nooit voor het leven worden gesloten.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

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

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### work-transparency-directive-transposition-act-2022-10-07 p-79b24d63b2aa0329459d6b05 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 23. De werknemer met tenminste zes maanden anciënniteit bij dezelfde werkgever kan op schriftelijke of elektronische wijze verzoeken om een vorm van werk met meer voorspelbare en zekere arbeidsvoorwaarden. In zijn verzoek verduidelijkt de werknemer op precieze wijze de vorm van werk met meer voorspelbare en zekere arbeidsvoorwaarden die hij beoogt.
Onder anciënniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
In geval van opeenvolgende arbeidsovereenkomsten van bepaalde tijd of vervangingsovereenkomsten bij dezelfde werkgever, worden de periodes van onderbreking tussen twee arbeidsovereenkomsten, die niet toe te schrijven zijn aan de werknemer, geneutraliseerd voor de berekening van de termijn van zes maanden bedoeld in het eerste lid.
De werkgever kan de opeenvolging van de arbeidsovereenkomsten van bepaalde tijd of vervangingsovereenkomsten niet wederrechtelijk onderbreken met het oog op het vertragen van de verwerving van de anciënniteit van zes maanden. Voor de toepassing van deze bepaling wordt onder het wederrechtelijk onderbreken verstaan, de onderbreking die de werkgever tussen de arbeidsovereenkomsten bedoeld in het derde lid inlast met als enige doel om de opbouw van de anciënniteit van zes maanden te vertragen.
Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht gelijkgesteld met de werkgever.
Bij zijn aanvraag moet de werknemer vermelden dat hij zich steunt op dit artikel.
De werkgever moet het verzoek, bedoeld in het eerste lid, gemotiveerd beantwoorden op schriftelijke of elektronische wijze binnen een termijn van een maand te rekenen vanaf de datum van ontvangst van het verzoek.
In afwijking van het zevende lid beschikken de werkgevers die minder dan twintig werknemers tewerkstellen over een termijn van twee maanden vanaf de datum van ontvangst van het verzoek om de werknemer te antwoorden.
Het verzoek bedoeld in het eerste lid kan slechts eenmaal per periode van twaalf maanden door de werknemer worden verricht.
De werknemer kan slechts gebruik maken van het recht bedoeld in het eerste lid voor het doel waarvoor het is ingesteld. Hij moet zich onthouden van elk wederrechtelijk gebruik ervan.
Afdeling 5. - Maximale duur van de proeftijden
```

### work-transparency-directive-transposition-act-2022-10-07 p-0ce63d34d81bea3502263cf9 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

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
Dossiernummer : 2022100709
Naar boven
Naar boven
```

### work-transparency-directive-transposition-act-2022-10-07 p-f0c47c85993cca91ca12cc36 (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Titel
2022206298
7 OKTOBER 2022. - Wet houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 oktober 2022
Nummer: 2022206298
bladzijde: 79155
Dossiernummer: 2022-10-07/09
Inwerkingtreding : 10 november 2022
Deze tekst heeft de volgende teksten gewijzigd:
1989021231 1965040816 1987012597 1978070303 2015205102 2010A09589
```

### work-transparency-directive-transposition-act-2022-10-07 p-c6e2909bca0ed78178c0a625 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Inhoudstafel
Hoofdstuk I. - Inleidende bepalingen
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-e64f2b303cd1218bcf6c32ec (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 22. Wanneer een door een overeenkomst gebonden organisatie ontbonden wordt, blijven de ingevolge die overeenkomst geregelde individuele betrekkingen tussen werkgever en werknemer van toepassing op de leden van die organisatie, totdat een wijziging in de overeenkomst wordt aangebracht die een aanmerkelijke verandering in die betrekkingen tot gevolg heeft.
```

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (cited by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-17197679-8367-4b7a-9547-7dd4b539ba72)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### flemish-materials-decree-2011 p-0a10013468a3d2270fcb8979 (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§ 1. Het is verboden constructies zoals zonnepanelen, overzetdaken en reclamepanelen te bevestigen aan of over:
1° asbesthoudende dak- en gevelbekleding;
2° niet-asbesthoudende dak- en gevelbekleding als daarbij onderliggende asbesthoudende materialen beschadigd worden.
```

### flemish-materials-decree-2011 p-53edace37665231e73ef188a (cited by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§ 2. Het insluiten of bedekken van asbesthoudende materialen is alleen toegestaan als risicobeheersmaatregel of maatregel voor een veilig beheer. Het insluiten of bedekken is enkel toegelaten indien:
1° dit het risico bij de verwijdering van het asbesthoudende materiaal niet vergroot;
2° dit de verwijdering technisch niet bemoeilijkt;
3° het volume asbesthoudende afval bij verwijdering niet vergroot wordt, met uitzondering van een dunne laag aangebracht om het vrijkomen van asbestvezels uit het asbesthoudende materiaal te verhinderen.
In afwijking van het eerste lid is het verboden asbesthoudende dak- en gevelbekleding in te sluiten of te bedekken met andere materialen.
```

### flemish-materials-decree-2011 p-f2742eb930416eb13e0b2686 (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§1. Met behoud van de toepassing van artikel 33/14 beschikt de eigenaar van een toegankelijke constructie met risicobouwjaar uiterlijk op 31 december 2031 over een asbestinventarisattest en indien van toepassing een asbestinventarisattest gemeenschappelijk gebruikte delen.
In afwijking van het eerste lid, beschikt de vereniging van mede-eigenaars van een toegankelijke constructie met risicobouwjaar onder het stelsel van mede-eigendom over een afzonderlijk asbestinventarisattest voor de gemene delen uiterlijk op 31 december 2026.
Met het oog op de realisatie van de beleidsdoelstelling ‘Asbestveilig Vlaanderen 2040’ kan de Vlaamse Regering bepaalde categorieën of onderdelen van toegankelijke constructies met risicobouwjaar uitsluiten van de verplichting, vermeld in het eerste en het tweede lid, als het op basis van hun bouwtechnische karakteristieken niet redelijk of proportioneel is om onder de verplichting te vallen. De Vlaamse Regering kan een uitstel voor een duur van maximaal vier jaar verlenen voor de verplichting, vermeld in het eerste lid, voor bepaalde categorieën van toegankelijke constructies met risicobouwjaar na 1980. De Vlaamse Regering kan de verplichting tot het opstellen en de opmaak van een asbestinventaris om een asbestinventarisattest te bekomen, vermeld in het eerste en tweede lid verder uitwerken. De Vlaamse Regering kan richtlijnen bepalen voor gebouwen en gebouweenheden bij de opmaak van een asbestinventaris. De Vlaamse Regering kan een uitstel verlenen voor een duur van maximaal twee jaar voor de verplichting, vermeld in het tweede lid, voor toegankelijke constructies met risicobouwjaar waar minder dan vijftien woon- eenheden aanwezig zijn.
```

### flemish-materials-decree-2011 p-5c2da223b17177e19e138b40 (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§ 8. Vanaf 1 januari 2019 worden de bedragen, vermeld in paragraaf 1, 16°, 16° /1, 17° en 17° /1, en geïndexeerd overeenkomstig de bepalingen van paragraaf 5, met 4 euro per ton verminderd, meer bepaald in de gevallen dat de betreffende afvalstoffen per trein worden aangevoerd. Vanaf 1 januari 2023 wordt in dezelfde gevallen de heffing met 12 euro per ton verminderd. Het bedrag van 12 euro per ton word aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2022, basis 1996. Het bedrag wordt jaarlijks automatisch geïndexeerd op 1 januari van elk jaar.
```

### flemish-materials-decree-2011 p-ad1f9981b8ee2565b67030a9 (cited by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011 p-38fbca2c18b9de426f196c14 (cited by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;
6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-materials-decree-2011 p-32df2c1b2328b7b230b4999b (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
22° /1 niet-gevaarlijke afvalstof: een afvalstof die geen gevaarlijke afvalstof is;
23° nuttige toepassing : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
24° preventie : maatregelen die worden genomen voordat een stof of voorwerp afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van voorwerpen of de verlenging van de levensduur van voorwerpen;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid;
c) het gehalte aan schadelijke stoffen in materialen;
25° recyclage : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dat omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
25° /1 regeling voor uitgebreide producentenverantwoordelijkheid: een reeks maatregelen die de Vlaamse Regering conform artikel 21 vaststelt om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase in de levenscyclus van een product;
25° /2 stedelijk afval: gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakkingen, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, grofvuil, met inbegrip van matrassen en meubels, en gemengd afval en gescheiden ingezameld afval uit andere bronnen dan de voormelde bronnen als de aard en samenstelling van dat afval vergelijkbaar zijn met de aard en samenstelling van afval van huishoudens. Stedelijk afval omvat geen afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### flemish-materials-decree-2011 p-3a06740228cef90a730b76c8 (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§ 2. Voor de toepassing van afdeling 6 van hoofdstuk 3 wordt verstaan onder:
1° asbest: de vezelachtige silicaten actinoliet, amosiet, anthofylliet, chrysotiel, crocidoliet en tremoliet;
1° /1 asbestveilig: een toestand waarin bij normaal gebruik van de constructie geen blootstellingsrisico's kunnen ontstaan voor mens en milieu doordat:
a) men zich heeft ontdaan van:
1) alle eenvoudig bereikbare hechtgebonden asbesthoudende materialen met niet-laag risico;
2) alle eenvoudig bereikbare niet-hechtgebonden asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister met een laag risico;
3) alle dak- en gevelbekledingen, dakgoten, rookgaskanalen en hemelwaterafvoerkanalen bestaande uit asbestcement als ze zich aan de buitenzijde bevinden;
4) alle eenvoudig bereikbare asbesthoudende materialen die een afvalstof zijn, met uitzondering van uitgegraven of onuitgegraven steenslag, bodemen puinlagen;
5) alle eenvoudig bereikbare asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister, die werden ingesloten of bedekt als risicobeheersmaatregel als vermeld in artikel 33/1, § 2;
b) de resterende asbesthoudende materialen veilig worden beheerd;
1°/3 asbestinventarisattest: attest afgeleverd door de OVAM voor een toegankelijke constructie met risicobouwjaar na het uitvoeren van de asbestinventaris, vermeld in artikel 33/10;
1°/4 asbestinventarisattest gemene delen: afzonderlijk asbestinventarisattest voor de gemene delen bij mede-eigendom van een toegankelijke constructie met risicobouwjaar;
1°/5 asbestinventarisattest gemeenschappelijk gebruikte delen: afzonderlijk asbestinventarisattest bij splitsing van het attest van een toegankelijke constructie met risicobouwjaar die toebehoort aan één eigenaar voor de delen, die gemeenschappelijk gebruikt worden door verschillende gebruikers in de constructie;
2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder, met uitsluiting van de openbare ondergrondse infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie. Een constructie is een gebouw, een bouwwerk, een vaste inrichting, een verharding met uitzondering van steenslag, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
3° eenvoudig bereikbare asbesthoudende materialen: de asbesthoudende materialen die waar te nemen en weg te nemen zijn zonder de bouwkundige integriteit van een constructie of erfgoedkenmerken van een beschermd onroerend erfgoed aan te tasten binnen de normale beheers- en onderhoudscycli of een vergelijkbare stilstand bij industriële installaties. Asbesthoudende materialen die bedekt zijn door een ander materiaal, met uitzondering van een laag verf, coating, behang, kunststof of textiel, zijn niet eenvoudig bereikbaar, tenzij het bedekkend materiaal kan worden weggenomen zonder het bedekkende materiaal te beschadigen;
4° eigenaar: de volle of blote eigenaar. Wanneer het eigendomsrecht in onverdeeldheid is, wordt elk van de onverdeelde houders van dat recht hoofdelijk en ondeelbaar beschouwd als eigenaar;
4° /1 gebouweenheid: een in functioneel opzicht zelfstandige eenheid binnen een gebouw;
5° hechtgebonden asbesthoudende materialen: asbesthoudende materialen waarin de asbestvezels in oorsprong sterk gebonden zijn door een bindmiddel dat hoofdzakelijk bestaat uit cement, bitumen, mastiek, kunststof of lijm;
5° /1 laag risico: als op basis van de aard, de staat en het voorkomen van de asbesthoudende materialen het weinig waarschijnlijk is dat asbestvezels kunnen vrijkomen;
6° niet-hechtgebonden asbesthoudende materialen: alle asbesthoudende materialen die niet hechtgebonden zijn;
```

### flemish-materials-decree-2011 p-20488a47ae988cacdc628ca9 (cited by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
7° openbare, technische toegankelijke constructie met risicobouwjaar: een voor mensen toegankelijke constructie met risicobouwjaar die van openbaar nut is met hoofdzakelijk technische functie vervat onder kunstwerken en lijninfrastructuur en hun aanhorigheden;
8° overdracht: het onder levenden overdragen van een eigendomsrecht, het onder levenden vestigen of overdragen van een recht van vruchtgebruik, een erfpacht, een opstalrecht of een zakelijk recht van gebruik. Een onteigening en een erfenis worden niet beschouwd als een overdracht;
8° /1 risicobeheersmaatregel: een tijdelijke maatregel die erop gericht is om voor een asbesthoudend materiaal een laag risico te verkrijgen in afwachting van het wegnemen van het asbesthoudende materiaal;
9° toegankelijke constructie met risicobouwjaar: elke constructie met risicobouwjaar die mensen binnen kunnen betreden. Een constructie kan binnen betreden worden als ze minstens bestaat uit een dak dat gedragen wordt door constructie-elementen, en als een mens er normaal in kan staan of lopen;
10° publieke constructie met risicobouwjaar: elke constructie met risicobouwjaar die een publieke organisatie huisvest die aan een groot aantal personen overheidsdiensten verstrekken. Een publieke organisatie is een overheid, een parastatale, of een organisatie die publieke diensten aanbiedt die door een overheid worden verzorgd, uitbesteed of gesubsidieerd;
10° /1 veilig beheer: voor laag risico asbesthoudende materialen maatregelen nemen zodat ze deze status behouden en voor niet eenvoudig bereikbare materialen die een afvalstof zijn alle maatregelen nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken;
11° wooneenheid: een gebouweenheid die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren.
```

### flemish-materials-decree-2011 p-6f5bf045fae89160643411c2 (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§1. De Vlaamse Regering kan eisen dat een grondstofverklaring wordt afgeleverd die aantoont dat aan de voorwaarden en criteria, vermeld in artikel 36, 37 en 39, is voldaan.
De OVAM beslist over de aanvragen voor het afleveren van een grondstofverklaring.
De Vlaamse Regering kan nadere regels vaststellen voor de procedure voor het afleveren van een grondstofverklaring en de voorwaarden van een grondstofverklaring.
```

### flemish-vlarem-ii-1995 p-8a16eb178b88f5a202741afe (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART 5.16.9.2. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-6b334ae5b20e77d351934b0b (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.16. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels :
1° de nodige maatregelen worden getroffen om het morsen van vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang die dient voor het bevoorraden wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen.
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld en dat hoorbaar is voor de leverancier. Dit systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om aan deze bepaling te voldoen;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Dit systeem kan mechanisch of elektronisch zijn. Bij opslagplaatsen die deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen wordt in het voormelde overvulbeveiligingssysteem voorzien
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd.
Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel.
Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen
7° tijdens het vullen met gevaarlijke vloeistoffen van groep 1 worden maatregelen getroffen tot het afvoeren van statische elektriciteit; de elektrische verbinding tussen de tankwagen en de houder wordt tot stand gebracht alvorens de vuloperatie wordt aangevangen en mag slechts worden verbroken nadat de vulslang na het vullen is afgekoppeld;
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.2.8 en 5.17.4.2.9.
```

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-149f67a94539ff1cf9090106 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.3.20. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9f4f9d1c26069a75f657aa5c (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-vlarem-ii-1995 p-5afc6a8316345afa73777828 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-58f77494570b7ecff5f758a6 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§3. Voor houders zoals vermeld in paragraaf 1 voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5.000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectieysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders zoals vermeld in paragraaf 1 die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-c4cb2363e2a5488d89690daa (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-b060f0419df5983a00f32827 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.2.11, §2.
```

### flemish-vlarem-ii-1995 p-5d1b6525b1e1bc812229b220 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-642a4a98d289d9215498b0fa (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§6. In tankenparken met bestaande houders zoals vermeld in paragraaf 1 die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone, worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12.
```

### flemish-vlarem-ii-1995 p-5a4d8e12a56114b773aeb567 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-c62cb2d4d53722322bac7b4d (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.4.1.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-vlarem-ii-1995 p-c9a210e837452422877c7c3c (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-7e83b987aeafc0ebd7c0dbaf (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-86f57fe74be19f2c7f4a4ee3 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-dc4532a46ae34281904ad981 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.3.19. (vanaf 2026-12-06)
```

### flemish-vlarem-ii-1995 p-baad0e64b29a1faf9b81c653 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-ca8ab011699a36bf880a2977 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2004 | 1 januari 2006
```

### flemish-vlarem-ii-1995 p-7f7ede0f5794009c4d2c16de (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-547f0786e1f04932729c69b5 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-52813df46a95f22538307606 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de milieuvergunning.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-af163b94fc50ba387ec7901b (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-beec422cc8c8786bdc58e25e (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-789c88ce279f20c1e9b263e9 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§ 6. De kwantitatieve toestand van een grondwaterlichaam wordt bepaald door de criteria, vermeld in artikel 4 van bijlage 2.4.1.
De Vlaamse minister bevoegd voor leefmilieu stelt nadere regels vast voor de beoordeling van die criteria, zodat bepaald kan worden wanneer een grondwaterlichaam zich in een goede kwantitatieve toestand bevindt.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-97db46be26c67626b31370ac (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 270. (vanaf )
In artikel 5.17.3.20 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008,17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt het woord “indien” vervangen door het woord “nadat”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, worden de woorden “en gevuld met zand, schuim of een gelijkwaardig inert materiaal” opgeheven;
4° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen getroffen te worden voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en de voorkoming van bodem- en grondwaterverontreiniging.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2a14804b3619a73ff3d62660 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 271. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:
“Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen
Subafdeling 5.17.4.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8790c31227e274e9fea28466 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
Art. 5.17.4.1.1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen.
```

### flemish-vlarem-ii-annex-5-6-1-2015-06-01 p-57b2da3e437b926776f51365 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
Bijlage 5.6.1. Scheidingsafstanden voor de bovengrondse opslag van brandbare vloeistoffen
Werkwijze ter bepaling van de onderlinge scheidingsafstanden voor de opslag van brandbare vloeistoffen
Scheid producten die onderling gevaarlijk kunnen reageren
Voor het bepalen van de scheidingsafstand tussen brandbare vloeistoffen en gevaarlijke producten vormen de gevarenpictogrammen waardoor gevaarlijke producten gekenmerkt worden de basis. Hierbij is in elk geval met het volgende rekening te houden:
a) de opslag van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 moet gescheiden worden van brandbare vloeistoffen. Deze scheiding betekent een afzonderlijk lokaal tenzij op basis van een code van goede praktijk voor vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 andere situaties kunnen toegelaten worden;
b) als de scheidingsafstand gelijk is aan 0 m, mogen de betrokken producten samen in één compartiment opgeslagen worden;
c) bepaal van de betrokken gevaarlijke producten het gevarenpictogram dat voorrang heeft aan de hand van het etiket:
(pictogram: niet opgenomen)
d) Bepaal de scheidingsafstanden volgens onderstaande tabel aan de hand van het gevarenpictogram dat voorrang heeft
De opslag van brandbare vloeistoffen respecteert de scheidingsafstanden (uitgedrukt in meter) in onderstaande tabel:
Gevaarlijk product gekenmerkt door gevarenpictogram | Brandbare vloeistoffen
GHS03 | 5
GHS02 | 0
GHS06 | 2
GHS05 | 0
GHS08 | 2
GHS07 | 0
GHS09 | 0
Tank vloeibare inerte gassen (bv. N2, Ar, ...) | 3
Tank vloeibare zuurstof | 3
```

### flemish-vlarem-ii-annex-5-6-1-2015-06-01 p-ffabfb94dc3c853aa7b52606 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
Opslag van meer dan 3.000 l H2 in een batterij | 3
Limieten eigendom | 3
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-de7c8eefa9398b2695673cf0 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§1. Met behoud van de toepassing van verdere bepalingen, worden de nodige voorzorgsmaatregelen getroffen om te vermijden dat producten met elkaar in contact komen waarbij:
1° gevaarlijke chemische reacties kunnen plaatsvinden;
2° producten met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
3° producten samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-39b7291fbc8868f889b8e172 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§2. Als in de inrichting naast brandbare vloeistoffen ook gevaarlijke producten ingedeeld in rubriek 17 worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten volgens bijlage 5.6.1.
Deze compartimenten worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte.
```

### flemish-vlarem-ii-1995 p-3fed11238640e1d08f6acfd7 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§3. Ten opzichte van bovengrondse compartimenten voor de opslag van brandbare vloeistoffen en gevaarlijke producten worden minimale scheidingsafstanden gerespecteerd zoals vermeld in bijlage 5.6.1.
```

### flemish-vlarem-ii-1995 p-17d982d9f9ffcef5b6650671 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden tussen brandbare vloeistoffen en gevaarlijke producten onderling:
1° ofwel door toepassing van een code van goede praktijk aangaande scheidingsafstanden tussen gevaarlijke producten;
2° ofwel en inzonderheid steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige.
```

### flemish-vlarem-ii-1995 p-f1328fb63b2f550b740cbe3b (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§6. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn de scheidingsafstanden niet van toepassing op:
1° de producten opgeslagen in laboratoria;
2° de producten waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in rubriek 6.4.1;
3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting.
```

### flemish-vlarem-ii-1995 p-510ca9060287ff28d3f6c841 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§7. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of veiligheidsschermen, vermeld in bijlage 5.6.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-1995 p-6eb43c8135d96dc4eb594228 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§4. De afstanden, vermeld in paragraaf 3, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand, die horizontaal omheen dit scherm wordt gemeten, tussen het beschouwde compartiment en de elementen, vermeld in bijlage 5.6.1, minstens gelijk is aan de minimale scheidingsafstanden, vermeld in paragraaf 3.
Het veiligheidsscherm is ofwel van metselwerk met een dikte van ten minste 18 cm, ofwel van beton met een dikte van ten minste 10 cm, ofwel van enig ander materiaal met een zodanige dikte dat een equivalente brandweerstandscoëfficiënt verkregen wordt. Het scherm heeft een hoogte van minimaal 2 m en overschrijdt de maximale hoogte van de opgeslagen recipiënten of houders met minimaal 0,5 m.
```

### flemish-vlarem-ii-1995 p-8a40a1b7bbd188ce192e4be8 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§2. De niet-toegankelijke leidingen worden aangelegd in een met fijnkorrelig inert materiaal aangevulde greppel. Deze greppel is vloeistofdicht en helt af naar een vloeistofdichte opvangput.
Dit systeem mag vervangen worden door een alternatief systeem dat naar voorkoming van bodem- of grondwaterverontreiniging dezelfde waarborgen biedt als dit systeem. Het alternatief systeem dient te worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige. Dit attest wordt ter inzage gehouden van de toezichthouder. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-14ba36fcaf5dffc883f50f19 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 5.6.1.1.4. (vanaf 2017-02-23)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-981413ab8d99dbfcf43acfdd (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
aa) in rubriek 2.3.4 wordt het tweede lid vervangen door wat volgt:
“Uitzondering:
De volgende activiteiten zijn niet ingedeeld:
1. het verbranden van de hierna vernoemde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen;
2. het maken van vuur in open lucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990;
3. het maken van vuur in open lucht in natuurgebieden, als beheermaatregel, wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel;
4. de verbranding in open lucht van plantaardige afvalstoffen afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is;
5. het verbranden van droog onbehandeld hout bij het maken van een open vuur;
6. het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7. het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten;
8. het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen.”;
bb) in rubriek 2.3.4.1, g), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
cc) in rubriek 2.3.4.1, i), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
4° in de rubrieken 3.4 en 3.6.3 wordt tussen het eerste lid en punt 1° telkens een lid ingevoegd, dat luidt als volgt:
“opmerking: indien het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van titel II van het VLAREM, wordt voor deze parameter de rapportagegrens gehanteerd.”;
5° in rubriek 4.1.1 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:
a) in de hoofding wordt het woord “Brandstoffen” vervangen door de woorden “Brandstoffen en brandbare vloeistoffen”;
b) in rubriek 6.2 wordt de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” vervangen door de zinnen “De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.”;
c) er worden een rubriek 6.4 en 6.5 toegevoegd, die luiden als volgt:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dfcae8c1ac2cec15bba1487f (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
“
6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
2° | Meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | | A*
3° | Meer dan 5.000.000 l | 1 | | B | | | B*
6.5. | Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1.1. of 6.4., met maximaal 1 verdeelslang | 3
2° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1., 17.3.2.2. of 6.4., met maximaal 2 verdeelslangen waarmee uitsluitend eigen bedrijfsvoertuigen worden bevoorraad | 2
3° | Overige inrichtingen | 1 | | B | | | B
“;
7° in rubriek 9 worden de volgende wijzigingen aangebracht:
a) onder het opschrift “Dieren” worden de volgende zinnen toegevoegd:
“De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder “woongebied met landelijk karakter” de subcategorie van gebiedsaanduiding “gebied voor wonen en landbouw” verstaan.”;
b) de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” wordt telkens opgeheven;
c) in rubriek 9.4 worden de volgende wijzigingen aangebracht:
i) het opschrift wordt vervangen door wat volgt:
“Zoogdieren, andere dan vermeld onder de rubrieken 9.2.2°, a) en e), 9.6., 9.7., 9.8. en 9.9.”;
ii) in punt 3 wordt het woord “inheemse” telkens opgeheven en worden de woorden “paarden, koeien, runderen” vervangen door de woorden “paarden en runderachtigen”;
d) in rubriek 9.5 worden de volgende wijzigingen aangebracht:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9459217f05780092264fd9a3 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
i) het woord “inheemse” wordt opgeheven;
ii) aan rubriek 9.5 worden de volgende rijen toegevoegd:
“
| d) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel een intensieve pluimveehouderij met meer dan 40.000 plaatsen voor pluimvee | 1 | X | N | | J,R
| e) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel intensieve varkenshouderij met meer dan: 1° 2.000 plaatsen voor mestvarkens van meer dan 30 kg 2° 750 plaatsen voor zeugen | 1 | X | N | | J, R
”;
e) in rubriek 9.6 worden tussen het woord “rubrieken” en de bepaling “9.7” de woorden “9.2.2°, a) en e), en” ingevoegd;
f) in rubriek 9.7 wordt het woord “inheemse” opgeheven en worden tussen het woord “rubrieken” en de woorden “9.8 en 9.9” de woorden “9.2.2°, a), en e),” ingevoegd;
g) in rubriek 9.8 wordt het woord “Pelsdieren” vervangen door de woorden “Pelsdieren, andere dan deze vermeld onder rubrieken 9.2.2.2°, a) en e)”;
h) rubriek 9.10 wordt opgeheven;
8° in de rubriek 10.1.2°, a), 10.1.2°, b), 10.1.3°, a), 10.1.3°, b), 10.2.2°, a), 10.2.2°, b), 10.2.3°, a), 10.2.3°, b), 10.3.1° en 10.3.2°, wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
9° in de rubriek 11 worden de volgende wijzigingen aangebracht:
a) in de rubrieken 11.1.1°, a), 11.1.1°, b), en 11.2.1°, a), wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
b) in de rubriek 11.2.1°, b), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
10° in de rubriek 12.1 worden de volgende wijzigingen aangebracht:
a) in de eerste zin wordt de zinsnede “niet in rubrieken 20.1.5, 20.1.6 en 43.2” vervangen door de zinsnede “niet in rubrieken 20.1.5. en 20.1.6.”;
b) in de rubrieken 12.1.1°, a), en 12.1.1°, b), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
11° in de rubrieken 13.2.2°, a), 13.2.2°, b), 13.2.3°, a), 13.2.3°, b), en 13.3 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
12° in de rubriek 15.5 worden de volgende wijzigingen aangebracht:
a) tussen het opschrift “STANDAARDGARAGES EN CAROSSERIEBEDRIJVEN” en de woorden “Garages en/of carrosseriebedrijven die:” worden vanaf 1 juni 2015 de volgende zinnen ingevoegd:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f5edbf4cf09c958bc445c900 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
| 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
| 2. | […]
| 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 bij dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent. Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
| | 1° | tot en met 5 m3/h:
| | a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
| | b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
| | 2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
| | 3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
| 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
| | 1° | […]
| | 2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
| | 3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
| | 4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
| 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
| 6. 7. | […] een zelfstandige, geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer van de activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
”;
44° in rubriek 4.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
45° in rubriek 4.3, a), 3°, b), 3°, en c), 3°, wordt in kolom 6 de letter “P” opgeheven;
46° in rubriek 4.6, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M1”;
47° rubriek 5.1 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-77f544353ce16e665b9a8413 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
“
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
”;
48° rubriek 5.4 wordt opgeheven;
49° in rubriek 5.5 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
50° in rubriek 6.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
51° in rubriek 6.2, 1°, b) en 2°, b), wordt aan kolom 6 de code “M2” toegevoegd;
52° rubriek 6.3 wordt opgeheven;
53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
54° in de titel van rubriek 7 wordt de zinsnede “en 20.4” opgeheven;
55° rubriek 7.1 wordt vervangen door wat volgt:
“
7.1. | inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van: distillatie extractie solvatie menging met een jaarcapaciteit:
| 1° | tot en met 1000 ton | 3 | | | | B
| 2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
| 3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
”;
56° rubriek 7.2 tot en met 7.10 worden opgeheven;
57° in rubriek 7.11 wordt in kolom 6 de letter “P” telkens vervangen door de code “M1”;
58° rubriek 7.12 wordt opgeheven;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-808ae771f55caffc4c0af464 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
59° in rubriek 7.13, 1° tot en met 4°, wordt aan kolom 6 de code “M1” toegevoegd;
60° in rubriek 7.14 wordt aan kolom 6 de code “M1” toegevoegd;
61° in rubriek 9.1, 1. wordt aan kolom 6 de code “M2” toegevoegd;
62° in rubriek 9.3, 1, d), wordt in kolom 5 de letter “N” opgeheven;
63° in rubriek 9.4, 1, d), 1° en 2°, wordt in kolom 5 de letter “N” opgeheven;
64° in rubriek 9.5, d) 1° tot en met 3°, wordt in kolom 5 de letter “N” opgeheven;
65° in rubriek 10.1, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
66° in rubriek 10.2, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
67° rubriek 10.3 wordt opgeheven;
68° in rubriek 11.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
69° in rubriek 12.1.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
70° in rubriek 12.1.2, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
71° in rubriek 12.4, 3°, a) en b), wordt in kolom 6 de letter “E” vervangen door de code “M2”;
72° er wordt een rubriek 12.6 toegevoegd, die luidt als volgt:
“
12.6. | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
| 1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
| 2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
| 3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
”;
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-4cd47314-13d8-4643-877e-f1afcc2f9432, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-annex-5-6-1-clp-decree-2014-05-16-gazette p-3ba89b406123cce444dbd4d2 (cited by lk-4cd47314-13d8-4643-877e-f1afcc2f9432)

```text
BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE 75301
75302 BELGISCH STAATSBLAD — 24.09.2014 — MONITEUR BELGE
```

### pc124-cao-2026-07-02-rest-days p-4b8091147951353753ffdd62 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,
moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de
inhaalrustdagen vermelden op het bewijs van chômage complet C4 le nombre de jours de
volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2026-07-02-rest-days p-4ac674d93e127c7d50961746 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 9. § 1. De rustdagen bepaald bij de Article 9. § 1. Les jours de repos visés aux
artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat
arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité
dagelijkse forfaitaire vergoeding die gelijk is aan forfaitaire quotidienne égale à l'allocation de
de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation
aanvullende werkloosheidsuitkering die door complémentaire de chômage octroyée par
Constructiv wordt toegekend. Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-e2a944e169d37944f68e92c7 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv
Constructiv en wordt betaald door de et est payée par les organisations signataires de
organisaties die deze collectieve arbeids­ cette convention collective de travail et par
overeenkomst ondertekenen en door de l'Office patronal visé à l'article 12 des statuts de
Patronale Dienst bedoeld bij artikel 12 van de Constructiv, aux ouvriers qui, à la date du jour de
statuten van Constructiv, aan de arbeiders die repos, sont liés par un contrat de travail à un
op datum van de rustdag door een arbeids­ employeur visé à l'article 1er.
overeenkomst gebonden zijn aan een bij artikel 1
bedoelde werkgever.
```

### pc124-cao-2026-07-02-rest-days p-7bf155de1d511babb4a9e538 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une
op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se
zich situeren buiten de duurtijd van zijn situent en dehors de la durée de son contrat de
arbeidsovereenkomst, op voorwaarde dat hij travail, à condition qu'il ait été licencié, sauf
ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à
redenen, door een werkgever bedoeld bij l'article 1er dans les 60 jours précédant le début
artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en
begin van de hoofdperiode en dat hij nogvolledig chômage complet au début de la période
werkloos is bij het begin van de hoofdperiode. principale.
Het recht op een vergoeding in toepassing van Le droit à une indemnité en application de
vorig lid geldt vanaf de eerste rustdag van de l'alinéa précédent vaut à partir du premier jour
hoofdperiode tot en met de laatste rustdag de repos de la période principale jusqu'au
toegekend voor het kalenderjaar waarin de dernier jour de repos, inclus, octroyé pour
arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris
fin.
De hoofdperiode bedoeld in deze paragraaf La période principale visée par ce paragraphe
neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27
2027 en op 27 december 2028 in 2028. décembre 2028 en 2028.
```

### pc124-cao-2026-07-02-rest-days p-540370a5781371c6cb256050 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 4. Deze vergoeding wordt pro rata temporis § 4. Cette indemnité est octroyée pro rata
toegekend aan de arbeiders die verbonden zijn temporis aux ouvriers qui ont été liés par un
geweest voor een bepaalde tijd van minstens 3 contrat de travail à durée déterminée d'au moins
maanden en in volledige onvrijwillige 3 mois et qui sont en chômage involontaire
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 5
werkloosheid zijn tijdens de periode van de complet au moment de la période des jours de
rustdagen. repos.
```

### pc124-cao-2026-07-02-rest-days p-810de7150d9e4e2934dbbe79 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 5. Voordetoekenning van de vergoeding van de § 5. Pour l'octroi de l'indemnité des jours de
rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et
regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des
bedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités
Constructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels
qu'en cas de changement d'employeur, ainsi
de bijzondere gevallen, zoals bij wijziging van
que pour les intérimaires.
werkgever, en voor de uitzendkrachten.
Hoofdstuk 3 - Bijzondere bepalingen Chapitre 3 - Dispositions particulières
```

### pc124-cao-2026-07-02-rest-days p-1b77037521bf22e20af40105 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 10. De Patronale Dienst bedoeld bij Article 10. L'Office patronal visé à l'article 12
```

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 18. Indien de arbeider in de Article 18. Si au cours de la période de
referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs
tewerkgesteld, wordt er enkel overgegaan tot employeurs, la récupération se fait uniquement
terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu
overmatig gebruik van economische une utilisation excessive du chômage
werkloosheid geweest is voor de betrokken économique pour l'ouvrier concerné dans la
arbeider in de referteperiode. période de référence.
Er is een overmatig gebruik van economische Il y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent
resultaat van de volgende formule groter of gelijk lorsque le résultat de la formule suivante est
is aan 0,2185: égal ou supérieur à 0,2185 :
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 8
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :
berekend:
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal vergoede dagen € 60 x---------------------- —------------------------------ Nombre de jours indemnisés € 60 x —------- ---------------------- ------------- ----- —
Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-cao-2026-07-02-rest-days p-be7941f28631eaec1b8d4ceb (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 12. De opzeggingstermijn betekend door Article 12. Le préavis notifié par l'employeur est
de werkgever wordt geschorst tijdens de suspendu pendant les jours de repos octroyés
rustdagen die krachtens deze collectieve en vertu de cette convention collective de travail
arbeidsovereenkomst en het voormeld et de l'arrêté royal n° 213 précité :
koninklijk besluit nr. 213 worden toegekend:
In de periode van 24 december 2027 tot en Dans la période allant du 24 décembre 2027
met 7 januari 2028; jusqu'au 7 janvier 2028 ;
In de periode van 27 december 2028 tot en Dans la période allant du 27 décembre 2028
met 29 december 2028. jusqu'au 29 décembre 2028.
Hoofdstuk 4 — Strijd tegen de sociale Chapitre 4 — Lutte contre la fraude sociale
fraude
```

### pc124-cao-2026-07-02-rest-days p-5d019273b4502c41c5e01d68 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce
hoofdstuk: chapitre fixe :
1° Specifieke regels voor de berekening van de 1° Des règles spécifiques de calcul de
dagelijkse forfaitaire vergoeding voor de l'indemnité forfaitaire quotidienne pour les
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 6
arbeiders die tijdens de referteperiode ouvriers qui, pendant la période de
gedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage
werkloos werden gesteld bij gebrek aan werk temporaire pour manque de travail résultant
wegens economische oorzaken; des causes économiques pendant au moins
75 jours ;
2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant
forfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les
arbeiders tijdens de referteperiode ouvriers, pendant la période de référence,
gedurende tenminste 50 dagen tijdelijk ont été mis en chômage temporaire pour
werkloos werden gesteld bij gebrek aan werk manque de travail résultant des causes
wegens economische oorzaken. économiques pendant au moins 50 jours.
Afdeling 1 — Definities Section 1 - Définitions
```

### pc124-cao-2026-07-02-rest-days p-4d0dd4d632b9d618a503e4f4 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 14. Voor de toepassing van dit hoofdstuk Article 14. Pour l'application de ce chapitre, on
wordt verstaan onder: entend par:
1° Referteperiode: voor de pro rata berekening 1° Période de référence: pour le calcul au
van de vergoeding is de referteperiode, de prorata de l'indemnité, la période de
periode van 4 kwartalen die voorafgaat aan référence est la période de 4 trimestres qui
het kwartaal waarin de hoofdperiode van de précède le trimestre au cours duquel la
rustdagen een aanvang neemt. Voor de période principale des jours de repos
terugvordering bij de werkgever is de débute. Pour la récupération auprès de
referteperiode het kalenderjaar waarvoor de l'employeur, la période de référence est
rustdagen zijn toegekend; l'année calendrier pour laquelle les jours de
repos sont octroyés ;
2° Gepresteerde dagen: alle dagen die 2° Jours prestés : l'ensemble des jours
aangegeven zijn via de DmfA-aangifte déclarés via la déclaration DmfA diminué
verminderd met de rustdagen (code 12), de des jours de repos (code 12), des jours de
vakantiedagen (codes 2 en 3) en de dagen vacances (codes 2 et 3) et des jours de
economische werkloosheid (code 71); chômage économique (code 71);
3° Dagen economische werkloosheid: de 3° Jours de chômage économique: les jours
dagen die zijn aangegeven via de DmfA- qui sont déclarés via la déclaration DmfA
aangifte onder code 71; sous le code 71 ;
4° Baremiek dagbedrag: het dagbedrag dat 4° Montant journalier barémique : le montant
```

### pc124-cao-2026-07-02-rest-days p-28ca13532709006a4eee1ff3 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
volgens de barema's van Constructiv wordt journalier octroyé conformément aux
toegekend aan de arbeider die minder dan barèmes de Constructiv à l'ouvrier qui a
75 dagen economische werkloosheid kende connu moins de 75 jours de chômage
in de referteperiode; économique au cours de la période de
référence ;
5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant
rustdagen berekend volgens de formule journalier pour les jours de repos calculé
bepaald bij artikel l+l). selon la formule prévue par l'article 1+.
IG
Afdeling 2 — Berekeningsformule van de Section 2 — Formule de calcul de l'indemnité
vergoeding voor de rustdagen pour les jours de repos
```

### pc124-cao-2026-07-02-rest-days p-cc21ec9d2c481c6a4295132d (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 15. Als de arbeider tijdens de Article 15. Si l'ouvrier a été mis en chômage
referteperiode minstens 75 dagen economisch économique pendant au moins 75 jours au
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 7
werkloos werd gesteld, wordt hetdagbedragvan cours de la période de référence, le montant
de rustdagen pro rata berekend volgens de journalier des jours de repos est calculé au
volgende formule: prorata selon la formule suivante :
Gepresteerde dagen in referteperiode Jours prestés dans période de réf.
Baremiek dagbedrag x-------------------------------------------------------- Montant journalier barémique x -----------------------------------------------
229 229
Het pro rata dagbedrag kan niet lager zijn dan het Le montant journalier au prorata ne peut pas
bedrag van de werkloosheidsvergoeding die être inférieur au montant de l'indemnité de
wordt toegekend aan een werknemer met chômage qui est octroyée à un travailleur avec
gezinslast - code 59, dat geldig is op 1 oktober charge de famille - code 59, valable au 1er
van het jaar waarin de hoofdperiode van de octobre de l'année au cours de laquelle débute
rustdagen een aanvang neemt. Indien het la période principale des jours de repos. Si le
resultaat van de voormelde berekening kleiner is résultat du calcul précité est inférieur à ce
dan dit minimumbedrag, wordt een pro rata montant minimum, un montant journalier au
dagbedrag toegekend gelijk aan dit prorata égal à ce montant minimum est octroyé.
minimumbedrag.
Afdeling 3 - Terugvorderingsmodaliteiten van Section 3 - Modalités de récupération d'un
```

### pc124-cao-2026-07-02-rest-days p-3bd71be70e2db8797a71390b (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
een forfaitair bedrag bij de werkgevers montant forfaitaire auprès des employeurs
```

### pc124-cao-2026-07-02-rest-days p-cbe1b8ae40c4ec86349a2d3b (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 16. Indien de arbeider tijdens de Article 16. Si l'ouvrier a été mis en chômage
referteperiode ten minste 50 dagen économique pendant au moins 50 jours au
economische werkloosheid heeft gekend, cours de la période de référence, Constructiv
vordert Constructiv bij de werkgevers een récupère auprès des employeurs un montant
forfaitair bedrag van €60 terug voor elke rustdag forfaitaire de € 60 pour chaque jour de repos qui
waarvoor de arbeider de vergoeding heeft a donné lieu à l'octroi de l'indemnité visée par
ontvangen bedoeld bij de artikelen 9 en 13 van les articles 9 et 13 de cette convention collective
deze collectieve arbeidsovereenkomst. de travail.
```

### pc124-cao-2026-07-02-rest-days p-e8be9542b1ff959dc7b5a215 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 17. Indien de arbeider in de Article 17. Si au cours de la période de
referteperiode bij slechts één werkgever was référence, l'ouvrier a été occupé chez un seul
tewerkgesteld, wordt bij deze werkgever het employeur, le montant forfaitaire de € 60 est
forfaitaire bedrag van € 60 teruggevorderd voor récupéré auprès de cet employeur pour chaque
elke vergoede rustdag. jour de repos qui a donné lieu à l'octroi d'une
indemnité.
```

### economic-law-code-2013 p-27598813d5bf32fcd71fcd68 (context by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
Tekst
BOEK I. - Definities
Titel 1. [1 Algemene definities]1
----------
(1)<Ingevoegd bij W 2013-11-07/33, art. 2, 006; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 5)>
```

### economic-law-code-2013 p-098d024696723d298aad7a76 (cited by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
Art. I.1.[1 Behoudens andersluidende bepaling [3 ...]3, wordt voor de toepassing van dit Wetboek verstaan onder :
1� [3 onderneming : elk van volgende organisaties :
(a) iedere natuurlijke persoon die zelfstandig een beroepsactiviteit uitoefent;
(b) iedere rechtspersoon;
(c) iedere andere organisatie zonder rechtspersoonlijkheid.
Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :
(a) iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft en die ook in feite geen uitkeringen verricht aan haar leden of aan personen die een beslissende invloed uitoefenen op het beleid van de organisatie;
(b) iedere publiekrechtelijke rechtspersoon die geen goederen of diensten aanbiedt op een markt;
(c) de Federale Staat, de gewesten, de gemeenschappen, de provincies, de hulpverleningszones, de prezones, de Brusselse Agglomeratie, de gemeenten, de meergemeentezones, de binnengemeentelijke territoriale organen, de Franse Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie, de Gemeenschappelijke Gemeenschapscommissie en de openbare centra voor maatschappelijk welzijn;]3
2� consument : iedere natuurlijke persoon die handelt voor doeleinden die buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit vallen;
3� minister : de minister bevoegd voor Economie;
4� producten : goederen en diensten, onroerende goederen, rechten en verplichtingen;
5� dienst : elke prestatie verricht door een onderneming in het kader van haar professionele activiteit of in uitvoering van haar statutair doel;
6� goederen : de lichamelijke roerende zaken;
7� gedragscode : een overeenkomst of een aantal niet bij wettelijke, reglementaire of bestuursrechtelijke bepalingen voorgeschreven regels waarin wordt vastgesteld hoe ondernemingen die zich aan de code binden, zich moeten gedragen met betrekking tot een of meer handelspraktijken of bedrijfssectoren;
8� lidstaat : een lidstaat van de Europese Unie of in zoverre het akkoord over de Europese Economische Ruimte het voorziet, een Staat die dit akkoord heeft ondertekend;
9� werkdagen : het geheel van alle kalenderdagen met uitsluiting van de zondagen en wettelijke feestdagen. Als een termijn, uitgedrukt in werkdagen, op een zaterdag afloopt, wordt hij verlengd tot de eerstvolgende werkdag;
10� adres : een geografisch adres en, in voorkomend geval, het elektronisch adres;
11� elektronisch adres : een geheel van elektronische gegevens waarmee een persoon elektronisch kan gecontacteerd worden;
12� geografisch adres : het geheel van geografische gegevens omvattend, in voorkomend geval, het huisnummer, de straat, de postcode en de gemeente waar een persoon een vestiging heeft of gecontacteerd kan worden;
```

### economic-law-code-2013 p-27ceb1588b732a9e8f9eae5e (cited by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
13� FOD Economie : de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie;
[2 14� beoefenaar van een vrij beroep: elke onderneming wiers activiteit er hoofdzakelijk in bestaat om, op onafhankelijke wijze en onder eigen verantwoordelijkheid, intellectuele prestaties te verrichten waarvoor een voorafgaande opleiding en een permanente vorming is vereist en die onderworpen is aan een plichtenleer waarvan de naleving door of krachtens een door de wet aangeduide tuchtrechtelijke instelling kan worden afgedwongen;]2
[4 15� duurzame gegevensdrager: elk hulpmiddel dat een fysieke persoon of rechtspersoon in staat stelt om persoonlijk aan hem gerichte informatie op te slaan, op een wijze die deze informatie voor hem toegankelijk maakt voor toekomstig gebruik gedurende een tijdsduur die is afgestemd op het doel waarvoor de informatie kan dienen, en die een ongewijzigde reproductie van de opgeslagen informatie mogelijk maakt. Voor zover deze functionaliteiten bewaard worden, kunnen als duurzame gegevensdrager beschouwd worden het papier of, in een digitale omgeving, een e-mail ontvangen door de bestemmeling of een elektronisch document bewaard op een opslagapparaat of toegevoegd aan een e-mail ontvangen door de bestemmeling;]4
[5 16� omzet voor de ondernemingen die in toepassing van artikel III.85 een vereenvoudigde boekhouding voeren: het bedrag van de andere dan niet-recurrente ontvangsten;
17� balanstotaal voor de ondernemingen die in toepassing van artikel III.85 een vereenvoudigde boekhouding voeren: het grootste van de twee bedragen vermeld onder de bezittingen en de schulden.]5
[4 Wanneer de uitdrukking "duurzame gegevensdrager" voorkomt in een wettelijke of reglementaire bepaling, moet ervan worden uitgegaan dat het begrip gedefinieerd is overeenkomstig de definitie bedoeld in 15� van het eerste lid;]4
[7 18� persoonsgegevens: de persoonsgegevens zoals gedefinieerd in artikel 4, punt 1), van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.]7
[6 Het eerste lid, 1�, 4�, en 5�, is niet van toepassing op boek XI. Het eerste lid, 8�, is niet van toepassing op boek XI, titels 3 tot en met 8.]6]1
----------
(1)<Ingevoegd bij W 2013-11-07/33, art. 2, 006; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 5)>
(2)<W 2017-08-11/14, art. 65, 058; Inwerkingtreding : 01-05-2018>
(3)<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>
(4)<W 2018-09-20/14, art. 3, 067; Inwerkingtreding : 20-10-2018>
(5)<W 2019-03-23/06, art. 27, 070; Inwerkingtreding : 01-05-2019>
(6)<W 2018-07-08/06, art. 3, 061; Inwerkingtreding : 01-12-2020>
(7)<W 2022-05-08/01, art. 3, 107; Inwerkingtreding : 28-05-2022>
Titel 2. - Definities eigen aan bepaalde boeken
HOOFDSTUK 1. [1 Definities eigen aan boek III.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
```

### economic-law-code-2013 p-1efe7094e9cea2b38e9d4ca1 (context by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
Art. I.2.[1 Voor de toepassing van boek III gelden de volgende definities :
1� Kruispuntbank van Ondernemingen : register, opgericht binnen de FOD Economie, K.M.O., Middenstand en Energie, die belast is met de opdrachten bedoeld in artikel III.15;
2� bevoegde autoriteit : elke autoriteit of instantie die een toezichthoudende of regelgevende rol vervult ten aanzien van dienstenactiviteiten; met name de administratieve autoriteiten, met inbegrip van de rechtbanken die in die hoedanigheid optreden, de beroepsorden of andere professionele organen die in het kader van hun juridische autonomie de toegang tot de dienstenactiviteiten of de uitoefening ervan collectief regelen;
3� dienstverrichter : iedere natuurlijke persoon onderdaan van een lidstaat of rechtspersoon in de zin van artikel 54 van het VWEU, gevestigd in een lidstaat die een dienst aanbiedt of verricht;
4� vergunningstelsel : elke procedure die voor een dienstverrichter of voor een afnemer de verplichting inhoudt bij een bevoegde autoriteit stappen te ondernemen ter verkrijging van een formele of stilzwijgende beslissing over de toegang tot of de uitoefening van een dienstenactiviteit;
5� dienst : elke economische activiteit, anders dan in loondienst, die gewoonlijk tegen vergoeding geschiedt, bedoeld in artikel 57 van het VWEU;
6� vestiging : de daadwerkelijke uitoefening van een economische activiteit, zoals bedoeld in artikel 49 van het VWEU, door de dienstverrichter voor onbepaalde tijd en vanuit een duurzame infrastructuur van waaruit daadwerkelijk diensten worden verricht;
7� afnemer : iedere natuurlijke persoon die onderdaan is van een lidstaat of die rechten heeft die hem door communautaire besluiten zijn verleend, of iedere rechtspersoon in de zin van artikel 54 van het VWEU die in een lidstaat is gevestigd en, al dan niet voor beroepsdoeleinden, van een dienst gebruik maakt of wil maken;
8� gereglementeerd beroep : een beroepswerkzaamheid of een geheel van beroepswerkzaamheden waartoe de toegang of waarvan de uitoefening of ��n van de wijzen van uitoefening krachtens wettelijke of bestuursrechtelijke bepalingen direct of indirect afhankelijk wordt gesteld van het bezit van bepaalde beroepskwalificaties; met name het voeren van een beroepstitel die door wettelijke of bestuursrechtelijke bepalingen beperkt is tot personen die een specifieke beroepskwalificatie bezitten, geldt als een wijze van uitoefening;
9� [3 ...]3
10� [3 ...]3
11� [3 ...]3
12� vereiste : elke verplichting, verbodsbepaling, voorwaarde of beperking uit hoofde van de wet, het reglement of administratieve bepalingen of voortvloeiend uit de rechtspraak, de administratieve praktijk, de regels van beroepsorden of de collectieve regels van beroepsverenigingen of andere beroepsorganisaties, die deze in het kader van de hun toegekende juridische bevoegdheden hebben vastgesteld;
13� ondernemingsloket : de instelling die erkend is in uitvoering van boek III, titel 2, hoofdstuk 3 en belast is met taken van openbare dienst of van algemeen belang bedoeld in deze titel 2;
14� [3 ...]3
15� rechtspersonenregister : deelverzameling van de Kruispuntbank van Ondernemingen omvattende de gegevens van de in de Kruispuntbank van Ondernemingen geregistreerde rechtspersonen;
16� vestigingseenheid : een plaats die men geografisch gezien kan identificeren door een adres [4 in Belgi�]4, waar ten minste een activiteit van de [3 geregistreerde entiteit]3 wordt uitgeoefend of van waaruit de activiteit wordt uitgeoefend;]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2016-05-04/13, art. 12, 034; Inwerkingtreding : 01-06-2016>
```

### economic-law-code-2013 p-44f22471414006c03df69cd9 (cited by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
(3)<W 2018-04-15/14, art. 36, 059; Inwerkingtreding : 01-11-2018>
(4)<W 2024-02-09/19, art. 3, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-2782542af267046fd61f838d (context by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
Art. I.3. [1 Voor de toepassing van boek III, titel 1, gelden de volgende definities :
1� dwingende redenen van algemeen belang : redenen zoals in het bijzonder de openbare orde, de openbare veiligheid, de staatsveiligheid, de volksgezondheid, de handhaving van het financi�le evenwicht van het sociale zekerheidsstelsel, de bescherming van consumenten, afnemers van diensten en werknemers, de eerlijkheid van handelstransacties, de fraudebestrijding, de bescherming van het milieu en het stedelijke milieu, dierenwelzijn, de intellectuele eigendom, het behoud van het nationaal historisch en artistiek erfgoed en doelstellingen van het sociaal beleid en het cultuurbeleid;
2� beroepsaansprakelijkheidsverzekering : een door de dienstverrichter afgesloten verzekering ter dekking, jegens afnemers en, in voorkomend geval, derden, van zijn eventuele aansprakelijkheid in het geval van schade voortvloeiend uit de verrichting van de dienst;
3� arbeidsrecht : alle wettelijke, reglementaire of conventionele bepalingen betreffende de arbeids- en tewerkstellingsvoorwaarden met inbegrip van het welzijn van werknemers bij de uitvoering van hun werk en de daarmee gepaard gaande organisatorische structuren, alsook de controles en de sancties die daarop betrekking hebben en ook de relaties tussen de sociale partners, zoals het recht om collectieve arbeidsovereenkomsten te onderhandelen en deze te sluiten en toe te passen en het recht om te staken en vakbondsacties te voeren;
4� lidstaat van vestiging : de lidstaat op wiens grondgebied de betrokken dienstverrichter is gevestigd;
5� recht van sociale zekerheid : alle wets-, verordenings- en sectorale bepalingen betreffende de inning van de bijdragen en de organisatie en toekenning van de sociale uitkeringen waarop de sociaal verzekerden recht hebben en die tot doel hebben een al dan niet beroepsgebonden inkomen toe te kennen, te vervangen of aan te vullen, om ze te vrijwaren tegen de gevolgen van de sociale risico's die gedekt worden in de reglementeringen betreffende de verzekeringsplicht voor werknemers en zelfstandigen, geneeskundige verzorging en uitkeringen, arbeidsongevallen en beroepsziekten, pensioenen, gezinsbijslag, werkloosheid, jaarlijkse vakantie, tegemoetkomingen voor personen met een handicap;
6� federale co�rdinator : de natuurlijke persoon benoemd binnen de FOD Economie, om in het kader van de administratieve samenwerking, bepaald in de artikelen XV.35 tot XV.48, het aanspreekpunt te zijn tussen de Europese Commissie en de bevoegde autoriteiten bedoeld in artikel I.2, 2�.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
```

### vat-royal-decree-1-1992 p-8e340f117f31188450091c88 (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 13quater. [1 De in artikel 13ter, tweede lid, bedoelde belastingplichtige beschikt over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen overeenkomstig artikel 13ter, eerste lid.]1
----------
(1)<Ingevoegd bij KB 2025-07-08/02, art. 3, 054; Inwerkingtreding : 01-01-2026>
Hoofdstuk II. - De boekhouding.
```

### vat-royal-decree-1-1992 p-e01e5c7df24997a8d99795fe (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 14.§ 1. De belastingplichtigen moeten een aan de omvang van hun activiteiten aangepaste boekhouding voeren om de belasting over de toegevoegde waarde te kunnen toepassen en controleren.
(Voor de BTW-eenheid in de zin van artikel 4, § 2, van het Wetboek, dient ieder lid een dergelijke boekhouding te voeren wat zijn eigen activiteiten betreft.) <KB 2007-05-17/35, art. 10, 025; Inwerkingtreding : 01-04-2007>
§ 2. De boekhouding van de belastingplichtigen, behalve van degenen die uitsluitend handelingen verrichten bedoeld in artikel 8bis van het Wetboek, bevat inzonderheid de volgende boeken :
1° een boek voor inkomende facturen waarin zij aangaande de volgende verrichtingen de facturen en de stukken inschrijven met betrekking tot hun economische activiteit :
- de leveringen van goederen en de diensten;
- de invoeren;
- de intracommunautaire verwervingen van goederen;
- de handelingen bedoeld in de [1 artikelen 12, § 1, eerste lid, 3° en 4°, 19, §§ 2, eerste lid, 1° en 3, [4 ...]4 en 25quater]1 van het Wetboek;
- de te hunnen behoeve verrichte overdrachten bedoeld in artikel 11 van het Wetboek en de handelingen bedoeld in artikel 18, § 3, van het Wetboek;
- de handelingen bedoeld in artikel 10;
2° [1 een boek voor uitgaande facturen waarin zij de facturen, de stukken bedoeld in de artikelen 2, 3, 6 en 11 en die bedoeld in artikel 53, § 3, eerste lid, van het Wetboek inschrijven, evenals de ermee verband houdende verbeterende stukken;]1
3° ([2 een dagboek per bedrijfszetel waarin zij de ontvangsten inschrijven met betrekking tot de handelingen waarvoor zij niet verplicht zijn een factuur of het in artikel 53, § 3, eerste lid van het Wetboek bedoeld stuk uit te reiken en waarvoor zij geen factuur of niet dat stuk hebben uitgereikt.]2
Dit dagboek kan op papier worden gehouden in overeenstemming met de bepalingen van artikel 15, § 1, tweede en derde lid, of op elektronische wijze overeenkomstig de modaliteiten bepaald door [5 ...]5 de Minister van Financiën.
[5 Het gebruik door de belastingplichtigen van een elektronisch kasregister, dat op het einde van elke dagelijkse openingsperiode van elke verkoopinrichting een of meerdere financiële rapporten genereert, met systematische levering aan de klant van een kasticket, voor de digitale registratie van de handelingen uitgevoerd in de bedrijfszetel waarvoor geen factuur moet worden uitgereikt, wordt gelijkgesteld met het voor hun bedrijfszetel digitaal gehouden dagboek van ontvangsten. Het kasticket kan worden geleverd in elektronische of papieren vorm met uitzondering voor de handelingen waarvoor een kasticket door middel van een geregistreerd kassasysteem overeenkomstig artikel 21bis, § 1, eerste lid of een rekening of een ontvangstbewijs bij toepassing van artikel 22 aan de klant moeten worden afgeleverd. Voor deze handelingen moet het kasticket verplicht in papieren vorm worden afgeleverd.
De gegevens van de handelingen uitgevoerd in de bedrijfszetel die in het elektronische kasregister geregistreerd zullen worden, zijn enerzijds deze bedoeld in artikel 15, § 4 en anderzijds de volgende gegevens die in het kasticket opgenomen zijn:
a) de datum van de uitgave;
b) het volgnummer van minimum 4 en maximum 8 posities, genomen in een ononderbroken volgorde van nummers. Deze volgorde kan, volgens de administratieve en technische organisatie van de belastingplichtige gedefinieerd worden bij afzonderlijke kassa, bij een reeks van kassa's in dezelfde vestiging of voor al de kassa's bijeen in dezelfde vestiging;
c) de identificatie van de kassa en van de vestiging indien er meerdere zijn;
d) de referentie van het artikel, het aantal stuks per artikel en het totaalbedrag voor dit aantal stuks, rekening houdend met de geafficheerde prijs (inclusief btw);
e) de kortingen en de terugbetalingen;
```

### vat-royal-decree-1-1992 p-399ff3d2e901e953c78d07f0 (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
f) het verschuldigde totaalbedrag, inclusief btw, door de klant of, bij een terugbetaling, het saldo dat aan de klant moet worden betaald;
g) de laatste acht tekens van de digitale handtekening van de registratie gegenereerd door het beveiligingssysteem.
Een financieel rapport moet door het elektronische kasregister worden gegenereerd op het einde van elke dagelijkse openingsperiode van de verkoopinrichting per toegekende reeks volgnummers als bepaald in paragraaf 2, 3°, vierde lid, b), en minstens de volgende vermeldingen bevatten:
a) de identificatie van de op dit rapport betrekking hebbende kassa('s) en, als er verschillende verkoopinrichtingen zijn, de identificatie van de verkoopinrichting;
b) het precieze tijdstip (datum, uur, minuut) waarop het rapport wordt gegenereerd;
c) het volgnummer van het rapport, genomen uit een ononderbroken reeks;
d) de periode waarop het rapport betrekking heeft;
e) de som van de in paragraaf 2, 3°, vierde lid, d), bedoelde totaalbedragen;
f) het totaalbedrag van de kortingen en teruggegeven bedragen;
g) het totaalbedrag van de netto-omzet, btw inclusief;
h) in het geval de belastingplichtige geen gebruik maakt van de mogelijkheid die hem geboden wordt door artikel 15, § 4, vierde lid, en indien al de vereiste gegevens daartoe reeds berekend werden, een verdeling van het onder g) bedoelde totale bedrag, per afzonderlijk btw-tarief;
i) de laatste acht karakters van de digitale handtekening van de registratie van de laatste uitgevoerde handeling waarop dit verslag betrekking heeft.
De minister van Financiën bepaalt de modaliteiten met betrekking tot de bewaring, de integriteit van de inhoud van de kastickets bedoeld in paragraaf 2, 3°, vierde lid, alsook de modaliteiten van de bewaring van de financiële rapporten bedoeld in paragraaf 2, 3°, vijfde lid.]5
[5 Het dagboek van ontvangsten met betrekking tot de in de bedrijfszetel verrichte handelingen, alsook de verantwoordingsstukken bedoeld in artikel 15, § 2, die erop betrekking hebben met inbegrip van, in voorkomend geval, de in artikel 22 bedoelde dubbels van de rekeningen of van de ontvangstbewijzen of het kasregister bedoeld in paragraaf 2, 3°, derde lid, dienen zich op die bedrijfszetel te bevinden tot het verstrijken van de derde maand volgend op die waarin het genoemd dagboek van ontvangsten werd afgesloten. Indien het dagboek van ontvangsten op elektronische wijze wordt gehouden, dient het binnen voornoemde periode elektronisch toegankelijk te zijn op de bedrijfszetel. Indien een elektronisch kasregister wordt gebruikt, moet dit gedurende bovengenoemde periode op de bedrijfszetel elektronisch toegankelijk zijn.]5
De belastingplichtigen die over meerdere bedrijfszetels beschikken moeten bovendien een centralisatiedagboek bijhouden waarin zij op het einde van elke aangifteperiode, per tarief, het totaalbedrag van de ontvangsten inschrijven van dat tijdvak, ingeschreven in de verschillende dagboeken van ontvangsten. Dit centralisatiedagboek kan op papier worden gehouden in overeenstemming met de bepalingen van artikel 15, § 1, tweede en derde lid, of door middel van geïnformatiseerde systemen overeenkomstig de modaliteiten bepaald door [5 ...]5 de Minister van Financiën.) <KB 2007-01-31/31, art. 1, 023; Inwerkingtreding : 07-02-2007>
§ 3. [3 In afwijking van paragraaf 2, 3°, zijn de belastingplichtigen die genieten van de forfaitaire regeling van artikel 56 van het Wetboek ervan ontheven het bedoelde dagboek te houden.]3
§ 4. [6 De in artikel 56ter van het Wetboek bedoelde belastingplichtigen zijn ervan ontheven de in paragraaf 2, 1° en 2°, bedoelde boeken te houden, wanneer zij de facturen en de stukken of, in voorkomend geval, de dubbels van de door deze bepalingen beoogde facturen en stukken, bewaren volgens een ononderbroken reeks volgnummers die zij eraan toekennen bij hun ontvangst, hun uitreiking of het opmaken ervan, en wanneer zij het in paragraaf 5 bedoelde boek houden.]6
§ 5. [1 In afwijking van § 2 moeten de belastingplichtigen die uitsluitend handelingen verrichten vrijgesteld van de belasting krachtens artikel 44 van het Wetboek waarvoor zij geen recht op aftrek hebben en de belastingplichtigen die van de in artikel 57 van het Wetboek beoogde landbouwregeling genieten, een boek houden waarin zij de facturen en de stukken met betrekking tot hun activiteit inschrijven die de handelingen vaststellen waarvoor zij overeenkomstig artikel 51, §§ 1, 2°, en 2, eerste lid, 1° en 2°, van het Wetboek de belasting verschuldigd zijn, alsook de facturen en de stukken bedoeld in artikel 5, § 2, van het koninklijk besluit nr. 31 met betrekking tot de toepassingsmodaliteiten van de belasting over de toegevoegde waarde ten aanzien van de handelingen verricht door in het buitenland gevestigde belastingplichtigen.]1
§ 6. De niet-belastingplichtige rechtspersonen moeten het boek bedoeld in § 5 houden.
----------
```

### vat-royal-decree-1-1992 p-14927676543e80804e3e7051 (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
(1)<KB 2009-12-09/10, art. 5, 027; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-12-19/03, art. 19, 033; Inwerkingtreding : 01-01-2013>
(3)<KB 2014-11-27/03, art. 1, 038; Inwerkingtreding : 01-04-2014>
(4)<KB 2015-12-18/13, art. 8, 042; Inwerkingtreding : 07-01-2016>
(5)<KB 2022-12-13/02, art. 1, 050; Inwerkingtreding : 01-01-2023>
(6)<KB 2024-12-15/05, art. 4, 052; Inwerkingtreding : 01-01-2025>
```

### vat-royal-decree-1-1992 p-6737430bf320608acbe5bc5b (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 15.§ 1. [1 De boeken gehouden in papieren vorm die deel uitmaken van de boekhouding vormen, ieder naargelang zijn oogmerk, een doorlopende reeks; uiterlijk op het tijdstip van gebruik worden zij geïdentificeerd door de precisering van dit oogmerk, hun plaats in deze reeks, de naam of de maatschappelijke benaming van de belastingplichtige, van het lid van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek of van de niet-belastingplichtige rechtspersoon en zijn in artikel 50 van het Wetboek bedoelde btw-identificatienummer. De boeken gehouden door middel van een elektronisch systeem worden geïdentificeerd door de naam of de maatschappelijke benaming van de belastingplichtige, van het lid van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek of van de niet-belastingplichtige rechtspersoon en zijn in artikel 50 van het Wetboek bedoelde btw-identificatienummer.]1
[1 De boeken bedoeld in artikel 14, gehouden in papieren vorm, mogen worden bijgehouden op losse bladen, met uitzondering van het dagboek van ontvangsten en het centralisatieboek bedoeld in paragraaf 2, 3°, van dit artikel. De losse bladen moeten genummerd worden uiterlijk op het tijdstip waarop deze bladen in gebruik worden genomen.]1
(De bladen van het dagboek van ontvangsten en van het centralisatieboek bedoeld in artikel 14, § 2, 3°, [1 gehouden in papieren vorm,]1 moeten genummerd worden uiterlijk op het tijdstip waarop die boeken in gebruik worden genomen.) <KB 2002-02-06/31, art. 3, 017; Inwerkingtreding : 01-04-2002>
(Het dagboek van ontvangsten dient de handelingen op te nemen verricht tijdens een periode van twaalf maanden.) <KB 2002-02-06/31, art. 3, 017; Inwerkingtreding : 01-04-2002>
§ 2. De inschrijvingen met betrekking tot de boekhouding moeten zijn gesteund op verantwoording en die gedateerd zijn en waarvan, naargelang het geval, een origineel exemplaar of een dubbel dient te worden bewaard.
[1 In geval van de toepassing van artikel 14, § 2, 3°, derde lid, zullen de kastickets geregistreerd in het elektronisch kasregister deze verantwoordingsstukken vormen.]1
De inschrijvingen in de boeken [1 gehouden in papieren vorm]1 worden zonder uitstel, in volgorde van de data, zonder enig wit vlak noch leemte verricht; in geval van verbetering moet de oorspronkelijke inschrijving leesbaar blijven; de totalen van elk blad worden overgedragen bovenaan op het volgend blad.
§ 3. De inschrijvingen in de [1 in het artikel 14, § 2, 1° en 2° en §§ 5 en 6]1, bedoelde boeken moeten inzonderheid bestaan uit :
a) het volgnummer toegekend aan de factuur of aan het stuk;
b) de datum van de factuur of van het stuk;
c) de naam of de maatschappelijke benaming van de medecontractant;
d) per factuur of per stuk en, indien nodig per tarief, de maatstaf van heffing en het bedrag van de overeenkomstige belasting;
e) de prijs van de handeling wanneer deze niet belastbaar is;
(f) een uitsplitsing met het oog op het invullen van de (in de artikelen 53, § 1, eerste lid, 2°), en 53ter, 1°, van het Wetboek bedoelde aangiften, evenals op het einde van elke aangifteperiode, per rooster van de aangifte, het totaalbedrag van de periode(;) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002> <KB 2004-02-16/31, art. 12, 021; Inwerkingtreding : 01-01-2004>
(g) (...)) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> ( Opgeheven) <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002>
§ 4. (Per bedrijfszetel wordt het totale bedrag van de dagontvangsten van dag tot dag ingeschreven in het dagboek van ontvangsten [1 of wordt dagelijks geregistreerd door het gebruik van het elektronisch kasregister bedoeld in artikel 14, § 2, 3°, derde lid]1.) <KB 2002-02-06/31, art. 4, 017; Inwerkingtreding : 01-04-2002>
Een afzonderlijke inschrijving met vermelding van de aard van de verkochte goederen is evenwel noodzakelijk voor de ontvangsten die voortkomen van de levering van goederen waarvan de prijs, per in de handel gebruikelijke eenheid, meer bedraagt dan ([2 500 euro]2), belasting over de toegevoegde waarde inbegrepen. <KB 2000-07-20/63, art. 3, 011; Inwerkingtreding : 01-01-2002>
De in het [1 tweede]1 lid bedoelde afzonderlijke inschrijving mag worden vervangen door een dagelijkse globale inschrijving wanneer de verantwoordingsstukken die moeten worden opgesteld, benevens de ontvangst, de aard van de verkochte goederen nauwkeurig vermelden.
Wanneer de ontvangsten onderworpen zijn aan verschillende tarieven, worden ze per tarief ingeschreven. In de gevallen en onder de voorwaarden die zij bepalen, kan door [1 ...]1 de Minister van Financiën nochtans van dit voorschrift worden afgeweken door toe te staan dat de ontvangsten worden ingeschreven zonder onderscheid te maken naargelang het belastingtarief en dat aangepaste methodes worden aangewend voor het uitsplitsen van deze ontvangsten per tarief.
(Bovendien worden op het einde van elke aangifteperiode, per tarief, het totaalbedrag van de maatstaf van heffing en van de overeenkomstige belasting met betrekking tot de periode, (...) (naargelang het geval in het enige dagboek van ontvangsten of in het centralisatieboek) ingeschreven.) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002> <KB 2002-02-06/31, art. 4, 017; Inwerkingtreding : 01-04-2002>
```

### vat-royal-decree-2025-12-17 p-6c510f4c04550cba373b9b51 (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 16. In artikel 9, § 1, eerste lid, van hetzelfde besluit, wordt de bepaling onder 5° vervangen als volgt:
"5° een vermelding dat de om niet verstrekte goederen beantwoorden aan één van de in artikel 7, 2°, bedoelde voorwaarden;".
HOOFDSTUK 7. - Technische wijzigingen in de nationale regelgeving
```

### vat-royal-decree-2025-12-17 p-da5c6d5516a64edb8065d836 (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 17. In artikel 14, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 13 december 2022, wordt de inleidende zin vervangen als volgt:
"De boekhouding van de belastingplichtigen, behalve van degenen die uitsluitend in artikel 8 en 8bis van het Wetboek bedoelde handelingen verrichten, bevat ten minste de volgende registers:".
```

### vat-royal-decree-2025-12-17 p-c47ed7a6ab82fd96c92b251e (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Art. 18. In artikel 17, § 3, van hetzelfde besluit, hersteld bij het koninklijk besluit van 29 september 2024, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" telkens vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decree-2025-12-17 p-39a95f95d8c2e9065d30d211 (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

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
Dossiernummer : 2025121706
Naar boven
Naar boven
```

### vat-royal-decree-2025-12-17 p-764c6c3b3c9ace797186c718 (cited by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Titel
2025009888
17 DECEMBER 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 31 december 2025
Nummer: 2025009888
bladzijde: 99208
Dossiernummer: 2025-12-17/06
Inwerkingtreding : 10 januari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969122905 1970031203 1970091501 1973062603 1987003130 1992003823 1992003826 1992003830 1994003760 2012003213 2018015734 2020041182 2024011567 2025005169 1969121005
```

### vat-royal-decree-2025-12-17 p-1806d8d4486f191da8e1c44a (context by lk-644cebcc-c752-4eec-85fc-0829830115bf)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### pc124-cao-2023-06-26-training-employment p-7c4916a697ae1524159d220e (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. Werkgevers die nog betalingen verschuldigd § 2. Les employeurs qui sont débiteurs envers
zijn aan Constructiv, met inbegrip van het stelsel Constructiv, en ce compris le régime des timbres
van de getrouwheids- en weerverletzegels, worden fidélité et intempéries, sont exclus de l'application
uitgesloten van de toepassing van deze sectorale de ce système sectoriel. Le Comité de gestion
regeling. Het in artikel 23 van de statuten van prévu à l'article 23 des statuts de Constructiv
Constructiv bedoelde Beheerscomité staat de autorise le paiement de l'intervention sectorielle
betaling van de sectorale tussenkomst toe aan aux employeurs qui, devenus débiteurs envers
werkgevers die, nadat ze bedragen verschuldigd Constructiv, ont régularisé leur situation.
waren aan Constructiv, hun situatie geregulariseerd
hebben.
Hoofdstuk 6. Gemeenschappelijke Chapitre 6. Dispositions communes
bepalingen
Artikel57. Constructiv is belast met de organisatie Article 57. Constructiv est chargé de
van en de controle op de toepassing van de door l'organisation et du contrôle de l'application des
deze titel georganiseerde opleidingsstelsels. régimes de formation organisés par ce titre.
Artikel58. Het Beheerscomité bedoeld in artikel 23 Article 58. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivantes:
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
```

### pc124-cao-2023-06-26-training-employment p-4896ce0289f032161d25194e (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
tijdscategorieën aan de opleidingen; salariales et de toutes les catégories d'âge aux
formations;
• de VCA-opleidingen; • les formations VCA;
• een actieprogramma voor het volgende jaar. • un programme d'action pour l'année suivante.
Artikel59. Indien de werkgever de kosten heeft Article 59. Si, à l'occasion de l'obtention d'un
betaald voor het behalen van een certificaat van certificat de compétences acquises ou d'une
verworven competenties of VCA-attest, dient de attestation VCA, le coût de ce certificat ou de cette
arbeider deze kosten terug te betalen indien hij attestation a été pris en charge par l'employeur,
tijdens het jaar na het behalen van het certificaat of l'ouvrier est tenu de rembourser ce coût si, dans
attest de onderneming vrijwillig verlaat of ontslagen l'année à compter à partir de l'obtention de ce
wordt wegens dringende redenen. certificat ou de cette attestation, il quitte
volontairement l'entreprise ou est licencié pour
motif grave.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 21
```

### pc124-cao-2023-06-26-training-employment p-ce8d444012dc6704ab7a7acd (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 60. Op het ogenblik dat de arbeider een Article 60. Au moment où l'ouvrier suit une
opleiding volgt, kan een scholingsbeding bij de formation, une clause d'écolage peut être ajoutée
arbeidsovereenkomst worden gevoegd overeen- au contrat de travail conformément à l'article 22bis
komstig artikel 22bis in de wet op de dans la loi du 3 juillet 1978 sur les contrats de
arbeidsovereenkomsten van 3 juli 1978. travail.
Titel IV - Aanvullende stelsels en Titre IV. Régimes et mesures
maatregelen ter bevordering van de complémentaires de promotion de
tewerkstelling l'emploi
Hoofdstuk 1. Ontwikkeling van specifieke Chapitre 1er• Développement de
opleidingsprogramma's programmes spécifiques de formation
Afdeling 1. De opleiding van ongeschoolde Section 1. Formation des travailleurs non quali-
arbeiders fiés
```

### pc124-cao-2023-06-26-training-employment p-1674c477262a19cf2ed8a9d4 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 61. Constructiv stelt specifieke Article 61. Constructiv établit des modules
opleidingsmodules op die afgestemd zijn op de spécifiques de formation adaptés aux ouvriers des
arbeiders van de in artikel 1 bedoelde entreprises visées à l'article 1er qui ne disposent
ondernemingen die geen enkele d'aucune qualification professionnelle.
beroepsbekwaamheid hebben.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv spreekt zich uit over de statuts de Constructiv se prononce sur la nature et
aard en de duur van deze bij lid 1 bedoelde la durée des modules spécifiques visées à
specifieke modules. l'alinéa 1er.
Afdeling 2. De tewerkstellings- of opleidings- Section 2. Les primes à l'emploi ou à la forma-
premies tion
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People (BOP) de Constructiv Building on People (BOP),
is paritair samengesteld uit vertegenwoordigers van composé, de manière paritaire, de représentants
de patronale en syndicale organisaties van de des organisations patronales et syndicales du
bouwsector. Het spant zich over het algemeen in secteur de la construction s'efforce de manière
om: générale:
" bouwopleidingen te bevorderen; " de promouvoir la formation dans les métiers
de la construction;
" de beroepsoriëntatie van met name de " de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
le secteur de la construction;
" de bijzonderheden van de plaatselijke " d'analyser les particularités du marché local
arbeidsmarkt te analyseren en er de lessen uit du travail et d'en tirer les enseignements pour
te trekken voor de volbrenging van de l'accomplissement de l'action générale de
algemene promotieactie. promotion.
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te L’lle-d’Yeu, 12 augustus 2024. Donné à L’lle-d’Yeu, le 12 aoù̂t 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst Organisation des régimes de formation et d’emploi (Convention
geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)
TITEL I. — Algemene bepalingen TITRE I. — Dispositions générales
HOOFDSTUK I. — Toepassingsgebied, referenties en definities CHAPITRE Ier. — Champ d’application, références et définitions
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-29cb04cc16e9964cbf6c29ff (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 58. Het beheerscomité bedoeld in artikel 23 van de statuten van Art. 58. Le comité de gestion prévu à l’article 23 des statuts de
Constructiv stelt jaarlijks een evaluatieverslag op met de volgende Constructiv établira un rapport d’évaluation annuel qui contiendra les
gegevens : données suivantes :
- de deelname van alle looncategorieën en leeftijdscategorieën aan de - la participation de toutes les catégories salariales et de toutes les
opleidingen; catégories d’âge aux formations;
- de VCA-opleidingen; - les formations VCA;
- een actieprogramma voor het volgende jaar. - un programme d’action pour l’année suivante.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-c2b02aba753f12e84d37f0ee (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 59. Indien de werkgever de kosten heeft betaald voor het Art. 59. Si, à l’occasion de l’obtention d’un certificat de compétences
behalen van een certificaat van verworven competenties of VCA-attest, acquises ou d’une attestation VCA, le coût de ce certificat ou de cette
dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar attestation a été pris en charge par l’employeur, l’ouvrier est tenu de
na het behalen van het certificaat of attest de onderneming vrijwillig rembourser ce coût si, dans l’année à compter à partir de l’obtention de
verlaat of ontslagen wordt wegens dringende redenen. ce certificat ou de cette attestation, il quitte volontairement l’entreprise
ou est licencié pour motif grave.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-68b43383ad0fca03262c0083 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 60. Op het ogenblik dat de arbeider een opleiding volgt, kan Art. 60. Au moment où l’ouvrier suit une formation, une clause
een scholingsbeding bij de arbeidsovereenkomst worden gevoegd d’écolage peut être ajoutée au contrat de travail conformément à
overeenkomstig artikel 22bis in de wet op de arbeidsovereenkomsten l’article 22bis dans la loi du 3 juillet 1978 sur les contrats de travail.
van 3 juli 1978.
TITEL IV. — Aanvullende stelsels en maatregelen ter bevordering TITRE IV. — Régimes et mesures complémentaires de promotion
van de tewerkstelling de l’emploi
HOOFDSTUK I. — Ontwikkeling van specifieke opleidingsprogramma’s CHAPITRE Ier. — Développement de programmes spécifiques de formation
Afdeling 1. — De opleiding van ongeschoolde arbeiders Section 1re. — Formation des travailleurs non qualifiés
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2022-05-12-basic-safety p-0fa0685116ca1e8053f0f133 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
veiligheidscoördinator verplicht is sécurité est obligatoire
```

### pc124-cao-2022-05-12-basic-safety p-ad9afc4f96ab8250a964f87c (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 4. Overeenkomstig de bepalingen die staan Article 4. Conformément aux dispositions prévues
in de Codex Welzijn op het werk en het koninklijk par le Code du bien-être au travail et l'arrêté royal
besluit van 25 januari 2001 betreffende de tijdelijke du 25 janvier 2001 sur les chantiers temporaires et
en mobiele bouwplaatsen moeten op mobile, sur les chantiers où un coordinateur de
bouwplaatsen waar een veiligheidscoördinator sécurité est obligatoire, les ouvriers des
verplicht is alle arbeiders van de bedrijven bedoeld entreprises visées à l'article 1er de cette convention
bij artikel 1 van deze collectieve collective doivent avoir suivi une formation de base
arbeidsovereenkomst een basisopleiding VCA of VCA ou une formation équivalente répondant aux
een gelijkwaardige opleiding gevolgd hebben die conditions fixées par l'article 3 de cette convention
voldoet aan de voorwaarden gesteld bij artikel 3 dans un centre de formation agréé par le Comité
van deze overeenkomst in een opleidingscentrum de gestion visé à l'article 23 des statuts de
dat erkend is door het Beheerscomité bedoeld bij Constructiv.
```

### pc124-cao-2022-05-12-basic-safety p-a6fae2eced797018dbc5cbf3 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
artikel 23 van de statuten van Constructiv.
Afdeling 3. Andere bouwplaatsen waarvoor een Section 3. Autres chantiers pour lesquels un
veiligheidscoördinator nÎet verplicht is coordinateur de sécurité n'est pas obligatoire
```

### civil-code-book-7-act-2026 p-cb9be3cbb3472dff2c998ac4 (context by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 7.2.43. Conformiteit van een huisdier
Om te beantwoorden aan wat het contract bepaalt en aan wat de consument redelijkerwijze kan verwachten, moet het huisdier, onverminderd de toepassing van artikel 7.2.42:
1° de kwaliteiten en andere kenmerken bezitten die voor diezelfde soort huisdieren normaal zijn en die de consument redelijkerwijze kan verwachten, gelet op de leeftijd, het geslacht, het ras en de herkomst van het huisdier, waaronder de afwezigheid van infectieziektes en aangeboren afwijkingen en, in voorkomend geval, de aanwezigheid van de door of krachtens de wet vereiste vaccinaties; en
2° geleverd worden met instructies met betrekking tot eventuele verdere vaccinaties, de leefruimte, voeding en verzorging van het huisdier.
Ieder gebrek dat het gevolg is van verkeerde instructies, verstrekt door de onderneming, met betrekking tot verdere vaccinaties, de leefruimte, voeding en verzorging van het huisdier wordt als een conformiteitsgebrek beschouwd.
```

### civil-code-book-7-act-2026 p-183a071167ff456aafeff449 (cited by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 7.2.44. Conformiteit van een goed met digitale elementen of van een digitaal product
§ 1. Opdat een goed met digitale elementen of een digitaal product zou beantwoorden aan wat het contract bepaalt en aan wat de consument redelijkerwijze kan verwachten, is, onverminderd artikel 7.2.42, vereist dat:
1° het digitale product wordt verstrekt in de meest recente versie die ten tijde van de contractsluiting beschikbaar was, tenzij partijen anders overeenkomen; en
2° updates en daarmee verbonden informatie worden verstrekt overeenkomstig paragraaf 2.
§ 2. De onderneming zorgt ervoor dat de updates die nodig zijn om het goed met digitale elementen of het digitale product conform te houden, aan de consument worden gemeld en geleverd, gedurende de periode:
1° die werd overeengekomen wanneer het contract de continue levering van het digitale product omvat, zonder dat deze periode bij een goed met digitale elementen minder dan twee jaar vanaf de levering bedraagt; of
2° in andere gevallen, die de consument redelijkerwijze kan verwachten.
Wanneer de consument de updates die de onderneming verstrekt, niet binnen een redelijke termijn installeert, is de onderneming niet aansprakelijk voor een conformiteitsgebrek dat het uitsluitend gevolg is van de niet-installatie van de desbetreffende update, mits:
1° de onderneming de consument in kennis heeft gesteld van de beschikbaarheid van de update en de gevolgen als de consument die niet installeert; en
2° het niet of verkeerd installeren door de consument niet te wijten was aan tekortkomingen in de installatie-instructies die aan de consument werden verstrekt.
```

### civil-code-book-7-act-2026 p-4081275645d80e1c3931ac91 (context by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 7.2.45. Publieke verklaringen
De conformiteit van het consumptiegoed, huisdier of digitale product aan wat de consument redelijkerwijze kan verwachten, wordt beoordeeld rekening houdend met onder meer publieke verklaringen gedaan door of voor rekening van de onderneming, de producent of elke andere persoon in de contractketen, in het bijzonder in reclameboodschappen of aanduidingen op de etikettering of op de verpakking van producten van hetzelfde type.
De onderneming is weliswaar niet gebonden door de publieke verklaringen als zij bewijst dat:
1° zij van deze verklaringen geen kennis had en zij er redelijkerwijze geen kennis van kon hebben;
2° deze verklaringen op het ogenblik van de contractsluiting waren rechtgezet op dezelfde of op vergelijkbare wijze als waarop ze waren afgelegd; of
3° deze verklaringen de beslissing tot aankoop van het consumptiegoed, huisdier of digitale product niet hebben kunnen beïnvloeden.
```

### civil-code-book-7-act-2026 p-a8d3302465ad0bd53eeb65d0 (cited by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 7.2.38. Definities
Voor de toepassing van deze afdeling wordt verstaan onder:
1° consumptiegoed: elk roerend lichamelijk goed, met uitzondering van:
a) huisdieren; en
b) water, gas en elektriciteit die niet gereed zijn gemaakt voor verkoop in een beperkt volume of in een bepaalde hoeveelheid;
2° goed met digitale elementen: elk consumptiegoed waarin een digitaal product is geïntegreerd ongeacht of dit product wordt geleverd door de verkoper of een derde, of dat met een dergelijk digitaal product onderling verbonden is, op zodanige wijze dat het ontbreken van het digitale product ertoe zou leiden dat het goed zijn functies niet kan vervullen;
3° digitaal product: digitale inhoud of digitale dienst;
4° digitale inhoud: gegevens die in digitale vorm worden geproduceerd en geleverd;
5° digitale dienst: een dienst die de consument in staat stelt gegevens in digitale vorm te creëren, te verwerken of op te slaan, of toegang tot die gegevens te krijgen, of een dienst die de mogelijkheid biedt tot het delen van gegevens in digitale vorm die door de consument of door andere gebruikers van die dienst worden geüpload of gecreëerd of die elke andere interactie met deze gegevens mogelijk maakt;
6° huisdier: ieder dier, al dan niet bij de contractsluiting geboren, dat niet bestemd is voor menselijke consumptie noch dient als aas of dierenvoer;
7° contract tot levering van een digitaal product: een contract waarbij door een onderneming aan een consument een digitaal product ter beschikking wordt gesteld tegen een prijs in geld of tegen persoonsgegevens, tenzij de onderneming deze uitsluitend verwerkt om het digitale product te leveren of te voldoen aan de wettelijke vereisten waaraan zij onderworpen is en die gegevens niet voor andere doeleinden verwerkt;
8° digitale omgeving: hardware, software en iedere netwerkverbinding die de consument gebruikt om toegang te krijgen tot of gebruik te maken van een digitaal product;
9° integratie: het koppelen van een digitaal product aan de onderdelen van de digitale omgeving van de consument en het verwerken daarvan in die omgeving, zodat het digitale product overeenkomstig de conformiteitsvereisten bepaald in de artikelen 7.2.42 tot 7.2.49 kan worden gebruikt;
10° duurzame gegevensdrager: ieder hulpmiddel dat de consument of de onderneming in staat stelt om persoonlijk aan hem gerichte informatie op te slaan op een wijze die deze informatie toegankelijk maakt voor toekomstig gebruik gedurende een periode die past bij het doel waarvoor de informatie is bestemd, en die een ongewijzigde weergave van de opgeslagen informatie mogelijk maakt; en
11° producent: iedere fabrikant van een goed, iedere invoerder van een goed naar de Europese Unie, of iedere andere persoon die zich als producent voordoet door zijn naam, handelsmerk of enig ander onderscheidend teken op het goed aan te brengen.
```

### civil-code-book-7-act-2026 p-a5640cb7f37f664b9a0f6970 (cited by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 7.2.39. Toepassingsgebied
§ 1. Deze afdeling is van toepassing op:
1° de verkoop van een consumptiegoed door een onderneming aan een consument;
2° de verkoop van een huisdier door een onderneming aan een consument; en
3° het contract tot levering van een digitaal product door een onderneming aan een consument.
§ 2. De bepalingen van deze afdeling met betrekking tot de verkoop van een consumptiegoed zijn ook van toepassing op:
1° de levering van een te vervaardigen of voort te brengen consumptiegoed al dan niet volgens de specificaties van degene die ze bestelt; en
2° de levering van een digitaal product dat is geïntegreerd in of onderling verbonden is met een goed met digitale elementen, en dat wordt meegeleverd met dit goed met digitale elementen op grond van een koopcontract, ongeacht of het digitaal product wordt geleverd door de onderneming of een derde.
Bij twijfel of de levering van een verwerkt of het onderling verbonden digitaal product deel uitmaakt van het koopcontract, wordt het digitale product vermoed onder het koopcontract te vallen.
§ 3. De regels van deze afdeling met betrekking tot de levering van een digitaal product zijn ook van toepassing op de verkoop van een materiële gegevensdrager die uitsluitend dient als drager van digitale inhoud.
§ 4. Wanneer een contract zowel de levering van een digitaal product als elementen van andere diensten of goederen omvat, zijn de regels van deze afdeling met betrekking tot digitale producten alleen van toepassing op de elementen van het contract die betrekking hebben op het digitaal product.
§ 5. Deze afdeling is van toepassing gedurende de vrijwaringstermijnen bepaald in artikel 7.2.50.
Na het verstrijken van de vrijwaringstermijnen bepaald in artikel 7.2.50, behoudt de consument zijn rechten tegenover de onderneming op basis van de gemeenrechtelijke vrijwaring voor conformiteit bedoeld in de artikelen 7.2.30 tot 7.2.37, onverminderd een eventuele commerciële garantie als bedoeld in de artikelen 7.2.63 tot 7.2.69.
```

### civil-code-book-7-act-2026 p-91183db713c34dbf3392c9a9 (cited by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 7.2.40. Uitsluitingen eigen aan de levering van een digitaal product
De regels met betrekking tot het contract tot levering van een digitaal product zijn niet van toepassing op contracten met betrekking tot:
1° het verstrekken van andere diensten dan digitale diensten, ongeacht of de ondernemer digitale formaten of middelen gebruikt om het resultaat van de dienst te behalen of aan de consument te leveren of door te geven;
2° elektronische communicatiediensten, met uitzondering van nummeronafhankelijke interpersoonlijke communicatiediensten als bedoeld in artikel 2, 5/4°, van de wet van 13 juni 2005 betreffende de elektronische communicatie;
3° gezondheidsdiensten die gezondheidswerkers aan patiënten verstrekken om de gezondheidstoestand van deze laatsten te beoordelen, te behouden of te herstellen, waaronder het voorschrijven, het verstrekken en het leveren van geneesmiddelen en medische hulpmiddelen;
4° kansspelen in de zin van artikel 2, eerste lid, 1°, van de wet van 7 mei 1999 op de kansspelen, de weddenschappen, de kansspelinrichtingen en de bescherming van de spelers die elektronisch worden aangeboden of met andere communicatietechnologieën en op individueel verzoek van een afnemer van zulke diensten;
5° financiële diensten als bedoeld in artikel I.8, 18°, van het Wetboek van economisch recht;
6° software die de onderneming aanbiedt op basis van een vrije en open licentie waarvoor de consument geen prijs betaalt en wanneer de onderneming de persoonsgegevens die de consument verstrekt alleen verwerkt om de beveiliging, compatibiliteit of interoperabiliteit van die specifieke software te verbeteren;
7° de levering van digitale inhoud waarbij de digitale inhoud aan het grote publiek beschikbaar wordt gesteld op een andere wijze dan via het overbrengen van signalen als onderdeel van een optreden of evenement, zoals digitale filmvertoningen; en
8° de levering van digitale inhoud door overheidsorganen overeenkomstig de wet van 4 mei 2016 inzake open data en het hergebruik van overheidsinformatie.
```

### civil-code-book-7-act-2026 p-c828c2b1535ab4194a1e0fea (cited by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 7.2.41. Statuut
Deze afdeling is van dwingend recht ten voordele van de consument.
Onderafdeling 2. Conformiteitsbegrip
```

### civil-code-book-7-act-2026 p-da7fc77a3b434ca983db4573 (cited by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 7.2.42. Conformiteit
§ 1. De onderneming levert een conform consumptiegoed, huisdier of digitaal product overeenkomstig artikel 7.2.30.
§ 2. Het consumptiegoed, huisdier of digitale product beantwoordt aan wat het contract bepaalt wanneer het:
1° beschikt over de overeengekomen kwantitatieve en kwalitatieve kenmerken; en
2° geschikt is voor het overeengekomen gebruik.
§ 3. Tenzij anders overeengekomen, beantwoordt het consumptiegoed, huisdier of digitale product aan wat de consument redelijkerwijze kan verwachten wanneer het:
1° beschikt over de gebruikelijke kwalitatieve en kwantitatieve kenmerken die een consument redelijkerwijze kan verwachten gelet op zijn aard, zijn redelijke levensduur en de publieke verklaringen gemaakt overeenkomstig artikel 7.2.45; en
2° geschikt is voor de doeleinden waarvoor een consumptiegoed, huisdier of digitaal product van hetzelfde type gewoonlijk wordt gebruikt.
De onderneming kan maar afwijken van wat een consument redelijkerwijze op het vlak van conformiteit kan verwachten, als zij bij de contractsluiting uitdrukkelijk aan de consument kennis van die afwijking geeft en de consument die afwijking uitdrukkelijk en afzonderlijk aanvaardt.
```

### civil-code-book-7-act-2026 p-ec46c4ae949e511c298c3bf4 (context by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 7.2.37. Statuut
Bij de verkoop door een onderneming aan een consument is deze afdeling van dwingend recht ten voordele van de consument.
Afdeling 4. Specifieke vrijwaring voor conformiteit bij bepaalde consumentencontracten
Onderafdeling 1. Algemene bepalingen
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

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
Dossiernummer : 2026072212
Naar boven
Naar boven
```

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Titel
2026005775
22 JULI 2026. - Wet tot invoeging van boek 7 "Bijzondere contracten" in het Burgerlijk Wetboek en tot wijziging van de boeken 1, 5, 8 en 9 van hetzelfde Wetboek en diverse andere wetten (Inwerkingtreding: 01-09-2027)
Bron: Justitie
Publicatie: 23 september 2026
Nummer: 2026005775
bladzijde: 51210
Dossiernummer: 2026-07-22/12
Inwerkingtreding : 1 september 2027
Deze tekst heeft de volgende teksten gewijzigd:
1971070904 2017030353 2019012168 2019013002 1804032154 1804032155 2019A12168 2022A32057 2022A32058 2025A05089 2019A12565 1804032150 2019A40586
```

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-6c9be111-b7c4-4fc6-a755-5e139e5b68ef, lk-b073b329-69d9-41dc-a7f6-7f1c3f5ee024)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### economic-law-code-2013 p-05bc11984b259793d642925f (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.69. [1 � 1. Voor het verstrijken van de herroepingstermijn stelt de consument de onderneming op de hoogte van zijn beslissing de overeenkomst te herroepen. Daartoe kan de consument :
1� gebruikmaken van het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek, of
2� een andere ondubbelzinnige verklaring afgeven waarin hij verklaart de overeenkomst te herroepen.
� 2. De consument heeft zijn herroepingsrecht binnen de in artikel VI.67, � 2, en artikel VI.68, bedoelde herroepingstermijn uitgeoefend indien de consument de mededeling betreffende de uitoefening van het herroepingsrecht verzendt voordat deze termijn is verstreken.
� 3. De onderneming kan, naast de in paragraaf 1 bedoelde mogelijkheden, de consument de mogelijkheid bieden om het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek, of een andere ondubbelzinnige verklaring op de website van de onderneming elektronisch in te vullen en toe te zenden. In deze gevallen deelt de onderneming de consument onverwijld en op een duurzame gegevensdrager de bevestiging van de ontvangst van de herroeping mee.
� 4. De bewijslast ten aanzien van de uitoefening van het herroepingsrecht overeenkomstig dit artikel ligt bij de consument.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-726448d68da9af4d4b143b3c (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.70.[1 � 1. De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval veertien dagen na de dag waarop ze wordt ge�nformeerd van de beslissing van de consument om de overeenkomst overeenkomstig artikel VI.69 te herroepen.
De onderneming verricht de terugbetaling als bedoeld in het eerste lid onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt, tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd en met dien verstande dat de consument als gevolg van zulke terugbetaling geen kosten mag hebben.
� 2. Onverminderd paragraaf 1 wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming geboden goedkoopste standaardlevering heeft gekozen.
� 3. Behoudens wanneer de onderneming heeft aangeboden zelf de goederen af te halen, mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat hij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt.]1
[2 � 4. Met betrekking tot de persoonsgegevens van de consument voldoet de onderneming aan de verplichtingen uit hoofde van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.
� 5. De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die is verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst, behalve wanneer die inhoud:
1� geen nut heeft buiten de context van de door de onderneming geleverde digitale inhoud of digitale dienst;
2� enkel verband houdt met de activiteit van de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
� 6. Behalve in de in paragraaf 5, 1�, 2� of 3� bedoelde situaties maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die was verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst.
� 7. De consument heeft het recht die digitale inhoud kosteloos, binnen een redelijke termijn, en in een gangbaar en machinaal leesbaar gegevensformaat op te vragen, zonder belemmeringen van de onderneming.
� 8. In geval van herroeping van de overeenkomst kan de onderneming elk verder gebruik van de digitale inhoud of de digitale dienst door de consument beletten, met name door de digitale inhoud of digitale dienst ontoegankelijk te maken voor de consument of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd paragraaf 6.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 26, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-92adad804eed7cc165cff70c (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.71.[1 � 1. Onverwijld en in elk geval binnen 14 dagen na de dag waarop hij zijn beslissing om de overeenkomst te herroepen overeenkomstig artikel VI.69 aan de onderneming heeft meegedeeld, zendt de consument de goederen terug of overhandigt die aan de onderneming of aan een persoon die door de onderneming gemachtigd is om de goederen in ontvangst te nemen, tenzij de onderneming aangeboden heeft de goederen zelf af te halen. De termijn is in acht genomen wanneer de consument de goederen terugstuurt voordat de termijn van 14 dagen is verstreken.
De consument draagt alleen de directe kosten van het terugzenden van de goederen, tenzij de onderneming ermee instemt deze kosten te dragen of de onderneming heeft nagelaten de consument mee te delen dat deze laatste de kosten moet dragen.
Wat buiten verkoopruimten gesloten overeenkomsten betreft, haalt de onderneming, indien de goederen bij de consument thuis zijn geleverd bij het sluiten van de overeenkomst, deze op eigen kosten af indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden.
� 2. De consument is alleen aansprakelijk voor de waardevermindering van de goederen die het gevolg is van het behandelen van de goederen dat verder gaat dan nodig was om de aard, de kenmerken en de werking van de goederen vast te stellen. De consument is in geen geval aansprakelijk voor waardevermindering van de goederen wanneer de onderneming heeft nagelaten om overeenkomstig artikel VI.64, � 1, 7�, informatie over het herroepingsrecht te verstrekken.
� 3. Indien een consument het herroepingsrecht uitoefent nadat hij een uitdrukkelijk verzoek overeenkomstig artikel VI.65, � 2, tweede lid, heeft gedaan, betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd op het moment dat de consument de onderneming ervan in kennis heeft gesteld dat hij zijn herroepingsrecht uitoefent, vergeleken met de volledige uitoefening van de overeenkomst. Het evenredige bedrag dat de consument aan de onderneming moet betalen wordt berekend op grondslag van de totale prijs zoals vastgelegd in de overeenkomst. Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde.
� 4. De consument draagt geen kosten voor :
1� de uitvoering van diensten, of de levering van water, gas of elektriciteit, wanneer deze niet in beperkte volumes of in een bepaalde hoeveelheid gereed voor verkoop zijn gemaakt, of van stadsverwarming, die geheel of ten dele tijdens de herroepingstermijn zijn verleend, indien :
a) de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.64, � 1, 7� en 9� te verstrekken, of
b) de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.65, � 2, tweede lid, of
2� de volledige of gedeeltelijke levering van digitale inhoud die niet op een materi�le drager is geleverd, indien :
a) de consument er van te voren niet uitdrukkelijk mee heeft ingestemd dat de uitvoering kan beginnen v��r het einde van de in artikel VI.67 bedoelde periode van 14 dagen,
b) de consument niet heeft erkend zijn recht op herroeping te verliezen bij het verlenen van zijn toestemming, of
c) de onderneming heeft niet voldaan aan de verplichtingen van artikel VI.65, � 2.
� 5. Tenzij anders bepaald in artikel VI.70, � 2, en in dit artikel, kan de consument in geen enkel opzicht aansprakelijk worden gesteld ingevolge de uitoefening van zijn herroepingsrecht.]1
[2 � 6. In het geval van herroeping van de overeenkomst onthoudt de consument zich van het gebruik van de digitale inhoud of de digitale dienst, en van de terbeschikkingstelling daarvan aan derden.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 27, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-9705091efaebe8b9f3f9b9b6 (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.72.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om :
1� de buiten verkoopruimten gesloten overeenkomst uit te voeren, of
2� de buiten verkoopruimte overeenkomst te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. Onverminderd [2 artikel VII.92]2, stelt de uitoefening door de consument van zijn herroepingsrecht voor een buiten verkoopruimten gesloten overeenkomst overeenkomstig de artikelen VI.67 tot en met VI.71, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.70, � 2 en artikel VI.71.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 7, 065; Inwerkingtreding : 15-09-2018>
```

### economic-law-code-2013 p-8e598df035314ef254f43f61 (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.73.[1 De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor :
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest; en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.65, � 2;]3
14� de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1573eae39ef6933e42bf803b (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
[3 20� indien van toepassing, dat de prijs is gepersonaliseerd op basis van geautomatiseerde besluitvorming;]3
[4 21� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in paragraaf 1/1 bedoelde geharmoniseerde etiket;
22� voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of de aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;
23� desgevallend, de repareerbaarheidsscore voor de goederen;
24� indien de bepaling onder 23� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen.]4
[4 � 1/1. De vorm en de inhoud van de in paragraaf 1, 11�, bedoelde geharmoniseerde kennisgeving en van het in paragraaf 1, 21�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]4
� 2. Bij een openbare veiling, kan de in paragraaf 1, onder 2�, 3� en 4�, bedoelde informatie vervangen worden door de overeenkomstige gegevens van de ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen.
� 3. De in paragraaf 1, onder 7�, 8� en 9�, bedoelde informatie kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in het model opgenomen als bijlage 1 bij dit boek. De onderneming die deze instructies correct ingevuld aan de consument heeft verstrekt, heeft voldaan aan de informatievoorschriften vastgelegd in paragraaf 1, onder 7�, 8� en 9�.
� 4. De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de buiten verkoopruimten gesloten overeenkomst en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen.
� 5. Indien de onderneming niet voldaan heeft aan de informatievoorschriften betreffende extra lasten en andere kosten zoals bedoeld in paragraaf 1, 5�, of betreffende de kosten van het terugzenden van de goederen zoals bedoeld in paragraaf 1, 8�, draagt de consument deze lasten of kosten niet.
� 6. De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming.
� 7. De Koning kan, wat de overeenkomsten betreft waarbij de consument uitdrukkelijk om de diensten bij de onderneming heeft verzocht met het oog op het verrichten van herstellings- of onderhoudswerken, waarvoor de onderneming en de consument hun contractuele verplichtingen onmiddellijk nakomen en het door de consument te betalen bedrag niet meer dan 200 euro bedraagt, vrijstellingen vaststellen op de in paragraaf 1 bedoelde informatieverplichting.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(3)<W 2022-05-08/01, art. 23, 107; Inwerkingtreding : 28-05-2022>
(4)<W 2026-07-22/06, art. 10, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-19a6cad51a92b5b1c757de61 (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.65.[1 � 1. De onderneming verstrekt de in artikel VI.64, � 1, genoemde informatie aan de consument op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager. Die informatie wordt verstrekt in een leesbare vorm en in een duidelijke en begrijpelijke taal.
� 2. De onderneming verstrekt de consument een kopie van de ondertekende overeenkomst of de bevestiging van de overeenkomst op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager, desgevallend met inbegrip van de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.73, 13�.
[2 Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit, die niet zijn gereed voor verkoop gemaakt in een beperkt volume of in een bepaalde hoeveelheid, of van stadsverwarming aanvangt tijdens de in artikel VI.67, � 2 bedoelde herroepingstermijn, en de overeenkomst voor de consument een betalingsverplichting inhoudt, vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt op een duurzame gegevensdrager en verzoekt de onderneming de consument ook te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken.]2]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 24, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-eb21379f0360e6394b80a747 (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.66.[4 � 1.]4 [1 Vallen niet onder de toepassing van dit hoofdstuk:
1� de verkopen van voedingsmiddelen, dranken of andere goederen die bestemd zijn voor dagelijkse huishoudelijke consumptie en die fysiek door een onderneming op basis van frequente en regelmatige rondes bij de woon- of verblijfplaats, dan wel arbeidsplaats van de consument worden afgeleverd;
2� de verzekeringsovereenkomsten;
3� de verkopen georganiseerd in het raam van manifestaties zonder handelskarakter en met een uitsluitend menslievend doel, onder de voorwaarden bepaald in uitvoering van de wet van 25 juni 1993 betreffende de uitoefening van ambulante activiteiten en de organisatie van openbare markten, en voor zover de verkoopsom 50 euro niet overschrijdt. De Koning kan dit bedrag aanpassen voor zover het 50 euro niet overschrijdt;
4� [3 de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek.]3]1
[4 � 2. In het kader van ongevraagde bezoeken door een onderneming bij de consument thuis of van excursies die worden georganiseerd door een onderneming met als doel of gevolg producten te promoten bij of te verkopen aan consumenten, teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen, kan de Koning, bij een in Ministerraad overlegd besluit, voor de sectoren die Hij aanwijst, maatregelen nemen teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadpleegt de minister de bijzondere raadgevende commissie Verbruik en de Hoge Raad voor de Zelfstandigen en de kmo.]4
[5 � 3. In het kader van de delegatie bepaald in paragraaf 2 kan de Koning de verplichting vastleggen voor de ondernemingen om een formulier te gebruiken waarmee de consumenten kunnen aangeven niet langer door de ondernemingen gecontacteerd te willen worden via huisbezoeken. Dit formulier bevat de volgende elementen:
1� de categorie�n van personen van wie de persoonsgegevens het voorwerp kunnen uitmaken van de verwerking, namelijk de consumenten getroffen door het ongevraagd huisbezoek;
2� de categorie�n van persoonsgegevens die worden verwerkt door de verwerkingsverantwoordelijken bedoeld in het tweede lid, namelijk de contactgegevens en identificatiegegevens van de consumenten;
3� de personen met toegang tot de gegevens die worden verwerkt via beveiligde communicatiemiddelen, namelijk hoogstens de onderneming die een overeenkomst wenst af te sluiten met de consument en alle natuurlijke en rechtspersonen die handelen voor rekening van die onderneming. De personen bedoeld in het eerste lid, 3�, zijn elk verantwoordelijk voor de verwerkingen die zij doen. De verwerking en de opslag van de persoonsgegevens mag niet langer duren dan drie jaar.]5
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 24, 021; Inwerkingtreding : 01-04-2015>
(3)<W 2016-04-22/01, art. 36, 038; Inwerkingtreding : 01-12-2016>
(4)<W 2022-05-08/01, art. 25, 107; Inwerkingtreding : 28-05-2022>
(5)<W 2023-11-05/07, art. 12, 123; Inwerkingtreding : 21-12-2023>
```

### economic-law-code-2013 p-1ec90dd67be181151bc14ea9 (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
(2)<W 2014-04-02/21, art. 7, 014; Inwerkingtreding : 31-05-2014>
(3)<W 2022-05-08/01, art. 28, 107; Inwerkingtreding : 28-05-2022>
```

### flemish-vlarem-ii-1995 p-dc719c6bfb40c75903eb283e (cited by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
ART. 5.12.0.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 12 van de indelingslijst.
De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI).
```

### flemish-vlarem-ii-1995 p-9736552cc34ff0af1e12946b (cited by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
ART. 5.12.0.2. (vanaf 2022-12-12)
Transformatoren en shuntreactoren
```

### flemish-vlarem-ii-1995 p-3321800c21df08a9860a0152 (cited by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
§ 1. Onverminderd de bepalingen van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, worden met betrekking tot de transformatoren en shuntreactoren de volgende voorschriften nageleefd:
1° transformatoren die polychloorbifenylen (PCB's) of polychloorterfenylen (PCT's) bevatten, zoals askareltransfor-matoren, zijn verboden;
2° de transformatoren en shuntreactoren zijn beschermd tegen het binnendringen van regenwater of grondwater;
3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:
a) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;
b) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme waarbij ze niet geblokkeerd mogen worden in open stand;
4° de nodige maatregelen zijn getroffen om bodem- en grondwaterverontreiniging te voorkomen; daartoe wordt onder de transformatoren en shuntreactoren een vloeistofdichte inkuiping voorzien die bij lek de diëlektrische vloeistof opvangt. Wanneer het gaat om een bestaande transformator dient voormelde inkuiping aangebracht bij een eerste vernieuwing, wijziging, vervanging of verplaatsing van de transformator.
De verplichting, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn.
```

### flemish-vlarem-ii-1995 p-45df23815e2ad8b4fc5a0050 (context by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
§2. De verbodsbepaling, vermeld in §1, 1°, is alleen niet van toepassing op pcb's of pct's bevattende transformatoren die conform artikel 5.2.8.5, §2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, verder mogen worden gebruikt. Met behoud van de toepassing van de voorschriften vermeld in paragraaf 1, worden met betrekking tot deze pcb's of pct's bevattende transformatoren bijkomend de volgende voorwaarden nageleefd:
1° de transformatoren worden uitsluitend opgesteld in de openlucht of in een brandvrij lokaal dat daarvoor bestemd is. In dat lokaal worden geen transformatoren opgesteld die geen pcb's of pct's bevatten, tenzij in een brandweerstandbiedende scheiding tussen de verschillende transformatoren met een brandwerendheid EI1 30 is voorzien. Op de buitenwand van de toegangsdeur(en) tot het voormelde lokaal en in dat lokaal zelf wordt met letters van ten minste acht centimeter hoogte duidelijk leesbaar de volgende tekst aangebracht: "Opgelet: pcb-houdende transfo". De voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden. Het voormelde lokaal wordt verlucht via een verluchtingsrooster met een brandwerendheid EI60. In de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat die gelijkwaardige veiligheidswaarborgen bieden;
2° de transformatoren worden regelmatig op lekken gecontroleerd; eventuele lekken worden onmiddellijk gedicht; de toezichthouder wordt in kennis gesteld van elk vastgesteld lek en van de getroffen maatregelen;
3° alle met pcb's of pct's verontreinigde materialen, met inbegrip van poetsvodden, werkkledij, en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;
4° het aflaten van olie met pcb’s en pct’s of het wegnemen van de buitenplaten (zogenaamde ontkuiping) mag uitsluitend gebeuren door een firma die daartoe vergund is; wegens mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie maar wel met bijvoorbeeld siliconenolie;
5° met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot pcb’s gelden met betrekking tot de bestaande tranformatoren die pcb's bevatten bijkomend de volgende voorwaarden:
1° het bijvullen van transformatoren met pcb's is verboden;
2° het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen met betrekking tot PCB’s gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet indien het doel daarvan is ervoor te zorgen dat de PCB's die deze apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, mits de transformatoren in goede staat zijn en geen lekken vertonen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995 p-3907a264618b643191ed40f2 (context by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
11. | Drukkerijen en grafische industrie: (drukken op papier, weefsel, metaal, kunststoffen enzovoort, fotografische bewerkingen, boekbinden):
11.1. | inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, op papier, metaal, glas (behalve de versiering van hol glas), plastic, weefsel en alle andere metalen. opmerking Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt. Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N | | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-329b06dbff83aec5966ce0bf (cited by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
12. | Elektriciteit
12.1. | Elektriciteitsproductie niet in rubriek 20.1.5 en 20.1.6 bedoelde inrichtingen voor elektriciteitsproductie uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus: uitzonderingen: - elektriciteitsproductie op basis van zonne-energie is niet ingedeeld - verplaatsbare elektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - noodstroomgroepen met een elektrisch schijnbaar vermogen van minder dan 400 kVA die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50 % in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen.
12.1.1. | Inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van:
| 1° | a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
| b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kVA tot en met 10.000 kVA als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
b) Meer dan 200 kVA tot en met 10.000 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
3° | meer dan 10.000 kVA | 1 | M,T | A | M2 | B
12.1.2. | inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van:
| 1° | a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kW tot en met 10.000 kW als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
| b) Meer dan 200 kW tot en met 10.000 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
| 3° | meer dan 10.000 kW | 1 | M,T | A | M2 | B
12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.
1° | ...
2° | meer dan 1000 kVA | 2 | T
```

### flemish-vlarem-ii-1995 p-66cdd80be9a58f8f4dc226cf (context by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
12.3 | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
12.5. | | | Shuntreactoren | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-8b486a81b4353f45c7112551 (context by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9; excerpt; retrieve the complete passage with source.passages)

```text
17.3.6 | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07, met een gezamenlijke opslagcapaciteit van: 1° a) 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied b) 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
15.5.2.k | opslagplaatsen voor brandgevaarlijke vloeistoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS02 1) voor gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen met een vlampunt ≥ 55 ° C die behoren tot de ontvlambare vloeistoffen van gevarencategorie 3, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 20 ton 2) voor de overige andere ontvlambare vloeistoffen van gevarencategorie 3 dan de ontvlambare vloeistoffen, vermeld in punt 1, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 10 ton 3) voor ontvlambare vloeistoffen van gevarencategorie 1 en 2, met een gezamenlijke opslagcapaciteit van 50 kg tot en met 2 ton in verplaatsbare recipiënten | 17.3.2.1.1 | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 ° C met een gezamenlijke opslagcapaciteit van: 1° b) 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a
17.3.2.1.2 | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 10 ton
17.3.2.2 | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van: 1° 50 kg tot en met 2 ton
15.5.2.l | opslagplaatsen voor brandbare vloeistoffen met een totaal inhoudsvermogen van 200 liter tot en met 50.000 liter | 6.4 | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van: 1° 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt
15.5.2.m | opslagplaatsen voor voor het aquatisch milieu gevaarlijke vloeistoffen en vaste stoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS09 met een opslagcapaciteit van meer dan 100 kg tot en met 2000 kg | 17.3.8 | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09, met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 2 ton
15.5.2.n | opslagplaatsen voor op lange termijn gezondheidsgevaarlijke vloeistoffen en vaste stoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS08 met een gezamenlijke opslagcapaciteit van 100 kg tot en met 2000 kg als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 100 kg tot en met 20.000 kg als ze volledig gelegen zijn in industriegebied | 17.3.7 | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08, met een gezamenlijke opslagcapaciteit van: 1° a) 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied b) 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
15.5.2.o | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeistoffen, zoals vermeld in punt k, 1, bestemd voor de voeding van de erop geïnstalleerde motor(en), met maximaal 1 verdeelslang | 6.5 | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en): 1° inrichtingen met maximaal 2 verdeelslangen
15.5.2.p | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen in verpakkingen van maximaal 30 liter of 30 kg als de maximale opslag begrepen is tussen 50 kg of 50 liter en 5000 kg of 5000 liter | 17.4 | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l
15.5.2.r | installaties voor het mechanisch behandelen van metalen met een geïnstalleerde totale drijfkracht van 5 kW tot en met 100 kW als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 5 kW tot en met 200 kW als ze volledig gelegen zijn in industriegebied | 29.5.2 | andere smederijen dan de smederijen, vermeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van: 1° a) 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
15.5.2.s | installaties voor het ontvetten van metalen of voorwerpen uit metaal [...] met een totaal inhoudsvermogen van de baden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebuikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden] van 10 liter tot en met 300 liter als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 10 liter tot en met 1000 liter als ze volledig gelegen zijn in industriegebied | 29.5.5 | oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de
[... 6590 more characters]
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-5ed3eab1f78a6f9d3d9c4be5 (cited by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9; excerpt; retrieve the complete passage with source.passages)

```text
[... 10558 characters before]
ektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - de inrichtingen voor elektriciteitsproductie, vallend onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in rubriek 12.1. opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen. 1.1° inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van: a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt 2.1° inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van: a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
19.8. 2°. d) | elektrische transformatoren met een individueel nominaal vermogen van 100 kVA tot en met 1.000 kVA | 12.2 | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2. De transformatoren, vallend onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in rubriek 12.2 1° 100 kVA tot en met 1.000 kVA
19.8. 2°. e) | vaste inrichtingen voor het laden van elektrische accumulatoren door middel van toestellen met een geïnstalleerd totaal vermogen van meer dan 10 kW | 12.3 | accumulatoren (gebruik van): De accumulatoren die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek 12.3. 2° vaste inrichtingen voor het laden van accumulatoren door middel van toestellen met een geïnstalleerd totaal vermogen van meer dan 10 kW
19.8. 2°. f) | vast opgestelde elektrische batterijen waarvan het product van het vermogen, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000 | 12.3 | accumulatoren (gebruik van): De accumulatoren die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek 12.3. 1° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000
19.8. 2°. g) | al dan niet overdekte ruimten waarin 3 tot en met 25 autovoertuigen of aanhangwagens worden gestald die geen personenwagens zijn | 15.1 | Al dan niet overdekte andere ruimte dan de ruimte, vermeld in rubriek 15.5 en 19.8, waarin de volgende voertuigen gestald worden 1° 3 tot en met 25 autovoertuigen of aanhangwagens, die geen personenwagens zijn
19.8. 2°. h) | luchtcompressoren en a
[... 3664 characters after]
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-14f6635e243a1d8f5d7f38ad (context by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9; excerpt; retrieve the complete passage with source.passages)

```text
19.8. 2°. k) | opslagplaatsen voor brandgevaarlijke vloeistoffen, op basis van etikettering gekenmerkt door het gevarenpictogram GHS02 1) voor gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen met een vlampunt ≥ 55 ° C die behoren tot de ontvlambare vloeistoffen van gevarencategorie 3, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 20 ton 2) voor de overige andere ontvlambare vloeistoffen van gevarencategorie 3 dan de ontvlambare vloeistoffen, vermeld in punt 1, met een gezamenlijke opslagcapaciteit van 100 kg tot en met 10 ton 3) voor ontvlambare vloeistoffen van gevarencategorie 1 en 2, met een gezamenlijke opslagcapaciteit van 50 kg tot en met 2 ton in verplaatsbare recipiënten | 17.3.2.1.1 | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 ° C met een gezamenlijke opslagcapaciteit van: 1° b) 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a
17.3.2.1.2 | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 10 ton
17.3.2.2 | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van: 1° 50 kg tot en met 2 ton
19.8. 2°. l) | opslagplaatsen voor brandbare vloeistoffen met een totaal inhoudsvermogen van 200 liter tot en met 50.000 liter | 6.4 | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van: 1° 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt
19.8. 2°. m) | opslagplaatsen voor vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu, op basis van etikettering gekenmerkt door het gevarenpictogram GHS09, met een opslagcapaciteit van meer dan 100 kg tot en met 2000 kg | 17.3.8 | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09, met een gezamenlijke opslagcapaciteit van: 1° 100 kg tot en met 2 ton
19.8. 2°. n) | opslagplaatsen voor vloeistoffen en vaste stoffen die op lange termijn een gevaar inhouden voor de gezondheid, op basis van etikettering gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van 100 kg tot en met 2000 kg als ze volledig of gedeeltelijk gelegen zijn in ander gebied dan industriegebied, respectievelijk van 100 kg tot en met 20.000 kg als ze volledig gelegen zijn in industriegebied | 17.3.7 | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van: 1° a) 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied b) 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
19.8. 2°. o) | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeistoffen als vermeld in punt k, 1, bestemd voor de voeding van de erop geïnstalleerde motor(en), met maximaal 1 verdeelslang | 6.5 | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en): 1° inrichtingen met maximaal 2 verdeelslangen
19.8. 2°. p) | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen in verpakkingen van maximaal 30 liter of 30 kg voor zover de maximale opslag begrepen is tussen 50 kg of 50 liter en 5000 kg of 5000 liter | 17.4 | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l
19.8. 2°. r) | inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen, met uitzondering van de extrusie en het opschuimen van kunststofprofielen, met een geïnstalleerde totale drijfkracht van 5 kW tot en met 100 kW als ze volledig of gedeeltelijk gelegen zijn in een ander gebied dan industriegebied, respectievelijk van 5 kW tot en met 200 kW als ze volledig gelegen zijn in industriegebied | 23.2 | inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen, met uitzondering van de inrichtingen, vermeld in rubriek 41, met een geïnstalleerde totale drijfkracht van: opmerkingen: De inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen die vallen onder de toepassing van rubriek 19.8, zijn niet ingedeeld in deze rubriek. [...] 1° a) 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied b) 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
19.8. 2°. s) | opslag van kunststoffen en van voorwerpen uit kunststoffen, met een maximumcapaciteit van: 1) meer dan 10 ton tot en met 200 ton in een lokaal of meer dan 100 ton tot en met 800 ton in openlucht, als de inrichting volledig is gelegen in een industriegebied 2) meer dan 10 ton tot en met 20 ton in een lokaal of meer dan 100 ton tot en met 200 ton in openlucht, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 23.3 | opslag van kunststoffen en van voorwerpen uit kunststoffen, met uitzondering van de opslag, vermeld in rubriek 41 en 48, met een capaciteit van: opmerking: opslag van kunststoffen en
[... 4852 more characters]
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (context by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (cited by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995 p-eaa2ce0c302c741a4ec390a1 (context by lk-7b1e83f6-aa78-43ab-a70b-b8c88a3b69e9)

```text
ART 6.13.1.2. (vanaf 2022-12-12)
De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI).
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-vlarem-ii-1995 p-40254d6378318b79cb429433 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 5.17.3.3.3. (vanaf 2017-02-23)
Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-4ec796e74e46ce39361fe3e8 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§1. Tussen een vast opgestelde houder voor gassen gerangschikt in een welbepaalde groep van de groepen, vermeld in artikel 5.17.3.1.1, §4. enerzijds en de opslagplaatsen voor gassen gerangschikt in andere van de groepen, vermeld in artikel 5.17.3.1.1, §4, alsmede elementen, vermeld in bijlage 5.17.1, anderzijds, bestaat een minimale scheidingsafstand, uitgedrukt in m, vermeld in de tabel in bijlage 5.17.1.
Afhankelijk van de opslagcapaciteit gelden overeenkomstig bijlage 5.17.1 verschillende scheidingsafstanden.
De scheidingsafstand tussen twee elementen die te hanteren is, is de grootste van de afstanden aangegeven in de tabel.
```

### flemish-vlarem-ii-1995 p-59aa0bc3814fc6be0d9a62a8 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§2. De scheidingsafstanden, vermeld in paragraaf 1, mogen verminderd worden door de constructie van een veiligheidsscherm, op voorwaarde dat de afstand die horizontaal omheen dit scherm wordt gemeten, tussen de beschouwde gashouder(s) en voornoemde zones en elementen, gelijk is aan of meer bedraagt dan de minimale scheidingsafstanden, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-8650d85109c6ddb841583765 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§3. Voor opslagplaatsen van gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste, vacuüm-geïsoleerde tanks kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit scheidingsafstanden worden opgelegd die afwijken van deze vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-e1c7d90d00c103fc8f7291b2 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 5.17.3.3.9. (vanaf 2017-02-23)
Vullen van de houders
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-10fad79515353d4647bd3442 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 5/ 2 ** | 5 | 2
opslag brandbare vloeistoffen bovengronds | 5 | 5/ 2** | 5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02bovengronds | 7,5 | 7,5/ 2** | 7,5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 ondergronds | 2 | 0 | 0 | 0
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 7,5/ 2** | 7,5 | 2
tank vloeibare waterstof | 2) 7,5 | 7,5/ 2** | 7,5 | 2
tank vloeibare waterstof | 3) 7,5 | 7,5/ 2** | 7,5 | 2
· de onder 1) vermelde minimumafstand geldt voor opslagcapaciteiten tot maximum 1.000 l;
· de onder 2) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 1.000 l tot en met 5.000 l;
· de onder 3) vermelde minimumafstand geldt voor opslagcapaciteiten van meer dan 5.000 l.
De voormelde opslagcapaciteiten betreffen de inhouden van de gasrecipienten van de groep of de subgroep en niet van het totaal van de opgeslagen gasrecipienten
* de afstand van 2 m geldt voor open opslagplaatsen en de afstand van 5 m geldt voor gesloten opslagplaatsen voor gassen
** de eerste afstand geldt voor acuut toxische gassen van gevarencategorie 1; de tweede afstand geldt voor de overige gevarencategorieën van groep 2
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-ed5043d2ae17b4de0d109a53 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
C. Scheidingsafstanden voor opslagplaatsen voor vaste, ongekoelde gasreservoirs, andere dan voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan
Afstand | groep 1 | groep 2 | groep 3 | groep 4
groep 1 | - | 0 | 1) 5 | 0
groep 1 | - | 0 | 2) 5 | 0
groep 1 | - | 0 | 3) 7,5 | 0
groep 2 | 0 | - | 0 | 0
groep 3 | 1) 5 | 0 | - | 0
groep 3 | 2) 5 | 0 | - | 0
groep 3 | 3) 7,5 | 0 | - | 0
groep 4 | 0 | 0 | 0 | -
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 2 | 5 | 2
opslag brandbare vloeistoffen bovengronds | 5 | 2 | 5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 2 | 7,5 | 2
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02ondergronds | 2 | 0 | 0 | 0
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-5d69ebd45935f092cf6ad895 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 2 | 7,5 | 2
tank vloeibare waterstof | 2) 7,5 | 2 | 7,5 | 2
tank vloeibare waterstof | 3) 7,5 | 2 | 7,5 | 2
· de minimumafstand, vermeld in punt 1), geldt voor opslagcapaciteiten tot maximum 3000 l;
· de minimumafstand, vermeld in punt 2), geldt voor opslagcapaciteiten van meer dan 3000 l tot en met 10.000 l;
· de minimumafstand, vermeld in punt 3), geldt voor opslagcapaciteiten van meer dan 10.000 l.
De voormelde opslagcapaciteiten betreffen de inhouden van de gasrecipiënten van de groep of de subgroep en niet van het totaal van de opgeslagen gasrecipiënten.
D. Scheidingsafstanden voor de bovengrondse opslag van gevaarlijke vaste stoffen en vloeistoffen
1. Werkwijze ter bepaling van de onderlinge scheidingsafstanden voor de opslag van gevaarlijke vloeistoffen en vaste stoffen
De gevarenpictogrammen waardoor gevaarlijke producten gekenmerkt worden, vormen de basis voor de identificatie van de scheidingsafstanden. Voor de bepaling van de scheidingsafstanden wordt onderstaand schema toegepast wat impliciet een voorrangsbepaling volgens de gevaren­picto­grammen van de gevaarlijke vloeistoffen en vaste stoffen inhoudt. Hierbij is in elk geval met het volgende rekening te houden:
De opslag van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 moet gescheiden worden van andere gevaarlijke producten. Deze scheiding betekent een afzonderlijk lokaal tenzij op basis van een code van goede praktijk voor vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS01 andere situaties kunnen toegelaten worden. Een code van goede praktijk zal ook gevolgd worden voor de scheidingsafstanden tussen verschillende types van ontplofbare producten.
Niet weerhouden was vroeger n=ook niet expliciet opgenomen!De opslag van gassen (zoals typisch flessen ; aerosolen worden hiermee niet bedoeld) wordt gescheiden gehouden van de opslag van gevaarlijke vaste stoffen en vloeistoffen. Voor de scheiding van gassen ten opzichte van ontvlambare vloeistoffen en vaste stoffen wordt verwezen naar de betrokken scheidingsafstanden voor gassen.
De opslag van oxiderende vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS03 wordt gescheiden gehouden van alle brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02 met een minimum scheidingsafstand van 5 m. Indien in de opslagplaats zowel oxiderende vloeistoffen en vaste stoffen als brandgevaarlijke vloeistoffen en vaste stoffen aanwezig zijn, wordt de scheidingsafstand groter naarmate de opslagcapaciteit van de opslagplaats groter is, en wel als volgt:
· 10 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in klasse 2
· 15 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in klasse 1
· 20 m voor een opslagcapaciteit, per opslagplaats, ingedeeld in rubriek 17.2.2.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-89118c2d3f09955af212ff02 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
Indien de klasse-indeling per opslagplaats verschilt voor beide categorieën van producten, wordt de strengste voorwaarde nageleefd.
Indien er geen scheidingsafstand is voorgeschreven of indien de scheidingsafstand gelijk is aan 0 m, mogen de betrokken gevaarlijke producten samen gestapeld worden.
Algemeen geldt dat bij twijfel de te hanteren scheidingsafstand de grootste is van de afstanden die uit deze bijlage volgen.
Schema ter bepaling van de onderlinge scheidingsafstanden voor de opslag van gevaarlijke vloeistoffen en vaste stoffen
(schema: niet opgenomen)
2. Overige scheidingsafstanden
De opslag van gevaarlijke producten voldoet tevens aan de scheidingsafstanden (uitgedrukt in meter) in onderstaande tabel:
Afstandentabel voor opslag van gevaarlijke vloeistoffen/vaste stoffen*
Gevaarlijk product gekenmerkt door gevarenpictogram** | GHS06 | GHS09 | GHS05 | GHS07 | GHS01 | GHS03 | GHS02 | GHS08
Tank vloeibare inerte gassen (bv. N2, Ar, ...) | 1 | 1 | 1 | 1 | 1 | 1 | 5 / 3 | 1
Tank vloeibare zuurstof | 5 / 3 | 3 | 3 | 3 | 7,5 / 5 | 1 / 0 | 5 | 5 / 3
Opslag van meer dan 3.000 l H2 in een batterij | 5 | 3 | 2 / 1 | 1 | 7,5 / 5 | 7,5 / 5 | 5 | 5
Limieten eigendom | 5 / 3 | 3 / 2 | 2 | 1 | 7,5 / 5 | 7,5 / 2 | 5 | 5 / 3
* Als er geen onderscheid is tussen de scheidingsafstanden voor vloeistoffen en vaste stoffen wordt één afstand gegeven. Als voor vloeistoffen en vaste stoffen verschillende scheidingsafstanden gelden dan worden deze beide afstanden gegeven gescheiden door een schuine streep (scheidingsafstand vloeistoffen/scheidingsafstand vaste stoffen).
** Voor gevaarlijke producten gekenmerkt door meerdere gevarenpictogrammen is de te hanteren scheidingsafstand de grootste van de afstanden die uit deze tabel volgen.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-9117f6a10a717232d14646b3 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
Bijlage 5.17.1.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-d7bb7622496979dfc4c63119 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§1. Voor de toepasselijke scheidingsafstand wordt rekening gehouden met alle onderstaande tabellen van scheidingsafstanden. De te hanteren scheidingsafstand tussen twee elementen is de grootste van de afstanden aangegeven in de tabellen.
```

### flemish-vlarem-ii-annex-5-17-1-2015-06-01 p-691f6a9b1154ac250f77b9fa (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§2. Alle aangeduide scheidingsafstanden zijn uitgedrukt in meter.
A. Scheidingsafstanden voor opslagplaatsen voor aerosolen
Afstand | groep 1 | groep 2 | groep 3 | groep 4
limieten eigendom | 1) 3 | 7,5 | 2 | 2
limieten eigendom | 2) 5 | 7,5 | 2 | 2
limieten eigendom | 3) 7,5 | 7,5 | 2 | 2
lokalen zonder open vuurverbod | 1) 3 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 2) 5 | 7,5 | 5 | 2
lokalen zonder open vuurverbod | 3) 7,5 | 7,5 | 5 | 2
opslag brandbare stoffen | 5 | 5/2* | 5 | 0
opslag brandbare vloeistoffen bovengronds | 5 | 5/2* | 5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 bovengronds | 7,5 | 7,5/2* | 7,5 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS02 ondergronds | 2 | 0 | 2 | 0
opslag vloeistoffen en vaste stoffen gekenmerkt door GHS03 bovengronds | 7,5 | 0 | 0 | 0
Opslag van gevaarlijke gassen in verplaatsbare recipiënten | 2 | 2 | 2 | 2
tank vloeibare zuurstof | 1) 5 | 2 | 2 | 2
tank vloeibare zuurstof | 2) 7,5 | 2 | 2 | 2
tank vloeibare zuurstof | 3) 7,5 | 2 | 2 | 2
tank vloeibare stikstof of argon | 2 | 2 | 2 | 2
tank vloeibare waterstof | 1) 5 | 7,5/2* | 7,5 | 2
```

### flemish-vlarem-ii-1995 p-508ee31959387dcf8bf1b521 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-8244915a-0973-4c95-b75b-19714b0b9aae, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-8244915a-0973-4c95-b75b-19714b0b9aae, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-8244915a-0973-4c95-b75b-19714b0b9aae, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-16812f29051c0beab89aacdb (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 4.1.9.2.7. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002, lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-573066ce750d2ea496e6145b (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§3. De volgende voorschriften worden met betrekking tot de opslag van gassen in acht genomen:
1° de gassen mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen;
2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (cited by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (context by lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-vlarem-ii-1995 p-9c68a88d9cea30c73006e2d3 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. De producten mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een hiervoor voorbehouden plaats die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-750236ff5f2b8dee08f70630 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.1.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-cbfc430e2c902a8a0c32d1e8 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§1. De nodige maatregelen (bijvoorbeeld aarding) worden getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen bij de opslag en behandeling van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS01 of brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02. Deze paragraaf is niet van toepassing op ontvlambare vloeistoffen van gevarencategorie 3 met een vlampunt van meer dan 55°C.
```

### flemish-vlarem-ii-1995 p-a50cd0925ee0d97214a0d924 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. De verwarming van de lokalen waar gevaarlijke vloeistoffen en vaste stoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brand- en ontploffingsrisico te voorkomen.
```

### flemish-vlarem-ii-1995 p-4e3534c3e386bb1d38bda779 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. In de lokalen waar gevaarlijke producten worden opgeslagen :<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies opgesteld of geviseerd door de preventieadviseur of door de exploitant of zijn aangestelde;
2° is het verboden te roken; dit rookverbod dient in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt te worden; de verplichting tot het aanbrengen van het voorgeschreven pictogram "rookverbod" is niet van toepassing wanneer dit pictogram is aangebracht bij de ingang van het bedrijf en wanneer dit vuur- en rookverbod geldt voor het hele bedrijf;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen.
```

### flemish-vlarem-ii-1995 p-1524a422b23409276a8da767 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het is verboden:
1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de elektrische installaties;
2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;
3° brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS02 op te slaan op iedere plaats binnen de inrichting waar de temperatuur 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-4ac059135bd19e5b76dfd2f8 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§5. De verbodsbepalingen, vermeld in paragraaf 4, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voorzover zij beschikbaar zijn.
```

### flemish-vlarem-ii-1995 p-17ad8f1c1312123afe34ba72 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.12.0.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-92a7c87585a78ce829ca8453 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§ 1. Het is verboden producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-b75514443a3149d861ad426f (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-9ceee4b8fe924e42f3987f26 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§ 4. De nodige maatregelen dienen getroffen om stofexplosies te vermijden. Inzonderheid dienen daartoe, naast de maatregelen voorgeschreven in § 3, de nodige voorzorgen genomen om de vorming van elektro-statische ladingen te voorkomen. Met dit doel dienen alle metalen delen van de installaties, van de stofopzuiginstallatie en van de opslag-tanks alsmede van de laad- en losinrichtingen met de aarde verbonden.
```

### flemish-vlarem-ii-1995 p-1c05e27222905a508a4cacee (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.1.11. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen gevaarlijke producten en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste eenmaal per jaar worden deze instructies door de exploitant geëvalueerd.
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-cc8148d916971cfc60529811 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de milieuvergunning.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8d5d1061bdadd98e14f507e6 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-b7557745e2def74b9f41f2cf (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§2bis, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c6c2f0a37a655967c85acb35 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-871e67d412c49bc796c65be4 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
Art. 5.17.4.2.12. §1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.2.8 en 5.17.4.2.9.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f63238003ca3e67490d62d0e (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° het waarschuwings- of beveiligingssysteem tegen overvulling dat voldoet aan bijlage 5.17.7;
2° de lekdetectie die voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2522dfeb785f5a4ddaeb2adb (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§8. In bestaande tankenparken die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone zijn waarnemingsbuizen geplaatst conform artikel 5.17.4.3.12.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f4123ec4e97628424a7ae5b0 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
Art. 5.17.4.3.20. §1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-ce7773307fde087dc3128ee8 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### procurement-execution-rules-2013 p-206f22d354fc22546e70a91f (context by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 38/5. [1 Een wijziging mag zonder nieuwe plaatsingsprocedure voor een opdracht worden doorgevoerd, indien de wijziging, ongeacht de waarde ervan, als niet-wezenlijk moet worden beschouwd.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-e13312f274a00db87afcd463 (cited by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 38/6. [1 Een wijziging van een opdracht of een raamovereenkomst tijdens de looptijd moet als wezenlijk worden beschouwd wanneer de opdracht of raamovereenkomst hierdoor materieel verschilt van de oorspronkelijke opdracht of raamovereenkomst.
Een wijziging moet als wezenlijk worden beschouwd wanneer tenminste aan één van de volgende voorwaarden is voldaan:
1° de wijziging voorziet in voorwaarden die, als zij deel van de aanvankelijke plaatsingsprocedure hadden uitgemaakt, de toelating van andere dan de aanvankelijk geselecteerde kandidaten of de gunning van de opdracht aan een andere inschrijver mogelijk zouden hebben gemaakt dan wel bijkomende deelnemers aan de plaatsingsprocedure zouden hebben aangetrokken;
2° de wijziging verandert het economisch evenwicht van de opdracht of de raamovereenkomst ten gunste van de opdrachtnemer op een wijze die niet is voorzien in de oorspronkelijke opdracht of raamovereenkomst;
3° de wijziging leidt tot een aanzienlijke verruiming van het toepassingsgebied van de opdracht of raamovereenkomst;
4° een nieuwe opdrachtnemer in de plaats is gekomen van de opdrachtnemer aan wie de aanbesteder de opdracht aanvankelijk had gegund in andere dan onder artikel 38/3 bedoelde gevallen.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
Prijsherziening
```

### procurement-execution-rules-2013 p-6ce7a2f510eb164c3afd3bdd (context by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 38/7. [1 § 1. In toepassing van artikel 10 van de wet of van artikel 7, § 1, tweede tot vierde lid, van de wet defensie en veiligheid en behalve voor de gevallen bedoeld in het vierde lid van deze paragraaf, voorzien de opdrachtdocumenten bij een opdracht voor werken of een opdracht voor de in bijlage 1 bij dit besluit bedoelde diensten een herzieningsclausule, zoals bepaald in artikel 38, waarbij wordt voorzien in de herziening van de prijzen op grond van de prijsevolutie van volgende hoofdcomponenten:
1° de uurlonen van het personeel en de sociale lasten;
2° in functie van de aard van de opdracht, één of meer relevante elementen zoals de materiaalprijzen, de grondstofprijzen, wisselkoersen.
De prijsherziening steunt op objectieve en controleerbare parameters en maakt gebruik van passende wegingscoëfficiënten en weerspiegelt aldus de werkelijke kostprijsstructuur.
De prijsherziening kan een vaste, niet-herzienbare factor bevatten, die de aanbesteder bepaalt in functie van de specificiteiten van de opdracht.
Een prijsherziening is niet verplicht voor de opdrachten beneden een geraamd bedrag van 120.000 euro en wanneer de initiële uitvoeringstermijn minder dan honderdtwintig werkdagen of honderdtachtig kalenderdagen beslaat.
§ 2. In toepassing van artikel 10 van de wet kunnen de opdrachtdocumenten, voor de opdrachten voor leveringen en diensten die niet in bijlage 1 van dit besluit werden opgenomen, voorzien in een herzieningsclausule, zoals bepaald in artikel 38, waarin de modaliteiten voor een prijsherziening worden bepaald aan de hand van één of meer verschillende elementen zoals met name de lonen, de sociale lasten, de prijzen van de grondstoffen of de wisselkoersen.
De prijsherziening steunt op objectieve en controleerbare parameters en maakt gebruik van passende wegingscoëfficiënten en weerspiegelt aldus de werkelijke kostprijsstructuur. In geval van moeilijkheden om een prijsherzieningsformule samen te stellen, kan de aanbesteder de gezondheidsindex, de index van consumptieprijzen of een andere passende index hanteren.
De prijsherziening kan een vaste, niet-herzienbare factor bevatten, die de aanbesteder bepaalt in functie van de specificiteiten van de opdracht.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
Heffingen die een weerslag hebben op het opdrachtbedrag
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-595fd861f69752e3d9d379a7 (context by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 8.Wanneer [1 ...]1 door het in aanmerking nemen van een [1 variante of optie]1 een opdracht voor leveringen een opdracht voor diensten is geworden of omgekeerd, blijven de volgens de opdrachtdocumenten geldende uitvoeringsbepalingen in principe toepasselijk op de opdracht. Evenwel, in de mate dat de toepassing van één of meer van die bepalingen hierdoor onmogelijk zou worden, kan dit aanleiding geven tot wijzigingen die desgevallend in een bijakte worden opgenomen.
----------
(1)<KB 2017-06-22/01, art. 8, 004; Inwerkingtreding : 30-06-2017>
Afwijkingen en onbillijke bedingen
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (cited by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 9.§ 1. [3 Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :
1° hoofdstuk 1;
2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;
3° de artikelen 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/18.
Het eerste lid, 3°, is evenwel niet van toepassing is op de in paragraaf 4, derde lid, bedoelde opdrachten.]3
§ 2. [5 Tenzij wat de in paragraaf 3/1 bedoelde afwijkingsmogelijkheden betreft, mag in de opdrachtdocumenten niet worden afgeweken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde termijn. Elke andersluidende bepaling wordt voor niet geschreven gehouden. Onverminderd de paragrafen 1 en 4 is het onderhavige lid echter niet toepasselijk mits voldaan is aan elk van de volgende voorwaarden:
1° de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;
2° deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;
3° de behandelingstermijn is in geen geval langer dan zestig dagen;
4° deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3.]5
§ 3. [5 Een contractuele bepaling of een praktijk die jegens de opdrachtnemer een kennelijke onbillijkheid behelst, zal met betrekking tot de behandelingsdatum of -termijn, de intrestvoet voor betalingsachterstand of de vergoeding van invorderingskosten voor niet geschreven worden gehouden.
Bij de beoordeling van de vraag of een contractuele bepaling of een praktijk jegens de opdrachtnemer een kennelijke onbillijkheid behelst, worden alle omstandigheden in aanmerking genomen, inzonderheid:
1° elke aanmerkelijke afwijking van de goede handelspraktijken die in strijd is met de goede trouw en de eerlijke behandeling;
2° de aard van de werken, leveringen of diensten;
3° de vraag of de aanbesteder objectieve redenen heeft om af te wijken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde behandelingstermijn.
Voor de toepassing van deze paragraaf:
1° worden als kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die de betaling van intrest voor betalingsachterstand uitsluiten;
2° worden als vermoedelijk kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die een vergoeding van invorderingskosten uitsluiten.]5
[5 § 3/1. Voor overheidsopdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor opdrachten in verband met die specifieke activiteit, mag de aanbesteder, via een bepaling in die zin in de opdrachtdocumenten, afwijken van de in de artikelen 95, §§ 3 en 4, 127 of 160 bedoelde termijnen en voorzien dat gewerkt wordt met een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen, waarbij deze laatste termijn slechts ingaat vanaf de datum van beëindiging van de verificatie, voor zover de aanbesteder over de regelmatig opgemaakte factuur en de andere vereiste documenten beschikt. In dat geval wordt door de aanbesteder in de opdrachtdocumenten de looptijd van de verificatietermijn bepaald, die dertig niet mag overschrijden.
Er mag slechts gebruik gemaakt worden van de in het eerste lid bedoelde afwijkingsmogelijkheid, voor zover in de opdrachtdocumenten daadwerkelijk voorzien wordt in een procedure voor verificatie. De in het eerste lid bedoelde verificatietermijn mag daarenboven niet louter worden aangewend om tot een langere globale betalingstermijn te komen.
```

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor werken, gaat de verificatietermijn in vanaf de datum van ontvangst door de aanbesteder van de schuldvordering en de gedetailleerde staat van de gerealiseerde werken als bedoeld in artikel 95, § 1. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor leveringen, gaat de verificatietermijn in vanaf de levering die wordt vastgesteld overeenkomstig artikel 120. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor diensten, gaat de verificatietermijn in vanaf de datum van de volledige of gedeeltelijke beëindiging van de diensten die wordt vastgesteld overeenkomstig de bepalingen van de opdrachtdocumenten.
Indien toepassing wordt gemaakt van voornoemde afwijkingsmogelijkheid, wordt in geval van overschrijding van de toepasselijke verificatietermijn, de betalingstermijn verminderd naar rato van het aantal dagen overschrijding van de verificatietermijn. Omgekeerd wordt de betalingstermijn geschorst naar rato van het aantal dagen:
1° overschrijding van de termijn waarover de opdrachtnemer beschikt om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de opdrachtnemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]5
§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken. Van de artikelen 38/7, 38/9, §§ 1 tot 3 en 38/10, §§ 1 tot 3 kan echter afgeweken worden in behoorlijk verantwoorde gevallen zonder dat het noodzakelijk karakter van de afwijking moet worden aangetoond.
De motiveringen van de afwijkingen moeten niet opgenomen worden in het bestek. De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden. Deze sanctionering geldt niet in onderstaande gevallen :
1° in geval van een door de partijen ondertekende overeenkomst;
2° [4 ...]4
Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband. Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid.
De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld.]3
----------
(1)<KB 2014-05-22/03, art. 5, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>
(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Gemeenschappelijke bepalingen opdrachten voor werken, leveringen en diensten
Afdeling 1. - Algemeen kader
Gebruik elektronische middelen
```

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-82927d0a-2ed0-4066-bb89-6bd1e38ea341)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### economic-law-code-2013 p-f586e6a94b2489e48c57bbc6 (context by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.49. [1 � 1. Voor het verstrijken van de herroepingstermijn stelt de consument de onderneming op de hoogte van zijn beslissing de overeenkomst te herroepen. Daartoe kan de consument:
1� gebruikmaken van het modelformulier voor herroeping, opgenomen in bijlage 2 bij dit boek, of
2� een andere ondubbelzinnige verklaring afgeven waarin hij verklaart de overeenkomst te herroepen.
� 2. De consument heeft zijn herroepingsrecht binnen de in artikel VI.47, � 2 en artikel VI.48, bedoelde herroepingstermijn uitgeoefend indien de consument de mededeling betreffende de uitoefening van het herroepingsrecht verzendt voordat deze termijn is verstreken.
� 3. De onderneming kan, naast de in paragraaf 1 bedoelde mogelijkheden, de consument de mogelijkheid bieden het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek, of een andere ondubbelzinnige verklaring op de website van de onderneming elektronisch in te vullen en toe te zenden. In deze gevallen deelt de onderneming de consument onverwijld op een duurzame gegevensdrager de bevestiging van de ontvangst van de herroeping mee.
� 4. De bewijslast ten aanzien van de uitoefening van het herroepingsrecht overeenkomstig dit artikel ligt bij de consument.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-6463277a21fcc0992062256b (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.50.[1 � 1. De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval binnen14 dagen na de dag waarop ze wordt ge�nformeerd van de beslissing van de consument om de overeenkomst overeenkomstig artikel VI.49 te herroepen.
De onderneming verricht de terugbetaling als bedoeld in het eerste lid onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt, tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd en met dien verstande dat de consument als gevolg van zulke terugbetaling geen kosten mag hebben.
� 2. Onverminderd paragraaf 1 wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming aangeboden goedkoopste standaardlevering heeft gekozen.
� 3. Behoudens wanneer de onderneming heeft aangeboden de goederen zelf af te halen, mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat zij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt.]1
[2 � 4. Met betrekking tot de persoonsgegevens van de consument voldoet de onderneming aan de verplichtingen uit hoofde van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG.
� 5. De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die is verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst, behalve wanneer die inhoud:
1� geen nut heeft buiten de context van de door de onderneming geleverde digitale inhoud of digitale dienst;
2� enkel verband houdt met de activiteit van de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
� 6. Behalve in de in paragaaf 5, 1�, 2� of 3� bedoelde situaties maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die was verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst.
� 7. De consument heeft het recht die digitale inhoud kosteloos, binnen een redelijke termijn, en in een gangbaar en machinaal leesbaar gegevensformaat terug te krijgen, zonder belemmeringen van de onderneming.
� 8. In geval van herroeping van de overeenkomst kan de onderneming elk verder gebruik van de digitale inhoud of de digitale dienst door de consument beletten, met name door de digitale inhoud of digitale dienst ontoegankelijk te maken voor de consument of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd paragraaf 6.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 19, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-35935908f5795cc7c1511353 (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.51.[1 � 1. Onverwijld en in elk geval binnen 14 dagen na de dag waarop hij zijn beslissing om de overeenkomst te herroepen overeenkomstig artikel VI.49 aan de onderneming heeft meegedeeld, zendt de consument de goederen terug of overhandigt die aan de onderneming of aan een persoon die door de onderneming gemachtigd is om de goederen in ontvangst te nemen, tenzij de onderneming aangeboden heeft de goederen zelf af te halen. De termijn is in acht genomen wanneer de consument de goederen terugstuurt voordat de termijn van 14 dagen is verstreken.
De consument draagt alleen de directe kosten van het terugzenden van de goederen, tenzij de onderneming ermee instemt deze kosten te dragen of de onderneming heeft nagelaten de consument mee te delen dat deze laatste de kosten moet dragen.
� 2. De consument is alleen aansprakelijk voor de waardevermindering van de goederen die het gevolg is van het behandelen van de goederen dat verder gaat dan nodig was om de aard, de kenmerken en de werking van de goederen vast te stellen. De consument is in geen geval aansprakelijk voor waardevermindering van de goederen wanneer de onderneming heeft nagelaten om overeenkomstig artikel VI.45, � 1, 8�, informatie over het herroepingsrecht te verstrekken.
� 3. Indien een consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.46, � 8, heeft gedaan, betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd op het moment dat de consument de onderneming ervan in kennis heeft gesteld dat hij zijn herroepingsrecht uitoefent, vergeleken met de volledige uitoefening van de overeenkomst. Het evenredige bedrag dat de consument aan de onderneming moet betalen wordt berekend op grondslag van de totale prijs zoals vastgelegd in de overeenkomst. Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde.
� 4. De consument draagt geen enkele kost voor:
1� de uitvoering van diensten, of de levering van water, gas of elektriciteit, wanneer deze niet in beperkte volumes of in een bepaalde hoeveelheid gereed voor verkoop zijn gemaakt, of van stadsverwarming, die geheel of ten dele, tijdens de herroepingstermijn zijn verleend, indien
a) de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.45, � 1, 8� of 10� te verstrekken, of
b) de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.46, � 8; of
2� de volledige of gedeeltelijke levering van digitale inhoud die niet op een materi�le drager is geleverd, indien:
a) de consument er van te voren niet uitdrukkelijk mee heeft ingestemd dat de uitvoering kan beginnen v��r het einde van de in artikel VI.47 bedoelde periode van 14 dagen; of
b) de consument niet heeft erkend zijn recht op herroeping te verliezen bij het verlenen van zijn toestemming, of
c) de onderneming heeft nagelaten bevestiging te verstrekken overeenkomstig artikel VI.46, � 7.
� 5. Tenzij anders bepaald in artikel VI.50, � 2, en in dit artikel, kan de consument in geen enkel opzicht aansprakelijk worden gesteld ingevolge de uitoefening van zijn herroepingsrecht.]1
[2 � 6. In het geval van herroeping van de overeenkomst onthoudt de consument zich van het gebruik van de digitale inhoud of de digitale dienst, en van de terbeschikkingstelling daarvan aan derden.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 20, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-04f1b9c25fbed2fedd643c08 (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.52.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om:
1� de overeenkomst op afstand uit te voeren, of
2� een overeenkomst op afstand te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. [2 Onverminderd de toepassing van artikel VII. 92, eerste en tweede lid,]2 stelt de uitoefening door de consument van zijn herroepingsrecht voor een overeenkomst op afstand overeenkomstig de artikelen VI.47 tot en met VI.52, � 1, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.50, � 2, en artikel VI.51.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 22, 021; Inwerkingtreding : 01-04-2015>
```

### economic-law-code-2013 p-53853f18702b433692b4f396 (context by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.53.[1 De consument kan het herroepingsrecht waarin artikel VI.47 voorziet niet uitoefenen voor:
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest, en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.46, � 7.]3
14� de overeenkomsten voor diensten voor weddenschappen en loterijen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### flemish-vlarem-ii-1995 p-8a3f2bbbb5eb8d9759824ae6 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
1° | a) | meer dan 0,5 ton tot en met 1 ton | 3
| b) | meer dan 1 ton tot en met 2 ton | 3 | | | | A
2° | meer dan 2 ton | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | 1 | G,M,X | A | M1 | B,S
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
```

### flemish-vlarem-ii-1995 p-44e9973dcf21be4c7b1a2020 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
a) | maximaal 2,5 ha | 2 | | | | O
b) | meer dan 2,5 ha | 1 | | B | M2 | A
2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) | maximaal 10 ha | 2 | | | | O
b) | meer dan 10 ha | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| 2° | meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | A*
| 3° | meer dan 5.000.000 l | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | inrichtingen met maximaal 2 verdeelslangen | 3
2° | overige inrichtingen | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
1° | tot en met 1000 ton | 3 | | | | B
2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
```

### flemish-vlarem-ii-1995 p-38541cd67662003d455be2d0 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
1° | organisch-chemische producten, zoals:
| a) | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | 1 | G,M,X | A | M1 | B,S
| b) | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | 1 | G,M,X | A | M1 | B,S
| c) | zwavelhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| d) | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | 1 | G,M,X | A | M1 | B,S
| e) | fosforhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| f) | halogeenhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| g) | Organometaalverbindingen | 1 | G,M,X | A | M1 | B,S
| h) | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | 1 | G,M,X | A | M1 | B,S
| i) | synthetische rubber | 1 | G,M,X | A | M1 | B,S
| j) | kleurstoffen en pigmenten | 1 | G,M,X | A | M1 | B,S
| k) | tensioactieve stoffen en tensiden | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-ccc2a32aaa60b4b0a82f8207 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de milieuvergunning, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan wordt aan paragraaf 3;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-8a8d08413bff1aae8efb638f (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-030301d4f9e9ab5b88e93c49 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-4618df812c03922a2eee3461 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 5.6.1.3.17. (vanaf 2019-10-01)
```

### flemish-permit-government-decree-2015 p-c8ff80427fa4ace6830337e0 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
In artikel 5.6.1.1.3, § 2, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-a5848d25454a6dd101e7b01e (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
In artikel 5.6.1.1.4, § 5 en § 6, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-e36e1bf75c307948286d4b35 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
In artikel 5.6.1.2.4, § 1, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6e4c1f719cad6ac34098fec2 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 157. (vanaf )
In artikel 5.5.1.7 van hetzelfde besluit worden vanaf 1 juni 2015 de woorden “ontvlambare stoffen of producten” vervangen door de woorden “producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-090402b9f017dd6a114719f9 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
ART. 158. (vanaf )
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:
“Hoofdstuk 5.6. Brandstoffen en brandbare vloeistoffen
Afdeling 5.6.1. Brandbare vloeistoffen
Subafdeling 5.6.1.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc6b5010c6c7ee9f0b1fbd9f (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
Art. 5.6.1.1.1. §1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-16a0a11837f179418d37d9da (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§5. In de milieuvergunning kan worden afgeweken van voormelde minimale scheidingsafstanden tussen brandbare vloeistoffen en gevaarlijke producten onderling:
1° ofwel door toepassing van een code van goede praktijk aangaande scheidingsafstanden tussen gevaarlijke producten;
2° ofwel en inzonderheid steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f1c618143b89764e5c83b844 (cited by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§6. Tenzij anders vermeld in de milieuvergunning zijn de scheidingsafstanden niet van toepassing op:
1° de producten opgeslagen in laboratoria;
2° de producten waarvan de totale opslagcapaciteit per opslagplaats lager is dan de ondergrens vermeld in rubriek 6.4.1;
3° opslagplaatsen voor maximaal 5000 liter brandbare vloeistoffen in verpakkingen met een inhoudsvermogen van maximaal 30 liter binnen de inrichting.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d2e47b6f0cd164b40fd48b87 (context by lk-93d0ec9f-e042-44c8-8b2f-f861305f3c77)

```text
§7. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of veiligheidsschermen, vermeld in bijlage 5.6.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### fps-employment-posting-sheet-pc124-en p-0f3516436078da9655d7fa8a (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by
Art.20bis of the labour Act of 16 March 1971.
4.4.4.2.2 Subsection 2. Additional hours
```

### fps-employment-posting-sheet-pc124-en p-8f994aea36f0b3fb7f786498 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the
working week as referred to in Article 8, to the needs of the increasing production by a weekly duration
increase up to 5 hours.
JC 124 28
Latest modification: 13/10/2026
The week credit of additional hours referred to in paragraph 1 shall be used in the course of Monday
to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours
provided for in the work rules.
```

### fps-employment-posting-sheet-pc124-en p-da3dbf7067a2ca7d7b5ae579 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full
paid rest days.
4.4.5 10 hours a day
4.4.5.1 Principles
```

### fps-employment-posting-sheet-pc124-en p-9f688e26c6ad8890ce8c5ea4 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 29. By applying the sectorial regulation of 10 hours per day, the employer may adjust the working
week referred to in Article 8 to the needs of production by increasing or reducing the maximum weekly
working time by 10 hours.
4.4.5.2 The additional hours.
```

### fps-employment-posting-sheet-pc124-en p-b44440f33bf8ec0b7fe32e8f (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12
months.
The employer determines the beginning and end of this period in his application deed, if he fails to do
so, the period is determined from 1 April to 31 March of the following year.
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week
according to an agreement between the employer and the Trade Union delegation in the following
cases:
• Work undergoing the influence of the tides;
• Work which, because of its special nature, is subject to interruptions of varying duration;
JC 124 29
Latest modification: 13/10/2026
• Work carried out by specialized teams for the maintenance and repair of company equipment.
In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done
according to an agreement between the employer and the blue collar worker.
```

### fps-employment-posting-sheet-pc124-en p-dac06528176c6ee3041c7ed8 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 12. This Agreement does not change the free choice of the companies to apply the general regime
of the flexible working week, as organized by the provisions of art.20bis of the Labour Act of 16 March
1971.
4.4.4.2 Sectorial regulation
4.4.4.2.1 Subsection 1. Principle
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2 De in §1 voorgeschreven regel, geldt onder § 2 La règle définie au § 1 e r s'applique notamment
meer voor: à:
• het loon verloren wegens de carensdag zoals • la rémunération perdue en raison du jour de
bepaald in artikel 52, §1, tweede lid van de wet carence prévu à l'article 52, § 1 e r , deuxième
van 3 juli 1978 betreffende de arbeidsovereen- alinéa, de la loi du 3 juillet 1978 relative aux
komsten; contrats de travail;
• het loon verschuldigd voor een afwezigheids- • la rémunération due pour un jour d'absence
dag bedoeld bij artikel 30 van voornoemde wet visé à l'article 30 de la loi du 3 juillet 1978
van 3 juli 1978 (kort verzuim); précitée (petits chômages);
• het loon verschuldigd voor een feestdag over- • la rémunération due pour un jour férié en
eenkomstig artikel 14 van de wet van 4 januari application de l'article 14 de la loi du 4 janvier
1974 betreffende de feestdagen. 1974 relative aux jours fériés.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-7926c6e52eb96b8d735a488d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De compensatie gebeurt door één inhaalrust- § 2. La compensation s'opère à raison d'un jour de
dag per 8 bijkomende uren die werden gepres- repos par tranche de 8 heures complémentaires
teerd. Zij moet aan de betrokken arbeiders worden prestées. Elle doit être octroyée aux ouvriers
toegekend tijdens de ononderbroken période van concernés durant la période ininterrompue de 12
12 maanden, bedoeld in artikel 48, zodra: mois visée à l'article 48 dès que survient:
• één of meerdere dagen slecht weer voor- • une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben;
• zich een période van gebrek aan werk om • une période de manque de travail pour causes
economische redenen aandient die, indien er économiques qui, à défaut de repos, aurait
geen rustdagen waren geweest, de tijdelijke justifié la mise en chômage temporaire de ces
werkloosheid van deze arbeiders zou ouvriers.
gerechtvaardigd hebben.
```

### pc124-cao-2005-12-22-working-time p-b699af3c3138ed6b484961c7 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De rust mag slechts op andere ogenblikken § 3. Le repos ne peut être octroyé à d'autres
dan bedoeld in paragraaf 2 worden toegekend moments que ceux visés au paragraphe 2 que
wanneer: dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragraaf 2 wor- • les journées ou périodes déterminées par le
den bepaald, onvoldoende zijn om het saldo paragraphe 2 sont insuffisantes pour résorber
van bijkomende uren weg te werken vôôr het le solde d'heures complémentaires avant la fin
einde van de ononderbroken période van 12 de la période ininterrompue de 12 mois visée à
maanden, bedoeld in artikel 48. l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e6c928bee848122efab82903 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 18. De bij artikel 17 bedoelde inhaalrust Article 18. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 17 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié du repos compensatoire
bepalingen van dit artikel 17 had genoten. conformément aux dispositions de cet article 17.
```

### pc124-cao-2005-12-22-working-time p-f9067ba0ac580f4270931905 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 19. De bepaling van artikel 17, § 3 doet Article 19. La disposition de l'article 17, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la limite
de interne grens van 130 uren, vastgesteld bij interne des 130 heures déterminée par l'article 3
```

### fps-employment-posting-sheet-pc124-en p-3f38561865cc3f8c9e2292f7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 36. The blue collar workers involved in the application of labour legislation referred to in Chapter
IV, Section 2, or Chapter V, shall be employed with a permanent employment contract or an
employment contract for a specific project.
4.4.6.2 Compliance with the average working hours
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-5c90e93e41e1fa77bf18743b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 50. Indien de inhaalrust niet kan worden Article 50. Lorsque le repos compensatoire ne
toegekend vôôr het einde van de arbeids- peut être octroyé avant la fin du contrat de travail,
overeenkomst moet het loon voor de bijkomende la rémunération des heures complémentaires doit
uren worden betaald, uiterlijk op de eerste être payée au plus tard au premier jour de paie qui
betaaldag die volgt op de datum waarop de suit la date à laquelle le contrat de travail a pris fin.
arbeidsovereenkomst eindigt.
Afdeling 4. Loondocumenten Section 4. Documents de paie
```

### pc124-cao-2005-12-22-working-time p-e5d66ea11cd43200b45c0dd7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 51. Bij elke definitieve betaling van het Article 51. Lors de chaque règlement définitif de la
maandloon: rémunération du mois, l'employeur:
• vermeldt de werkgever in de afrekening voor • mentionne dans le décompte remis à l'ouvrier
de arbeider het aantal bijkomende uren waar- le nombre d'heures complémentaires pour
voor de betaling is uitgesteld overeenkomstig lequel la rémunération est différée
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### employment-contracts-act-1978 p-0db8b87f75a395f4ba491d6b (context by lk-b3824891-1ad6-4824-9c25-b5c417771008)

```text
Art. 3bis.<W 2007-06-03/81, art. 5, 068; Inwerkingtreding : 02-08-2007> Een arbeidsovereenkomst ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met een papieren arbeidsovereenkomst ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van dit artikel worden verstaan onder :
1� " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2� " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van dit artikel wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.
----------
(1)<W 2016-07-21/40, art. 35, 083; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### employment-contracts-act-1978 p-bd67086c57570ba91f50d38d (cited by lk-b3824891-1ad6-4824-9c25-b5c417771008)

```text
Art. 3ter.<Ingevoegd bij W 2007-06-03/81, art. 17; Inwerkingtreding : 02-08-2007> � 1. [2 In het kader van de individuele arbeidsrelatie tussen de werkgever en werknemer kunnen de documenten bedoeld in artikel 21 van deze wet elektronisch worden verstuurd en opgeslagen.]2
� 2. Bij onderling akkoord dat eveneens langs elektronische weg kan worden gesloten, bepalen de werknemer en de werkgever welke van in de vorige paragraaf bedoelde documenten elektronisch verstuurd en opgeslagen worden. Het onderlinge akkoord geldt minstens voor het lopende kalenderjaar.
Na het verstrijken van het in het vorige lid bedoelde kalenderjaar kan zowel de werknemer als de werkgever eenzijdig op het in het vorige lid bedoelde onderlinge akkoord terugkomen door op heldere en ondubbelzinnige wijze te kennen te geven dat ��n of meerdere documenten in het kader van de individuele arbeidsrelatie opnieuw in papieren vorm moet worden meegedeeld.
De mededeling in papieren vorm van de in de vorige paragraaf bedoelde documenten gaat in op de eerste dag van de tweede maand die volgt op de in het vorige lid bedoelde kennisgeving.
� 3. De in de eerste paragraaf bedoelde documenten die elektronisch worden verstuurd en opgeslagen, worden eveneens verstuurd naar en opgeslagen bij een verlener van een elektronische archiveringsdienst. De verlener van een elektronische archiveringsdienst bezorgt zo snel mogelijk een elektronisch ontvangstbewijs. Het elektronische ontvangstbewijs vermeldt de identiteit van de ontvangende werknemer, de aard van het verzonden document en het moment van ontvangst van dit document.
De elektronische opslag bij de verlener van een elektronische archiveringsdienst is kosteloos in hoofde van de werknemer en dient - zonder afbreuk te doen aan langere archiveringstermijnen die bepaald zijn bij wet, decreet of reglement - gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot de bewaarde documenten is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met de bij hem bewaarde documenten. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst de documenten, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van hetzelfde document dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk aan de door de Koning aangewezen ambtenaren het exemplaar van het document kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.
----------
(1)<W 2016-07-21/40, art. 36, 083; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 8, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-4e88dd1cc1efc333a5abf3ab (context by lk-b3824891-1ad6-4824-9c25-b5c417771008)

```text
Art. 3quater. <Ingevoegd bij W 2007-06-03/81, art. 18; Inwerkingtreding : 02-08-2007; neemt de inhoud op van het vorige art. 3bis> <W 10-3-1980> Iedere apotheker die beroepsarbeid verricht in een voor het publiek opengestelde apotheek, wordt geacht verbonden te zijn door een arbeidsovereenkomst voor bedienden ten aanzien van de natuurlijke of rechtspersoon die eigenaar of huurder is van de apotheek, tenzij het tegendeel wordt bewezen.
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (cited by lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kl
[... 5319 characters after]
```

### flemish-vlarem-ii-1995 p-be700103fc8829b8136b1ea3 (cited by lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6)

```text
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
a) | inerte afvalstoffen | 2 | O,T | | | A
b) | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | 2 | O,T | | | A
c) | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | 1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | B
d) | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | A
e) | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
1° | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
2° | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
3° | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | A | M2 | B
4° | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
a) | inerte afvalstoffen, met een opslagcapaciteit van:
1° | maximaal 1000 m3 | 2 | O,T | | | A
2° | meer dan 1000 m3 | 1 | O,T | B | M2 | A
b) | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
1° | maximaal 100 ton | 2 | O,T | | | A
```

### flemish-vlarem-ii-1995 p-e2241d167f93a8b2a551daca (context by lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6)

```text
2° | meer dan 100 ton | 1 | O,T | B | M2 | B
c) | niet-gevaarlijk schroot, met een opslagcapaciteit van:
1° | maximaal 10 ton | 3 | | | | O
2° | meer dan 10 ton tot en met 100 ton | 2 | O,T | | | A
3° | meer dan 100 ton tot en met 500 ton | 2 | O,T | B | | B
| 4° | meer dan 500 ton | 1 | O,T | B | M2 | B
d) | voertuigwrakken met een opslagcapaciteit van:
| uitzonderingen:
1° | ...
2° | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
1° | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | 3 | | | | O
b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | 3 | | | | O
2° | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | 2 | O,T | | | A
b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | 2 | O,T | | | A
3° | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | 1 | O,T | B | M2 | B
e) | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | 1 | O,T | B | M2 | B
f) | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | A
g) | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-d0fb4313ed41f1982917feb9 (context by lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6)

```text
ART 1. (vanaf 2026-11-03)
Dit besluit voorziet in de omzetting van richtlijn 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-82098393bc33fb962bb40abc (cited by lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6)

```text
ART 74. (vanaf 2026-11-03)
Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-320a489a5918e8f01b126bcd (context by lk-ca835b0c-ce69-4a9d-bce8-0c6db48a93b6)

```text
ART 75. (vanaf 2026-11-03)
```

