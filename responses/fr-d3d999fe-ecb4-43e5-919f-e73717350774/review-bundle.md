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
  "seconds": 15.3,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.1,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 }
]
```

## lk-10c88563-4a14-41fc-a328-04c11ca6f543

- inputSha256: `50babc865f9a1bdee0e2ad64bd0d47b7fcb6452750efeea89b6a72fb825bc971`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1d1b5280e369e0b2e0b13704 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e84ba9eb92ad5172f43d09f (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10c88563-4a14-41fc-a328-04c11ca6f543","kind":"reference","title":"Brussels compensation for shops affected by road works (ministerial decree of 4 April 2019, art. 6): the Director-General confirms infringements and sets the control arrangements and the conditions for repayment","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1d1b5280e369e0b2e0b13704","quote":"Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."},{"id":"e3","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1d1b5280e369e0b2e0b13704","quote":"On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-0751ae05edb8f84ad187c0db","quote":"Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e10","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."}],"actor":{"text":"The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.","evidenceIds":["e1","e2"]},"action":{"text":"Confirms infringements, sets the control arrangements and sets the conditions for paying back the aid, and signs the related letters, without a limit on the amount.","evidenceIds":["e2"]},"conditions":[{"text":"Confirming an infringement means the decision of the Director-General that recognises that an infringement exists.","evidenceIds":["e3"]},{"text":"The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018).","evidenceIds":["e4"]},{"text":"The same powers belong to the official who replaces the Director-General during a temporary absence (art. 8) and to all hierarchical superiors of the Director-General (art. 10).","evidenceIds":["e5","e6"]},{"text":"The Director-General may pass on all or part of these powers by a written act, which must be sent without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit (art. 11).","evidenceIds":["e7"]},{"text":"The Director-General signs with the words \"Au nom du Ministre\" (in the name of the minister) (art. 9).","evidenceIds":["e8"]}],"exceptions":[{"text":"The minister for the economy keeps the right to take over a file (art. 12).","evidenceIds":["e9"]}],"timing":[{"text":"Started on 4 April 2019 (art. 14). Whether the decree still applies today is UNKNOWN.","evidenceIds":["e10"]}],"limitations":["Art. 86 of the ordinance gives the checks themselves to officials appointed by the Government.","Whether this decree still applies is UNKNOWN. Justel lists a ministerial decree of 18 June 2025 (NUMAC 2025004846, Gazette of 1 July 2025) on the delegation of powers under the same arts. 84 to 86, and an act of the Director-General of 25 March 2025 that passes on powers for aid to businesses. Neither text is archived.","The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.","Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.","The French text was read; the Dutch text of this decree is not archived.","Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power over infringements, control and repayment conditions.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-04","evidenceIds":["e10"],"note":"Art. 14. The decree was published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN."},"applicationUntil":{"status":"UNKNOWN","note":"A ministerial decree of 18 June 2025 on the same subject exists but is not archived. Whether and when it replaced this decree is UNKNOWN."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","evidenceIds":["e2"],"note":"Atomic successor: the power over infringements, control and repayment conditions."}]}
```

## lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928

- inputSha256: `b5ee8185459c225da429187aa4d4ea33416bb5c6596c4f6c92abfd0b1f329d4b`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-e13d9cb3a07979bae0b41847 (context), arei-amendment-royal-decree-2026-07-20/p-871f20b189d407abda5374df (cited), arei-amendment-royal-decree-2026-07-20/p-9e962b10a4ccd34d25c23d69 (context), electrical-installations-book-3-2025-nl/p-0688a33898a620c24f98f819 (context), electrical-installations-book-3-2025-nl/p-1a4fe1b060e63b59645a28b7 (cited), electrical-installations-book-3-2025-nl/p-ea433ac2ea7acff33d424773 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context), electrical-installations-book-3-2025-nl/p-163de6604b830f67bf4d09d3 (context), electrical-installations-book-3-2025-nl/p-e93ce65b2ae657aaaaac973b (cited), electrical-installations-book-3-2025-nl/p-78518074a30c1f232e1ecfe1 (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20-gazette/p-d98e891945eb14fc361af3fe (cited), arei-amendment-royal-decree-2026-07-20-gazette/p-226a1e217a2fe787e9ba62ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928","kind":"amendment","title":"AREI Book 3, point d.7 (royal decree of 20 July 2026, art. 25): title d.7.1 disappears and table 7.10 becomes table 7.9","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"Art. 25. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.7., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"1° de titel van het punt d.7.1. wordt opgeheven;"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"5° in het vroegere punt d.7.1., tweede streepje, tweede alinea, worden de woorden \"tabel 7.10.\" vervangen door de woorden \"tabel 7.9.\";"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"6° in het vroegere punt d.7.1., tweede streepje, wordt de tabel 7.10 vernummerd en wordt tabel 7.9.;"},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"9° in het vroegere punt d.7.1., derde streepje, eerste alinea, worden de woorden \"tabel 7.10.\" vervangen door de woorden \"tabel 7.9.\";"},{"id":"e6","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-1a4fe1b060e63b59645a28b7","quote":"Tabel 7.10. Herleidingsfactor van de doorsnede voor volle staven in gewalst staal"},{"id":"e7","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."},{"id":"e8","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-e93ce65b2ae657aaaaac973b","quote":"1e categorie 1000 < U  50000\nHoogspanning\n2e categorie U > 50000"},{"id":"e9","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e10","sourceId":"arei-amendment-royal-decree-2026-07-20-gazette","passageId":"p-d98e891945eb14fc361af3fe","quote":"BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE"}],"actor":{"text":"The royal decree of 20 July 2026, which amends point d.7 of subsection 7.1.6.3 of AREI Book 3. The article names no person who must act.","evidenceIds":["e1"]},"action":{"text":"Removes the title of point d.7.1 and renumbers table 7.10 (reduction factor of the section for solid bars in rolled steel) to table 7.9, with the references to it.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Since the same date, points d.1 to d.10 apply only to supports of low-voltage overhead lines and of high-voltage overhead lines of the first category (art. 17).","evidenceIds":["e7"]},{"text":"High voltage of the first category is above 1,000 V and up to 50,000 V alternating current; the second category is above 50,000 V.","evidenceIds":["e8"]}],"timing":[{"text":"Applies since 1 October 2026: the first day of the second month after the month of publication (10 August 2026).","evidenceIds":["e9","e10"]}],"limitations":["The rule is about supports of overhead lines for the transmission and distribution of electricity (AREI Book 3, chapter 7.1). It is not about electrical installations in buildings or on construction sites.","The content of the table is not changed by this article.","The former table 7.9 (allowed stresses) became table 7.8 (art. 24). A reference to \"table 7.9\" in a design made before 1 October 2026 therefore points to another table.","The earlier text was read in version 05 of Book 3 (28 October 2024). The royal decree of 5 March 2023, which also changed Book 3, is not archived, and changes between that version and the decree of 20 July 2026 were not checked.","This record is not a design rule on its own. Design work needs the full text of Book 3 with its tables.","Split on 24 December 2026 from lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1; this record states only the removed title d.7.1 and the new number of table 7.10.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e9","e10"],"note":"Art. 36, with publication in the Belgian Official Gazette of 10 August 2026. The Justel page shows 10 August 2026 as the start date, but that is the day of publication."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1","evidenceIds":["e2"],"note":"Atomic successor: the removed title d.7.1 and the new number of table 7.10."}]}
```

## lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5

- inputSha256: `a93a96f4e7f946d2f5a622ff1b15f0852ac87ae4868e167954f5ccd3ca5e454d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-119c1dae1f1d1b08ae06e98b (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-f02fc436399ae77cc42e4a90 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-5ac6adf451b27fc48ff959b6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7ee85cd1a6cdf5056db532c5 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-abe61b33f1ef1f0216e24513 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b941a2d4822eb027685c83ba (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-2f7a60fb09d6c2900bd74227 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-a5ae1b8e5433ad8f0388f712 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-394db9189eccde7d47ba36c6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-320cfcfa2d92a60e752a3688 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-d94155f88de956bb924113cc (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-21acf5460512413119b945dc (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-51de493f733ea03a4772a511 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-4490f5603c8ded1abd5847bd (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-0b30a758b858acbfaff4d162 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-2348d2295bdd2d5fe87eaf70 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-f336c767941fd9c75cf0cfea (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c7e1742c350b913bf23817ed (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-4473e94d7611b74f70bbbc91 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-51918a6184c07616a49b9823 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-cc3dc3d73a9979fa634a0a95 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-08c7b864b09dfe726daa3857 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-fd32e1b8adcf9b0c9c06a273 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b84883c749fbaf0495b9bd11 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-air-quality-decree-2026-10-01/p-0b087a0aca6344a40fbe71bf (context), flemish-air-quality-decree-2026-10-01/p-3b8c9b1ab66197682e0e280e (cited), flemish-air-quality-decree-2026-10-01/p-b82d4a29d061220966a1dae5 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4fa2979ba6d70d422af6c728 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-174b689b379f7c67c2f1555e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-36d787101fce6d71e4cc6449 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5","kind":"threshold","title":"VLAREM II annex 2.5.3.1, table 1: ambient air limit values for PM10 and PM2.5 in Flemish zones, to be reached by 1 January 2030 unless the date is postponed for a zone","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f02fc436399ae77cc42e4a90","versionStart":"2026-12-11","quote":"Er wordt voor gezorgd dat de niveaus van verontreinigende stoffen in de lucht in de volledige zones de grenswaarden, vermeld in afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, niet overschrijden."},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-abe61b33f1ef1f0216e24513","versionStart":"2026-12-11","quote":"46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-a5ae1b8e5433ad8f0388f712","versionStart":"2026-12-11","quote":"De Vlaamse Milieumaatschappij voert in al haar zones beoordelingen uit van de luchtkwaliteit voor de verontreinigende stoffen, vermeld in artikel 2.5.2.2.1, overeenkomstig de criteria, vermeld in paragraaf 2 tot en met 6, en conform bijlage 2.5.3.4, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-d94155f88de956bb924113cc","versionStart":"2026-12-11","quote":"11° grenswaarde: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld met als doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen, en dat binnen een bepaalde termijn moet worden bereikt en, als het eenmaal is bereikt, niet meer mag worden overschreden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f02fc436399ae77cc42e4a90","versionStart":"2026-12-11","quote":"De naleving van het eerste tot en met het derde lid wordt beoordeeld conform bijlage 2.5.3.4, die bij dit besluit is gevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-7ee85cd1a6cdf5056db532c5","versionStart":"2026-12-11","quote":"21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;"},{"id":"e9","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-51de493f733ea03a4772a511","versionStart":"2026-12-11","quote":"In zones waar de niveaus van verontreinigende stoffen in de lucht lager zijn dan de respectieve grenswaarden, vermeld in afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, worden de niveaus van die verontreinigende stoffen beneden de grenswaarden gehouden."},{"id":"e10","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f02fc436399ae77cc42e4a90","versionStart":"2026-12-11","quote":"Het tijdstip waarop aan de grenswaarden moet worden voldaan, vermeld in tabel 1 van afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, mag worden uitgesteld conform artikel 2.5.2.4.1/1."},{"id":"e11","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-2348d2295bdd2d5fe87eaf70","versionStart":"2026-12-11","quote":"Als in een bepaalde zone overeenstemming met de grenswaarden voor zwevende deeltjes (PM10 en PM2,5), stikstofdioxide, benzeen of benzo(a)pyreen niet kan worden bereikt op het uiterste tijdstip, vermeld in tabel 1 van afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, mag de Vlaamse Minister de tijdstippen voor die specifieke zone uitstellen met een periode die door een routekaart inzake luchtkwaliteit wordt gerechtvaardigd, als voldaan is aan de voorwaarden, vermeld in paragraaf 2, tot een van de volgende data:"},{"id":"e12","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-2348d2295bdd2d5fe87eaf70","versionStart":"2026-12-11","quote":"1° tot 1 januari 2040, als dat gerechtvaardigd is op grond van locatiespecifieke dispersiekarakteristieken, orografische randvoorwaarden, ongunstige klimatologische omstandigheden, grensoverschrijdende bijdragen, of als de noodzakelijke verminderingen alleen kunnen worden bereikt door een aanzienlijk deel van de bestaande huishoudelijke verwarmingssystemen te vervangen die de bron zijn van verontreiniging die overschrijdingen veroorzaakt;"},{"id":"e13","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-2348d2295bdd2d5fe87eaf70","versionStart":"2026-12-11","quote":"2° tot 1 januari 2035, als dat gerechtvaardigd is door prognoses waaruit blijkt dat zelfs als er rekening wordt gehouden met het verwachte effect van doeltreffende luchtverontreinigingsmaatregelen die in de routekaart inzake luchtkwaliteit zijn vastgesteld, niet aan de grenswaarden kan worden voldaan uiterlijk op het tijdstip waarop aan de grenswaarden moet worden voldaan."},{"id":"e14","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-2348d2295bdd2d5fe87eaf70","versionStart":"2026-12-11","quote":"Als een tijdstip waarop aan de waarden moet worden voldaan conform het eerste lid, 2°, is uitgesteld, maar uiterlijk op dat uitgestelde tijdstip niet aan de grenswaarden kan worden voldaan, kan de Vlaamse Minister dat tijdstip voor die specifieke zone voor een tweede en laatste keer uitstellen met een periode die niet langer is dan twee jaar na het einde van de eerste uitstelperiode en die gerechtvaardigd is op grond van een geactualiseerde routekaart inzake luchtkwaliteit, als aan de voorwaarden, vermeld in paragraaf 2, is voldaan. De routekaart wordt vastgesteld door de Vlaamse Regering."},{"id":"e15","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f336c767941fd9c75cf0cfea","versionStart":"2026-12-11","quote":"7° als een tijdstip waarop aan de grenswaarden moet worden voldaan conform paragraaf 1, tweede lid, wordt uitgesteld, blijkt uit de geactualiseerde routekaart inzake luchtkwaliteit, vermeld in paragraaf 1, tweede lid, dat:\na) de eerste routekaart inzake luchtkwaliteit is uitgevoerd of dat er stappen zijn ondernomen om ze uit te voeren; en\nb) de eerste routekaart inzake luchtkwaliteit wordt aangevuld met een analyse waaruit blijkt dat de oorspronkelijke nalevingsprognoses, vermeld in punt 3°, niet zijn uitgekomen."},{"id":"e16","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f336c767941fd9c75cf0cfea","versionStart":"2026-12-11","quote":"§2. De Vlaamse Minister mag conform paragraaf 1 een tijdstip waarop aan de waarden moet worden voldaan, uitstellen als aan de volgende voorwaarden is voldaan:\n1° voor de zone waarvoor het uitstel moet gelden, is uiterlijk op 31 december 2028 een routekaart inzake luchtkwaliteit opgesteld die aan de vereisten, vermeld in artikel 2.5.2.4.1 §6, §7 en §8, voldoet;"},{"id":"e17","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f336c767941fd9c75cf0cfea","versionStart":"2026-12-11","quote":"2° de routekaart inzake luchtkwaliteit, vermeld in punt 1°, is aangevuld met informatie over de maatregelen om de luchtverontreiniging te verminderen, vermeld in punt B van bijlage 2.5.3.8, die bij dit besluit is gevoegd, en toont aan op welke wijze perioden van overschrijding van de grenswaarden zo kort mogelijk zullen worden gehouden;"},{"id":"e18","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f336c767941fd9c75cf0cfea","versionStart":"2026-12-11","quote":"3° de routekaart inzake luchtkwaliteit, vermeld in punt 1°, wordt onderbouwd door luchtkwaliteitsprognoses, met inbegrip van de\nluchtkwaliteitsprognoses die zijn uitgevoerd voor de toepassing van punt A, 5, en punt A, 7, e), van bijlage 2.5.3.8, die bij dit besluit is gevoegd, waaruit blijkt op welke wijze zo spoedig mogelijk en uiterlijk op het einde van het uitgestelde tijdstip waarop aan de grenswaarden moet worden voldaan, aan de grenswaarden zal worden voldaan, met inachtneming van redelijke en evenredige maatregelen;"},{"id":"e19","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f336c767941fd9c75cf0cfea","versionStart":"2026-12-11","quote":"4° in de routekaart inzake luchtkwaliteit, vermeld in punt 1°, wordt uiteengezet op welke wijze het publiek, met name gevoelige bevolkingsgroepen en kwetsbare groepen, op coherente en bevattelijke wijze zal worden geïnformeerd over de gevolgen van het uitstel voor de gezondheid van de mens en het milieu;"},{"id":"e20","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f336c767941fd9c75cf0cfea","versionStart":"2026-12-11","quote":"5° in de routekaart inzake luchtkwaliteit, vermeld in punt 1°, wordt uiteengezet op welke wijze aanvullende financiering, onder meer via relevante regionale programma's en, als dat van toepassing is, Uniefinancieringsprogramma's, zal worden gemobiliseerd om de verbetering van de luchtkwaliteit in de zone waarop het uitstel van toepassing zou zijn, te versnellen;"},{"id":"e21","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f336c767941fd9c75cf0cfea","versionStart":"2026-12-11","quote":"6° aan de voorwaarden, vermeld in paragraaf 3, is voldaan tijdens de volledige periode van uitstel van het tijdstip waarop aan de grenswaarden moet worden voldaan;"},{"id":"e22","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-c7e1742c350b913bf23817ed","versionStart":"2026-12-11","quote":"§3. Gedurende de periode van uitstel van een tijdstip waarop aan de grenswaarden moet worden voldaan conform paragraaf 1, wordt ervoor gezorgd dat aan de volgende voorwaarden wordt voldaan:\n1° de maatregelen in de routekaart inzake luchtkwaliteit, vermeld in paragraaf 1, of, als dat van toepassing is, in de geactualiseerde versie, vermeld in punt 2°, worden, zoals werd aangetoond in de vorm van een uitvoeringsverslag, uitgevoerd met inbegrip van geactualiseerde prognoses voor emissies en, waar mogelijk, concentraties die om de tweeënhalf jaar en voor het eerst uiterlijk op 30 juni 2031 aan de Europese Commissie worden verstrekt. Als dat relevant is, kan worden verwezen naar de meest recente programma's en emissieprognoses die op grond van artikel 2.10.6.1. zijn gemeld, en ook naar het bijbehorende informatieve inventarisatierapport. Het uitvoeringsverslag kan eventueel in de geactualiseerde routekaart inzake luchtkwaliteit worden opgenomen;\n2° de routekaart inzake luchtkwaliteit, vermeld in paragraaf 1, wordt geactualiseerd conform artikel 2.5.2.4.1, §5, van dit besluit;\n3° vanaf 1 januari 2035 vertonen de concentratieniveaus voor de verontreinigende stof in kwestie een algemene neerwaartse tendens in overeenstemming met een indicatief traject in de richting van naleving dat wordt uitgestippeld in een geactualiseerde routekaart inzake luchtkwaliteit die is vastgesteld op grond van punt A, 7, e), van bijlage 2.5.3.8, die bij dit besluit is gevoegd;\n4° de uitvoeringsverslagen en de geactualiseerde routekaarten inzake luchtkwaliteit worden binnen zestig dagen na de vaststelling ervan aan de Europese Commissie meegedeeld."},{"id":"e23","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-cc3dc3d73a9979fa634a0a95","versionStart":"2026-12-11","quote":"De Vlaamse Milieumaatschappij mag voor een bepaald jaar de volgende elementen aangeven:\n1° de zones waar overschrijdingen van grenswaarden voor een bepaalde verontreinigende stof toe te schrijven zijn aan natuurlijke bronnen;"},{"id":"e24","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-fd32e1b8adcf9b0c9c06a273","versionStart":"2026-12-11","quote":"De Vlaamse Milieumaatschappij mag voor een bepaald jaar zones aangeven waar de grenswaarden worden overschreden door concentraties van PM10 in de lucht die toe te schrijven zijn aan de opwerveling van deeltjes door zand en zout op de wegen te strooien in de winter."},{"id":"e25","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-fd32e1b8adcf9b0c9c06a273","versionStart":"2026-12-11","quote":"Met behoud van de toepassing van artikel 2.5.2.3.5, wordt voor de zones, vermeld in het eerste lid, het luchtkwaliteitsplan, vermeld in artikel 2.5.2.4.1, alleen vastgesteld als de overschrijdingen zijn toe te schrijven aan andere PM10bronnen dan het strooien van zand en zout op de wegen in de winter."},{"id":"e26","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"ART 28. (vanaf 2026-12-11)"},{"id":"e27","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e28","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"PM2,5\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden\nkalenderjaar | 10 µg/m³\nPM10\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden\nkalenderjaar | 20 μg/m3"},{"id":"e29","sourceId":"flemish-air-quality-decree-2026-10-01","passageId":"p-3b8c9b1ab66197682e0e280e","quote":"Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt\nmiddelingstijd grenswaarde\nPM2,5\n1 dag mag niet vaker dan 18 keer per kalenderjaar worden\n25 µg/m3 overschreden\nkalenderjaar 10 µg/m3\nPM10\n1 dag mag niet vaker dan 18 keer per kalenderjaar worden\n45 µg/m3 overschreden\nkalenderjaar 20 µg/m3"},{"id":"e30","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-174b689b379f7c67c2f1555e","versionStart":"2026-12-11","quote":"BIJLAGE 2.5.3.1. (vanaf 2026-12-11)"}],"actor":{"text":"No company is addressed. The text says only that care is taken that levels in the zones stay within the limit values and names no person. The Flemish Environment Agency (Vlaamse Milieumaatschappij) marks out the zones and assesses the air quality in them.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Sets limit values for PM10 and PM2.5 in outdoor air to protect human health. A limit value must be reached within its term and may not be exceeded after that.","evidenceIds":["e4","e5","e6","e1"]},"conditions":[{"text":"The values apply to the levels in whole zones: parts of the Flemish Region that the Flemish Environment Agency marks out. Compliance is assessed under annex 2.5.3.4.","evidenceIds":["e1","e2","e7"]},{"text":"\"Air\" means outdoor air. Places covered by the workplace definition of the Codex on well-being at work, where health and safety rules for the workplace apply and the public normally has no access, are excluded.","evidenceIds":["e8"]},{"text":"In zones where levels are already below the limit values, they are kept below them (art. 2.5.2.3.1, § 1).","evidenceIds":["e9"]}],"exceptions":[{"text":"The Flemish Minister may postpone the date for a specific zone that cannot meet the PM10 or PM2.5 values in time, for a period justified by an air quality roadmap (arts. 2.5.2.3.2 and 2.5.2.4.1/1, § 1).","evidenceIds":["e10","e11"]},{"text":"To 1 January 2040 at the latest, if justified by site-specific dispersion, terrain, unfavourable climate or cross-border pollution, or if the reductions are possible only by replacing a considerable part of the existing household heating systems that cause the exceedances.","evidenceIds":["e12","e11"]},{"text":"To 1 January 2035 at the latest, if forecasts show that the limit values cannot be met in time even with the expected effect of the effective measures in the roadmap.","evidenceIds":["e13","e11"]},{"text":"After a postponement of this second kind, one last postponement of at most two years after the end of the first period is possible, on the basis of an updated roadmap.","evidenceIds":["e14","e15"]},{"text":"Conditions for each postponement (§ 2): a roadmap for the zone drawn up by 31 December 2028; information in it on reduction measures and on keeping exceedances as short as possible; support by air quality forecasts; an explanation of how the public will be informed and how extra funding will be found; and respect of § 3 during the whole period.","evidenceIds":["e16","e17","e18","e19","e20","e21"]},{"text":"Conditions during the postponement (§ 3): carry out the measures and report on this every two and a half years, first by 30 June 2031; update the roadmap; show a general downward trend from 1 January 2035; send reports and updated roadmaps to the European Commission within sixty days.","evidenceIds":["e22"]},{"text":"The Flemish Environment Agency may indicate, for a given year, zones where a limit value is exceeded because of natural sources (art. 2.5.2.3.5). The article does not change the value itself.","evidenceIds":["e23"]},{"text":"For PM10, the agency may indicate, for a given year, zones where a limit value is exceeded because of sand or salt spread on roads in winter. For those zones an air quality plan is adopted only if the exceedances come from other PM10 sources (art. 2.5.2.3.6).","evidenceIds":["e24","e25"]}],"timing":[{"text":"The limit values must be reached by 1 January 2030 at the latest, unless the date is postponed for the zone.","evidenceIds":["e5","e10"]},{"text":"The annex with this table is in force since 11 December 2026 (arts. 28 and 42).","evidenceIds":["e4","e26","e27"]}],"quantities":[{"text":"PM2.5: 25 µg/m³ as an average over one day, exceeded at most 18 times a calendar year; 10 µg/m³ as an average over a calendar year.","evidenceIds":["e28","e29"]},{"text":"PM10: 45 µg/m³ as an average over one day, exceeded at most 18 times a calendar year; 20 µg/m³ as an average over a calendar year.","evidenceIds":["e28","e29"]}],"limitations":["These are ambient air standards for zones. They are not an emission limit for a construction site, yard, crusher or contractor, and not an exposure limit for workers. A dust measurement at one site cannot be compared with them to show compliance or a breach.","The values can matter to a construction company only indirectly: short-term action plans may consider measures for construction works (record lk-2093728b-4fda-4890-ab1b-9cd21e9f635c, which holds the separate alert thresholds).","Whether any zone has a postponement is UNKNOWN. No such decision is archived.","The article on levels that are already below the limit values makes no difference between table 1 and table 2. How it works for table 1 before 1 January 2030 is not settled in the text.","PM10 and PM2.5 stay together because they stand in one table with one date and one kind of norm.","The table also has values for other pollutants. They are not stated here. Dust deposition (record lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c) and asbestos fibres in air (record lk-b6d9ee0b-f63f-439e-898a-57c7c49076de) have their own standards.","Read the official annex before using a value. The archived Codex and Justel copies of the decree give the same values; the page of the Belgian Official Gazette of 1 December 2026 (NUMAC 2026008291, page 63336) is not archived, and later corrections or changes were not checked.","Split on 24 December 2026 from lk-40607c35-6cd6-4774-9450-860dff434c8e; this record states only the limit values for particulate matter to be reached by 1 January 2030 (table 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4","e26","e27","e30"],"note":"Arts. 28 and 42 of the decree of 1 October 2026; the archived consolidated VLAREM II of 13 December 2026 holds the annex. This is the start of the rule; the values themselves must be reached by 1 January 2030."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-40607c35-6cd6-4774-9450-860dff434c8e","evidenceIds":["e4"],"note":"Atomic successor: the limit values for particulate matter to be reached by 1 January 2030 (table 1)."}]}
```

## lk-5a867730-84f6-43e3-a71b-56fa6905115d

- inputSha256: `020f2692be35709b149300d87da298b12fb20b060016460c5179972b03b1ba98`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-e13d9cb3a07979bae0b41847 (context), arei-amendment-royal-decree-2026-07-20/p-871f20b189d407abda5374df (cited), arei-amendment-royal-decree-2026-07-20/p-9e962b10a4ccd34d25c23d69 (context), electrical-installations-book-3-2025-nl/p-ea433ac2ea7acff33d424773 (context), electrical-installations-book-3-2025-nl/p-f1bda12a9359f6a1d3da64a0 (cited), electrical-installations-book-3-2025-nl/p-87da42a2ae5a77c473cbf0b5 (context), electrical-installations-book-3-2025-nl/p-f3582fc9841b941f41f82390 (cited), electrical-installations-book-3-2025-nl/p-5cdbb51bf76a0e6569c83a70 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context), electrical-installations-book-3-2025-nl/p-163de6604b830f67bf4d09d3 (context), electrical-installations-book-3-2025-nl/p-e93ce65b2ae657aaaaac973b (cited), electrical-installations-book-3-2025-nl/p-78518074a30c1f232e1ecfe1 (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20-gazette/p-d98e891945eb14fc361af3fe (cited), arei-amendment-royal-decree-2026-07-20-gazette/p-226a1e217a2fe787e9ba62ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a867730-84f6-43e3-a71b-56fa6905115d","kind":"amendment","title":"AREI Book 3, point d.7 (royal decree of 20 July 2026, art. 25): new Dutch wording of the calculation rules for steel supports, with the same values","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"Art. 25. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.7., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"3° in de Nederlandse tekst van het vroegere punt d.7.1., eerste streepje, worden de woorden \"moeten de \" netto \" doorsneden beschouwd worden\" vervangen door de woorden \"worden de \" netto \" doorsneden beschouwd\";"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"13° in de Nederlandse tekst van het vroegere punt d.7.1., vierde streepje, derde alinea, worden de woorden \"in welk geval 8/10 van deze lengte moet genomen worden.\" vervangen door de woorden \"in welk geval 8/10 van deze lengte wordt genomen.\";"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"16° in de Nederlandse tekst van het vroegere punt d.7.1., zesde streepje, wordt de derde alinea vervangen als volgt:\n\"Voor de met enkelvoudige afschuiving belaste bouten worden de hierboven voorgeschreven grenswaarden voor de gemiddelde druk op het diametrale contactoppervlak met 1/5 verminderd.\";"},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"17° in de Nederlandse tekst van het vroegere punt d.7.1., zevende streepje, worden de woorden \"Gelaste verbindingen moeten, voor de hoogste kracht waaraan zij worden onderworpen, een veiligheidscoëfficiënt hebben\" vervangen door de woorden \"Gelaste verbindingen hebben, voor de hoogste kracht waaraan zij worden onderworpen, een veiligheidscoëfficiënt\";"},{"id":"e6","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-f1bda12a9359f6a1d3da64a0","quote":"in welk geval 8/10 van deze\nlengte moet genomen worden."},{"id":"e7","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-f3582fc9841b941f41f82390","quote":"Voor de met enkelvoudige afschuiving belaste bouten moeten de hierboven voorgeschreven\ngrenswaarden voor de gemiddelde druk op het diametrale contactoppervlak met 1/5\nverminderd worden."},{"id":"e8","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-f3582fc9841b941f41f82390","quote":"− Gelaste verbindingen moeten, voor de hoogste kracht waaraan zij worden onderworpen, een\nveiligheidscoëfficiënt hebben die ten opzichte van hun trekweerstand ten minste gelijk is\naan 3 wanneer"},{"id":"e9","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."},{"id":"e10","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-e93ce65b2ae657aaaaac973b","quote":"1e categorie 1000 < U  50000\nHoogspanning\n2e categorie U > 50000"},{"id":"e11","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e12","sourceId":"arei-amendment-royal-decree-2026-07-20-gazette","passageId":"p-d98e891945eb14fc361af3fe","quote":"BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE"}],"actor":{"text":"The royal decree of 20 July 2026, which amends point d.7 of subsection 7.1.6.3 of AREI Book 3. The article names no person who must act.","evidenceIds":["e1"]},"action":{"text":"Replaces Dutch wording in the calculation rules of point d.7, mostly \"must be calculated\" by \"is calculated\" (points 3°, 4°, 7°, 8° and 10° to 17° of art. 25). The values stay the same, for example the reduction by one fifth for bolts in single shear and the factor 8/10 for the buckling length.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Since the same date, points d.1 to d.10 apply only to supports of low-voltage overhead lines and of high-voltage overhead lines of the first category (art. 17).","evidenceIds":["e9"]},{"text":"High voltage of the first category is above 1,000 V and up to 50,000 V alternating current; the second category is above 50,000 V.","evidenceIds":["e10"]}],"timing":[{"text":"Applies since 1 October 2026: the first day of the second month after the month of publication (10 August 2026).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Bolts in single shear: the limit values for the mean bearing pressure are reduced by 1/5, as before.","evidenceIds":["e4","e7"]},{"text":"Welded joints: the safety factor of at least 3 against tensile strength is not changed.","evidenceIds":["e5","e8"]}],"limitations":["The rule is about supports of overhead lines for the transmission and distribution of electricity (AREI Book 3, chapter 7.1). It is not about electrical installations in buildings or on construction sites.","The new wording states the rules as facts (\"is calculated\"). They remain rules of the AREI; the change does not make them optional.","These points change only the Dutch text.","The earlier text was read in version 05 of Book 3 (28 October 2024). The royal decree of 5 March 2023, which also changed Book 3, is not archived, and changes between that version and the decree of 20 July 2026 were not checked.","This record is not a design rule on its own. Design work needs the full text of Book 3 with its tables.","Split on 24 December 2026 from lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1; this record states only the changed Dutch wording of the calculation rules in d.7.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e11","e12"],"note":"Art. 36, with publication in the Belgian Official Gazette of 10 August 2026. The Justel page shows 10 August 2026 as the start date, but that is the day of publication."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1","evidenceIds":["e2"],"note":"Atomic successor: the changed Dutch wording of the calculation rules in d.7."}]}
```

## lk-657fc575-791b-4d14-9267-03a23e128dfa

- inputSha256: `b401e802ae17cbb7f0cd8652c85be01ba4d0d83890d706fb8d3edd249bcd2d62`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-757c592bf15353b75c1f9f09 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e84ba9eb92ad5172f43d09f (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-657fc575-791b-4d14-9267-03a23e128dfa","kind":"reference","title":"Brussels compensation for shops affected by road works (ministerial decree of 4 April 2019, art. 4): the Director-General commits and pays the budget for the aid","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-757c592bf15353b75c1f9f09","quote":"Art. 4. Pour l'engagement et la liquidation des crédits affectés à l'exécution et à l'application des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."},{"id":"e4","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-0751ae05edb8f84ad187c0db","quote":"Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."}],"actor":{"text":"The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.","evidenceIds":["e1","e2"]},"action":{"text":"Commits and pays out the budget for the aid, and signs the related letters, without a limit on the amount.","evidenceIds":["e2"]},"conditions":[{"text":"The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018).","evidenceIds":["e3"]},{"text":"The same powers belong to the official who replaces the Director-General during a temporary absence (art. 8) and to all hierarchical superiors of the Director-General (art. 10).","evidenceIds":["e4","e5"]},{"text":"The Director-General may pass on all or part of these powers by a written act, which must be sent without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit (art. 11).","evidenceIds":["e6"]},{"text":"The Director-General signs with the words \"Au nom du Ministre\" (in the name of the minister) (art. 9).","evidenceIds":["e7"]}],"exceptions":[{"text":"The minister for the economy keeps the right to take over a file (art. 12).","evidenceIds":["e8"]}],"timing":[{"text":"Started on 4 April 2019 (art. 14). Whether the decree still applies today is UNKNOWN.","evidenceIds":["e9"]}],"limitations":["Whether this decree still applies is UNKNOWN. Justel lists a ministerial decree of 18 June 2025 (NUMAC 2025004846, Gazette of 1 July 2025) on the delegation of powers under the same arts. 84 to 86, and an act of the Director-General of 25 March 2025 that passes on powers for aid to businesses. Neither text is archived.","The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.","Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.","The French text was read; the Dutch text of this decree is not archived.","Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power to commit and pay the budget for the aid.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-04","evidenceIds":["e9"],"note":"Art. 14. The decree was published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN."},"applicationUntil":{"status":"UNKNOWN","note":"A ministerial decree of 18 June 2025 on the same subject exists but is not archived. Whether and when it replaced this decree is UNKNOWN."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","evidenceIds":["e2"],"note":"Atomic successor: the power to commit and pay the budget for the aid."}]}
```

## lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997

- inputSha256: `c44d2dfba541c6b4d2bf3f582a56f962a3b68b379b65b5508fd4a4401be0a2f7`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-e13d9cb3a07979bae0b41847 (context), arei-amendment-royal-decree-2026-07-20/p-871f20b189d407abda5374df (cited), arei-amendment-royal-decree-2026-07-20/p-9e962b10a4ccd34d25c23d69 (cited), arei-amendment-royal-decree-2026-07-20/p-7d92c2a690729fd2be794ea1 (context), electrical-installations-book-3-2025-nl/p-87da42a2ae5a77c473cbf0b5 (context), electrical-installations-book-3-2025-nl/p-f3582fc9841b941f41f82390 (cited), electrical-installations-book-3-2025-nl/p-5cdbb51bf76a0e6569c83a70 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context), electrical-installations-book-3-2025-nl/p-163de6604b830f67bf4d09d3 (context), electrical-installations-book-3-2025-nl/p-e93ce65b2ae657aaaaac973b (cited), electrical-installations-book-3-2025-nl/p-78518074a30c1f232e1ecfe1 (context), arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20-gazette/p-d98e891945eb14fc361af3fe (cited), arei-amendment-royal-decree-2026-07-20-gazette/p-226a1e217a2fe787e9ba62ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997","kind":"amendment","title":"AREI Book 3, point d.7 (royal decree of 20 July 2026, art. 25): the special regime for lattice towers of second-category high-voltage lines ends on 1 October 2026","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"Art. 25. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.7., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"2° in het vroegere punt d.7.1., worden de woorden \"Met uitzondering van hoogspanningslijnen van 2e categorie met vakwerkpylonen (zie punt 2. hierna) zijn de volgende voorschriften van toepassing.\" vervangen door de woorden \"De volgende voorschriften zijn van toepassing:\";"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-9e962b10a4ccd34d25c23d69","quote":"18° het punt d.7.2. wordt opgeheven."},{"id":"e4","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-f3582fc9841b941f41f82390","quote":"d.7.2. Bij hoogspanning\nDe Minister die Energie onder zijn bevoegdheid heeft bepaalt bij besluit de berekeningswijze\nvan de samenstellende delen voor hoogspanningslijnen van 2e categorie met vakwerkpylonen."},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."},{"id":"e6","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit."},{"id":"e7","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit."},{"id":"e8","sourceId":"electrical-installations-book-3-2025-nl","passageId":"p-e93ce65b2ae657aaaaac973b","quote":"1e categorie 1000 < U  50000\nHoogspanning\n2e categorie U > 50000"},{"id":"e9","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e10","sourceId":"arei-amendment-royal-decree-2026-07-20-gazette","passageId":"p-d98e891945eb14fc361af3fe","quote":"BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE"}],"actor":{"text":"The royal decree of 20 July 2026, which amends point d.7 of subsection 7.1.6.3 of AREI Book 3. The article names no person who must act.","evidenceIds":["e1"]},"action":{"text":"Removes from point d.7 the exception for second-category high-voltage lines with lattice towers. Repeals point d.7.2, under which the Minister for Energy set by decree how to calculate the parts of those lines.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Since the same date, points d.1 to d.10 apply only to supports of low-voltage overhead lines and of high-voltage overhead lines of the first category (art. 17).","evidenceIds":["e5"]},{"text":"New supports and changes to existing supports of second-category high-voltage lines follow the rules of good workmanship for their mechanical stability. Existing supports of those lines may follow the rules of good workmanship from the time they were installed.","evidenceIds":["e6","e7"]},{"text":"High voltage of the first category is above 1,000 V and up to 50,000 V alternating current; the second category is above 50,000 V.","evidenceIds":["e8"]}],"timing":[{"text":"Applies since 1 October 2026: the first day of the second month after the month of publication (10 August 2026).","evidenceIds":["e9","e10"]}],"limitations":["The rule is about supports of overhead lines for the transmission and distribution of electricity (AREI Book 3, chapter 7.1). It is not about electrical installations in buildings or on construction sites.","The removed exception does not bring these lattice towers under the calculation rules of point d.7: art. 17 keeps second-category lines outside points d.1 to d.10. Record lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7 holds the rule of art. 17.","Whether the Minister ever adopted a decree under the old point d.7.2 is UNKNOWN.","The earlier text was read in version 05 of Book 3 (28 October 2024). The royal decree of 5 March 2023, which also changed Book 3, is not archived, and changes between that version and the decree of 20 July 2026 were not checked.","This record is not a design rule on its own. Design work needs the full text of Book 3 with its tables.","Split on 24 December 2026 from lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1; this record states only the removed exception for second-category lattice towers and the repeal of d.7.2.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e9","e10"],"note":"Art. 36, with publication in the Belgian Official Gazette of 10 August 2026. The Justel page shows 10 August 2026 as the start date, but that is the day of publication."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1","evidenceIds":["e2"],"note":"Atomic successor: the removed exception for second-category lattice towers and the repeal of d.7.2."}]}
```

## lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5

- inputSha256: `860e95781816295174c1dc661cde20c79ded2079ef4c50cf2e8b29170fed2bb4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-119c1dae1f1d1b08ae06e98b (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-f02fc436399ae77cc42e4a90 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-5ac6adf451b27fc48ff959b6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7ee85cd1a6cdf5056db532c5 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-abe61b33f1ef1f0216e24513 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b941a2d4822eb027685c83ba (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-2f7a60fb09d6c2900bd74227 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-a5ae1b8e5433ad8f0388f712 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-394db9189eccde7d47ba36c6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-320cfcfa2d92a60e752a3688 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-34ff4f1999c948f908f13343 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-d94155f88de956bb924113cc (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-21acf5460512413119b945dc (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-51de493f733ea03a4772a511 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-4490f5603c8ded1abd5847bd (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-51918a6184c07616a49b9823 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-cc3dc3d73a9979fa634a0a95 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-08c7b864b09dfe726daa3857 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-fd32e1b8adcf9b0c9c06a273 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b84883c749fbaf0495b9bd11 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-cbe3e41d64ed0c33404d98da (context), flemish-air-quality-decree-2026-10-01/p-b82d4a29d061220966a1dae5 (context), flemish-air-quality-decree-2026-10-01/p-bc4cc69ded4a1e3280a5ed36 (cited), flemish-air-quality-decree-2026-10-01/p-ad67c7d8081d3c5d67bc8402 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5","kind":"threshold","title":"VLAREM II annex 2.5.3.1, table 2: ambient air limit values for PM10 and PM2.5 in Flemish zones, to be reached by 11 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f02fc436399ae77cc42e4a90","versionStart":"2026-12-11","quote":"Er wordt voor gezorgd dat de niveaus van verontreinigende stoffen in de lucht in de volledige zones de grenswaarden, vermeld in afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, niet overschrijden."},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-abe61b33f1ef1f0216e24513","versionStart":"2026-12-11","quote":"46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-a5ae1b8e5433ad8f0388f712","versionStart":"2026-12-11","quote":"De Vlaamse Milieumaatschappij voert in al haar zones beoordelingen uit van de luchtkwaliteit voor de verontreinigende stoffen, vermeld in artikel 2.5.2.2.1, overeenkomstig de criteria, vermeld in paragraaf 2 tot en met 6, en conform bijlage 2.5.3.4, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-851fce94a7bf3246faa99108","versionStart":"2026-12-11","quote":"Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-d94155f88de956bb924113cc","versionStart":"2026-12-11","quote":"11° grenswaarde: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld met als doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen, en dat binnen een bepaalde termijn moet worden bereikt en, als het eenmaal is bereikt, niet meer mag worden overschreden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-f02fc436399ae77cc42e4a90","versionStart":"2026-12-11","quote":"De naleving van het eerste tot en met het derde lid wordt beoordeeld conform bijlage 2.5.3.4, die bij dit besluit is gevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-7ee85cd1a6cdf5056db532c5","versionStart":"2026-12-11","quote":"21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;"},{"id":"e9","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-51de493f733ea03a4772a511","versionStart":"2026-12-11","quote":"In zones waar de niveaus van verontreinigende stoffen in de lucht lager zijn dan de respectieve grenswaarden, vermeld in afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, worden de niveaus van die verontreinigende stoffen beneden de grenswaarden gehouden."},{"id":"e10","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-cc3dc3d73a9979fa634a0a95","versionStart":"2026-12-11","quote":"De Vlaamse Milieumaatschappij mag voor een bepaald jaar de volgende elementen aangeven:\n1° de zones waar overschrijdingen van grenswaarden voor een bepaalde verontreinigende stof toe te schrijven zijn aan natuurlijke bronnen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-fd32e1b8adcf9b0c9c06a273","versionStart":"2026-12-11","quote":"De Vlaamse Milieumaatschappij mag voor een bepaald jaar zones aangeven waar de grenswaarden worden overschreden door concentraties van PM10 in de lucht die toe te schrijven zijn aan de opwerveling van deeltjes door zand en zout op de wegen te strooien in de winter."},{"id":"e12","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-fd32e1b8adcf9b0c9c06a273","versionStart":"2026-12-11","quote":"Met behoud van de toepassing van artikel 2.5.2.3.5, wordt voor de zones, vermeld in het eerste lid, het luchtkwaliteitsplan, vermeld in artikel 2.5.2.4.1, alleen vastgesteld als de overschrijdingen zijn toe te schrijven aan andere PM10bronnen dan het strooien van zand en zout op de wegen in de winter."},{"id":"e13","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"ART 28. (vanaf 2026-12-11)"},{"id":"e14","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e15","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-34ff4f1999c948f908f13343","versionStart":"2026-12-11","quote":"PM2,5\nkalenderjaar | 25 µg/m³\nPM10\n1 dag | 50 μg/m3 | mag niet vaker dan 35 keer per kalenderjaar worden overschreden\nkalenderjaar | 40 μg/m3"},{"id":"e16","sourceId":"flemish-air-quality-decree-2026-10-01","passageId":"p-bc4cc69ded4a1e3280a5ed36","quote":"Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt\nmiddelingstijd grenswaarde\nPM2,5\nkalenderjaar 25 µg/m3\nPM10\n1 dag 50 µg/m3 mag niet vaker dan 35 keer per kalenderjaar worden overschreden\nkalenderjaar 40 µg/m3"}],"actor":{"text":"No company is addressed. The text says only that care is taken that levels in the zones stay within the limit values and names no person. The Flemish Environment Agency (Vlaamse Milieumaatschappij) marks out the zones and assesses the air quality in them.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Sets limit values for PM10 and PM2.5 in outdoor air to protect human health. A limit value must be reached within its term and may not be exceeded after that.","evidenceIds":["e4","e5","e6","e1"]},"conditions":[{"text":"The values apply to the levels in whole zones: parts of the Flemish Region that the Flemish Environment Agency marks out. Compliance is assessed under annex 2.5.3.4.","evidenceIds":["e1","e2","e7"]},{"text":"\"Air\" means outdoor air. Places covered by the workplace definition of the Codex on well-being at work, where health and safety rules for the workplace apply and the public normally has no access, are excluded.","evidenceIds":["e8"]},{"text":"In zones where levels are already below the limit values, they are kept below them (art. 2.5.2.3.1, § 1).","evidenceIds":["e9"]}],"exceptions":[{"text":"The Flemish Environment Agency may indicate, for a given year, zones where a limit value is exceeded because of natural sources (art. 2.5.2.3.5). The article does not change the value itself.","evidenceIds":["e10"]},{"text":"For PM10, the agency may indicate, for a given year, zones where a limit value is exceeded because of sand or salt spread on roads in winter. For those zones an air quality plan is adopted only if the exceedances come from other PM10 sources (art. 2.5.2.3.6).","evidenceIds":["e11","e12"]}],"timing":[{"text":"The limit values must be reached by 11 December 2026 at the latest.","evidenceIds":["e5"]},{"text":"The annex with this table is in force since 11 December 2026 (arts. 28 and 42).","evidenceIds":["e4","e13","e14"]}],"quantities":[{"text":"PM2.5: 25 µg/m³ as an average over a calendar year. The table has no daily value for PM2.5.","evidenceIds":["e15","e16"]},{"text":"PM10: 50 µg/m³ as an average over one day, exceeded at most 35 times a calendar year; 40 µg/m³ as an average over a calendar year.","evidenceIds":["e15","e16"]}],"limitations":["These are ambient air standards for zones. They are not an emission limit for a construction site, yard, crusher or contractor, and not an exposure limit for workers. A dust measurement at one site cannot be compared with them to show compliance or a breach.","The values can matter to a construction company only indirectly: short-term action plans may consider measures for construction works (record lk-2093728b-4fda-4890-ab1b-9cd21e9f635c, which holds the separate alert thresholds).","The postponement for a specific zone in art. 2.5.2.4.1/1 covers only the date of table 1, not this table.","Stricter values must be reached by 1 January 2030 under table 1, unless the date is postponed for a zone. The text gives no end date for table 2.","PM10 and PM2.5 stay together because they stand in one table with one date and one kind of norm.","The table also has values for other pollutants. They are not stated here. Dust deposition (record lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c) and asbestos fibres in air (record lk-b6d9ee0b-f63f-439e-898a-57c7c49076de) have their own standards.","Read the official annex before using a value. The archived Codex and Justel copies of the decree give the same values; the page of the Belgian Official Gazette of 1 December 2026 (NUMAC 2026008291, page 63336) is not archived, and later corrections or changes were not checked.","Split on 24 December 2026 from lk-40607c35-6cd6-4774-9450-860dff434c8e; this record states only the limit values for particulate matter to be reached by 11 December 2026 (table 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4","e13","e14"],"note":"Arts. 28 and 42 of the decree of 1 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-40607c35-6cd6-4774-9450-860dff434c8e","evidenceIds":["e4"],"note":"Atomic successor: the limit values for particulate matter to be reached by 11 December 2026 (table 2)."}]}
```

## lk-a3b802ef-1f73-4246-a2e8-dea784f72702

- inputSha256: `da038f65d8fa80a344eca15015ad61a75061e3725b4f6e3b69aea63eb5461e26`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1d1b5280e369e0b2e0b13704 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e84ba9eb92ad5172f43d09f (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3b802ef-1f73-4246-a2e8-dea784f72702","kind":"reference","title":"Brussels compensation for shops affected by road works (ministerial decree of 4 April 2019, art. 7): the Director-General carries out the recovery of aid that must be paid back","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1bf95df9c7645498b0f1d041","quote":"Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant."},{"id":"e3","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1d1b5280e369e0b2e0b13704","quote":"Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-0751ae05edb8f84ad187c0db","quote":"Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e10","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."}],"actor":{"text":"The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.","evidenceIds":["e1","e2"]},"action":{"text":"Carries out the repayment of the aid and signs the related letters, without a limit on the amount.","evidenceIds":["e2"]},"conditions":[{"text":"The aid is the aid of art. 6, which also covers the conditions for repayment.","evidenceIds":["e3"]},{"text":"The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018).","evidenceIds":["e4"]},{"text":"The same powers belong to the official who replaces the Director-General during a temporary absence (art. 8) and to all hierarchical superiors of the Director-General (art. 10).","evidenceIds":["e5","e6"]},{"text":"The Director-General may pass on all or part of these powers by a written act, which must be sent without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit (art. 11).","evidenceIds":["e7"]},{"text":"The Director-General signs with the words \"Au nom du Ministre\" (in the name of the minister) (art. 9).","evidenceIds":["e8"]}],"exceptions":[{"text":"The minister for the economy keeps the right to take over a file (art. 12).","evidenceIds":["e9"]}],"timing":[{"text":"Started on 4 April 2019 (art. 14). Whether the decree still applies today is UNKNOWN.","evidenceIds":["e10"]}],"limitations":["Art. 86, § 3, of the ordinance applies the ordinance of 8 October 2015 on withholding and recovering subsidies; that ordinance was not read.","Whether this decree still applies is UNKNOWN. Justel lists a ministerial decree of 18 June 2025 (NUMAC 2025004846, Gazette of 1 July 2025) on the delegation of powers under the same arts. 84 to 86, and an act of the Director-General of 25 March 2025 that passes on powers for aid to businesses. Neither text is archived.","The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.","Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.","The French text was read; the Dutch text of this decree is not archived.","Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power to carry out the recovery of the aid.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-04","evidenceIds":["e10"],"note":"Art. 14. The decree was published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN."},"applicationUntil":{"status":"UNKNOWN","note":"A ministerial decree of 18 June 2025 on the same subject exists but is not archived. Whether and when it replaced this decree is UNKNOWN."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","evidenceIds":["e2"],"note":"Atomic successor: the power to carry out the recovery of the aid."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (context by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (context by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (context by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context by lk-10c88563-4a14-41fc-a328-04c11ca6f543, lk-657fc575-791b-4d14-9267-03a23e128dfa, lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

### arei-amendment-royal-decree-2026-07-20 p-e13d9cb3a07979bae0b41847 (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Art. 24. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.6., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de eerste alinea worden de woorden "tabel 7.9." vervangen door de woorden "tabel 7.8.";
2° de tabel 7.9. wordt vernummerd en wordt de tabel 7.8.;
3° de tweede alinea wordt opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-871f20b189d407abda5374df (cited by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Art. 25. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.7., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° de titel van het punt d.7.1. wordt opgeheven;
2° in het vroegere punt d.7.1., worden de woorden "Met uitzondering van hoogspanningslijnen van 2e categorie met vakwerkpylonen (zie punt 2. hierna) zijn de volgende voorschriften van toepassing." vervangen door de woorden "De volgende voorschriften zijn van toepassing:";
3° in de Nederlandse tekst van het vroegere punt d.7.1., eerste streepje, worden de woorden "moeten de " netto " doorsneden beschouwd worden" vervangen door de woorden "worden de " netto " doorsneden beschouwd";
4° in de Nederlandse tekst van het vroegere punt d.7.1., tweede streepje, eerste alinea, worden de woorden "moeten zodanig berekend worden" vervangen door de woorden "worden zodanig berekend";
5° in het vroegere punt d.7.1., tweede streepje, tweede alinea, worden de woorden "tabel 7.10." vervangen door de woorden "tabel 7.9.";
6° in het vroegere punt d.7.1., tweede streepje, wordt de tabel 7.10 vernummerd en wordt tabel 7.9.;
7° in de Nederlandse tekst van het vroegere punt d.7.1., tweede streepje, derde alinea, worden de woorden "De herleide doorsnede moet voor de meest ongunstige slankheid berekend worden." vervangen door de woorden "De herleide doorsnede wordt voor de meest ongunstige slankheid berekend.";
8° in de Nederlandse tekst van het vroegere punt d.7.1., derde streepje, eerste alinea, worden de woorden "moet de herleidingsfactor van het gehele stuk bepaald worden" vervangen door de woorden "wordt de herleidingsfactor van het gehele stuk bepaald";
9° in het vroegere punt d.7.1., derde streepje, eerste alinea, worden de woorden "tabel 7.10." vervangen door de woorden "tabel 7.9.";
10° in de Nederlandse tekst van het vroegere punt d.7.1., derde streepje, tweede alinea, worden de woorden "moet bepaald worden" vervangen door de woorden "wordt bepaald";
11° in de Nederlandse tekst van het vroegere punt d.7.1., derde streepje, derde alinea, worden de woorden "moet enkel de vermindering van het geheel in aanmerking genomen worden" vervangen door de woorden "wordt enkel de vermindering van het geheel in aanmerking genomen";
12° in de Nederlandse tekst van het vroegere punt d.7.1. vierde streepje, eerste alinea, worden de woorden "moet de in aanmerking te nemen traagheidsstraal voor de berekening van de herleide doorsnede gelijk zijn aan de minimale traagheidsstraal." vervangen door de woorden "is de in aanmerking te nemen traagheidsstraal voor de berekening van de herleide doorsnede gelijk aan de minimale traagheidsstraal.";
13° in de Nederlandse tekst van het vroegere punt d.7.1., vierde streepje, derde alinea, worden de woorden "in welk geval 8/10 van deze lengte moet genomen worden." vervangen door de woorden "in welk geval 8/10 van deze lengte wordt genomen.";
14° in de Nederlandse tekst van het vroegere punt d.7.1., vijfde streepje, wordt de eerste alinea vervangen als volgt:
"Wanneer een stuk tegelijkertijd gedrukt en gebogen is, worden de spanningen met gelijk teken voortkomende uit beide krachten samengesteld. De drukspanning wordt daarbij berekend op de herleide doorsnede overeenstemmend met het meest waarschijnlijke knikvlak en de buigspanning wordt verhoogd om rekening te houden met de weerstand tegen zijdelingse knik van de op druk belaste hoekstijl.";
15° in de Nederlandse tekst van het vroegere punt d.7.1., vijfde streepje, tweede alinea, worden de woorden "moet gelijk genomen worden aan:" vervangen door de woorden "wordt gelijk genomen aan:";
16° in de Nederlandse tekst van het vroegere punt d.7.1., zesde streepje, wordt de derde alinea vervangen als volgt:
"Voor de met enkelvoudige afschuiving belaste bouten worden de hierboven voorgeschreven grenswaarden voor de gemiddelde druk op het diametrale contactoppervlak met 1/5 verminderd.";
17° in de Nederlandse tekst van het vroegere punt d.7.1., zevende streepje, worden de woorden "Gelaste verbindingen moeten, voor de hoogste kracht waaraan zij worden onderworpen, een veiligheidscoëfficiënt hebben" vervangen door de woorden "Gelaste verbindingen hebben, voor de hoogste kracht waaraan zij worden onderworpen, een veiligheidscoëfficiënt";
```

### arei-amendment-royal-decree-2026-07-20 p-9e962b10a4ccd34d25c23d69 (cited by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
18° het punt d.7.2. wordt opgeheven.
```

### electrical-installations-book-3-2025-nl p-0688a33898a620c24f98f819 (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928)

```text
De toegelaten belastingen voor het berekenen van lijnen die onderhevig zijn aan de maximale of
herleide windkracht uitgedrukt in N/mm² in de onderdelen uit gewalst staal van palen uit enkelvoudige
profielijzers en van masten in vakwerk, worden in tabel 7.9. gegeven.
Tabel 7.9. Toegelaten belastingen voor palen uit enkelvoudige profielijzers en masten in vakwerk (in N/mm²)
Toegelaten belastingen
Staalsoort voor alle steunen voor de ankersteunen
uitgezonderd
ankersteunen
staal AE 235
trek, druk en buiging 170 240
afschuiving 102 144
staal AE 355
trek, druk en buiging 260 340
afschuiving 156 204
Voor het berekenen van de samenstellende delen van een lijn die onderhevig is aan uitzonderlijke
maximale windkracht zijn de toegelaten belastingen, deze die overeenkomen met de elasticiteitsgrens
van het betreffende materiaal.
d.7. Netto- en herleide doorsneden
d.7.1. Algemeenheden
Met uitzondering van hoogspanningslijnen van 2e categorie met vakwerkpylonen (zie punt 2.
```

### electrical-installations-book-3-2025-nl p-1a4fe1b060e63b59645a28b7 (cited by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928)

```text
hierna) zijn de volgende voorschriften van toepassing.
− Bij de berekening van de onderdelen belast op trek of buiging moeten de «netto»
doorsneden beschouwd worden d.w.z. klinknagel- of boutgaten niet meegeteld; voor
onderdelen belast op druk zijn het de «herleide» doorsneden, zoals hieronder bepaald.
− De onderdelen onderworpen aan niet excentrische drukbelasting moeten zodanig berekend
worden dat de gemiddelde drukspanning op de herleide doorsnede niet groter is dan de
hierboven onder d.6. vermelde toegelaten waarden voor stukken in gewalst staal.
Voor volle staven in gewalst staal, wordt, in functie van de slankheidsgraad, de
herleidingsfactor van de doorsnede opgegeven in tabel 7.10.
TRANSMISSIE EN DISTRIBUTIE − DEEL 7 BIJZONDERE INSTALLATIES EN RUIMTEN | 206
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
Tabel 7.10. Herleidingsfactor van de doorsnede voor volle staven in gewalst staal
Staalsoort Slankheidsgraad Herleidingsfactor van de doorsnede
λ  20 1
15,784 − 0,0892  λ
20  λ  105
AE 235 14
212 .200
105  λ
14(1,516 + 0,0142λ )λ²
```

### electrical-installations-book-3-2025-nl p-ea433ac2ea7acff33d424773 (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d)

```text
λ  20 1
24,180 − 0,159  λ
20  λ  85
AE 355 21
212 .200
85  λ
21(1,516 + 0,0142λ )λ²
De slankheidsgraad  van een stuk is de verhouding van de aan knik onderworpen lengte tot
de met het beschouwde knikvlak overeenstemmende traagheidsstraal. De herleide
doorsnede moet voor de meest ongunstige slankheid berekend worden.
Voor de masten in vakwerk mag de slankheidsgraad niet groter zijn dan 150 voor de
hoekstijlen en 200 voor de andere onderdelen.
− Voor stukken op druk belast die samengesteld zijn uit niet onderling verbonden delen
(vakwerkstukken), moet de herleidingsfactor van het gehele stuk bepaald worden in
overeenstemming met de meest ongunstige slankheid; deze herleidingsfactor wordt bepaald
volgens tabel 7.10. alsof het een vol stuk betrof.
De herleide doorsnede van het stuk moet bepaald worden door vermenigvuldiging van de
totale doorsnede van de samenstellende delen met de herleidingsfactor van het geheel en
met de individuele herleidingsfactor van één van de samenstellende delen.
Indien echter de slankheidsgraad van een samenstellend deel niet groter is dan 40, moet
```

### arei-amendment-royal-decree-2026-07-20 p-c6150b9715ee7f61d4ea7bac (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Art. 16. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt c.3. aangevuld met een derde streepje, luidende:
"- bij gebruik van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-023941382c71827971e97f83 (cited by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Art. 17. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, worden vóór het punt d.1. drie alinea's ingevoegd, luidende:
"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie.
De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit.
In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit.".
```

### arei-amendment-royal-decree-2026-07-20 p-43a419b99cb925f7dee013ed (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Art. 18. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten berekend worden" vervangen door de woorden "worden berekend".
```

### electrical-installations-book-3-2025-nl p-163de6604b830f67bf4d09d3 (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
− in foutomstandigheden, met inbegrip van aardfouten in andere stroombanen,
tot deze van de absolute conventionele spanningsgrens bepaald in onderafdeling 2.4.1.1.
Zeer lage beschermingsspanning (ZLBS): zeer lage spanning waarvan de waarde beperkt blijft:
− in normale bedrijfsomstandigheden, en
− in foutomstandigheden, met uitzondering van aardfouten in andere stroombanen,
tot deze van de absolute conventionele spanningsgrens bepaald in onderafdeling 2.4.1.1.
De ZLBS verschilt van de ZLVS door het feit dat een punt van de stroombaan op ZLBS met de aarde mag worden
verbonden.
Zeer lage functionele spanning (ZLFS): zeer lage spanning waarvan de waarde beperkt blijft:
− in normale bedrijfsomstandigheden,
tot deze van de absolute conventionele spanningsgrens bepaald in onderafdeling 2.4.1.1.
Beschermingsscheiding op ZLS en LS: een scheiding tussen de actieve delen op ZLS en LS die een
isolatiedoorslagvastheid heeft gelijkwaardig aan deze van de dubbele isolatie.
Afdeling 2.3.2. Spanningsgebieden in wisselstroom
Voor wisselspanningen worden de effectieve waarden aangegeven.
De indeling van een elektrische installatie in één van de spanningsgebieden geschiedt in functie van haar
nominale spanning U tussen actieve geleiders volgens tabel 2.1.
Tabel 2.1. Spanningsgebieden in wisselstroom
Spanningsgebieden in
wisselstroom (V)
```

### electrical-installations-book-3-2025-nl p-e93ce65b2ae657aaaaac973b (cited by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Zeer lage spanning U  50
1e categorie 50 < U  500
Laagspanning
2e categorie 500 < U  1000
1e categorie 1000 < U  50000
Hoogspanning
2e categorie U > 50000
Bovendien wordt, wanneer de spanning tussen een van de actieve geleiders en een vreemd geleidend deel de in
de tabel vermelde waarden overschrijdt, deze spanning gebruikt om de indeling van de elektrische installatie
te bepalen.
Afdeling 2.3.3. Spanningsgebieden in gelijkstroom
Voor gelijkspanningen worden de gemiddelde waarden aangegeven.
De indeling van een elektrische installatie in één van de spanningsgebieden geschiedt in functie van haar
nominale spanning U tussen actieve geleiders volgens tabel 2.2.
Tabel 2.2. Spanningsgebieden in gelijkstroom
Spanningsgebieden (V)
in gelijkstroom in gelijkstroom
met rimpel zonder rimpel
Zeer lage spanning U  75 U  120
1e categorie 75 < U  750 120 < U  750
```

### electrical-installations-book-3-2025-nl p-78518074a30c1f232e1ecfe1 (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Laagspanning
2e categorie 750 < U  1500 750 < U  1500
Hoogspanning U > 1500 U > 1500
TRANSMISSIE EN DISTRIBUTIE − DEEL 2 BEGRIPPEN EN DEFINITIES | 12
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
Bovendien wordt, wanneer de spanning tussen een van de actieve geleiders en een vreemd geleidend deel de in
de tabel vermelde waarden overschrijdt, deze spanning gebruikt om de indeling van de elektrische installatie
te bepalen.
Hoofdstuk 2.4. Bescherming tegen elektrische schokken
Afdeling 2.4.1. Algemene begrippen
Onderafdeling 2.4.1.1. Algemeenheden
Elektrische schok: fysiopathologisch verschijnsel veroorzaakt door een elektrische stroom in het menselijk
lichaam.
Rechtstreekse aanraking: aanraking door personen van actieve delen van elektrisch materieel.
Onrechtstreekse aanraking: aanraking door personen van toevallig onder spanning staande massa’s.
Schokstroom: de stroom die door het menselijk lichaam vloeit en die een elektrische schok veroorzaakt.
Actieve geleider: een geleider bestemd voor het overbrengen van elektrische energie. De nulgeleider bij
wisselstroom en de compensatorgeleider bij gelijkstroom, zelfs indien deze geleiders gebruikt worden als
beschermingsgeleider beantwoorden eveneens aan deze bepaling.
Actieve delen:
```

### arei-amendment-royal-decree-2026-07-20 p-3bcf1609e0e3e078d498675c (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de tweede alinea worden de woorden "tabel 7.14." vervangen door de woorden "tabel 7.13.";
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13.
```

### arei-amendment-royal-decree-2026-07-20 p-22a5f98a03a3ce1da345486c (cited by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-07-20 p-41f5adf44e85955ebb5413f0 (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20-gazette p-d98e891945eb14fc361af3fe (cited by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE 42221
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/005788] [C − 2026/005788]
20 JULI 2026. — Koninklijk besluit tot wijziging van sommige delen 20 JUILLET 2026. — Arrêté royal modifiant certaines parties du
van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk chapitre 7.1. du Livre 3, introduit par l’arrêté royal du
besluit van 8 september 2019 tot vaststelling van Boek 1 betref- 8 septembre 2019 établissant le Livre 1 sur les installations
fende de elektrische installaties op laagspanning en op zeer lage électriques à basse tension et à très basse tension, le Livre 2 sur les
spanning, Boek 2 betreffende de elektrische installaties op hoog- installations électriques à haute tension et le Livre 3 sur les
spanning en Boek 3 betreffende de installaties voor transmissie en installations pour le transport et la distribution de l’énergie
distributie van elektrische energie électrique
RAAD VAN STATE CONSEIL D’ÉTAT
afdeling Wetgeving section de législation
Eerste kamer Première chambre
De door de Minister van Energie op 25 juni 2026 ingediende La demande d’avis introduite le 25 juin 2026 par le Ministre de
aanvraag om advies over een ontwerp van koninklijk besluit ‘tot l’Energie, sur un projet d’arrêté royal ‘modifiant certaines parties du
wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, chapitre 7.1 du Livre 3, introduit par l’arrêté royal du 8 septembre 2019
ingevoerd door het koninklijk besluit van 8 september 2019 tot établissant le Livre 1 sur les installations électriques à basse tension et
vaststelling van Boek 1 betreffende de elektrische installaties op à très basse tension, le Livre 2 sur les installations électriques à haute
laagspanning en op zeer lage spanning, Boek 2 betreffende de tension et le Livre 3 sur les installations pour le transport et la
```

### arei-amendment-royal-decree-2026-07-20-gazette p-226a1e217a2fe787e9ba62ff (context by lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928, lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
elektrische installaties op hoogspanning en Boek 3 betreffende de distribution de l’énergie électrique’, portant le numéro 79.643/1 du rôle
installaties voor transmissie en distributie van elektrische energie’, de la section de législation du Conseil d’État, a été rayée du rôle le
ingeschreven op de rol van de afdeling Wetgeving van de Raad van 1er juillet 2026, conformément à l’article 84, § 5, des lois ‘sur le Conseil
State onder het nummer 79.643/1, werd op 1 juli 2026 van de rol d’État’, coordonnées le 12 janvier 1973.
afgevoerd, overeenkomstig artikel 84, § 5, van de wetten op de Raad
van State, gecoördineerd op 12 januari 1973.
20 JULI 2026. — Koninklijk besluit tot wijziging van sommige delen 20 JUILLET 2026. — Arrêté royal modifiant certaines parties du
van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk chapitre 7.1. du Livre 3, introduit par l’arrêté royal du
besluit van 8 september 2019 tot vaststelling van Boek 1 betref- 8 septembre 2019 établissant le Livre 1 sur les installations
fende de elektrische installaties op laagspanning en op zeer lage électriques à basse tension et à très basse tension, le Livre 2 sur les
spanning, Boek 2 betreffende de elektrische installaties op hoog- installations électriques à haute tension et le Livre 3 sur les
spanning en Boek 3 betreffende de installaties voor transmissie en installations pour le transport et la distribution de l’énergie
distributie van elektrische energie électrique
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 10 maart 1925 op de elektriciteitsvoorziening, Vu la loi du 10 mars 1925 sur les distributions d’énergie électrique,
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-119c1dae1f1d1b08ae06e98b (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 14. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-f02fc436399ae77cc42e4a90 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
Artikel 2.5.2.3.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt vervangen door wat volgt:
“Art. 2.5.2.3.2. Er wordt voor gezorgd dat de niveaus van verontreinigende stoffen in de lucht in de volledige zones de grenswaarden, vermeld in afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, niet overschrijden.
Alle nodige maatregelen, die geen onevenredige kosten met zich meebrengen, worden genomen om ervoor te zorgen dat de niveaus van verontreinigende stoffen in de volledige zones de streefwaarden, vermeld in afdeling 1 en 2 van de voormelde bijlage, niet overschrijden.
Er wordt voor gezorgd dat de verplichtingen om de gemiddelde blootstelling aan PM2,5 en NO2 te verminderen, vermeld in afdeling 5, B, van de voormelde bijlage, worden nageleefd in alle territoriale eenheden voor gemiddelde blootstelling waar de concentratiedoelstellingen voor gemiddelde blootstelling, vermeld in afdeling 5, punt C, van de voormelde bijlage, worden overschreden.
De naleving van het eerste tot en met het derde lid wordt beoordeeld conform bijlage 2.5.3.4, die bij dit besluit is gevoegd.
De gemiddelde-blootstellingsindexen worden beoordeeld conform afdeling 5, punt A, van bijlage 2.5.3.1, die bij dit besluit is gevoegd.
Het tijdstip waarop aan de grenswaarden moet worden voldaan, vermeld in tabel 1 van afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, mag worden uitgesteld conform artikel 2.5.2.4.1/1.
Conform artikel 193 van het Verdrag betreffende de werking van de Europese Unie, mogen er verdergaande beschermingsmaatregelen worden gehandhaafd of worden ingevoerd, met inbegrip van luchtkwaliteitsnormen die strenger zijn dan de normen, vermeld in dit artikel. Binnen drie maanden nadat de verdergaande beschermingsmaatregelen zijn vastgesteld, wordt de Europese Commissie op de hoogte gebracht van die maatregelen.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-5ac6adf451b27fc48ff959b6 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 15. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7ee85cd1a6cdf5056db532c5 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
18° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden onder een hoogte van 3000 voet, omvat;
19° langetermijndoelstelling: een niveau dat op lange termijn moet worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de gezondheid van de mens en het milieu een doeltreffende bescherming te bieden;
20° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;
22° luchtverontreinigingshotspots: locaties binnen een zone met de hoogste concentraties waaraan de bevolking waarschijnlijk direct of indirect wordt blootgesteld gedurende een periode die significant is in verhouding tot de middelingstijd van de grenswaarden of de streefwaarden, ook als het verontreinigingsniveau sterk wordt beïnvloed door de emissies uit bronnen van zware verontreiniging, zoals nabijgelegen drukke en overbelaste wegen, één industriële bron of een industriegebied met veel bronnen, havens, luchthavens, intensieve verwarming van woningen, of een combinatie daarvan;
23° modelleringstoepassing: toepassing van een modelleringssysteem, opgevat als een keten van modellen en submodellen, met inbegrip van alle noodzakelijke inputgegevens, en de eventuele naverwerking;
24° monitoringsupersite: een meetstation op een stedelijkeachtergrondlocatie of ruraleachtergrondlocatie dat meerdere bemonsteringspunten combineert om langetermijngegevens over verschillende verontreinigende stoffen te verzamelen;
25° niveau: de concentratie van een verontreinigende stof in de lucht of de depositie daarvan op oppervlakken binnen een bepaalde tijd;
26° objectieve raming: informatie over het concentratie- of depositieniveau van een specifieke verontreinigende stof die door een analyse van deskundigen is verkregen en die het gebruik van statistische instrumenten kan omvatten;
27° oxidatief potentieel van zwevende deeltjes: een maat voor het vermogen van zwevende deeltjes om potentiële doelmoleculen te oxideren;
28° ozonprecursoren: stoffen die bijdragen tot de vorming van ozon in de onderste luchtlagen;
29° percentielwaarde Xq: de waarde die op de volgende wijze wordt berekend uit de waarden die over het hele jaar worden gemeten: alle werkelijk gemeten waarden, afgerond op de eenheid van 1 μg/m³, behalve voor de parameters waarvoor een grenswaarde < 5 μg/m³ is voorgeschreven, in welk geval er wordt afgerond op 0,01 μg/m³, worden op een rij gezet en voor elk meetpunt in de volgorde van grootte: X1 ≤ X2 ≤ X3 ≤ .....≤ Xk ≤ ..... ≤ Xn-1 ≤ Xn. Het q-percentiel is de waarde van het element met volgnummer k, waarbij k berekend wordt met de volgende formule: k = q x n, waarbij:
a) q = 0,98 voor het 98ste percentiel, 0,50 voor het 50ste percentiel, enzovoort;
b) n = het aantal werkelijk gemeten waarden.
De berekende waarde van k wordt afgerond op het meest nabijgelegen gehele getal. De percentielwaarde wordt maar als geldig beschouwd als ten minste 75% van de mogelijke waarden beschikbaar zijn en voor het bewuste meetpunt zo veel mogelijk gelijk over de hele referentieperiode zijn verdeeld;
30° PM2,5: zwevende deeltjes die een op grootte selecterende inlaat, zoals gedefinieerd in de referentiemethode voor bemonsteren en meten van PM2,5 NBN EN 12341 passeren met een efficiëntiegrens van 50% bij een aerodynamische diameter van 2,5 μm;
31° PM10: zwevende deeltjes die een op grootte selecterende inlaat, zoals gedefinieerd in de referentiemethode voor bemonsteren en meten van PM10 NBN EN 12341, passeren met een efficiëntiegrens van 50% bij een aerodynamische diameter van 10 µm;
32° polycyclische aromatische koolwaterstoffen: organische verbindingen die bestaan uit ten minste twee versmolten aromatische ringen die volledig uit koolstof en waterstof bestaan;
33° ruimtelijke representativiteit: een beoordelingsbenadering waarbij de meetgegevens over de luchtkwaliteit die op een bemonsteringspunt waargenomen zijn, representatief zijn voor een duidelijk afgebakend geografisch gebied, voor zover het verschil tussen de meetgegevens binnen dat gebied en de meetgegevens die op het bemonsteringspunt waargenomen zijn, een vooraf bepaald tolerantieniveau niet overschrijdt;
34° ruraleachtergrondlocaties: plaatsen in landelijke gebieden met een lage bevolkingsdichtheid waar de niveaus representatief zijn voor de blootstelling van de rurale bevolking in het algemeen, de vegetatie en de natuurlijke ecosystemen;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-abe61b33f1ef1f0216e24513 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
35° stedelijkeachtergrondlocaties: plaatsen in stedelijke en voorstedelijke gebieden waar de niveaus representatief zijn voor de blootstelling van de stedelijke bevolking in het algemeen;
36° stikstofoxiden: de som van het totale aantal volumedelen per miljard (ppbv) van stikstofmonoxide (NO) en stikstofdioxide (NO2), uitgedrukt in massaconcentratie-eenheden van stikstofdioxide (µg/m³);
37° stof: deeltjes van om het even welke vorm, structuur of dichtheid die in de gasfase onder bemonsteringscondities verstrooid zijn en die kunnen worden opgevangen door filtering onder specifiek omschreven omstandigheden na representatieve bemonstering van het gas dat moet worden geanalyseerd, en die vóór de filter en op de filter achterblijven;
38° streefwaarde: een niveau dat op basis van wetenschappelijke kennis is vastgesteld met het doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen en dat voor zover mogelijk binnen een bepaalde termijn moet worden bereikt;
39° territoriale eenheid voor gemiddelde blootstelling: een deel van het grondgebied van het Vlaams Gewest dat door de Vlaamse Milieumaatschappij is aangewezen om de gemiddelde-blootstellingsindex te bepalen, en dat overeenkomt met een NUTS 1- of NUTS 2-regio als vermeld in Verordening (EG) nr. 1059/2003 van het Europees Parlement en de Raad of een combinatie van twee of meer aangrenzende NUTS 1- of NUTS 2-regio’s, op voorwaarde dat hun totale gecombineerde omvang kleiner is dan het gehele grondgebied van die lidstaat en niet groter dan 85.000 km²;
40° totaal gasvormig kwik: elementaire kwikdamp (HG°) en reactief gasvormig kwik, namelijk in water oplosbare kwikverbindingen met een voldoende hoge dampdruk om in de gasfase te bestaan;
41° totale depositie: de totale massa aan verontreinigende stoffen die binnen een gegeven gebied en gegeven tijdspanne van de atmosfeer wordt overgebracht naar oppervlakten zoals bodem, vegetatie, water of gebouwen;
42° ultrafijne deeltjes: deeltjes met een diameter van minder dan of gelijk aan 100 nm, waarbij ultrafijne deeltjes worden gemeten als deeltjesaantalconcentratie per kubieke centimeter voor een groottebereik met een ondergrens van 10 nm en voor een groottebereik zonder beperking voor de bovengrens;
43° vaste metingen: metingen die gedurende ten minste één kalenderjaar op vaste locaties worden uitgevoerd op bemonsteringspunten, hetzij continu, hetzij door aselecte bemonstering, om de niveaus te bepalen overeenkomstig de desbetreffende gegevenskwaliteitsdoelstellingen;
44° verplichtingen om de gemiddelde blootstelling te verminderen: een procentuele vermindering van de gemiddelde blootstelling van de bevolking, uitgedrukt als een gemiddelde-blootstellingsindex, van een territoriale eenheid voor gemiddelde blootstelling, die wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen, die binnen een bepaalde termijn moet worden bereikt en die niet meer mag worden overschreden als die eenmaal bereikt is;
45° vluchtige organische stoffen, afgekort VOS: organische stoffen van antropogene en biogene bronnen, uitgezonderd methaan, die onder invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren;
46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;
47° zwarte koolstof: koolstofhoudende aerosolen die door lichtabsorptie worden gemeten;
48° zwaveloxiden (SOX): alle zwavelverbindingen die worden uitgedrukt als zwaveldioxide, waaronder zwaveldioxide (SO2), zwaveltrioxide (SO3), zwavelzuur (H2SO4) en gereduceerde zwavelverbindingen, zoals waterstofsulfide (H2S), mercaptanen en dimethylsulfiden.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b941a2d4822eb027685c83ba (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 2. (vanaf 2026-12-11)
In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-2f7a60fb09d6c2900bd74227 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 8. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-a5ae1b8e5433ad8f0388f712 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
Artikel 2.5.2.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.2.2. §1. De Vlaamse Milieumaatschappij voert in al haar zones beoordelingen uit van de luchtkwaliteit voor de verontreinigende stoffen, vermeld in artikel 2.5.2.2.1, overeenkomstig de criteria, vermeld in paragraaf 2 tot en met 6, en conform bijlage 2.5.3.4, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-394db9189eccde7d47ba36c6 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
§2. In alle zones die zijn ingedeeld als zones waarin de beoordelingsdrempels voor de verontreinigende stoffen, vermeld in artikel 2.5.2.2.1, worden overschreden, worden vaste metingen gebruikt om de luchtkwaliteit te beoordelen. De vaste metingen kunnen worden aangevuld met modelleringstoepassingen of indicatieve metingen om de luchtkwaliteit te beoordelen en om adequate informatie over de ruimtelijke spreiding van luchtvervuilende stoffen en de ruimtelijke representativiteit van vaste metingen te verkrijgen.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-567b2133b12a2204ce04e989 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 27. (vanaf 2026-12-11)
In hetzelfde besluit, het laatst gewijzigd bij het ministerieel besluit van 29 april 2025, wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b6421ecf9b4749c9fd9549ba (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 28. (vanaf 2026-12-11)
Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-320cfcfa2d92a60e752a3688 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 29. (vanaf 2026-12-11)
Bijlage 2.5.3.2 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door de bijlage die als bijlage 2 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-851fce94a7bf3246faa99108 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 μg/m3 overschreden
kalenderjaar | 20 μg/m3
benzeen
kalenderjaar | 3,4 μg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) | 10 mg/m3
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 4 mg/m3 overschreden
lood (Pb)
kalenderjaar | 0,5 μg/m3
arseen (As)
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
middelingstijd | grenswaarde
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-d94155f88de956bb924113cc (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 1. (vanaf 2026-12-11)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 september 2025, worden de definities “LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)” vervangen door wat volgt:
“DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een door de Vlaamse Milieumaatschappij vast te stellen bevolkingsdichtheid per km²;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen door menselijke activiteiten;
4° AOT40: het gesommeerde verschil, uitgedrukt in (μg/m3).uur, tussen de uurconcentraties boven 80 μg/m3 (= 40 deeltjes per miljard) en 80 μg/m3 over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, lood, nikkel en benzo(a)pyreen: het totale gehalte aan die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om een niveau te meten, te berekenen, te voorspellen of te ramen;
7° beoordelingsdrempel: het niveau dat bepaalt welk beoordelingsregime moet worden gebruikt voor de beoordeling van de luchtkwaliteit;
8° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
9° concentratiedoelstelling voor gemiddelde blootstelling: een niveau van de gemiddelde-blootstellingsindex dat moet worden bereikt met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen;
10° gemiddelde-blootstellingsindex (GBI): een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijkeachtergrondlocaties, verspreid over de territoriale eenheid voor gemiddelde blootstelling, of, als die territoriale eenheid geen stedelijk gebied omvat, op ruraleachtergrondlocaties, en dat de blootstelling van de bevolking weergeeft en wordt gebruikt om te controleren of aan de verplichting om de gemiddelde blootstelling te verminderen en aan de concentratiedoelstelling voor de gemiddelde blootstelling voor die territoriale eenheid is voldaan;
11° grenswaarde: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld met als doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen, en dat binnen een bepaalde termijn moet worden bereikt en, als het eenmaal is bereikt, niet meer mag worden overschreden;
12° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
13° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
14° indicatieve metingen: metingen die hetzij met regelmatige tussenpozen gedurende een kalenderjaar, hetzij door middel van aselecte bemonstering worden gedaan om de niveaus vast te stellen overeenkomstig gegevenskwaliteitsdoelstellingen die minder strikt zijn dan die waaraan vaste metingen moeten voldoen;
15° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder gevoelige bevolkingsgroepen en kwetsbare groepen en waarbij een onmiddellijke en toereikende informatievoorziening noodzakelijk is;
16° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
17° kritiek niveau: een niveau waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-21acf5460512413119b945dc (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 13. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-51de493f733ea03a4772a511 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
Artikel 2.5.2.3.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.3.1. §1. In zones waar de niveaus van verontreinigende stoffen in de lucht lager zijn dan de respectieve grenswaarden, vermeld in afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, worden de niveaus van die verontreinigende stoffen beneden de grenswaarden gehouden.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-4490f5603c8ded1abd5847bd (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
§2. In zones waar de niveaus van verontreinigende stoffen in de lucht lager zijn dan de streefwaarden, vermeld in afdeling 1 en 2 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, worden de nodige maatregelen, die geen onevenredige kosten met zich meebrengen, genomen om die niveaus beneden de streefwaarden te houden.
Er wordt naar gestreefd om de langetermijndoelstellingen voor ozon, vermeld in afdeling 2 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, te bereiken. Zodra die doelstellingen zijn bereikt, wordt er naar gestreefd om de ozonniveaus onder die langetermijndoelstellingen te houden, op voorwaarde dat factoren zoals de grensoverschrijdende aard van ozonverontreiniging, vluchtige organische stoffen uit biogene bronnen en de meteorologische omstandigheden dat toelaten en op voorwaarde dat eventuele noodzakelijke maatregelen geen onevenredige kosten met zich meebrengen.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-0b30a758b858acbfaff4d162 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
§8. Luchtkwaliteitsplannen en routekaarten inzake luchtkwaliteit worden binnen zestig dagen na de vaststelling ervan aan de Europese Commissie meegedeeld.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-2348d2295bdd2d5fe87eaf70 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
ART 21. (vanaf 2026-12-11)
Er wordt een artikel 2.5.2.4.1/1 in hetzelfde besluit ingevoegd dat luidt als volgt:
“Art. 2.5.2.4.1/1, §1. Als in een bepaalde zone overeenstemming met de grenswaarden voor zwevende deeltjes (PM10 en PM2,5), stikstofdioxide, benzeen of benzo(a)pyreen niet kan worden bereikt op het uiterste tijdstip, vermeld in tabel 1 van afdeling 1 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, mag de Vlaamse Minister de tijdstippen voor die specifieke zone uitstellen met een periode die door een routekaart inzake luchtkwaliteit wordt gerechtvaardigd, als voldaan is aan de voorwaarden, vermeld in paragraaf 2, tot een van de volgende data:
1° tot 1 januari 2040, als dat gerechtvaardigd is op grond van locatiespecifieke dispersiekarakteristieken, orografische randvoorwaarden, ongunstige klimatologische omstandigheden, grensoverschrijdende bijdragen, of als de noodzakelijke verminderingen alleen kunnen worden bereikt door een aanzienlijk deel van de bestaande huishoudelijke verwarmingssystemen te vervangen die de bron zijn van verontreiniging die overschrijdingen veroorzaakt;
2° tot 1 januari 2035, als dat gerechtvaardigd is door prognoses waaruit blijkt dat zelfs als er rekening wordt gehouden met het verwachte effect van doeltreffende luchtverontreinigingsmaatregelen die in de routekaart inzake luchtkwaliteit zijn vastgesteld, niet aan de grenswaarden kan worden voldaan uiterlijk op het tijdstip waarop aan de grenswaarden moet worden voldaan.
Als een tijdstip waarop aan de waarden moet worden voldaan conform het eerste lid, 2°, is uitgesteld, maar uiterlijk op dat uitgestelde tijdstip niet aan de grenswaarden kan worden voldaan, kan de Vlaamse Minister dat tijdstip voor die specifieke zone voor een tweede en laatste keer uitstellen met een periode die niet langer is dan twee jaar na het einde van de eerste uitstelperiode en die gerechtvaardigd is op grond van een geactualiseerde routekaart inzake luchtkwaliteit, als aan de voorwaarden, vermeld in paragraaf 2, is voldaan. De routekaart wordt vastgesteld door de Vlaamse Regering.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-f336c767941fd9c75cf0cfea (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
§2. De Vlaamse Minister mag conform paragraaf 1 een tijdstip waarop aan de waarden moet worden voldaan, uitstellen als aan de volgende voorwaarden is voldaan:
1° voor de zone waarvoor het uitstel moet gelden, is uiterlijk op 31 december 2028 een routekaart inzake luchtkwaliteit opgesteld die aan de vereisten, vermeld in artikel 2.5.2.4.1 §6, §7 en §8, voldoet;
2° de routekaart inzake luchtkwaliteit, vermeld in punt 1°, is aangevuld met informatie over de maatregelen om de luchtverontreiniging te verminderen, vermeld in punt B van bijlage 2.5.3.8, die bij dit besluit is gevoegd, en toont aan op welke wijze perioden van overschrijding van de grenswaarden zo kort mogelijk zullen worden gehouden;
3° de routekaart inzake luchtkwaliteit, vermeld in punt 1°, wordt onderbouwd door luchtkwaliteitsprognoses, met inbegrip van de
luchtkwaliteitsprognoses die zijn uitgevoerd voor de toepassing van punt A, 5, en punt A, 7, e), van bijlage 2.5.3.8, die bij dit besluit is gevoegd, waaruit blijkt op welke wijze zo spoedig mogelijk en uiterlijk op het einde van het uitgestelde tijdstip waarop aan de grenswaarden moet worden voldaan, aan de grenswaarden zal worden voldaan, met inachtneming van redelijke en evenredige maatregelen;
4° in de routekaart inzake luchtkwaliteit, vermeld in punt 1°, wordt uiteengezet op welke wijze het publiek, met name gevoelige bevolkingsgroepen en kwetsbare groepen, op coherente en bevattelijke wijze zal worden geïnformeerd over de gevolgen van het uitstel voor de gezondheid van de mens en het milieu;
5° in de routekaart inzake luchtkwaliteit, vermeld in punt 1°, wordt uiteengezet op welke wijze aanvullende financiering, onder meer via relevante regionale programma's en, als dat van toepassing is, Uniefinancieringsprogramma's, zal worden gemobiliseerd om de verbetering van de luchtkwaliteit in de zone waarop het uitstel van toepassing zou zijn, te versnellen;
6° aan de voorwaarden, vermeld in paragraaf 3, is voldaan tijdens de volledige periode van uitstel van het tijdstip waarop aan de grenswaarden moet worden voldaan;
7° als een tijdstip waarop aan de grenswaarden moet worden voldaan conform paragraaf 1, tweede lid, wordt uitgesteld, blijkt uit de geactualiseerde routekaart inzake luchtkwaliteit, vermeld in paragraaf 1, tweede lid, dat:
a) de eerste routekaart inzake luchtkwaliteit is uitgevoerd of dat er stappen zijn ondernomen om ze uit te voeren; en
b) de eerste routekaart inzake luchtkwaliteit wordt aangevuld met een analyse waaruit blijkt dat de oorspronkelijke nalevingsprognoses, vermeld in punt 3°, niet zijn uitgekomen.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c7e1742c350b913bf23817ed (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
§3. Gedurende de periode van uitstel van een tijdstip waarop aan de grenswaarden moet worden voldaan conform paragraaf 1, wordt ervoor gezorgd dat aan de volgende voorwaarden wordt voldaan:
1° de maatregelen in de routekaart inzake luchtkwaliteit, vermeld in paragraaf 1, of, als dat van toepassing is, in de geactualiseerde versie, vermeld in punt 2°, worden, zoals werd aangetoond in de vorm van een uitvoeringsverslag, uitgevoerd met inbegrip van geactualiseerde prognoses voor emissies en, waar mogelijk, concentraties die om de tweeënhalf jaar en voor het eerst uiterlijk op 30 juni 2031 aan de Europese Commissie worden verstrekt. Als dat relevant is, kan worden verwezen naar de meest recente programma's en emissieprognoses die op grond van artikel 2.10.6.1. zijn gemeld, en ook naar het bijbehorende informatieve inventarisatierapport. Het uitvoeringsverslag kan eventueel in de geactualiseerde routekaart inzake luchtkwaliteit worden opgenomen;
2° de routekaart inzake luchtkwaliteit, vermeld in paragraaf 1, wordt geactualiseerd conform artikel 2.5.2.4.1, §5, van dit besluit;
3° vanaf 1 januari 2035 vertonen de concentratieniveaus voor de verontreinigende stof in kwestie een algemene neerwaartse tendens in overeenstemming met een indicatief traject in de richting van naleving dat wordt uitgestippeld in een geactualiseerde routekaart inzake luchtkwaliteit die is vastgesteld op grond van punt A, 7, e), van bijlage 2.5.3.8, die bij dit besluit is gevoegd;
4° de uitvoeringsverslagen en de geactualiseerde routekaarten inzake luchtkwaliteit worden binnen zestig dagen na de vaststelling ervan aan de Europese Commissie meegedeeld.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-4473e94d7611b74f70bbbc91 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
§4. De methoden en gegevens die worden gebruikt om de prognoses op te stellen die als reden voor het uitstel worden aangevoerd, worden gerechtvaardigd.".
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-51918a6184c07616a49b9823 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 17. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-cc3dc3d73a9979fa634a0a95 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
Artikel 2.5.2.3.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.3.5. De Vlaamse Milieumaatschappij mag voor een bepaald jaar de volgende elementen aangeven:
1° de zones waar overschrijdingen van grenswaarden voor een bepaalde verontreinigende stof toe te schrijven zijn aan natuurlijke bronnen;
2° territoriale eenheden voor gemiddelde blootstelling waar overschrijdingen van het niveau dat bepaald is door de verplichtingen om de gemiddelde blootstelling te verminderen, toe te schrijven zijn aan natuurlijke bronnen.
De Vlaamse Milieumaatschappij bezorgt de Europese Commissie lijsten van de zones en territoriale eenheden voor gemiddelde blootstelling, vermeld in het eerste lid, samen met informatie over de concentraties en bronnen en het bewijsmateriaal dat aantoont dat de overschrijdingen aan natuurlijke bronnen zijn toe te schrijven.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-08c7b864b09dfe726daa3857 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 18. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-fd32e1b8adcf9b0c9c06a273 (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
Artikel 2.5.2.3.6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.3.6. De Vlaamse Milieumaatschappij mag voor een bepaald jaar zones aangeven waar de grenswaarden worden overschreden door concentraties van PM10 in de lucht die toe te schrijven zijn aan de opwerveling van deeltjes door zand en zout op de wegen te strooien in de winter.
De Vlaamse Milieumaatschappij bezorgt de Europese Commissie een lijst van de zones, vermeld in het eerste lid, samen met informatie over de PM10concentraties en -bronnen, die in die zones aanwezig zijn.
De Vlaamse Milieumaatschappij levert ook de bewijzen dat die overschrijdingen veroorzaakt zijn door dergelijke opgewervelde deeltjes, en dat in redelijke mate is geprobeerd om die concentraties te verlagen.
Met behoud van de toepassing van artikel 2.5.2.3.5, wordt voor de zones, vermeld in het eerste lid, het luchtkwaliteitsplan, vermeld in artikel 2.5.2.4.1, alleen vastgesteld als de overschrijdingen zijn toe te schrijven aan andere PM10bronnen dan het strooien van zand en zout op de wegen in de winter.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b84883c749fbaf0495b9bd11 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 19. (vanaf 2026-12-11)
De artikelen 2.5.2.3.7, 2.5.2.3.8, 2.5.2.3.9, 2.5.2.3.10 en 2.5.2.3.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, worden opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-air-quality-decree-2026-10-01 p-0b087a0aca6344a40fbe71bf (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
Art. 42. Dit besluit treedt in werking op 11 december 2026.
```

### flemish-air-quality-decree-2026-10-01 p-3b8c9b1ab66197682e0e280e (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
Art. 43. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1.
Bijlage 1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wat betreft de implementatie van Europese regelgeving over de luchtkwaliteit
Bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd grenswaarde
PM2,5
1 dag mag niet vaker dan 18 keer per kalenderjaar worden
25 µg/m3 overschreden
kalenderjaar 10 µg/m3
PM10
1 dag mag niet vaker dan 18 keer per kalenderjaar worden
45 µg/m3 overschreden
kalenderjaar 20 µg/m3
stikstofdioxide (NO2)
1 uur mag niet vaker dan 3 keer per kalenderjaar worden
200 µg/m3 overschreden
1 dag mag niet vaker dan 18 keer per kalenderjaar worden
```

### flemish-air-quality-decree-2026-10-01 p-b82d4a29d061220966a1dae5 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5, lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
50 µg/m3 overschreden
kalenderjaar 20 µg/m3
zwaveldioxide (SO2)
1 uur mag niet vaker dan 3 keer per kalenderjaar worden
350 µg/m3 overschreden
1 dag mag niet vaker dan 18 keer per kalenderjaar worden
50 µg/m3 overschreden
kalenderjaar 20 µg/m3
benzeen
kalenderjaar 3,4 µg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) 10 mg/m3
1 dag mag niet vaker dan 18 keer per kalenderjaar worden
4 mg/m3 overschreden
lood (Pb)
kalenderjaar 0,5 µg/m3
arseen (As)
kalenderjaar 6,0 ng/m3
cadmium (Cd)
kalenderjaar 5,0 ng/m3
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4fa2979ba6d70d422af6c728 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
Masteropleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
- de afstudeerrichting master of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
- manama-opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen.
Bacheloropleidingen:
- voor de professionele bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie;
o de afstudeerrichting “Milieu- en Duurzaamheidsmanagement”, behorend tot de opleiding Bedrijfsmanagement, verbonden aan het studiegebied Handelswetenschappen en Bedrijfskunde;
o De afstudeerrichting “Integrale Veiligheid”, behorend tot de opleiding Integrale Veiligheid, verbonden aan het studiegebied Industrie en Omgeving;
- voor de academische bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
o de afstudeerrichting bachelor of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
- voor de banaba:
o opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
Graduaatsopleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
Secundair onderwijs:
- voor de doorstroomfinaliteit structuuronderdelen van de derde graad die verbonden zijn aan de studiedomeinen STEM, Land- en Tuinbouw en Voeding en Horeca;
- voor het domeinoverschrijdende studiedomein structuuronderdelen van de derde graad met een component wetenschappen;
- voor de dubbele finaliteit (gericht op doorstroom naar de arbeidsmarkt en professionele bachelor) structuuronderdelen van de 3de graad die verbonden zijn aan het studiedomein STEM en Land- en Tuinbouw.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-174b689b379f7c67c2f1555e (cited by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
BIJLAGE 2.5.3.1. (vanaf 2026-12-11)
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
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 μg/m3 overschreden
kalenderjaar | 20 μg/m3
benzeen
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-36d787101fce6d71e4cc6449 (context by lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5)

```text
kalenderjaar | 3,4 μg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) | 10 mg/m3
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 4 mg/m3 overschreden
lood (Pb)
kalenderjaar | 0,5 μg/m3
arseen (As)
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
kalenderjaar | 25 µg/m³
PM10
```

### electrical-installations-book-3-2025-nl p-f1bda12a9359f6a1d3da64a0 (cited by lk-5a867730-84f6-43e3-a71b-56fa6905115d)

```text
enkel de vermindering van het geheel in aanmerking genomen worden.
− Voor stukken bestaande uit één enkel hoekijzer moet de in aanmerking te nemen
traagheidsstraal voor de berekening van de herleide doorsnede gelijk zijn aan de minimale
traagheidsstraal.
Voor de hoekstijlen waarop zich beurtelings op beide flenzen van het hoekijzer
vakwerkverbindingsknopen bevinden, mag nochtans de met een flens evenwijdige
traagheidsstraal aangenomen worden.
Voor vakwerkmasten is de in aanmerking te nemen kniklengte bij de berekening van de
slankheid voor de bepaling van de herleide doorsnede, de lengte tussen de twee punten van
het beschouwde deel bestand tegen vervorming in het beoogde vlak, behalve indien de
uiteinden van de stukken ingeklemd zijn volgens dit knikvlak, in welk geval 8/10 van deze
lengte moet genomen worden.
Het kruispunt van twee staven, de één belast op trek, de andere op druk, mag beschouwd
worden als een punt dat verzekerd is tegen vervorming in het knikvlak voor zover de kracht
waarvoor de getrokken staaf berekend is, in absolute waarde ten minste gelijk is aan de
drukkracht en voor zover de verbinding van de staven in hun kruispunt voldoende is.
− Wanneer een stuk tegelijkertijd gedrukt en gebogen is, moeten de spanningen met gelijk
teken voortkomende uit beide krachten worden samengeteld. De drukspanning moet daarbij
berekend worden op de herleide doorsnede overeenstemmend met het meest
waarschijnlijke knikvlak en de buigspanning moet verhoogd worden om rekening te houden
```

### electrical-installations-book-3-2025-nl p-87da42a2ae5a77c473cbf0b5 (context by lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
met de weerstand tegen zijdelingse knik van de op druk belaste hoekstijl.
De vermeerderingsfactor voor de buigspanning moet gelijk genomen worden aan:
1
1− 0,0005 L/i
Daarin is:
L = de theoretische lengte van het stuk of de hartlijnafstand tussen de doelmatig tegen
zijdelingse vervorming verzekerde punten;
TRANSMISSIE EN DISTRIBUTIE − DEEL 7 BIJZONDERE INSTALLATIES EN RUIMTEN | 207
BOEK 3 INSTALLATIES VOOR TRANSMISSIE EN DISTRIBUTIE VAN ELEKTRISCHE ENERGIE
i = de traagheidsstraal van het op druk belaste deel van het stuk genomen ten opzichte
van de as evenwijdig aan het buigingsvlak.
− De toegelaten schuifspanning voor schroefbouten en klinknagels is ten hoogste gelijk aan
4/5 van de toegelaten spanning bij enkelvoudige trekkracht van de vermelde schroefbouten
en klinknagels.
Met een diametraal contactoppervlak gelijk aan het product van de bout- of
klinknageldiameter met de dikte van het te bevestigen stuk, mag de gemiddelde druk op dit
contactvlak voor schroefbouten en klinknagels die aan dubbele afschuiving zijn onderworpen
ten hoogste gelijk zijn aan de hierna genoemde waarden:
• voor gedraaide schroefbouten en klinknagels: 2,4 maal de hierboven bepaalde
schuifspanning;
```

### electrical-installations-book-3-2025-nl p-f3582fc9841b941f41f82390 (cited by lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
• voor gewone ruwe bouten: 2 maal de hierboven bepaalde schuifspanning.
Voor de met enkelvoudige afschuiving belaste bouten moeten de hierboven voorgeschreven
grenswaarden voor de gemiddelde druk op het diametrale contactoppervlak met 1/5
verminderd worden.
− Gelaste verbindingen moeten, voor de hoogste kracht waaraan zij worden onderworpen, een
veiligheidscoëfficiënt hebben die ten opzichte van hun trekweerstand ten minste gelijk is
aan 3 wanneer de kracht in het metaal van de verbonden staven berekend wordt met één
van de toegelaten spanningen.
d.7.2. Bij hoogspanning
De Minister die Energie onder zijn bevoegdheid heeft bepaalt bij besluit de berekeningswijze
van de samenstellende delen voor hoogspanningslijnen van 2e categorie met vakwerkpylonen.
d.8. Palen in gewapend beton
d.8.1. Algemeenheden
Palen in gewapend beton moeten voldoen aan de veiligheidsvoorschriften die voorkomen in de
desbetreffende, door de Koning gehomologeerde, norm of beantwoorden aan bepalingen die ten
minste een gelijkwaardig veiligheidsniveau bieden als dit bepaald in deze norm.
d.8.2. Bij hoogspanning
De hoogspanningslijnen van 2e categorie met een nominale spanning die niet groter is dan 70 kV
worden, voor wat betreft de windbelasting, gelijkgesteld met hoogspanningslijnen van 1e
categorie.
```

### electrical-installations-book-3-2025-nl p-5cdbb51bf76a0e6569c83a70 (context by lk-5a867730-84f6-43e3-a71b-56fa6905115d, lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
d.9. Houten palen
Houten palen moeten voldoen aan de veiligheidsvoorschriften die voorkomen in de desbetreffende, door
de Koning gehomologeerde, norm of beantwoorden aan bepalingen die ten minste een gelijkwaardig
veiligheidsniveau bieden als dit bepaald in deze norm. Ten aanzien van de breukbelasting moeten houten
palen berekend worden met een veiligheidscoëfficiënt van 3,5.
d.10. Stabiliteit tegen omvallen
De stabiliteit van steunen tegen omvallen moet berekend worden rekening houdend met het grootste
kipmoment en met de voor de stabiliteit gunstig tegenwerkende momenten.
Die tegenwerkende momenten worden bepaald door:
− het gewicht van het geheel;
− de reacties van de gronden die het kantelen van de funderingen tegenwerken.
De stabiliteitscoëfficiënt tegen omkantelen is de verhouding tussen de som van de tegenwerkende
momenten en het kantelmoment.
In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan:
− 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide
kracht;
− 1,00 wanneer de windbelasting berekend is voor zijn uitzonderlijke maximumkracht.
d.11. Verankerings- en eindsteunen
De berekening van de mechanische stabiliteit van de verankerings- en eindsteunen moet bovendien
rekening houden met hun meer specifieke functie.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-757c592bf15353b75c1f9f09 (cited by lk-657fc575-791b-4d14-9267-03a23e128dfa)

```text
Art. 4. Pour l'engagement et la liquidation des crédits affectés à l'exécution et à l'application des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### arei-amendment-royal-decree-2026-07-20 p-7d92c2a690729fd2be794ea1 (context by lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997)

```text
Art. 26. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.8., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° de titel van het punt 8.1. wordt opgeheven;
2° in de Nederlandse tekst van het vroegere punt d.8.1 wordt het woord "moeten" opgeheven;
3° het punt d.8.2. wordt opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-34ff4f1999c948f908f13343 (cited by lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
PM2,5
kalenderjaar | 25 µg/m³
PM10
1 dag | 50 μg/m3 | mag niet vaker dan 35 keer per kalenderjaar worden overschreden
kalenderjaar | 40 μg/m3
stikstofdioxide (NO2)
1 uur | 200 μg/m3 | mag niet vaker dan 18 keer per kalenderjaar worden overschreden
kalenderjaar | 40 μg/m3
zwaveldioxide (SO2)
1 uur | 350 μg/m3 | mag niet vaker dan 24 keer per kalenderjaar worden overschreden
1 dag | 125 μg/m3 | mag niet vaker dan 3 keer per kalenderjaar worden overschreden
benzeen
kalenderjaar | 5 μg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) | 10 mg/m3
lood (Pb)
kalenderjaar | 0,5 μg/m3
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 3. Streefwaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
arseen (As)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-cbe3e41d64ed0c33404d98da (context by lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
Afdeling 2. Streefwaarden en langetermijndoelstellingen voor ozon
A. Definities en criteria
De geaccumuleerde blootstelling aan ozon boven een drempel van 40 deeltjes per miljard (AOT40), uitgedrukt in (μg/m3) × uur, staat voor het gesommeerde verschil tussen de uurconcentraties boven 80 μg/m³ (= 40 deeltjes per miljard) en 80 μg/m³ over een bepaalde periode, waarbij uitsluitend de uurwaarden worden gebruikt die elke dag tussen 8 uur en 20 uur Midden-Europese tijd worden gemeten.
B. Streefwaarden voor ozon
doelstelling | middelingstijd | streefwaarde
bescherming van de gezondheid van de mens | hoogste 8uurgemiddelde van een dag(1) | mag, gemiddeld over drie jaar, niet vaker dan 18 dagen per 120 μg/m3 kalenderjaar worden overschreden(2) (3)
bescherming van de vegetatie | mei tot en met juli | AOT40 (berekend op 18 000 μg/m3 × u gemiddeld over basis van 5 jaar(2) uurwaarden)
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag. (2) Als de 3- of 5-jaargemiddelden niet op basis van een volledige en ononderbroken reeks jaargegevens kunnen worden vastgesteld, is het vereiste minimumaantal jaargegevens voor de controle op de naleving van de streefwaarden voor ozon als volgt: - voor de streefwaarde voor de bescherming van de gezondheid van de mens: geldige gegevens over één jaar; - voor de streefwaarde voor bescherming van de vegetatie: geldige gegevens over drie jaar. (3) Tot en met 1 januari 2030 mag 120 μg/m3, gemiddeld over drie jaar, niet vaker dan 25 dagen per kalenderjaar worden overschreden.
C. Langetermijndoelstellingen voor ozon (O3) die uiterlijk op 1 januari 2050 moeten zijn bereikt
doelstelling | middelingstijd | langetermijndoelstelling
bescherming van de gezondheid van de mens | hoogste 8-uurgemiddelde van een dag gedurende een kalenderjaar | 100 μg/m3, mag niet vaker dan op 3 dagen per kalenderjaar worden overschreden (99e percentiel)
bescherming van de vegetatie | mei tot en met juli | AOT40 (berekend op basis van uurwaarden)
Afdeling 3. Kritieke niveaus voor de bescherming van de vegetatie en de natuurlijke ecosystemen
```

### flemish-air-quality-decree-2026-10-01 p-bc4cc69ded4a1e3280a5ed36 (cited by lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
nikkel (Ni)
kalenderjaar 20 ng/m3
benzo(a)pyreen
kalenderjaar 1,0 ng/m3
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
middelingstijd grenswaarde
PM2,5
kalenderjaar 25 µg/m3
PM10
1 dag 50 µg/m3 mag niet vaker dan 35 keer per kalenderjaar worden overschreden
kalenderjaar 40 µg/m3
stikstofdioxide (NO2)
1 uur 200 µg/m3 mag niet vaker dan 18 keer per kalenderjaar worden overschreden
kalenderjaar 40 µg/m3
zwaveldioxide (SO2)
1 uur 350 µg/m3 mag niet vaker dan 24 keer per kalenderjaar worden overschreden
1 dag 125 µg/m3 mag niet vaker dan 3 keer per kalenderjaar worden overschreden
benzeen
kalenderjaar 5 µg/m3
```

### flemish-air-quality-decree-2026-10-01 p-ad67c7d8081d3c5d67bc8402 (context by lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5)

```text
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) 10 mg/m3
lood (Pb)
kalenderjaar 0,5 µg/m3
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 3. Streefwaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
arseen (As)
kalenderjaar 6,0 ng/m3
cadmium (Cd)
kalenderjaar 5,0 ng/m3
nikkel (Ni)
kalenderjaar 20 ng/m3
benzo(a)pyreen
kalenderjaar 1,0 ng/m3
Afdeling 2. Streefwaarden en langetermijndoelstellingen voor ozon A. Definities en criteria
De geaccumuleerde blootstelling aan ozon boven een drempel van 40 deeltjes per miljard (AOT40), uitgedrukt in (µg/m3) x uur, staat voor het gesommeerde verschil tussen de uurconcentraties boven 80 µg/m3 (= 40 deeltjes per miljard) en 80 µg/m3 over een bepaalde periode, waarbij uitsluitend de uurwaarden worden gebruikt die elke dag tussen 8 uur en 20 uur Midden-Europese tijd worden gemeten.
B. Streefwaarden voor ozon
doelstelling middelingstijd streefwaarde
bescherming van de gezondheid van de mens hoogste 8-uurgemiddelde van een dag(1) mag, gemiddeld over drie jaar, niet vaker dan 18 dagen per
120 µg/m3 kalenderjaar worden overschreden(2) (3)
```

