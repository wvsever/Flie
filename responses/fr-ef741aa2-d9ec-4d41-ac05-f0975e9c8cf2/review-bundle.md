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
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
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

## lk-26e23584-94ec-4cf6-a04c-af585374b4ab

- inputSha256: `8ba21316defb3d8a2ea648ccaee6d43e4297fcfb5f3d23de9b6e2064a58c95ab`
- dependencyDigests: `{}`
- passages: pc124-cao-2021-12-16-risk-groups/p-bd5aae6591be0008cf22eafb (context), pc124-cao-2021-12-16-risk-groups/p-6b681dc62ee6d4de741d1815 (cited), pc124-cao-2021-12-16-risk-groups/p-cdfa9a81c3ca9ce69f90e45b (cited), pc124-cao-2021-12-16-risk-groups/p-33516a311fb5fc5763025bcb (context), pc124-cao-2021-12-16-risk-groups/p-3abb538ec35981f5437222c8 (context), pc124-cao-2021-12-16-risk-groups/p-1b9e124ac837140486b62231 (cited), pc124-cao-2021-12-16-risk-groups/p-040cca4c52c98578a77ea196 (context), pc124-cao-2021-12-16-risk-groups/p-975c09c8986947738398f133 (context), pc124-cao-2021-12-16-risk-groups/p-231dfe8a48c62a2a560c95d4 (cited), pc124-cao-2021-12-16-risk-groups/p-bce7ab4ee4b5f48ba717d3d0 (cited), pc124-cao-2021-12-16-risk-groups/p-790fd65d65861e4d6c11b67f (cited), pc124-cao-2021-12-16-risk-groups/p-f3d0cbb4f3121e966ef1f69e (context), pc124-cao-2021-12-16-risk-groups/p-cc15dd9001cfcc88ad9f7d7a (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-8220d9e19788b00445e04ddd (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-6fad9b5dc70a699a64b67a0b (context), pc124-cao-2021-12-16-risk-groups/p-3ecfac934007872177af1199 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26e23584-94ec-4cf6-a04c-af585374b4ab","kind":"definition","title":"PC 124 risk-groups CAO of 16 December 2021, chapter 5 (historical, 1 January 2021 to 31 December 2022): construction growth jobs (BIB) are an 18-month coaching scheme for a young worker, at most 26 when hired, on a full-time open-ended contract, paid category IA or I; EUR 1,000 employer premium and EUR 700 premium to the young person after one year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-6b681dc62ee6d4de741d1815","quote":"Artikel 12. De regeling van de ingroeibanen bouw"},{"id":"e2","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-6b681dc62ee6d4de741d1815","quote":"is een regeling van tijdelijke begeleiding van de bij"},{"id":"e3","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"door deze werkgevers met een voltijdse"},{"id":"e4","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"arbeidsovereenkomst voor onbepaalde duur in"},{"id":"e5","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"toepassing voor een periode van 18 maanden die"},{"id":"e6","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"1°) is aan geen enkele leerplicht onderworpen,"},{"id":"e7","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"2°) mag niet ouder zijn dan 26 jaar bij het sluiten van"},{"id":"e8","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"3°) mag niet als arbeider tewerkgesteld zijn geweest"},{"id":"e9","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"dan 12 maanden."},{"id":"e10","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-1b9e124ac837140486b62231","quote":"a) jongeren met een bouwopleiding: categorie IA"},{"id":"e11","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-1b9e124ac837140486b62231","quote":"b) jongeren zonder een bouwopleiding: categorie I"},{"id":"e12","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-231dfe8a48c62a2a560c95d4","quote":"januari 2021 en 31 december 2022, geniet de"},{"id":"e13","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-231dfe8a48c62a2a560c95d4","quote":"werkgever van een premie van € 1000,00 per jonge"},{"id":"e14","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"Artikel 28. Na een jaar tewerkstelling in de regeling"},{"id":"e15","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"een premie van € 700 toe aan de jongere die een"},{"id":"e16","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cc15dd9001cfcc88ad9f7d7a","quote":"een bepaalde duur. Zij treedt in werking op 1 januari"},{"id":"e17","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cc15dd9001cfcc88ad9f7d7a","quote":"2021 en verstrijkt op 31 december 2022."},{"id":"e18","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cc15dd9001cfcc88ad9f7d7a","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e21","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e22","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider"},{"id":"e23","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-a77e2baf103be1ce379f10a1","quote":"kent Constructiv een premie van 700 EUR toe aan de jongere"},{"id":"e24","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-231dfe8a48c62a2a560c95d4","quote":"Deze premie wordt ten vroegste betaald in de loop"},{"id":"e25","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-231dfe8a48c62a2a560c95d4","quote":"grenzen van de beschikbare middelen van Constructiv."},{"id":"e26","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-790fd65d65861e4d6c11b67f","quote":"beschikbare middelen van Constructiv uitbetaald."}],"actor":{"text":"PC 124 employers and the young workers they hire on a full-time employment contract of indefinite duration under the construction growth-job scheme (ingroeibanen bouw, BIB).","evidenceIds":["e3","e4"]},"action":{"text":"HISTORICAL definition (agreement of 1 January 2021 to 31 December 2022): the BIB scheme is a temporary coaching scheme for the young workers of art. 13 aimed at their better integration in the undertaking, applying for 18 months from the start of performance of the employment contract.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The young worker is no longer subject to compulsory schooling, is not older than 26 when the employment contract is concluded, and has not been employed as a worker in a PC 124 undertaking for more than 12 months (art. 13).","evidenceIds":["e6","e7","e8","e9"]},{"text":"Pay: category IA for a young person with construction training, category I otherwise (art. 19 § 1).","evidenceIds":["e10","e11"]}],"timing":[{"text":"Agreement in force 1 January 2021 to 31 December 2022, keeping its effect for the duration of contracts concluded under chapter 5 during that period (art. 34).","evidenceIds":["e16","e17","e18"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex.","evidenceIds":["e19","e20","e21"]}],"quantities":[{"text":"EUR 1,000 premium to the employer per young worker meeting art. 13 for BIB contracts concluded between 1 January 2021 and 31 December 2022 (art. 27). The premium is paid at the earliest in the 7th month after the contract is concluded, within the limits of Constructiv's available funds (arts. 27 and 29).","evidenceIds":["e12","e13","e22","e24","e25","e26"]},{"text":"EUR 700 from Constructiv to the young person after one year in the BIB scheme, if he followed and successfully completed a recognised alternating training before being hired on a BIB contract (art. 28). It too is paid within the limits of Constructiv's available funds (art. 29).","evidenceIds":["e14","e15","e23","e26"]}],"limitations":["Source: deposited PC 124 agreement of 16 December 2021 on risk groups (169183/CO/124, pc124-cao-2021-12-16-risk-groups, registry status SUPERSEDED); a collective agreement, not legislation. Made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022, numac 2022202102; archived as pc124-risk-groups-binding-royal-decree-2022-05-01), confirming FOD WASO's agreement search read 8 December 2026. A word-level comparison on 9 December 2026 of the Dutch Gazette annex with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'CAO', '1 000,00 EUR' for '€ 1000,00', '700 EUR' for '€ 700'), so the deposited-text quotes stand.","Historical: the agreement ran from 1 January 2021 to 31 December 2022; from 2023 the risk-groups agreement of 26 June 2023 (181718/CO/124, pc124-cao-2023-06-26-risk-groups) governs the growth jobs, until 31 December 2026 (premiums: lk-56491fea-1aad-4d88-b659-589244004378 and lk-737b051b-8de5-4804-84c8-c66cc06bf473); it was not compared here. Useful only for payroll and training history of BIB contracts concluded in 2021-2022.","Arts. 14-17 (the coach and the coach's pedagogical training), arts. 18 and 20-26 (training obligations, programme and reviews) were read only in part and are not proposed. Language difference noted by the research: art. 17 Dutch 'aaneengesloten periode van 6 weken' versus French 'période continue de plus de 6 semaines'. The Dutch Gazette annex keeps the Dutch reading (passage p-e24ad0d28c74cd369d3e66f1 of pc124-risk-groups-binding-royal-decree-2022-05-01: 'De werkgever moet de begeleider die gedurende een aaneengesloten periode van 6 weken afwezig is, vervangen en er Constructiv over inlichten.'); the French Gazette text was not read (ejustice rejected the scripted request on 9 December 2026).","Related propositions on the training agreement of the same date: lk-7f4c1d20 and lk-8a7c12a0 (premiums referring to the BIB).","For Flie: at most a contract-type marker (BIB) and the worker's category; premiums are paid by Constructiv, not through Flie.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","Language difference in art. 29 (documentation only, not resolved here): the Dutch text, both in the deposited agreement (passage p-790fd65d65861e4d6c11b67f) and in the Gazette annex to the royal decree of 1 May 2022 (passage p-6fad9b5dc70a699a64b67a0b), reads 'De door artikelen 27 en 27bis bepaalde premies', while the French text reads 'Les primes définies aux articles 27 et 28'. The agreement has no art. 27bis. The budget limit stated for the EUR 700 premium of art. 28 follows the French text; the Dutch text does not name art. 28. The later agreement of 26 June 2023 reads 'artikelen 27 en 28' in Dutch as well (pc124-cao-2023-06-26-risk-groups, passage p-5bb3fc7e19ea5a678ab2894b), which does not change the 2021 text.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the Dutch/French difference in art. 29 ('27 en 27bis' / '27 et 28') is recorded, not resolved."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e16","e17"],"note":"Art. 34: in force on 1 January 2021."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e17"],"note":"Exclusive: art. 34 gives 31 December 2022 as the last day."},"transitional":[{"text":"The agreement keeps its effect for the duration of contracts concluded under chapter 5 in 2021 and 2022 (art. 34, second paragraph).","evidenceIds":["e18"]}],"verifiedOn":"2026-12-25"}}
```

## lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00

- inputSha256: `84ded0ef040e49b4fc33cec39fd2b24f999eb5c5b1d70d2cedcad42650c893ca`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (cited), pc124-cao-2023-06-26-training-employment/p-17462de56474b17cf070df18 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5c92c18ff1920566e9a21bf2 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-adfc99af00704334efd41c91 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-cebf55e7cf24a249ca03bea0 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00","kind":"amendment","title":"PC 124 training CAO 2023 (181689/CO/124): registry erratum correcting art. 13 § 1 (NL), art. 48 § 2 (NL), a French chapter number and a section heading (agreement in force from 1 January 2023 until 31 December 2026)","actor":{"text":"FPS Employment registry (Directorate of the Registry) for PC 124 agreement 181689/CO/124.","evidenceIds":["e1"]},"action":{"text":"Corrects the Dutch text of art. 13 § 1 (premium after successful first year) and art. 48 § 2 (mentor absent for a continuous period of more than six weeks), renumbers the second French 'chapitre 4' of Title III as chapter 5 ('Le régime des formations ...', i.e. the chapter on in-company training with a master-mentor that follows chapter 4 on evening or Saturday training), and deletes 'Section 1' in Title IV chapter 2 in both languages.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The Gazette annex prints art. 48 § 2 in the wording of the erratum (the weeks as a figure). The agreements that extend the fixed-term parts after 31 December 2024 have their own binding decrees (see limitations).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The corrected provisions (arts. 13 and 48, Title III chapter 5 and Title IV chapter 2) belong to the fixed-term parts of the agreement: in force from 1 January 2023, first until 31 December 2024 and, as extended by the agreement of 5 February 2026, until 31 December 2026 (art. 82, § 1).","evidenceIds":["e10","e15"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The decision date of the erratum is not legible in the extraction. Evidence quotes interleave French and Dutch columns.","The erratum quotes only the opening words 'Le régime des formations ...'; that it is the master-mentor chapter follows from the body text, where the French heading before art. 44 has no legible number, the Dutch heading reads 'Hoofdstuk 5' and art. 44 § 2 refers to 'ce Chapitre 5'. The Gazette annex of the binding decree confirms it: it prints the heading before art. 44 as 'CHAPITRE V. — Le régime des formations internes en entreprise avec un maître-mentor' (passage p-ef20c3f882882d00896545ae).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"ERRATUM ERRATUM"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"suit: « ... die gedurende een aaneengesloten peri- den: \" ... die gedurende een aaneengesloten pe-"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-56375bf9e2c1c74657e012ea","quote":"Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-56375bf9e2c1c74657e012ea","quote":"Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet \"Afdeling I.\""},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-adfc99af00704334efd41c91","quote":"De werkgever moet de meester-mentor die gedurende een aaneenge- L’employeur est tenu de remplacer le maître-mentor qui est absent de\nsloten periode van meer dan 6 weken afwezig is, vervangen en l’entreprise pendant une période continue de plus de 6 semaines et d’en"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10","e15"],"note":"Art. 82, § 1: the corrected articles belong to the fixed-term parts of the agreement, in force from 1 January 2023. The date of the erratum itself is not legible; it corrects the text of the agreement. The agreement is generally binding only from 27 August 2023 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e15"],"note":"Exclusive. Art. 82, § 1, as replaced by the agreement of 5 February 2026: the fixed-term parts, to which all corrected articles and headings belong, expire on 31 December 2026. What applies from 1 January 2027 is unknown."},"verifiedOn":"2026-12-25"}}
```

## lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192

- inputSha256: `0b28d28287c136a9b2bb5b7b514d50317c54781ccfcefe79d6c2eb982b580024`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192","kind":"threshold","title":"PC 124 individual training right, 2030 onwards: 5 days a year for a full-time worker in companies with at least 20 workers (CAO of 26 June 2023, art. 17 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- vanaf 1 januari 2030: 5 dagen. - à partir du 1er janvier 2030 : 5 jours."},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"Have an individual training right of 5 days a year, as a step of the sector's growth path under art. 53 § 2 of the Act of 3 October 2022.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act.","evidenceIds":["e3"]},{"text":"The growth path is to be filled as far as possible with weekday training under the agreement, monitored by Constructiv's committee.","evidenceIds":["e4"]}],"timing":[{"text":"The agreement (181689/CO/124) is generally binding by the royal decree of 12 August 2024 (Gazette of 27 August 2024). A binding decree can go back at most one year before its publication (art. 32 of the Act of 5 December 1968), so the agreement binds all PC 124 employers and workers within its scope from 27 August 2023. Art. 17 is concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"5 days a year.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, which joined rules with different periods. This record holds the step of 5 days. The original keeps its text and history.","All steps: lk-e14008f6-e857-4755-bb49-f61d6567a982 (2.5 days, 1 January 2023 to 31 December 2025), lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59 (3 days, 2026), lk-8b273089-e7b2-4dd2-a23b-de248cf6a789 (3.5 days, 2027), lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4 (4 days, 2028), lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f (4.5 days, 2029), lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192 (5 days, 2030 onwards).","The scope of at least 20 workers and the way the right is carried out are in lk-63c980e7-bc52-41cc-9b94-653dd26fd52c.","Art. 17 belongs to the part concluded for an indefinite period, which a party can end with six months' notice. The fixed-term parts of the agreement, which end on 31 December 2026, do not include it. Changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","evidenceIds":["e1","e2"],"note":"This record holds the step of 5 days."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2030-01-01","evidenceIds":["e2"],"note":"Start of this step in art. 17 § 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"Last step in the text; no end date."},"verifiedOn":"2026-12-25"}}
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

## lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f

- inputSha256: `6181107fa964593b37f5403b691a98b1348d52e7d827d106980a2c683376027b`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f","kind":"threshold","title":"PC 124 individual training right, 2029: 4.5 days a year for a full-time worker in companies with at least 20 workers (CAO of 26 June 2023, art. 17 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2029 tot 31 december 2029: 4,5 - du 1er janvier 2029 au 31 décembre 2029: 4,5"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"Have an individual training right of 4.5 days a year, as a step of the sector's growth path under art. 53 § 2 of the Act of 3 October 2022.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act.","evidenceIds":["e3"]},{"text":"The growth path is to be filled as far as possible with weekday training under the agreement, monitored by Constructiv's committee.","evidenceIds":["e4"]}],"timing":[{"text":"The agreement (181689/CO/124) is generally binding by the royal decree of 12 August 2024 (Gazette of 27 August 2024). A binding decree can go back at most one year before its publication (art. 32 of the Act of 5 December 1968), so the agreement binds all PC 124 employers and workers within its scope from 27 August 2023. Art. 17 is concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"4.5 days a year.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, which joined rules with different periods. This record holds the step of 4.5 days. The original keeps its text and history.","All steps: lk-e14008f6-e857-4755-bb49-f61d6567a982 (2.5 days, 1 January 2023 to 31 December 2025), lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59 (3 days, 2026), lk-8b273089-e7b2-4dd2-a23b-de248cf6a789 (3.5 days, 2027), lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4 (4 days, 2028), lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f (4.5 days, 2029), lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192 (5 days, 2030 onwards).","The scope of at least 20 workers and the way the right is carried out are in lk-63c980e7-bc52-41cc-9b94-653dd26fd52c.","Art. 17 belongs to the part concluded for an indefinite period, which a party can end with six months' notice. The fixed-term parts of the agreement, which end on 31 December 2026, do not include it. Changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","evidenceIds":["e1","e2"],"note":"This record holds the step of 4.5 days."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e2"],"note":"Start of this step in art. 17 § 2."},"applicationUntil":{"status":"KNOWN","value":"2030-01-01","evidenceIds":["e2"],"note":"Exclusive: the next step starts on this day."},"verifiedOn":"2026-12-25"}}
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

## lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59

- inputSha256: `bcd38312427ab87644dea3b39d0a37dd45d4741bcf817a4723a6ba2d6c18af4e`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59","kind":"threshold","title":"PC 124 individual training right, 2026: 3 days a year for a full-time worker in companies with at least 20 workers (CAO of 26 June 2023, art. 17 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2026 tot 31 december 2026: 3 - du 1er janvier 2026 au 31 décembre 2026: 3 jours"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"Have an individual training right of 3 days a year, as a step of the sector's growth path under art. 53 § 2 of the Act of 3 October 2022.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act.","evidenceIds":["e3"]},{"text":"The growth path is to be filled as far as possible with weekday training under the agreement, monitored by Constructiv's committee.","evidenceIds":["e4"]}],"timing":[{"text":"The agreement (181689/CO/124) is generally binding by the royal decree of 12 August 2024 (Gazette of 27 August 2024). A binding decree can go back at most one year before its publication (art. 32 of the Act of 5 December 1968), so the agreement binds all PC 124 employers and workers within its scope from 27 August 2023. Art. 17 is concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"3 days a year.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, which joined rules with different periods. This record holds the step of 3 days. The original keeps its text and history.","All steps: lk-e14008f6-e857-4755-bb49-f61d6567a982 (2.5 days, 1 January 2023 to 31 December 2025), lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59 (3 days, 2026), lk-8b273089-e7b2-4dd2-a23b-de248cf6a789 (3.5 days, 2027), lk-8a597ddc-82d9-44c1-b009-7c657ea19ef4 (4 days, 2028), lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f (4.5 days, 2029), lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192 (5 days, 2030 onwards).","The scope of at least 20 workers and the way the right is carried out are in lk-63c980e7-bc52-41cc-9b94-653dd26fd52c.","Art. 17 belongs to the part concluded for an indefinite period, which a party can end with six months' notice. The fixed-term parts of the agreement, which end on 31 December 2026, do not include it. Changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","evidenceIds":["e1","e2"],"note":"This record holds the step of 3 days."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Start of this step in art. 17 § 2."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2"],"note":"Exclusive: the next step starts on this day."},"verifiedOn":"2026-12-25"}}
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

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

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

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### pc124-travel-cao-binding-2015-04-10 p-86ce34c41bf059fa55b0816c (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-travel-cao-binding-2015-04-10 p-f9690e14723a534efa59fd75 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
″passager″. vergoeding passagier.
```

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-099803f8e87e1387671a964d (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-07fb667b657e2a8c8f873841 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bij-
du 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,
paritaire de la construction, modifiant la convention collective de gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van
travail du 12 juin 2014 relative à l’intervention dans les frais de de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de
déplacement. tegemoetkoming in de reiskosten.
30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-fffa21a26c4704f4e255424a (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-7c48a25a1e09b89e24e97084 (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-ffa9e9e9a8fcf59d39dde69f (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 4. Conformément à l’article 4, alinéa 4 de la convention Art. 4. Conform artikel 4, 4de lid van de voormelde collectieve
collective de travail précitée du 12 juin 2014, les montants du arbeidsovereenkomst van 12 juni 2014, worden de bedragen van de
remboursement des frais de déplacement sont adaptés à la modification terugbetaling van de reiskosten aangepast aan de wijziging van de
des tarifs de la SNCB au 1er février 2016. Les barèmes A et B valables à tarieven van de NMBS per 1 februari 2016. De barema’s A en B geldig
partir du 1er février 2016 sont mis en annexe de la présente convention vanaf 1 februari 2016 zijn als bijlage bij deze collectieve arbeids-
collective de travail. overeenkomst gevoegd.
CHAPITRE IV. — Durée de validité HOOFDSTUK IV. — Geldigheidsduur
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-352e75901ce936080c8738a4 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-e36143b882a0bbc66224ad4f (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2021-12-16-risk-groups p-bd5aae6591be0008cf22eafb (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 11. In het kader van de in dit hoofdstuk Article 11. Dans le cadre des actions définies par
omschreven acties, hebben de regiomanagers, in ce chapitre, les managers de régions, dans le cadre
het kader van de opdrachten die hen worden des missions qui leur sont dévolues par l'article 74,
gegeven door artikel74, § 4 van de kader-cao onder § 4 de la CCT-cadre sont notamment chargés:
meer de taak:
1° de schoolplichtige jongeren te oriënteren naar 1° d'orienter les jeunes soumis à l'obligation
het bouwonderwijs of naar alternerende scolaire vers l'enseignement construction ou
trajecten; vers des trajets d'alternance;
2° bedrijfsstages te zoeken voor jongeren uit het 2° de reehereher des stages en entreprises pour
voltijds onderwijs; les jeunes de l'enseignement de plein exercice;
3° de jongeren te informeren over de 3° d'informer les jeunes sur les métiers de la
bouwberoepen; construction;
4° de overgang van afgestudeerden van het 4° d'organiser le passage vers les entreprises des
voltijds bouwonderwijs naar de ondernemingen diplômés de l'enseignement construction de
te organiseren. plein exercice.
Hoofdstuk 5 - Bijkomende acties ter Chapitre 5 - Actions complémentaires de
ondersteuning en bevordering van de soutien et de promotion de l'emploi des
tewerkstelling van de jongeren: jeunes: emplois-tremplin construction
ingroeibanen bouw
Afdeling 1. Definitie en toepassingsgebied Section 1. Définition et champ d'application
```

### pc124-cao-2021-12-16-risk-groups p-6b681dc62ee6d4de741d1815 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 12. De regeling van de ingroeibanen bouw Article 12. Le régime des emplois-tremplin
is een regeling van tijdelijke begeleiding van de bij construction est un régime d'accompagnement
```

### pc124-cao-2021-12-16-risk-groups p-cdfa9a81c3ca9ce69f90e45b (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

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

### pc124-cao-2021-12-16-risk-groups p-33516a311fb5fc5763025bcb (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Afdeling 2. De begeleider Section 2. L'accompagnant
```

### pc124-cao-2021-12-16-risk-groups p-3abb538ec35981f5437222c8 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 17. De werkgever ziet erop toe dat de Article 17. L'employeur veille à ce que
begeleider op dezelfde arbeidsplaats wordt l'accompagnant soit occupé sur le même lieu de
tewerkgesteld als de jonge arbeider waarvoor hij travail que le jeune ouvrier dont il a la responsabilité.
instaat. De werkgever moet de begeleider die L'employeur est tenu de remplacer l'accompagnant
gedurende een aaneengesloten periode van 6 qui est absent de l'entreprise pendant une période
weken afwezig is, vervangen en er Constructivover continue de plus de 6 semaines et d'en informer
inlichten. Constructiv.
Risicogroepen - CAO -16/12/2021 - CCT - Groupes à risque - 6
Afdeling 3. Rechten en plichten van de partijen Section 3. Droits et obligations des parties
```

### pc124-cao-2021-12-16-risk-groups p-1b9e124ac837140486b62231 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 18. De regeling van de ingroeibanen bouw Article 18. Le régime des emplois-tremplin
verplicht: construction comporte l'obligation:
II de werkgever erover te waken dat de jonge Il pour l'employeur, de veiller à ce que le jeune
arbeider de nodige begeleiding en opleiding ouvrier bénéficie de l'encadrement et de la
krijgt om de specifieke beroepstechnieken formation nécessaires à l'acquisition des
en -procédés aan te leren; techniques et procédés propres à l'exercice de
son métier;
II de jonge arbeider een aanvullende theoretische Il pour le jeune ouvrier, de suivre une formation
opleiding te volgen die verband houdt met de théorique complémentaire en rapport avec
uitoefening van zijn beroep. l'exercice de son métier.
Artikel19. §1. Het loon van de jonge arbeider wordt Article 19. §1er• Le salaire du jeune ouvrier est
als volgt vastgesteld: déterminé comme suit:
a) jongeren met een bouwopleiding: categorie IA a) jeune qui dispose d'une formation construction:
conform artikel 5 van de cao van 12 juni 2014 - catégorie lA conformément à l'article 5 de la CCT
arbeiderscategorieën (registratienummer: du 12 juin 2014 - catégories d'ouvriers
123570/CO/124), (na d'enregistrement: 123570/CO/124),
b) jongeren zonder een bouwopleiding: categorie I b) jeune qui ne dispose pas d'une formation
conform artikel 4 van de cao van 12 juni 2014 - construction: catégorie I conformément à l'article 4
arbeiderscategorieën, de la CCT du 12 juin 2014 - catégories d'ouvriers;
```

### pc124-cao-2021-12-16-risk-groups p-040cca4c52c98578a77ea196 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de §2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv bepaalt wat onder statuts de Constructiv détermine ce qu'il y a lieu
bouwopleiding wordt verstaan. d'entendre par formation construction.
Afdeling 4. Organisatie van de aanvullende Section 4. Organisation de la formation
theoretische opleiding théorique complémentaire
```

### pc124-cao-2021-12-16-risk-groups p-975c09c8986947738398f133 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 26. Uiterlijk op het einde van de 6de maand, Article 26. Au plus tard à la fin du 6éme mois,
zal de werkgever een functionneringsgesprek met l'employeur aura un entretien de fonctionnement
de jonge arbeider hebben op basis van een model avec le jeune ouvrier sur la base d'un modèle établi
dat door Constructiv werd opgesteld. par Constructiv.
Artikel27. Voor zover de overeenkomst bedoeld bij Article 27. Pour autant que le contrat visé à l'article
```

### pc124-cao-2021-12-16-risk-groups p-231dfe8a48c62a2a560c95d4 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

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

### pc124-cao-2021-12-16-risk-groups p-bce7ab4ee4b5f48ba717d3d0 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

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

### pc124-cao-2021-12-16-risk-groups p-790fd65d65861e4d6c11b67f (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 29. De door artikelen 27 en 27bis bepaalde Article 29. Les primes définies aux articles 27 et 28
premies worden binnen de grenzen van de sont payées dans les limites des disponibilités
beschikbare middelen van Constructiv uitbetaald. budgétaires de Constructiv.
Hoofdstuk 6 - Algemene steunmaatregel Chapitre 6 - Mesure générale de soutien à
voor alle acties ten bate van de toutes les actions en faveur des groupes
doelgroepen bedoeld in de hoofdstukken 2 cibles visés aux chapitres 2 à 5 de cette
tot 5 van deze overeenkomst convention
```

### pc124-cao-2021-12-16-risk-groups p-f3d0cbb4f3121e966ef1f69e (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
§ 4. Met naleving van de percentages die zijn § 4. Dans le respect des pourcentages fixés dans
vastgesteld in de paragrafen 2 en 3 kan het les paragraphes 2 et 3, le Comité de gestion prévu
Beheerscomité bedoeld in artikel23 van de statuten à l'article 23 des statuts de Constructiv peut
van Constructiv bepalen welke doelgroepen déterminer un ordre de priorité dans les différents
bedoeld bij de artikelen 1 en 2 van het koninklijk groupes-cibles visés par les articles 1 et 2 de l'arrêté
besluit van 19 februari 2013 tot uitvoering van artikel royal du 19 février 2013 d'exécution de l'article 189,
189, vierde lid, van de wet van 27 december 2006 alinéa 4, de la loi du 27 décembre 2006 portant des
houdende diverse bepalingen (I) voorrang moeten dispositions diverses (I).
krijgen.
```

### pc124-cao-2021-12-16-risk-groups p-cc15dd9001cfcc88ad9f7d7a (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 34. Deze overeenkomst wordt gesloten voor Article 34. Cette convention est conclue pour une
een bepaalde duur. Zij treedt in werking op 1 januari durée déterminée. Elle entre en vigueur le 1er
2021 en verstrijkt op 31 december 2022. janvier 2021 et expire le 31 décembre 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Chapitre 5 pendant la période
gesloten overeenkomstig de bepalingen van de validité déterminée à l'alinéa 1er.
Hoofdstuk 5.
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 11
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-81de14b4343547a1d5163fa1 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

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

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-410a1f8e4460fff1ea4b5e0f (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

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

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-9d64f5e0a3db32280761db97 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-61e0d59ff182cf08b5e3cfd6 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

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

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-3bfb6d98de4a02b9f4b16762 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-8220d9e19788b00445e04ddd (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Art. 26. Uiterlijk op het einde van de 6de maand, zal de werkgever een functionneringsgesprek met de jonge arbeider hebben op basis van een model dat door Constructiv werd opgesteld.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-72f270dfdf7203208cea3a5e (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult.
Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-a77e2baf103be1ce379f10a1 (cited by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Art. 28. Na een jaar tewerkstelling in de regeling van de bouwingroeibaan (BIB), kent Constructiv een premie van 700 EUR toe aan de jongere die een door de gemeenschappen en gewesten georganiseerde alternerende opleiding heeft gevolgd en met succes heeft voltooid, die door het in artikel 23 van de statuten van Constructiv bedoelde Beheerscomité is erkend en die daarna werd aangeworven door een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB).
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt, zo nodig, de aanvullende praktische modaliteiten voor de betaling van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-6fad9b5dc70a699a64b67a0b (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Art. 29. De door artikelen 27 en 27bis bepaalde premies worden binnen de grenzen van de beschikbare middelen van Constructiv uitbetaald.
HOOFDSTUK VI. - Algemene steunmaatregel voor alle acties ten bate
van de doelgroepen bedoeld in de hoofdstukken II tot V van deze overeenkomst
```

### pc124-cao-2021-12-16-risk-groups p-3ecfac934007872177af1199 (context by lk-26e23584-94ec-4cf6-a04c-af585374b4ab)

```text
Artikel 30. Voor de verwezenlijking van de in deze Article 30. Pour la réalisation des objectifs visés par
overeenkomst beoogde doelstellingen kan cette convention, Constructiv peut intervenir:
Constructiv bijdragen:
1° tot de financiering van een specifiek collectief 1° dans le financement d'un programme collectif
steunprogramma ten bate van de spécifique d'aide en faveur des centres de
opleidingscentra; formation;
2° tot het medebeheer en de cofinanciering van de 2° dans la cogestion et le cofinancement des
opleidingsacties verduidelijkt in de actions de formation précisées dans les
samenwerkingsovereenkomsten met de VDAB, conventions de collaboration avec Ie FOREm,
de FOREm, Bruxelles-Formation en het le VDAB, Bruxelles-Formation et le Arbeitsamt;
Arbeitsamt;
3° tot de oprichting van een netwerk van punten 3° dans la création d'un réseau de points de
waar de vraag en het aanbod van rencontre entre l'offre et la demande de main-
arbeidskrachten elkaar kunnen vinden. d'œuvre.
Constructiv kan bijdragen tot de financiering: Constructiv peut intervenir dans le financement:
1° van een specifiek steunprogramma; 1° d'un programme spécifique d'aide;
2° van didactisch materiaal; 2° du matériel didactique;
3° van bouwmaterialen; 3° des matériaux de construction;
4° van premies voor tewerkstelling en opleiding, 4° des primes à l'emploi et à la formation définies,
omschreven, krachtens artikel 55 van de en application de l'article 55 de la CCT-cadre,
```

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Service public fédéral Emploi, Travail et Federale overheidsdienst
Concertation sociale Werkgelegenheid, Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE ALGEMENE DIRECTIE
RELATIONS COLLECTIVES DU COLLECTIEVE ARBEIDSBE-
TRAVAIL TREKKINGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? 181689/CO/124 CAO nr. 181689/CO/124
du 26/06/2023 van 26/06/2023
Correction du texte néerlandais : Verbetering van de Nederlandstalige tekst:
Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt
comme suit: « ... een aanmoedigingspremie van verbeterd worden : " ... een aanmoedigingspre-
€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die
zijn eerste opleidingsjaar heeft voltooid op met succes zijn eerste opleidingajaar heeft
voorwaarde dat ... ». voltooid op voorwaarde dat ... ".
L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-
suit: « ... die gedurende een aaneengesloten peri- den: " ... die gedurende een aaneengesloten pe-
ode van meer dan zes weken afwezig is, ... ». riode van meer dan zes weken afwezig is, ... ".
```

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Correction du texte français : Verbetering van de Franstalige tekst:
Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd
« Chapitre-4 5. Le régime des formations ... ». worden: "Chapitre-4 5. Le régime des forma-
tions ... ".
Correction dans les deux langues : Verbetering van beide talen:
Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet "Afdeling I."
supprimée. geschrapt worden."
Décision du Beslissing van
n :.l
Neerlegging-Dépôt: 24107/2023
Regisl.-Enregistr.: 21/08/2023
W: 181689/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Organisatie van opleidings- en Organisation des régimes de
tewerkstellingsstelsels formation et d'emploi
Titel I. Algemene bepalingen Titre 1er• Dispositions générales
Hoofdstuk 1. Toepassingsgebied, Chapitre 1er• Champ d'application,
referenties en definities références et définitions
```

### pc124-cao-2023-06-26-training-employment p-17462de56474b17cf070df18 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Artikel 1. Deze overeenkomst is van toepassing op Article 1er• Cette convention est applicable aux
de werkgevers van de ondernemingen die onder employeurs et aux ouvriers des entreprises qui
het Paritair Comité voor het Bouwbedrijf ressortissent à la Commission Paritaire de la
ressorteren en op de arbeiders die zij tewerkstellen. Construction.
Onder arbeiders wordt verstaan de arbeiders en ar- Par ouvriers, on entend les ouvriers et ouvrières.
beidsters.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-6fb6f9b06cf3b552c9993be8 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE
WETTEN, DECRETEN, ORDONNANTIES EN VERORDENINGEN
LOIS, DECRETS, ORDONNANCES ET REGLEMENTS
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/202832] [2024/202832]
12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 juin 2023, conclue au sein de la
26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à l’organisation
betreffende de organisatie van opleidings- en tewerkstellingsstel- des régimes de formation et d’emploi (1)
sels (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-8068c2dc14a2949aa9da50f5 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers Article 1er. Cette convention est applicable aux employeurs et aux
van de ondernemingen die onder het Paritair Comité voor het ouvriers des entreprises qui ressortissent à la Commission paritaire de
bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen. la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et ouvrières.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0fc40ce24092c291da26dd52 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
§ 4. Het uitvoerend bureau van het regionale platform van Constructiv § 4. Le bureau exécutif de la plateforme régionale de Constructiv
Building on People (BOP) is paritair samengesteld uit vertegenwoor- Building on People (BOP), composé, de manière paritaire, de représen-
digers van de patronale en syndicale organisaties van de bouwsector. tants des organisations patronales et syndicales du secteur de la
Het spant zich over het algemeen in om : construction s’efforce de manière générale :
- bouwopleidingen te bevorderen; - de promouvoir la formation dans les métiers de la construction;
- de beroepsoriëntatie van met name de jongeren naar de bouwsector - de stimuler l’orientation professionnelle, notamment des jeunes,
te stimuleren; vers les emplois dans le secteur de la construction;
- de bijzonderheden van de plaatselijke arbeidsmarkt te analyseren - d’analyser les particularités du marché local du travail et d’en tirer
en er de lessen uit te trekken voor de volbrenging van de algemene les enseignements pour l’accomplissement de l’action générale de
promotieactie. promotion.
TITEL VI. — Slotbepalingen TITRE VI. — Dispositions finales
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-25ced9cd9132df652cf7c6dd (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
Art. 82. § 1. Onder voorbehoud van artikel 1 en van hoofdstuk I van Art. 82. § 1er. Sous réserve de l’article 1er et du chapitre Ier du titre
titel III die worden onderworpen aan afzonderlijke bepalingen met III qui font l’objet de dispositions distinctes quant à leur durée de
betrekking tot hun geldigheidsduur, wordt deze collectieve arbeids- validité, cette convention collective de travail est conclue pour une
overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin
1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5a94dd69d9d4f1ec3f394453 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
§ 2. Artikel 1 en de bepalingen van hoofdstuk I van titel III van deze § 2. L’article 1er et les dispositions du chapitre Ier du titre III de cette
overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en
werking op 1 januari 2023. Dit onderdeel van deze overeenkomst kan vigueur le 1er janvier 2023. Cette partie de la convention peut être
worden opgezegd door één der partijen met een opzegtermijn van dénoncée par chacune des parties moyennant un préavis de six mois,
zes maanden betekend bij een ter post aangetekende brief gericht aan notifié par lettre recommandée à la poste adressée au président de la
de voorzitter van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 12 aoù̂t 2024.
12 augustus 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5c92c18ff1920566e9a21bf2 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Art. 48. § 1. De meester-mentor is verplicht alle noodzakelijke Art. 48. § 1er. Le maître-mentor est tenu de développer toutes les
initiatieven te nemen voor de praktische en theoretische opleiding van actions nécessaires à la formation pratique et théorique de l’ouvrier
de arbeider waarvoor hij instaat. dont il a la responsabilité.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-adfc99af00704334efd41c91 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
§ 2. De werkgever ziet erop toe dat de meester-mentor op dezelfde § 2. L’employeur veille à ce que le maître-mentor soit occupé sur le
arbeidsplaats wordt tewerkgesteld als de arbeider waarvoor hij instaat. même lieu de travail que l’ouvrier dont il a la responsabilité.
De werkgever moet de meester-mentor die gedurende een aaneenge- L’employeur est tenu de remplacer le maître-mentor qui est absent de
sloten periode van meer dan 6 weken afwezig is, vervangen en l’entreprise pendant une période continue de plus de 6 semaines et d’en
Constructiv erover inlichten. informer Constructiv.
Afdeling 3. — Bijlage bij de arbeidsovereenkomst Section 3. — Annexe au contrat de travail
er
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-cebf55e7cf24a249ca03bea0 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Art. 49. §1. Ten laatste binnen de 30 dagen vanaf het begin van het Art. 49. § 1 . Une annexe au contrat de travail est établie au plus
mentortraject wordt een bijlage bij de arbeidsovereenkomst opgemaakt. tard dans les 30 jours du début du trajet d’accompagnement. Cette
Deze bijlage wordt door de werkgever, de arbeider en Constructiv annexe est signée par l’employeur, l’ouvrier et Constructiv.
ondertekend.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2023-06-26-training-employment p-8da58a11db1ffa490d618585 (context by lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
1 van deze overeenkomst de drempel van 20 de cette convention atteint le seuil de 20
werknemers bereikt, moet worden verwezen naar travailleurs, il y a lieu de se référer aux règles
de regels van artikel 50 , § 2, van deze wet. fixées par l'article 50 , § 2 de cette loi.
```

### pc124-cao-2023-06-26-training-employment p-8258c04deb2cd7f9796c69db (cited by lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la
groeipad in de zin van artikel 50 van deze wet om trajectoire de croissance au sens de l'article 50 de
een individueel recht op opleiding van 5 dagen te cette loi pour arriver à un droit individuel à la
bereiken voor een voltijdse tewerkgestelde formation de 5 jours pour un travailleur occupé à
werknemer als volgt gedefinieerd: temps plein est définie comme suit:
- van 1 januari 2023 tot 31 december 2025: 2,5 - du 1er janvier 2023 au 31 décembre 2025: 2,5
dagen per jaar, jours par an,
- van 1 januari 2026 tot 31 december 2026: 3 - du 1er janvier 2026 au 31 décembre 2026: 3 jours
dagen per jaar, par an,
- van 1 januari 2027 tot 31 december 2027: 3,5 - du 1er janvier 2027 au 31 décembre 2027 : 3,5
dagen per jaar, jours par an,
- van 1 januari 2028 tot 31 december 2028: 4 - du 1er janvier 2028 au 31 décembre 2028: 4 jours
dagen per jaar, par an,
- van 1 januari 2029 tot 31 december 2029: 4,5 - du 1er janvier 2029 au 31 décembre 2029: 4,5
dagen per jaar, jours par an,
- vanaf 1 januari 2030: 5 dagen. - à partir du 1er janvier 2030 : 5 jours.
Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à
tewerkgesteld en/of die niet door een temps plein et/ou qui ne sont pas couverts par un
arbeidsovereenkomst zijn verbonden gedurende contrat de travail pendant toute l'année calendrier,
het ganse kalenderjaar, wordt het recht op opleiding le droit à la formation est déterminé conformément
```

### pc124-cao-2023-06-26-training-employment p-58891b24c28186e374293b86 (cited by lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
vastgesteld overeenkomstig artikel50, §3 van deze à l'article 50, §3 de cette loi.
wet.
Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au
weekdagopleidingen in de zin van deze maximum par des formations en semaine au sens
overeenkomst. Hiertoe zal een continue monitoring de cette convention. A cette fin, un monitoring
gebeuren door het Beheerscomité bedoeld in artikel continu sera assuré par le comité de gestion prévu
23 van de statuten van Constructiv. à l'article 23 des statuts de Constructiv.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -7
```

### pc124-cao-2023-06-26-training-employment p-e6612c2d5ba609ca04a2348d (context by lk-2dee69d0-8d62-4ea4-87e1-1817bb5d8192, lk-3fe2170f-fd01-45c7-bdfa-58b8ffb0d40f, lk-5e9f9405-72d9-4bc9-ad38-8c5ab5d8ce59)

```text
§ 3. Voor de toepassing van Titelill van deze CAO § 3. Pour l'application du Titre III de cette CCT, on
wordt verstaan onder: entend par:
a) formele opleiding: door lesgevers of sprekers a) formation formelle: les cours et stages conçus
ontwikkelde cursussen en stages. Deze par des formateurs ou des orateurs. Ces
opleidingen worden gekenmerkt door een hoge formations sont caractérisées par un haut degré
graad van organisatie van de opleider of d'organisation du formateur ou de l'institution de
opleidingsinstelling. Ze gaan door op een plaats die formation. Elles se déroulent dans un lieu
duidelijk van de werkplek gescheiden is. Ze richten nettement séparé du lieu de travail. Ces formations
zich tot een groep cursisten. Die opleidingen s'adressent à un groupe d'apprenants. Ces
kunnen ontwikkeld en beheerd worden door de formations peuvent être conçues et gérées par
onderneming zelf of door een externe instelling; l'entreprise elle-même ou par un organisme
extérieur à l'entreprise;
b) informele opleiding: de opleidingsactiviteiten, b) formation informelle: les activités de formation,
andere dan deze bedoeld onder a) die rechtstreeks autres que celles visées sous a), et qui sont en
betrekking hebben op het werk. Deze opleidingen relation directe avec le travail. Ces formations sont
worden gekenmerkt door een hoge graad van caractérisées par un haut degré d'auto-
zelforganisatie door de individuele leerling of door organisation par l'apprenant individuel ou par un
een groep leerlingen met betrekking tot de tijd, de groupe d'apprenants en ce qui concerne l'horaire,
plaats en de inhoud, een inhoud die gekozen wordt le lieu et le contenu, un contenu déterminé en
volgens de individuele behoeften van de cursist op fonction des besoins individuels de l'apprenant sur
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

### pc124-cao-2014-06-12-travel-costs p-9c0feb78f18b845b6f432a69 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2014-06-12-travel-costs p-bec3c5dc9ce277027d7cfd9f (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2014-06-12-travel-costs p-b1a9757e52a3e8c61431a4ed (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2014-06-12-travel-costs p-c31e6888f673350d891241db (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2014-06-12-travel-costs p-f91e917284f34772f988015d (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de
mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 l'indemnité de mobilité visés aux articles 4 et 5 de la
van deze cao. De fietsvergoeding bedraagt € 0,22 présente CCT. L'indemnité de déplacement à
per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### pc124-cao-2016-02-11-travel-baremas p-e24172c63dd45c4a7977409e (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (cited by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (context by lk-4c0758e1-a6d5-407f-b86e-24cff272902b)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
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

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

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

