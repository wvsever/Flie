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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 }
]
```

## lk-a3b802ef-1f73-4246-a2e8-dea784f72702

- inputSha256: `1b1fa2fb71d9901527178096f10eb6f9c3de553533782be68efcd25addf01b52`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1d1b5280e369e0b2e0b13704 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e84ba9eb92ad5172f43d09f (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context), be-2025004846-gazette-article/p-5d9347c7312f7f1af1b54b40 (context), be-2025004846-gazette-article/p-d762a05e2b1854400262cb36 (cited), be-2025004846-gazette-article/p-2d2e72f3654888c3226df1cd (cited), be-2025004846-gazette-article/p-2a56dc71ccbbe0992e2ab35e (cited), be-2025004846-gazette-article/p-6ad281109c8b0f5e9f503074 (cited), be-2025004846-gazette-article/p-1205f5616da05ab6e96af28b (cited), be-2025004846-gazette-article/p-55f5f3e5999a7dc9452e9c67 (context), be-2025004846-gazette-article/p-f7e37c92bc722c863bc8fbd7 (cited), be-2025004846-gazette-article/p-be477f84e6dfd3c3f42e51f7 (context), be-2025004846-gazette-article/p-37c0be171ae4a9fcd4a1b6c9 (cited), be-2025004846-gazette-article/p-d74425156ccc1559a29679c2 (cited), be-2025004846-gazette-article/p-ec4b87f3b5b69f56b0b19905 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a3b802ef-1f73-4246-a2e8-dea784f72702","kind":"reference","title":"Brussels compensation for shops affected by road works (ministerial decree of 4 April 2019, art. 7): power of the Director-General to carry out the recovery of aid that must be paid back","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1bf95df9c7645498b0f1d041","quote":"Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant."},{"id":"e3","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1d1b5280e369e0b2e0b13704","quote":"Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-0751ae05edb8f84ad187c0db","quote":"Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e10","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."},{"id":"e11","sourceId":"be-2025004846-gazette-article","passageId":"p-d762a05e2b1854400262cb36","quote":"1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;"},{"id":"e12","sourceId":"be-2025004846-gazette-article","passageId":"p-2d2e72f3654888c3226df1cd","quote":"Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:"},{"id":"e13","sourceId":"be-2025004846-gazette-article","passageId":"p-1205f5616da05ab6e96af28b","quote":"Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e14","sourceId":"be-2025004846-gazette-article","passageId":"p-f7e37c92bc722c863bc8fbd7","quote":"Inhoudstafel van 1 juli 2025"},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Met \" handelszaak \" wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt."},{"id":"e16","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw."},{"id":"e17","sourceId":"be-2025004846-gazette-article","passageId":"p-37c0be171ae4a9fcd4a1b6c9","quote":"Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering."},{"id":"e18","sourceId":"be-2025004846-gazette-article","passageId":"p-37c0be171ae4a9fcd4a1b6c9","quote":"In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule \"voor de Directeur-generaal, afwezig\"."},{"id":"e19","sourceId":"be-2025004846-gazette-article","passageId":"p-d74425156ccc1559a29679c2","quote":"Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal."},{"id":"e20","sourceId":"be-2025004846-gazette-article","passageId":"p-ec4b87f3b5b69f56b0b19905","quote":"Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.\nDe delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken."},{"id":"e21","sourceId":"be-2025004846-gazette-article","passageId":"p-2a56dc71ccbbe0992e2ab35e","quote":"Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule \"Namens de Minister\"."},{"id":"e22","sourceId":"be-2025004846-gazette-article","passageId":"p-6ad281109c8b0f5e9f503074","quote":"Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken."},{"id":"e23","sourceId":"be-2025004846-gazette-article","passageId":"p-2d2e72f3654888c3226df1cd","quote":"4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;"},{"id":"e24","sourceId":"be-2025004846-gazette-article","passageId":"p-2d2e72f3654888c3226df1cd","quote":"5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°."},{"id":"e25","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule \" pour le Directeur général, absent \"."},{"id":"e26","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek."},{"id":"e27","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding."}],"actor":{"text":"The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.","evidenceIds":["e1","e2","e11"]},"action":{"text":"Carries out the repayment of the aid and signs the related letters, without a limit on the amount.","evidenceIds":["e2"]},"conditions":[{"text":"The aid is the aid of art. 6, which also covers the conditions for repayment.","evidenceIds":["e3"]},{"text":"The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018). Such a business has fewer than ten full-time workers, not counting agency workers and students, and a yearly turnover or balance sheet total of at most two million euro. Its main activity is selling products or offering services directly to consumers or small users, normally in a building. Public undertakings, undertakings with tasks of general interest, undertakings whose social purpose is not economic and commercial, and undertakings with public funding above the set percentage are excluded. The Government can also exclude sectors.","evidenceIds":["e4","e15","e16","e26","e27"]},{"text":"The same powers belong to the official who acts in the post of the Director-General or who replaces the Director-General during a temporary absence or when prevented (2019 decree, art. 8; 2025 decree, art. 5), and to all hierarchical superiors of the Director-General (2019 decree, art. 10; 2025 decree, art. 6). In case of temporary absence or being prevented, the official concerned signs with words that say that the Director-General is absent: \"pour le Directeur général, absent\" (2019 decree, art. 8), \"voor de Directeur-generaal, afwezig\" (2025 decree, art. 5).","evidenceIds":["e5","e6","e17","e18","e19","e25"]},{"text":"The Director-General may pass on all or part of these powers by a written act. Under the 2025 decree (art. 7) this can be to officials under the authority of the Director-General, and the act is sent to the ministers for the economy and for public works. Under the 2019 decree (art. 11) this happens in accordance with the decree of 25 March 1999, and the act goes without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit.","evidenceIds":["e7","e20"]},{"text":"The Director-General signs in the name of the minister: \"Au nom du Ministre\" (2019 decree, art. 9), \"Namens de Minister\" (2025 decree, art. 4).","evidenceIds":["e8","e21"]},{"text":"The decree of 18 June 2025 names the power to set the further conditions for paying back the aid, and the related letters (art. 3, 4° and 5°). It does not name carrying out the recovery itself. The rules of the 2025 decree on replacement, superiors, passing on powers, signature and taking over a file therefore apply to this power only if it still exists under that decree, which is UNKNOWN.","evidenceIds":["e12","e23","e24"]}],"exceptions":[{"text":"The minister for the economy keeps the right to take over a file (2019 decree, art. 12). Under the 2025 decree the minister for public works has that right as well (art. 8).","evidenceIds":["e9","e22"]}],"timing":[{"text":"The decree of 4 April 2019 started on that day (art. 14).","evidenceIds":["e10"]},{"text":"The decree of 18 June 2025 started on 2 July 2025, the day after its publication in the Belgian Official Gazette of 1 July 2025 (art. 9).","evidenceIds":["e13","e14"]}],"limitations":["Whether the Director-General can still carry out the recovery since 2 July 2025, on the basis of the 2019 decree or of the wording of the 2025 decree, is UNKNOWN.","Art. 86, § 3, of the ordinance applies the ordinance of 8 October 2015 on withholding and recovering subsidies; that ordinance was not read.","The decree of 18 June 2025 (NUMAC 2025004846) covers the same articles of the ordinance. It does not repeal the decree of 4 April 2019 and does not mention it. Whether the 2019 decree still applies beside it is UNKNOWN. An act of the Director-General of 25 March 2025 that passes on powers for aid to businesses is not archived.","The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.","Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.","Arts. 8 and 11 of the 2019 decree apply the replacement and delegation rules of the Brussels Government decree of 25 March 1999. The preamble of the 2025 decree names a decree of 12 November 2020 on the delegation of powers. Neither is archived; they were not read, and what the later one means for the earlier one is UNKNOWN.","Of the 2019 decree only the French text is archived; of the 2025 decree only the Dutch text.","Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power to carry out the recovery of the aid.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 25 December 2026: The decree of 18 June 2025 is now included, with its start date and the points where it differs from the decree of 4 April 2019."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-04","evidenceIds":["e10"],"note":"Start of the 2019 decree (art. 14), published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN. The 2025 decree started on 2 July 2025."},"applicationUntil":{"status":"UNKNOWN","note":"The decree of 18 June 2025 has no end date in its text and no repeal clause. Whether the 2019 decree ended when it started is UNKNOWN."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","evidenceIds":["e2"],"note":"Atomic successor: the power to carry out the recovery of the aid."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

### be-2025004846-gazette-article p-5d9347c7312f7f1af1b54b40 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Artikel 1. Dit besluit is van toepassing op Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel, belast met de uitvoering van de bevoegdheden inzake economie, als bedoeld in artikel 6, § 1, VI, van de bijzondere wet tot hervorming der instellingen van 8 augustus 1980, zoals tot op heden gewijzigd.
```

### be-2025004846-gazette-article p-d762a05e2b1854400262cb36 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 2. Voor de toepassing van dit besluit wordt verstaan onder:
1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;
2° "de ordonnantie van 3 mei 2018": de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
3° "het besluit van 14 februari 2019": het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg.
```

### be-2025004846-gazette-article p-2d2e72f3654888c3226df1cd (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:
1° de beslissing van toekenning of weigering van steun;
2° de vastlegging en de vereffening van kredieten ;
3° de weigering van de aanvragen of van de vereffening van steun wegens niet-ontvankelijkheid of ongegrondheid;
4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;
5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°.
```

### be-2025004846-gazette-article p-2a56dc71ccbbe0992e2ab35e (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule "Namens de Minister".
```

### be-2025004846-gazette-article p-6ad281109c8b0f5e9f503074 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken.
```

### be-2025004846-gazette-article p-1205f5616da05ab6e96af28b (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad.
Brussel, 18 juni 2025.
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Economie,
A. MARON
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
E. VAN DEN BRANDT
```

### be-2025004846-gazette-article p-55f5f3e5999a7dc9452e9c67 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/06/18/2025004846/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 1 juli 2025
JUSTEL - Geconsolideerde wetgeving
```

### be-2025004846-gazette-article p-f7e37c92bc722c863bc8fbd7 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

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
Inhoudstafel van 1 juli 2025
Numac : 2025004846
2025004846
```

### be-2025004846-gazette-article p-be477f84e6dfd3c3f42e51f7 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Gewestelijke Overheidsdienst Brussel
18 JUNI 2025. - Ministerieel besluit houdende delegatie van bevoegdheden en handtekeningen inzake de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel
De Minister van de Brusselse Hoofdstedelijke Regering belast met Economie,
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
Gelet op de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse Instellingen, artikel 40, § 1;
Gelet op de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 18 juli 2000 tot regeling van haar werkwijze en tot regeling van de ondertekening van de akten van de Regering, de artikelen 5, 8°, en 10;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg;
Overwegende de ordonnantie van 4 april 2024 houdende de Codex van de openbare financiën van het Brussels Hoofdstedelijk Gewest;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 19 oktober 2006 betreffende de financiële actoren;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 21 maart 2018 houdende het administratief statuut en de bezoldigingsregeling van de ambtenaren van het Ministerie van het Brussels Hoofdstedelijk Gewest, de artikelen 23 en 24;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 12 november 2020 houdende delegatie van bevoegdheden, van tekenbevoegdheden en de aanwijzing van ordonnateurs bij de diensten van de Brusselse Hoofdstedelijke Regering;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 30 mei 2024 betreffende de administratieve en begrotingscontrole van de gewestelijke entiteit;
Overwegende dat de Ministers van de Brusselse Hoofdstedelijke Regering bepaalde van hun bevoegdheden kunnen delegeren aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel;
Overwegende dat de Ministers de ambtenaren-generaal kunnen machtigen om die bevoegdheden verder te delegeren en te laten subdelegeren aan vastbenoemde en contractuele ambtenaren die onderworpen zijn aan hun hiërarchisch gezag, op voorwaarde dat zij hiervan kennis geven;
Overwegende dat voor een doelmatige, klantvriendelijke en slagvaardige vervulling van de opdrachten, de delegatie van beslissings- en tekenbevoegdheden op operationeel vlak aan de ambtenaren-generaal onontbeerlijk is;
Overwegende dat het om dezelfde redenen aangewezen is voor de ambtenaren-generaal om de hun gedelegeerde bevoegdheden te subdelegeren, tot op het meest functionele niveau;
Overwegende dat de gedelegeerde beslissingen steeds genomen moeten worden binnen de perken en met inachtneming van de voorwaarden en nadere regels zoals vastgelegd in de desbetreffende reglementering die door de Brusselse Hoofdstedelijke Regering is uitgevaardigd,
Besluit :
```

### be-2025004846-gazette-article p-37c0be171ae4a9fcd4a1b6c9 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering.
In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule "voor de Directeur-generaal, afwezig".
```

### be-2025004846-gazette-article p-d74425156ccc1559a29679c2 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal.
```

### be-2025004846-gazette-article p-ec4b87f3b5b69f56b0b19905 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.
De delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken.
```

