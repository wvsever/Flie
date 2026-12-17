# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 14.5,
  "detail": "run by the remote factory executor at 771f128d62282284251e24809ad9a35ff4ff899a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 771f128d62282284251e24809ad9a35ff4ff899a"
 }
]
```

## lk-0491741b-9ebf-4562-87d6-3c7b56569a4e

- inputSha256: `6b7ada8a909b3ac2df242ffdd564e1af710aaea712a42e8529a9773b2d49b395`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-a417bdef8d33488fc6d0677a (context), chamber-doc-56-0743-009/p-aa6b7e4de54aba3e42907e41 (cited), chamber-doc-56-0743-009/p-12cb3c944c29113b672ffc58 (context), chamber-doc-56-0743-009/p-a8d3232ca95d75af443a0406 (context), chamber-doc-56-0743-009/p-420178528f5630678d42320a (cited), chamber-doc-56-0743-009/p-a8e0d8c716333f2884bd865a (context), civil-code-book-7-act-2026/p-25bd8f202062072942145d90 (context), civil-code-book-7-act-2026/p-e755598e135028d7576bcaf1 (cited), civil-code-book-7-act-2026/p-833684110a2fe32f64f4dae6 (context), civil-code-book-7-act-2026/p-0443f70364f6878059e7767b (context), civil-code-book-7-act-2026/p-6172bf4061593befbdc45de4 (cited), civil-code-book-7-act-2026/p-febefbfdec5dc1db373c03b3 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0491741b-9ebf-4562-87d6-3c7b56569a4e","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.28, repeated in art. 7.4.12 § 1, 5° (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): where several providers are appointed to perform one service, each bound to the client by a separate contract, each provider must cooperate with the other providers","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"Art. 7.4.28. Meerdere opdrachtnemers Art. 7.4.28. Pluralité de prestataires"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"Si plusieurs prestataires ont été désignés pour l’exé-"},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"cution d’un service, liés chacun par un contrat distinct"},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"avec le client, chacun d’eux est tenu de coopérer avec"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"les autres prestataires."},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-420178528f5630678d42320a","quote":"5° met de andere opdrachtnemers bedoeld in arti- 5° de coopérer avec les autres prestataires visés à"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-e755598e135028d7576bcaf1","quote":"Indien meerdere opdrachtnemers aangesteld zijn voor de uitvoering van een opdracht, die elk door een afzonderlijk contract verbonden zijn met de opdrachtgever, is ieder van hen verplicht om samen te werken met de andere opdrachtnemers."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-6172bf4061593befbdc45de4","quote":"met de andere opdrachtnemers bedoeld in artikel 7.4.28 samen te werken."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"Each provider (opdrachtnemer) appointed to perform the same service and bound to the client by its own separate contract, for example one of several trade contractors on one site.","evidenceIds":["e1","e2","e3","e7"]},"action":{"text":"Cooperates with the other providers appointed for that service.","evidenceIds":["e4","e5","e6","e7","e8"]},"conditions":[{"text":"Several providers are appointed to perform the same service and each is linked to the client by a distinct contract.","evidenceIds":["e2","e3","e7"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-33e4b00347df8921ea9d13536788818f (chamber-doc-56-0743-009). Assigned passage p-aa6b7e4de54aba3e42907e41 (art. 7.4.28); art. 7.4.12 § 1 (p-420178528f5630678d42320a) read as context.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; arts. 7.4.12 and 7.4.28 in passages p-6172bf4061593befbdc45de4 and p-e755598e135028d7576bcaf1) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law; both provisions read the same in both. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Book 7 is supplementary law unless its text or scope shows otherwise (art. 7.1.1, proposition lk-54e6b07f-541e-4e42-9d65-1570c6c32d70); the contract may arrange this differently. Book 7 consumer rules and Code of Economic Law rules were not compared.","The article does not say what cooperation requires in a given case or what follows from a breach; that was not researched. The client's separate duty to coordinate the providers it contracted with is lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d. Safety coordination on temporary or mobile sites follows the royal decree of 25 January 2001 (separate propositions) and is a different regime.","For Flie: a shared site plan showing which companies work on the same site and day supports this cooperation; Flie does not take over the providers' legal duty.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-037c6a7b-2363-4721-8eb9-8310879371a6, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the providers' duty to cooperate (arts. 7.4.28 and 7.4.12 § 1, 5°) and adds the art. 7.1.1 supplementary-law limitation."],"relationships":[{"type":"SPLIT_FROM","target":"lk-037c6a7b-2363-4721-8eb9-8310879371a6","evidenceIds":["e1","e4","e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d

- inputSha256: `48562b4def5b715c686a361086d03be6e5d8f9dfb7a00f3f2f1e1e2d0f247707`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-7cc96514e6d5857ae05d890f (context), chamber-doc-56-0743-009/p-458231c074e0647b6ca5184c (cited), chamber-doc-56-0743-009/p-afa3043d114efbc3140dbdf8 (context), chamber-doc-56-0743-009/p-4e602bf6efe11620b503776e (context), chamber-doc-56-0743-009/p-eb6846d801c452e92200c6d6 (cited), chamber-doc-56-0743-009/p-f535f62ec1ab08894ef26bf6 (context), civil-code-book-7-act-2026/p-ac0fff023dfebb2d68499136 (context), civil-code-book-7-act-2026/p-2f2baf6797b904e582cf5e5f (cited), civil-code-book-7-act-2026/p-0443f70364f6878059e7767b (context), civil-code-book-7-act-2026/p-b59a146b41a7da63a795622a (context), civil-code-book-7-act-2026/p-6477e2a43209710a6092a647 (cited), civil-code-book-7-act-2026/p-dae21a6032876b4d0bbc7922 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.10, repeated in art. 7.4.6, 3° (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): where several providers, each bound to the client by a separate contract, take part in performing a service, the client must coordinate the activities of the providers it contracted with","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-458231c074e0647b6ca5184c","quote":"3° de coordonner les activités des différents pres-"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-eb6846d801c452e92200c6d6","quote":"l’exécution du service, chacun étant lié au client par"},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-eb6846d801c452e92200c6d6","quote":"un contrat distinct, ce dernier veille à leur coordination."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-2f2baf6797b904e582cf5e5f","quote":"Wanneer in de uitvoering van de opdracht meerdere opdrachtnemers tussenkomen die elk met de opdrachtgever door een afzonderlijk contract verbonden zijn, verzorgt de opdrachtgever hun"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-6477e2a43209710a6092a647","quote":"de werkzaamheden van de verschillende opdrachtnemers die desgevallend bij de uitvoering van de opdracht betrokken zijn en waarmee hij heeft gecontracteerd, te"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"The client (opdrachtgever) of several providers that each take part in performing the service under a separate contract with it.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Coordinates the activities of the different providers involved in performing the service with whom it contracted.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Several providers take part in performing the service, each linked to the client by a distinct contract.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Research package rq-33e4b00347df8921ea9d13536788818f (chamber-doc-56-0743-009). Arts. 7.4.6 (p-458231c074e0647b6ca5184c) and 7.4.10 (p-eb6846d801c452e92200c6d6) of the committee text read as context to the assigned passage p-aa6b7e4de54aba3e42907e41.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; arts. 7.4.6 and 7.4.10 in passages p-6477e2a43209710a6092a647 and p-2f2baf6797b904e582cf5e5f) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law; both provisions read the same in both. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Book 7 is supplementary law unless its text or scope shows otherwise (art. 7.1.1, proposition lk-54e6b07f-541e-4e42-9d65-1570c6c32d70); the contract may arrange this differently. Book 7 consumer rules and Code of Economic Law rules were not compared.","The coordination duty here is civil-law; safety coordination on temporary or mobile sites follows the royal decree of 25 January 2001 (separate propositions) and is a different regime.","The article does not say what coordination requires in a given case or what follows from a breach; that was not researched. The providers' separate duty to cooperate with each other is lk-0491741b-9ebf-4562-87d6-3c7b56569a4e.","For Flie: a shared site plan showing which companies work on the same site and day supports cooperation; Flie does not take over the client's legal coordination duty.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-037c6a7b-2363-4721-8eb9-8310879371a6, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the client's duty to coordinate (arts. 7.4.10 and 7.4.6, 3°) and adds the art. 7.1.1 supplementary-law limitation."],"relationships":[{"type":"SPLIT_FROM","target":"lk-037c6a7b-2363-4721-8eb9-8310879371a6","evidenceIds":["e1","e3","e4","e5"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd

- inputSha256: `ac073ae2df6c89ceab3d7d914f8565167c694b4a08a4ce58b5d6d6bbbfbc7db9`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-7f6dd7219c06e0dea0aed233 (context), civil-code-book-7-act-2026/p-526e8b0da7f02542b5d84c64 (cited), civil-code-book-7-act-2026/p-a26caba63ac8eab90ee72f47 (context), civil-code-book-7-act-2026/p-839b7366dd48da7deb5cfdf4 (context), civil-code-book-7-act-2026/p-f5ecdc5b68a414fef17878d4 (cited), civil-code-book-7-act-2026/p-5f51761d66138ac6b899f33d (cited), civil-code-book-7-act-2026/p-acddc37473d64840bb1dd084 (cited), civil-code-book-7-act-2026/p-4cdc47178680451d9fc5e420 (context), civil-code-book-7-act-2026/p-6c22875a1d9660681881618e (context), civil-code-book-7-act-2026/p-d9a4fd07ad5bb25f733d1a68 (cited), civil-code-book-7-act-2026/p-1828c98c081b0c5167746da2 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd","kind":"prohibition","title":"Book 7 Civil Code art. 7.4.33 § 1 (Act of 22 July 2026, from 1 September 2027): the provider cannot terminate by notice a fixed-term service contract concluded for consideration; for a mandate, art. 7.4.40 lets the mandatary terminate at any time unless the mandate is in the common interest of both parties","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-526e8b0da7f02542b5d84c64","quote":"De opdrachtnemer kan het contract van bepaalde duur dat onder bezwarende titel gesloten werd, niet opzeggen."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-f5ecdc5b68a414fef17878d4","quote":"De lasthebber kan het contract te allen tijde opzeggen, tenzij de lastgeving in het gemeenschappelijk belang van beide partijen gesloten werd."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-5f51761d66138ac6b899f33d","quote":"Artikel 7.4.33,"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-5f51761d66138ac6b899f33d","quote":"tweede lid, is van overeenkomstige toepassing."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-acddc37473d64840bb1dd084","quote":"In de gevallen bedoeld in de artikelen 7.4.37, 7.4.39 en 7.4.40 zet de lasthebber de opdracht verder indien de aangelegenheid geen uitstel gedoogt."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-d9a4fd07ad5bb25f733d1a68","quote":"Het lastgevingscontract is een dienstencontract dat hoofdzakelijk strekt tot verrichting door de opdrachtnemer van een rechtshandeling voor rekening van de opdrachtgever"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-d9a4fd07ad5bb25f733d1a68","quote":"In geval van aanneming van bouwwerken wordt de opdrachtnemer ook aannemer en de opdrachtgever ook bouwheer genoemd."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."}],"actor":{"text":"The provider (opdrachtnemer) under a fixed-term service contract concluded for consideration, including a contractor (aannemer) under a contract for construction works.","evidenceIds":["e1","e7"]},"action":{"text":"Cannot terminate the contract by notice (opzeggen) before its term.","evidenceIds":["e1"]},"conditions":[{"text":"The service contract is for a fixed term and was concluded for consideration (onder bezwarende titel).","evidenceIds":["e1"]}],"exceptions":[{"text":"Mandate: where the service contract mainly consists in performing a legal act on the client's account (art. 7.4.2), the special provision of art. 7.4.40 lets the mandatary terminate the contract at any time, unless the mandate was concluded in the common interest of both parties; art. 7.4.33 § 2, second paragraph, applies correspondingly, so the mandatary compensates the client's damage unless it cannot continue without significant harm to itself. In the cases of art. 7.4.40 the mandatary continues the task where the matter cannot be postponed (art. 7.4.41).","evidenceIds":["e2","e3","e4","e5","e6"]}],"timing":[{"text":"Not yet in force: Book 7 is inserted by the Act of 22 July 2026, published on 23 September 2026, which enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50, first paragraph, and the Justel header); only arts. 6, 8, 11, 14 and 15 of that Act took effect earlier, on the tenth day after publication (3 October 2026, art. 50, second paragraph); Book 7 itself is in art. 2 of the Act, so this article is not among them. Book 7 applies to juridical acts and facts after that date; unless the parties agreed otherwise, the previous rules keep applying to the future effects of acts and facts from before that date and to later acts and facts that relate to an obligation born from such an earlier act or fact (art. 49).","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-f4a1c17a236e8822a159cc4eeaa6481c. Assigned passage p-526e8b0da7f02542b5d84c64 (art. 7.4.33); arts. 7.4.2, 7.4.32, 7.4.40 and 7.4.41 (p-f5ecdc5b68a414fef17878d4, p-acddc37473d64840bb1dd084) read as context. The second paragraph of art. 7.4.40, which refers to art. 7.4.33 § 2, second paragraph, is extracted as a separate passage p-5f51761d66138ac6b899f33d that the passage index labels 'Art. 7.4.33'; it sits between arts. 7.4.40 and 7.4.41 in the archived text.","Source: Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel Dutch text, NUMAC 2026005775, Belgian Official Gazette 23 September 2026); every quoted Book 7 article reads the same in the archived consolidated Book 7 (civil-code-book-7-2026), which takes in the Acts of 27 August and 19 October 2026 amending art. 2 of the Act. Justel texts are reading aids; amendments after the saved copies were not checked. The extraction shows the section and degree signs and some accented letters as replacement characters, so some quotes stop before them.","Art. 7.4.33 is in Book 7, title 4 'Service contracts', chapter on the end of the contract (arts. 7.4.32 and 7.4.33). Art. 7.4.40 is in subtitle 3 'Special provisions for specific service contracts', chapter 1 'Mandate'; its text does not state in so many words that it departs from art. 7.4.33 § 1, and reading it as the special rule for a mandate is this record's reading of the structure, not a statement of the text. Whether a contract for works with a representation element is a mandate is a qualification question that was not researched.","The article concerns termination by notice only. Termination for non-performance (Book 5 sanctions), an agreed termination right and the client's own right to terminate a fixed-term contract at any time with compensation (art. 7.4.32) are other rules. The fixed-term gratuitous contract (art. 7.4.33 § 2) is a separate record.","Book 7 is supplementary law unless its text or scope shows that a provision is wholly or partly mandatory or of public order (art. 7.1.1, passage p-70414726f4a206692e8b0835); whether this article can be set aside by contract was not researched. The rules of the old Civil Code that keep applying to earlier contracts under art. 49 were not compared.","For Flie: none beyond showing a contract's agreed term if a company records it; Flie does not decide whether a termination is valid.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-1dc44907-8b5d-4c0c-94e3-6cd6b7b927e6; two blind Opus initial reviews (run-lr5-opus-w9-9d0e-a and -b, package lp-9d0eec0047f16c25bb02dd1c, 16 December 2026) found that § 2 (gratuitous contracts) was modelled as an exception to the § 1 prohibition and that the mandate rule of art. 7.4.40 was missing. This record keeps § 1, adds art. 7.4.40 with its reference to art. 7.4.33 § 2, second paragraph, and art. 7.4.41 (all read in the archived text), with the commencement of 1 September 2027 and the art. 49 transition."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1dc44907-8b5d-4c0c-94e3-6cd6b7b927e6","evidenceIds":["e1"],"note":"Atomic successor: art. 7.4.33 § 1 (no termination by notice of a fixed-term onerous service contract by the provider), with the mandate rule of art. 7.4.40."}]}
```

## lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2

- inputSha256: `adf12343b122f49a9f90de93bfc82601e93847e52be9c1d2faca56cb9fdef37a`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-50a6e0a84fb957094bd57bc2 (context), chamber-doc-56-0743-009/p-57a3fe8359c1eba3a389f1a3 (cited), chamber-doc-56-0743-009/p-7cc96514e6d5857ae05d890f (context), civil-code-book-7-act-2026/p-6f7e9b60c62cd93d9307a9e0 (context), civil-code-book-7-act-2026/p-b59a146b41a7da63a795622a (cited), civil-code-book-7-act-2026/p-6477e2a43209710a6092a647 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.5, first and second paragraphs (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): client and provider must cooperate according to the nature and scope of the contract; in particular the client must make available to the provider the instructions, information, permits and authorisations that the provider can reasonably expect from it and that are needed to perform the service","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"Art. 7.4.5. Samenwerkingsverbintenis Art. 7.4.5. Obligation de collaboration"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"Le client et le prestataire sont tenus de coopérer, selon"},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"la nature et la portée du contrat, à la réalisation du service."},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"tructions, informations, permis et autorisations que le"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"prestataire peut raisonnablement attendre du client et"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"qui sont nécessaires pour l’exécution du service."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"De opdrachtgever en de opdrachtnemer zijn, naargelang de aard en strekking van het contract, met het oog op de uitvoering van de opdracht tot wederzijdse samenwerking verplicht."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"In het bijzonder stelt de opdrachtgever de opdrachtnemer de instructies en inlichtingen, evenals de vergunningen en machtigingen ter beschikking die de opdrachtnemer redelijkerwijze kan verwachten van de opdrachtgever en die noodzakelijk zijn voor de uitvoering van de opdracht."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"The client (opdrachtgever) of a service contract, including the client of a construction contractor.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Makes available to the provider the instructions and information, and the permits and authorisations, that the provider can reasonably expect from the client and that are necessary for performing the service.","evidenceIds":["e4","e5","e6","e8"]},"conditions":[{"text":"The duty is part of the mutual duty of client and provider to cooperate in performing the service; its extent depends on the nature and scope of the contract and on what the provider can reasonably expect.","evidenceIds":["e2","e3","e7","e5","e8"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-576fd29c670c95825e225e12c8bedcb7 (chamber-doc-56-0743-009). Assigned passage p-57a3fe8359c1eba3a389f1a3; the end of the article (p-7cc96514e6d5857ae05d890f) read as context.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.5 in passage p-b59a146b41a7da63a795622a) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. 10 December 2026 review: the enacted Dutch text was read next to the committee text and is now quoted; art. 7.4.5 reads the same in both, apart from 'met oog op' (committee) and 'met het oog op' (Act). The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. The Act is not in force before 1 September 2027 (art. 50); under art. 49 the old Civil Code rules keep applying to earlier contracts unless the parties agree otherwise. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Book 7 is supplementary law unless its text or scope shows otherwise (art. 7.1.1, proposition lk-54e6b07f); contracts may arrange cooperation differently. Book 7 consumer rules and Code of Economic Law rules were not compared.","The provider's duties under the third paragraph of the same article (information, verification, following instructions, refusal or reservations) are lk-fdce8a06-bd78-44f4-b198-856f112a1488. The article does not state what follows from a breach; that was not researched.","For Flie: work orders could record client-supplied permits and instructions with date and author; Flie must not judge whether the client supplied what the provider could reasonably expect.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-51863153-0c46-4add-9423-9da8c84a920e, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the general mutual duty and the client's duty of the second paragraph."],"relationships":[{"type":"SPLIT_FROM","target":"lk-51863153-0c46-4add-9423-9da8c84a920e","evidenceIds":["e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-8ff3544b-03a4-4626-98eb-9021436c387b

- inputSha256: `1892f2f476806021d4ce904a65a9a2365e2ee5a427a84eaadd388ba98edde468`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-7f6dd7219c06e0dea0aed233 (context), civil-code-book-7-act-2026/p-526e8b0da7f02542b5d84c64 (cited), civil-code-book-7-act-2026/p-a26caba63ac8eab90ee72f47 (context), civil-code-book-7-act-2026/p-d9a4fd07ad5bb25f733d1a68 (context), civil-code-book-7-act-2026/p-1828c98c081b0c5167746da2 (cited), civil-code-book-7-act-2026/p-6f7e9b60c62cd93d9307a9e0 (context), civil-code-book-7-act-2026/p-839b7366dd48da7deb5cfdf4 (context), civil-code-book-7-act-2026/p-f5ecdc5b68a414fef17878d4 (cited), civil-code-book-7-act-2026/p-5f51761d66138ac6b899f33d (cited), civil-code-book-7-act-2026/p-acddc37473d64840bb1dd084 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ff3544b-03a4-4626-98eb-9021436c387b","kind":"obligation","title":"Book 7 Civil Code art. 7.4.33 § 2 (Act of 22 July 2026, from 1 September 2027): the provider may terminate a fixed-term service contract concluded free of charge at any time, but must compensate the client for damage the termination causes, unless the provider cannot continue the task without itself suffering significant harm; an enterprise's service contract is presumed onerous unless rebutted (art. 7.4.3)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-526e8b0da7f02542b5d84c64","quote":"De opdrachtnemer kan het contract van bepaalde duur dat ten kosteloze titel werd gesloten, te allen tijde opzeggen."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-526e8b0da7f02542b5d84c64","quote":"Niettemin, indien de opdrachtgever door deze opzegging schade lijdt, is de opdrachtnemer gehouden hem schadeloos te stellen, tenzij de opdrachtnemer zich in de onmogelijkheid bevindt om de opdracht verder te volbrengen zonder daardoor zelf aanmerkelijke schade te lijden."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-1828c98c081b0c5167746da2","quote":"Wanneer de opdrachtnemer een onderneming is, wordt het dienstencontract, behoudens tegenbewijs, vermoed onder bezwarende titel te zijn gesloten."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-f5ecdc5b68a414fef17878d4","quote":"De lasthebber kan het contract te allen tijde opzeggen, tenzij de lastgeving in het gemeenschappelijk belang van beide partijen gesloten werd."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-5f51761d66138ac6b899f33d","quote":"tweede lid, is van overeenkomstige toepassing."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."}],"actor":{"text":"The provider (opdrachtnemer) under a fixed-term service contract concluded free of charge.","evidenceIds":["e1"]},"action":{"text":"May terminate the contract by notice at any time; if the client suffers damage from that termination, compensates the client for it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The service contract is for a fixed term and was concluded free of charge (ten kosteloze titel).","evidenceIds":["e1"]},{"text":"Where the provider is an enterprise, the service contract is presumed, unless proven otherwise, to have been concluded for consideration (art. 7.4.3), in which case § 1 (no termination by notice) applies instead.","evidenceIds":["e3"]},{"text":"The compensation duty arises only if the client suffers damage through the termination.","evidenceIds":["e2"]}],"exceptions":[{"text":"No compensation is owed if the provider is unable to continue the task without itself suffering significant harm.","evidenceIds":["e2"]},{"text":"Mandate: art. 7.4.40 lets the mandatary terminate any mandate at any time unless it was concluded in the common interest of both parties, and applies this second paragraph correspondingly to that termination.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Not yet in force: Book 7 is inserted by the Act of 22 July 2026, published on 23 September 2026, which enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50, first paragraph, and the Justel header); only arts. 6, 8, 11, 14 and 15 of that Act took effect earlier, on the tenth day after publication (3 October 2026, art. 50, second paragraph); Book 7 itself is in art. 2 of the Act, so this article is not among them. Book 7 applies to juridical acts and facts after that date; unless the parties agreed otherwise, the previous rules keep applying to the future effects of acts and facts from before that date and to later acts and facts that relate to an obligation born from such an earlier act or fact (art. 49).","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"limitations":["Research package rq-f4a1c17a236e8822a159cc4eeaa6481c. Assigned passage p-526e8b0da7f02542b5d84c64 (art. 7.4.33); arts. 7.4.1 to 7.4.3 and 7.4.40 (p-1828c98c081b0c5167746da2, p-f5ecdc5b68a414fef17878d4) read as context.","Source: Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel Dutch text, NUMAC 2026005775, Belgian Official Gazette 23 September 2026); every quoted Book 7 article reads the same in the archived consolidated Book 7 (civil-code-book-7-2026), which takes in the Acts of 27 August and 19 October 2026 amending art. 2 of the Act. Justel texts are reading aids; amendments after the saved copies were not checked. The extraction shows the section and degree signs and some accented letters as replacement characters, so some quotes stop before them.","Art. 7.4.33 is in Book 7, title 4 'Service contracts', chapter on the end of the contract. For a mandate, art. 7.4.40 lets the mandatary terminate at any time unless the mandate is in the common interest of both parties and applies this second paragraph correspondingly (e4 and e5, the latter in passage p-5f51761d66138ac6b899f33d, which the passage index labels 'Art. 7.4.33' but which is the second paragraph of art. 7.4.40); that rule is set out with art. 7.4.33 § 1 in its own record. The article does not say how the compensation is measured; that was not researched.","The fixed-term contract concluded for consideration (art. 7.4.33 § 1) is a separate record; the client's right to terminate (art. 7.4.32) is another rule.","Book 7 is supplementary law unless its text or scope shows that a provision is wholly or partly mandatory or of public order (art. 7.1.1, passage p-70414726f4a206692e8b0835); whether this article can be set aside by contract was not researched. The rules of the old Civil Code that keep applying to earlier contracts under art. 49 were not compared.","For Flie: none; Flie does not decide on termination or compensation.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-1dc44907-8b5d-4c0c-94e3-6cd6b7b927e6; two blind Opus initial reviews (run-lr5-opus-w9-9d0e-a and -b, package lp-9d0eec0047f16c25bb02dd1c, 16 December 2026) found that art. 7.4.33 § 2, a separate rule for gratuitous contracts with its own compensation duty and exception, was modelled as an exception to § 1. This record states § 2 on its own and adds the art. 7.4.3 presumption, the commencement of 1 September 2027 and the art. 49 transition. Quotations re-checked against the archived text."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1dc44907-8b5d-4c0c-94e3-6cd6b7b927e6","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 7.4.33 § 2 (termination of a fixed-term gratuitous service contract by the provider, with compensation)."}]}
```

## lk-95bc14fd-8105-4416-9e87-a894f7445613

- inputSha256: `134134ca9b8583d2e6e46f1c237960011cf37f2962939366127e3d8f05dc02b7`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-f2a58f89b983e77544412646 (context), civil-code-book-7-act-2026/p-6c22875a1d9660681881618e (cited), civil-code-book-7-act-2026/p-d9a4fd07ad5bb25f733d1a68 (cited), civil-code-book-7-act-2026/p-1828c98c081b0c5167746da2 (context), civil-code-book-7-act-2026/p-d4bd5544126964801d5f883f (context), civil-code-book-7-act-2026/p-70414726f4a206692e8b0835 (cited), civil-code-book-7-act-2026/p-f5f6d388fc964aef626430d9 (context), civil-code-book-7-act-2026/p-6f7e9b60c62cd93d9307a9e0 (context), civil-code-book-7-act-2026/p-b59a146b41a7da63a795622a (cited), civil-code-book-7-act-2026/p-6477e2a43209710a6092a647 (context), chamber-doc-56-0743-009/p-50a6e0a84fb957094bd57bc2 (context), chamber-doc-56-0743-009/p-57a3fe8359c1eba3a389f1a3 (cited), chamber-doc-56-0743-009/p-7cc96514e6d5857ae05d890f (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95bc14fd-8105-4416-9e87-a894f7445613","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.5, third paragraph, first and second sentences (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): as part of the mutual duty to cooperate, the provider of a service contract, including a construction contractor, must give the client all information on the performance of the service that the client can reasonably expect and must enable the client to check whether it performs the service according to the contract","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-6c22875a1d9660681881618e","quote":"zonder dat de opdrachtnemer zich ten aanzien van de opdrachtgever in een ondergeschikt verband bevindt."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-d9a4fd07ad5bb25f733d1a68","quote":"In alle andere gevallen wordt het dienstencontract ook een aannemingscontract genoemd. In geval van aanneming van bouwwerken wordt de opdrachtnemer ook aannemer en de opdrachtgever ook bouwheer genoemd."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-70414726f4a206692e8b0835","quote":"De bepalingen van dit boek zijn van aanvullend recht, tenzij uit de tekst of de draagwijdte ervan blijkt dat ze geheel of gedeeltelijk een karakter van dwingend recht of van openbare orde hebben."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"De opdrachtgever en de opdrachtnemer zijn, naargelang de aard en strekking van het contract, met het oog op de uitvoering van de opdracht tot wederzijdse samenwerking verplicht."},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"De même, le prestataire fournit au client toutes les"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"permet au client de vérifier s’il exécute ses obligations"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"Evenzo verschaft de opdrachtnemer de opdrachtgever alle inlichtingen over de uitvoering van de opdracht die de opdrachtgever redelijkerwijze kan verwachten. De opdrachtnemer verschaft de opdrachtgever de mogelijkheid om na te gaan of hij de opdracht conform het contract uitvoert."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"The provider (opdrachtnemer) of a service contract, including a contractor (aannemer) in a contract for construction works.","evidenceIds":["e1","e2","e7"]},"action":{"text":"Gives the client all information on the performance of the service that the client can reasonably expect, and enables the client to check whether the service is performed according to the contract.","evidenceIds":["e7","e5","e6"]},"conditions":[{"text":"The duty is part of the mutual duty of client and provider to cooperate in performing the service, according to the nature and scope of the contract; the information owed is what the client can reasonably expect.","evidenceIds":["e4","e7"]},{"text":"Scope: a service contract is one in which the provider undertakes towards the client to perform a material or intellectual task without being in a relationship of subordination to the client (art. 7.4.1 § 1); a contract other than mandate or deposit is also called a contract for works, and for construction works the provider is also called the contractor and the client the building owner (art. 7.4.2).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Book 7 is supplementary law unless its text or scope shows that a provision is wholly or partly mandatory or of public order (art. 7.1.1); the contract may arrange cooperation differently.","evidenceIds":["e3"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50, first paragraph, and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e8","e9","e10","e11","e12"]}],"limitations":["Research package rq-576fd29c670c95825e225e12c8bedcb7 (chamber-doc-56-0743-009). Assigned passage p-57a3fe8359c1eba3a389f1a3; the end of the article (p-7cc96514e6d5857ae05d890f) read as context; arts. 7.1.1, 7.4.1 and 7.4.2 of the Act read for scope.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.5 in passage p-b59a146b41a7da63a795622a) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. Art. 7.4.5 reads the same in both, apart from 'met oog op' (committee) and 'met het oog op' (Act). The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. Justel texts are reading aids; amendments after the saved copy were not checked. Quotes from the committee text are fragments of single extracted lines because the two-column layout interleaves Dutch and French text.","The provider's duty to follow the client's instructions, with its right to refuse or make reservations (third paragraph, third and fourth sentences), is lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd; the client's duty under the second paragraph is lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2. The article does not state the form of the information or what follows from a breach; that was not researched. Special rules for particular service contracts elsewhere in Title 4 and Book 7 consumer rules were not compared.","For Flie: work orders could show the client progress information and the dates it was shared; Flie must not judge whether the information was sufficient.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-fdce8a06-bd78-44f4-b198-856f112a1488, which a blind Opus final review (run-lr5-opus-w8-eb591-fin-b, 16 December 2026; fin-a passed it) found joined the information and verification duty with the separate rule on client instructions; this record keeps the information and verification duty and adds the scope of arts. 7.4.1, 7.4.2 and 7.1.1."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fdce8a06-bd78-44f4-b198-856f112a1488","evidenceIds":["e7"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39

- inputSha256: `1a6ecc297295caedd0df7ff9b705a159a16a94f74182209004cede74ade8efae`
- dependencyDigests: `{"lk-da2eceb7-ca89-43a0-8ab7-65a137575944": "7f5b8ad356997cde258521b1e888962ee9716e50d6bcea4a40230ba2853d85c7"}`
- passages: chamber-doc-56-0743-009/p-3bfa828d1ded45cf48625c44 (context), chamber-doc-56-0743-009/p-61c15f16c841707be71030c0 (cited), chamber-doc-56-0743-009/p-6898e7498fc05e07a6eb5e87 (context), civil-code-book-7-act-2026/p-85b726e57decb73e71512963 (context), civil-code-book-7-act-2026/p-dad6b47254772facee67ce58 (cited), civil-code-book-7-act-2026/p-7f6dd7219c06e0dea0aed233 (context), chamber-doc-56-0743-009/p-cfb12920c742acd915aba9df (context), chamber-doc-56-0743-009/p-72d9efadc9233822126f2a94 (cited), chamber-doc-56-0743-009/p-4b3623672e50c81e25d88189 (context), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-1804-contracts-part/p-419ba592eec096904c29839f (context), civil-code-1804-contracts-part/p-e07a3ea7381e92db5fabd7bf (cited), civil-code-1804-contracts-part/p-2b42c15a403f32801af28f23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.31 § 3 (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): in a dispute between an auxiliary (such as a subcontractor) and the provider over the direct claim, the provider's client may deposit the amount with the Deposit and Consignment Office or on a blocked account in the names of provider and auxiliary at a financial institution, and must do so if the provider or the auxiliary asks in writing","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-61c15f16c841707be71030c0","quote":"Art. 7.4.31. Rechtstreekse vordering van de hulpper- Art. 7.4.31. Action directe de l’auxiliaire contre le client"},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Indien de opdrachtnemer aan zijn hulppersoon de contractueel verschuldigde sommen niet betaalt, beschikt de hulppersoon over een rechtstreekse vordering tegenover de opdrachtgever, ten belope van de prestaties verricht ten behoeve van de opdrachtgever."},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"§ 3. En cas de désaccord entre l’auxiliaire et le pres-"},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"tataire, le client peut consigner les sommes dues à la"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"Caisse des dépôts et consignations ou sur un compte"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"d’un établissement financier. Le client y est tenu si le"},{"id":"e7","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"prestataire ou l’auxiliaire l’y invite par écrit."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Bij betwisting tussen de hulppersoon en de opdrachtnemer, kan de opdrachtgever het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de opdrachtnemer en de hulppersoon"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"De opdrachtgever is hiertoe verplicht indien de opdrachtnemer of de hulppersoon hierom schriftelijk verzoekt."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e16","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"In geval van betwisting tussen de onderaannemer en de aannemer, kan de bouwheer het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de aannemer en onderaannemer bij een financi"},{"id":"e17","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"De bouwheer is hiertoe verplicht indien hij hiertoe schriftelijk wordt verzocht door de hoofdaannemer of de onderaannemer."},{"id":"e18","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"datum vervangen in 01-01-2018 bij W 2016-12-25/12, art. 36, Inwerkingtreding : 01-01-2018"}],"actor":{"text":"The client (opdrachtgever) of a provider whose unpaid auxiliary has a direct claim against the client under art. 7.4.31 § 1.","evidenceIds":["e1","e2"]},"action":{"text":"May deposit the amount with the Deposit and Consignment Office or on a blocked account in the names of the provider and the auxiliary at a financial institution; must do so if the provider or the auxiliary asks in writing.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"There is a dispute between the auxiliary and the provider.","evidenceIds":["e3","e8"]},{"text":"The deposit becomes compulsory only on a written request of the provider or the auxiliary.","evidenceIds":["e6","e7","e9"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49). Art. 45, 49°, of the Act repeals art. 1798 of the old Civil Code from the same date.","evidenceIds":["e11","e12","e13","e14","e15","e10"]},{"text":"Until then, and for contracts that stay under the old rules (art. 49), old art. 1798, third paragraph, already lets the building owner deposit the amount in a dispute between subcontractor and contractor with the Deposit and Consignment Office or on a blocked account in the names of contractor and subcontractor, and obliges it to do so on a written request of the main contractor or the subcontractor; according to the Justel note that paragraph has been in force since 1 January 2018.","evidenceIds":["e10","e16","e17","e18"]}],"limitations":["Research package rq-33e4b00347df8921ea9d13536788818f (chamber-doc-56-0743-009). Assigned passage p-72d9efadc9233822126f2a94 (§ 3); the heading (p-61c15f16c841707be71030c0) read as context. The index labels some of these passages 'Art. 5.110' mechanically; they belong to art. 7.4.31.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.31 in passage p-dad6b47254772facee67ce58) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. 10 December 2026 review: the enacted Dutch text was read next to the committee text and is now quoted; art. 7.4.31 reads the same in both. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. The Act is not in force before 1 September 2027 (art. 50); under art. 49 the old Civil Code rules keep applying to earlier contracts unless the parties agree otherwise. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","The article does not say what the deposit means for the client's debt to the provider or to the auxiliary, or how it ends; that was not researched. The direct claim itself is lk-da2eceb7-ca89-43a0-8ab7-65a137575944. Old art. 1798 (civil-code-1804-contracts-part, p-e07a3ea7381e92db5fabd7bf) read 16 December 2026 for the comparison.","For Flie: where a company is a principal, Flie could let the office record a written deposit request with its date on the project, as dated evidence; Flie must not make or block payments.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-b6932e6f-7d7b-41a5-a124-476c1b65ac26, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the client's deposit permission and duty on written request (§ 3), compared with old art. 1798, third paragraph."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b6932e6f-7d7b-41a5-a124-476c1b65ac26","evidenceIds":["e8","e9"],"note":"Atomic successor of the compound original, from the same archived texts."},{"type":"DEPENDS_ON","target":"lk-da2eceb7-ca89-43a0-8ab7-65a137575944","evidenceIds":["e8"],"note":"The deposit rule applies in a dispute between auxiliary and provider about the direct claim of § 1 of the same article."}]}
```

## lk-da2eceb7-ca89-43a0-8ab7-65a137575944

- inputSha256: `7f5b8ad356997cde258521b1e888962ee9716e50d6bcea4a40230ba2853d85c7`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-3bfa828d1ded45cf48625c44 (context), chamber-doc-56-0743-009/p-61c15f16c841707be71030c0 (cited), chamber-doc-56-0743-009/p-6898e7498fc05e07a6eb5e87 (cited), chamber-doc-56-0743-009/p-82b9200c4b6e927a7e1dbdf4 (cited), chamber-doc-56-0743-009/p-a60dcc83d699be749fa9aa3c (cited), chamber-doc-56-0743-009/p-cfb12920c742acd915aba9df (context), chamber-doc-56-0743-009/p-72d9efadc9233822126f2a94 (context), chamber-doc-56-0743-009/p-4b3623672e50c81e25d88189 (cited), chamber-doc-56-0743-009/p-f6f1994593fe0e03b25e25c2 (context), civil-code-book-7-act-2026/p-85b726e57decb73e71512963 (context), civil-code-book-7-act-2026/p-dad6b47254772facee67ce58 (cited), civil-code-book-7-act-2026/p-7f6dd7219c06e0dea0aed233 (context), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-1804-contracts-part/p-419ba592eec096904c29839f (context), civil-code-1804-contracts-part/p-e07a3ea7381e92db5fabd7bf (cited), civil-code-1804-contracts-part/p-2b42c15a403f32801af28f23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da2eceb7-ca89-43a0-8ab7-65a137575944","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.31 §§ 1, 2 and 4 (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): an auxiliary (such as a subcontractor) that the provider does not pay the sums owed under their contract has a direct payment claim against the provider's client, up to the services performed for that client, provided the client still owes the provider for services whose performance the provider entrusted wholly or partly to the auxiliary; the claim is exercised by notification and is ineffective if it reaches the client after the provider's claim became unavailable through attachment or concurrence of creditors; in a chain each auxiliary may claim against its co-contractor's client; clauses excluding or limiting the claim are deemed unwritten","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-61c15f16c841707be71030c0","quote":"Art. 7.4.31. Rechtstreekse vordering van de hulpper- Art. 7.4.31. Action directe de l’auxiliaire contre le client"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"§ 1. Indien de opdrachtnemer aan zijn hulppersoon § 1er. Si le prestataire ne paie pas les sommes qu’il"},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"pose d’une action directe en paiement contre le client,"},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"correspondant aux services réalisés au profit de ce"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"client demeure débiteur envers le prestataire à raison"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"a, en tout ou en partie, confié l’exécution à l’auxiliaire."},{"id":"e7","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"De rechtstreekse vordering wordt op kennisgeving L’action directe s’exerce par notification. Elle est inef-"},{"id":"e8","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"ficace lorsqu’elle parvient au client après que l’action"},{"id":"e9","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"en paiement du prestataire est devenue indisponible"},{"id":"e10","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"par l’effet d’une saisie ou d’une situation de concours"},{"id":"e11","sourceId":"chamber-doc-56-0743-009","passageId":"p-82b9200c4b6e927a7e1dbdf4","quote":"de rechtstreekse vordering tegen de opdrachtgever van être exercée par tout auxiliaire contre le client de son"},{"id":"e12","sourceId":"chamber-doc-56-0743-009","passageId":"p-a60dcc83d699be749fa9aa3c","quote":"le client, est réglée conformément à l’article 5.110."},{"id":"e13","sourceId":"chamber-doc-56-0743-009","passageId":"p-4b3623672e50c81e25d88189","quote":"§ 4. Toute clause excluant ou limitant l’action directe"},{"id":"e14","sourceId":"chamber-doc-56-0743-009","passageId":"p-4b3623672e50c81e25d88189","quote":"de l’auxiliaire contre le client est réputée non écrite."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Indien de opdrachtnemer aan zijn hulppersoon de contractueel verschuldigde sommen niet betaalt, beschikt de hulppersoon over een rechtstreekse vordering tegenover de opdrachtgever, ten belope van de prestaties verricht ten behoeve van de opdrachtgever."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"De uitoefening van de rechtstreekse vordering vereist dat de opdrachtgever schuldenaar is gebleven tegenover de opdrachtnemer omwille van prestaties geleverd voor de opdrachtgever, en waarvan de opdrachtnemer de uitvoering geheel of gedeeltelijk aan de hulppersoon heeft toegekend."},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"De rechtstreekse vordering wordt op kennisgeving uitgeoefend."},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Zij is onwerkzaam wanneer zij de opdrachtgever bereikt nadat de vordering tot betaling van de opdrachtnemer onbeschikbaar is geworden door een beslag of een situatie van samenloop die het vermogen van de opdrachtnemer aantast."},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Bij een keten van hulppersonen kan elke hulppersoon de rechtstreekse vordering tegen de opdrachtgever van zijn contractpartij uitoefenen."},{"id":"e20","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"De tegenstelbaarheid van de excepties die de opdrachtgever kan tegenwerpen, wordt geregeld door artikel 5.110."},{"id":"e21","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Elke beperking of uitsluiting van de rechtstreekse vordering van de hulppersoon tegen de opdrachtgever wordt voor niet-geschreven gehouden."},{"id":"e22","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;"},{"id":"e23","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e24","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e25","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e26","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e27","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e28","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"Metselaars, timmerlieden, arbeiders, vaklui en onderaannemers gebezigd bij het oprichten van een gebouw of voor andere werken die bij aanneming zijn uitgevoerd, hebben tegen de bouwheer een rechtstreekse vordering ten belope van hetgeen deze aan de aannemer verschuldigd is op het ogenblik dat hun rechtsvordering word ingesteld."},{"id":"e29","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"De onderaannemer wordt als aannemer en de aannemer als bouwheer beschouwd ten opzichte van de eigen onderaannemers van de eerstgenoemde."}],"actor":{"text":"An unpaid auxiliary (hulppersoon) of a service provider, for example a subcontractor of a contractor, and the provider's client.","evidenceIds":["e1","e2","e15"]},"action":{"text":"The auxiliary may claim payment directly from the client, up to the services performed for that client, by notification to the client.","evidenceIds":["e2","e3","e4","e7","e15","e17"]},"conditions":[{"text":"The provider does not pay the auxiliary the sums owed under their contract.","evidenceIds":["e2","e15"]},{"text":"The client must still owe the provider for services performed for the client whose performance the provider entrusted wholly or partly to the auxiliary.","evidenceIds":["e5","e6","e16"]},{"text":"In a chain of auxiliaries, each auxiliary may exercise the claim against the client of its own co-contractor.","evidenceIds":["e11","e19"]},{"text":"The defences the client may raise against the auxiliary are governed by art. 5.110.","evidenceIds":["e12","e20"]},{"text":"Mandatory: any limitation or exclusion of the auxiliary's direct claim against the client is deemed unwritten (§ 4).","evidenceIds":["e13","e14","e21"]}],"exceptions":[{"text":"The claim is ineffective if the notification reaches the client after the provider's payment claim became unavailable through an attachment or a concurrence of creditors affecting the provider's assets.","evidenceIds":["e8","e9","e10","e18"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49). Art. 45, 49°, of the Act repeals art. 1798 of the old Civil Code from the same date.","evidenceIds":["e23","e24","e25","e26","e27","e22"]},{"text":"Until then, and for contracts that stay under the old rules (art. 49), old art. 1798 gives masons, carpenters, workers, tradesmen and subcontractors used in erecting a building or in other works carried out under a contract for works a direct claim against the building owner up to what the owner owes the contractor when their action is brought; a subcontractor is treated as contractor, and the contractor as building owner, towards the subcontractor's own subcontractors.","evidenceIds":["e22","e28","e29"]}],"limitations":["Research package rq-33e4b00347df8921ea9d13536788818f (chamber-doc-56-0743-009). Assigned passages p-6898e7498fc05e07a6eb5e87 (§ 1) and p-72d9efadc9233822126f2a94 (§ 3); the heading (p-61c15f16c841707be71030c0), § 1 last paragraph (p-82b9200c4b6e927a7e1dbdf4), § 2 (p-a60dcc83d699be749fa9aa3c) and § 4 (p-4b3623672e50c81e25d88189) read as context. The index labels some of these passages 'Art. 5.110' mechanically; they belong to art. 7.4.31.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.31 in passage p-dad6b47254772facee67ce58) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. 10 December 2026 review: the enacted Dutch text was read next to the committee text and is now quoted; art. 7.4.31 reads the same in both. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. The Act is not in force before 1 September 2027 (art. 50); under art. 49 the old Civil Code rules keep applying to earlier contracts unless the parties agree otherwise. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Art. 5.110 (direct action and the defences the sub-debtor may raise) was not read in this batch; it is proposed separately in P1-072 (lk-9ecc87fb-356a-4e71-8e4c-8d946410117e). How the new rule relates to joint-liability and withholding rules for construction (art. 30bis RSZ/ONSS, art. 403 WIB/CIR) was not researched. The term 'hulppersoon/auxiliaire' is broader than subcontractor; whether it covers every subcontracting chain is a question for review.","Comparison with old art. 1798 (archived in civil-code-1804-contracts-part, p-e07a3ea7381e92db5fabd7bf, read 16 December 2026): the old claim belongs to persons used in erecting a building or in other works under a contract for works and is measured by what the building owner owes the contractor when the action is brought; the new claim belongs to any auxiliary of a provider of a service contract, is limited to the services performed for the client and requires that the client still owes the provider for services entrusted to the auxiliary, is exercised by notification, is ineffective after attachment or concurrence of creditors and cannot be limited by contract. The archived old article contains no clause like § 4; the validity of clauses limiting the old claim was not researched. The client's deposit rule of § 3 is lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39.","For Flie: where a company is a principal, Flie could let the office record a direct-claim notification received from a subcontractor's subcontractor on the work order or project, as dated evidence; Flie must not decide the amount owed or block payments.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-b6932e6f-7d7b-41a5-a124-476c1b65ac26, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the direct claim (§§ 1, 2 and 4) and compares it with the archived old art. 1798."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b6932e6f-7d7b-41a5-a124-476c1b65ac26","evidenceIds":["e15","e16","e17","e18","e19","e21"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd

- inputSha256: `f627684ac8440166ac13f49244e7ec812895a1c0ffe06009987bb71f002971c7`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-f2a58f89b983e77544412646 (context), civil-code-book-7-act-2026/p-6c22875a1d9660681881618e (cited), civil-code-book-7-act-2026/p-d9a4fd07ad5bb25f733d1a68 (cited), civil-code-book-7-act-2026/p-1828c98c081b0c5167746da2 (context), civil-code-book-7-act-2026/p-d4bd5544126964801d5f883f (context), civil-code-book-7-act-2026/p-70414726f4a206692e8b0835 (cited), civil-code-book-7-act-2026/p-f5f6d388fc964aef626430d9 (context), civil-code-book-7-act-2026/p-6f7e9b60c62cd93d9307a9e0 (context), civil-code-book-7-act-2026/p-b59a146b41a7da63a795622a (cited), civil-code-book-7-act-2026/p-6477e2a43209710a6092a647 (context), chamber-doc-56-0743-009/p-50a6e0a84fb957094bd57bc2 (context), chamber-doc-56-0743-009/p-57a3fe8359c1eba3a389f1a3 (cited), chamber-doc-56-0743-009/p-7cc96514e6d5857ae05d890f (cited), chamber-doc-56-0743-009/p-458231c074e0647b6ca5184c (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.5, third paragraph, third and fourth sentences (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): keeping its independence, the provider of a service contract, including a construction contractor, follows the client's instructions meant in the second paragraph; if those instructions are inappropriate or manifestly unreasonable it may refuse to carry them out or, if it agrees to carry them out, makes reservations beforehand","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-6c22875a1d9660681881618e","quote":"zonder dat de opdrachtnemer zich ten aanzien van de opdrachtgever in een ondergeschikt verband bevindt."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-d9a4fd07ad5bb25f733d1a68","quote":"In alle andere gevallen wordt het dienstencontract ook een aannemingscontract genoemd. In geval van aanneming van bouwwerken wordt de opdrachtnemer ook aannemer en de opdrachtgever ook bouwheer genoemd."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-70414726f4a206692e8b0835","quote":"De bepalingen van dit boek zijn van aanvullend recht, tenzij uit de tekst of de draagwijdte ervan blijkt dat ze geheel of gedeeltelijk een karakter van dwingend recht of van openbare orde hebben."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"De opdrachtgever en de opdrachtnemer zijn, naargelang de aard en strekking van het contract, met het oog op de uitvoering van de opdracht tot wederzijdse samenwerking verplicht."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"Met inachtneming van zijn onafhankelijkheid volgt de opdrachtnemer de instructies van de opdrachtgever als bedoeld in het tweede lid."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"Niettemin kan de opdrachtnemer, indien die instructies onaangepast of manifest onredelijk zijn, de uitvoering ervan weigeren of, indien hij instemt met de uitvoering ervan, maakt hij voorafgaandelijk voorbehoud."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"In het bijzonder stelt de opdrachtgever de opdrachtnemer de instructies en inlichtingen, evenals de vergunningen en machtigingen ter beschikking die de opdrachtnemer redelijkerwijze kan verwachten van de opdrachtgever en die noodzakelijk zijn voor de uitvoering van de opdracht."},{"id":"e8","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"pendance, le prestataire se conforme aux instructions"},{"id":"e9","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"sont inappropriées ou manifestement déraisonnables,"},{"id":"e10","sourceId":"chamber-doc-56-0743-009","passageId":"p-7cc96514e6d5857ae05d890f","quote":"le prestataire peut refuser de les suivre ou, s’il accepte"},{"id":"e11","sourceId":"chamber-doc-56-0743-009","passageId":"p-7cc96514e6d5857ae05d890f","quote":"de s’y conformer, émet préalablement des réserves."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"The provider (opdrachtnemer) of a service contract, including a contractor (aannemer) in a contract for construction works.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Keeping its independence, follows the instructions that the client makes available under the second paragraph of art. 7.4.5.","evidenceIds":["e5","e7","e8"]},"conditions":[{"text":"The instructions are those meant in the second paragraph: the instructions the client makes available that the provider can reasonably expect from it and that are necessary for performing the service.","evidenceIds":["e5","e7"]},{"text":"The duty is part of the mutual duty of client and provider to cooperate in performing the service, according to the nature and scope of the contract.","evidenceIds":["e4"]},{"text":"Scope: a service contract is one in which the provider undertakes towards the client to perform a material or intellectual task without being in a relationship of subordination to the client (art. 7.4.1 § 1); a contract other than mandate or deposit is also called a contract for works, and for construction works the provider is also called the contractor and the client the building owner (art. 7.4.2).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"If the instructions are inappropriate or manifestly unreasonable, the provider may refuse to carry them out; if it agrees to carry them out, it makes reservations beforehand.","evidenceIds":["e6","e9","e10","e11"]},{"text":"Book 7 is supplementary law unless its text or scope shows that a provision is wholly or partly mandatory or of public order (art. 7.1.1); the contract may arrange cooperation differently.","evidenceIds":["e3"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50, first paragraph, and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e12","e13","e14","e15","e16"]},{"text":"Reservations on inappropriate or manifestly unreasonable instructions are made beforehand, before the provider carries out the instruction.","evidenceIds":["e6","e11"]}],"limitations":["Research package rq-576fd29c670c95825e225e12c8bedcb7 (chamber-doc-56-0743-009). Assigned passage p-57a3fe8359c1eba3a389f1a3; the end of the article (p-7cc96514e6d5857ae05d890f) read as context; arts. 7.1.1, 7.4.1 and 7.4.2 of the Act read for scope.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.5 in passage p-b59a146b41a7da63a795622a) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. Art. 7.4.5 reads the same in both, apart from 'met oog op' (committee) and 'met het oog op' (Act). The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. Justel texts are reading aids; amendments after the saved copy were not checked. Quotes from the committee text are fragments of single extracted lines because the two-column layout interleaves Dutch and French text.","The provider's information and verification duty (third paragraph, first and second sentences) is lk-95bc14fd-8105-4416-9e87-a894f7445613; the client's duty to provide instructions, information, permits and authorisations (second paragraph) is lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2. The article does not define 'independence', state the form of a reservation or what follows from a breach or from following an instruction with or without reservation; that was not researched. Special rules for particular service contracts elsewhere in Title 4 and Book 7 consumer rules were not compared.","For Flie: work orders could record a supervisor's written reservation on a client instruction, with date and author; Flie must not judge whether an instruction is inappropriate or unreasonable.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-fdce8a06-bd78-44f4-b198-856f112a1488, which a blind Opus final review (run-lr5-opus-w8-eb591-fin-b, 16 December 2026; fin-a passed it) found joined the information and verification duty with this separate rule on client instructions; this record states the instruction rule with its right to refuse or duty to make prior reservations and adds the scope of arts. 7.4.1, 7.4.2 and 7.1.1."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fdce8a06-bd78-44f4-b198-856f112a1488","evidenceIds":["e5","e6"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e

- inputSha256: `686164918d45e5aaeb3ba7c07ca8dfadeb35c9fca56af9bf2b5a7f2ff5ee6775`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-6172bf4061593befbdc45de4 (context), civil-code-book-7-act-2026/p-febefbfdec5dc1db373c03b3 (cited), civil-code-book-7-act-2026/p-40708305c0ff4a439c14c3e3 (context), civil-code-book-7-act-2026/p-f2a58f89b983e77544412646 (context), civil-code-book-7-act-2026/p-6c22875a1d9660681881618e (cited), civil-code-book-7-act-2026/p-d9a4fd07ad5bb25f733d1a68 (context), civil-code-book-7-act-2026/p-1828c98c081b0c5167746da2 (cited), civil-code-book-7-act-2026/p-6f7e9b60c62cd93d9307a9e0 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e","kind":"exception","title":"Book 7 Civil Code art. 7.4.13 (Act of 22 July 2026, from 1 September 2027): in a service contract concluded free of charge the court may reduce the compensation for damage caused by the provider's negligence, unless the contract was concluded mainly in the provider's interest; a service contract of an enterprise is presumed onerous unless rebutted (art. 7.4.3)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-febefbfdec5dc1db373c03b3","quote":"Bij een dienstencontract ten kosteloze titel kan de rechter het herstel van de schade die door de nalatigheid van de opdrachtnemer is veroorzaakt, matigen, tenzij het contract hoofdzakelijk in het belang van de opdrachtnemer gesloten werd."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-6c22875a1d9660681881618e","quote":"Het dienstencontract wordt onder bezwarende titel of ten kosteloze titel gesloten."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-1828c98c081b0c5167746da2","quote":"Wanneer de opdrachtnemer een onderneming is, wordt het dienstencontract, behoudens tegenbewijs, vermoed onder bezwarende titel te zijn gesloten."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-6c22875a1d9660681881618e","quote":"zonder dat de opdrachtnemer zich ten aanzien van de opdrachtgever in een ondergeschikt verband bevindt."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."}],"actor":{"text":"The court deciding on a claim for damage caused by the negligence of the provider (opdrachtnemer) under a service contract concluded free of charge; the rule protects the provider.","evidenceIds":["e1"]},"action":{"text":"May reduce (matigen) the compensation for the damage caused by the provider's negligence; it is a power of the court, not an automatic reduction.","evidenceIds":["e1"]},"conditions":[{"text":"The contract is a service contract, in which the provider performs a task for the client without being subordinate to it (art. 7.4.1 § 1), and it was concluded free of charge (ten kosteloze titel); a service contract is concluded either for consideration or free of charge (art. 7.4.1 § 2).","evidenceIds":["e1","e2","e4"]},{"text":"Where the provider is an enterprise, the service contract is presumed, unless proven otherwise, to have been concluded for consideration (art. 7.4.3); a construction company that relies on this article must therefore first rebut that presumption.","evidenceIds":["e3"]},{"text":"The damage was caused by the provider's negligence.","evidenceIds":["e1"]}],"exceptions":[{"text":"No reduction under this article where the contract was concluded mainly in the provider's interest.","evidenceIds":["e1"]}],"timing":[{"text":"Not yet in force: Book 7 is inserted by the Act of 22 July 2026, published on 23 September 2026, which enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50, first paragraph, and the Justel header); only arts. 6, 8, 11, 14 and 15 of that Act took effect earlier, on the tenth day after publication (3 October 2026, art. 50, second paragraph); Book 7 itself is in art. 2 of the Act, so this article is not among them. Book 7 applies to juridical acts and facts after that date; unless the parties agreed otherwise, the previous rules keep applying to the future effects of acts and facts from before that date and to later acts and facts that relate to an obligation born from such an earlier act or fact (art. 49).","evidenceIds":["e5","e6","e7","e8","e9","e10"]}],"limitations":["Research package rq-f4a1c17a236e8822a159cc4eeaa6481c. Assigned passage p-febefbfdec5dc1db373c03b3 (art. 7.4.13); arts. 7.4.1 to 7.4.3 (p-6c22875a1d9660681881618e, p-d9a4fd07ad5bb25f733d1a68, p-1828c98c081b0c5167746da2) read as context.","Source: Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel Dutch text, NUMAC 2026005775, Belgian Official Gazette 23 September 2026); every quoted Book 7 article reads the same in the archived consolidated Book 7 (civil-code-book-7-2026), which takes in the Acts of 27 August and 19 October 2026 amending art. 2 of the Act. Justel texts are reading aids; amendments after the saved copies were not checked. The extraction shows the section and degree signs and some accented letters as replacement characters, so some quotes stop before them.","Art. 7.4.13 is in Book 7, title 4 'Service contracts', which covers contracts in which a provider undertakes a material or intellectual task for a client without being subordinate to it (art. 7.4.1 § 1, e4), including mandate, deposit and contracts for works, among them construction works (art. 7.4.2). An employment contract, where the worker is subordinate, is outside title 4. The special provisions of subtitle 3 for specific service contracts were not searched for a different rule on reduction.","Book 7 is supplementary law unless its text or scope shows that a provision is wholly or partly mandatory or of public order (art. 7.1.1, passage p-70414726f4a206692e8b0835); whether this article can be set aside by contract was not researched. The rules of the old Civil Code that keep applying to earlier contracts under art. 49 were not compared.","The article gives no criterion or percentage for the reduction; the court decides. The parallel rule for a loan for use (art. 7.3.43) is a separate record.","For Flie: none; a free job is rare for a company and Flie does not assess negligence or compensation.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-0cb01daa-a9a8-4219-8502-3ca91545ca3c, which two blind Opus initial reviews (run-lr5-opus-w9-9d0e-a and -b, package lp-9d0eec0047f16c25bb02dd1c, 16 December 2026) found joined two rules of different contract types and actors (arts. 7.3.43 and 7.4.13); this record keeps art. 7.4.13 and adds, as both reviews proposed, the art. 7.4.3 presumption that an enterprise's service contract is onerous, with the commencement of 1 September 2027 and the art. 49 transition. Quotations re-checked against the archived text."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0cb01daa-a9a8-4219-8502-3ca91545ca3c","evidenceIds":["e1"],"note":"Atomic successor: art. 7.4.13 (court may reduce compensation for the provider's negligence in a gratuitous service contract)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### chamber-doc-56-0743-009 p-a417bdef8d33488fc6d0677a (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
plaats die het contract aanwijst. Indien geen plaats is le contrat. Si aucun lieu n’est désigné, les biens sont
aangewezen, worden de goederen teruggegeven op de restitués au lieu où ils se trouvent.
plaats waar zij zich bevinden.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 0743/009 55
Afdeling 7. Samenwerking Section 7. Coopération
```

### chamber-doc-56-0743-009 p-aa6b7e4de54aba3e42907e41 (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.28. Meerdere opdrachtnemers Art. 7.4.28. Pluralité de prestataires
Indien meerdere opdrachtnemers aangesteld zijn Si plusieurs prestataires ont été désignés pour l’exé-
voor de uitvoering van een opdracht, die elk door een cution d’un service, liés chacun par un contrat distinct
afzonderlijk contract verbonden zijn met de opdracht- avec le client, chacun d’eux est tenu de coopérer avec
gever, is ieder van hen verplicht om samen te werken les autres prestataires.
met de andere opdrachtnemers.
Afdeling 8. Sancties Section 8. Sanctions
```

### chamber-doc-56-0743-009 p-12cb3c944c29113b672ffc58 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.29. Sancties Art. 7.4.29. Sanctions
Als de opdrachtnemer zijn verbintenissen op een toe- En cas d’inexécution imputable au prestataire de ses
rekenbare wijze niet nakomt, beschikt de opdrachtgever obligations, le client dispose des sanctions énumérées
over de sancties bepaald in artikel 5.83. à l’article 5.83.
De opdrachtgever kan zich niet beroepen op de nie- Le client ne peut se prévaloir de la nullité du contrat
tigheid van het dienstencontract wegens dwaling die de service en raison d’une erreur découlant d’un défaut
voortvloeit uit een conformiteitsgebrek van de opdracht de conformité du service ou d’une prétention juridique
of uit een juridische aanspraak van een derde op de d’un tiers sur le service.
opdracht.
Hoofdstuk 4. Hulppersonen Chapitre 4. Auxiliaires
```

### chamber-doc-56-0743-009 p-a8d3232ca95d75af443a0406 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.12. Opsomming Art. 7.4.12. Énumération
```

### chamber-doc-56-0743-009 p-420178528f5630678d42320a (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
§ 1. De opdrachtnemer heeft de verbintenis: § 1er. Le prestataire a l’obligation:
1° de opdracht conform uit te voeren en te leveren 1° de procéder à l’exécution conforme et à la délivrance
en, desgevallend, de goederen te bewaren die de op- du service et, le cas échéant, de garder les biens dont
drachtgever hem in dat kader toevertrouwt; le client lui confie la garde dans ce cadre;
2° de eigendom van een goed over te dragen wan- 2° de transférer la propriété d’un bien, lorsque cela
neer dit voortvloeit uit de aard of de strekking van het résulte de la nature ou de la portée du contrat de service;
dienstencontract;
3° in te staan voor de gevallen van uitwinning door 3° de répondre des cas d’éviction de son fait personnel
zijn eigen daad en door daden van derden die hem et du fait des tiers qui lui est imputable;
toerekenbaar zijn;
4° de opdrachtgever informatie te verschaffen over de 4° d’informer le client de l’exécution du service et
uitvoering van de opdracht en hem op het ogenblik van de lui restituer, au moment de la délivrance du service,
levering van de opdracht de goederen terug te geven les biens que le prestataire a reçus dans le cadre de
die de opdrachtnemer in het kader van de uitvoering l’exécution du service; et
van de opdracht ontvangen heeft; en
5° met de andere opdrachtnemers bedoeld in arti- 5° de coopérer avec les autres prestataires visés à
kel 7.4.28 samen te werken. l’article 7.4.28.
```

### chamber-doc-56-0743-009 p-a8e0d8c716333f2884bd865a (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
§ 2. De opdrachtnemer neemt binnen de grenzen van § 2. Le prestataire prend dans les limites de son
zijn opdracht de veiligheidsmaatregelen die de wet, de service les mesures de sécurité que la loi, la bonne foi
goede trouw en de gebruiken vereisen. et les usages requièrent.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
50 DOC 56 0743/009
```

### civil-code-book-7-act-2026 p-25bd8f202062072942145d90 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.27. Begrip en draagwijdte
� 1. De opdrachtnemer verschaft de opdrachtgever informatie over de moeilijkheden die zich bij de uitvoering van de opdracht voordoen.
Bij de levering verschaft de opdrachtnemer de opdrachtgever informatie over de wijze waarop hij de opdracht heeft uitgevoerd. In voorkomend geval legt de opdrachtnemer verantwoording af met betrekking tot de bedragen die hij heeft beheerd en geeft hij het saldo ervan aan de opdrachtgever terug.
� 2. Bij de levering geeft de opdrachtnemer aan de opdrachtgever terug:
1� de goederen die de opdrachtgever hem in bewaring heeft gegeven;
2� de andere goederen die hij voor rekening van de opdrachtgever ontvangen heeft; en
3� de vruchten en opbrengsten die deze goederen hebben voortgebracht.
De opdrachtnemer geeft de goederen aan de opdrachtgever terug in de staat waarin hij ze heeft ontvangen, onder voorbehoud van de beschadigingen ten gevolge van ouderdom en normaal gebruik van het goed, indien dit laatste is toegestaan, en onder voorbehoud van de wijzigingen die zijn overeengekomen in het contract.
Indien, gelet op de aard van de goederen, redelijkerwijs niet kan worden verwacht dat de opdrachtnemer dezelfde goederen teruggeeft, geeft hij goederen van dezelfde soort en in dezelfde staat terug als die waarin hij ze heeft ontvangen.
De opdrachtnemer geeft de goederen terug op de plaats die het contract aanwijst. Indien geen plaats is aangewezen, worden de goederen teruggegeven op de plaats waar zij zich bevinden.
Afdeling 7. Samenwerking
```

### civil-code-book-7-act-2026 p-e755598e135028d7576bcaf1 (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.28. Meerdere opdrachtnemers
Indien meerdere opdrachtnemers aangesteld zijn voor de uitvoering van een opdracht, die elk door een afzonderlijk contract verbonden zijn met de opdrachtgever, is ieder van hen verplicht om samen te werken met de andere opdrachtnemers.
Afdeling 8. Sancties
```

### civil-code-book-7-act-2026 p-833684110a2fe32f64f4dae6 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.29. Sancties
Als de opdrachtnemer zijn verbintenissen op een toerekenbare wijze niet nakomt, beschikt de opdrachtgever over de sancties bepaald in artikel 5.83.
De opdrachtgever kan zich niet beroepen op de nietigheid van het dienstencontract wegens dwaling die voortvloeit uit een conformiteitsgebrek van de opdracht of uit een juridische aanspraak van een derde op de opdracht.
Hoofdstuk 4. Hulppersonen
```

### civil-code-book-7-act-2026 p-0443f70364f6878059e7767b (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.11. Sancties
Als de opdrachtgever zijn verbintenissen op een toerekenbare wijze niet nakomt, beschikt de opdrachtnemer over de sancties opgesomd in artikel 5.83.
Hoofdstuk 3. Verbintenissen van de opdrachtnemer
Afdeling 1. Algemene bepalingen
```

### civil-code-book-7-act-2026 p-6172bf4061593befbdc45de4 (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 7.4.12. Opsomming
� 1. De opdrachtnemer heeft de verbintenis:
1� de opdracht conform uit te voeren en te leveren en, desgevallend, de goederen te bewaren die de opdrachtgever hem in dat kader toevertrouwt;
2� de eigendom van een goed over te dragen wanneer dit voortvloeit uit de aard of de strekking van het dienstencontract;
3� in te staan voor de gevallen van uitwinning door zijn eigen daad en door daden van derden die hem toerekenbaar zijn;
4� de opdrachtgever informatie te verschaffen over de uitvoering van de opdracht en hem op het ogenblik van levering van de opdracht de goederen terug te geven die de opdrachtnemer in het kader van de uitvoering van de opdracht ontvangen heeft; en
5� met de andere opdrachtnemers bedoeld in artikel 7.4.28 samen te werken.
� 2. De opdrachtnemer neemt binnen de grenzen van zijn opdracht de veiligheidsmaatregelen die de wet, de goede trouw en de gebruiken vereisen.
� 3. De opdrachtnemer vermijdt belangenconflicten wanneer de wet, het gebruik, het contract of de goede trouw dit vereisen.
```

### civil-code-book-7-act-2026 p-febefbfdec5dc1db373c03b3 (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 7.4.13. Matiging van schadeherstel bij dienstencontract ten kosteloze titel
Bij een dienstencontract ten kosteloze titel kan de rechter het herstel van de schade die door de nalatigheid van de opdrachtnemer is veroorzaakt, matigen, tenzij het contract hoofdzakelijk in het belang van de opdrachtnemer gesloten werd.
Afdeling 2. Conforme uitvoering en levering
Onderafdeling 1. Inleidende bepaling
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1� op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2� in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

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

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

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

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### chamber-doc-56-0743-009 p-7cc96514e6d5857ae05d890f (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd)

```text
DOC 56 0743/009 47
opdrachtnemer, indien die instructies onaangepast of le prestataire peut refuser de les suivre ou, s’il accepte
manifest onredelijk zijn, de uitvoering ervan weigeren de s’y conformer, émet préalablement des réserves.
of, indien hij instemt met de uitvoering ervan, maakt hij
voorafgaandelijk voorbehoud.
Hoofdstuk 2. Verbintenissen van de opdrachtgever Chapitre 2. Obligations du client
```

### chamber-doc-56-0743-009 p-458231c074e0647b6ca5184c (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd)

```text
Art. 7.4.6. Opsomming Art. 7.4.6. Énumération
De opdrachtgever heeft de verbintenis: Le client a l’obligation:
1° de prijs en de kosten te betalen; 1° de payer le prix et les frais;
2° de afgewerkte opdracht te aanvaarden en in ont- 2° d’agréer et de retirer le service achevé; et
vangst te nemen; en
3° de werkzaamheden van de verschillende opdracht- 3° de coordonner les activités des différents pres-
nemers die desgevallend bij de uitvoering van de opdracht tataires susceptibles d’intervenir dans l’exécution du
betrokken zijn en waarmee hij heeft gecontracteerd, te service et avec lesquels il a contracté.
coördineren.
```

### chamber-doc-56-0743-009 p-afa3043d114efbc3140dbdf8 (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.7. Prijs en kosten Art. 7.4.7. Prix et frais
```

### chamber-doc-56-0743-009 p-4e602bf6efe11620b503776e (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
§ 2. Als de opdracht de overhandiging veronderstelt § 2. Lorsque le service comprend la remise d’un bien
van een goed dat het resultaat is van de opdracht, neemt résultant du service, le client le retire aux lieu et temps
de opdrachtgever het in ontvangst op de plaats en het de l’agréation.
tijdstip van aanvaarding.
```

### chamber-doc-56-0743-009 p-eb6846d801c452e92200c6d6 (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.10. Coördinatie Art. 7.4.10. Coordination
Wanneer in de uitvoering van de opdracht meerdere Lorsque plusieurs prestataires interviennent dans
opdrachtnemers tussenkomen die elk met de opdracht- l’exécution du service, chacun étant lié au client par
gever door een afzonderlijk contract verbonden zijn, un contrat distinct, ce dernier veille à leur coordination.
verzorgt de opdrachtgever hun coördinatie.
```

### chamber-doc-56-0743-009 p-f535f62ec1ab08894ef26bf6 (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.11. Sancties Art. 7.4.11. Sanctions
Als de opdrachtgever zijn verbintenissen op een toe- En cas d’inexécution imputable au client de ses obli-
rekenbare wijze niet nakomt, beschikt de opdrachtnemer gations, le prestataire dispose des sanctions énumérées
over de sancties opgesomd in artikel 5.83. à l’article 5.83.
Hoofdstuk 3. Verbintenissen van de opdrachtnemer Chapitre 3. Obligations du prestataire
Afdeling 1. Algemene bepalingen Section 1re. Dispositions générales
```

### civil-code-book-7-act-2026 p-ac0fff023dfebb2d68499136 (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.9. Aanvaarding en inontvangstname
� 1. De opdrachtgever aanvaardt de afgewerkte opdracht op de plaats en het tijdstip van levering.
De aanvaarding kan uitdrukkelijk of stilzwijgend gebeuren, op voorwaarde dat zij vaststaat. De opdrachtnemer kan een uitdrukkelijke aanvaarding eisen.
Wanneer de opdracht niet tijdig afgewerkt of niet conform is, weigert de opdrachtgever de opdracht te aanvaarden of aanvaardt hij de opdracht al dan niet met formulering van een of meerdere voorbehouden.
De aanvaarding van de opdracht zonder voorbehoud houdt de bevestiging in door de opdrachtgever dat de opdracht tijdig is geleverd en vrij is van enig conformiteitsgebrek dat na een aandachtig onderzoek door een voorzichtige en redelijke opdrachtgever in dezelfde omstandigheden aan het licht kan komen.
� 2. Als de opdracht de overhandiging veronderstelt van een goed dat het resultaat is van de opdracht, neemt de opdrachtgever het in ontvangst op de plaats en het tijdstip van aanvaarding.
```

### civil-code-book-7-act-2026 p-2f2baf6797b904e582cf5e5f (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.10. Co�rdinatie
Wanneer in de uitvoering van de opdracht meerdere opdrachtnemers tussenkomen die elk met de opdrachtgever door een afzonderlijk contract verbonden zijn, verzorgt de opdrachtgever hun co�rdinatie.
```

### civil-code-book-7-act-2026 p-b59a146b41a7da63a795622a (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd)

```text
Art. 7.4.5. Samenwerkingsverbintenis
De opdrachtgever en de opdrachtnemer zijn, naargelang de aard en strekking van het contract, met het oog op de uitvoering van de opdracht tot wederzijdse samenwerking verplicht.
In het bijzonder stelt de opdrachtgever de opdrachtnemer de instructies en inlichtingen, evenals de vergunningen en machtigingen ter beschikking die de opdrachtnemer redelijkerwijze kan verwachten van de opdrachtgever en die noodzakelijk zijn voor de uitvoering van de opdracht.
Evenzo verschaft de opdrachtnemer de opdrachtgever alle inlichtingen over de uitvoering van de opdracht die de opdrachtgever redelijkerwijze kan verwachten. De opdrachtnemer verschaft de opdrachtgever de mogelijkheid om na te gaan of hij de opdracht conform het contract uitvoert. Met inachtneming van zijn onafhankelijkheid volgt de opdrachtnemer de instructies van de opdrachtgever als bedoeld in het tweede lid. Niettemin kan de opdrachtnemer, indien die instructies onaangepast of manifest onredelijk zijn, de uitvoering ervan weigeren of, indien hij instemt met de uitvoering ervan, maakt hij voorafgaandelijk voorbehoud.
Hoofdstuk 2. Verbintenissen van de opdrachtgever
```

### civil-code-book-7-act-2026 p-6477e2a43209710a6092a647 (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd)

```text
Art. 7.4.6. Opsomming
De opdrachtgever heeft de verbintenis:
1� de prijs en de kosten te betalen;
2� de afgewerkte opdracht te aanvaarden en in ontvangst te nemen; en
3� de werkzaamheden van de verschillende opdrachtnemers die desgevallend bij de uitvoering van de opdracht betrokken zijn en waarmee hij heeft gecontracteerd, te co�rdineren.
```

### civil-code-book-7-act-2026 p-dae21a6032876b4d0bbc7922 (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.7. Prijs en kosten
� 1. Bij een dienstencontract onder bezwarende titel moet de opdrachtgever de prijs op het tijdstip en de plaats van de levering van de afgewerkte opdracht betalen.
De prijs wordt vermoed de kosten te omvatten voor de uitvoering van de opdracht, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
� 2. Bij een dienstencontract ten kosteloze titel, vergoedt de opdrachtgever aan de opdrachtnemer de uitgaven en kosten die de opdrachtnemer voor de uitvoering van de opdracht heeft gemaakt, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
De opdrachtgever vergoedt de opdrachtnemer ook voor de verliezen die de opdrachtnemer door de uitvoering van de opdracht lijdt, voor zover zij niet voortvloeien uit de onvoorzichtigheid van de opdrachtnemer.
```

### civil-code-book-7-act-2026 p-7f6dd7219c06e0dea0aed233 (context by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.32. Opzegging door de opdrachtgever
De opdrachtgever kan het contract van bepaalde duur te allen tijde opzeggen.
Als de opdrachtgever een dergelijk contract onder bezwarende titel opzegt, vergoedt hij de opdrachtnemer voor de al door hem gedane uitgaven, voor zijn verliezen, voor de al geleverde prestaties en, behoudens andersluidende gebruiken, voor zijn gederfde winst.
Als de opdrachtgever een dergelijk contract ten kosteloze titel opzegt, vergoedt hij de opdrachtnemer voor alle uitgaven, verliezen en kosten als bedoeld in artikel 7.4.7.
Dit artikel is niet van toepassing wanneer de prijs van een dienstencontract bestaat in een opdracht.
```

### civil-code-book-7-act-2026 p-526e8b0da7f02542b5d84c64 (cited by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-8ff3544b-03a4-4626-98eb-9021436c387b)

```text
Art. 7.4.33. Opzegging door de opdrachtnemer
� 1. De opdrachtnemer kan het contract van bepaalde duur dat onder bezwarende titel gesloten werd, niet opzeggen.
� 2. De opdrachtnemer kan het contract van bepaalde duur dat ten kosteloze titel werd gesloten, te allen tijde opzeggen.
Niettemin, indien de opdrachtgever door deze opzegging schade lijdt, is de opdrachtnemer gehouden hem schadeloos te stellen, tenzij de opdrachtnemer zich in de onmogelijkheid bevindt om de opdracht verder te volbrengen zonder daardoor zelf aanmerkelijke schade te lijden.
Ondertitel 3. Bijzondere bepalingen voor specifieke dienstencontracten
Hoofdstuk 1. Lastgeving
Afdeling 1. Algemene bepalingen
Onderafdeling 1. Draagwijdte
```

### civil-code-book-7-act-2026 p-a26caba63ac8eab90ee72f47 (context by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-8ff3544b-03a4-4626-98eb-9021436c387b)

```text
Art. 7.4.34. Omvang van de vertegenwoordigingsbevoegdheid
De lastgeving is bijzonder als die enkel voor bepaalde zaken van de lastgever geldt. De lastgeving is algemeen als die voor alle zaken van de lastgever geldt.
De lasthebber kan slechts een daad van beschikking voor rekening van de lastgever verrichten indien het contract hem die bevoegdheid uitdrukkelijk verleent.
Onderafdeling 2. Hulppersonen
```

### civil-code-book-7-act-2026 p-839b7366dd48da7deb5cfdf4 (context by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-8ff3544b-03a4-4626-98eb-9021436c387b)

```text
Art. 7.4.39. Opzegging door de lastgever
� 1. De lastgever kan de lastgeving te allen tijde opzeggen, tenzij de lastgeving in het gemeenschappelijk belang van beide partijen gesloten werd.
De vertegenwoordigingsbevoegdheid die in een gemengd contract besloten ligt, kan door de lastgever worden opgezegd, zelfs als het gemengd contract niet kan worden opgezegd.
� 2. In afwijking van artikel 7.4.32, tweede lid, en behoudens andersluidende gebruiken, is, wanneer het contract onder bezwarende titel gesloten werd, de lastgever niet verplicht de lasthebber voor zijn gederfde winst te vergoeden.
```

### civil-code-book-7-act-2026 p-f5ecdc5b68a414fef17878d4 (cited by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-8ff3544b-03a4-4626-98eb-9021436c387b)

```text
Art. 7.4.40. Opzegging door de lasthebber
De lasthebber kan het contract te allen tijde opzeggen, tenzij de lastgeving in het gemeenschappelijk belang van beide partijen gesloten werd.
```

### civil-code-book-7-act-2026 p-5f51761d66138ac6b899f33d (cited by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-8ff3544b-03a4-4626-98eb-9021436c387b)

```text
Artikel 7.4.33, � 2, tweede lid, is van overeenkomstige toepassing.
```

### civil-code-book-7-act-2026 p-acddc37473d64840bb1dd084 (cited by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-8ff3544b-03a4-4626-98eb-9021436c387b)

```text
Art. 7.4.41. Aangelegenheid die geen uitstel gedoogt
In de gevallen bedoeld in de artikelen 7.4.37, 7.4.39 en 7.4.40 zet de lasthebber de opdracht verder indien de aangelegenheid geen uitstel gedoogt.
```

### civil-code-book-7-act-2026 p-4cdc47178680451d9fc5e420 (context by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd)

```text
Art. 7.4.42. Onwetendheid van de lasthebber en van derden
Wanneer de lasthebber geen kennis heeft van het tenietgaan van de lastgeving, wordt alles wat hij binnen de grenzen van zijn bevoegdheid doet, in zijn verhouding tot de lastgever als correct uitgevoerd beschouwd.
De staat van de lastgever bedoeld in artikel 488/1 of 488/2 van het oud Burgerlijk Wetboek kan niet worden tegengeworpen aan derden die met de lasthebber gehandeld hebben terwijl zij van die staat geen kennis hadden. Dit geldt onverminderd het verhaal van de lastgever op de lasthebber.
Afdeling 2. Bijzondere bepalingen voor de lastgeving die een onmiddellijke vertegenwoordigingsbevoegdheid verleent
```

### civil-code-book-7-act-2026 p-6c22875a1d9660681881618e (cited by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 7.4.1. Definitie
� 1. Het dienstencontract is een contract waarbij de opdrachtnemer zich ten aanzien van de opdrachtgever verbindt om een materi�le of intellectuele opdracht te verrichten, zonder dat de opdrachtnemer zich ten aanzien van de opdrachtgever in een ondergeschikt verband bevindt.
� 2. Het dienstencontract wordt onder bezwarende titel of ten kosteloze titel gesloten.
Bij een dienstencontract onder bezwarende titel kan de prijs bestaan in geld of een opdracht.
Wanneer de prijs bestaat in een opdracht, wordt iedere partij geacht opdrachtnemer te zijn voor de te verrichten opdracht en opdrachtgever voor de te ontvangen opdracht.
```

### civil-code-book-7-act-2026 p-d9a4fd07ad5bb25f733d1a68 (cited by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 7.4.2. Soorten dienstencontracten
Het lastgevingscontract is een dienstencontract dat hoofdzakelijk strekt tot verrichting door de opdrachtnemer van een rechtshandeling voor rekening van de opdrachtgever, ongeacht of de opdrachtnemer handelt in naam van deze opdrachtgever dan wel in eigen naam. De opdrachtnemer wordt in dergelijke gevallen ook lasthebber en de opdrachtgever ook lastgever genoemd.
Het bewaargevingscontract is een dienstencontract dat hoofdzakelijk strekt tot bewaring van een goed door de opdrachtnemer. De opdrachtnemer wordt in een dergelijk geval ook bewaarnemer en de opdrachtgever ook bewaargever genoemd.
In alle andere gevallen wordt het dienstencontract ook een aannemingscontract genoemd. In geval van aanneming van bouwwerken wordt de opdrachtnemer ook aannemer en de opdrachtgever ook bouwheer genoemd.
```

### civil-code-book-7-act-2026 p-1828c98c081b0c5167746da2 (cited by lk-82d18b17-1aa8-43ec-ba32-91f51e1d8bcd, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 7.4.3. Vermoeden van contract onder bezwarende titel
Wanneer de opdrachtnemer een onderneming is, wordt het dienstencontract, behoudens tegenbewijs, vermoed onder bezwarende titel te zijn gesloten.
```

### chamber-doc-56-0743-009 p-50a6e0a84fb957094bd57bc2 (context by lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd)

```text
Art. 7.4.4. Levenslange verbintenis Art. 7.4.4. Engagement à vie
Het dienstencontract dat voor de duur van het profes- Le contrat de service conclu pour la durée de la vie
sionele leven van de opdrachtnemer is gesloten, wordt professionnelle du prestataire est réputé conclu pour
geacht voor onbepaalde duur te zijn gesloten. une durée indéterminée.
Het eerste lid is niet van toepassing op vervoers- L’alinéa 1er ne s’applique pas aux contrats de transport
contracten die door het Belgisch Scheepvaartwetboek qui sont régis par le Code belge de la Navigation.
worden geregeld.
Ondertitel 2. Regels gemeenschappelijk aan diensten- Sous-titre 2. Règles communes aux contrats de service
contracten
Hoofdstuk 1. Wederzijdse verbintenissen van de partijen Chapitre 1er. Obligations réciproques des parties
```

### chamber-doc-56-0743-009 p-57a3fe8359c1eba3a389f1a3 (cited by lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd)

```text
Art. 7.4.5. Samenwerkingsverbintenis Art. 7.4.5. Obligation de collaboration
De opdrachtgever en de opdrachtnemer zijn, naar- Le client et le prestataire sont tenus de coopérer, selon
gelang de aard en strekking van het contract, met oog la nature et la portée du contrat, à la réalisation du service.
op de uitvoering van de opdracht tot wederzijdse sa-
menwerking verplicht.
In het bijzonder stelt de opdrachtgever de opdracht- En particulier, le client fournit au prestataire les ins-
nemer de instructies en inlichtingen, evenals de ver- tructions, informations, permis et autorisations que le
gunningen en machtigingen ter beschikking die de prestataire peut raisonnablement attendre du client et
opdrachtnemer redelijkerwijze kan verwachten van de qui sont nécessaires pour l’exécution du service.
opdrachtgever en die noodzakelijk zijn voor de uitvoering
van de opdracht.
Evenzo verschaft de opdrachtnemer de opdrachtgever De même, le prestataire fournit au client toutes les
alle inlichtingen over de uitvoering van de opdracht die informations relatives à l’exécution du service que le
de opdrachtgever redelijkerwijze kan verwachten. De op- client peut raisonnablement attendre. Le prestataire
drachtnemer verschaft de opdrachtgever de mogelijkheid permet au client de vérifier s’il exécute ses obligations
om na te gaan of hij de opdracht conform het contract conformément au contrat. Dans le respect de son indé-
uitvoert. Met inachtneming van zijn onafhankelijkheid pendance, le prestataire se conforme aux instructions
volgt de opdrachtnemer de instructies van de opdracht- du client visées à l’alinéa 2. Toutefois, si ces instructions
gever als bedoeld in het tweede lid. Niettemin kan de sont inappropriées ou manifestement déraisonnables,
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
```

### civil-code-book-7-act-2026 p-6f7e9b60c62cd93d9307a9e0 (context by lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-8ff3544b-03a4-4626-98eb-9021436c387b, lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 7.4.4. Levenslange verbintenis
Het dienstencontract dat voor de duur van het professionele leven van de opdrachtnemer is gesloten, wordt geacht voor onbepaalde duur te zijn gesloten.
Het eerste lid is niet van toepassing op vervoerscontracten die door het Belgisch Scheepvaartwetboek worden geregeld.
Ondertitel 2. Regels gemeenschappelijk aan dienstencontracten
Hoofdstuk 1. Wederzijdse verbintenissen van de partijen
```

### civil-code-book-7-act-2026 p-f2a58f89b983e77544412646 (context by lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd, lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 7.3.46. Ondercontract en overdracht
De ontlener gebruikt het goed persoonlijk.
De ontlener mag het goed niet in bruikleen geven of verhuren en evenmin de bruikleen overdragen.
Titel 4. Dienstencontract Ondertitel 1. Begrip
```

### civil-code-book-7-act-2026 p-d4bd5544126964801d5f883f (context by lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd)

```text
Art. 2. Boek 7 van het Burgerlijk Wetboek, ingevoerd bij artikel 2 van de wet van 13 april 2019 tot invoering van een Burgerlijk Wetboek en tot invoeging van boek 8 "Bewijs" in dat Wetboek, bevat de volgende bepalingen:
"Boek 7. Bijzondere contracten
Titel 1. Statuut
```

### civil-code-book-7-act-2026 p-70414726f4a206692e8b0835 (cited by lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd)

```text
Art. 7.1.1. Aanvullend recht
De bepalingen van dit boek zijn van aanvullend recht, tenzij uit de tekst of de draagwijdte ervan blijkt dat ze geheel of gedeeltelijk een karakter van dwingend recht of van openbare orde hebben.
Titel 2. Koop en ruil Ondertitel 1. Definities en toepassingsgebied
```

### civil-code-book-7-act-2026 p-f5f6d388fc964aef626430d9 (context by lk-95bc14fd-8105-4416-9e87-a894f7445613, lk-fe017448-86e0-43e9-9fa5-a4d784a37ddd)

```text
Art. 7.2.1. Koop
Koop is een contract waarbij de verkoper zich ertoe verbindt aan de koper de eigendom van een goed over te dragen tegen een prijs in geld.
De regels van de koop zijn van overeenkomstige toepassing op een contract dat een zakelijk gebruiksrecht vestigt tegen een prijs in geld.
```

### chamber-doc-56-0743-009 p-3bfa828d1ded45cf48625c44 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.30. Beroep op hulppersonen Art. 7.4.30. Recours aux auxiliaires
De opdrachtnemer kan voor de uitvoering van de op- Le prestataire peut s’adjoindre un auxiliaire pour
dracht beroep doen op een hulppersoon, tenzij de aard l’exécution du service, à moins que la nature ou la portée
of de strekking van de opdracht zich daar tegen verzet. du service s’y oppose.
```

### chamber-doc-56-0743-009 p-61c15f16c841707be71030c0 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.31. Rechtstreekse vordering van de hulpper- Art. 7.4.31. Action directe de l’auxiliaire contre le client
soon tegen de opdrachtgever
```

### chamber-doc-56-0743-009 p-6898e7498fc05e07a6eb5e87 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
§ 1. Indien de opdrachtnemer aan zijn hulppersoon § 1er. Si le prestataire ne paie pas les sommes qu’il
de contractueel verschuldigde sommen niet betaalt, doit à un auxiliaire en vertu du contrat, ce dernier dis-
beschikt de hulppersoon over een rechtstreekse vor- pose d’une action directe en paiement contre le client,
dering tegenover de opdrachtgever, ten belope van de correspondant aux services réalisés au profit de ce
prestaties verricht ten behoeve van de opdrachtgever. dernier. L’exercice de l’action directe suppose que le
De uitoefening van de rechtstreekse vordering vereist client demeure débiteur envers le prestataire à raison
dat de opdrachtgever schuldenaar is gebleven tegenover des services réalisés pour le client, et dont le prestataire
de opdrachtnemer omwille van prestaties geleverd voor a, en tout ou en partie, confié l’exécution à l’auxiliaire.
de opdrachtgever, en waarvan de opdrachtnemer de
uitvoering geheel of gedeeltelijk aan de hulppersoon
heeft toegekend.
De rechtstreekse vordering wordt op kennisgeving L’action directe s’exerce par notification. Elle est inef-
uitgeoefend. Zij is onwerkzaam wanneer zij de opdracht- ficace lorsqu’elle parvient au client après que l’action
gever bereikt nadat de vordering tot betaling van de en paiement du prestataire est devenue indisponible
opdrachtnemer onbeschikbaar is geworden door een par l’effet d’une saisie ou d’une situation de concours
beslag of een situatie van samenloop die het vermogen affectant le patrimoine du prestataire.
van de opdrachtnemer aantast.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
56 DOC 56 0743/009
Bij een keten van hulppersonen kan elke hulppersoon En cas de chaîne d’auxiliaires, l’action directe peut
```

### civil-code-book-7-act-2026 p-85b726e57decb73e71512963 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.30. Beroep op hulppersonen
De opdrachtnemer kan voor de uitvoering van de opdracht beroep doen op een hulppersoon, tenzij de aard of de strekking van de opdracht zich daar tegen verzet.
```

### civil-code-book-7-act-2026 p-dad6b47254772facee67ce58 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.31. Rechtstreekse vordering van de hulppersoon tegen de opdrachtgever
� 1. Indien de opdrachtnemer aan zijn hulppersoon de contractueel verschuldigde sommen niet betaalt, beschikt de hulppersoon over een rechtstreekse vordering tegenover de opdrachtgever, ten belope van de prestaties verricht ten behoeve van de opdrachtgever. De uitoefening van de rechtstreekse vordering vereist dat de opdrachtgever schuldenaar is gebleven tegenover de opdrachtnemer omwille van prestaties geleverd voor de opdrachtgever, en waarvan de opdrachtnemer de uitvoering geheel of gedeeltelijk aan de hulppersoon heeft toegekend.
De rechtstreekse vordering wordt op kennisgeving uitgeoefend. Zij is onwerkzaam wanneer zij de opdrachtgever bereikt nadat de vordering tot betaling van de opdrachtnemer onbeschikbaar is geworden door een beslag of een situatie van samenloop die het vermogen van de opdrachtnemer aantast.
Bij een keten van hulppersonen kan elke hulppersoon de rechtstreekse vordering tegen de opdrachtgever van zijn contractpartij uitoefenen.
� 2. De tegenstelbaarheid van de excepties die de opdrachtgever kan tegenwerpen, wordt geregeld door artikel 5.110.
� 3. Bij betwisting tussen de hulppersoon en de opdrachtnemer, kan de opdrachtgever het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de opdrachtnemer en de hulppersoon bij een financi�le instelling. De opdrachtgever is hiertoe verplicht indien de opdrachtnemer of de hulppersoon hierom schriftelijk verzoekt.
� 4. Elke beperking of uitsluiting van de rechtstreekse vordering van de hulppersoon tegen de opdrachtgever wordt voor niet-geschreven gehouden.
Hoofdstuk 5. Tenietgaan van het contract
```

### chamber-doc-56-0743-009 p-cfb12920c742acd915aba9df (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
artikel 5.110.
```

### chamber-doc-56-0743-009 p-72d9efadc9233822126f2a94 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
§ 3. Bij betwisting tussen de hulppersoon en de op- § 3. En cas de désaccord entre l’auxiliaire et le pres-
drachtnemer, kan de opdrachtgever het bedrag storten tataire, le client peut consigner les sommes dues à la
in de Deposito- en Consignatiekas of op een geblok- Caisse des dépôts et consignations ou sur un compte
keerde rekening op naam van de opdrachtnemer en de bloqué au nom du prestataire et de l’auxiliaire auprès
hulppersoon bij een financiële instelling. De opdracht- d’un établissement financier. Le client y est tenu si le
gever is hiertoe verplicht indien de opdrachtnemer of de prestataire ou l’auxiliaire l’y invite par écrit.
hulppersoon hierom schriftelijk verzoekt.
```

### chamber-doc-56-0743-009 p-4b3623672e50c81e25d88189 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
§ 4. Elke beperking of uitsluiting van de rechtstreekse § 4. Toute clause excluant ou limitant l’action directe
vordering van de hulppersoon tegen de opdrachtgever de l’auxiliaire contre le client est réputée non écrite.
wordt voor niet-geschreven gehouden.
Hoofdstuk 5. Tenietgaan van het contract Chapitre 5. Extinction du contrat
```

### civil-code-book-7-act-2026 p-e0aa97535dcff3ab9446455a (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
20� de artikelen 1719 tot 1728;
21� artikel 1728bis, ingevoegd bij de wet van 29 december 1983 en laatstelijk gewijzigd bij de wet van 13 april 1997;
22� artikel 1728ter, ingevoegd bij de wet van 29 december 1983;
23� artikel 1728quater, ingevoegd bij de wet van 29 december 1983;
24� artikel 1729;
25� artikel 1730, vervangen bij de wet van 29 december 1983 en gewijzigd bij de wet van 25 april 2007;
26� artikel 1731, vervangen bij de wet van 29 december 1983;
27� artikel 1732;
28� artikel 1733, vervangen bij de wet van 20 februari 1991;
29� artikel 1735;
30� artikel 1736, vervangen bij de wet van 20 februari 1991;
31� artikel 1737;
32� artikel 1738, vervangen bij de wet van 20 februari 1991;
33� artikel 1739;
34� artikel 1740, vervangen bij de wet van 20 februari 1991;
35� artikel 1741;
36� artikel 1742, gewijzigd bij de wet van 4 november 1969 en de wet van 20 februari 1991;
37� artikel 1743, gewijzigd bij de wet van 20 februari 1991;
38� artikel 1744;
39� artikel 1745, gewijzigd bij de wet van 20 februari 1991;
```

### civil-code-book-7-act-2026 p-d281bc665e87b0d940f4d2a4 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
40� artikel 1747;
41� artikel 1748, gewijzigd bij de wet van 7 maart 1929, de wet van 4 november 1969, en de wet van 20 februari 1991;
42� de artikelen 1749 tot 1752;
43� de artikel 1754 tot 1757;
44� artikel 1758, gewijzigd bij de wet van 20 februari 1991;
45� artikel 1760;
46� artikel 1762bis, ingevoegd bij de wet van 30 mei 1931;
47� de artikelen 1779 en 1780;
48� de artikelen 1787 tot 1797;
49� artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;
50� artikel 1799;
51� de artikelen 1874 tot 1891;
52� artikel 1894;
53� de artikelen 1914 tot 1922;
54� artikel 1923, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
55� artikel 1924, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
56� de artikelen 1925 tot 1938;
57� artikel 1939, gewijzigd bij de wet van 15 december 1949;
58� artikel 1940, vervangen bij de wet van 13 februari 2003;
59� artikel 1941, gewijzigd bij de wet van 13 februari 2003;
```

### civil-code-book-7-act-2026 p-2c26db7cc75caf9bf69ed9e2 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
60� de artikelen 1942 tot 1949;
61� artikel 1950, gewijzigd bij de wetten van 20 maart 1948 en 10 december 1990 en het koninklijk besluit van 20 juli 2000;
62� artikel 1951;
63� de artikelen 1952 tot 1954, vervangen bij de wet van 4 juli 1972;
64� de artikelen 1954bis tot 1954quater, ingevoegd bij de wet van 4 juli 1972;
65� de artikelen 1955 tot 1963;
66� artikel 1964, gewijzigd bij de wet van 8 mei 2019;
67� artikel 1965;
68� artikel 1966, gewijzigd bij de wet van 10 januari 2010;
69� de artikelen 1967 tot 1981;
70� de artikelen 1983 en 1984;
71� artikel 1984bis, ingevoegd bij de wet van 15 mei 2024;
72� de artikelen 1985 tot 1989;
73� artikel 1990, vervangen bij de wet van 14 juli 1976;
74� de artikelen 1991 tot 2002;
75� artikel 2003, gewijzigd bij de wet van 15 december 1949, de wet van 17 maart 2013, de wet van 25 april 2014 en de wet van 21 december 2018;
76� artikel 2004;
77� artikel 2005, gewijzigd bij de wet van 25 april 2014;
78� de artikelen 2006 tot 2010;
79� artikel 2044;
```

### civil-code-1804-contracts-part p-419ba592eec096904c29839f (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 1797. De aannemer is aansprakelijk voor de daad van de personen die hij bezigt.
```

### civil-code-1804-contracts-part p-e07a3ea7381e92db5fabd7bf (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 1798. <W 19-02-1990, art. 2> Metselaars, timmerlieden, arbeiders, vaklui en onderaannemers gebezigd bij het oprichten van een gebouw of voor andere werken die bij aanneming zijn uitgevoerd, hebben tegen de bouwheer een rechtstreekse vordering ten belope van hetgeen deze aan de aannemer verschuldigd is op het ogenblik dat hun rechtsvordering word ingesteld.
De onderaannemer wordt als aannemer en de aannemer als bouwheer beschouwd ten opzichte van de eigen onderaannemers van de eerstgenoemde.
[1 In geval van betwisting tussen de onderaannemer en de aannemer, kan de bouwheer het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de aannemer en onderaannemer bij een financi�le instelling. De bouwheer is hiertoe verplicht indien hij hiertoe schriftelijk wordt verzocht door de hoofdaannemer of de onderaannemer.]1
----------
(1)<W 2013-07-11/19, art. 90, 019; Inwerkingtreding : 01-01-2017, datum vervangen in 01-01-2018 bij W 2016-12-25/12, art. 36, Inwerkingtreding : 01-01-2018 !!!>
```

### civil-code-1804-contracts-part p-2b42c15a403f32801af28f23 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 1799. Metselaars, timmerlieden, slotenmakers en andere werklieden die rechtstreeks werken aannemen tegen vaste prijs, zijn gehouden aan de regels in deze afdeling voorgeschreven : zij zijn aannemers voor het werk dat zij uitvoeren.
HOOFDSTUK IV. - VEEPACHT.
AFDELING I. - ALGEMENE BEPALINGEN.
```

### chamber-doc-56-0743-009 p-82b9200c4b6e927a7e1dbdf4 (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
de rechtstreekse vordering tegen de opdrachtgever van être exercée par tout auxiliaire contre le client de son
zijn contractpartij uitoefenen. cocontractant.
```

### chamber-doc-56-0743-009 p-a60dcc83d699be749fa9aa3c (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
§ 2. De tegenstelbaarheid van de excepties die de § 2. L’opposabilité des exceptions que peut soulever
opdrachtgever kan tegenwerpen, wordt geregeld door le client, est réglée conformément à l’article 5.110.
```

### chamber-doc-56-0743-009 p-f6f1994593fe0e03b25e25c2 (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.32. Opzegging door de opdrachtgever Art. 7.4.32. Résiliation par le client
De opdrachtgever kan het contract van bepaalde duur Le client peut résilier le contrat à durée déterminée
te allen tijde opzeggen. à tout moment.
Als de opdrachtgever een dergelijk contract onder Lorsque le client résilie un tel contrat à titre onéreux, il
bezwarende titel opzegt, vergoedt hij de opdrachtnemer indemnise le prestataire de toutes ses dépenses, de ses
voor de al door hem gedane uitgaven, voor zijn verliezen, pertes, des prestations déjà effectuées et, sauf usages
voor de al geleverde prestaties en, behoudens ander- contraires, de son manque à gagner.
sluidende gebruiken, voor zijn gederfde winst.
Als de opdrachtgever een dergelijk contract ten koste- Lorsque le client résilie un tel contrat à titre gratuit, il
loze titel opzegt, vergoedt hij de opdrachtnemer voor alle indemnise le prestataire de toutes ses dépenses, pertes
uitgaven, verliezen en kosten als bedoeld in artikel 7.4.7. et frais visés à l’article 7.4.7.
Dit artikel is niet van toepassing wanneer de prijs van Le présent article ne s’applique pas lorsque le prix
een dienstencontract bestaat in een opdracht. du contrat de service consiste en un service.
```

### civil-code-book-7-act-2026 p-40708305c0ff4a439c14c3e3 (context by lk-fedd0073-87dd-4a1f-a76e-62fdf0d9993e)

```text
Art. 7.4.14. Definitie
De verbintenis tot conforme uitvoering en levering van de opdracht omvat zowel:
1� de conforme uitvoering van de opdracht; als
2� de levering van de opdracht aan de opdrachtgever.
De verbintenis tot conforme uitvoering en levering slaat ook op de accessoria van de opdracht.
Onderafdeling 2. Conformiteit
```

