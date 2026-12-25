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
  "seconds": 15.0,
  "detail": "run by the remote factory executor at 03d77ed1972f9c7b7ed03b4d3e96bda38e0fedc3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.7,
  "detail": "run by the remote factory executor at 03d77ed1972f9c7b7ed03b4d3e96bda38e0fedc3"
 }
]
```

## lk-006307b3-6551-48dd-8636-663c23e1dee2

- inputSha256: `7ce550a710ffbb74b936522ce6ad2ea1f4bb8bc3fd8895b702128efab2e6018a`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (cited), pc124-cao-2026-10-15-flexi-jobs/p-b58bca995ffbbcec12fc3f6e (context), pc124-cao-2026-10-15-flexi-jobs/p-6f96d149865dec9f0607a729 (cited), pc124-cao-2026-10-15-flexi-jobs/p-7298866a6eadbe7abb337dc1 (cited), pc124-cao-2026-10-15-flexi-jobs/p-fd31282f00801ccb013ac038 (cited), pc124-cao-2026-10-15-flexi-jobs/p-3b75581616381826aee85d26 (context), flexi-job-scope-royal-decree-2026-08-30/p-c0b328941813338028eb2e5a (context), flexi-job-scope-royal-decree-2026-08-30/p-00a79072881f01be5483358c (cited), flexi-job-scope-royal-decree-2026-08-30/p-e0dd85a907d3aa755f5684bf (context), flexi-job-scope-amendment-royal-decree-2026-11-29/p-4ac721a6b60ebbfff5bf8fa4 (context), flexi-job-scope-amendment-royal-decree-2026-11-29/p-1bd715d5b2304011c02794fe (cited), flexi-job-scope-amendment-royal-decree-2026-11-29/p-392a583df0eace765e5fdd96 (context), rsz-dmfa-flexi-scope/p-def10e3e03c60e253fc4498f (context), rsz-dmfa-flexi-scope/p-370723642dec6a3e1d4aba54 (cited), rsz-dmfa-flexi-scope/p-911fa25ed8f1c1f0e3be4805 (context), rsz-dmfa-flexi-scope/p-ff6d88289049ddd57931dc16 (context), rsz-dmfa-flexi-scope/p-bf42e845795e588c17b7dfc4 (cited), rsz-dmfa-flexi-scope/p-298d563123627eabaf6d1f93 (context), liantis-flexi-job-sector-exclusions/p-a64cb4ac99c9a9123b0b9c69 (context), liantis-flexi-job-sector-exclusions/p-deb2cae32b43a721a85a259f (cited), liantis-flexi-job-sector-exclusions/p-c85733714548a265aab1e442 (context), pc124-cao-2026-10-15-flexi-jobs/p-8b0f6ed37977fcfbed76c1f2 (cited), pc124-cao-2026-10-15-flexi-jobs/p-d4e3db47c08c1d863046aa36 (cited), pc124-cao-2026-10-15-flexi-jobs/p-9e5fd1d257cf07c94ef1355c (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-006307b3-6551-48dd-8636-663c23e1dee2","kind":"prohibition","title":"PC 124 (construction) sector agreement, 1 July 2026 to 30 June 2027: no flexi-job as a blue-collar worker for works on temporary or mobile sites that need the basic safety training, except pensioners with that training (agreement of 15 October 2026, 202768/CO/124; not in a royal decree)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"ondernemingen die onder het Paritair Comité"},{"id":"e2","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"eveneens van toepassing op de uitzendkrachten"},{"id":"e3","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-6f96d149865dec9f0607a729","quote":"Artikel 3. Een flexi-job tewerkstelling als"},{"id":"e4","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-7298866a6eadbe7abb337dc1","quote":"artikel 1 is uitgesloten voor het uitvoeren op een"},{"id":"e5","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-fd31282f00801ccb013ac038","quote":"gehouden is een basisveiligheidsopleiding te"},{"id":"e6","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-fd31282f00801ccb013ac038","quote":"De uitsluiting bedoeld in het vorig lid impliceert"},{"id":"e7","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-2e2a59ea9e9e8f7313ec3eae","quote":"(gedeeltelijke) uitsluiting in principe opgenomen"},{"id":"e8","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"Worden uitgesloten van het toepassingsgebied van hoofdstuk 2, afdelingen 1 tot 4, van de wet van 16 november 2015"},{"id":"e9","sourceId":"flexi-job-scope-amendment-royal-decree-2026-11-29","passageId":"p-1bd715d5b2304011c02794fe","quote":"(PC 121) met uitzondering van gepensioneerden"},{"id":"e10","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-370723642dec6a3e1d4aba54","quote":"Geheel of gedeeltelijke sectoruitsluitingen (Opt-outs)"},{"id":"e11","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-bf42e845795e588c17b7dfc4","quote":"Instructies 2026/4"},{"id":"e12","sourceId":"liantis-flexi-job-sector-exclusions","passageId":"p-deb2cae32b43a721a85a259f","quote":"Voorlopig zijn er geen andere sectoren bekend waarvoor dit koninklijk besluit een uitsluiting of beperking zou invoeren"},{"id":"e13","sourceId":"liantis-flexi-job-sector-exclusions","passageId":"p-deb2cae32b43a721a85a259f","quote":"Zolang het koninklijk besluit niet gepubliceerd is, kan de RSZ de uitsluiting niet controleren."},{"id":"e14","sourceId":"liantis-flexi-job-sector-exclusions","passageId":"p-deb2cae32b43a721a85a259f","quote":"De vraag is of de inspectie toezicht sociale wetten een werkgever zal sanctioneren als hij of zij flexi-jobwerknemers tewerkstelt als die uitsluiting enkel in een cao en niet expliciet in het KB is opgenomen."},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-8b0f6ed37977fcfbed76c1f2","quote":"artikel 3, 1e lid mogen gepensioneerden onder"},{"id":"e16","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-d4e3db47c08c1d863046aa36","quote":"basisveiligheidsopleiding zoals bepaald in"},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op"},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"30juni 2027."},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst vervangt de collectieve arbeidsovereen"}],"actor":{"text":"Employers under PC 124 and the blue-collar workers they employ, and temporary agency workers placed with them and their agencies.","evidenceIds":["e1","e2"]},"action":{"text":"Flexi-job employment as a blue-collar worker is excluded for carrying out, on a temporary or mobile construction site, works to realise the structure as meant in art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"For all other activities PC 124 undertakings can conclude flexi-job contracts under the Act of 16 November 2015.","evidenceIds":["e6"]},{"text":"The agreement itself notes that a partial exclusion is in principle laid down in a royal decree. Neither archived royal decree on flexi-job scope names PC 124.","evidenceIds":["e7","e8","e9"]},{"text":"RSZ DmfA instructions 2026/4 (INSTRUCTION, not law): the list of sector exclusions does not name PC 124.","evidenceIds":["e10","e11"]},{"text":"Liantis (SECONDARY_SOURCE, commentary, 2 October 2026): it knew of no other sector than PC 121 that the decree would exclude, even where sector agreements existed; RSZ cannot check an exclusion until the decree is published, and it is uncertain whether the labour inspectorate would sanction an employer for an exclusion that is only in a collective agreement and not in the royal decree.","evidenceIds":["e12","e13","e14"]}],"exceptions":[{"text":"PC 124 exception to that exclusion: pensioners (statutory or early pension) who meet the art. 50bis basic safety training conditions may be hired on a flexi-job contract for those site works.","evidenceIds":["e15","e16"]}],"timing":[{"text":"In force from 1 July 2026 to 30 June 2027. It replaces the agreement of 16 July 2026 (201194/CO/124).","evidenceIds":["e17","e18","e19"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6c692831-196c-4578-9d02-624ca5cb7e9e, which joined rules with different periods. This record holds the PC 124 sector agreement of 15 October 2026. The original keeps its text and history.","Partly answered: the royal decrees on flexi-job scope (lk-2be18f92-0652-46d2-b406-1ac7506c488a, lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8) do not include the PC 124 exclusion, and no other royal decree adopting it, nor a decree making agreement 202768/CO/124 generally binding, was found in the archive. That is absence of evidence in what was searched, not proof that no decree is in preparation. Still open: whether a later royal decree will take in the exclusion, whether the agreement will be declared generally binding, and whether it binds employers outside the signatory organisations meanwhile.","Art. 2, third paragraph, of the agreement states that if its criteria cannot be taken into a royal decree, its limits still apply and can be enforced through a declaration making the agreement generally binding; no such declaration is archived. The conflict between the agreement and the royal decrees is recorded as conflict 9 in Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d.","Inference, not settled by any text: the agreement was concluded after 30 September 2026, so under art. 2, § 5, of the Act its exclusion would normally reach at the earliest the royal decree in force on 1 January 2028, unless RSZ still processed a late request. The decree of 29 November 2026 for 1 January 2027 does not name PC 124. Whether PC 124 sent a unanimous request to RSZ, and when, is not in the archive.","General rule: lk-1d432c5d-54b7-4a26-ad8e-9decc879404a. The effect of the PC 124 exclusion on the income-tax exemption for flexi-jobs was not analysed. The agreement's arts. 5 to 7 (no meal vouchers, no sector contributions and benefits, information of the union delegation) are not summarised here; for contributions see lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45.","Flie has no flexi-job payroll feature and this record is not a basis for any automatic block.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e17"],"note":"Art. 8 of the agreement. It was concluded on 15 October 2026 and replaces the agreement of 16 July 2026."},"applicationUntil":{"status":"KNOWN","value":"2027-07-01","evidenceIds":["e18"],"note":"Exclusive: the agreement expires on 30 June 2027 (art. 8). It can be ended earlier with one month's notice; without a new agreement the exclusions lapse."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6c692831-196c-4578-9d02-624ca5cb7e9e","evidenceIds":["e3"],"note":"This record holds the PC 124 sector agreement of 15 October 2026."}]}
```

## lk-17cc968d-1970-42f2-986e-5f87cbad773c

- inputSha256: `2c0669e992466ac01cb9fedf687a724688af5a0fe704b6f38fc0ca641f3f9f80`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-bd6e71ea3892b096e1166bd2 (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-47fd283ef72a6d1286e832cb (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-e6e090a2fe34a6d408c84186 (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-18c4f2daec81123e2e6acfac (cited), pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution/p-61ed627d52f6cd5d0651970d (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-1c03b2465496a3f867e6b7fd (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-54a45c9dc22841b49021946f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-afa9a84d7aecffce3f4adb75 (context), pc124-cao-2006-02-09-fbz-contribution/p-a62aae002e3b01b86450b873 (context), pc124-cao-2006-02-09-fbz-contribution/p-e2ae9596a79c95bbe4ce20b7 (cited), pc124-cao-2006-02-09-fbz-contribution/p-4d18492c68a21af2dc5df3ff (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17cc968d-1970-42f2-986e-5f87cbad773c","kind":"financial","title":"Flat-rate contribution to Constructiv for the third quarter of 2026 only (1 July 2026 to 30 September 2026): EUR 644.00 (A), 633.00 (B and C) or 553.00 (D) per manual worker, reduced for workers under 25 at first hiring (agreement 200169/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-bd6e71ea3892b096e1166bd2","quote":"Neerlegging-Dépôt: 20/05/2026\n' Regist.-Enregistr.: 11/06/2026\nN°: 200169/CO/124"},{"id":"e2","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-47fd283ef72a6d1286e832cb","quote":"Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la\ncollectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004\n2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de\naan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro\nstructiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant\nhet kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 3ième\nbijdrage voor het 3e kwartaal van 2026."},{"id":"e3","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-e6e090a2fe34a6d408c84186","quote":"Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation\nbijdrage is voor het 3e kwartaal van 2026 forfaitaire pour le 3ième trimestre de 2026 est fixé\nvastgesteld op: à:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n644,00 633,00 633,00 553,00\n3e kwartaal 2026 3ième trimestre 2026\nEUR EUR EUR EUR"},{"id":"e4","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-18c4f2daec81123e2e6acfac","quote":"Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les\nvolgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les\njuni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au\nogenblik van de eerste indiensttreding bij de moment du premier engagement chez\nbetrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint\nniet hebben bereikt: l'âge de 25 ans:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n444,00 433,00 433,00 353,00\n3e kwartaal 2026 3ième trimestre 2026\nEUR EUR EUR EUR\nDe bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article\ntoepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre\nindiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur\ndaaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite\nbedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont\nd'application."},{"id":"e5","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-61ed627d52f6cd5d0651970d","quote":"Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de\nkomst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.\ntreedt in werking op 1 juli 2026 en houdt op van Elle entre en vigueur le 1er juillet 2026 et expire le\nkracht te zijn op 30 september 2026. 30 septembre 2026."},{"id":"e6","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-54a45c9dc22841b49021946f","quote":"gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″\nvan de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :\naangeduid, als volgt berekend :\nF x u (c) F x u (c)"},{"id":"e7","sourceId":"pc124-cao-2006-02-09-fbz-contribution","passageId":"p-e2ae9596a79c95bbe4ce20b7","quote":"226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'\ntewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :\nleerovereenkomst' is aangeduid, als volgt"},{"id":"e8","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e9","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e10","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e11","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e12","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e13","sourceId":"pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution","passageId":"p-47fd283ef72a6d1286e832cb","quote":"arbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour\nuitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des\nbeschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission\nhet Paritair Comité voor het Bouwbedrijf paritaire de la Construction."}],"actor":{"text":"PC 124 employers, and temporary-work agencies for the workers they place with them.","evidenceIds":["e13"]},"action":{"text":"Owe the flat-rate contribution to Constructiv on the basis of these quarterly amounts from 1 July 2026 to 30 September 2026. The amount due per worker follows from the performance in the quarter (lk-4e73aa46-efcb-4919-897d-d59f6222cddf).","evidenceIds":["e3","e5"]},"exceptions":[{"text":"Workers hired after 30 June 2007 who were under 25 at their first hiring by the employer: EUR 444.00 (A), 433.00 (B and C) or 353.00 (D), in the quarter of first hiring and the 7 following quarters; after that the full amounts apply.","evidenceIds":["e4"]},{"text":"Employments with the DmfA characteristic 'type of apprenticeship contract' are left out of the flat-rate contribution (art. 3, first paragraph, of the agreement of 3 June 2004, as replaced by the agreement of 9 February 2006).","evidenceIds":["e6","e7"]},{"text":"Workers under a flexi-job contract, from 1 July 2026 to 30 June 2027: the contribution is not due for them (art. 6 of the PC 124 agreement of 15 October 2026, 202768/CO/124, and the agreement of 16 July 2026 that it replaced; full record with its limits: lk-a152829a-8c45-46fc-bb89-cc7000f202b0).","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"The agreement is concluded for a fixed term, from 1 July 2026 to 30 September 2026. It was deposited 20 May 2026, registered 11 June 2026, under number 200169/CO/124.","evidenceIds":["e5","e1","e2"]}],"quantities":[{"text":"EUR 644.00, 633.00, 633.00 and 553.00 a quarter for categories A, B, C and D (construction index codes 024/224, 054/254, 044/244 and 026/226).","evidenceIds":["e3"]}],"limitations":["Agreement 200169/CO/124 of 7 May 2026, deposited 20 May 2026, registered 11 June 2026, implements art. 4 of the agreement of 3 June 2004 (72150/CO/124), which is not archived in its original text. No royal decree making agreement 200169/CO/124 generally binding is archived.","These amounts have expired. The amounts for the fourth quarter are in lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d.","The categories are read from their letters and construction index codes; their activities are listed, not exhaustively, in art. 6 of agreement 134503/CO/124 (p-a47b22687a78f24f2fc904b6, p-7dd61f137c45625004635435, p-4d4d4aca91b26b8b74889527, p-be9067242cae9414e4c1d12f).","That this is the contribution of art. 29, 6° of the statutes is read from the matching wording in art. 32, § 2 (lk-7b973718-2cd1-4219-9e21-81221d70c22b).","No royal decree making agreement 202768/CO/124 or 201194/CO/124 generally binding was found in the archive, so whether the flexi-job exception binds employers that are not members of a signatory organisation is not settled here.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Split on 25 December 2026 from lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45; this record states only the flat-rate amounts for the third quarter of 2026.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5"],"note":"Start of the fixed-term agreement."},"applicationUntil":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e5"],"note":"Exclusive: the agreement ends on 30 September 2026."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","evidenceIds":["e3"],"note":"Successor for the flat-rate amounts for the third quarter of 2026."}]}
```

## lk-23236fa4-f425-4b38-80bf-a78114252b06

- inputSha256: `d82f27c499248521c23fc25cb1e84e161150a9d24d1ad78898e9574d8e334158`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-afe74e8e30f4004fb79b57a3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-638e29f8862107375ff24e08 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-travel-cao-binding-2015-04-10/p-1cd0f8e16e414ccd4c827a74 (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (cited), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-908af538f7b48cd2a5488059 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1774c025f5c2f40e3e9cbad6 (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23236fa4-f425-4b38-80bf-a78114252b06","kind":"obligation","title":"Historical (1 January 2011 to 30 June 2014): PC 124 employer contribution to commuting costs and mobility allowance under the agreement of 13 October 2011, art. 30","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-638e29f8862107375ff24e08","quote":"De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"§ 2. De werkgever moet tussenkomen in de kosten die de arbeider"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"De arbeider die zich met de fiets verplaatst ontvangt een fietsvergoe-"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"Art. 5. Voor zover de werkelijke totale afstand die per dag wordt"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e22","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"schuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e23","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e25","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e30","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"1 0,1237"},{"id":"e33","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1cb9e8912d8cdb4518420f97","quote":"9 1,1133\n10 11,20 0,4850 1,2370"},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-361fb58c775d0aeec5ef0350","quote":"1 3,90 0,1316"},{"id":"e35","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"buiten de werkuren met een voertuig ter beschikking gesteld door de"},{"id":"e36","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e37","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"de eerste kilometer. Bestaande onkostenvergoedingen die minstens"}],"actor":{"text":"PC 124 employers of workers commuting between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule of the 2011 agreement (1 January 2011 to 30 June 2014): had to contribute to commuting costs: reimbursement of travel costs based on rail tariffs when the worker travels by own means, plus a mobility allowance, which is also due when travelling in an employer-provided vehicle (for the 10 km minimum per day and the driver of staff, whose allowance is set from the first kilometre, see the exceptions).","evidenceIds":["e2","e3","e30"]},"conditions":[{"text":"Workers travelled by their own means unless the employer provided a vehicle.","evidenceIds":["e1"]},{"text":"With an employer vehicle, travel-cost reimbursement covered home to pick-up point, and the mobility allowance covered the whole trajectory; the pick-up point was agreed at company level.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site. For the driver of staff, see the next exception.","evidenceIds":["e24","e25","e26","e27","e28"]},{"text":"Driver of staff until 30 June 2014 (art. 30, § 5, of the 2011 text): the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer receives a corrected mobility allowance per kilometre actually travelled from the first kilometre, so not only from a daily distance of 10 km: EUR 0.1237 per kilometre, EUR 0.1316 from 1 January 2012. The annexed scales B list driver amounts from 1 km and no passenger amounts below 10 km. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e29","e30","e31","e32","e33","e34"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e14","e15","e12","e13","e16"]},{"text":"What followed: art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 2 of the 2014 agreement repeats the employer contribution (rail-tariff based reimbursement plus mobility allowance, also with an employer vehicle, and the pick-up point rule) and adds that a worker travelling by bicycle receives a bicycle allowance instead of both. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Differences in the 2014 agreement (context, recorded in lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9): the ordinary mobility allowance is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled, while the reimbursement of travel costs is due from the first kilometre (arts. 4 and 5); the driver of staff keeps the corrected mobility allowance of EUR 0.1316 per kilometre from the first kilometre (art. 5; for its end, see lk-37729e04-d652-4635-9d60-c67f5b99ee87).","evidenceIds":["e20","e21","e22","e23","e36","e37","e35"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e17","e18","e19","e12","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and are not compared here.","Historical text only; do not use as the current rule. The current rule is art. 2 of the PC 124 travel agreement of 30 September 2019 (pc124-cao-2019-09-30-travel): lk-940116fc-c2fe-44fd-b947-c654e43af560; the mobility allowance itself is in lk-110377b1-8485-4e3d-a7bd-856be708a419, the bicycle allowance that replaces both in lk-1983b488-67dc-458e-af80-61a4e74a59df. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","The royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721). General binding force from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date. The 2014 agreement is itself history from 1 December 2019.","That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. Art. 30, § 3, of the 2011 text exempts the employer below 10 km without naming this driver among its exceptions, and the opening sentences of art. 30, § 5, and of art. 5 of the 2014 agreement tie the mobility allowance to that minimum; neither text settles the relation expressly."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e14"],"note":"Art. 35 of the agreement of 13 October 2011. Generally binding from 11 October 2011 at the earliest (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e11","e10"],"note":"Exclusive: art. 11 of the agreement of 12 June 2014 replaces chapter 15 of the 2011 agreement from 1 July 2014."},"transitional":[{"text":"From 1 January 2012: the 10 km exemption no longer applied to travel by own means directly to a mobile site at the employer's request without collective transport, and the driver allowance rose from EUR 0.1237 to EUR 0.1316 per kilometre.","evidenceIds":["e27","e28","e30"]}],"verifiedOn":"2026-12-25"}}
```

## lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260

- inputSha256: `b7dd3bec2beffb217f5191ffe08a835c78bc1fb7186801df22d3884e9e21ea04`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (context), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (cited), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-908af538f7b48cd2a5488059 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1774c025f5c2f40e3e9cbad6 (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260","kind":"threshold","title":"PC 124 commuting allowances: actual kilometres and 10 km exemption (historical: 2011 text from 1 January 2011 to 30 June 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"met toepassing van de routeplanner Mappy beschikbaar op het internet"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"Art. 5. Voor zover de werkelijke totale afstand die per dag wordt"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e13","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"Vanaf 1 februari 2016 met toepassing van de"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"routeplanner Google Maps beschikbaar op het"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e24","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e27","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e28","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e29","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e30","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e33","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"1 0,1237"},{"id":"e35","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1cb9e8912d8cdb4518420f97","quote":"9 1,1133\n10 11,20 0,4850 1,2370"},{"id":"e36","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-361fb58c775d0aeec5ef0350","quote":"1 3,90 0,1316"},{"id":"e37","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"buiten de werkuren met een voertuig ter beschikking gesteld door de"},{"id":"e38","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e39","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"de eerste kilometer. Bestaande onkostenvergoedingen die minstens"}],"actor":{"text":"PC 124 employers paying commuting reimbursements and mobility allowances.","evidenceIds":["e1"]},"action":{"text":"HISTORICAL rule (2011 text, 1 January 2011 to 30 June 2014): the employer had to calculate the contributions on actually travelled kilometres, with the method agreed at company level, or by the Mappy route planner when not agreed or disputed. The agreement that applied from 1 July 2014 is described under timing.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For train journeys the distance is always the kilometres stated on the train ticket.","evidenceIds":["e7"]}],"exceptions":[{"text":"Until 30 June 2014: the employer is exempt where the actual total daily distance is under 10 km (for the driver of staff, see below).","evidenceIds":["e3"]},{"text":"The exemption does not apply to travel-cost reimbursement for train journeys, nor where the employer organises no collective transport and asks the worker to travel with own means directly from home to the mobile site.","evidenceIds":["e4","e5"]},{"text":"Driver of staff until 30 June 2014 (art. 30, § 5, of the 2011 text): the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer receives a corrected mobility allowance per kilometre actually travelled from the first kilometre, so not only from a daily distance of 10 km: EUR 0.1237 per kilometre, EUR 0.1316 from 1 January 2012. The annexed scales B list driver amounts from 1 km and no passenger amounts below 10 km. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e31","e32","e33","e34","e35","e36"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e21","e22","e19","e20","e23"]},{"text":"The last exception (own means directly to mobile site) applies from 1 January 2012.","evidenceIds":["e6"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement changes the 10 km rule: art. 3 keeps actual kilometres, the company-level method and the Mappy route planner on dispute, art. 4 makes the travel-cost reimbursement due from the first kilometre, and art. 5 keeps the 10 km minimum only for the ordinary mobility allowance (due for all kilometres once the actual daily distance is at least 10 km), while the corrected mobility allowance of the worker who carries staff outside working hours with a vehicle provided by the employer (EUR 0.1316 per kilometre) is set from the first kilometre. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e15","e16","e17","e18","e19","e20","e37","e38","e39"]},{"text":"From 1 February 2016 the PC 124 agreement of 11 February 2016 (132620/CO/124) replaces art. 3, second paragraph, of the 2014 agreement: on dispute or without a company-level method, kilometres are set with Mappy until 31 January 2016 and with Google Maps from 1 February 2016, taking the route actually travelled into account. That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e13","e14","e27","e28","e29","e30","e19","e20","e23"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e24","e25","e26","e19","e20"]}],"quantities":[{"text":"Actual total daily distance below 10 km; for the driver of staff the allowance is set from the first kilometre.","evidenceIds":["e3","e32"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and are not compared here.","Historical text only; do not use as the current rule. The current rules are art. 3 of the PC 124 travel agreement of 30 September 2019 (actual kilometres, method agreed at company level, Google Maps instead of Mappy on dispute): lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c; and art. 5 § 1 (mobility allowance for all kilometres once the actual daily distance is at least 10 km): lk-110377b1-8485-4e3d-a7bd-856be708a419; the allowance of the driver of staff (art. 5 § 5, from the first kilometre) is in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","The royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721). From 1 July 2014 the travel-cost reimbursement is due from the first kilometre (art. 4) and only the ordinary mobility allowance keeps the 10 km minimum (art. 5); the exemption recorded here applies until 30 June 2014. Agreement 132620/CO/124 of 11 February 2016 (pc124-cao-2016-02-11-travel-baremas, made generally binding by the royal decree of 20 January 2017, Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20, so generally binding from 27 February 2016, see timing) switched from Mappy to Google Maps from 1 February 2016, as the 2019 agreement also has. General binding force from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date. The 2014 agreement is itself history from 1 December 2019.","That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. Art. 30, § 3, of the 2011 text exempts the employer below 10 km without naming this driver among its exceptions, and the opening sentences of art. 30, § 5, and of art. 5 of the 2014 agreement tie the mobility allowance to that minimum; neither text settles the relation expressly."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e21"],"note":"Art. 35: the 2011 agreement is in force from 1 January 2011. This is the start under the agreement itself; on art. 32 of the Act of 5 December 1968 it is generally binding from 11 October 2011 at the earliest (see timing). The exception for travel with own means directly to the mobile site and the driver amount of EUR 0.1316 apply only from 1 January 2012."},"applicationUntil":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e18"],"note":"Exclusive. Art. 11 of the agreement of 12 June 2014, in force 1 July 2014, replaces chapter 15 of the 2011 agreement; 30 June 2014 was the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-332f1873-a5e5-436c-a591-c294e7148184

- inputSha256: `76ad8a2fee1d2a977b605ca32fc8275c88764632a7cf9ca1240526a19952163b`
- dependencyDigests: `{}`
- passages: pc124-cao-2016-06-30-constructiv-safety-contribution/p-658393c52a655724b3ef3091 (context), pc124-cao-2016-06-30-constructiv-safety-contribution/p-e5838106bfbd8fb683759b34 (cited), pc124-cao-2016-06-30-constructiv-safety-contribution/p-acf4ef56f163ec57aaf8c09c (cited), pc124-cao-2016-06-30-constructiv-safety-contribution/p-8effa67031887c851425994d (context), pc124-cao-2016-06-30-constructiv-safety-contribution/p-13426106ac224b727c8a9f15 (cited), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context), rsz-fbz-table-2026-4/p-538837d561018694f038b57d (context), rsz-fbz-table-2026-4/p-f62dfb786e1af6068d8b30cb (cited), rsz-fbz-table-2026-4/p-45637ade82040cee111335d9 (context), rsz-fbz-table-2027-1/p-dfed7e1544efde0d449a6201 (context), rsz-fbz-table-2027-1/p-38f4bc3f882cf86bc8b4c4f1 (cited), rsz-fbz-table-2027-1/p-344628f79df41f2dd359507d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-332f1873-a5e5-436c-a591-c294e7148184","kind":"financial","title":"Wage-based contributions to Constructiv since 1 October 2016 (agreement 134503/CO/124 of 30 June 2016, arts. 8 and 9): 10.27% for part of the statutory holiday pay and 0.40% for competence management and well-being, plus 1.5 percentage points for employers with fewer than twenty workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-e5838106bfbd8fb683759b34","quote":"a) 10,27% van het bedrag van het loon, a) 10,27% du montant du salaire, tel que fixé\nvastgesteld zoals in artikel 7, ter à l'article 7, pour financer une partie du\nfinanciering van een deel van het wettelijk pécule de vacances légal\nvakantiegeld\nb) 0,40% van het bedrag van het loon, b) 0,40% du montant du salaire tel que fixé à\nvastgesteld zoals in artikel 7, ter l'article 7, pour financer des missions dans"},{"id":"e2","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-acf4ef56f163ec57aaf8c09c","quote":"Artikel 9. De in artikel 8 vastgestelde bedragen Article 9. Les taux fixés à l'article 8 sont majorés\nworden met 1,5% vermeerderd voor de de 1,5% pour les employeurs occupant moins de\nwerkgevers die minder dan twintig werknemers vingt travailleurs.\ntewerkstellen."},{"id":"e3","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-13426106ac224b727c8a9f15","quote":"Artikel 11. Deze cao treedt in werking op 1 Article 11. La présente CCT entre en vigueur le\noktober 2016. 1er octobre 2016."},{"id":"e4","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e5","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e6","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e7","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e8","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e9","sourceId":"pc124-cao-2016-06-30-constructiv-safety-contribution","passageId":"p-acf4ef56f163ec57aaf8c09c","quote":"De bijkomende bijdrage van 1,5% is eveneens La cotisation complémentaire d'1,5% est\nverschuldigd door de erkende uitzendkantoren également due par les agences d'intérim agréées\nvoor de arbeiders die zij ter beschikking stellen van pour les ouvriers qu'elles mettent à la disposition\nbouwbedrijven die minder dan twintig werknemers d'entreprises de construction qui occupent moins\ntewerkstellen. de vingt travailleurs."},{"id":"e10","sourceId":"rsz-fbz-table-2026-4","passageId":"p-f62dfb786e1af6068d8b30cb","quote":"- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.\n- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S."},{"id":"e11","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.\n- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S."}],"actor":{"text":"PC 124 employers and, for the further 1.5%, also recognised temporary-work agencies for manual workers placed with construction firms with fewer than twenty workers.","evidenceIds":["e1","e2","e9"]},"action":{"text":"Owe, next to the flat-rate contribution, 10.27% of the wage to finance part of the statutory holiday pay and 0.40% of the wage for tasks in competence management, career guidance, inflow and well-being at work (art. 8).","evidenceIds":["e1"]},"conditions":[{"text":"Fewer than twenty workers: a further 1.5% ('met 1,5% vermeerderd'; 'bijkomende bijdrage van 1,5%', art. 9). The RSZ tables show that it is added as percentage points of the wage.","evidenceIds":["e2","e9","e10"]}],"exceptions":[{"text":"Workers under a flexi-job contract, from 1 July 2026 to 30 June 2027: the contribution is not due for them (art. 6 of the PC 124 agreement of 15 October 2026, 202768/CO/124, and the agreement of 16 July 2026 that it replaced; full record with its limits: lk-a152829a-8c45-46fc-bb89-cc7000f202b0).","evidenceIds":["e4","e5","e6","e7","e8"]}],"timing":[{"text":"In force from 1 October 2016.","evidenceIds":["e3"]},{"text":"These are not the whole percentage collected: the RSZ tables for the fourth quarter of 2026 and the first quarter of 2027 (instruction, not law) show 13.27% for construction employers with twenty or more workers and 14.77% for smaller ones.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"10.27%, 0.40% and, for employers with fewer than twenty workers, 1.5 percentage points.","evidenceIds":["e1","e2"]}],"limitations":["Wage-based contributions: no royal decree making agreement 134503/CO/124 generally binding was found in the archive, so its general binding force is not established here. Later agreements of the sector still refer to its 0.40% contribution (pc124-training-financing-cao-binding-2024-01-08); no later agreement changing the rates was searched. The difference between the 13.27% of the RSZ tables and 10.27% + 0.40% is 2.60 points. It equals the 2.6% contribution for the pay of the construction rest days in art. 6 of royal decree no. 213 of 26 September 1983 (p-14076ff1293f4eedae72d238; lk-77b1d2b0-fd0b-4430-ad48-62972250ecde), which RSZ also collects for the fund; that match is an inference, because the table gives no breakdown.","No royal decree making agreement 202768/CO/124 or 201194/CO/124 generally binding was found in the archive, so whether the flexi-job exception binds employers that are not members of a signatory organisation is not settled here.","The flat-rate contribution is in lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d and lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5; its calculation in lk-4e73aa46-efcb-4919-897d-d59f6222cddf.","A royal decree of 9 December 2026 on holiday contributions is not archived; whether it affects these rates or the total from 2027 was not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Split on 25 December 2026 from lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45; this record states only the wage-based contributions.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e3"],"note":"Art. 11 of the agreement."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period; no later agreement changing the rates was searched for."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","evidenceIds":["e1"],"note":"Successor for the wage-based contributions."}]}
```

## lk-37729e04-d652-4635-9d60-c67f5b99ee87

- inputSha256: `f531f38372c64c457f565f58cfa600e6e1029106ea5b38a29bfec1b768c21550`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (context), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (cited), pc124-cao-2014-06-12-travel-costs/p-b1a9757e52a3e8c61431a4ed (cited), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (cited), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (cited), pc124-cao-2019-09-30-travel/p-1e70e0e4e2753fab4c9855d0 (cited), pc124-cao-2019-09-30-travel/p-d7fa09f1af2612c418597140 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-1fe001d779309b2ab134adfd (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-bc54708bb6529720269343e3 (context), pc124-cao-2016-02-11-travel-baremas/p-2a03dae56bd7061af2337cd9 (cited), pc124-cao-2016-02-11-travel-baremas/p-86d305abe093f1e32819176b (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37729e04-d652-4635-9d60-c67f5b99ee87","kind":"financial","title":"PC 124 mobility allowance (historical: 1 July 2014 to 30 November 2019): due from 10 km per day; train EUR 0.0870/km; distance bands EUR 0.0516-0.0723/km; driver EUR 0.1316/km (kept by the next agreement until 30 April 2020); not for cyclists, who received a bicycle allowance instead","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"door het basisbedrag te vermenigvuldigen met het parcourus."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"0 tot 59 km € 0,0516 0 à 59 km € 0,0516"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"260 km en meer € 0,0723 260 km et plus € 0,0723"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"L'ouvrier qui conduit du personnel jusqu'au et du lieu"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"l'indemnité de mobilité \"chauffeur\" pour le trajet"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de"},{"id":"e16","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en"},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:"},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"0,1316 per werkelijk afgelegde kilometer"},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-d7fa09f1af2612c418597140","quote":"overschrijdt, zijn er twee chauffeurs."},{"id":"e20","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e21","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Publicatie: 6 april 2020"},{"id":"e22","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-25408edea8ff105577f955e5","quote":"Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e23","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e25","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-2a03dae56bd7061af2337cd9","quote":"280 106,80 20,2440 36,8480 320 108,90 23,1360 42,1120"},{"id":"e29","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e30","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e31","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e32","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e33","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e34","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e35","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"De fietsvergoeding bedraagt 0,22 EUR\nà bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer."},{"id":"e36","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e37","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e38","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e39","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e41","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e42","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e43","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."}],"actor":{"text":"PC 124 blue-collar workers whose actual total daily travel distance is at least 10 km.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019; the driver allowance and its accompanying rules were kept until 30 April 2020 by the next agreement, see timing and lk-4c0758e1-a6d5-407f-b86e-24cff272902b): the mobility allowance was due for all kilometres actually travelled: for train users EUR 0.0870 times the kilometres on the rail card; for other means a base amount per km by total daily distance band (EUR 0.0516 for 0-59 km up to EUR 0.0723 for 260 km and more) times all kilometres; a worker driving staff outside working hours in an employer vehicle receives a corrected allowance of EUR 0.1316 per km from the first km for the whole trip, including the part driven alone; a driver not carrying staff receives the passenger allowance.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e11","e12"]},"conditions":[{"text":"Total actual daily distance of at least 10 km (driver rate: from the first km).","evidenceIds":["e2","e7","e8"]}],"exceptions":[{"text":"A worker who travels by bicycle received, instead of the reimbursement of travel costs (art. 4) and the mobility allowance (art. 5), a bicycle allowance of EUR 0.22 per kilometre actually travelled (art. 6), under the same agreement and for the same period (1 July 2014 to 30 November 2019).","evidenceIds":["e32","e33","e34","e35","e13","e14"]},{"text":"Existing at least equivalent expense arrangements for drivers remain applicable.","evidenceIds":["e8"]}],"timing":[{"text":"The train and distance-band amounts and the 10 km threshold applied from 1 July 2014 until the agreement was replaced from 1 December 2019.","evidenceIds":["e13","e14"]},{"text":"Driver allowance: by way of derogation from the start of the replacing agreement of 30 September 2019 on 1 December 2019, its art. 12 §4 gives the new driver rate of its art. 5 §5 (EUR 0.1579) effect only when the royal decree raising the mobility-allowance ceiling of the royal decree of 28 November 1969 to at least EUR 0.1579 enters into force, and until then keeps in force the corrected allowance of EUR 0.1316 per km actually travelled from the first km for a worker driving staff outside working hours in an employer vehicle, existing at least equivalent arrangements, two drivers above 2 hours per trip and the driver allowance for the whole trip. The royal decree of 26 March 2020 (Art. 1) replaced '0,1316 euro' by '0,1579 euro' in art. 19 of the royal decree of 28 November 1969; published in the Belgian Official Gazette on 6 April 2020, it entered into force on the first day of the month following ten days after publication (Art. 2), 1 May 2020. So EUR 0.1316 applied to drivers until 30 April 2020, while the passenger bands changed on 1 December 2019.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e24","e25","e26","e27"]},{"text":"Binding force of the amendment: the agreement of 11 February 2016 (132620/CO/124) amended the 2014 agreement from 1 February 2016 (route planner and new scales A and B; the per-km mobility amounts stayed the same). That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e36","e37","e38","e39","e26","e27","e40","e29","e30","e31"]}],"quantities":[{"text":"Train EUR 0.0870/km; bands EUR 0.0516-0.0723/km; driver EUR 0.1316/km; two drivers required if a trip exceeds 2 hours.","evidenceIds":["e3","e5","e6","e7","e10"]},{"text":"Scale B annexed to the amending agreement of 11 February 2016 (valid from 1 February 2016) keeps these per-km mobility amounts, e.g. 280 km a day: passenger EUR 20.2440 (= 280 x 0.0723), driver EUR 36.8480 (= 280 x 0.1316).","evidenceIds":["e28","e30","e31","e29"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Next versions: from 1 December 2019 the passenger and train amounts are in lk-110377b1-8485-4e3d-a7bd-856be708a419; the driver allowance is in lk-4c0758e1-a6d5-407f-b86e-24cff272902b (EUR 0.1316, 1 December 2019 to 30 April 2020) and lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778 (EUR 0.1579 from 1 May 2020).","It was amended by the PC 124 agreement of 11 February 2016 (132620/CO/124, archived as pc124-cao-2016-02-11-travel-baremas, in force 1 February 2016, Art. 5; made generally binding by the royal decree of 20 January 2017, Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20, so generally binding from 27 February 2016, see timing), which replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016, Art. 3) and annexed new scales A and B adapted to the rail tariffs of 1 February 2016 (Art. 4). Its annexed scale B keeps the art. 5 per-km mobility amounts (see quantities); other index or rail-tariff scale documents of 2014-2019 are not archived and were not checked. The continuation of EUR 0.1316 for drivers under art. 12 §4 of the 2019 agreement is also recorded in lk-4c0758e1-a6d5-407f-b86e-24cff272902b, and the driver rate of EUR 0.1579 in force since 1 May 2020 in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c and lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778. Proposition lk-626f9514-9255-4ffa-bcc1-726b7479ea6b covers art. 5 §4 (a worker travelling alone in a company vehicle), not the driver carrying staff.","LR5 improvement 2026-12-11: the end of the EUR 0.1316 driver allowance corrected from 30 November 2019 to 30 April 2020 (art. 12 §4 of the 2019 travel agreement and the royal decree of 26 March 2020, in force 1 May 2020), with title, action and a timing entry; the wrong pointer to lk-626f9514 for driver amounts replaced; the binding royal decree of 10 April 2015 (effect 1 July 2014) cited instead of the stale 'not archived' sentence; the amendment of 11 February 2016 and its unchanged per-km amounts added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the bicycle allowance of art. 6, which took the place of this allowance, was added as an exception."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e41"],"note":"Art. 11: the agreement of 12 June 2014 is in force from 1 July 2014. It is generally binding from the same date (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e42","e43"],"note":"Exclusive. Art. 12, §§ 1 and 2, of the agreement of 30 September 2019: in force 1 December 2019, it replaces the agreement of 12 June 2014; 30 November 2019 was the last day. The driver allowance of EUR 0.1316 went on until 30 April 2020 under art. 12, § 4, of the next agreement, in lk-4c0758e1-a6d5-407f-b86e-24cff272902b."},"verifiedOn":"2026-12-25"}}
```

## lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d

- inputSha256: `7f4515c5512d5f24a016ec47558e5af2abac234368478510a476539966757209`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-d40e8a15300180b0b00efc1b (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-a356c9a92c141a3ac4a71af0 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-9ff6ca824a03ef8812c10586 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-10a9a851e82505ae44d8c3c3 (cited), pc124-cao-2026-07-02-constructiv-quarterly-contribution/p-6068a94df33a27ffa5b1bbd4 (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-1c03b2465496a3f867e6b7fd (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-54a45c9dc22841b49021946f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-afa9a84d7aecffce3f4adb75 (context), pc124-cao-2006-02-09-fbz-contribution/p-a62aae002e3b01b86450b873 (context), pc124-cao-2006-02-09-fbz-contribution/p-e2ae9596a79c95bbe4ce20b7 (cited), pc124-cao-2006-02-09-fbz-contribution/p-4d18492c68a21af2dc5df3ff (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d","kind":"financial","title":"Flat-rate contribution to Constructiv for the fourth quarter of 2026 only (1 October 2026 to 31 December 2026): EUR 644.00 (A), 633.00 (B and C) or 553.00 (D) per manual worker, reduced for workers under 25 at first hiring (agreement 200905/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-d40e8a15300180b0b00efc1b","quote":"Neerlegging-Dépôt: 09/07/2026\nRegist-Enregistr.: 16/07/2026\nN°: 200905/CO/124","id":"e1"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-9ff6ca824a03ef8812c10586","quote":"Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation\nbijdrage is voor het 4e kwartaal van 2026 forfaitaire pour le 4ième trimestre de 2026 est fixé\nvastgesteld op: à:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n644,00 633,00 633,00 553,00\n4e kwartaal 2026 4ième trimestre 2026\nEUR EUR EUR EUR","id":"e2"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-10a9a851e82505ae44d8c3c3","quote":"Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les\nvolgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les\njuni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au\nogenblik van de eerste indiensttreding bij de moment du premier engagement chez\nbetrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint\nniet hebben bereikt: l'âge de 25 ans:\nCategorie A B C D Catégorie\nKengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction\n444,00 433,00 433,00 353,00\n4e kwartaal 2026 4ième trimestre 2026\nEUR EUR EUR EUR\nDe bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article\ntoepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre\nindiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur\ndaaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite\nbedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont\nd'application.","id":"e3"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-6068a94df33a27ffa5b1bbd4","quote":"Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de\nkomst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.\ntreedt in werking op 1 oktober 2026 en houdt op Elle entre en vigueur le 1er octobre 2026 et expire\nvan kracht te zijn op 31 december 2026. Le 31 décembre 2026.","id":"e4"},{"sourceId":"pc124-cao-2026-07-02-constructiv-quarterly-contribution","passageId":"p-a356c9a92c141a3ac4a71af0","quote":"en op de paritaire de la Construction et aux ouvriers qu'ils\narbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour\nuitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des\nbeschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission\nhet Paritair Comité voor het Bouwbedrijf paritaire de la Construction.\nressorteren.","id":"e5"},{"id":"e6","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-54a45c9dc22841b49021946f","quote":"gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″\nvan de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :\naangeduid, als volgt berekend :\nF x u (c) F x u (c)"},{"id":"e7","sourceId":"pc124-cao-2006-02-09-fbz-contribution","passageId":"p-e2ae9596a79c95bbe4ce20b7","quote":"226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'\ntewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :\nleerovereenkomst' is aangeduid, als volgt"},{"id":"e8","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e9","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e10","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e11","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e12","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"}],"actor":{"text":"PC 124 employers, and temporary-work agencies for the workers they place with them.","evidenceIds":["e5"]},"action":{"text":"Owe the flat-rate contribution to Constructiv on the basis of these quarterly amounts from 1 October 2026 to 31 December 2026. The amount due per worker follows from the performance in the quarter (lk-4e73aa46-efcb-4919-897d-d59f6222cddf).","evidenceIds":["e2","e4"]},"exceptions":[{"text":"Workers hired after 30 June 2007 who were under 25 at their first hiring by the employer: EUR 444.00 (A), 433.00 (B and C) or 353.00 (D), in the quarter of first hiring and the 7 following quarters; after that the full amounts apply.","evidenceIds":["e3"]},{"text":"Employments with the DmfA characteristic 'type of apprenticeship contract' are left out of the flat-rate contribution (art. 3, first paragraph, of the agreement of 3 June 2004, as replaced by the agreement of 9 February 2006).","evidenceIds":["e6","e7"]},{"text":"Workers under a flexi-job contract, from 1 July 2026 to 30 June 2027: the contribution is not due for them (art. 6 of the PC 124 agreement of 15 October 2026, 202768/CO/124, and the agreement of 16 July 2026 that it replaced; full record with its limits: lk-a152829a-8c45-46fc-bb89-cc7000f202b0).","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"The agreement is concluded for a fixed term, from 1 October 2026 to 31 December 2026. It was deposited 9 July 2026, registered 16 July 2026, under number 200905/CO/124.","evidenceIds":["e4","e1"]}],"quantities":[{"text":"EUR 644.00, 633.00, 633.00 and 553.00 a quarter for categories A, B, C and D (construction index codes 024/224, 054/254, 044/244 and 026/226).","evidenceIds":["e2"]}],"limitations":["Agreement 200905/CO/124 of 2 July 2026, deposited 9 July 2026, registered 16 July 2026, implements art. 4 of the agreement of 3 June 2004 (72150/CO/124), which is not archived in its original text. No royal decree making agreement 200905/CO/124 generally binding is archived.","The amounts from 1 January 2027 are in lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5 (RSZ table, guidance).","The categories are read from their letters and construction index codes; their activities are listed, not exhaustively, in art. 6 of agreement 134503/CO/124 (p-a47b22687a78f24f2fc904b6, p-7dd61f137c45625004635435, p-4d4d4aca91b26b8b74889527, p-be9067242cae9414e4c1d12f).","That this is the contribution of art. 29, 6° of the statutes is read from the matching wording in art. 32, § 2 (lk-7b973718-2cd1-4219-9e21-81221d70c22b).","No royal decree making agreement 202768/CO/124 or 201194/CO/124 generally binding was found in the archive, so whether the flexi-job exception binds employers that are not members of a signatory organisation is not settled here.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Split on 25 December 2026 from lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45; this record states only the flat-rate amounts for the fourth quarter of 2026.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e4"],"note":"Start of the fixed-term agreement."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4"],"note":"Exclusive: the agreement ends on 31 December 2026."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","evidenceIds":["e2"],"note":"Successor for the flat-rate amounts for the fourth quarter of 2026."}]}
```

## lk-4c0758e1-a6d5-407f-b86e-24cff272902b

- inputSha256: `dd4c21346d41d18ad90f51db9bfeda7560c879a437efce720bc6ae7eae7e80fe`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (cited), pc124-cao-2019-09-30-travel/p-1e70e0e4e2753fab4c9855d0 (cited), pc124-cao-2019-09-30-travel/p-d7fa09f1af2612c418597140 (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-1fe001d779309b2ab134adfd (context), rsz-royal-decree-1969/p-507ce632e278c8bd3e3a9d41 (context), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (cited), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), mobility-allowance-ceiling-royal-decree-2024-05-18/p-3cfbc45a1e08d586aceed233 (context), mobility-allowance-ceiling-royal-decree-2024-05-18/p-f9026296f8b076aa2f7d0156 (cited), mobility-allowance-ceiling-royal-decree-2024-05-18/p-58b764b375e2e19f25a5dbee (context), rsz-royal-decree-1969/p-6af628efe49e0bbd53dfb359 (context), rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (cited), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (context), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (cited), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c0758e1-a6d5-407f-b86e-24cff272902b","kind":"financial","title":"PC 124 travel CAO 2019 art. 12 § 4 (historical: 1 December 2019 to 30 April 2020): EUR 0.1316 driver allowance kept until the RSZ mobility-allowance ceiling reached EUR 0.1579 on 1 May 2020; EUR 0.1579 from that day","actor":{"text":"PC 124 employer paying the corrected mobility allowance to worker-drivers.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL transitional rule (1 December 2019 to 30 April 2020): art. 5 § 5 (EUR 0.1579 per km) was to take effect only when the royal decree raising the mobility-allowance limit in the royal decree of 28 November 1969 (RSZ) to at least EUR 0.1579 entered into force; until then the previous rules continued: EUR 0.1316 per km from the first km, two drivers above 2 hours, and the driver allowance for the whole trip. The royal decree of 26 March 2020 raised that limit from EUR 0.1316 to EUR 0.1579 from 1 May 2020, so the previous rules applied from 1 December 2019 to 30 April 2020 and art. 5 § 5 applies from 1 May 2020.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10","e12"]},"timing":[{"text":"The agreement entered into force on 1 December 2019 (art. 12 § 1). The royal decree of 26 March 2020 (art. 1) replaced '0,1316 euro' by '0,1579 euro' in art. 19 § 2, 4°, second paragraph, c) of the royal decree of 28 November 1969; published in the Belgian Official Gazette on 6 April 2020, it entered into force on 1 May 2020 (art. 2). The transitional rules therefore applied from 1 December 2019 to 30 April 2020.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"The ceiling was later raised from EUR 0.1579 to EUR 0.1929 per km by the royal decree of 18 May 2024, in force 1 July 2024, as shown in the archived consolidated royal decree of 28 November 1969 (art. 19); this does not change the sector amount of art. 5 § 5.","evidenceIds":["e15","e16","e17"]},{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so this rule is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"quantities":[{"text":"Transitional amount EUR 0.1316 per km actually travelled (1 December 2019 to 30 April 2020); from 1 May 2020 the art. 5 § 5 amount of EUR 0.1579.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","Next version: the driver allowance of EUR 0.1579 from 1 May 2020 is in lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778 and lk-5c6e3d64-05e7-47b7-a494-1af97f74784c. The rule before 1 December 2019 is in lk-37729e04-d652-4635-9d60-c67f5b99ee87.","The deferral was met by the archived royal decree of 26 March 2020 (in force 1 May 2020), confirmed by the archived consolidated royal decree of 28 November 1969 and by the royal decree of 18 May 2024, which replaces '0,1579 euro' as last amended by the decree of 26 March 2020. The rule is historical; the 2023 and 2026 amending agreements do not amend art. 5 § 5 or art. 12.","Two-column layout: the § 4 Dutch and French texts are interleaved line by line in the extraction.","LR5 improvement 2026-12-11: the limitation that left the switch date unknown replaced; the transitional EUR 0.1316 regime bounded to 1 December 2019 to 30 April 2020 on the archived royal decree of 26 March 2020 (in force 1 May 2020), with the later EUR 0.1929 ceiling from 1 July 2024; title, action, timing and quantity updated. Consistent with lk-37729e04.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"bepaald in het KB van 28 november 1969 tot"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"tot € 0,1579, blijven de volgende bepalingen van"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"indemnité s'élève à 0,1316 Euro par"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"0,1316 per werkelijk afgelegde kilometer"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-d7fa09f1af2612c418597140","quote":"2. Indien de reistijd per rit de 2 uur"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-d7fa09f1af2612c418597140","quote":"mobiliteitsvergoeding chauffeur voor de l'ensemble du trajet, y compris le trajet qu'il"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019"},{"id":"e10","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e11","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Publicatie: 6 april 2020"},{"id":"e12","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e13","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-25408edea8ff105577f955e5","quote":"Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-8363fba96cb38cd32bd592c3","quote":"(13)<KB 2020-03-26/12, art. 1, 210; Inwerkingtreding : 01-05-2020>"},{"id":"e15","sourceId":"mobility-allowance-ceiling-royal-decree-2024-05-18","passageId":"p-f9026296f8b076aa2f7d0156","quote":"laatstelijk gewijzigd bij het koninklijk besluit van 26 maart 2020, worden de woorden \"0,1579 euro\" vervangen door de woorden \"0,1929 euro\"."},{"id":"e16","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"c) het bedrag van de vergoeding mag de som van [30 0,1929 euro]30 per kilometer afstand tussen de woonplaats en de werkplaats"},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e22","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-47a0d51bd5e07fe4c6e6d87e","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e22","e9"],"note":"Art. 12, § 1: the agreement is in force from 1 December 2019. Generally binding from the same date (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2020-05-01","evidenceIds":["e12","e10","e13"],"note":"Exclusive. The royal decree of 26 March 2020, in force 1 May 2020, raised the ceiling to EUR 0.1579, so the condition of art. 12, § 4, was met and art. 5, § 5, applies."},"verifiedOn":"2026-12-25"}}
```

## lk-4cdca7b6-f3cc-464e-8882-cf817b56965f

- inputSha256: `d284a61e3750a093e2c9bf2f15bd6ec87ea29141dfc663f440cff6b2921cf51c`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-190af72816ebb5acbf75e08b (context), pc124-cao-2014-06-12-travel-costs/p-aafdf4872ab8939051bf44ca (cited), pc124-cao-2014-06-12-travel-costs/p-34b15f19e5fb6ddd3504e932 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2019-09-30-travel/p-b0370f71ff5bf31e05189b19 (context), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (cited), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (context), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cdca7b6-f3cc-464e-8882-cf817b56965f","kind":"obligation","title":"PC 124 travel costs (historical: 1 July 2014 to 30 November 2019): mobility allowance on the pay slip and a monthly written detail of daily kilometres, unless waived","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"afgegeven worden voor juli 2014. juillet 2014."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"Le détail comprend par jour le nombre réel de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"die de werkgever toepast conform artikel 3 van deze appliqué par l'employeur conformément à l'article 3"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"met de loonfiche afgegeven. est délivré en même temps que la fiche de salaire."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"collectief kunnen de werkgever vrijstellen van deze collectivement peuvent dispenser l'employeur de"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"nieuw akkoord gesloten tegen 30 september 2014. nouvel accord est conclu pour le 30 septembre"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant"},{"id":"e16","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail"},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire."},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"vrijstellen van deze verplichting. l'employeur de cette obligation."},{"id":"e19","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e20","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e21","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur"},{"id":"e22","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e23","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e24","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): state the mobility allowance on the pay slip and give the worker each month, with the pay slip, a written detail of the actual kilometres per day under the calculation method applied and the amount granted, first for July 2014.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"The worker individually or the union delegation collectively may release the employer from the detail; existing company agreements had to be reconfirmed or replaced by 30 September 2014.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Monthly, with the pay slip, from July 2014; company agreements by 30 September 2014. The agreement applied until replaced from 1 December 2019.","evidenceIds":["e2","e3","e6","e8","e9","e10"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Continuation: art. 9 of the replacing agreement of 30 September 2019 (in force 1 December 2019) keeps the mention of the mobility allowance on the pay slip, the monthly written detail per day of the kilometres actually travelled under the art. 3 calculation method and the amount granted, delivered with the pay slip, and the individual or collective waiver, without the 2014 dates (first detail for July 2014, reconfirmation by 30 September 2014). Later amendments of art. 9 (2023, 2026) were not checked here.","evidenceIds":["e15","e16","e17","e18","e9","e10"]},{"text":"The art. 3 calculation method on which the monthly detail is based was amended by the agreement of 11 February 2016 (in force 1 February 2016): where the method is not fixed at company level or is disputed, the kilometres are determined with the route planner Google Maps from 1 February 2016 (Mappy until 31 January 2016).","evidenceIds":["e19","e21","e20"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Next version: art. 9 of the agreement of 30 September 2019, from 1 December 2019, is in lk-c065dfa8-d7d3-4033-aba4-daff86430744.","Possible relevance to Flie: time and trip records could support such a monthly detail; art. 9 of the 2019 agreement keeps the obligation (see timing); later amendments of that article were not checked.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); continuation of the duty under art. 9 of the 2019 agreement and the 2016 amendment of the art. 3 calculation method (Google Maps from 1 February 2016) added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e22"],"note":"Art. 11: the agreement of 12 June 2014 is in force from 1 July 2014. It is generally binding from the same date (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e23","e24"],"note":"Exclusive. Art. 12, §§ 1 and 2, of the agreement of 30 September 2019: in force 1 December 2019, it replaces the agreement of 12 June 2014; 30 November 2019 was the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-70ad6a97-ecfc-4846-b228-2d2211d54eed

- inputSha256: `1862c8dfb27601ed38db08f4f5678ce1d29902cff56c36ad6ea875e1bd743f54`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-0597d7b5821035a50f7fed70 (context), pc124-cao-2014-06-12-travel-costs/p-c2ddd8d42ba98806af9fdeb3 (cited), pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (cited), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70ad6a97-ecfc-4846-b228-2d2211d54eed","kind":"financial","title":"PC 124 travel reimbursement (historical: 1 July 2014 to 30 November 2019): from the first km, weekly scales A (train) and B (other means), separate calculation for combined modes; not for cyclists, who received a bicycle allowance instead","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"ment est repris dans le barème A. Ce barème déter-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"B. Ce barème détermine le montant hebdomadaire"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"A chaque modification des tarifs des chemins de fer,"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9c0feb78f18b845b6f432a69","quote":"Dans le cas où l'ouvrier utilise plusieurs moyens de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9c0feb78f18b845b6f432a69","quote":"calculée séparément pour le trajet pour lequel"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9c0feb78f18b845b6f432a69","quote":"aldus bekomen bedragen opgeteld. ensuite additionnés."},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e16","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e17","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e19","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"De fietsvergoeding bedraagt 0,22 EUR\nà bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer."},{"id":"e22","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e23","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e24","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."}],"actor":{"text":"PC 124 blue-collar workers travelling by their own means.","evidenceIds":["e1"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): travel costs were reimbursed from the first kilometre; train users per scale A (weekly amount by rail-card distance), other means per scale B (weekly amount by actual total daily distance); where several modes are combined, the train part (scale A) and the other part (scale B) are calculated separately and added; the scales are adapted at each change of rail tariffs.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"exceptions":[{"text":"A worker who travels by bicycle received, instead of the reimbursement of travel costs (art. 4) and the mobility allowance (art. 5), a bicycle allowance of EUR 0.22 per kilometre actually travelled (art. 6), under the same agreement and for the same period (1 July 2014 to 30 November 2019).","evidenceIds":["e18","e19","e20","e21","e9","e10"]}],"timing":[{"text":"Applied from 1 July 2014 until replaced from 1 December 2019.","evidenceIds":["e9","e10"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Under the adaptation rule recorded here, the agreement of 11 February 2016 (in force 1 February 2016) adapted the reimbursement amounts to the rail tariffs of 1 February 2016 and annexed new scales A and B valid from that date; it also replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016). Other scale adaptations of 2016-2019 are not archived and were not checked.","evidenceIds":["e15","e16","e17"]}],"quantities":[{"text":"Weekly reimbursement amounts per scale A or B.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Next version: art. 4 of the agreement of 30 September 2019, from 1 December 2019, is in lk-9747ec07-467f-4889-8ef5-66d5a5dcd787. The amounts of the scales changed during this period with the rail tariffs; the scales valid until 31 January 2016 are in lk-089925d6-a310-4dcf-a56e-be4af99422ac.","Art. 4 first paragraphs (p-c2ddd8d42ba98806af9fdeb3) are outside the assigned passages and cited as context.","lk-8b66ad3e-e77a-4eea-9afc-831601c0d947 holds the earlier rule, art. 30 of the 2011 agreement, until 30 June 2014.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the 2016 scale adaptation (agreement of 11 February 2016) added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the bicycle allowance of art. 6, which took the place of this reimbursement, was added as an exception."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e22"],"note":"Art. 11: the agreement of 12 June 2014 is in force from 1 July 2014. It is generally binding from the same date (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e23","e24"],"note":"Exclusive. Art. 12, §§ 1 and 2, of the agreement of 30 September 2019: in force 1 December 2019, it replaces the agreement of 12 June 2014; 30 November 2019 was the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9

- inputSha256: `99fda00fc98d0df7448da6c89a8bb04b61691c4dd5e436253357736f5c80f27b`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-7b48f22c0e61087a1fe0bf73 (context), pc124-cao-2014-06-12-travel-costs/p-75dc61cd48a8faeac3eb6436 (cited), pc124-cao-2014-06-12-travel-costs/p-1e3e1c4b4a839d5e46623338 (cited), pc124-cao-2014-06-12-travel-costs/p-6d16d0918e065840649fb6f5 (cited), pc124-cao-2014-06-12-travel-costs/p-0597d7b5821035a50f7fed70 (context), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (context), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (cited), pc124-cao-2014-06-12-travel-costs/p-f48a2d0387d149e449c02f16 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (context), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (cited), pc124-cao-2014-06-12-travel-costs/p-b1a9757e52a3e8c61431a4ed (context), pc124-cao-2014-06-12-travel-costs/p-c2ddd8d42ba98806af9fdeb3 (cited), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (context), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-cao-2014-06-12-travel-costs/p-dc63660dd74ac4e85b3ad652 (context), pc124-cao-2014-06-12-travel-costs/p-9772399d12572ad1713f5a78 (cited), pc124-cao-2014-06-12-travel-costs/p-be2c307eb6d3483f0ed41c93 (context), pc124-cao-2014-06-12-travel-costs/p-c36141a460258fe6960ebc1a (cited), pc124-cao-2014-06-12-travel-costs/p-cde4f4cd86750c5c4a783438 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9","kind":"financial","title":"PC 124 travel costs (historical: 1 July 2014 to 30 November 2019): employer reimbursement based on rail tariffs plus mobility allowance (from 10 km actually travelled per day; for the driver of staff from the first kilometre); company vehicle and bicycle variants","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"le lieu de travail par leurs propres moyens sauf si"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"ment, calculé sur la base des tarifs des chemins de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"du remboursement des frais de déplacement tel que"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"que de l'indemnité de mobilité pour la totalité du"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-6d16d0918e065840649fb6f5","quote":"nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle\nper dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité"},{"id":"e19","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres"},{"id":"e20","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"werkelijk afgelegde kilometers."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"gebeurt vanaf de eerste km."},{"id":"e22","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"buiten de werkuren met een voertuig ter beschikking gesteld door de"},{"id":"e23","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"de eerste kilometer. Bestaande onkostenvergoedingen die minstens"},{"id":"e25","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9772399d12572ad1713f5a78","quote":"1 5,00 0,0516* 0,1316"},{"id":"e26","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c36141a460258fe6960ebc1a","quote":"* niet van toepassing indien de werkelee totale afstand per dag minder dan 10 km bedraagt"},{"id":"e27","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e28","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e29","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."}],"actor":{"text":"PC 124 employers and blue-collar workers travelling between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): workers travelled by their own means unless the employer provided a vehicle; the employer had to contribute through a reimbursement calculated on rail tariffs when the worker travels by own means, supplemented by a mobility allowance, which in its ordinary form is due only if the actual total distance travelled per day is at least 10 km (see conditions; for the driver of staff, whose allowance is set from the first kilometre, see the exception) and which also applies when travelling in an employer vehicle; with an employer vehicle the worker receives the reimbursement for the trip from home to the pick-up point agreed at company level and, from that same 10 km, the mobility allowance for the whole trip; a cyclist receives a bicycle allowance instead of both.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e18","e19","e20","e23","e24"]},"conditions":[{"text":"The ordinary mobility allowance is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled (art. 5). The reimbursement of travel costs has no such threshold: it runs from the first kilometre (art. 4). The corrected mobility allowance of the driver of staff is set from the first kilometre (see exceptions).","evidenceIds":["e18","e19","e20","e21","e23","e24"]}],"exceptions":[{"text":"Driver of staff from 1 July 2014 (art. 5 of the 2014 agreement): a corrected mobility allowance, EUR 0.1316 per kilometre actually travelled from the first kilometre, for the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer (for its end, see lk-37729e04-d652-4635-9d60-c67f5b99ee87). In the annexed scale B only the passenger amounts for 1 to 9 km carry the mark 'not applicable if the actual total daily distance is less than 10 km'. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e22","e23","e24","e25","e26"]}],"timing":[{"text":"Applied from 1 July 2014 until replaced from 1 December 2019.","evidenceIds":["e12","e13","e27"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e14","e15","e16","e17"]}],"quantities":[{"text":"Bicycle allowance EUR 0.22 per kilometre actually travelled (2014 text).","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Next version: art. 2 of the agreement of 30 September 2019 is in lk-940116fc-c2fe-44fd-b947-c654e43af560.","The bicycle amount is in Art. 6 (p-f91e917284f34772f988015d), outside the assigned passages, cited as context. The 2014 agreement was amended by the PC 124 agreement of 11 February 2016 (132620/CO/124, archived as pc124-cao-2016-02-11-travel-baremas, in force 1 February 2016, Art. 5), which replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016, Art. 3) and annexed new scales A and B adapted to the rail tariffs of 1 February 2016 (Art. 4). The amending agreement was made generally binding by the royal decree of 20 January 2017 (Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20). That amendment does not touch art. 2 or art. 6 recorded here; it adapts the rail-tariff reimbursement scales.","The other amounts of the mobility allowance (art. 5) are not recorded here. That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. The opening sentence of art. 5 of the 2014 agreement ties the mobility allowance to that minimum; the text does not settle the relation expressly.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e27"],"note":"Art. 11: the agreement of 12 June 2014 is in force from 1 July 2014. It is generally binding from the same date (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e28","e29"],"note":"Exclusive. Art. 12, §§ 1 and 2, of the agreement of 30 September 2019: in force 1 December 2019, it replaces the agreement of 12 June 2014; 30 November 2019 was the last day. The driver allowance of EUR 0.1316 went on until 30 April 2020 under the next agreement, in lk-4c0758e1-a6d5-407f-b86e-24cff272902b."},"verifiedOn":"2026-12-25"}}
```

## lk-97bd6450-8ae7-420f-bd35-e9bff2754e74

- inputSha256: `223522b8ce01491c3a2e621ff28bab9c3928d234c357279b62e9ddd7490c3ced`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-1b64a89200ca7adeb71294a9 (context), pc124-cao-2014-06-12-worker-categories/p-29428bb129ef0b7681e39688 (cited), pc124-cao-2014-06-12-worker-categories/p-d88f10bd1a5b74549c3e4950 (context), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (cited), pc124-cao-2014-06-12-worker-categories/p-2141938c9f7229aa9628aa59 (cited), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-cao-2014-06-12-worker-categories/p-4e370e14ed6106bd58227574 (context), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-a8bfbbfc7c06081c7f3e16f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-97bd6450-8ae7-420f-bd35-e9bff2754e74","kind":"amendment","title":"PC 124 worker-categories CAO of 12 June 2014 replaced chapters 3, 4 and 9 of the 2011 agreement from 1 July 2014, restating category II A, IV and foreman rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"De bestuurders van motorvoertuigen met een nuttig"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"draagvermogen van 18 ton en meer worden gelijk-"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"stuurders van de andere vrachtwagens worden even-"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an\nders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les\nvan burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-"},{"id":"e22","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-2141938c9f7229aa9628aa59","quote":"voor Vakopleiding voor het Bouwbedrijf, met succes lérée dans les centres pour conducteurs d'engins de\nvakcursussen of cursussen voor versnelde beroeps- génie civil agréés par le Fonds de Formation profes-\nopleiding hebben gevolgd): sionnelle de la Construction):"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één\nest réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van"},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e26","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau"},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e28","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e29","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e30","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de\net/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud\nrémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :\nd’elles :"},{"id":"e31","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,\nlaborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-\nmixer et de préposé aux pompes; bedienaar;\n- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar\naprès 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-\nl’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die\nLes nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden\nrience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan"},{"id":"e32","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;"},{"id":"e33","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-\ndès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens\nont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij\nexpérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één\nest réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van\nd’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor\nconducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of\nprofessionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :"},{"id":"e34","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"- dumpers diesel; - dieseldumpers;"},{"id":"e35","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :"},{"id":"e36","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-6707a7a4d48794e1501d1322","quote":"- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor\nrépartition pour enduisage; bestrijking;"},{"id":"e37","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning"},{"id":"e38","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7"},{"id":"e39","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e40","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e41","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026"}],"actor":{"text":"Chapters 3, 4 and 9 of the PC 124 CAO of 13 October 2011 on working conditions (worker categories, classification and foremen).","evidenceIds":["e2"]},"action":{"text":"Were replaced from 1 July 2014 by the CAO of 12 June 2014 on worker categories, which restates among others that drivers of commercial vehicles under 18 tonnes payload are category II A (subject to the 3-year experience rule for lorry drivers in art. 8 and to the separate grading of ready-mixed concrete drivers in art. 11, see exceptions), that operators of listed machines of at least 50 hp with at least two years' practice (one year after successful training in a recognised centre, see exceptions) receive the category IV wage, and that a qualified foreman is entitled to at least 20% above the category IV wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e21","e22","e31"]},"exceptions":[{"text":"The category II A rule for drivers under 18 tonnes (art. 7, third paragraph) is limited by art. 8 (category III), last paragraph, of the same agreement, repeated in the generally binding annex of the royal decree of 10 April 2015: drivers of motor vehicles of 18 tonnes or more payload are assimilated to category III, and drivers of the other lorries ('andere vrachtwagens', that is lorries under 18 tonnes payload) are also assimilated to category III when they have at least 3 years' experience. Outside ready-mixed concrete work, a lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and, for the 2011 wording, in lk-e6c17041-c675-454d-a202-c4d5122f36b8. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e15","e16","e17","e18","e19","e20"]},{"text":"For workers who make or transport ready-mixed concrete, art. 11 of the same agreement sets its own grading: newcomers to the trade of concrete-mixer driver are category III from the start, whatever the payload; they are category IV after one year's experience in that trade if they have obtained the certificate of concrete-mixer driver and/or pump operator; newcomers who were not enrolled in the training for that certificate during their first year move to category IV automatically (see lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44). Certain machines on wheels have their own rule in art. 9 (category IV): the operator of a listed machine of at least 50 hp, among them a diesel dumper, must (under point a, on structural-work undertakings) receive the category IV wage with at least two years' practice (one year after successful recognised training; see lk-d8834d9f-1065-4251-bc28-88b037e5f2a0), and operators of a tar sprayer mounted on a lorry for surface dressing count as category IV.","evidenceIds":["e30","e31","e32","e33","e34","e35","e36"]},{"text":"The two years' practice for operators of the listed machines of at least 50 hp is reduced to one year for workers who successfully followed vocational courses or accelerated vocational training courses in centres for operators of civil-engineering machines recognised by the construction vocational training fund (Fonds voor Vakopleiding voor het Bouwbedrijf) (art. 9, a), second paragraph, repeated in the generally binding annex of the royal decree of 10 April 2015).","evidenceIds":["e21","e22","e23"]},{"text":"Temporary limit, in two periods. In the first period, from 1 June 2026 until the day set by a royal decree, the index adjustment of basic wages is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied; for hourly wages that is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, about EUR 23.08 an hour). For the individual worker the limit already stops when the index percentages since the start of the period add up to 2 percent; indexation then has full effect again. A second period starts on 1 January 2028, or on a later date set by the King, with the EUR 4,000 first linked to the index. The limit also applies to wage scales and amounts set at sector level, and contrary clauses are treated as non-existent (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). How it affects the foreman's floor of 20% above the category IV wage (art. 13) is not settled by an archived text (see limitations).","evidenceIds":["e7","e24","e25","e26","e27","e28","e29","e37","e38","e39","e40","e41"]}],"timing":[{"text":"From 1 July 2014.","evidenceIds":["e1","e2"]},{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"18 tonnes; 50 hp; two years' practice, or one year after successful training in a recognised centre (machine operators); at least +20%; 3 years' experience (lorry drivers under 18 tonnes assimilated to category III); 1 year's experience with the certificate (concrete-mixer drivers in ready-mixed concrete work, category IV).","evidenceIds":["e4","e5","e6","e7","e18","e20","e21","e31"]}],"limitations":["Research package rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 3, 4 and 9 of the CAO of 13 October 2011. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","The amendment of 30 September 2019 (155214/CO/124) only adds an indent to art. 5 (category I A); like the amendments of 9 January 2020 and 20 January 2022 (art. 5, and art. 6 and new art. 11bis), it leaves arts. 7, 8, 9, 13 and 15 recorded here unchanged. Amendments after 2022 were not searched for.","No royal decree setting the end of the first wage-moderation period is archived; the wage moderation itself is recorded in lk-9c245777-4bd8-40a0-b16b-6098eb3df50e.","The restated rules match existing propositions lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0 and lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0 (2011 decree text), which should be read with this replacement; they are not duplicated. Recognition of training centres: the fund named in art. 9 (Fonds voor Vakopleiding) has been absorbed by Constructiv; art. 3, § 1, of the 2016 Constructiv statutes (constructiv-statutes-cao-2016, p-76b3c22be7aa27aa9a3d613d) has references to it in PC 124 agreements read as references to Constructiv. Which centres are recognised is not archived. Passage p-217e707b42c30b48cca0c5cc is outside the assigned passages and cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Foreman's floor and wage moderation: art. 13 sets a floor of 20% above the category IV wage and contains no index clause of its own, while the Programme Act of 30 May 2026 limits the effect of index links on wages above EUR 4,000 a month. The amount that FOD WASO lists for a foreman from 1 October 2026 (EUR 27.003) is lower than 1.20 x its category IV amount (22.561 x 1.20 = 27.0732) and corresponds, by calculation, to the 20% amount of 1 April 2026 after this moderation (calculation in lk-9cf39851-dd75-45ad-a20b-92193a11f351 and lk-510c865b-c1e9-480f-b076-0cf8d9f5900f). FOD WASO does not state this. Have the social secretariat confirm the amount.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The start of general binding force (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. The amendment of 30 September 2019 (155214/CO/124, in force 1 September 2019) was made generally binding by the royal decree of 6 March 2020 (Gazette of 13 May 2020), archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (passages p-ba8afcf862e55dadc8dc80f5, p-97e942f67aa2d19acfc56197 and p-0fea81d1ee1ffa7ef86d4108); under art. 32 of the Act of 5 December 1968 it is generally binding from 1 September 2019. Amendments after 2022 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e1","e12"],"note":"Art. 15 of the agreement; generally binding from the same day (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period; no replacement in the archive, amendments after 2022 not searched for."},"transitional":[{"text":"The wage-moderation exception is temporary: the first period runs from 1 June 2026 to a day set by royal decree, the second starts on 1 January 2028 or on a later date set by the King.","evidenceIds":["e24","e37","e38"]}],"verifiedOn":"2026-12-25"}}
```

## lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e

- inputSha256: `c0a839850deea31914146b251efee90a8b41f10d00e8a493c48f4c260471e884`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (context), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (cited), pc124-cao-2019-09-30-travel/p-c88d93ec392b712f2f892b8f (context), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (cited), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (context), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (context), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (cited), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (cited), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (context), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (context), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (cited), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e","kind":"financial","title":"PC 124 travel CAO 2019 art. 10 (historical: original text, 1 January 2019 to 31 August 2023): paid 'mobility day' for workers with a yearly mobility allowance on at least 43,000 km","actor":{"text":"PC 124 blue-collar worker who receives a mobility allowance over a calendar year (January-December) for a total distance at or above the threshold.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL text (1 January 2019 to 31 August 2023; the present threshold is in lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4): was entitled to one 'mobility day' taken by mutual agreement with the employer; the employer paid the normal wage calculated as for public holidays (royal decree of 18 April 1974).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The wage is owed only if the day is actually taken; nothing is owed if the worker does not take it or could not take it because of suspension or termination of the contract.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The day is taken at the latest on 31 March of the year after the year it relates to.","evidenceIds":["e5"]},{"text":"Art. 10 applies from 1 January 2019 (art. 12 § 3).","evidenceIds":["e8"]},{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; art. 10 has effect from 1 January 2019 (art. 12 § 3), more than a year before 7 October 2020, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 7 October 2019. Before that date it bound the signatory organisations and the employers that are members of them (art. 19 of that Act).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"General binding force of the change to 30,000 km: the royal decree of 1 September 2024 binding the agreement of 26 June 2023 (181686/CO/124) was published on 7 January 2025, so under the same art. 32 the new threshold is generally binding only from 7 January 2024. From 1 September 2023 to 6 January 2024 it bound the signatory organisations and the employers that are members of them (art. 19 of the Act). Other PC 124 employers could be bound to it in that period only under art. 26, which leaves room for a written clause to the contrary in the individual contract and applies from fifteen days after the publication of the notice of deposit (art. 25); that notice is not archived, so their position in that period is unknown.","evidenceIds":["e21","e22","e23","e24","e17","e18","e20","e25","e26"]}],"quantities":[{"text":"Threshold 43,000 km per calendar year in the 2019 text, until the agreement of 26 June 2023 replaced it by 30,000 km from 1 September 2023 (for the date from which that change is generally binding, see timing).","evidenceIds":["e2","e9","e10"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","Later thresholds (30,000 km from 1 September 2023, 28,500 km from 1 January 2026) and the unchanged second paragraph are covered by proposition lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4; this proposition covers the original 2019 text only. How the 43,000 km threshold applies to calendar year 2023 is not stated; unverified. The start of general binding force on 7 October 2019 takes the date of effect that art. 12 § 3 gives to art. 10 as the date meant in art. 32 of the Act of 5 December 1968; counted from the general entry into force of the agreement (art. 12 § 1), it would be 1 December 2019. No archived source settles this.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"De werkgever betaalt voor de \"mobiliteitsdag\" het L'employeur paie le salaire normal pour le « jour"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-6e8c6c669f9a0f79208290ac","quote":"artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"30.000 km of meer, heeft recht op een un total de 30.000 km ou plus, a droit à un « jour"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"september 2023. 1er septembre 2023."},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-5b840e083428d4c78d360f4c","quote":"§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e22","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e23","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e19","e8"],"note":"Art. 12, § 3: art. 10 has effect from 1 January 2019. Generally binding only from 7 October 2019 at the earliest (see timing and limitations)."},"applicationUntil":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e24","e9","e10"],"note":"Exclusive. The agreement of 26 June 2023, in force 1 September 2023, replaces 43,000 km by 30,000 km. That change is generally binding only from 7 January 2024; the position of employers that are not members of a signatory organisation between those dates is unknown (see timing). How the change works for calendar year 2023 is not stated."},"verifiedOn":"2026-12-25"}}
```

## lk-eb70b8c0-8ef3-4953-86a7-10193728baf3

- inputSha256: `11b66a5878022d402fdd068592cb6dc3735f178ecad73ef09b408207a5c56efe`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-5f1435077f86f1b3a1164769 (cited), pc124-cao-2014-06-12-travel-costs/p-7b48f22c0e61087a1fe0bf73 (context), pc124-cao-2014-06-12-travel-costs/p-e2915084e2999628771dc720 (context), pc124-cao-2014-06-12-travel-costs/p-898cb4f327f3aeec17cd45a1 (cited), pc124-cao-2014-06-12-travel-costs/p-cb953e0223bae1ca12747afc (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb70b8c0-8ef3-4953-86a7-10193728baf3","kind":"amendment","title":"Historical: PC 124 travel-cost CAO of 12 June 2014, in force from 1 July 2014 to 30 November 2019; it replaced chapter 15 of the 2011 conditions agreement and was itself replaced from 1 December 2019","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-5f1435077f86f1b3a1164769","quote":"CAO van 12 juni 2014 CCT du 12 juin 2014"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e12","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e13","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur"},{"id":"e15","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e16","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e18","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e22","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."}],"actor":{"text":"The PC 124 travel-cost agreement of 12 June 2014.","evidenceIds":["e1"]},"action":{"text":"Entered into force on 1 July 2014 for an indefinite period and replaced chapter 15 of the CAO of 13 October 2011 on working conditions; it could be terminated with six months' notice by registered letter to the PC 124 chair; it was replaced by the travel-cost CAO of 30 September 2019, in force from 1 December 2019.","evidenceIds":["e2","e3","e4","e5","e6"]},"timing":[{"text":"In force 1 July 2014; replaced from 1 December 2019.","evidenceIds":["e2","e3","e6"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Amended during its life by the agreement of 11 February 2016 (132620/CO/124, in force 1 February 2016, with the same duration and notice terms): art. 3, second paragraph replaced (Google Maps instead of Mappy from 1 February 2016) and new scales A and B annexed, adapted to the rail tariffs of 1 February 2016. That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e9","e10","e19"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the amending agreement of 11 February 2016 was made generally binding by the royal decree of 20 January 2017 archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 (Belgian Official Gazette of 27 February 2017, second edition), with effect from 27 February 2016 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Existing proposition lk-aca396ce-45e2-4e06-8d12-16ab43cf9217 (2011 travel provisions, royal-decree text) should be read as superseded for home-site travel costs from 1 July 2014; this was not re-checked for each provision.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the amending agreement of 11 February 2016 added to the history.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e20"],"note":"Art. 11: the agreement of 12 June 2014 is in force from 1 July 2014. It is generally binding from the same date (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e21","e22"],"note":"Exclusive. Art. 12, §§ 1 and 2, of the agreement of 30 September 2019: in force 1 December 2019, it replaces the agreement of 12 June 2014; 30 November 2019 was the last day."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2, lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Neerlegging-Dépôt: 15/10/2026
Regist.-Enregistr.: 05/11/2026
N°: 202768/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 15 oktober 2026 15 octobre 2026
Flexi-jobs Flexi-jobs
Hoofdstuk 1 -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2, lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder arbeiders: de arbeiders en entend par ouvrier : les ouvriers et les ouvrières.
arbeidsters.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
```

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2, lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst heeft tot doel om de flexi-job travail a pour objectif de limiter l'occupation
tewerkstelling te beperken voor de dans le cadre de flexi-jobs pour les entreprises
ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf en stelt Construction et fixe à cet effet des critères
daartoe criteria van gedeeltelijke uitsluiting vast. d'exclusion partielle.
In overeenstemming met artikel2 van de wet van Conformément à l'article 2 de la loi du 16
16 november 2015 houdende diverse novembre 2015 portant des dispositions
bepalingen inzake sociale zaken, zoals gewijzigd diverses en matière sociale, telle que modifiée
door de wet van 28juni 2026 houdende diverse par la loi du 28 juin 2026 portant des dispositions
bepalingen inzake flexi-jobs, wordt een diverses en matière de flexi-jobs, une exclusion
(gedeeltelijke) uitsluiting in principe opgenomen (partielle) est en principe reprise dans un arrêté
in een koninklijk besluit. royal.
Indien, om welke reden ook, de in deze Si, pour quelque raison que ce soit, les critères
overeenkomst bepaalde criteria niet zouden prévus par la présente convention ne
voldoen om de gedeeltelijke uitsluiting op te permettaient pas de prévoir l'exclusion partielle
nemen in een in het vorig lid bedoeld koninklijk dans un arrêté royal visé à l'alinéa précédent,
besluit, belet dit niet dat de beperkingen cela n'empêcherait pas que les limitations
bepaald in deze overeenkomst van toepassing prévues par la présente convention soient
zijn en kunnen afgedwongen worden door de applicables et puissent être imposées par la
```

### pc124-cao-2026-10-15-flexi-jobs p-b58bca995ffbbcec12fc3f6e (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
algemeenverbindendverklaring van deze déclaration de force obligatoire de la présente
overeenkomst. convention.
CAO flexi-jobs-15/10/2026-CCT flexi-jobs- 1
De ondertekenende partijen wensen dan ook dat Les parties signataires souhaitent dès lors que la
deze overeenkomst op zijn minst algemeen présente convention soit à tout le moins rendue
verbindend verklaard wordt zodat de controle op obligatoire, afin que l'Inspection du contrôle des
de naleving ervan door de Inspectie Toezicht lois sociales puisse en contrôler le respect.
Sociale Wetten kan gebeuren.
Hoofdstuk 2 — Criteria van gedeeltelijke Chapitre 2 - Critères d'exclusion partielle
uitsluiting van flexi-job tewerkstelling de l'emploi via flexi-jobs
```

### pc124-cao-2026-10-15-flexi-jobs p-6f96d149865dec9f0607a729 (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Artikel 3. Een flexi-job tewerkstelling als Article 3. L'occupation dans le cadre d'un flexi-
arbeider door een onderneming bedoeld in job en tant qu'ouvrier par une entreprise visée à
```

### pc124-cao-2026-10-15-flexi-jobs p-7298866a6eadbe7abb337dc1 (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
artikel 1 is uitgesloten voor het uitvoeren op een l'article 1er est exclue pour effectuer, sur un
tijdelijke of mobiele bouwplaats van chantier temporaire ou mobile, des travaux liés
werkzaamheden met betrekking tot het à la réalisation de l'ouvrage, tels que visés à
realiseren van het bouwwerk, zoals bedoeld in l'article 50bis de l'arrêté royal du 25 janvier 2001
```

### pc124-cao-2026-10-15-flexi-jobs p-fd31282f00801ccb013ac038 (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
artikel 50bis van het koninklijk besluit van 25 concernant les chantiers temporaires ou
januari 2001 betreffende de tijdelijke of mobiele mobiles, et pour lesquels l'employeur est tenu
bouwplaatsen, en waarvoor de werkgever de fournir une formation de base en sécurité.
gehouden is een basisveiligheidsopleiding te
verstrekken.
De uitsluiting bedoeld in het vorig lid impliceert L'exclusion visée à l'alinéa précédent implique
dat voor alle andere activiteiten de que, pour toutes les autres activités, les
ondernemingen bedoeld in artikel 1 flexi-job entreprises visées à l'article 1er peuvent
overeenkomsten kunnen afsluiten in conclure des contrats flexi-job conformément à
overeenstemming met de voormelde wet van 16 la loi précitée du 16 novembre 2015.
november 2015.
```

### pc124-cao-2026-10-15-flexi-jobs p-3b75581616381826aee85d26 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Artikel 4. In afwijking op de uitsluiting bepaald in Article 4. Par dérogation à l'exclusion prévue à
```

### flexi-job-scope-royal-decree-2026-08-30 p-c0b328941813338028eb2e5a (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Tekst
HOOFDSTUK 1. - Uitsluitingen uit het toepassingsgebied van de flexi-jobs in de privésector
```

### flexi-job-scope-royal-decree-2026-08-30 p-00a79072881f01be5483358c (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Artikel 1. Worden uitgesloten van het toepassingsgebied van hoofdstuk 2, afdelingen 1 tot 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken:
1° de dienstboden en hun werkgevers zoals bepaald in artikel 2, tweede en derde lid, van het koninklijk besluit van 1 juni 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het beheer van gebouwen, de vastgoedmakelaars en de dienstboden, die deel uitmaken van het paritair comité voor het beheer van gebouwen, de vastgoedmakelaars en de dienstboden (PC 323);
2° het paritair comité voor de begrafenisondernemers (PC 320), met uitzondering van de handarbeiders die activiteiten uitoefenen zoals bedoeld in artikel 2/4, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° het paritair comité voor de landbouw (PC 144);
4° het paritair comité voor het tuinbouwbedrijf (PC 145), met uitzondering van de in artikel 1, § 1, van het koninklijk besluit van 17 maart 1972 tot oprichting van sommige paritaire comités en tot vaststelling van de benaming en de bevoegdheid ervan bedoelde werknemers en werkgevers van het tuinbouwbedrijf waarvan de activiteit bestaat uit:
a) het aanleggen en/of onderhouden van parken, tuinen, sportterreinen, recreatieterreinen, groene zones, begraafplaatsen, met inbegrip van begraafplaatsen van vreemde militairen in België;
b) het aanleggen en/of onderhouden in eigen beheer van parken, tuinen, sportterreinen, recreatieterreinen of groene zones, wanneer de werklieden van de onderneming hoofdzakelijk aan deze activiteiten zijn tewerkgesteld;
5° het paritair comité voor de zeevisserij (PC 143), met uitzondering van het walpersoneel tewerkgesteld bij werkgevers onder de werkgeverscategorie 019 en het personeel van de pakhuizen tewerkgesteld bij werkgevers onder de werkgeverscategorie 086.
HOOFDSTUK 2. - Uitsluitingen uit het toepassingsgebied van de flexi-jobs in de publieke sector
```

### flexi-job-scope-royal-decree-2026-08-30 p-e0dd85a907d3aa755f5684bf (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Art. 2. Van het toepassingsgebied van hoofdstuk 2, afdelingen 1 tot 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken worden uitgesloten:
1° werknemers en werkgevers die onder de in de volgende zin bedoelde sectoren ressorteren, voor zover het hierna genoemde toegelaten maximumpercentage van het totaal jaarlijks arbeidsvolume van de werkgever wordt overschreden. Het jaarlijks toegelaten totaal arbeidsvolume aan flexi-jobtewerkstelling bij de werkgever die ressorteert onder het paritair comité voor de Vlaamse welzijns- en gezondheidssector (PC 331) met als hoofdactiviteit kinderopvang (NACE 88.91), en bij de werkgever die niet ressorteert onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités met als hoofdactiviteit kinderopvang (NACE 88.91) en die gevestigd is in het Nederlandse taalgebied of afhangt van de Vlaamse Gemeenschap op het grondgebied van het tweetalige gebied Brussel Hoofdstad, mag maximaal 20 procent van het totaal jaarlijks arbeidsvolume gepresteerd door alle werknemers bij die werkgever bedragen. Voor de toepassing van deze bepaling wordt onder het totaal jaarlijks arbeidsvolume verstaan: de som van de "µ (glob)'s", van alle bij dezelfde werkgever in dienst zijnde werknemers, voor alle kwartalen van een kalenderjaar. Onder de "µ (glob)" wordt verstaan de µ (glob) zoals gedefinieerd in artikel 2, 2°, h), van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, eveneens toegepast op de prestaties geleverd in het kader van de in artikel 3, 4°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken bedoelde flexi-job-arbeidsovereenkomst.
HOOFDSTUK 3. - Slotbepalingen
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-4ac721a6b60ebbfff5bf8fa4 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Tekst
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-1bd715d5b2304011c02794fe (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Artikel 1. Artikel 1 van het koninklijk besluit van 30 augustus 2026 tot uitvoering van artikel 2, §§ 1 tot en met 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, met betrekking tot het toepassingsgebied van de flexi-jobs, wordt aangevuld met de bepaling onder 6°, luidende:
"6° het paritair comité voor de schoonmaak (PC 121) met uitzondering van gepensioneerden als bedoeld in artikel 3, 7°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken;".
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-392a583df0eace765e5fdd96 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2027.
```

### rsz-dmfa-flexi-scope p-def10e3e03c60e253fc4498f (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Functie-uitsluitingen
De artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald door de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers;
een tewerkstelling zoals omschreven in de wet van 3 mei 2024.
```

### rsz-dmfa-flexi-scope p-370723642dec6a3e1d4aba54 (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Geheel of gedeeltelijke sectoruitsluitingen (Opt-outs)
Dienstboden (PC 323 - werkgeverscategorie 037)
Begrafenisondernemers (PC 320 - werkgeverscategorie 320), met uitzondering van de arbeiders die activiteiten zoals die van een gelegenheidswerknemer uitoefenen (en die met de notie ‘E’ worden aangegeven in de zone ‘Extra’ in ‘Tewerkstelling – Inlichtingen’).
PC 144 (landbouw - werkgeverscategorieën 193 en 293)
PC 145 (tuinbouw), met uitzondering van aanleg en/of onderhoud van parken en tuinen. Concreet zijn de werkgeverscategorieën 194, 494 en 594 uitgesloten.
PC 143 (zeevisserij), met uitzondering van het walpersoneel onder werkgeverscategorie 019 en het personeel van de pakhuizen onder werkgeverscategorie 086. De tewerkstelling van flexi-arbeiders is niet mogelijk in de werkgeverscategorie 186 (visveilingen).
```

### rsz-dmfa-flexi-scope p-911fa25ed8f1c1f0e3be4805 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Uitsluitingen van de flexi-jobregeling wanneer een toegelaten maximumpercentage van het totaal jaarlijks arbeidsvolume van de werkgever wordt overschreden
de Vlaamse welzijns- en gezondheidssector (PC 331) met als hoofdactiviteit kinderopvang (NACE 88.91)
het jaarlijks toegelaten totaal arbeidsvolume aan flexi-jobtewerkstelling bedraagt maximaal 20% van het totaal arbeidsvolume gepresteerd door alle werknemers bij de werkgever
werkgevers die niet onder de wet van 5 december 1968 vallen met als hoofdactiviteit kinderopvang (NACE 88.91), gevestigd in Vlaanderen of afhangend van de Vlaamse gemeenschap en gevestigd in het Brussels Hoofdstedelijke Gewest
het jaarlijks toegelaten totaal arbeidsvolume aan flexi-jobtewerkstelling bedraagt eveneens maximaal 20% van het totaal arbeidsvolume gepresteerd door alle werknemers bij de werkgever
onder het totaal jaarlijks arbeidsvolume wordt verstaan: de som van de 'µ (glob)'s' van alle werknemers die bij dezelfde werkgever in dienst zijn, voor alle kwartalen van een kalenderjaar, met inbegrip van de prestaties als flexi-jobber; die 20 % wordt dan getoetst aan:
{µflexi (kw 1 + kw 2 + kw 3 + kw 4)} / {(µflexi (kw 1 + kw 2 + kw 3 + kw 4) + µgewone werknemers (kw 1 + kw 2 + kw 3 + kw 4)} =< 0,20.
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### rsz-dmfa-flexi-scope p-ff6d88289049ddd57931dc16 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
e-Gov 3.0 Flexi-jobs Fonds Sociale Maribel van de overheidssector Werkgevers en de RSZ Beveiligde toegang
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ's Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionelen International
Nederlands
Français Deutsch
Zijbalk tonen/verbergen
```

### rsz-dmfa-flexi-scope p-bf42e845795e588c17b7dfc4 (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Instructies 2026/4
Kwartaal
2026/42026/32026/22026/12025/42025/32025/22025/12024/42024/32024/22024/12023/42023/32023/22023/12022/42022/32022/22022/12021/42021/32021/22021/12020/42020/32020/22020/12019/42019/32019/22019/12018/42018/32018/22018/12017/42017/32017/22017/12016/42016/32016/22016/12015/42015/32015/22015/12014/42014/32014/22014/12013/42013/32013/22013/12012/42012/32012/22012/12011/42011/32011/22011/12010/4
Go!
Zoeken 2026/4
Go!
De werkgevers
Omschrijving en inningsstelsel
KBO-nummer en vestigingseenheid
KBO-nummer
Vestigingseenheid
RSZ en KBO
Aansluiting en schrapping
NIeuwe werkgever
Geen personeel meer
Opnieuw werkgever
Inlichtingen
Mandatarissen
Omschrijving
Sociale secretariaten en dienstverrichters
```

### rsz-dmfa-flexi-scope p-298d563123627eabaf6d1f93 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Mandaat
Werkgeversrepertorium
De personen
Algemene regels
Specifieke gevallen
Flexi-jobbers
Uitzendkrachten
Studenten
Geneesheren in opleiding
Bursalen
Leerlingen
Stagiairs
Personen met een arbeidshandicap of een psychosociale beperking
Jongeren
Sporters
Socioculturele sector en sport
Kunstenaars
Huisarbeiders
Personenvervoerders
Goederenvervoerders
```

### liantis-flexi-job-sector-exclusions p-a64cb4ac99c9a9123b0b9c69 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Meest gezocht
hervorming vennootschapsrecht
Klantenadviseur
mobiliteitsbudget
ondernemingsnummer aanvragen
zaak starten
My Liantis
Kruimelpad
/
Nieuws /
Wachten op nieuwe sectoren die flexi-jobs uitsluiten
```

### liantis-flexi-job-sector-exclusions p-deb2cae32b43a721a85a259f (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Wachten op nieuwe sectoren die flexi-jobs uitsluiten
Sinds 1 juli 2026 zijn flexi-jobs mogelijk in alle sectoren. Sectoren kunnen het gebruik van flexi-jobs uitsluiten of beperken. Dit gebeurt jaarlijks op 1 januari via een koninklijk besluit.
2 minuten leestijd 02 oktober 2026
Nadat sectoren hierover een sectorale cao sloten, moeten deze volledige of gedeeltelijke uitsluitingen worden vastgesteld bij koninklijk besluit. Het koninklijk besluit dat de nieuwe uitsluitingen vanaf 1 oktober 2026 bevat, doorloopt momenteel nog het wetgevend proces.
Op basis van de informatie waarover we vandaag beschikken, zou het koninklijk besluit vermelden dat flexi-jobs in de schoonmaaksector (PC 121) enkel nog mogelijk zijn voor gepensioneerden. Zolang het koninklijk besluit niet gepubliceerd is, kan de RSZ de uitsluiting niet controleren.
Voorlopig zijn er geen andere sectoren bekend waarvoor dit koninklijk besluit een uitsluiting of beperking zou invoeren, ook al zijn er hierover in bepaalde sectoren al afspraken gemaakt in een sectoraal akkoord of cao. Hoewel de RSZ deze uitsluiting of beperking niet kan controleren en flexi-jobs dus zal aanvaarden, moet je deze akkoorden of cao’s in principe wel naleven. De vraag is of de inspectie toezicht sociale wetten een werkgever zal sanctioneren als hij of zij flexi-jobwerknemers tewerkstelt als die uitsluiting enkel in een cao en niet expliciet in het KB is opgenomen.
Meer info over de tewerkstelling van flexi-jobs vind je hier.
```

### liantis-flexi-job-sector-exclusions p-c85733714548a265aab1e442 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### pc124-cao-2026-10-15-flexi-jobs p-8b0f6ed37977fcfbed76c1f2 (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
artikel 3, 1e lid mogen gepensioneerden onder l'article 3, alinéa 1er, les pensionnés peuvent,
bepaalde voorwaarden wel met een flexi-job sous certaines conditions, être engagés sous
overeenkomst worden aangeworven door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 voor de in l'article 1er pour les travaux visés à l'article 3,
```

### pc124-cao-2026-10-15-flexi-jobs p-d4e3db47c08c1d863046aa36 (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
artikel 3, 1 e lid bedoelde werkzaamheden: alinéa 1er:
Om een flexi-job overeenkomst te kunnen Pour pouvoir conclure un contrat flexi-job pour
aangaan voor de in artikel 3, 1e lid bedoelde les travaux visés à l'article 3, alinéa 1er, le
werkzaamheden moet de gepensioneerde pensionné doit satisfaire aux conditions
voldoen aan de voorwaarden betreffende de relatives à la formation de base en sécurité
basisveiligheidsopleiding zoals bepaald in prévues à l'article 50bis de l'arrêté royal du 25
```

### pc124-cao-2026-10-15-flexi-jobs p-9e5fd1d257cf07c94ef1355c (context by lk-006307b3-6551-48dd-8636-663c23e1dee2)

```text
artikel 50bis van het koninklijk besluit van 25 janvier 2001 concernant les chantiers
januari 2001 betreffende de tijdelijke of mobiele temporaires ou mobiles.
bouwplaatsen.
Onder gepensioneerden worden zowel diegene Par pensionnés, il y a lieu d'entendre tant les
die het wettelijk pensioen als diegene die een personnes bénéficiant de la pension légale que
vervroegd pensioen genieten bedoeld. celles bénéficiant d'une pension anticipée.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 2
Verantwoording van de uitsluitingscriteria en het Justification des critères d'exclusion et de la
onderscheid distinction
De ondertekenende partijen wensen de Les parties signataires souhaitent motiver
gedeeltelijke uitsluiting en het onderscheid dat l'exclusion partielle et la distinction opérée à cet
daarbij gemaakt wordt als volgt te motiveren: égard comme suit :
De ondertekenende partijen wensen flexi-jobs Les parties signataires souhaitent exclure en
voor het uitvoeren van werkzaamheden op premier lieu les flexi-jobs pour effectuer des
tijdelijke of mobiele bouwplaatsen in de eerste travaux sur des chantiers temporaires ou
plaats uit te sluiten om redenen die te maken mobiles pour des raisons liées à la sécurité et au
hebben met de veiligheid en het welzijn van de bien-être des travailleurs. Travailler en sécurité
werknemers. Veilig werken op bouwplaatsen en sur les chantiers et éviter les accidents du travail
het vermijden van arbeidsongevallen is de constitue la priorité absolue des parties
absolute topprioriteit voor de ondertekenende signataires. Le caractère temporaire et
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-006307b3-6551-48dd-8636-663c23e1dee2, lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2, lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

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

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-006307b3-6551-48dd-8636-663c23e1dee2, lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-006307b3-6551-48dd-8636-663c23e1dee2, lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-bd6e71ea3892b096e1166bd2 (cited by lk-17cc968d-1970-42f2-986e-5f87cbad773c)

```text
Neerlegging-Dépôt: 20/05/2026
' Regist.-Enregistr.: 11/06/2026
N°: 200169/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 7 mei 2026 du 7 mai 2026
Vaststelling van het Fixation du montant trimestriel de
kwartaalbedragvan de forfaitaire la cotisation forfaitaire due au
bijdrage aan het fonds voor fonds de sécurité d’existence
bestaanszekerheid Constructiv Constructiv
Hoofdstukl -Toepassingsgebied Chapitre 1er-Champ d'application
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-47fd283ef72a6d1286e832cb (cited by lk-17cc968d-1970-42f2-986e-5f87cbad773c)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail est applicable aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour
uitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des
beschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission
het Paritair Comité voor het Bouwbedrijf paritaire de la Construction.
ressorteren.
Onder “arbeiders’ wordt verstaan de arbeiders L'on entend par "ouvriers", les ouvriers et les
en de arbeidsters. ouvrières.
Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la
collectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004
2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de
aan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro
structiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant
het kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 3ième
bijdrage voor het 3e kwartaal van 2026. trimestre de 2026.
Hoofdstuk 2 - Vaststelling bedrag Chapitre 2 - Fixation du taux de la
forfaitaire bijdrage cotisation forfaitaire
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-e6e090a2fe34a6d408c84186 (cited by lk-17cc968d-1970-42f2-986e-5f87cbad773c)

```text
Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation
bijdrage is voor het 3e kwartaal van 2026 forfaitaire pour le 3ième trimestre de 2026 est fixé
vastgesteld op: à:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
644,00 633,00 633,00 553,00
3e kwartaal 2026 3ième trimestre 2026
EUR EUR EUR EUR
Forfaitaire bijdrage trim 3 2026- CAO - 07.05.2026 - CCT - Cotisation forfaitaire trim. 3 2026 -1
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-18c4f2daec81123e2e6acfac (cited by lk-17cc968d-1970-42f2-986e-5f87cbad773c)

```text
Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les
volgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les
juni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au
ogenblik van de eerste indiensttreding bij de moment du premier engagement chez
betrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint
niet hebben bereikt: l'âge de 25 ans:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
444,00 433,00 433,00 353,00
3e kwartaal 2026 3ième trimestre 2026
EUR EUR EUR EUR
De bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article
toepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre
indiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur
daaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite
bedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont
d'application.
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-05-07-subsistence-fund-quarterly-contribution p-61ed627d52f6cd5d0651970d (cited by lk-17cc968d-1970-42f2-986e-5f87cbad773c)

```text
Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de
komst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.
treedt in werking op 1 juli 2026 en houdt op van Elle entre en vigueur le 1er juillet 2026 et expire le
kracht te zijn op 30 september 2026. 30 septembre 2026.
Forfaitaire bijdrage trim 3 2026- CAO - 07.05.2026 - CCT - Cotisation forfaitaire trim. 3 2026 - 2
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-1c03b2465496a3f867e6b7fd (context by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1er. La présente convention collective de travail est applicable
de ondernemingen die onder het Paritair Comité voor het bouwbedrijf aux employeurs des entreprises ressortissant à la Commission paritaire
ressorteren en op de arbeiders die zij tewerkstellen, alsook op de de la construction et aux ouvriers qu’ils occupent, ainsi qu’aux agences
uitzendkantoren voor de arbeiders die zij ter beschikking stellen van de d’intérim qui mettent des intérimaires à la disposition des entreprises
bouwbedrijven. de construction.
Ze heeft tot doel de berekeningswijze van de forfaitaire bijdrage, Elle a pour but de modifier le mode de calcul de la cotisation
bepaald in artikel 3 van de collectieve arbeidsovereenkomst van forfaitaire, défini par l’article 3 de la convention collective de travail du
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds 3 juin 2004 fixant la cotisation forfaitaire due au ″Fonds de sécurité
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ te d’existence des ouvriers de la construction″.
wijzigen.
Ze stelt eveneens in uitvoering van artikel 4 van vermelde collectieve Elle fixe également, en exécution de l’article 4 de la convention
arbeidsovereenkomst van 3 juni 2004, het kwartaalbedrag vast van de collective de travail du 3 juin 2004 précitée, le montant trimestriel de la
forfaitaire bijdrage aan het ″Fonds voor bestaanszekerheid van de cotisation forfaitaire due au ″Fonds de sécurité d’existence des ouvriers
werklieden uit het bouwbedrijf″ voor het 2e, 3e, en 4e kwartaal de la construction″ pour les 2e, 3e et 4e trimestres de 2006.
van 2006.
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-54a45c9dc22841b49021946f (cited by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Art. 2. Artikel 3 van de collectieve arbeidsovereenkomst van Art. 2. L’article 3 de la convention collective de travail du 3 juin 2004
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds fixant la cotisation forfaitaire due au ″Fonds de sécurité d’existence des
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ wordt ouvriers de la construction″ est remplacé par les dispositions suivantes :
vervangen door de volgende bepalingen :
″De verschuldigde bijdrage wordt voor het geheel van de tewerk- ″La cotisation due est calculée pour l’ensemble des occupations, au
stellingen, in de zin van artikel 2, 1o, van het koninklijk besluit van sens de l’article 2, 1o, de l’arrêté royal du 16 mai 2003 pris en exécution
16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV van de du chapitre VII du titre IV de la loi-programme du 24 décembre 2002 (I),
programmawet van 24 november 2002 (I), betreffende de harmonise- visant à harmoniser et à simplifier les régimes de réductions de
ring en vereenvoudiging van de regelingen inzake verminderingen van cotisations de sécurité sociale, dont la catégorie d’employeur est égale
de sociale zekerheidsbijdragen, waarvoor de werkgeverscategorie à 024, 026, 044, 054, 224, 226, 244 ou 254 et à l’exception des occupations
gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″
van de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :
aangeduid, als volgt berekend :
F x u (c) F x u (c)
waarbij : dont :
- F = het kwartaalbedrag van de forfaitaire bijdrage bedoeld in - F = le montant trimestriel de la cotisation forfaitaire, visé à l’article 4
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-afa9a84d7aecffce3f4adb75 (context by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
artikel 4 van deze overeenkomst; de la présente convention;
- u = de prestatiebreuk bedoeld in artikel 2, 2o, van het koninklijk - u = la fraction des prestations visée à l’article 2, 2o, de l’arrêté royal
besluit van 16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV du 16 mai 2003 pris en exécution du chapitre VII du titre IV de la
van de programmawet van 24 december 2002 (I), betreffende de loi-programme du 24 décembre 2002 (I), visant à harmoniser et à
harmonisering en vereenvoudiging van de regelingen inzake vermin- simplifier les régimes de réductions de cotisations de sécurité sociale;
deringen van de sociale zekerheidsbijdragen;
- u (c) = de som, per werkgeverscategorie, van alle tewerkstellingen - u (c) = la somme, par catégorie d’employeur, de toutes les
bedoeld in dit artikel u (c) kan niet groter zijn dan 1. occupations visées au présent article, u (c) ne peut être supérieure à 1.
In afwijking echter op de bepalingen van voormeld artikel 2, 2o, van Toutefois, par dérogation aux dispositions de l’article 2, 2o, de l’arrêté
het koninklijk besluit van 16 mei 2003, worden voor de berekening van royal du 16 mai 2003 précité, les formules pour le calcul de la fraction
de forfaitaire bijdrage de formules voor de berekening van de des prestations ″u″ sont, pour le calcul de la cotisation forfaitaire,
prestatiebreuk ″u″ als volgt aangepast : adaptées comme suit :
- voor de tewerkstellingen die uitsluitend in dagen worden aange- - pour les occupations qui sont exclusivement déclarées en jours, le
geven, wordt de factor ″X″ in de formule voor de berekening van de facteur ″X″ de la formule pour le calcul de la fraction des prestations
prestatiebreuk ″u″ verhoogd met alle andere dagen aangegeven als ″u″, est augmenté de tous les autres jours déclarés comme données
prestatiegegeven in de DmfA, met inbegrip van de dagen gedekt door relatives aux prestations dans la DmfA, y compris les jours couverts par
een verbrekingsvergoeding, maar met uitzondering van de dagen die une indemnité de rupture, mais à l’exception des jours déclarés,
in overeenstemming met de codificatie van de arbeidstijdgegevens conformément à la codification des données de temps de travail sous
worden aangegeven onder de codes 10 (gewaarborgd loon 2e week en les codes 10 (rémunération garantie 2e semaine et autres), 11 (incapacité
47394 BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2006-02-09-fbz-contribution p-a62aae002e3b01b86450b873 (context by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1 e r . La présente CCT est applicable aux
werkgevers van de ondernemingen die onder het employeurs des entreprises ressortissant à la
Paritair Comité voor het Bouwbedrijf ressorteren Commission paritaire de la construction et aux
en op de arbeiders die zij tewerkstellen, alsook op ouvriers qu'ils occupent, ainsi qu'aux agences
de uitzendkantoren voor de arbeiders die zij ter d'intérim qui mettent des intérimaires à la
beschikking stellen van bouwbedrijven. disposition des entreprises de construction.
Ze heeft tôt doel de berekeningswijze van de Elle a pour but de modifier le mode de calcul de la
forfaitaire bijdrage, bepaald in artikel 3 van de CAO cotisation forfaitaire, défini par l'article 3 de la CCT
van 3 juni 2004 tôt vaststelling van de forfaitaire du 3 juin 2004 fixant la cotisation forfaitaire due au
bijdrage aan het Fonds voor bestaanszekerheid Fonds de sécurité d'existence des ouvriers de la
van de werklieden uit het bouwbedrijf, te wijzigen. construction.
Ze stelt tevens, in uitvoering van artikel 4 van de Elle fixe également, en exécution de l'article 4 de
voormelde CAO van 3 juni 2004, het la CCT du 3 juin 2004 précitée, le montant
kwartaalbedrag vast van de forfaitaire bijdrage aan trimestriel de la cotisation forfaitaire due au Fonds
het Fonds voor bestaanszekerheid van de de sécurité d'existence des ouvriers de la
werklieden uit het bouwbedrijf voor het 2 e , 3e en 4e construction pour les 2e, 3e et 4e trimestres de
kwartaal van 2006. 2006.
```

### pc124-cao-2006-02-09-fbz-contribution p-e2ae9596a79c95bbe4ce20b7 (cited by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 2. Artikel 3 van de CAO van 3 juni 2004 tôt Article 2. L'article 3 de la CCT du 3 juin 2004
vaststelling van de forfaitaire bijdrage aan het fixant la cotisation forfaitaire au Fonds de sécurité
Fonds voor bestaanszekerheid van de werklieden d'existence des ouvriers de la construction est
uit het bouwbedrijf wordt vervangen door de remplacé par les dispositions suivantes:
volgende bepalingen:
"De verschuldigde bijdrage wordt voor het geheel "La cotisation due est calculée pour l'ensemble des
van de tewerkstellingen, in de zin van artikel 2, 1° occupations, au sens de l'article 2, 1° de l'AR du
van het KB van 16 mei 2003 tôt uitvoering van 16 mai 2003 pris en exécution du Chapitre 7 du
hoofdstuk 7 van titel IV van de programmawet van Titre IV de la loi-programme du 24 décembre 2002
24 december 2002 (I), betreffende de (I), visant à harmoniser et à simplifier les régimes
harmonisering en vereenvoudiging van de de réductions de cotisations de sécurité sociale,
regelingen inzake verminderingen van de sociale dont la catégorie d'employeur est égale à 024,
zekerheidsbijdragen, waarvoor de werkgevers- 026, 044, 054, 224, 226, 244 ou 254 et à
categorie gelijk is aan 024, 026, 044, 054, 224, l'exception des occupations pour lesquelles la
226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'
tewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :
leerovereenkomst' is aangeduid, als volgt
BEGISTR.-ENREGiSTR.
CAO 09/02/2006
Forfaitaire bijdrage FBZ
```

### pc124-cao-2006-02-09-fbz-contribution p-4d18492c68a21af2dc5df3ff (context by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
0 7 -03- 2006 CCT 09/02/2006
otisation forfaitaire FSE
1 3 -02- 200$, N°
berekend:
F x u (c) F x |J
Waarbij: Dont:
F = net kwartaalbedrag van de forfaitaire F = le montant trimestriel de la cotisation
bijdrage bedoeld in artikel 4 van deze forfaitaire, visé à l'article 4 de la présente
overeenkomst; convention;
|j = de prestatiebreuk bedoeld in artikel 2, 2° u = la fraction des prestations visée à l'article
van het KB van 16 mei 2003 tôt uitvoering van 2, 2° de l'AR du 16 mai 2003 pris en exécution
hoofdstuk 7 van titel IV van de programmawet du Chapitre 7 du Titre IV de la loi-programme
van 24 december 2002 (I), betreffende de du 24 décembre 2002 (I), visant à harmoniser
harmonisering en vereenvoudiging van de et à simplifier les régimes de réductions de
regelingen inzake verminderingen van de cotisations de sécurité sociale;
sociale zekerheidsbijdragen;
u (C) = de som, per werkgeverscategorie, van u (c) = la somme, par catégorie d'employeur, de
aile tewerkstellingen bedoeld in dit artikel. |j (c) toutes les occupations visées au présent
kan nietgroterzijn dan 1. article, u (C) ne peut être supérieur à 1.
In afwijking echter op de bepalingen van het Toutefois, par dérogation aux dispositions de
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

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

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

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

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (context by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-07-16-flexi-jobs p-21bf352c5b2fae000b3f8bb1 (context by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/CO/ CO/1240000).
1240000).
```

### pc124-cao-2026-07-16-flexi-jobs p-d0887930aeafcb8e61b6de9f (cited by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
CAO flexi-jobs -16/07/2026 - CCT flexi-jobs - 4
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomstdooreen ondernemingbedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-07-16-flexi-jobs p-a039de929563cba248f2d3cd (context by lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-332f1873-a5e5-436c-a591-c294e7148184, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
artikel 1 zijn bijgevolg uitgesloten van aile conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-afe74e8e30f4004fb79b57a3 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 29. A. Vergoeding voor slijtage aan gereedschap
1° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marnnerbewerkers en steenhouwers, die in het bezit zijn van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
3° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap, vermeld in de lijst die op hen betrekking heeft.
4° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
5° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
6° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
7° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken.
8° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de bevloerders die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heett.
De gereedschapslijsten waarvan hierboven sprake zijn die welke het voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van het Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad van 21 september 1963).
De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen.
Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodzakelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag geen reden betekenen om de vergoeding niet te betalen.
De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening).
B. Verlening van gereedschap
De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun werk nodig hebben.
HOOFDSTUK XV. - Tegemoetkoming in de reiskosten
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-638e29f8862107375ff24e08 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5f7be50f40f1a0ddca275855 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-150b85320014a83cf4898dfc (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :
- voor de verplaatsingen met de trein;
- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen.
In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012.
```

### pc124-travel-cao-binding-2015-04-10 p-1cd0f8e16e414ccd4c827a74 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 2. § 1er. Les travailleurs doivent effectuer le déplacement entre Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen
leur domicile et le siège social ou le lieu de travail par leurs propres hun woonplaats en de sociale zetel of de plaats van tewerkstelling
moyens sauf si l’employeur met un véhicule à disposition pour ces dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever
déplacements. voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-travel-cao-binding-2015-04-10 p-2c36695fa71be414be30c851 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 2. L’employeur est tenu d’intervenir dans les frais supportés par § 2. De werkgever moet tussenkomen in de kosten die de arbeider
l’ouvrier. Cette intervention prend la forme d’un remboursement des daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de
frais de déplacement, calculé sur la base des tarifs des chemins de fer, reiskosten berekend op basis van de tarieven van het spoorwegvervoer
lorsque l’ouvrier se déplace par ses propres moyens. Elle est complétée wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt
par une indemnité de mobilité, dont l’ouvrier bénéficie également aangevuld met een mobiliteitsvergoeding die de arbeider eveneens
lorsqu’il se déplace avec un véhicule mis à disposition par l’employeur. geniet wanneer hij zich verplaatst met een voertuig dat de werkgever
ter beschikking stelt.
Le travailleur qui se déplace à vélo reçoit une indemnité de De arbeider die zich met de fiets verplaatst ontvangt een fietsvergoe-
déplacement à bicyclette au lieu d’un remboursement des frais de ding in plaats van een terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité. mobiliteitsvergoeding.
Lorsque l’employeur met un véhicule à disposition pour les dépla- Wanneer de werkgever voor de verplaatsingen een voertuig ter
cements, les travailleurs bénéficient du remboursement des frais de beschikking stelt, genieten de arbeiders van een terugbetaling van de
déplacement tel que prévu ci-après pour leur déplacement éventuel reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen
entre leur domicile et l’endroit de prise en charge, ainsi que de hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding
l’indemnité de mobilité pour la totalité du trajet. L’endroit de ″prise en over het ganse traject. Onder ″opstapplaats″ wordt verstaan : de op
charge″ est : l’endroit convenu au niveau de l’entreprise à partir duquel ondernemingsniveau afgesproken plaats van waaruit en tot waar de
et jusqu’où l’ouvrier peut utiliser le véhicule mis à disposition par arbeider gebruik maakt van het voertuig dat de werkgever ter
l’employeur. beschikking stelt.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24713
```

### pc124-travel-cao-binding-2015-04-10 p-24ff730dd2565320c7e476ad (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### pc124-travel-cao-binding-2015-04-10 p-d9f4596174759da3571e8d14 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
autobus, véhicule personnel, etc.) pour son déplacement, l’intervention meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel,
doit être calculée séparément pour le trajet pour lequel l’ouvrier utilise enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het
le train (barème A) et pour le trajet pour lequel il utilise d’autres traject dat de arbeider per trein aflegt (barema A) en voor het traject dat
moyens de transport (barème B), et les montants ainsi obtenus sont hij met andere vervoermiddelen aflegt (barema B), en worden de aldus
ensuite additionnés. bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2015-04-10 p-86ce34c41bf059fa55b0816c (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Art. 5. Pour autant que la distance totale réelle parcourue par jour Art. 5. Voor zover de werkelijke totale afstand die per dag wordt
est d’au moins 10 km, l’indemnité de mobilité est due pour tous les afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-
kilomètres réellement parcourus. schuldigd voor alle werkelijk afgelegde kilometers.
Pour les ouvriers qui se déplacent en train, le mon- tant journalier de Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag
l’indemnité de mobilité est égal à 0,0870 EUR multiplié par le nombre van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd
de kilomètres mentionné sur la carte-train ou sur le site web de la met het aantal kilometers vermeld op de treinkaart of op de website van
SNCB. de NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant de l’indemnité de mobilité varie en fonction de la middel dan de trein verplaatsen is het basisbedrag van de mobiliteits-
distance totale réellement parcourue par jour, conformément au tableau vergoeding vastgesteld in functie van de werkelijke totale afstand die
ci-après. Le montant journalier de l’indemnité de mobilité est obtenu en per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel.
multipliant le montant de base par le nombre total de kilomètres Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt
réellement parcourus. bekomen door het basisbedrag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Distance totale Indemnité de mobilité Werkelijke totale Mobiliteitsvergoeding
réellement parcourue par jour par km aller et retour afgelegde afstand per dag per km heen en terug
0 à 59 km 0,0516 EUR 0 tot 59 km 0,0516 EUR
60 à 77 km 0,0563 EUR 60 tot 77 km 0,0563 EUR
78 à 103 km 0,0583 EUR 78 tot 103 km 0,0583 EUR
104 à 129 km 0,0603 EUR 104 tot 129 km 0,0603 EUR
```

### pc124-travel-cao-binding-2015-04-10 p-f9690e14723a534efa59fd75 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
130 à 155 km 0,0644 EUR 130 tot 155 km 0,0644 EUR
156 à 207 km 0,0682 EUR 156 tot 207 km 0,0682 EUR
208 à 259 km 0,0703 EUR 208 tot 259 km 0,0703 EUR
260 km et plus 0,0723 EUR 260 km en meer 0,0723 EUR
L’ouvrier qui conduit du personnel jusqu’au et du lieu de travail, en De arbeidser die personeel naar en van de werkplaats vervoert,
dehors des heures de travail, avec un véhicule mis à disposition par buiten de werkuren met een voertuig ter beschikking gesteld door de
l’employeur, a droit, eu égard aux distances à parcourir et aux frais werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en
particuliers exposés pour compte de l’employeur, à une indemnité de bijzondere onkosten eigen aan de werkgever, recht ten titel van
corrigée de mobilité à titre de compensation forfaitaire. Celle-ci est forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding.
égale à 0,1316 EUR par kilomètre réellement parcouru dès le premier Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf
kilomètre. Les défraiements de frais existants, au moins équivalents, de eerste kilometer. Bestaande onkostenvergoedingen die minstens
restent d’application. gelijkwaardig zijn blijven van kracht.
Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
avoir deux chauffeurs.
24714 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Le chauffeur qui, à la demande de l’employeur, conduit du personnel De chauffeur die in opdracht van de werkgever personeel naar de
jusqu’au lieu de travail et/ou retour avec un véhicule de l’employeur plaats van tewerkstelling vervoert en/of terug met een voertuig van de
reçoit l’indemnité de mobilité ″chauffeur″ pour le trajet complet, donc werkgever, ontvangt de mobiliteitsvergoeding chauffeur voor de
également pour le trajet qu’il parcourt seul. volledig rit, dus ook voor het traject dat hij alleen rijdt.
Le chauffeur qui ne conduit pas de personnel reçoit l’indemnité De bestuurder die geen personeel vervoert ontvangt de mobiliteits-
```

### pc124-travel-cao-binding-2015-04-10 p-0aa82286abc791a91a873144 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-605abf84e2d27269a214178b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4a124631df4b1cfc024252cc (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-84ef1c28f35ee93a2936a3f2 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
De bestuurder die geen personeel vervoert ontvangt de mobiliteitsvergoeding "passagier".
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-20b371f39fe7d2c1e614de38 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3584e7c8b10aff7c282c4396 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1cb9e8912d8cdb4518420f97 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-908af538f7b48cd2a5488059 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3db7e2cded4cebdef0d376f6 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-361fb58c775d0aeec5ef0350 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1774c025f5c2f40e3e9cbad6 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
″passager″. vergoeding passagier.
```

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-099803f8e87e1387671a964d (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-07fb667b657e2a8c8f873841 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bij-
du 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,
paritaire de la construction, modifiant la convention collective de gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van
travail du 12 juin 2014 relative à l’intervention dans les frais de de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de
déplacement. tegemoetkoming in de reiskosten.
30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-fffa21a26c4704f4e255424a (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-7c48a25a1e09b89e24e97084 (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-ffa9e9e9a8fcf59d39dde69f (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 4. Conformément à l’article 4, alinéa 4 de la convention Art. 4. Conform artikel 4, 4de lid van de voormelde collectieve
collective de travail précitée du 12 juin 2014, les montants du arbeidsovereenkomst van 12 juni 2014, worden de bedragen van de
remboursement des frais de déplacement sont adaptés à la modification terugbetaling van de reiskosten aangepast aan de wijziging van de
des tarifs de la SNCB au 1er février 2016. Les barèmes A et B valables à tarieven van de NMBS per 1 februari 2016. De barema’s A en B geldig
partir du 1er février 2016 sont mis en annexe de la présente convention vanaf 1 februari 2016 zijn als bijlage bij deze collectieve arbeids-
collective de travail. overeenkomst gevoegd.
CHAPITRE IV. — Durée de validité HOOFDSTUK IV. — Geldigheidsduur
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-352e75901ce936080c8738a4 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-e36143b882a0bbc66224ad4f (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-06-30-constructiv-safety-contribution p-658393c52a655724b3ef3091 (context by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
Artikel 7. De bijdragen die door de in artikel 2 Article 7. Les cotisations dues à Constructiv par
bedoelde werkgevers verschuldigd zijn aan les employeurs visés à l'article 2 sont calculées sur
Constructiv worden berekend op basis van het la base de la rémunération des ouvriers prise en
loon der werklieden, dat in aanmerking genomen considération pour le calcul de la cotisation
wordt voor de berekening van de bijdrage ter destinée à la constitution du pécule de vacances
financiering van het vakantiegeld van de des ouvriers conformément aux lois relatives aux
werklieden overeenkomstig de wetten betreffende vacances annuelles des travailleurs salariés,
de jaarlijkse vakantie van de werknemers, coordonnées le 28 juin 1971.
gecoördineerd op 28 juni 1971.
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-e5838106bfbd8fb683759b34 (cited by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
Artikel 8. Het bedrag van de bijdrage wordt Article 8. Le taux de la cotisation est fixé à :
vastgesteld op :
a) 10,27% van het bedrag van het loon, a) 10,27% du montant du salaire, tel que fixé
vastgesteld zoals in artikel 7, ter à l'article 7, pour financer une partie du
financiering van een deel van het wettelijk pécule de vacances légal
vakantiegeld
b) 0,40% van het bedrag van het loon, b) 0,40% du montant du salaire tel que fixé à
vastgesteld zoals in artikel 7, ter l'article 7, pour financer des missions dans
financiering van opdrachten in het kader le cadre de la gestion de compétences,
van competentiebeheer, loopbaan- soutien de la carrière, insertion et bien-être
begeleiding, instroom, en welzijn op het au travail
werk
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-acf4ef56f163ec57aaf8c09c (cited by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
Artikel 9. De in artikel 8 vastgestelde bedragen Article 9. Les taux fixés à l'article 8 sont majorés
worden met 1,5% vermeerderd voor de de 1,5% pour les employeurs occupant moins de
werkgevers die minder dan twintig werknemers vingt travailleurs.
tewerkstellen.
De bijkomende bijdrage van 1,5% is eveneens La cotisation complémentaire d'1,5% est
verschuldigd door de erkende uitzendkantoren également due par les agences d'intérim agréées
voor de arbeiders die zij ter beschikking stellen van pour les ouvriers qu'elles mettent à la disposition
bouwbedrijven die minder dan twintig werknemers d'entreprises de construction qui occupent moins
tewerkstellen. de vingt travailleurs.
Het aantal tewerkgestelde werknemers wordt Le nombre de travailleurs occupés est fixé de la
bepaald op dezelfde wijze als voorzien in artikel même manière que prévue à l'article 38, § 3, 9°, de
38, § 3,9°, van de wet van 29 juni 1981 houdende la loi du 29 juin 1981 établissant les principes
de algemene beginselen van sociale zekerheid généraux de la sécurité sociale des travailleurs
voor werknemers. salariés.
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-8effa67031887c851425994d (context by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
Artikel 10. Deze cao vervangt de cao van 9 Article 10. La présente CCT remplace la CCT du 9
februari 2012 tot vaststelling van het bedrag van février 2012 fixant le taux de la cotisation au Fonds
de bijdrage aan het Fonds voor Bestaanszekerheid de sécurité d'existence des ouvriers de la
voor de arbeiders van de bouwnijverheid - fbz-fse construction fbz-fse Constructiv (n°
Constructiv (registratienummer: 108938/CO/124). d'enregistrement: 108938/CO/124).
```

### pc124-cao-2016-06-30-constructiv-safety-contribution p-13426106ac224b727c8a9f15 (cited by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
Artikel 11. Deze cao treedt in werking op 1 Article 11. La présente CCT entre en vigueur le
oktober 2016. 1er octobre 2016.
Ze wordt gesloten voor een onbepaalde tijd, met Elle est conclue pour une durée indéterminée,
dien verstande dat ze ten allen tijde in overeen- étant entendu qu'elle peut, en tout temps, être
stemming mag worden gebracht met de bepa- mise en concordance avec les dispositions
lingen van andere door het Paritair Comité voor het d'autres CCT conclues au sein de la Commission
Bouwbedrijf gesloten cao's. paritaire de la Construction.
Mits eenparig akkoord van de partijen mag ze Elle peut être dénoncée de l'accord unanime des
Vaststelling bijdrage Constructiv - CAO - 30/06/2016 - CCT - Fixation de la cotisation à Constructiv - 8
cl
worden opgezegd mits een opzeggingstermijn van parties, moyennant un préavis de six mois, signifié
zes maanden, bij een ter post aangetekende brief par lettre recommandée au Président de la
aan de Voorzitter van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf.
Vaststelling bijdrage Constructiv - CAO - 30/06/2016 - CCT - Fixation de la cotisation à Constructiv - 9
```

### rsz-fbz-table-2026-4 p-538837d561018694f038b57d (context by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
Kwartaal 04/2026 Trimestre 04/2026
Tabel Fondsen voor Bestaanszekerheid
Tableau Fonds de Sécurité d'existence
Nieuw dit kwartaal
Nouveau ce trimestre
Gewijzigde bijdragen
Cotisations modifiées
Vanaf 1/2016 is dit een tweetalig document
A partir de 1/2016 ce document est bilingue
BIJDRAGEN VOOR BESTAANSZEKERHEID | TERUG | VOLGENDE
COTISATIONS DESTINÉES AU FONDS DE SÉCURITÉ D'EXISTENCE | RETOUR | SUIVANT
De RSZ int de werkgeversbijdragen voor fondsen voor bestaanszekerheid.
L'O.N.S.S. perçoit des cotisations patronales destinées aux fonds de sécurité d'existence.
De volgende tabel geeft een overzicht van deze fondsen (toestand op 1 oktober 2026) met vermelding van het kengetal van de werkgeverscategorie.
Le tableau suivant donne un aperçu de ces fonds (situation au 1er octobre 2026) avec mention de l'indice de catégorie des employeurs.
Kolom A bevat de toepasselijke bijdragevoeten of de forfaitaire bedragen voor de arbeiders, kolom B deze voor bedienden. De categorieën met een (1) zijn voor sommige bedienden niet bijdrageplichtig.
La colonne A reprend les taux applicables ou les cotisations forfaitaires pour les ouvriers, la colonne B reprend les taux applicables pour les employés. Les catégories suivies de (1) ne sont pas redevables de cette cotisation pour certains employés.
Categorie | Benaming | Dénomination | onbegrensde lonen
Rémunérations non limitées
A | B
```

### rsz-fbz-table-2026-4 p-f62dfb786e1af6068d8b30cb (cited by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
024,026,044 en 054 | procentuele bijdrage Bouw | cotisation en pourcentage Construction
- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.
- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S.
Aanvullend pensioen | Pension sectorielle | - | 2.31
224,226,244 en 254 | procentuele bijdrage Bouw - Interim | cotisation en pourcentage Construction-Interim
- 20 en meer | - 20 et plus | 13.27 | -
- minder dan 20 | - moins de 20 | 14.77
- Sociaal Fonds Uitzendkrachten | - Fonds social intérimaires | 0
024 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
026 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleur -25 | µ(c) x 353,00 EUR
044 en 054 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
224 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
```

### rsz-fbz-table-2026-4 p-45637ade82040cee111335d9 (context by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
226 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 353,00 EUR
244 en 254 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
002 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | -
012 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers | F.V. / F.F. | S.F./F.S.
210 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | S.F./F.S.
007 | Bank- en beleggingsdiensten | Services bancaires et d'investissement | 0.75 | 0.75
008 | Dienstverlening aan en de ondersteuning van het bedrijfsleven en de zelfstandigen | Prestation de services et de soutine aux entreprises et aux indépendants | 0.1 | 0.1
010,013(1),029, 059 | Sociaal Fonds der Bedienden (S.F.) | Fonds social des Employés (F.S.) | - | 0.23
017 en 417 | Horeca | Horeca
Sectoraal aanvullend pensioen volledige bijdrage | Fonds sectoriel de pension cotisation complète | 1.1000000000000001 | 1.1000000000000001
017, 317 en 417 | Horeca | Horeca
50 en meer werknemers | - 50 travailleurs et plus | 1.45 | 1.45
minder dan 50 werknemers | - moins de 50 travailleurs | 1.4 | 1.4
019 | Zeevisserij | Pêche maritime | 4.7 | S.F. / F.S.
022 | Franstalige en Duitstalige welzijns- en gezondheidssector (kinderopvang) | Secteur francophone et germanophone de l'aide sociale et des soins de santé (accueil de l'enfance) | 0.15 | 0.15
122 en 322 | Vlaamse welzijns- en gezondheidssector | Aide sociale et soins de santé de la Communauté flamande | 0.1 | 0.1
```

### rsz-fbz-table-2027-1 p-dfed7e1544efde0d449a6201 (context by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
Kwartaal 01/2027 Trimestre 01/2027
Tabel Fondsen voor Bestaanszekerheid
Tableau Fonds de Sécurité d'existence
Nieuw dit kwartaal
Nouveau ce trimestre
Gewijzigde bijdragen
Cotisations modifiées
Vanaf 1/2016 is dit een tweetalig document
A partir de 1/2016 ce document est bilingue
BIJDRAGEN VOOR BESTAANSZEKERHEID | TERUG | VOLGENDE
COTISATIONS DESTINÉES AU FONDS DE SÉCURITÉ D'EXISTENCE | RETOUR | SUIVANT
De RSZ int de werkgeversbijdragen voor fondsen voor bestaanszekerheid.
L'O.N.S.S. perçoit des cotisations patronales destinées aux fonds de sécurité d'existence.
De volgende tabel geeft een overzicht van deze fondsen (toestand op 1 januari 2027) met vermelding van het kengetal van de werkgeverscategorie.
Le tableau suivant donne un aperçu de ces fonds (situation au 1er janvier 2027) avec mention de l'indice de catégorie des employeurs.
Kolom A bevat de toepasselijke bijdragevoeten of de forfaitaire bedragen voor de arbeiders, kolom B deze voor bedienden. De categorieën met een (1) zijn voor sommige bedienden niet bijdrageplichtig.
La colonne A reprend les taux applicables ou les cotisations forfaitaires pour les ouvriers, la colonne B reprend les taux applicables pour les employés. Les catégories suivies de (1) ne sont pas redevables de cette cotisation pour certains employés.
Categorie | Benaming | Dénomination | onbegrensde lonen
Rémunérations non limitées
A | B
```

### rsz-fbz-table-2027-1 p-38f4bc3f882cf86bc8b4c4f1 (cited by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
024,026,044 en 054 | procentuele bijdrage Bouw | cotisation en pourcentage Construction
- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.
- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S.
Aanvullend pensioen | Pension sectorielle | - | 2.31
224,226,244 en 254 | procentuele bijdrage Bouw - Interim | cotisation en pourcentage Construction-Interim
- 20 en meer | - 20 et plus | 13.27 | -
- minder dan 20 | - moins de 20 | 14.77
- Sociaal Fonds Uitzendkrachten | - Fonds social intérimaires | 0
024 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 384,00 EUR
026 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleur -25 | µ(c) x 353,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 293,00 EUR
044 en 054 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 373,00 EUR
```

### rsz-fbz-table-2027-1 p-344628f79df41f2dd359507d (context by lk-332f1873-a5e5-436c-a591-c294e7148184)

```text
224 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
226 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 353,00 EUR
244 en 254 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
002 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | -
012 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers | F.V. / F.F. | S.F./F.S.
210 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | S.F./F.S.
007 | Bank- en beleggingsdiensten | Services bancaires et d'investissement | 0.75 | 0.75
008 | Dienstverlening aan en de ondersteuning van het bedrijfsleven en de zelfstandigen | Prestation de services et de soutine aux entreprises et aux indépendants | 0.1 | 0.1
010,013(1),029, 059 | Sociaal Fonds der Bedienden (S.F.) | Fonds social des Employés (F.S.) | - | 0.23
017 en 417 | Horeca | Horeca
Sectoraal aanvullend pensioen volledige bijdrage | Fonds sectoriel de pension cotisation complète | 1.1000000000000001 | 1.1000000000000001
017, 317 en 417 | Horeca | Horeca
50 en meer werknemers | - 50 travailleurs et plus | 1.45 | 1.45
minder dan 50 werknemers | - moins de 50 travailleurs | 1.4 | 1.4
```

### pc124-cao-2014-06-12-travel-costs p-9c0feb78f18b845b6f432a69 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
ondertekenende partijen van deze overeenkomst, signataires de la présente convention, est déposé au
wordt neergelegd op de griffie van- de administratie greffe de l'administration des relations collectives de
van de collectieve arbeidsbetrekkingen van de travail du Service Public Fédéral Emploi, Travail et
Federale Overheidsdienst Werkgelegenheid, Arbeid Concertation sociale.
en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, auto- transport (train, autobus, véhicule personnel, etc.)
bus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden voor calculée séparément pour le trajet pour lequel
het traject dat de arbeider per trein aflegt (barema A) l'ouvrier utilise le train (barème A) et pour le trajet
en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement —2
```

### pc124-cao-2014-06-12-travel-costs p-bec3c5dc9ce277027d7cfd9f (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle
per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité
de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres
werkelijk afgelegde kilometers. réellement parcourus.
Voor de arbeiders die zich met de trein verplaatsen Pour les ouvriers qui se déplacent en train, le mon-
is het dagbedrag van de mobiliteitsvergoeding gelijk tant journalier de l'indemnité de mobilité est égal à
aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-
kilometers vermeld op de treinkaart of op de website tionné sur la carte-train ou sur le site web de la
van de NMBS. SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant de l'indemnité de
basisbedrag van de mobiliteitsvergoeding vastge- mobilité varie en fonction de la distance totale réelle-
steld in functie van de werkelijke totale afstand die ment parcourue par jour, conformément au tableau
per dag wordt afgelegd, overeenkomstig de hieron- ci-après. Le montant journalier de l'indemnité de mo-
der vermelde tabel. Het per dag verschuldigde be- bilité est obtenu en multipliant le montant de base
drag van de mobiliteitsvergoeding wordt bekomen par le nombre total de kilomètres réellement
door het basisbedrag te vermenigvuldigen met het parcourus.
totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
```

### pc124-cao-2014-06-12-travel-costs p-b1a9757e52a3e8c61431a4ed (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
per dag courue par jour
0 tot 59 km € 0,0516 0 à 59 km € 0,0516
60 tot 77 km € 0,0563 60 à 77 km € 0,0563
78 tot 103 km € 0,0583 78 à 103 km € 0,0583
104 tot 129 km € 0,0603 104 à 129 km € 0,0603
130 tot 155 km € 0,0644 130 à 155 km € 0,0644
156 tot 207 km € 0,0682 156 à 207 km € 0,0682
208 tot 259 km € 0,0703 208 à 259 km € 0,0703
260 km en meer € 0,0723 260 km et plus € 0,0723
De arbeider die personeel naar en van de L'ouvrier qui conduit du personnel jusqu'au et du lieu
werkplaats vervoert, buiten de werkuren met een de travail, en dehors des heures de travail, avec un
voertuig ter beschikking gesteld door de werkgever, véhicule mis à disposition par l'employeur, a droit, eu
'haeft, gelet op de afstanden die moeten worden égard aux distances à parcourir et aux frais particu-
afgelegd en de bijzondere onkosten eigen aan de liers exposés pour compte de l'employeur, à une in-
werkgever, recht ten titel van forfaitaire compensatie demnité corrigée de mobilité à titre de compensation
op een gecorrigeerde mobiliteitsvergoeding. Deze is forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre
gelijk aan € 0,1316 per werkelijk afgelegde kilometer réellement parcouru dès le premier kilomètre. Les
vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-
onkostenvergoedingen die minstens gelijkwaardig lents, restent d'application.
zijn blijven van kracht.
```

### pc124-cao-2014-06-12-travel-costs p-c31e6888f673350d891241db (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse
twee chauffeurs. 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling vervoert conduit du personnel jusqu'au lieu de travail et/ou
en/of terug met een voertuig van de werkgever, retour avec un véhicule de l'employeur reçoit
ontvangt de mobiliteitsvergoeding chauffeur voor de l'indemnité de mobilité "chauffeur" pour le trajet
volledige rit, dus ook voor het traject dat hij alleen complet, donc également pour le trajet qu'il parcourt
rijdt. seul.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dané les frais de déplacement - 3
De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit
de mobiliteitsvergoeding passagier. l'indemnité "passager".
```

### pc124-cao-2014-06-12-travel-costs p-f91e917284f34772f988015d (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de
mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 l'indemnité de mobilité visés aux articles 4 et 5 de la
van deze cao. De fietsvergoeding bedraagt € 0,22 présente CCT. L'indemnité de déplacement à
per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de
5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en
inwerkingtreding van het koninklijk besluit waarbij vigueur de l'arrêté royal par lequel la limite de
het grensbedrag van de mobiliteitsvergoeding,
l'allocation de mobilité prévue par l'AR du 28
bepaald in het KB van 28 november 1969 tot
uitvoering van de wet van 27 juni 1969 tot novembre 1969 pris en exécution de la loi du 27
herziening van de besluitwet van 28 december juin 1969 révisant l'arrêté-loi du 28 décembre 1944
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 6
1944 betreffende de maatschappelijke zekerheid concernant la sécurité sociale des travailleurs, est
der arbeiders, minimaal wordt verhoogd tot € portée au minimum à 0,1579 euro.
0,1579.
Jusqu'à l'entrée en vigueur de l'arrêté royal par
Tot het ogenblik van de inwerkingtreding van het
koninklijk besluit waarbij het grensbedrag van de lequella limite de l'allocation de mobilité prévue par
mobiliteitsvergoeding, bepaald in het KB van 28 l'AR du 28 novembre 1969 portant exécution de la
november 1969 tot uitvoering van de wet van 27 loi du 27 juin 1969 révisant l'arrêté-loi du 28
juni 1969 tot herziening van de besluitwet van 28 décembre 1944 concernant la sécurité sociale des
december 1944 betreffende de maatschappelijke travailleurs, est portée au minimum à 0,1579 euro,
zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:
```

### pc124-cao-2019-09-30-travel p-1e70e0e4e2753fab4c9855d0 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
tot € 0,1579, blijven de volgende bepalingen van
kracht:
1. De arbeider die personeel naar en van de 1. L'ouvrier qui transporte du personnel à
werkplaats vervoert, buiten de werkuren destination et en provenance du lieu de
met een voertuig ter beschikking gesteld travail, en dehors des heures de travail au
door de werkgever, heeft, gelet op de moyen d'un véhicule mis à la disposition
afstanden die moeten worden afgelegd en par l'employeur, a droit à une indemnité de
mobilité corrigée à titre de de
de bijzondere onkosten eigen aan de
compensation forfaitaire, compte tenu des
werkgever, recht ten titel van forfaitaire
distances à parcourir et des dépenses
compensatie op een gecorrigeerde
spéciales propres à l'employeur. Cette
mobiliteitsvergoeding. Deze is gelijk aan €
indemnité s'élève à 0,1316 Euro par
0,1316 per werkelijk afgelegde kilometer
kilomètre effectivement parcouru dès le
vanaf de eerste kilometer. Bestaande
premier kilomètre. Les défraiements
```

### pc124-cao-2019-09-30-travel p-d7fa09f1af2612c418597140 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
onkostenvergoedingen die minstens
existants au moins équivalents restent
gelijkwaardig zijn blijven van kracht.
d'application.
2. Si le temps de déplacement par trajet
2. Indien de reistijd per rit de 2 uur
dépasse 2 heures, il y a deux conducteurs.
overschrijdt, zijn er twee chauffeurs.
3. Le conducteur qui, au nom de l'employeur,
3. 3. De chauffeur die in opdracht van de
transporte du personnel au lieu
werkgever personeel naar de plaats van
d'affectation et lou revient avec un
tewerkstelling vervoert enlof terug met een véhicule de l'employeur, perçoit
voertuig van de werkgever, ontvangt de l'indemnité de mobilité du conducteur pour
mobiliteitsvergoeding chauffeur voor de l'ensemble du trajet, y compris le trajet qu'il
volledige rit, dus ook voor het traject dat hij effectue seul.
alleen rijdt.
Tegemoetkoming in de reiskosten CAO 30/09/2019 - CCT -Intervention dans les frais de déplacement - 7
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-82f062b942a2ee055a68b900 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Tekst
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-36155f2ea8f1a982378f3444 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Artikel 1. In artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gewijzigd bij de koninklijke besluiten van 19 juli 1995 en 13 februari 2009, worden de woorden "0,1316 euro" vervangen door de woorden "0,1579 euro".
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-25408edea8ff105577f955e5 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-47e28ac1dd737b6defdb2df2 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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
Dossiernummer : 2020032612
Naar boven
Naar boven
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-16f7f6eeb8ab2ca0a992744a (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Titel
2020201745
26 MAART 2020. - Koninklijk besluit tot wijziging van artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 6 april 2020
Nummer: 2020201745
bladzijde: 24668
Dossiernummer: 2020-03-26/12
Inwerkingtreding : 1 mei 2020
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-dd572bba56aa298adc8336a8 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Inhoudstafel
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-1fe001d779309b2ab134adfd (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### pc124-cao-2016-02-11-travel-baremas p-bc54708bb6529720269343e3 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
249 95,70 17,5047 32,7684 289 108,90 20,8947 38,0324
250 95,70 17,5750 32,9000 290 108,90 20,9670 38,1640
251 95,70 17,6453 33,0316 291 108,90 21,0393 38,2956
252 95,70 17,7156 33,1632 292 108,90 21,1116 38,4272
253 96,75 17,7859 33,2948 293 108,90 21,1839 38,5588
254 97,80 17,8562 33,4264 294 108,90 21,2562 38,6904
255 97,80 17,9265 33,5580 295 108,90 21,3285 38,8220
256 97,80 17,9968 33,6896 296 108,90 21,4008 38,9536
257 97,80 18,0671 33,8212 297 108,90 21,4731 39,0852
258 97,80 18,1374 33,9528 298 108,90 21,5454 39,2168
259 99,00 18,2077 34,0844 299 108,90 21,6177 39,3484
260 100,20 18,7980 34,2160 300 108,90 21,6900 39,4800
261 101,25 18,8703 34,3476 301 108,90 21,7623 39,6116
262 102,30 18,9426 34,4792 302 108,90 21,8346 39,7432
263 102,30 19,0149 34,6108 303 108,90 21,9069 39,8748
264 102,30 19,0872 34,7424 304 108,90 21,9792 40,0064
265 102,30 19,1595 34,8740 305 108,90 22,0515 40,1380
266 102,30 19,2318 35,0056 306 108,90 22,1238 40,2696
267 102,30 19,3041 35,1372 307 108,90 22,1961 40,4012
268 102,30 19,3764 35,2688 308 108,90 22,2684 40,5328
```

### pc124-cao-2016-02-11-travel-baremas p-2a03dae56bd7061af2337cd9 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
269 103,35 19,4487 35,4004 309 108,90 22,3407 40,6644
270 104,40 19,5210 35,5320 310 108,90 22,4130 40,7960
271 104,40 19,5933 35,6636 311 108,90 22,4853 40,9276
272 104,40 19,6656 35,7952 312 108,90 22,5576 41,0592
273 104,40 19,7379 35,9268 313 108,90 22,6299 41,1908
274 104,40 19,8102 36,0584 314 108,90 22,7022 41,3224
275 105,60 19,8825 36,1900 315 108,90 22,7745 41,4540
276 106,80 19,9548 36,3216 316 108,90 22,8468 41,5856
277 106,80 20,0271 36,4532 317 108,90 22,9191 41,7172
278 106,80 20,0994 36,5848 318 108,90 22,9914 41,8488
279 106,80 20,1717 36,7164 319 108,90 23,0637 41,9804
280 106,80 20,2440 36,8480 320 108,90 23,1360 42,1120
Afstand dagelijkse Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsin in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale Bedrag per totale Bedrag per
Passagier Bestuurder Passagier Bestuurder
afstand per week afstand per week
dag dag
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT - tnterventien frais de déplacement - 8
```

### pc124-cao-2016-02-11-travel-baremas p-86d305abe093f1e32819176b (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.02.2016)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
Montant par Montant par
totale réelle Passager Chauffeur totale réelle Passager Chauffeur
semaine semaine
par jour par jour
321 108,90 23,2083 42,2436 336 108,90 24,2928 44,2176
322 108,90 23,2806 42,3752 337 108,90 24,3651 44,3492
323 108,90 23,3529 42,5068 338 108,90 24,4374 44,4808
324 108,90 23,4252 42,6384 339 108,90 24,5097 44,6124
325 108,90 23,4975 42,7700 340 108,90 24,5820 44,7440
326 108,90 23,5698 42,9016 341 108,90 24,6543 44,8756
327 108,90 23,6421 43,0332 342 108,90 24,7266 45,0072
328 108,90 23,7144 43,1648 343 108,90 24,7989 45,1388
329 108,90 23,7867 43,2964 344 108,90 24,8712 45,2704
330 108,90 23,8590 43,4280 345 108,90 24,9435 45,4020
```

### pc124-cao-2016-02-11-travel-baremas p-e24172c63dd45c4a7977409e (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 1. Deze cao is van toepassing op de werk- Article 1er• La présente convention collective de tra-
gevers van de ondernemingen die ressorteren onder vail s'applique aux employeurs des entreprises res-
het Paritair Comité voor het Bouwbedrijf en op de ar- sortissant à la Commission paritaire de la Construc-
beiders die zij tewerkstellen. tion et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les ouvrières
arbeidsters tewerkgesteld krachtens een arbeids- occupés en vertu d'un contrat de travail d'ouvrier, vi-
overeenkomst voor werklieden, bedoeld in artikel 2 sé à l'article 2 de la loi du 3 juillet 1978 relative aux
van de wet van 3 juli 1978 betreffende de contrats de travail.
arbeidsovereenkomsten.
```

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
7 13,35 0,6090 45 39,60 3,9150
8 14,25 0,6960 46 41,40 4,0020
9 15,00 0,7830 47 41,40 4,0890
10 15,60 0,8700 48 41,40 4,1760
11 16,50 0,9570 49 43,50 4,2630
12 17,10 1,0440 50 43,50 4,3500
13 18,00 1,1310 51 43,50 4,4370
14 18,60 1,2180 52 44,70 4,5240
15 19,50 1,3050 53 44,70 4,6110
16 20,40 1,3920 54 44,70 4,6980
17 21,00 1,4790 55 45,90 4,7850
18 21,90 1,5660 56 . 45,90 4,8720
19 22,50 1,6530 57 45,90 4,9590
20 23,40 1,7400 58 47,40 5,0460
21 24,00 1,8270 59 47,40 5,1330
22 24,90 1,9140 60 47,40 5,2200
23 25,50 2,0010 61 49,20 5,3070
24 26,40 2,0880 62 49,20 5,3940
25 27,00 2,1750 63 49,20 5,4810
26 27,90 2,2620 64 49,20 5,5680
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-d40e8a15300180b0b00efc1b (cited by lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
N°: 200905/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 2 juli 2026 du 2 juillet 2026
Vaststelling van het Fixation du montant trimestriel de
kwartaalbedrag van de forfaitaire la cotisation forfaitaire due au
bijdrage aan het fonds voor fonds de sécurité d’existence
bestaanszekerheid Constructiv Constructiv
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-a356c9a92c141a3ac4a71af0 (cited by lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail est applicable aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen, alsook op de occupent, ainsi qu'aux agences d'intérim pour
uitzendkantoren voor de arbeiders die zij ter les ouvriers qu’elles mettent à la disposition des
beschikking stellen van de werkgevers die onder employeurs qui ressortissent à la Commission
het Paritair Comité voor het Bouwbedrijf paritaire de la Construction.
ressorteren.
Onder “arbeiders’ wordt verstaan de arbeiders L'on entend par "ouvriers", les ouvriers et les
en de arbeidsters. ouvrières.
Ze stelt, in uitvoering van artikel 4 van de Elle fixe, en exécution de l’article 4 de la
collectieve arbeidsovereenkomst van 3 juni convention collective de travail du 3 juin 2004
2004 tôt vaststelling van de forfaitaire bijdrage fixant la cotisation forfaitaire due au fonds de
aan het fonds voor bestaanszekerheid Con­ sécurité d'existence Constructiv (numéro
structiv (registratienummer: 72150/CO/124), d’enregistrement: 72150/CO/124), le montant
het kwartaalbedrag vast van de forfaitaire trimestriel de la cotisation forfaitaire pour le 4ième
bijdrage voor het 4e kwartaal van 2026. trimestre de 2026.
Hoofdstuk 2 - Vaststelling bedrag Chapitre 2 - Fixation du taux de la
forfaitaire bijdrage cotisation forfaitaire
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-9ff6ca824a03ef8812c10586 (cited by lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 2. Het kwartaalbedrag van de forfaitaire Article 2. Le montant trimestriel de la cotisation
bijdrage is voor het 4e kwartaal van 2026 forfaitaire pour le 4ième trimestre de 2026 est fixé
vastgesteld op: à:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
644,00 633,00 633,00 553,00
4e kwartaal 2026 4ième trimestre 2026
EUR EUR EUR EUR
Forfaitaire bijdrage trim 4 2026- CAO - 02.07.2026 - CCT - Cotisation forfaitaire trim. 4 2026 -1
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-10a9a851e82505ae44d8c3c3 (cited by lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 3. In afwijking op artikel 2 gelden de Article 3. Par dérogation à l'article 2, les
volgende bedragen voor de arbeiders die na 30 montants suivants sont d'application pour les
juni 2007 in dienst getreden zijn en die op het ouvriers engagés après le 30 juin 2007 et qui, au
ogenblik van de eerste indiensttreding bij de moment du premier engagement chez
betrokken werkgever de leeftijd van 25 jaar nog l'employeur concerné, n'ont pas encore atteint
niet hebben bereikt: l'âge de 25 ans:
Categorie A B C D Catégorie
Kengetal-bouw 024 / 224 054 / 254 044 / 244 026 / 226 Indice-construction
444,00 433,00 433,00 353,00
4e kwartaal 2026 4ième trimestre 2026
EUR EUR EUR EUR
De bedragen vermeld in dit artikel zijn enkel van Les montants mentionnés au présent article
toepassing in het kwartaal van de eerste sont uniquement d'application pour le trimestre
indiensttreding bij de betrokken werkgever en de du premier engagement chez l'employeur
daaropvolgende 7 kwartalen. Daarna gelden de concerné et les 7 trimestres qui suivent. Ensuite
bedragen vermeld in artikel 2. les montants mentionnés à l'article 2 sont
d'application.
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-07-02-constructiv-quarterly-contribution p-6068a94df33a27ffa5b1bbd4 (cited by lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d)

```text
Artikel 4. Deze collectieve arbeidsovereen- Article 4. La présente convention collective de
komst is gesloten voor een bepaalde duur. Ze travail est conclue pour une durée déterminée.
treedt in werking op 1 oktober 2026 en houdt op Elle entre en vigueur le 1er octobre 2026 et expire
van kracht te zijn op 31 december 2026. Le 31 décembre 2026.
Forfaitaire bijdrage trim 4 2026- CAO - 02.07.2026 - CCT - Cotisation forfaitaire trim. 4 2026 - 2
```

### rsz-royal-decree-1969 p-507ce632e278c8bd3e3a9d41 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
b) zowel het loon als de vergoeding voor de overdracht of het in licentie geven van de rechten zijn op een marktconforme manier vastgesteld. De werkgever houdt de bewijstukken van de verschillende beoordelingselementen ter beschikking van de Rijksdienst voor sociale zekerheid;
c) het bedrag van de vergoeding wordt vermeld in de kwartaalaangifte aan de Rijksdienst voor Sociale Zekerheid van het kwartaal waarin de vergoeding wordt toegekend.
[26 De aldus toegekende vergoeding wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt]26 verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, [26 ...]26 behalve indien aan volgende voorwaarden cumulatief is voldaan:
- de werkgever heeft voor deze werknemer deze vergoeding als roerende inkomsten, bedoeld in artikel 17, § 1, 5°, van het WIB 92, aangegeven in de personenbelasting voor het belastbaar tijdperk 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie;
- het bedrag van de vergoeding is beperkt tot het kleinste van volgende bedragen voor het jaar 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie:
o het bedrag in de personenbelasting als roerende inkomsten bedoeld in artikel 17, § 1, 5°, WIB 92, aangegeven;
o het verschil tussen de vergoeding die bij de fiscus en de vergoeding die bij de RSZ werd aangegeven als tegenprestatie voor de geleverde arbeid verricht in uitvoering van de arbeidsovereenkomst;
- de werkgever geeft voor eind 2023 het om te zetten bedrag bij de RSZ aan en legt op verzoek het bewijs van het omgezette bedrag voor;]24
[25 27° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024;]25
[29 28° de prijzen toegekend door de organisatoren van sportwedstrijden aan betaalde sportbeoefenaars wegens het behalen van een bepaald individueel resultaat, voor zover volgende voorwaarden vervuld zijn:
a) het recht op de prijzen wordt uitsluitend door de organisator van de sportwedstrijd toegekend;
b) de organisator draagt de volledige financiële last van de prijzen;
c) het bedrag en de verdeling van de prijzen in functie van het resultaat van een individuele prestatie van een sportbeoefenaar worden vóór de aanvang van de wedstrijd door de organisator vastgelegd;
d) de prijs wordt rechtstreeks aan de individuele sportbeoefenaar betaald door de organisator van de sportwedstrijd, hetzij door een vereniging zonder winstuitkeringsdoel die de organisatie, de promotie en/of de verspreiding van sport tot doel heeft en enkel als tussenpersoon optreedt tussen de organisator en de sporter voor het uitkeren van de prijs.
Het vorige lid is eveneens van toepassing indien de individuele sportbeoefenaar de prijzen nadien deelt met ploeggenoten of medewerkers van zijn ploeg.
De prijs wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien hij werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]29
[33 29° de netto-vergoedingen voor de 240 overuren die gepresteerd zijn in toepassing van artikel 25bis van de Arbeidswet van 16 maart 1971 en voor 360 overuren die gepresteerd zijn in toepassing van artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken.
Het aantal overuren bedoeld in artikel 31, eerste lid, van voornoemde wet van 16 november 2015 waarvoor een vrijstelling wordt verleend in toepassing van artikel 14, § 3bis, van voornoemde wet van 27 juni 1969, wordt in mindering gebracht van het aantal overuren waarvoor bij toepassing van het eerste lid een vrijstelling kan worden verleend.
In afwijking van het eerste lid moeten de overuren gepresteerd tussen 1 januari 2026 en 31 maart 2026 in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 in mindering worden gebracht van het aantal in 2026 vrijgestelde overuren bedoeld in het eerste lid.]33
----------
```

### rsz-royal-decree-1969 p-8363fba96cb38cd32bd592c3 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
(1)<KB 2009-02-13/35, art. 1, 142; Inwerkingtreding : 01-01-2009>
(2)<KB 2010-02-03/11, art. 1, 146; Inwerkingtreding : 01-01-2010>
(3)<KB 2010-06-17/11, art. 1, 148; Inwerkingtreding : 01-01-2010>
(4)<KB 2013-09-24/02, art. 1, 160; Inwerkingtreding : 01-10-2013>
(5)<KB 2013-12-21/30, art. 1, 167; Inwerkingtreding : 01-10-2013>
(6)<KB 2013-12-21/30, art. 2, 167; Inwerkingtreding : 01-10-2013>
(7)<KB 2018-01-09/11, art. 1, 196; Inwerkingtreding : 01-01-2018>
(8)<KB 2018-02-07/06, art. 1, 197; Inwerkingtreding : 01-01-2017>
(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>
(10)<KB 2018-11-16/04, art. 1, 202; Inwerkingtreding : 01-01-2018>
(11)<KB 2018-12-12/05, art. 1, 203; Inwerkingtreding : 01-01-2019>
(12)<KB 2019-05-02/05, art. 1, 205; Inwerkingtreding : 01-03-2019>
(13)<KB 2020-03-26/12, art. 1, 210; Inwerkingtreding : 01-05-2020>
(14)<KB 2020-05-20/10, art. 1, 211; Inwerkingtreding : 01-03-2020>
(15)<KB 2020-06-05/12, art. 1, 212; Inwerkingtreding : 01-04-2020; Opheffing : 30-06-2020>
(16)<KB 2020-12-22/17, art. 1, 216; Inwerkingtreding : 01-11-2020>
(17)<KB 2020-12-28/04, art. 3, 217; Inwerkingtreding : 01-10-2020; Opheffing : 31-03-2021>
(18)<KB 2021-05-18/06, art. 1, 218; Inwerkingtreding : 01-04-2021; Opheffing : 30-06-2021>
(19)<KB 2021-08-14/11, art. 1, 220; Inwerkingtreding : 01-07-2021; Opheffing : 30-09-2021>
(20)<KB 2022-01-23/01, art. 1, 227; Inwerkingtreding : 01-07-2021>
```

### rsz-royal-decree-1969 p-99e3eef37f1c437e07ceb8fe (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
(21)<KB 2022-02-14/05, art. 2, 228; Inwerkingtreding : 01-01-2022>
(22)<KB 2022-03-17/08, art. 1, 229; Inwerkingtreding : 01-01-2022>
(23)<W 2022-07-20/13, art. 2, 232; Inwerkingtreding : 18-08-2022>
(24)<KB 2023-04-07/03, art. 1, 238; Inwerkingtreding : 01-01-2023>
(25)<KB 2023-09-15/03, art. 1, 240; Inwerkingtreding : 01-07-2023>
(26)<KB 2023-09-27/02, art. 1, 241; Inwerkingtreding : 01-01-2023>
(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>
(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>
(29)<KB 2024-04-09/10, art. 1, 250; Inwerkingtreding : 29-04-2024>
(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>
(31)<KB 2025-10-19/03, art. 1, 255; Inwerkingtreding : 01-12-2024>
(32)<KB 2026-01-14/07, art. 1, 257; Inwerkingtreding : 01-10-2025>
(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>
```

### mobility-allowance-ceiling-royal-decree-2024-05-18 p-3cfbc45a1e08d586aceed233 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Tekst
```

### mobility-allowance-ceiling-royal-decree-2024-05-18 p-f9026296f8b076aa2f7d0156 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Artikel 1. In artikel 19, § 2, 4°, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, ingevoegd bij het koninklijk besluit van 19 juli 1995 en laatstelijk gewijzigd bij het koninklijk besluit van 26 maart 2020, worden de woorden "0,1579 euro" vervangen door de woorden "0,1929 euro".
```

### mobility-allowance-ceiling-royal-decree-2024-05-18 p-58b764b375e2e19f25a5dbee (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### rsz-royal-decree-1969 p-6af628efe49e0bbd53dfb359 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Art. 18.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
HOOFDSTUK II. - Berekening van de bijdragen.
Afdeling I. - Algemene regeling.
```

### rsz-royal-decree-1969 p-52573a8ddf3aefc1ef19bf42 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b; excerpt; retrieve the complete passage with source.passages)

```text
[... 5233 characters before]
, ingevoegd bij de programmawet van 27 december 2021, zoals die gelden op 1 januari 2022]22;
[Wordt gelijkgesteld met een terugbetaling van de kosten, in de zin van het eerste lid, de mobiliteitsvergoeding die wordt betaald aan de werknemers bij toepassing van een forfaitaire regeling van terugbetaling van verplaatsingskosten, in gebruik in bedrijfstakken waar de werkplaats niet vast bepaald is, in zoverre volgende voorwaarden vervuld zijn :
a) de forfaitaire regeling van terugbetaling moet zijn ingesteld voor 1 januari 1980 zijn toegepast zonder onderbreking;
(NOTA : het arrest nr. 103.050, uitgesproken door de Raad van State op 31 januari 2002 (VIIde Kamer) vernietigt het a) van het onderhavig besluit, zie B.S. 11-04-2002, p. 14916)
b) de forfaitaire regeling van terugbetaling en die vergoedingen die zij vaststelt moeten worden omschreven bij collectieve arbeidsovereenkomsten, gesloten in de schoot van een paritair orgaan en algemeen verbindend verklaard bij koninklijk besluit. [23 Indien de werkgever niet valt onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeids-overeenkomsten, dan moet de toekenning geregeld worden, naargelang het geval, door een protocolakkoord afgesloten op het niveau van het bevoegde Onderhandelingscomité of door de regeling vastgesteld door het paritair comité bedoeld hetzij in arti-kel 30 hetzij in artikel 31 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven]23;
c) het bedrag van de vergoeding mag de som van [30 0,1929 euro]30 per kilometer afstand tussen de woonplaats en de werkplaats, te berekenen op de afstand heen en terug, niet overschrijden;] <KB 1995-07-19/32, art. 1, 063; Inwerkingtreding : 01-07-1992> <KB 2000-07-20/68, art. 1, 095; Inwerkingtreding : 01-01-2002> <KB 2006-09-27/34, art. 1, 132; Inwerkingtreding : 01-01-2004>
```

### rsz-royal-decree-1969 p-4df1edfe35f129b667a03ebb (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
[10 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
5° de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding;
6° de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen of om te zorgen voor kost en inwoning, wanneer de werknemer ver van zijn woning tewerkgesteld is;
7° de bedragen die aan de werknemers worden toegekend wegens hun aansluiting bij een vakorganisatie ten belope van het bedrag door de Minister van Sociale Voorzorg bepaald;
8° [de voordelen die door een Fonds voor bestaanszekerheid aan de werknemers worden toegekend in de vorm van zegels en die bepaald zijn bij regelingen welke vóór 1 januari 1970 werden ingevoerd;] <KB 24-10-1973, art. 1>
[9° de vergoedingen voor het toezicht in het kleuter- en lager onderwijs of voor de begeleiding van leerlingen in het leerlingenvervoer, toegekend aan leden van het onderwijzend of ander personeel die het bedoelde toezicht of de begeleiding bij wijze van bijkomende prestatie verrichten;] <KB 1985-08-12/42, art. 1, 008>
[10° de vergoeding voor de periode van arbeidsongeschiktheid met gewaarborgd loon tweede week, alsook de vergoeding verschuldigd voor de periode van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis of nr. 13bis en de gelijkaardige voordelen betaald door een bestuur aangesloten bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[11° het verschaffen van eetmalen beneden de kostprijs in het bedrijfsrestaurant;] <KB 1987-12-11/49, art. 1, 021; volgens art. 3 : " Dit besluit treedt in werking op 1 januari 1988 behoudens voor de werkgevers en werknemers die gebonden zijn door een collectieve arbeidsovereenkomst waarin een maaltijdcheque ten voordele van de werknemers is voorzien. In dit geval zijn de bepalingen van dit besluit van toepassing bij het verstrijken van bedoelde collectieve arbeidsovereenkomst en uiterlijk op 1 januari 1989. ">
[12° het forfaitair loon gelijk aan de werkloosheidsuitkering vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor Bestaanszekerheid voor de Arbeiders van de Bouwnijverheid wordt uitbetaald voor de dagen inhaalrust bouwbedrijf, met een maximum van 12 dagen per kalenderjaar;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[13° de vergoeding overeenstemmend met het loon voor de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
14° [de volgende geschenken :
a) de geschenken in natura, in speciën of in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;
b) de geschenken in speciën of in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;
c) de geschenken in speciën of in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;
d) de geschenken in natura, in speciën of in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt.
De in voorgaande lid bedoelde geschenkcheques mogen enkel worden ingeruild bij de ondernemingen die vooraf een akkoord hebben gesloten met de emittenten van die betaalbons, moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speciën worden uitbetaald;] <KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007>
[14 De geldigheidsduur van de geschenkcheques, die in maart, april, mei en juni 2020 aflopen, wordt met 6 maanden verlengd. De minister bevoegd voor Sociale Zaken kan bij ministerieel besluit, na advies van de Nationale Arbeidsraad, een periode van meer dan 6 maanden vaststellen;]14
[16 De geldigheidsduur van de geschenkcheques, die in de periode van 1 november 2020 tot en met 31 maart 2021 aflopen, wordt met 6 maanden verlengd.]16
[15° het voordeel bedoeld in artikel 38, § 3quater, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;] <KB 1996-12-20/31, art. 1, 067; Inwerkingtreding : 01-01-1997>
```

### rsz-royal-decree-1969 p-d34f6e5d72c90a30c98b5148 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19bis.[1 § 1. Het voordeel toegekend onder de vorm van een maaltijdcheque wordt als loon beschouwd.
Indien een maaltijdcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet toepasselijk. § 2 is echter wel toepasselijk op maaltijdcheques die worden verleend ter vervanging of ter omzetting van ecocheques die niet bijdrageplichtig voor de sociale zekerheid zijn.
Onverminderd § 2 worden de maaltijdcheques voor dagen waarvoor de werknemer het voordeel van artikel 19, § 2, 11° geniet, als loon beschouwd, tenzij die maaltijdcheques integraal worden aangewend om dat voordeel te verwerven.
Een maaltijdcheque mag niet gecumuleerd worden met een onkostenvergoeding voor een zelfde maaltijd voor dezelfde dag.
§ 2. Opdat zij niet als loon worden beschouwd, moeten elektronische maaltijdcheques terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de maaltijdcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de maaltijdcheque mag niet hoger zijn dan dat toegekend bij collectieve arbeidsovereenkomst in dezelfde onderneming, die de hoogste nominale waarde van de maaltijdcheque bepaalt.
Al de maaltijdcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° het aantal toegekende maaltijdcheques moet gelijk zijn aan het aantal dagen waarop de werknemer normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust verricht. Ondernemingen waarin gelijktijdig, hetzij voor prestaties van voltijdse werknemers, hetzij voor prestaties van deeltijdse werknemers, hetzij voor beide, verschillende arbeidsregelingen van toepassing zijn en die inzake meerprestaties verplicht zijn om artikel 26bis van de arbeidswet van 16 maart 1971 toe te passen, kunnen dit aantal dagen berekenen door het aantal uren normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust die de werknemer tijdens het kwartaal heeft gepresteerd, te delen door het normale aantal uren per dag van de maatpersoon. Indien deze bewerking een decimaal getal oplevert, wordt het afgerond op de hogere eenheid. Indien het aldus verkregen getal groter is dan het maximum aantal werkbare dagen van de maatpersoon in het kwartaal, wordt het tot dit laatste beperkt. Ondernemingen die deze berekeningswijze willen toepassen moeten dat vaststellen bij collectieve arbeidsovereenkomst of, voor de ondernemingen die noch een ondernemingsraad noch een comité voor preventie en bescherming op het werk noch een syndicale delegatie hebben opgericht, in het arbeidsreglement; deze collectieve arbeidsovereenkomst of dit arbeidsreglement bepaalt tevens het normale aantal uren per dag van de maatpersoon en de wijze waarop het maximum aantal werkbare dagen van de maatpersoon in het kwartaal wordt berekend.
De elektronische maaltijdcheques worden iedere maand, in één of meer keren, gecrediteerd op de maaltijdchequerekening van de werknemer in functie van het aantal dagen van die maand waarop de werknemer vermoedelijk prestaties zal verrichten, zoals bedoeld in het voorgaand lid. De elektronische maaltijdcheques worden geacht te zijn toegekend aan de werknemer op het moment waarop diens maaltijdchequerekening wordt gecrediteerd. Uiterlijk de laatste dag van de eerste maand die volgt op het kwartaal wordt het aantal cheques in overeenstemming gebracht met het aantal dagen waarop de werknemer tijdens het kwartaal prestaties heeft verricht zoals bepaald in het voorgaande lid.
De maaltijdchequerekening is een databank waarop voor een werknemer een aantal elektronische maaltijdcheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [8 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco-, en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]8.
De maaltijdcheques die het aantal dagen normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust van de werknemer overschrijden worden als loon beschouwd; indien de werknemer minder cheques ontvangt dan het totaal van deze dagen, wordt het bedrag van de werkgeverstussenkomst in de te weinig ontvangen cheques als loon beschouwd. De vaststelling van het aantal maaltijdcheques dat te veel of te weinig werd toegekend, gebeurt op basis van de toestand bij het verstrijken van de eerste maand die volgt op het kwartaal waarop de maaltijdcheques betrekking hebben;
3° de maaltijdcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal maaltijdcheques, brutobedrag van de maaltijdcheques verminderd met het persoonlijk aandeel van de werknemer) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Al de maaltijdcheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouw
[... 2747 more characters]
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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
Inhoudstafel van 7 oktober 2020
Numac : 2020042670
2020042670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### pc124-cao-2014-06-12-travel-costs p-190af72816ebb5acbf75e08b (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 8. Het betalen van de mobiliteitsvergoeding Article 8. Le paiement de l'indemnité de mobilité a
gebeurt tezelfdertijd ais de terugbetaling van de prijs lieu en même temps que le remboursement des frais
van de reiskosten, die op die wijze wordt aangevuld. de déplacement, celui-ci étant ainsi complété.
```

### pc124-cao-2014-06-12-travel-costs p-aafdf4872ab8939051bf44ca (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. Dit écrit à l'ouvrier. Ce détail doit être délivré
detail moet voor de eerste maal maandelijks mensuellement pour la première fois pour
afgegeven worden voor juli 2014. juillet 2014.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van deze appliqué par l'employeur conformément à l'article 3
cao, en het toegekende bedrag. Het wordt samen de la présente CCT et le montant octroyé. Le détail
met de loonfiche afgegeven. est délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale afvaardiging L'ouvrier individuellement ou la délégation syndicale
collectief kunnen de werkgever vrijstellen van deze collectivement peuvent dispenser l'employeur de
verplichting. Daar waar op het niveau van de cette obligation. Là où il existe des accords au
onderneming akkoorden bestaan (individueel of niveau de l'entreprise (individuellement ou
collectief), worden ze herbevestigd of wordt er een collectivement), ceux-ci sont reconfirmés ou un
nieuw akkoord gesloten tegen 30 september 2014. nouvel accord est conclu pour le 30 septembre
2014.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux dispositions
regelingen op ondernemingsniveau met betrekking existantes au niveau de l'entreprise et relatives au
```

### pc124-cao-2014-06-12-travel-costs p-34b15f19e5fb6ddd3504e932 (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
tot de wijze en de modaliteiten van de berekening mode et modalités de calcul de la distance
van de werkelijk afgelegde afstand. réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-b0370f71ff5bf31e05189b19 (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 8. Het betalen van de mobiliteitsvergoeding Article 8. Le paiement de l'indemnité de mobilité a
gebeurt tezelfdertijd als de terugbetaling van de lieu en même temps que le remboursement des
prijs van de reiskosten, die op die wijze wordt frais de déplacement, celui-ci étant ainsi complété.
aangevuld.
```

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. écrit à l'ouvrier.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van appliqué par l'employeur conformément à l'article 3
deze cao, en het toegekende bedrag. Het wordt de cette CCT et le montant octroyé. Le détail est
samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation
afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser
vrijstellen van deze verplichting. l'employeur de cette obligation.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux
regelingen op ondernemingsniveau met betrekking dispositions existantes au niveau de l'entreprise et
tot de wijze en de modaliteiten van de berekening relatives au mode et modalités de calcul de la
van de werkelijk afgelegde afstand. distance réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité pour
voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling akkoord mobilité », à prendre en accord avec l'employeur.
met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het L'employeur paie le salaire normal pour le « jour
normaal loon, berekend conform het KB van 18 mobilité », calculé conformément à l'AR du 18 avril
april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales
uitvoering van de wet van 4 januari 1974 d'exécution de la loi du 4 janvier 1974 relative aux
betreffende de feestdagen. jours fériés.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 5
De "mobiliteitsdag" wordt in onderling akkoord met Le {(jour mobilité» est prise en accord avec
de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année
volgend op het jaar waarop de "mobiliteitsdag" à laquelle se rapporte le {(jour mobilté ».
betrekking heeft.
De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le
verschuldigd indien de "mobiliteitsdag" effectief {(jour mobilité» est effectivement pris. II ne doit
wordt opgenomen. Hij moet het loon voor die dag pas verser de salaire pour ce jour si l'ouvrier ne
niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le
"mobiliteitsdag" niet opneemt of niet heeft kunnen prendre en raison d'une suspension ou de la
```

### pc124-cao-2014-06-12-travel-costs p-0597d7b5821035a50f7fed70 (context by lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 3. Het bedrag van de tussenkomsten van de Article 3. Le montant des interventions de
werkgever wordt bepaald op basis van het aantal l'employeur est calculé sur la base du nombre réel
werkelijk afgelegde kilometers. De wijze en de de kilomètres parcourus. Le mode et les modalités
modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance réellement
verplaatsingen met de trein geldt ais werkelijk parcourue sera toujours égale au nombre de
afgelegde afstand steeds het aantal kilometer kilomètres mentionné sur la carte-train ou sur le site
vermeld op de treinkaart of op de website van de web de la SNCB (distance à consulter via le module
NMBS (afstand te raadplegen via de 'module `zoek "Recherche billets & abonnements" sous "Titres de
biljetten en abonnementen' onder 'vervoersbewijzen' transport" sur www.belgianrail.be).
op www.beigianrail
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting wordt het treprise ou en cas de contestation, le nombre de
aantal te vergoeden kilometers bepaald met toepas- kilomètres à indemniser est alors déterminé à l'aide
sing van de routeplanner Mappy beschikbaar op het du calculateur d'itinéraires Mappy, disponible sur
internet (1-Mpeereeve.nuppy.t.)e). internet (http://www ,m_Lapny,tle
```

### pc124-cao-2014-06-12-travel-costs p-c2ddd8d42ba98806af9fdeb3 (cited by lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein verplaatsten Pour les ouvriers qui se déplacent en train, le
is het bedrag van de terugbetaling van de reiskosten montant du remboursement des frais de déplace-
opgenomen in barema A. Dit barema bepaalt het ment est repris dans le barème A. Ce barème déter-
wekelijks verschuldigd bedrag per afstand in mine le montant hebdomadaire dû pour la distance
kilometer, zoals vermeld op de treinkaart of op de en kilomètres mentionnée sur la carte-train ou sur le
website van de NMBS. site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du remboursement
bedrag van de terugbetaling van de reiskosten opge- des frais de déplacement est repris dans le barème
nomen in barema B. Dit barema bepaalt het B. Ce barème détermine le montant hebdomadaire
wekelijks verschuldigd bedrag voor de werkelijke dû pour la distance totale réellement parcourue par
totale afstand die per dag wordt afgelegd. jour.
Bij elke wijziging van de tarieven van het spoorweg- A chaque modification des tarifs des chemins de fer,
,
vervoer wordt het bedrag van de terugbetaling van le montant du remboursement des frais de déplace-
de reiskosten vermeld in de barema's A en B aange- ment mentionné dans les barèmes A et B est
past. De nieuwe barema's maken telkens het voor- adapté. Les nouveaux barèmes feront à chaque fois
werp uit van een document dat, na akkoord van de l'objet d'un document qui, après accord des parties
```

### pc124-cao-2014-06-12-travel-costs p-7b48f22c0e61087a1fe0bf73 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1er. La présente convention collective de
van toepassing op de werkgevers van de travail s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la cons-
het Bouwbedrijf ressorteren en op de arbeiders die truction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
Onder "arbeiders" verstaat men, de arbeiders en ar- On entend par "ouvriers", les ouvriers et les
beidsters tewerkgesteld krachtens een arbeidsover- ouvrières occupés en vertu d'un contrat de travail
eenkomst voor werklieden, bedoeld in artikel 2 van d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
de wet van 3 juli 1978 betreffende de arbeidsover- relative aux contrats de travail.
eenkomsten.
```

### pc124-cao-2014-06-12-travel-costs p-75dc61cd48a8faeac3eb6436 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le
.
moeten doen tussen hun woonplaats en de sociale déplacement entre leur domicile et le siège social ou
zetel of de plaats van tewerkstelling dienen te le lieu de travail par leurs propres moyens sauf si
gebeuren op eigen kracht uitgezonderd indien de l'employeur met un véhicule à disposition pour ces
werkgever voor deze verplaatsingen een voertuig ter déplacements.
beschikking stelt.
```

### pc124-cao-2014-06-12-travel-costs p-1e3e1c4b4a839d5e46623338 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais
die de arbeider daarvoor maakt. Deze tussenkomst supportés par l'ouvrier. Cette intervention prend la
omvat een terugbetaling van de reiskosten berekend forme d'un remboursement des frais de déplace-
op basis van de tarieven van het spoorwegvervoer ment, calculé sur la base des tarifs des chemins de
wanneer de arbeider zich op eigen kracht verplaatst. fer, lorsque l'ouvrier se déplace par ses propres
Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de
die de arbeider eveneens geniet wanneer hij zich mobilité, dont l'ouvrier bénéficie également lorsqu'il
verplaatst met een voertuig dat de werkgever ter be- se déplace avec un véhicule mis à disposition par
schikking stelt. l'employeur.
De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une
een fietsvergoeding in plaats van een terugbetaling indemnité de déplacement à bicyclette au lieu d'un
van de reiskosten en de mobiliteitsvergoeding. remboursement des frais de déplacement et de
l'indemnité de mobilité.
Wanneer de werkgever voor de verplaatsingen een Lorsque l'employeur met un véhicule à disposition
voertuig ter beschikking stelt, genieten de arbeiders pour les déplacements, les travailleurs bénéficient
van een terugbetaling van de reiskosten zoals hierna du remboursement des frais de déplacement tel que
bepaald voor de eventuele verplaatsing tussen hun prévu ci-après pour leur déplacement éventuel entre
woonplaats en de opstapplaats en van de leur domicile et l'endroit de prise en charge, ainsi
mobiliteitsvergoeding over het ganse traject. Onder que de l'indemnité de mobilité pour la totalité du
opstapplaats wordt verstaan de op onder- trajet. L'endroit de prise en charge est l'endroit
```

### pc124-cao-2014-06-12-travel-costs p-6d16d0918e065840649fb6f5 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et
tot waar de arbeider gebruik maakt van het voertuig jusqu'où l'ouvrier peut utiliser le véhicule mis à
dat de werkgever ter beschikking stelt. disposition par l'employeur.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 1
```

### pc124-cao-2014-06-12-travel-costs p-f48a2d0387d149e449c02f16 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 7. De patronale tussenkomst wordt, voor wat Article 7. L'intervention patronale est scindée pour
betreft zijn berekeningswijze, in twee delen gesplitst. sa comptabilisation en deux parties. La première
Het eerste deel betreft de normale verplaatsing tus- concerne le déplacement normal courant entre le
sen de woonplaats en de sociale zetel of de opstap- domicile et le siège social ou l'endroit de prise en
plaats. Het tweede deel betreft de ex-sedentaire ver- charge. La deuxième concerne le déplacement
plaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-cao-2014-06-12-travel-costs p-dc63660dd74ac4e85b3ad652 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
105 66,00 9,1350 142 83,00 12,3540
106 68,00 9,2220 143 83,00 12,4410
107 68,00 9,3090 144 83,00 12,5280
108 68,00 9,3960 145 83,00 12,6150
109 68,00 9,4830 146 86,00 12,7020
110 68,00 9,5700 147 86,00 12,7890
111 70,00 9,6570 148 86,00 12,8760
112 70,00 9,7440 149 86,00 12,9630
113 70,00 9,8310 150 86,00 13,0500
Afstand Treinkaart Dagbedrag Afstand Treinkaart Dagbedrag
in km per week in km per week
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dans les frais de déplacement - 7
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.07.2014)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
```

### pc124-cao-2014-06-12-travel-costs p-9772399d12572ad1713f5a78 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
totale réelle Montant par totale réelle Montant par
par jour semaine Passager Chauffeur par jour semaine Passager Chauffeur
1 5,00 0,0516* 0,1316 41 24,10 2,1156 5,3956
2 10,00 0,1032* 0,2632 42 24,50 2,1672 5,5272
3 10,00 0,1548* 0,3948 43 25,25 2,2188 5,6588
4 10,00 0,2064* 0,5264 44 26,00 2,2704 5,7904
5 10,00 0,2580* 0,6580 45 26,25 2,3220 5,9220
6 10,00 0,3096* 0,7896 46 26,50 2,3736 6,0536
7 10,45 0,3612* 0,9212 47 27,00 2,4252 6,1852
8 10,90 0,4128* 1,0528 48 27,50 2,4768 6,3168
9 11,30 0,4644* 1,1844 49 27,75 2,5284 6,4484
10 11,70 0,5160 1,3160 50 28,00 2,5800 6,5800
11 12,10 0,5676 1,4476 51 28,50 2,6316 6,7116
12 12,50 0,6192 1,5792 52 29,00 2,6832 6,8432
13 12,85 0,6708 1,7108 53 29,25 2,7348 6,9748
14 13,20 0,7224 1,8424 54 29,50 2,7864 7,1064
15 13,60 0,7740 1,9740 55 30,00 2,8380 7,2380
16 14,00 0,8256 2,1056 56 30,50 2,8896 7,3696
17 14,75 0,8772 2,2372 57 31,00 2,9412 7,5012
18 15,50 0,9288 2,3688 58 31,50 2,9928 7,6328
```

### pc124-cao-2014-06-12-travel-costs p-be2c307eb6d3483f0ed41c93 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
19 15,85 0,9804 2,5004 59 31,50 3,0444 7,7644
20 16,20 1,0320 2,6320 60 31,50 3,3780 7,8960
21 16,60 1,0836 2,7636 61 32,50 3,4343 8,0276
22 17,00 1,1352 2,8952 62 33,50 3,4906 8,1592
23 17,35 1,1868 3,0268 63 33,50 3,5469 8,2908
24 17,70 1,2384 3,1584 64 33,50 3,6032 8,4224
25 18,10 1,2900 3,2900 65 33,50 3,6595 8,5540
26 18,50 1,3416 3,4216 66 33,50 3,7158 8,6856
27 18,85 1,3932 3,5532 67 33,50 3,7721 8,8172
28 19,20 1,4448 3,6848 68 33,50 3,8284 8,9488
29 19,60 1,4964 3,8164 69 34,50 3,8847 9,0804
. 30 20,00 1,5480 3,9480 70 35,50 3,9410 9,2120
31 20,35 1,5996 4,0796 71 35,50 3,9973 9,3436
32 20,70 1,6512 4,2112 72 35,50 4,0536 9,4752
33 21,10 1,7028 4,3428 73 36,25 4,1099 9,6068
34 21,50 1,7544 4,4744 74 37,00 4,1662 9,7384
35 22,25 1,8060 4,6060 75 37,00 4,2225 9,8700
36 23,00 1,8576 4,7376 76 37,00 4,2788 10,0016
37 23,00 1,9092 4,8692 77 38,00 4,3351 10,1332
38 23,00 1,9608 5,0008 78 39,00 4,5474 10,2648
```

### pc124-cao-2014-06-12-travel-costs p-c36141a460258fe6960ebc1a (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
39 23,35 2,0124 5,1324 79 39,00 4,6057 10,3964
40 23,70 2,0640 5,2640 80 39,00 4,6640 10,5280
Afstand dagelijkse mobiliteitsvergoeding Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsing bedrag per dag in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale totale
afstand per Bedrag per afstand per Bedrag per
dag week Passagier Bestuurder dag week Passagier Bestuurder
* niet van toepassing indien de werkelee totale afstand per dag minder dan 10 km bedraagt
* pas d'application si la distance totale réelle par jour est inférieure à 10 km.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dans les frais de déplacement - 8
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.07.2014)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
totale réelle Montant par totale réelle, Montant par
par jour semaine Passager Chauffeur par jour semaine Passager Chauffeur
81 40,00 4,7223 10,6596 121 52,00 7,2963 15,9236
```

### pc124-cao-2014-06-12-travel-costs p-cde4f4cd86750c5c4a783438 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
82 41,00 4,7806 10,7912 122 53,00 7,3566 16,0552
83 41,00 4,8389 10,9228 123 53,00 7,4169 16,1868
84 41,00 4,8972 11,0544 124 53,00 7,4772 16,3184
85 41,00 4,9555 11,1860 125 53,00 7,5375 16,4500
86 41,00 5,0138 11,3176 126 53,00 7,5978 16,5816
87 42,00 5,0721 11,4492 127 53,00 7,6581 16,7132
88 43,00 5,1304 11,5808 128 53,00 7,7184 16,8448
89 43,00 5,1887 11,7124 129 54,00 7,7787 16,9764
90 43,00 5,2470 11,8440 130 55,00 8,3720 17,1080
91 43,00 5,3053 11,9756 131 56,00 8,4364 17,2396
92 43,00 5,3636 12,1072 132 57,00 8,5008 17,3712
93 43,50 5,4219 12,2388 133 57,00 8,5652 17,5028
94 44,00 5,4802 12,3704 134 57,00 8,6296 17,6344
95 44,00 5,5385 12,5020 135 57,00 8,6940 17,7660
96 44,00 5,5968 12,6336 136 57,00 8,7584 17,8976
97 44,75 5,6551 12,7652 137 57,00 8,8228 18,0292
98 45,50 5,7134 12,8968 138 57,00 8,8872 18,1608
99 45,50 5,7717 13,0284 139 58,00 8,9516 18,2924
100 45,50 5,8300 13,1600 140 59,00 9,0160 18,4240
101 45,50 5,8883 13,2916 141 59,00 9,0804 18,5556
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-worker-categories p-1b64a89200ca7adeb71294a9 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 7. Categorie II A Article 7. Catégorie II A
Tot de categorie II A behoren de arbeiders bedoeld in Appartiennent à la catégorie II A, les ouvriers visés à
```

### pc124-cao-2014-06-12-worker-categories p-29428bb129ef0b7681e39688 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
artikel 6 die naar het oordeel van de werkgever blijk l'article 6 qui selon l'appréciation de l'employeur ont
geven van een meer dan gemiddelde bekwaamheid. une aptitude supérieure à la moyenne.
In de ondernemingen van marmerbewerking en in de Dans les entreprises de marbrerie et de taille de pier-
ondernemingen waar witte en blauwe steen wordt re bleue et blanche, les ouvriers tels que visés à l'ar-
gehouwen, worden de arbeiders zoals bedoeld in ar- ticle 6 sont considérés comme des ouvriers de la ca-
tikel 6 beschouwd ais arbeiders van de categorie II A. tégorie Il A.
De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de
Vermogen van minder dan 18 ton worden beschouwd moins de 18 tonnes de charge utile sont considérés
ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A.
```

### pc124-cao-2014-06-12-worker-categories p-d88f10bd1a5b74549c3e4950 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 8. Categorie III Article 8. Catégorie III
Tot de categorie III behoren de arbeiders die hun vak Appartiennent à la catégorie III, les ouvriers qui pos-
grondig kennen, welke kennis slechts verworven sèdent la connaissance approfondie d'un métier qui
wordt dankzij een ernstige leertijd in de werkplaats, ne s'acquiert qu'à la faveur d'un apprentissage sé-
op de bouwplaats of in een vakschool, en dit vak se- rieux, soit à l'atelier ou sur un chantier, soit dans une
dert ten minste drie jaar met een normale vaardig- école professionnelle et exercent celui-ci depuis trois
heid en een normaal rendement uitoefenen. ans au moins avec une habileté et un rendement nor-
mal.
Dit driejarig tijdvak kan naar het oordeel van de Cette période de trois ans peut être réduite, selon
werkgever worden verminderd: l'appréciation de l'employeur:
- voor de arbeiders die in het bezit zijn van een - pour les ouvriers porteurs d'un diplôme de fin
einddiploma, uitgereikt door een vakschool; d'études d'une école professionnelle;
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers —3
- voor de afbrekers en verwijderaars van asbest of - pour les ouvriers affectés à la démolition et au re-
van asbesthoudende materialen. trait de l'asbeste ou de matériaux contenant de
l'asbeste.
Voor zover aan bovenvermelde eisen is voldaan, Sont notamment exercés par des ouvriers de la caté-
worden onder meer volgende taken en beroepen gorie III, pour autant que soient remplies les condi-
door arbeiders van de categorie Hl uitgeoefend: tions formulées ci-dessus, les fonctions et métiers
suivants:
```

### pc124-cao-2014-06-12-worker-categories p-7207cce3b408a1f752c3ca3c (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie III s'ils possèdent une expérience de 3
als zij ten minste 3 jaren ervaring hebben. ans au moins.
Arbeiderscategorieën — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 4
```

### pc124-cao-2014-06-12-worker-categories p-329bf2281c057d8c08e6b249 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 9. Categorie IV Article 9. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan varièren naar gelang van de beschouwde beroe- suivant les' métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, als zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
ders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les
van burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-
```

### pc124-cao-2014-06-12-worker-categories p-2141938c9f7229aa9628aa59 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
voor Vakopleiding voor het Bouwbedrijf, met succes lérée dans les centres pour conducteurs d'engins de
vakcursussen of cursussen voor versnelde beroeps- génie civil agréés par le Fonds de Formation profes-
opleiding hebben gevolgd): sionnelle de la Construction):
- asfaltgietmachines met doseerinrichting en silos; - asphalt-plants avec prédoseur et silos;
- drukwalsen op ballast banden, motorisch aange- - compacteurs sur pneus à ballaster, automoteurs
dreven of gesleept; ou à tracter;
- dieseldumpers; - dumpers diesel;
- emmergraafmachines op rupsbanden, diesel of - excavateurs à godets sur chenilles, diesel ou
elektrisch; électriques;
- portaalkranen; - grues-portique;
- torenkranen met een minimumcapaciteit van - grues-tour d'une capacité minimum de 50 ton-
50 ton/m; nes/mètre;
- wegenschaafmachines voor koolwaterstofverhar- - machines racleuses pour revêtement hydrocarbo-
dingen; né;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, - motor-scrapers diesel à 2 ou 3 essieux, autochar-
diesel of elektrisch; geurs, diesel-électriques;
- nivelleermachines met dieselmotor; - niveleuses automotrices diesel;
- lepelexcavatoren, grijpers of draglines, op rups- - pelles mécaniques, excavateurs à grappin ou
banden, elektrisch, diesel of dieselelektrisch; draglines, sur chenilles, électriques, diesel ou die-
sel-électrique;
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### pc124-cao-2014-06-12-worker-categories p-3acc66e2a51a845db13ece8e (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- Algemene bouwwerken: asfaltwerkers; asfalthak- - Travaux généraux de construction: asphalteurs;
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
special isten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2014-06-12-worker-categories p-816e27f930a336af4d77439a (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester - Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personnel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
- Allerlei: boorders (putten); kraanmannen; machi- - Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en meer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-cao-2014-06-12-worker-categories p-4e370e14ed6106bd58227574 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- lepelexcavatoren, grijpers of draglines op vracht- - pelles mécaniques, excavateurs à grappin ou
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers —5
Y
wagen gemonteerd; clraglines sur châssis-camion;
- hydraulische bediende lepelexcavatoren en graaf- - pelles mécaniques et excavateurs à commande
machines, op rupsbanden of op vrachtwagen ge- hydraulique sur chenilles ou sur châssis-camion;
monteerd;
- grondverplaatsers en dieselladers, op rupsbanden - pelleteuses et chargeurs diesel, sur chenilles ou
of luchtbanden; sur pneus;
- duwtractoren op luchtbanden; - pushers dozers sur pneus;
- dieselwalsrollen (type "driewieler" of "tandem") - rouleaux compresseurs diesel tricycles ou tandem
met gladde loopvlakken, motorisch aangedreven à bandages lisses, vibrants à bandages lisses au-
trilwalsen met gladde loopvlakken; tomoteurs;
- trekkers op rupsbanden uitgerust met hydraulisch - tracteurs sur chenilles équipés avec angledozer
bediende angledozer of bulldozer, diesel, met ou bulldozer à commande hydraulique, diesel, à
handbediende of automatische overbrenging; transmission mécanique ou power shift;
- trilafwerkmachines met effenaar voor beton- - vibro-finisseuses avec correcteur pour routes en
wegen; béton;
- trilafwerkmachines voor koolwaterstofverhardin- vibro-finisseuses pour revêtements hydrocarbo-
gen, met of zonder toevoerband, met of zonder nés, avec et sans tapis d'alimentation, avec et
```

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- excavateurs à godets sur chenilles, diesel ou électriques; - emmergraafmachines op rupsbanden, diesel of elektrisch;
- grues-portique; - portaalkranen;
- grues-tour d’une capacité minimum de 50 tonnes/mètre; - torenkranen met een minimumcapaciteit van 50 ton/meter;
- machines racleuses pour revêtement hydrocarboné; - wegenschaafmachines voor koolwaterstofverhardingen;
- motor-scrapers diesel à 2 ou 3 essieux, autochargeurs, diesel- - dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
électriques;
- niveleuses automotrices diesel; - nivelleermachines met dieselmotor;
- pelles mécaniques, excavateurs à grappin ou draglines, sur - lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch,
chenilles, électriques, diesel ou die- sel-électrique; diesel of dieselelektrisch;
- pelles mécaniques, excavateurs à grappin ou draglines sur châssis- - lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
camion;
- pelles mécaniques et excavateurs à commande hydraulique sur - hydraulische bediende lepelexcavatoren en graaf- machines, op
chenilles ou sur châssis-camion; rupsbanden of op vrachtwagen ge- monteerd;
- pelleteuses et chargeurs diesel, sur chenilles ou sur pneus; - grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- pushers dozers sur pneus; - duwtractoren op luchtbanden;
- rouleaux compresseurs diesel tricycles ou tandem à bandages lisses, - dieselwalsrollen (type ″driewieler″ of ″tandem″) met gladde
vibrants à bandages lisses automoteurs; loopvlakken, motorisch aangedreven trilwalsen met gladde loop-
vlakken;
- tracteurs sur chenilles équipés avec angledozer ou bulldozer à - trekkers op rupsbanden uitgerust met hydraulisch bediende
commande hydraulique, diesel, à transmission mécanique ou power angledozer of bulldozer, diesel, met handbediende of automatische
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-3026227a0bdd2e02567efd58 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
deze loonbijslag.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die
exerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton
préparé uitvoeren
Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de
et/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud
rémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :
d’elles :
a) ouvriers occupés à la fabrication et/ou au transport du béton a) arbeiders die zich bezighouden met de bereiding en/of vervoer
préparé : van stortklaar beton :
- catégorie I : préposés au nettoyage des cours, locaux, réfectoires, - categorie I : werklui belast met het schoonmaken van binnenplaat-
sanitaires, passerelles et garages; sen, lokalen, eetzalen, sanitair, transportbanden en garages;
- catégorie II : chargeurs, déchargeurs; - categorie II : laders, lossers;
- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,
laborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-
mixer et de préposé aux pompes; bedienaar;
- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar
après 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-
l’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die
Les nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden
rience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;
rie IV;
- catégorie IV : chauffeur de bulldozer, grutier, doseur, dispatcher, - categorie IV : chauffeur bulldozer, kraanmachinist, doseerder,
laborantin qualifié avec un certificat reconnu en connaissance de base dispatcher, geschoolde laborant met een erkend certificaat in de
de la technologie du béton; basiskennis in de betontechnologie;
- personnel de maîtrise : voir l’article 13; - leidinggevend personeel: zie artikel 13;
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23733
b) ouvriers occupés à l’entretien : b) arbeiders voor het onderhoud :
- catégorie III au moins (à déterminer par l’entreprise, selon les - minstens categorie III (te bepalen door de onderneming naar gelang
capacités) : mécanicien débutant, graisseur; de bekwaamheid) : beginnend mecanicien, invetter;
- catégorie IV : mécanicien, mécanicien général; - categorie IV : mecanicien, algemeen mecanicien;
- catégorie IV au moins (à déterminer par l’entreprise, selon les - minstens categorie IV (te bepalen door de onderneming naar gelang
capacités) : mécanicien bivalent, mécanicien électricien, mécanicien de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, meca-
diéséliste; nicien dieselist;
- personnel de maîtrise : voir article 13; - leidinggevend personeel: zie artikel 13;
c) motoristes bateliers : catégorie IV (cf. avenant dragage). c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst
baggerwerken).
CHAPITRE III. — Appréciation du degré de qualification HOOFDSTUK III. — Beoordeling van de beroepsbekwaamheid
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0f1e3e103e7956f293c9072e (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
shift; overbrenging;
- vibro-finisseuses avec correcteur pour routes en béton; - trilafwerkmachines met effenaar voor betonwegen;
- vibro-finisseuses pour revêtements hydrocarbonés, avec et sans - trilafwerkmachines voor koolwatersofverhardingen, met of zonder
tapis d’alimentation, avec et sans trémie; toevoerband, met of zonder laadtrechter;
- vibro-finisseuses pour routes en béton de ciment. - trilafwerkmachines voor cementbetonwegen.
Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :
- ouvriers polyvalents; - polyvalente arbeiders;
- fumistes; - ovenmetsers;
- les conducteurs de grue sur pneus dont les pneus sont indispen- - de bestuurders van kranen op luchtbanden waarvan de lucht-
sables pour l’exécution de travaux sur chantier; banden noodzakelijk zijn voor de uitvoering van de werken op de
bouwplaats;
- les mécaniciens d’atelier travaillant soit en atelier, soit au dépannage - de werkhuismecaniciens werkzaam in het werkhuis of die herstel-
sur chantier; lingen uitvoeren op de bouwplaats;
- les mécaniciens capables d’entretenir et de réparer les véhicules, les - de mecaniciens die voertuigen kunnen onderhouden en herstellen,
soudeurs, les électriciens occupés dans les ateliers de réparation et de lassers, de elektriciens die tewerkgesteld zijn in de reparatie- en
d’entretien des entreprises ainsi que les électriciens-installateurs occu- onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-
pés par les entreprises du gros œuvre, qui participent à l’installation des installateurs die tewerkgesteld worden door de ruwbouwondernemin-
chantiers et à leur entretien, pour autant qu’ils répondent aux gen die meewerken aan de inrichting en het onderhoud van bouw-
conditions prescrites aux articles 9 et 10; plaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde
voorwaarden;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-6707a7a4d48794e1501d1322 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor
répartition pour enduisage; bestrijking;
23732 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
b) dans les entreprises s’occupant de la couverture des constructions, b) in de dakbedekkingsondernemingen kan het aantal arbeiders van
le nombre d’ouvriers de la catégorie IV peut excéder la proportion d’un de categorie IV de verhouding van één op drie tewerkgestelde
ouvrier par tranche de trois ouvriers occupés, quelle que soit la arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze
qualification professionnelle de ceux-ci; laatsten;
c) dans les entreprises s’occupant d’installations sanitaires, d’instal- c) in de ondernemingen voor het plaatsen van sanitaire installaties,
lations de chauffage au gaz, de plomberie et de zinguerie, le nombre gasverwarmingsinstallaties, de ondernemingen van lood- en zink-
d’ouvriers de la catégorie IV peut excéder la proportion d’un ouvrier bewerking, kan het aantal arbeiders van de categorie IV de verhouding
par tranche de quatre ouvriers occupés, quelle que soit la qualification van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de
professionnelle de ceux-ci; beroepsbekwaamheid van deze laatsten;
d) dans les entreprises de carrelage : tous les ouvriers dénommés d) in de tegelzettersondernemingen, al de zogenaamde ″tegelplaatsers-
″carreleurs-poseurs de faïence″; plaatsers van gleiswerk″;
e) dans les entreprises s’occupant d’installations de chauffage central, e) in de ondernemingen voor het plaatsen van centrale verwarmingsin-
ventilation et tuyauterie industrielles : tous les monteurs-soudeurs; stallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) dans les entreprises s’occupant de plafonnage, cimentage, rejoin- f) in de ondernemingen voor stukadoors-, cement- en voegwerk en in
toyage et dans celles occupant des ornemanistes et staffeurs : les die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde
ouvriers qualifiés dénommés ″plafonneurs-traceurs de moulures″ et arbeiders ″stukadoorsafschrijvers van lijstwerk″ en ″similistukadoors″
″plafonneurs de simili″. genaamd.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-a8bfbbfc7c06081c7f3e16f7 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Par ″traceur de moulures″ on entend : l’ouvrier capable de prendre Onder ″afschrijver van lijstwerk″ wordt verstaan : de arbeider die de
toutes les dispositions nécessaires pour tracer et exécuter lui-même des nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te
moulures; voeren en hiertoe al het nodige te doen;
g) dans les entreprises de démolition et/ou de retrait d’asbeste ou de g) in de ondernemingen voor afbraak en/of verwijdering van asbest
matériaux contenant de l’asbeste : les ouvriers qui peuvent préparer le of van asbesthoudende materialen : de arbeiders die zelfstandig de
chantier d’une manière indépendante. werkplaats kunnen klaarmaken.
```

### pc124-cao-2019-09-30-travel p-c88d93ec392b712f2f892b8f (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
opnemen ingevolge schorsing of beëindiging van rupture de son contrat.
de overeenkomst.
```

### pc124-cao-2023-06-26-travel p-63d2a114ab4a458129ee08e7 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 4. Artikel 6 van de voormelde cao van 30 Article 4. L'article 6 de la la CCT précitée du
september 2019 betreffende de tegemoetkoming 30 septembre 2019 relative à l'intervention dans
in de reiskosten, wordt vervangen door de les frais de déplacement, est remplacé par la
volgende bepaling: disposition suivante:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. Het bedrag van de fietsvergoeding de cette CCT. Le montant de l'indemnité de
per werkelijk afgemegde kilometer is gelijk aan het déplacement à bicyclette par kilomètre
bedrag per kilometer bepaald overeenkomstig effectivement parcouru est égale au montant par
```

### pc124-cao-2023-06-26-travel p-e5851a9e49adc33f11df431f (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
artikel 6 van de cao nr. 164 betreffende de kilomètre fixé conformément à l'article 6 de la CCT
tegemoetkoming van de werkgever voor de n° 164, conclu par le Conseil national du Travaille
verplaatsingen per fiets van de werknemer tussen 24 janvier 2023, concernant l'intervention de
zijn woonplaats en zijn plaats van tewerkstelling, l'employeur pour les déplacements effectués à
gesloten op 24 januari 2023 in de Nationale vélo par le travailleur entre son domicile et son lieu
Arbeidsraad." de travail."
ArtikelS. Artikell0, le lid van de voormelde cao Article 5. L'article 10, alinéa 1 de la la CCT précitée
van 30 september 2019 betreffende de du 30 septembre 2019 relative à l'intervention
tegemoetkoming in de reiskosten, wordt dans les frais de déplacement, est remplacé par la
vervangen door de volgende bepaling: disposition suivante:
"De arbeider die op jaarbasis (januari-december) "L'ouvrier qui sur base annuelle (janvier-
een mobiliteitsvergoeding ontvangt voor in totaal décembre) reçoit une indemnité de mobilité pour
30.000 km of meer, heeft recht op een un total de 30.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling mobilité », à prendre en accord avec l'employeur."
akkoord met de werkgever."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2023-06-26-travel p-b0402e8414bda4cacbce3074 (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le
september 2023. 1er septembre 2023.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 30 dénonciation sont identiques à celles de la CCT
september 2019 betreffende de tegemoetkoming précitée du 30 septembre 2019 relative à
in de reiskosten die zij wijzigt. l'intervention dans les frais de déplacement qu'elle
modifie.
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 2
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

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

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### pc124-cao-2014-06-12-travel-costs p-5f1435077f86f1b3a1164769 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Neerlegging-Dépôt: 20/06/2014
Regist.-Enregistr.: 16/09/2014
N°: 1233771C01124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 12 juni 2014 CCT du 12 juin 2014
Tegemoetkoming in de reiskosten Intervention dans les frais de
déplacement
```

### pc124-cao-2014-06-12-travel-costs p-e2915084e2999628771dc720 (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 10. De ondernemingen werken op Article 10. Les entreprises établissent un plan de
bedrijfsniveau een mobiliteitsplan uit in overleg met mobilité au niveau de l'entreprise en concertation
de syndicale delegatie en de werknemers. avec la délégation syndicale et les travailleurs.
De werkgever zal de principes opstellen voor het L'employeur établira les principes pour le transport
vervoer van de arbeiders naar de bouwplaatsen, des ouvriers vers les chantiers, en tenant compte
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 4
waarbij zal rekening gehouden worden met volgende des éléments suivants: l'emplacement du chantier, le
elementen: de plaats van de bouwplaats, de lieu de résidence des ouvriers et les compétences
woonplaats van de arbeiders en de competenties nécessaires sur le chantier.
nodig op de bouwplaats.
```

### pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le
2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT
oktober 2011 betreffende de arbeidsvoorwaarden du 13 octobre 2011 relative aux conditions de travail
(reg istratienummer: 106851/C0/1240000). (numéro d'enregistrement: 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties, moyen-
in achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014 — CCT — Intervention dans les frais de déplacement —5
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.07.2014)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
```

### pc124-cao-2014-06-12-travel-costs p-cb953e0223bae1ca12747afc (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Carte train Montant journalier Carte train Montant journalier
hebdomadaire hebdomadaire
10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
```

