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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-fd221473-003b-4b93-94df-b2f41cba2335

- inputSha256: `d236280684ed07a70215cea384cdb066e43c5db1eb55ef1ad63da46a7e6e530e`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-b9c7ba80daa455162db6f616 (context), social-penal-code-2010/p-35cc91203df1c3730eb7aa5e (cited), social-penal-code-2010/p-b712e8e9e4a96f5b9cedcbad (cited), social-penal-code-2010/p-c5b65155fefc4b90e60de39b (cited), social-penal-code-2010/p-fba491291268853f372377d1 (cited), social-penal-code-2010/p-833bfbf2ee87a691ff9d4faf (cited), social-penal-code-2010/p-fb94f78a464022bd32754c20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd221473-003b-4b93-94df-b2f41cba2335","kind":"exception","title":"Social Penal Code, art. 100/14: the right to information can be postponed, limited or excluded during social inspections","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-35cc91203df1c3730eb7aa5e","quote":"om de doelstellingen van algemeen belang van\nde sociale zekerheid te waarborgen, en voor zover artikel 14, § 5, d), in het specifieke geval niet kan worden\ningeroepen, kan het recht op informatie worden uitgesteld, beperkt of uitgesloten"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-35cc91203df1c3730eb7aa5e","quote":"De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de\nopvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de\nprocedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een\ncontrole of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door\nde voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het\nonderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van\npersonen dreigt te schenden."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"§ 3. Bij ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie bedoeld in § 2,\nderde lid, bevestigt de functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke de\nontvangst hiervan."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of\njuridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de\nGegevensbeschermingsautoriteit."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over\nde mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te\nstellen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene\npas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in\nvoorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de\nrechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de\nbevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de\nbetrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het\nonderzoek.]1"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op gegevens die los staan van het voorwerp van\nhet onderzoek dat of van de controle die de weigering of beperking van informatie rechtvaardigt."},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"kan achterwege worden gelaten wanneer de verstrekking daarvan één van de"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere\nweigering of beperking van informatie, alsook over de redenen voor deze weigering of beperking."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"kan die termijn indien nodig met nog eens twee maanden worden verlengd. De\nverwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van\ndeze verlenging en van de redenen van het uitstel."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke de artikelen 13\nen 14 van de algemene verordening gegevensbescherming niet van toepassing zijn, mag niet meer bedragen\ndan één jaar vanaf de ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie\nmet toepassing van deze artikelen 13 en 14."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"(1)<Ingevoegd bij W 2018-09-05/01, art. 61, 030; Inwerkingtreding : 10-09-2018>"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"(2)<W 2023-05-13/17, art. 33, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-b712e8e9e4a96f5b9cedcbad","quote":"met een maximale bewaartermijn die [2 vijf jaar]2\nna de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen\ndie voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag\noverschrijden."}],"actor":{"text":"The social inspection services and the other services listed in § 1, as controllers of the personal data.","evidenceIds":["e1"]},"action":{"text":"May postpone, limit or exclude the right to information of arts. 13 and 14 of the General Data Protection Regulation, to safeguard the general-interest objectives of social security.","evidenceIds":["e1"]},"conditions":[{"text":"The processing serves the preparation, organisation, management and follow-up of investigations by these services, including procedures for an administrative fine or sanction.","evidenceIds":["e2"]},{"text":"This is possible only insofar as art. 14(5)(d) of that Regulation cannot be invoked in the specific case.","evidenceIds":["e1"]},{"text":"The derogation applies while the person is under control or investigation or related preparatory work, and while the listed services handle the documents to bring proceedings.","evidenceIds":["e3"]},{"text":"It applies only insofar as using the right would harm the control, the investigation or the preparatory work, or threatens to breach the secrecy of the criminal investigation or the safety of persons.","evidenceIds":["e4"]},{"text":"The data protection officer of the controller confirms receipt of the request, gives the factual or legal reasons, keeps them available for the Data Protection Authority, and informs the person of the possibility of a complaint to that Authority and an appeal to a court.","evidenceIds":["e5","e6","e7"]},{"text":"The exception is lifted at once after the control or investigation is closed, except in the two cases of transfer below.","evidenceIds":["e8"]},{"text":"If the file goes to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended and, where applicable, after the service for administrative fines has decided. Information gathered on the instructions of the judicial authorities may be disclosed only with their express authorisation.","evidenceIds":["e9","e10"]},{"text":"If the file goes to the administration or institution that decides on the findings, the rights are restored only after that decision.","evidenceIds":["e11"]}],"exceptions":[{"text":"The derogation does not cover data unrelated to the subject of the investigation or control that justifies it.","evidenceIds":["e12"]},{"text":"The information about a refusal or limitation may be omitted if giving it would undermine one of the objectives named in § 1, second paragraph.","evidenceIds":["e13"]}],"timing":[{"text":"The data protection officer informs the person in writing of a refusal or limitation and its reasons, without delay and at the latest one month after receipt of the request. That period can be extended by two months where needed; the controller informs the person of the extension and its reasons within one month after receipt.","evidenceIds":["e14","e15"]},{"text":"The preparatory work during which the right is not applied may last at most one year from receipt of the request. This limit is stated for the preparatory work only.","evidenceIds":["e16"]},{"text":"Inserted from 10 September 2018 and amended from 22 June 2023 according to the publisher.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Data resulting from the derogation are kept no longer than necessary and at most five years after the final end of the proceedings and appeals. Exceptions apply to archiving, research and statistics.","evidenceIds":["e19"]}],"limitations":["Art. 23 of the General Data Protection Regulation sets its own requirements for such restrictions, including necessity and proportionality. They were not examined for this record, and whether a restriction is justified in a given case is UNKNOWN.","These rules apply to the inspection services as controllers. They do not allow an employer to refuse a request of a worker.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","Split on 23 December 2026 from lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b; this record states only the right to information (art. 100/14).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b","evidenceIds":["e1"],"note":"Atomic successor: the right to information (art. 100/14)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-22","evidenceIds":["e18"],"note":"Start of the current wording of art. 100/14 of the Social Penal Code, amended by art. 33 of the Act of 13 May 2023, according to Justel; the five-year limit for keeping data is part of that change. The article itself was inserted on 10 September 2018, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e76496f-de19-4f4b-acdc-c935174bee28

- inputSha256: `8cd1509a98555dc1db78b0ff000f5ab3f1f339f5c3db987ecfa2947ce7c6ef25`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-bbb69e75b577cf817e218838 (context), subcontracting-act-2024-05-15/p-4722bc9e6b2f524601f93cf3 (cited), subcontracting-act-2024-05-15/p-d64edfa2ade53bb4e79c7b3e (context), subcontracting-act-2024-05-15/p-28bc6f05dfd707bb94454d4e (context), subcontracting-act-2024-05-15/p-f78d2c0b224c1d9e18ad40aa (cited), subcontracting-act-2024-05-15/p-757be9122a2eab342a99f905 (context), subcontracting-act-2024-05-15/p-83312a361b1e2f8ad0bd73f2 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (cited), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (context), social-penal-code-2010/p-3f91a00b79a77682a359f6b3 (context), social-penal-code-2010/p-e883483edb6eb643587bd161 (cited), social-penal-code-2010/p-ccdc2aa03a0518de161c4b2a (context), social-penal-code-2010/p-d5a23f2f5a12f32e12046dec (context), social-penal-code-2010/p-90ffbba0fe38bf8907e94c54 (cited), social-penal-code-2010/p-ea0f0eb783e909530305d0ec (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (context), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (cited), social-penal-code-aggravation-act-2025-12-19/p-c7e74f3d3396a58fd38e10ba (cited), social-penal-code-aggravation-act-2025-12-19/p-4315560480c8009f60e612e6 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), social-penal-code-aggravation-act-2025-12-19/p-f41f154089c7bf345ae6da53 (cited), social-penal-code-aggravation-act-2025-12-19/p-4cfb67e6bb82fa35a83e2074 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-65989a59939d1de13f6ad522 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-2e873974efe8855fd120b41e (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-2f7adcd0581e6f766e6f14a8 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-66ab865915387b11676fb31b (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-d44bdc0dbcbcfecbcbc1df3f (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e76496f-de19-4f4b-acdc-c935174bee28","kind":"obligation","title":"Social Penal Code arts. 110/1 and 115/1, first paragraph: the criminal judge and the administration imposing an administrative fine must take into account, as an aggravating factor, that a level-4 infringement was committed knowingly and willingly ('opzettelijk', intentionally, from 1 September 2026), unless that fact already raised the sanction to level 4 (from 1 February 2026)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4722bc9e6b2f524601f93cf3","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij wetens en willens gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-f78d2c0b224c1d9e18ad40aa","quote":"een verzwarende factor uit die de bevoegde administratie in overweging moet nemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-ab1e96fbc332781c662c3cca","quote":"Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"opzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"opzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e15","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-44dbff1e5c209965abbb82c7","quote":"Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:"},{"id":"e16","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-c7e74f3d3396a58fd38e10ba","quote":"Art. 4. Artikel 115/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:"},{"id":"e17","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Publicatie: 30 december 2025"},{"id":"e18","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-f41f154089c7bf345ae6da53","quote":"Art. 6. Deze wet treedt in werking op de eerste dag van de maand na afloop van een termijn van tien dagen te rekenen van de dag volgend op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e19","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(3)<W 2026-03-16/16, art. 31, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e21","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(3)<W 2026-03-16/16, art. 33, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e22","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-2e873974efe8855fd120b41e","quote":"Art. 31. In artikel 110/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024 en gewijzigd bij de wet van 19 december 2025, worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."},{"id":"e23","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-66ab865915387b11676fb31b","quote":"Art. 33. In artikel 115/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024 en gewijzigd bij de wet van 19 december 2025, worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."},{"id":"e24","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34"},{"id":"e25","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e27","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"The criminal judge (art. 110/1) and the competent administration imposing an administrative fine (art. 115/1).","evidenceIds":["e1","e2","e5","e6"]},"action":{"text":"Must take into account, as an aggravating factor, that an infringement punished with a level-4 sanction was committed knowingly and willingly (from 1 September 2026: 'opzettelijk', intentionally), when choosing the sanction or the amount of the administrative fine of the level-4 sanction.","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"Only for infringements punished with a level-4 sanction; for example the ban on subcontracting the whole contract (art. 184/1/5, inserted by art. 178 of the same Act of 15 May 2024).","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Since the Act of 19 December 2025 (from 1 February 2026), the preceding paragraphs of each article do not apply to infringements for which the fact that they were committed knowingly and willingly was already taken into account as an aggravating element to raise the sanction from a lower level to level 4.","evidenceIds":["e7","e8","e9","e10","e13","e14"]}],"timing":[{"text":"Both articles were inserted by the Act of 15 May 2024 (arts. 52 and 56), in force from 1 July 2024 according to the Justel footnotes.","evidenceIds":["e11","e12"]},{"text":"The exception was added by arts. 3 and 4 of the Act of 19 December 2025, published 30 December 2025; its art. 6 sets entry into force on the first day of the month after ten days from the day after publication, which gives 1 February 2026.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19"]},{"text":"'Opzettelijk' replaces 'wetens en willens' under arts. 31 and 33 of the Act of 16 March 2026, which its art. 64 brings into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force; those Acts, as amended, set 1 September 2026 (art. 38 and art. 119). Whether the words also changed in the exception paragraph is unsettled (see limitations).","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27"]}],"limitations":["Research package of lk-6890bb75-0889-4020-958f-b45d3035f6e9; passages p-4722bc9e6b2f524601f93cf3, p-f78d2c0b224c1d9e18ad40aa, p-ab1e96fbc332781c662c3cca, p-e883483edb6eb643587bd161, p-90ffbba0fe38bf8907e94c54 and the amending Acts' passages.","Sources: the amending Act of 15 May 2024 as archived from Justel; the Justel consolidated Dutch text of the Social Penal Code (amendments published up to 1 June 2026 processed, PDF dated 10 September 2026); the Act of 19 December 2025; the Official Gazette text of the Act of 16 March 2026 (arts. 21, 31, 33, 64); the Acts of 29 February 2024 introducing Books I and II of the Criminal Code. Dates of the 2024 insertion come from Justel footnotes and were not checked against the Gazette; the French text and amendments after the consolidation were not read.","Wording of the exception paragraph: arts. 31 and 33 of the Act of 16 March 2026 replace 'wetens en willens' by 'opzettelijk' in arts. 110/1 and 115/1 without saying 'telkens' (each time); the consolidated code still reads 'wetens en willens' in the 2025 exception paragraph, so whether that paragraph changed too is not settled by the texts read. How the 1 September 2026 change applies to offences committed earlier was not researched.","The fine floors of half the level-4 maximum added to the same articles from 1 February 2026 are a separate rule recorded in lk-b34a8f94-b021-48b9-94d3-96c0f2f93230. Overlaps lk-9635572e-12a1-4bf8-bc25-4dc94c96966e, which reads the same two articles from the consolidated code; a merge was not made because that record is not assigned to this improvement.","LR5 improvement 2026-12-16: split from lk-6890bb75-0889-4020-958f-b45d3035f6e9 after a blind Opus review (run-lr5-opus-w13-fe9d-b) found it joined the aggravating-factor duty, the fine floors, the art. 101 ranges and the surcharge decimes; this record keeps the aggravating-factor duty with its 2025 exception and the 2026 wording change.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6890bb75-0889-4020-958f-b45d3035f6e9","evidenceIds":["e1","e2","e4","e5","e6"],"note":"Atomic successor holding the aggravating-factor duty of arts. 110/1 and 115/1, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e22","e23","e24","e25","e26","e27"],"note":"Start of the latest wording the record states: 'opzettelijk' in arts. 110/1 and 115/1 of the Social Penal Code (arts. 31 and 33 of the Act of 16 March 2026). Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The aggravating factor itself applies since 1 July 2024 with the words 'wetens en willens', and the exception since 1 February 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0

- inputSha256: `e4cb390194613049fd23abbc88b68edf74300938a8eebc964423cffd60872640`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-a71f82bd3849de776a360dda (context), unemployment-ministerial-decree-1991/p-b98241ff51f7bb12884055a5 (cited), unemployment-ministerial-decree-1991/p-ad94885eadd790de933548ef (context), unemployment-royal-decree-1991/p-84d1dd5a1ed0dfc0fe0f572e (context), unemployment-royal-decree-1991/p-23a1eafc9d2c02dcd0e8482a (cited), unemployment-royal-decree-1991/p-1fafe2f78a23b33d5b92142d (cited), unemployment-royal-decree-1991/p-0d7a28815f6213382ef475ef (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-295a6f0470d923c044599f68 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0","kind":"obligation","title":"Unemployed worker completes and signs the paper control card and hands it over at the earliest at the end of the month (ministerial decree of 26 November 1991, art. 41)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-b98241ff51f7bb12884055a5","quote":"De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De volledig werkloze die opteert voor deze elektronische techniek, dient deze keuze elektronisch via de daartoe door de Rijksdienst ter beschikking gestelde toepassing te bevestigen. Door deze keuze kunnen de verplichtingen bedoeld in artikel 71, eerste lid, enkel nog elektronisch worden voldaan."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-b98241ff51f7bb12884055a5","quote":"De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-1fafe2f78a23b33d5b92142d","quote":"(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e6","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:"},{"id":"e7","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De invoer van gegevens via de elektronische toepassing bedoeld in dit artikel wordt voor de toepassing van dit besluit gelijkgesteld met de vermelding van gegevens op de controlekaart."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De werkloze voldoet aan de verplichting van artikel 71, eerste lid, 6°, door een elektronische bevestiging, ten vroegste de voorlaatste werkdag van de maand waarvoor de bevestiging wordt verricht."},{"id":"e10","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ce4dbde25e4ffa6388fe6d64","quote":"Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven."}],"actor":{"text":"An unemployed worker who uses a paper control card.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Completes the card in accordance with the instructions of the National Employment Office, signs it and hands it to the payment institution.","evidenceIds":["e4"]},"conditions":[{"text":"States their identity and the month on the card, unless the payment institution or the employer has already filled these in.","evidenceIds":["e1"]}],"exceptions":[{"text":"Since 1 January 2025 a temporarily unemployed worker who claims benefits under arts. 106, 107 or 108 of the royal decree must meet the obligations of art. 71 through an electronic application (art. 71ter, § 4). Until 30 June 2025 paper use remained possible on conditions; the Minister could move that date to 31 December 2025 at the latest.","evidenceIds":["e2","e5","e6","e7"]},{"text":"A fully unemployed person who chose the electronic application meets the obligations of art. 71 only electronically (art. 71ter, § 1). Entries in the application count as entries on the control card, and confirmation is possible from the penultimate working day of the month, with exceptions (§ 2).","evidenceIds":["e3","e8","e9"]},{"text":"The royal decree of 9 July 2024 does not apply to employers and workers under the joint committee for sheltered workshops, social workshops and tailored-work companies.","evidenceIds":["e10"]}],"timing":[{"text":"Identity and month: at the latest on the first effective day of unemployment of the month.","evidenceIds":["e1"]},{"text":"Handing over the card: at the earliest at the end of the month. The article sets no final date.","evidenceIds":["e4"]}],"limitations":["Ministerial decree of 26 November 1991, read in the archived Justel consolidation updated to 23 October 2026. The Gazette text, later amendments and the transitional rules of the Act of 18 July 2025 were not checked.","For a temporarily unemployed construction worker the electronic application, not this article, is the starting point since 1 January 2025. Whether the Minister moved the transitional date of 30 June 2025 was not found and stays UNKNOWN.","Art. 40 leaves the model and content of the card to the National Employment Office; its instructions were not read.","The duty rests on the worker.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5"],"note":"The latest part used is art. 71ter of the royal decree of 25 November 1991, changed by art. 2 of the royal decree of 9 July 2024 according to the Justel footnote. Art. 41 of the ministerial decree of 26 November 1991 is older (15 December 2005), but the exceptions in the record start on this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe69c734-cfe8-414c-8b1e-836d986c038c

- inputSha256: `43bb9ffce52050984211200e5de7110abc5543b71ff28a1145b1135ee4c248f5`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-05496d590511a6486a63bd8d (context), unemployment-ministerial-decree-1991/p-dd5bfa3ae394f4a5c55fe2fc (cited), unemployment-ministerial-decree-1991/p-a71f82bd3849de776a360dda (context), regulation-883-2004/p-03977fbbe2e325369a91e424 (context), regulation-883-2004/p-ac15830d76dc2fd49eb069c9 (cited), regulation-883-2004/p-798648cdda0877be132ed77a (context), regulation-883-2004-consolidated-2026-11-01/p-2cf2482d629f14c8a03f0672 (context), regulation-883-2004-consolidated-2026-11-01/p-cdea923da86d7c383b886656 (cited), regulation-883-2004-consolidated-2026-11-01/p-814327f6fc93b5436c68da56 (context), regulation-883-2004/p-06f6f4e7c6fcd6fcdf1585e4 (context), regulation-883-2004/p-982b17d48e7c0eaa396f3d53 (cited), regulation-883-2004/p-dd1dc295ae6c1ddbd42b21de (context), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe69c734-cfe8-414c-8b1e-836d986c038c","kind":"exception","title":"Frontier worker living abroad who is temporarily unemployed in Belgium may receive benefits despite foreign residence","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dd5bfa3ae394f4a5c55fe2fc","quote":"verblijft kan uitkeringen genieten :"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dd5bfa3ae394f4a5c55fe2fc","quote":"indien hij een grensarbeider is, woonachtig in het buitenland, die in België tijdelijk werkloos wordt gesteld;"},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-ac15830d76dc2fd49eb069c9","quote":"verstaan eenieder die werkzaamheden al dan niet in loondienst verricht in een lidstaat maar die woont in een andere lidstaat, waarnaar hij in beginsel dagelijks of ten minste eenmaal per week terugkeert;"},{"id":"e4","sourceId":"regulation-883-2004-consolidated-2026-11-01","passageId":"p-cdea923da86d7c383b886656","quote":"verstaan eenieder die werkzaamheden al dan niet in loondienst verricht in een lidstaat maar die woont in een andere lidstaat, waarnaar hij in beginsel dagelijks of ten minste eenmaal per week terugkeert;"},{"id":"e5","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, moet zich ter beschikking van zijn werkgever of van de arbeidsvoorzieningsdiensten van de bevoegde lidstaat stellen."},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Hij heeft recht op uitkering volgens de wetgeving van de bevoegde lidstaat alsof hij in die lidstaat woonde."},{"id":"e7","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e8","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."}],"actor":{"text":"A frontier worker residing abroad who is placed in temporary unemployment in Belgium.","evidenceIds":["e2"]},"action":{"text":"May receive unemployment benefits although not effectively residing in Belgium.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The worker is a frontier worker (grensarbeider), lives abroad and is temporarily unemployed by a Belgian employer.","evidenceIds":["e2"]},{"text":"EU coordination (Regulation 883/2004): a frontier worker is anyone who works, employed or self-employed, in one Member State and lives in another, to which he returns as a rule daily or at least once a week (art. 1(f), same wording in the consolidations of 31 July 2019 and 1 November 2026). Under art. 65(1) in the wording that applies until the new art. 65 becomes applicable on 2 November 2028, a partially or intermittently unemployed person who lived in another Member State during the last activity makes himself available to the employer or the employment services of the competent State and receives benefits under that State's law as if he lived there.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","Frontier-worker definition and the EU rule for partial unemployment are now quoted from Regulation 883/2004 (consolidation of 31 July 2019, regulation-883-2004; art. 1(f) also in the consolidation of 1 November 2026). That Belgian temporary unemployment is 'partial or intermittent' unemployment in the sense of art. 65(1), and that Belgium is then the competent State, is a reading not stated in the texts read; how the residence condition of the royal decree of 25 November 1991 applies was not verified. The consolidation of 1 November 2026 prints a new art. 65 from Regulation (EU) 2026/2359 that applies only from 2 November 2028; it was not analysed. EUR-Lex consolidations are information only.","Relevant to construction companies employing cross-border workers; Flie should not infer entitlement.","Follow-up 2026-12-10: the limitation that Regulation 883/2004 was not verified is partly resolved: art. 1(f) and art. 65(1) are read and recorded (legislation, directly applicable). Still open: whether Belgian temporary unemployment falls under art. 65(1), changes between 31 July 2019 and 1 November 2026 other than Regulation 2026/2359 (the 2026 consolidation's art. 1(f) is unchanged), and the art. 65 that applies from 2 November 2028.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines.","Fable review 2026-12-10: the 2026 consolidation makes the new art. 65 applicable from 2 November 2028 (art. 87 as printed there), so the current wording applies up to the day before; the condition said 'until 2 November 2028' and now says so exactly. A process remark ('Review reset to null') was removed. Claims otherwise unchanged.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-ministerial-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e7","e8"],"note":"Regulation (EC) No 883/2004 applies from the day its implementing regulation enters into force (art. 91); Regulation (EC) No 987/2009 entered into force on 1 May 2010 (art. 97). That is the latest part used. Art. 39, 3°, of the ministerial decree of 26 November 1991 shows no amendment mark, and that decree is in force since 1 June 1992."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. Art. 65(1) of Regulation (EC) No 883/2004 gets a new wording from 2 November 2028 (Regulation (EU) 2026/2359)."},"verifiedOn":"2026-12-24"}}
```

## lk-08b87e97-1139-4707-9ede-712c2b710ef2

- inputSha256: `01ec4685759e6d738fb09133957ae7ecce03e789e741dcfd185524a81cb80fde`
- dependencyDigests: `{"lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2": "b694ba39048ab35dce2d3e684adb23702b06390c20035a266fb1e792068e8cee"}`
- passages: unemployment-royal-decree-1991/p-305e02c08e7859900753da55 (context), unemployment-royal-decree-1991/p-03dbadce8be447883e897db5 (cited), unemployment-royal-decree-1991/p-a6693f2deeef8759c1b2279f (cited), unemployment-royal-decree-1991/p-cc1579940108b1871925fa79 (context), rva-temporary-unemployment-wage-ceiling-t66/p-a42cb8f40f594f94bb255e67 (context), rva-temporary-unemployment-wage-ceiling-t66/p-77a5d4c15cc277916d26ea88 (cited), rva-temporary-unemployment-wage-ceiling-t66/p-0a11205bdfa64dbc42859f72 (context), rva-temporary-unemployment-amounts/p-d75d86872dc8a23300fe5ee7 (context), rva-temporary-unemployment-amounts/p-00019d76a3ae26aff251f2b4 (cited), rva-temporary-unemployment-amounts/p-7518340920dceadfa8762f88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08b87e97-1139-4707-9ede-712c2b710ef2","kind":"financial","title":"Temporary-unemployment daily benefit is not graded by family category or unemployment duration: art. 114, § 6, sets it by a percentage tied only to the suspension ground and ceiling C, whereas § 3 grades full-unemployment benefit by family category and duration (royal decree of 25 November 1991, wording from 1 March 2026; RVA T66 guidance); the rates themselves are held in lk-f51fb8cb","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"Het dagbedrag van de werkloosheidsuitkering van de tijdelijk werkloze wordt vastgesteld op:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"65 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van overmacht in de zin van artikel 26 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"60 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van een andere reden."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"De in deze paragraaf bedoelde uitkering wordt vastgesteld rekening houdend met het in artikel 111 bedoelde grensbedrag C."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"wordt het dagbedrag van de werkloosheidsuitkering van de volledig werkloze vastgesteld in functie van een percentage van het gemiddeld dagloon, de gezinscategorie waartoe de werkloze behoort, bedoeld in artikel 110, het toepasselijke grensbedrag, bedoeld in artikel 111, en de werkloosheidsduur."},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"Voor de werknemer die de inkomensgarantie-uitkering geniet en tijdelijk werkloos wordt gesteld, is het dagbedrag van de werkloosheidsuitkering gelijk aan het bedrag van de referte-uitkering vastgesteld krachtens artikel 131bis"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"vijfde lid, gedeeld door 26."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"stemt het dagbedrag van de werkloosheidsuitkering voor de leerling overeen met het bedrag bepaald in artikel 124, eerste lid, voor de werknemer die jonger is dan 18 jaar, wanneer de uitvoering van de leerovereenkomst tijdelijk geheel of gedeeltelijk wordt geschorst."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"Artikel 115 is niet van toepassing op deze bedragen."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-a6693f2deeef8759c1b2279f","quote":"(1)<W 2025-07-18/06, art. 169, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e11","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-77a5d4c15cc277916d26ea88","quote":"A partir du 01.01.2024, vous percevez :"},{"id":"e12","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-77a5d4c15cc277916d26ea88","quote":"pour toutes les formes de chômage temporaire (excepté le chômage temporaire pour force majeure), 60 % de votre rémunération (éventuellement plafonnée);"},{"id":"e13","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-77a5d4c15cc277916d26ea88","quote":"en cas de chômage temporaire pour force majeure, 65 % de votre rémunération (éventuellement plafonnée)."},{"id":"e14","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-77a5d4c15cc277916d26ea88","quote":"Ces montants sont octroyés quelle que soit votre situation familiale."},{"id":"e15","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-77a5d4c15cc277916d26ea88","quote":"les allocations en cas de chômage temporaire ne diminuent pas."},{"id":"e16","sourceId":"rva-temporary-unemployment-amounts","passageId":"p-00019d76a3ae26aff251f2b4","quote":"65% overmacht 60% andere"},{"id":"e17","sourceId":"rva-temporary-unemployment-amounts","passageId":"p-00019d76a3ae26aff251f2b4","quote":"Bedragen geldig vanaf 01.09.2026"}],"actor":{"text":"A temporarily unemployed worker receiving unemployment benefits; the benefit is set by the RVA and paid by the payment institution.","evidenceIds":["e1"]},"action":{"text":"Legislation (art. 114, wording in force from 1 March 2026): the benefit of a fully unemployed worker is set by a percentage of the average daily wage, the family category of art. 110, the applicable ceiling of art. 111 and the duration of unemployment (§ 3), whereas the daily benefit of a temporarily unemployed worker is set by a percentage of the average daily wage that depends only on the suspension ground, taking ceiling C of art. 111 into account (§ 6). § 6 uses neither the family category nor the duration, so the temporary-unemployment percentage does not change with the family situation and does not decrease over time. Guidance (RVA leaflet T66 and amounts page, not law) says the same: the amounts are granted whatever the family situation and do not decrease. The two rates (65% force majeure, 60% another reason) and the art. 115 minimums are stated in lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2.","evidenceIds":["e1","e2","e3","e4","e5","e12","e13","e14","e15","e16"]},"exceptions":[{"text":"Legislation (art. 114, § 6, third paragraph, and § 7): a worker receiving the income-guarantee allowance and an apprentice whose apprenticeship contract is suspended do not receive the percentage of § 6 but a fixed amount (the reference allowance of art. 131bis, § 2bis, divided by 26; the art. 124 amount for a worker under 18). These two amounts are stated in lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2 and are outside this record's comparison; art. 115 does not apply to the amounts of § 7.","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"Art. 114 in its present wording was introduced by art. 169 of the Act of 18 July 2025, in force 1 March 2026 per the Justel footnote; the wording before that date is not in the archived consolidated text. RVA guidance (T66) states the same family-independent amounts from 1 January 2024, and the amounts page shows identical daily amounts for every family situation valid from 1 September 2026.","evidenceIds":["e10","e11","e17"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-ea62d999-2c8d-4467-9ac4-79a4b6fcd11d (findings run-lr5-opus-w15-85c3-a f1, -b f1/f2/f3), which joined this benefit rule with the withholding-tax rule now in lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6. Built on the archived consolidated Justel text of the royal decree of 25 November 1991 (art. 114, §§ 3, 6 and 7, and the footnote to art. 114).","The rates, the art. 115, § 4 minimums, ceiling C and the indexed RVA amounts are also stated in lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2; this record states only the absence of grading by family category and duration and the two exceptions of art. 114, §§ 6 and 7, and depends on that record for the amounts.","Bad weather (art. 50 of the Act of 3 July 1978) and economic reasons (art. 51) are suspensions for 'another reason' and fall under 60%; only force majeure within art. 26 gives 65% (see lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2).","Art. 110 (family categories), art. 111 (ceilings), art. 124 and art. 131bis were not re-read for this record; the amount for apprentices and for income-guarantee recipients stays unknown here.","For Flie: no calculation; shown only to explain why construction workers on temporary unemployment receive employer and fund supplements.","Research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16 (final review run-lr5-opus-w15-g3-fb f1, MERGE; -fa PASS): the rates of art. 114, § 6, with ceiling C, and both exceptions of § 6, third paragraph, and § 7 were also owned by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2. The record is narrowed to its unique content, the comparison of § 6 with § 3 (no grading by family category or duration), keeps the rates and exceptions only as pointers to lk-f51fb8cb, and drops the rate quantity; quotations e2, e3, e12 and e13 are kept because the comparison rests on the two rates. Art. 114, §§ 3, 6 and 7, re-read in the archived Justel text."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ea62d999-2c8d-4467-9ac4-79a4b6fcd11d","evidenceIds":["e1","e2","e3","e4","e12","e13","e14","e15"],"note":"Atomic successor for the benefit-rate rule of the compound original, from the same archived texts plus art. 114, §§ 3 and 7."},{"type":"DEPENDS_ON","target":"lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2","evidenceIds":["e1","e4","e6","e8"],"note":"The rates of art. 114, § 6 (65% and 60%, ceiling C), the § 6, third-paragraph and § 7 amounts and the art. 115 minimums are stated in the target; this record adds only that § 6, unlike § 3, uses no family category or duration."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e10"],"note":"Start of the current wording of art. 114 of the royal decree of 25 November 1991, replaced by art. 169 of the Programme Act of 18 July 2025 according to the Justel footnote. The other quoted parts are not later. Another wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-161fca46-4a7c-40bb-9d86-c2f1d026f753

- inputSha256: `8f29e2d86faf1d40442574ca2ebf6424645219284b6fd1b90b2ce35a8da8393b`
- dependencyDigests: `{"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd": "1c48926638805a4e713ccade6edaa0830c0420c6469571d483253fe606a1efde", "lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73": "d398a439723c36c215e4a8259c188a209c037bf0cf0c5ef81e81cdacdb8d15bd"}`
- passages: unemployment-royal-decree-1991/p-7ca8cf1784f7e5a8fdca5010 (context), unemployment-royal-decree-1991/p-1503d0c06c0022702c8ec161 (cited), unemployment-royal-decree-1991/p-d43c7e791ffe730992f67682 (cited), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (context), unemployment-royal-decree-1991/p-49acd28e5b9ab201e88e2401 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-161fca46-4a7c-40bb-9d86-c2f1d026f753","kind":"exception","title":"Unemployment royal decree of 25 November 1991, art. 48, § 1: by way of exception to the rule that benefits require being without work and wage (art. 44), an unemployed person who exercises a secondary activity may receive benefits, reduced under art. 130, if he declares it with the benefit application, already exercised it as an employee for at least the three months before (extended by periods of temporary unemployment and of work prevention by force majeure; exemptions apply), exercises it mainly between 18:00 and 07:00 (not on Saturdays and Sundays and, for the temporarily unemployed, not on usual inactive days), and it is not an excluded activity, including an activity that may not be carried out under the Act of 6 April 1960 on construction works","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"kan mits toepassing van artikel 130, uitkeringen genieten op voorwaarde dat :"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"hij daarvan aangifte doet bij zijn uitkeringsaanvraag;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"hij deze activiteit reeds uitoefende terwijl hij tewerkgesteld was als werknemer, en dit ten minste gedurende de drie maanden voorafgaand aan de uitkeringsaanvraag; deze periode wordt verlengd met de periodes van tijdelijke werkloosheid in het hoofdberoep en met de periodes van werkverhindering ingevolge overmacht;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"hij deze activiteit voornamelijk verricht tussen 18 u en 7 uur. Deze beperking geldt niet voor de zaterdagen en de zondagen, en voor de tijdelijk werkloze, evenmin voor de dagen waarop hij in zijn hoofdberoep gewoonlijk inactief is;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"in een beroep dat alleen na 18 uur wordt uitgeoefend;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"in een beroep dat valt onder het hotelbedrijf, met inbegrip van de restaurants en de drankgelegenheden, of onder de vermaakondernemingen, of het geen activiteit betreft als leurder, reiziger, verzekeringsagent of -makelaar, tenzij de activiteit van gering belang is;"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"die, krachtens de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, niet verricht mag worden."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"De werknemer wordt vrijgesteld van de in het eerste lid, 2°, vermelde voorwaarde indien hij, ten aanzien van dezelfde activiteit, reeds voldeed aan deze voorwaarde :\n1° ter gelegenheid van een vorige uitkeringsaanvraag;\n2° of, in de periode die de vestiging als zelfstandige in hoofdberoep voorafging, indien de werknemer een uitkeringsaanvraag indient bij de stopzetting van dit hoofdberoep."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"Voor de volledig werkloze wordt bovendien geen uitkering verleend voor elke zaterdag waarop hij zijn activiteit uitoefent en wordt een uitkering in mindering gebracht voor elke zondag waarop hij zijn activiteit uitoefent."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"Voor de tijdelijk werkloze wordt bovendien één uitkering in mindering gebracht voor elke zondag en voor elke gewone dag waarop hij gewoonlijk geen activiteit uitoefent in zijn hoofdberoep, tijdens dewelke hij zijn activiteit uitoefent."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"De werkloze wordt vrijgesteld van de in het eerste lid, 3° bedoelde voorwaarde, indien de activiteit die hij uitoefent bestaat uit de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 \" Voogdij over niet-begeleide minderjarige vreemdelingen"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"Wordt de betreffende activiteit uitgeoefend op een zaterdag, een zondag of een gewone inactiviteitsdag, dan wordt geen toepassing gemaakt van het derde en het vierde lid."},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"<KB 2006-07-28/33, art. 4, 154; Inwerkingtreding : 01-08-2006>"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-d43c7e791ffe730992f67682","quote":"(2)<KB 2022-07-30/10, art. 6, 305; Inwerkingtreding : 01-10-2022>"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"De werkloze mag de betreffende activiteit evenwel niet uitbreiden, behalve indien hij vrijgesteld is van de vereiste van § 1, eerste lid, 2°."}],"actor":{"text":"An unemployed person, fully or temporarily unemployed, who exercises a secondary activity within the meaning of art. 45.","evidenceIds":["e1"]},"action":{"text":"May receive benefits, subject to art. 130 (reduction), on the conditions of art. 48, § 1, first paragraph, 1° to 4°, although art. 44 requires an unemployed person to be without work and wage to receive benefits.","evidenceIds":["e1","e13"]},"conditions":[{"text":"1°: he declares the activity with his benefit application.","evidenceIds":["e2"]},{"text":"2°: he already exercised the activity while employed as an employee, for at least the three months before the benefit application; this period is extended by periods of temporary unemployment in the main occupation and by periods of work prevention through force majeure.","evidenceIds":["e3"]},{"text":"He is exempt from condition 2° if, for the same activity, he already met it on a previous benefit application, or in the period before he set up as self-employed in his main occupation where he applies for benefits on ending that main occupation (§ 1, second paragraph).","evidenceIds":["e8"]},{"text":"3°: he exercises the activity mainly between 18:00 and 07:00; this restriction does not apply on Saturdays and Sundays nor, for the temporarily unemployed, on the days on which he is usually inactive in his main occupation. An unemployed person whose activity is the guardianship of unaccompanied foreign minors under the royal decree of 22 December 2003 is exempt from condition 3°, and the Saturday, Sunday and inactive-day deductions of the third and fourth paragraphs do not apply to that activity (§ 1, fifth paragraph).","evidenceIds":["e4","e11","e12"]},{"text":"4°: the activity is not (a) in an occupation exercised only after 18:00; (b) in the hotel, restaurant and bar trade or entertainment undertakings, or as a hawker, travelling salesman, insurance agent or broker, unless of minor importance; or (c) an activity that may not be carried out under the Act of 6 April 1960 on the execution of construction works (that Act's scope and prohibited days are in the linked records).","evidenceIds":["e5","e6","e7"]},{"text":"The unemployed person may not extend the activity concerned, unless exempt from condition 2° (§ 1, fifth paragraph, last sentence).","evidenceIds":["e16"]}],"timing":[{"text":"Art. 48 in this structure was replaced by the royal decree of 28 July 2006 (in force 1 August 2006); the first sentence of § 1 was last amended by the royal decree of 30 July 2022 (in force 1 October 2022).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Fully unemployed: no benefit is paid for each Saturday on which he exercises the activity, and one benefit is deducted for each Sunday on which he does (§ 1, third paragraph).","evidenceIds":["e9"]},{"text":"Temporarily unemployed: one benefit is deducted for each Sunday and for each ordinary day on which he usually does not work in his main occupation and on which he exercises the activity (§ 1, fourth paragraph).","evidenceIds":["e10"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-4735cff0-8fdc-408a-97fe-774d73e09ae8, which restated the scope, exclusions and prohibited days of the Act of 6 April 1960 inside this art. 48 record and listed art. 48, § 3 as an exception; added were the force-majeure extension, the exemptions from the three-month condition and the fully unemployed Saturday/Sunday rule. This successor states art. 48, § 1 only and refers to the 1960 Act through 4°, c) and the linked records instead of restating it; the refusal of benefits when the activity is no longer secondary (art. 48, § 3) is in lk-20b09f2a-34b8-42b4-8639-e3b23f530ce4.","Source: consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived (LEGISLATION). No amendment of art. 48 later than the royal decree of 30 July 2022 appears in it.","§ 1bis (twelve-month regime for a self-employed secondary activity), § 2 (declarations set aside on serious, precise and concordant presumptions), art. 45 (what counts as an activity) and art. 130 (reduction) were not analysed. What the royal decree of 30 July 2022 removed from the first sentence of § 1 is not shown in the consolidated text and is unknown. The ministerial decree of 26 November 1991 and RVA instructions were not read.","The ban on extending 'de betreffende activiteit' stands in the paragraph on the guardianship of unaccompanied foreign minors. Whether it covers only that activity or every secondary activity of § 1 is not settled by the text and stays UNKNOWN.","Read together with the 1960 Act ban (lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd) and scope (lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73), a construction worker on unemployment cannot keep benefits for a secondary activity consisting of works covered by that Act on the days it prohibits, unless the Act does not apply to that work or a derogation applies; this combination is a reading, not a quoted rule. Flie does not track workers' secondary activities.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the ban on extending the activity is now stated."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4735cff0-8fdc-408a-97fe-774d73e09ae8","evidenceIds":["e1"],"note":"Atomic successor: art. 48, § 1 (secondary activity compatible with benefits on conditions)."},{"type":"DEPENDS_ON","target":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","evidenceIds":["e7"],"note":"Exclusion 4°, c) refers to activities that may not be carried out under the Act of 6 April 1960; the prohibited days are stated in that record."},{"type":"DEPENDS_ON","target":"lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73","evidenceIds":["e7"],"note":"Which works fall under the Act of 6 April 1960, and its exclusions, are stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-01","evidenceIds":["e15"],"note":"Start of the latest wording of art. 48 of the royal decree of 25 November 1991, amended by art. 6 of the royal decree of 30 July 2022 according to the Justel footnote. Its main structure dates from 1 August 2006, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-180c570b-b6be-4a57-b0b5-1c8701624d8b

- inputSha256: `86c61dbc8086c015066b127c222f084439854b578bec56e9dd7273c8a8e9ba15`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-0b9ae8025705010d443c2273 (context), unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (cited), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (context), unemployment-royal-decree-1991/p-57d9ed6000c604059b6d5265 (cited), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-180c570b-b6be-4a57-b0b5-1c8701624d8b","kind":"obligation","title":"Unemployment royal decree art. 137, § 1, first paragraph, 1°: the employer hands an unemployment certificate on its own initiative to a worker whose employment contract has ended, at the latest on the last working day (not for uninterrupted successive part-time contracts with the same employer, where it is due only on request)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"De werkgever overhandigt uit eigen beweging:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"een \"werkloosheidsbewijs\", aan de werknemer wiens arbeidsovereenkomst, niet bedoeld in artikel 79,"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"een einde heeft genomen, uiterlijk de laatste arbeidsdag;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"is de werkgever er niet toe gehouden het \"werkloosheidsbewijs\" te overhandigen aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen en een nieuwe arbeidsovereenkomst wordt gesloten bij dezelfde werkgever, zonder dat er een onderbreking is tussen de twee arbeidsovereenkomsten."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"een deeltijdse tewerkstelling op basis van meerdere arbeidsovereenkomsten bij dezelfde werkgever, die slechts worden onderbroken door een weekend, een feestdag of een compenserende rustdag en waarbij de factor S bedoeld in artikel 99, eerste lid, 2"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"De werkgever overhandigt op verzoek van de werknemer:"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"bis in de situatie bedoeld in"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"een \"werkloosheidsbewijs\" aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen, wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen zoals bedoeld in"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"<KB 1999-06-13/48, art. 5, 085; Inwerkingtreding : 01-01-2000>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"(5)<KB 2014-08-31/13, art. 2, 244; Inwerkingtreding : 01-01-2016>"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"(6)<KB 2014-08-31/13, art. 3, 244; Inwerkingtreding : 01-01-2016>"}],"actor":{"text":"The employer of a worker whose employment contract has ended (not the contract referred to in art. 79, § 4).","evidenceIds":["e1","e2"]},"action":{"text":"Hands the worker, on its own initiative, an unemployment certificate ('werkloosheidsbewijs') at the latest on the last working day.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"By derogation, the certificate is not due on the employer's own initiative where the worker was employed in uninterrupted successive part-time employment and a new contract is concluded with the same employer with no break between the two contracts. Uninterrupted successive part-time employment means part-time work under several contracts with the same employer, interrupted only by a weekend, a public holiday or a compensatory rest day, with the same factor S (art. 99, first paragraph, 2°) in each contract.","evidenceIds":["e4","e5"]},{"text":"In that situation the employer hands the unemployment certificate on the worker's request (§ 2, 2°bis).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"§ 1, first paragraph, 1° in its current wording results from the royal decree of 13 June 1999, in force 1 January 2000; the part-time exception and § 2, 2°bis were inserted by the royal decree of 31 August 2014, in force 1 January 2016. The royal decree of 9 July 2024 did not touch these provisions.","evidenceIds":["e9","e10","e11"]}],"limitations":["Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (unemployment-royal-decree-1991, legislation; text updated to 14 October 2026); the passages have no recorded versionId. The extraction renders the section sign, the degree sign and some accented letters as U+FFFD; quotes keep the extracted text exactly and stop before those characters where possible. The model and content of the documents are set by the RVA management committee (art. 138).","The contract referred to in art. 79, § 4 (an article on local employment agencies) is excluded; art. 79 was not analysed for this record.","Guidance, not law: the RVA employer leaflet E14 on the form C4 (source rva-infosheet-e14-c4-unemployment-certificate, last update 21 October 2025; passages p-dea0bc11fc58c6f5e9777fd4, p-ffdb6549bd3248df172005d0, p-eeab3bdc7c3695a9cda0b854) calls this certificate the form C4, due at the latest on the last working day whoever ends the contract; it says the employer may use the paper form or the electronic declaration e-ASR scenario 1 and that, in the electronic case, it must still hand the worker a paper form C4-ASR because the declaration does not hold all the C4 data. The leaflet's reading of 'uninterrupted successive contracts' (interrupted only by a weekend, a public holiday or a recovery-rest day, with an identical factor S) matches the definition in art. 137, § 1, third paragraph. Electronic transmission under art. 138bis is not analysed here. Record lk-c6131cee-2f87-427a-a4c2-ec3e2164d4d3 states that the C4 serves as a benefit application form.","For Flie: the end date of an engagement is an input the company or its social secretariat needs for this certificate; Flie must not claim to issue or send it.","LR5 improvement 2026-12-16: split from the compound record lk-a23edc8c-7d33-4079-8c80-fe53b8dba75c, which two blind Opus initial reviews (run-lr5-opus-w15-62e8-a and -b, package lp-62e8bd39e27ef2efab1887b6) found bundled separate employer duties of art. 137 with different triggers and timing; quotations re-checked against the archived text, and RVA guidance is kept out of the claims. The monthly temporary-unemployment certificate (§ 1, 2°, b)) is recorded in lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4 and lk-fc475247-8bca-4fc1-9851-6c55a7740ae9, and the second copy for a benefit application (§ 1, 2°, c)) in lk-7185aca2-ee13-4646-99b3-a0a22dd653ab; they are not restated here. This record: the end-of-contract unemployment certificate with its part-time exception.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a23edc8c-7d33-4079-8c80-fe53b8dba75c","evidenceIds":["e1","e3","e4"],"note":"Atomic successor: the end-of-contract unemployment certificate (art. 137, § 1, first paragraph, 1°, second and third paragraphs, and § 2, 2°bis), the original's evidence e1 to e3 and e9."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-01","evidenceIds":["e10","e11"],"note":"The latest parts used are in art. 137 of the royal decree of 25 November 1991, changed by arts. 2 and 3 of the royal decree of 31 August 2014, in force on this date according to the Justel footnote. The main rule applies since 1 January 2000; an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-19e0c468-dcb6-470a-b8be-14d3439adbb9

- inputSha256: `a0b3f9589b6dfb8398505a607d5739d07baeddd96390540848043fcab596516b`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-c614232537c68e4ef81e0f82 (context), unemployment-royal-decree-1991/p-772b2db919a59c4b4cee8531 (cited), unemployment-royal-decree-1991/p-e871a165442cec9e64a0c2e2 (cited), unemployment-royal-decree-1991/p-c49317550afbacaef5162ff7 (context), rva-infosheet-e21-construction-economic-causes/p-bee40374eae31705453c6eef (context), rva-infosheet-e21-construction-economic-causes/p-3ea5fb3808ad512fe6d6ee5b (cited), rva-infosheet-e21-construction-economic-causes/p-69c96aa6378c10ec3c0517a3 (context), rva-infosheet-e21-construction-economic-causes/p-01a6584d7b2c5399bc6bfdbb (context), rva-infosheet-e21-construction-economic-causes/p-8a7bd96d43fa2dc0e29d245f (cited), rva-infosheet-e21-construction-economic-causes/p-8b09894277f0b8fa787464f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19e0c468-dcb6-470a-b8be-14d3439adbb9","kind":"exception","title":"Unemployment royal decree arts. 60 and 61: no unemployment benefit while receiving sickness, invalidity or occupational accident benefits, except temporary unemployment benefits for a worker authorised to do some work","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-772b2db919a59c4b4cee8531","quote":"Om uitkeringen te genieten moet de werknemer arbeidsgeschikt zijn in de zin van de wetgeving op de verplichte ziekte- en invaliditeitsverzekering."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-e871a165442cec9e64a0c2e2","quote":"Kan geen uitkeringen genieten de werknemer die een uitkering ontvangt ingevolge een Belgische ziekte- of invaliditeitsverzekering."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-e871a165442cec9e64a0c2e2","quote":"In afwijking van het eerste lid kan hij nochtans uitkeringen als tijdelijk werkloze genieten indien hij krachtens de op hem toepasselijke verzekeringsregeling bepaalde arbeid mag verrichten"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-e871a165442cec9e64a0c2e2","quote":"Kan geen uitkeringen genieten de werknemer die tijdelijk volledig of gedeeltelijk arbeidsongeschikt is overeenkomstig de Belgische wetgeving die betrekking heeft op de schadeloosstelling voor arbeidsongevallen, ongevallen op de weg naar of van het werk of beroepsziekten."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-e871a165442cec9e64a0c2e2","quote":"onder voorbehoud van schorsing of tijdelijke vermindering van zijn recht op vergoeding."},{"id":"e6","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-3ea5fb3808ad512fe6d6ee5b","quote":"Laatste update : 18.03.2025"},{"id":"e7","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-8a7bd96d43fa2dc0e29d245f","quote":"dan wordt de mededeling ten aanzien van die arbeider als geldig beschouwd. De arbeider moet die gebeurtenis (ziekte, vakantie …) aanduiden op zijn controlekaart en hij zal voor die dagen geen werkloosheidsuitkeringen ontvangen."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-e871a165442cec9e64a0c2e2","quote":"(1)<W 2020-05-04/14, art. 2, 294; Inwerkingtreding : 13-03-2020>"}],"actor":{"text":"A worker who receives a benefit under a Belgian sickness or invalidity insurance, or who is temporarily wholly or partly unfit for work under the Belgian legislation on compensation for occupational accidents, commuting accidents or occupational diseases.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Cannot receive unemployment benefits: the worker must be fit for work under the compulsory health insurance rules.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Sickness on a day of temporary unemployment (RVA employer leaflet E21 for construction, economic reasons; guidance, not law; last update 18 March 2025): where on the first actual unemployment day the contract is at the same time suspended for another reason, such as sickness, individual holiday or compensatory rest, the employer's communication stays valid for that worker; the worker marks the event on the control card and receives no unemployment benefits for those days, so the communicated first day is then not the first day for which benefits are granted.","evidenceIds":["e7","e6"]}],"exceptions":[{"text":"A worker who, under the insurance scheme that applies to him, may perform certain work subject to suspension or temporary reduction of his entitlement (to the sickness or invalidity benefit or pension, or to the accident or occupational-disease compensation) can receive benefits as a temporarily unemployed person.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-bc5698f6af6207e72211f52345173031 (p-772b2db919a59c4b4cee8531, p-e871a165442cec9e64a0c2e2).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Not recorded: art. 61 § 1, third paragraph (the reservation does not apply to work outside the normal labour circuit in an undertaking under Joint Committee 327, in force from 13 March 2020), § 2, third paragraph (a permanently unfit worker can receive benefits unless regarded as unfit under art. 62) and § 3 (benefits for incapacity under other social security schemes). For Flie, a day on which a worker receives a sickness or accident benefit is, under art. 61 as read here, not a benefit day unless the recorded exception applies; who pays for such a day (guaranteed wage or health insurance) was not analysed.","9 December 2026, later saved texts: the RVA employer leaflet E21 for the construction sector (source rva-infosheet-e21-construction-economic-causes; guidance, not law; last update 18 March 2025) was read. It answers the unemployment side of the overlap between sickness and temporary unemployment on the same day: no unemployment benefit for the sick days, which the worker marks on the control card, while the employer's communication stays valid. That matches arts. 60 and 61 as recorded. The leaflet also says that other suspensions such as sickness do not lengthen the duration of the economic-unemployment scheme. It does not say whether the employer owes guaranteed wage or the health insurance pays for a sick day inside a temporary-unemployment period; that question stays open.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-03-13","evidenceIds":["e8"],"note":"Latest change of art. 61, § 1, of the royal decree of 25 November 1991, by art. 2 of the Act of 4 May 2020 according to the Justel footnote. That change concerns an exception which the record does not state; the other quoted text is older, so the rule very probably applied before this date. The leaflet E21 guidance in the record has no start date of its own."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1a67ff0f-5842-46ae-bf2f-b5cf120eb35d

- inputSha256: `f67d4af280e7753aabf65dc031eff2ab2861b757d94b504fbcff8fc4a336c046`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-b8281d47220411e251dfea47 (context), unemployment-royal-decree-1991/p-b4dfec57fb3c5c213d79549f (cited), unemployment-royal-decree-1991/p-654955dfe10af3439cd8e01c (cited), unemployment-royal-decree-1991/p-55ad432748fc3bfd6551aa3e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a67ff0f-5842-46ae-bf2f-b5cf120eb35d","kind":"exception","title":"Unemployment royal decree art. 144 § 2: no hearing is needed before benefits are refused because the temporary-unemployment suspension was not validly made, but a written defence within 10 days is offered where recovery follows","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-b4dfec57fb3c5c213d79549f","quote":"Het verhoor vindt ten vroegste plaats de tiende dag na de afgifte van de uitnodiging ter post."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-b4dfec57fb3c5c213d79549f","quote":"De werknemer moet evenwel niet opgeroepen worden indien:"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-b4dfec57fb3c5c213d79549f","quote":"inzonderheid omdat de uitvoering van de arbeidsovereenkomst, van de werknemer die aanspraak maakt op uitkeringen als tijdelijk werkloze, niet geldig werd geschorst aangezien de vormvereisten niet werden nageleefd of aangezien de feitelijke omstandigheden niet overeenstemmen met deze die de wetgeving vereist;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-b4dfec57fb3c5c213d79549f","quote":"het recht op uitkeringen ontzegd wordt op grond van artikel 44 omdat hij als tijdelijk werkloze aanspraak kan maken op loon;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-b4dfec57fb3c5c213d79549f","quote":"moet de werknemer opgeroepen worden indien de beslissing leidt tot de terugvordering van uitkeringen op grond van artikel 170, behalve indien deze beslissing genomen is in toepassing van :"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-654955dfe10af3439cd8e01c","quote":"in voorkomend geval wordt de werknemer evenwel schriftelijk in kennis gesteld van de mogelijkheid schriftelijk zijn verweermiddelen in te dienen binnen de termijn van 10 dagen na de verzending van de kennisgeving;"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-b4dfec57fb3c5c213d79549f","quote":"door de directeur een beslissing genomen wordt inzake ontzegging, uitsluiting of schorsing van het recht op uitkeringen, wordt de werknemer opgeroepen om gehoord te worden"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-654955dfe10af3439cd8e01c","quote":"omdat de uitvoering van de arbeidsovereenkomst, van de werknemer die aanspraak maakt op uitkeringen als tijdelijk werkloze, niet geldig werd geschorst aangezien de vormvereisten niet werden nageleefd"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-654955dfe10af3439cd8e01c","quote":"(5)<KB 2015-07-17/06, art. 14, 242; Inwerkingtreding : 01-08-2015>"}],"actor":{"text":"The director of the unemployment office (RVA).","evidenceIds":["e7","e2"]},"action":{"text":"May refuse benefits without first summoning the worker to a hearing when the contract of a worker claiming temporary-unemployment benefits was not validly suspended (formalities not met or facts not matching what the law requires), or when the worker can claim wages as a temporarily unemployed worker.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Where the decision leads to recovery of benefits under art. 170, the worker must be summoned after all, except in listed cases. One listed case is a decision under art. 27, 2° or arts. 44 and 46, § 1, first paragraph, 1°, taken because the contract was not validly suspended: no hearing is needed there, but the worker is informed in writing that he may submit a written defence within 10 days after the notice is sent.","evidenceIds":["e5","e8","e6"]}],"timing":[{"text":"Otherwise a hearing takes place at the earliest on the tenth day after the summons is posted.","evidenceIds":["e1"]}],"limitations":["Research package rq-8d05abf8ee7a4bed7ca57548ffd43381; passages cited: p-654955dfe10af3439cd8e01c, p-b4dfec57fb3c5c213d79549f.","Related employer consequence: when temporary unemployment is invoked without a valid ground or formalities, the normal wage is owed (see lk-1d9942e7-e8bf-459f-b5a8-f3039adccf37 and lk-31cb6313-9bcf-4014-a376-e54a1fa8383d).","For Flie: this is a worker-side procedure; it shows why the employer's suspension formalities and site facts (for example bad-weather days) should be recorded accurately.","Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (legislation; Justel text updated to 14 October 2026). The passages have no recorded versionId. Later amendments, ministerial implementing rules, regional variants and the authentic Belgian Official Gazette wording were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-08-01","evidenceIds":["e9"],"note":"Latest change of the parts of art. 144 of the royal decree of 25 November 1991 relied on, by art. 14 of the royal decree of 17 July 2015 according to the Justel footnote. Parts of § 2 apply since 1 August 1998. The same article lists other cases that changed up to 1 March 2026; the date does not cover those changes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-20b09f2a-34b8-42b4-8639-e3b23f530ce4

- inputSha256: `3b3e3700deeafa9573196767feb5098bfb6ead6590733611aa461073b04eb17b`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-1503d0c06c0022702c8ec161 (cited), unemployment-royal-decree-1991/p-d43c7e791ffe730992f67682 (cited), unemployment-royal-decree-1991/p-49acd28e5b9ab201e88e2401 (context), unemployment-royal-decree-1991/p-7ca8cf1784f7e5a8fdca5010 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20b09f2a-34b8-42b4-8639-e3b23f530ce4","kind":"prohibition","title":"Unemployment royal decree of 25 November 1991, art. 48, § 3: the right to benefits is refused, even for days on which the unemployed person does not exercise the activity, when by its number of working hours or its income the activity is not, or no longer, secondary; the refusal starts on the day the activity stopped being secondary where no valid benefit card yet covered the period from the declaration or the declaration was missing, wrong or incomplete, and otherwise on the Monday after the letter notifying the decision is posted; this applies even if the activity is exercised outside the conditions of §§ 1 and 1bis","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-d43c7e791ffe730992f67682","quote":"Het recht op uitkeringen wordt ontzegd, zelfs voor de dagen waarop de werkloze geen activiteit verricht, indien de activiteit ingevolge het aantal arbeidsuren of het bedrag van de inkomsten, niet of niet langer het karakter heeft van een bijkomstige activiteit."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-d43c7e791ffe730992f67682","quote":"vanaf de dag waarop de activiteit niet langer het karakter heeft van een bijkomstige activiteit, indien er nog geen geldige uitkeringskaart bestond die het recht op uitkeringen verleent voor de periode ingaand vanaf de aangifte of in geval van ontbreken van aangifte of onjuiste of onvolledige aangifte;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-d43c7e791ffe730992f67682","quote":"vanaf de maandag volgend op de afgifte ter post van de brief waarbij de beslissing ter kennis wordt gebracht van de werkloze, in de andere gevallen."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-d43c7e791ffe730992f67682","quote":"Deze paragraaf is van toepassing zelfs indien de activiteit wordt uitgeoefend buiten de voorwaarden van de §§ 1 en 1bis.]1"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-d43c7e791ffe730992f67682","quote":"(1)<KB 2016-09-11/03, art. 6, 255; Inwerkingtreding : 01-10-2016>"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"<KB 2006-07-28/33, art. 4, 154; Inwerkingtreding : 01-08-2006>"}],"actor":{"text":"An unemployed person who exercises an activity that, by its number of working hours or the amount of its income, is not or no longer secondary (the deciding body is not named in the passage).","evidenceIds":["e1"]},"action":{"text":"The right to benefits is refused, even for the days on which the unemployed person does not exercise the activity (§ 3, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"This applies even where the activity is exercised outside the conditions of §§ 1 and 1bis (§ 3, last paragraph, inserted by the royal decree of 11 September 2016, in force 1 October 2016).","evidenceIds":["e4","e5"]}],"timing":[{"text":"The refusal takes effect from the day on which the activity stopped being secondary where no valid benefit card yet granted benefits for the period starting from the declaration, or where the declaration was missing, incorrect or incomplete (§ 3, second paragraph, 1°).","evidenceIds":["e2"]},{"text":"In the other cases, it takes effect from the Monday after the letter notifying the decision to the unemployed person is posted (§ 3, second paragraph, 2°).","evidenceIds":["e3"]},{"text":"Art. 48 in this structure in force since 1 August 2006 (royal decree of 28 July 2006).","evidenceIds":["e6"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-4735cff0-8fdc-408a-97fe-774d73e09ae8, which restated the scope, exclusions and prohibited days of the Act of 6 April 1960 inside this art. 48 record and listed art. 48, § 3 as an exception; the blind Opus review run-lr5-opus-w14-f865-b (package lp-f865967f4651dfbbe0842294) asked for a split, and both blind reviews asked for the force-majeure extension, the exemptions from the three-month condition and the fully unemployed Saturday/Sunday rule. This successor states art. 48, § 3 only, a separate rule with its own trigger and start dates that applies also outside §§ 1 and 1bis; the conditional permission of § 1 is in lk-161fca46-4a7c-40bb-9d86-c2f1d026f753.","Source: consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived (LEGISLATION). No amendment of art. 48 later than the royal decree of 30 July 2022 appears in it.","Art. 48 sets no hour or income figure for when an activity stops being secondary; no threshold is inferred here, and RVA practice was not read. Flie does not track workers' secondary activities.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4735cff0-8fdc-408a-97fe-774d73e09ae8","evidenceIds":["e1"],"note":"Atomic successor: art. 48, § 3 (refusal of benefits when the activity is no longer secondary)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e5"],"note":"Latest change of the part of art. 48 of the royal decree of 25 November 1991 that the record states, by art. 6 of the royal decree of 11 September 2016 according to the Justel footnote. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2471318e-6ffd-4836-861b-96b46d9623fe

- inputSha256: `ded544f6a05f922511939cd45a0dc24c7fd9a9202fa0d1056beb5df7cec14dcb`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-31e1a7499d1550843f44284f (context), unemployment-royal-decree-1991/p-0e04fae496b27b975192dd69 (cited), unemployment-royal-decree-1991/p-24a64b2365912b40aca3efb1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2471318e-6ffd-4836-861b-96b46d9623fe","kind":"exception","title":"Unemployment royal decree art. 54: no benefit for four weeks after voluntarily changing jobs without claiming benefits, unless the worker is placed on temporary unemployment or loses the new job by force majeure","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-0e04fae496b27b975192dd69","quote":"wordt geen uitkering toegekend gedurende vier weken te rekenen vanaf de verandering van dienstbetrekking aan de werknemer die, zonder uitkeringen aan te vragen, een passende dienstbetrekking heeft verlaten om een andere uit te oefenen"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-0e04fae496b27b975192dd69","quote":"tenzij hij in de loop van deze vier weken tijdelijk werkloos wordt gesteld of zijn nieuwe dienstbetrekking verliest ten gevolge van overmacht."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-0e04fae496b27b975192dd69","quote":"De ziekteperiode verlengt op evenredige wijze de duur van de uitsluiting."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-0e04fae496b27b975192dd69","quote":"(1)<KB 2018-01-18/19, art. 4, 276; Inwerkingtreding : 19-02-2018>"}],"actor":{"text":"A worker who left a suitable job, without claiming benefits, to take another job.","evidenceIds":["e1"]},"action":{"text":"Receives no unemployment benefit for four weeks from the change of job.","evidenceIds":["e1"]},"conditions":[{"text":"A sickness period extends the exclusion proportionally.","evidenceIds":["e3"]}],"exceptions":[{"text":"The bar does not apply if, during those four weeks, the worker is placed on temporary unemployment or loses the new job through force majeure.","evidenceIds":["e2"]}],"timing":[{"text":"Current wording from 19 February 2018.","evidenceIds":["e4"]}],"quantities":[{"text":"Four weeks from the change of job.","evidenceIds":["e1"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-0e04fae496b27b975192dd69).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","For Flie, a newly hired worker can be placed on temporary unemployment in his first weeks without this four-week bar; the employer's other conditions still apply.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-19","evidenceIds":["e4"],"note":"Start of the current wording of art. 54 of the royal decree of 25 November 1991, amended by art. 4 of the royal decree of 18 January 2018 according to the Justel footnote. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-31b53224-4e16-44ab-814a-8850dc38f90f

- inputSha256: `6d600e489cec96a2e997cfccb7e0330557afe2fdb24ee5319b7aa3a97c2f1e44`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (context), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (cited), unemployment-royal-decree-1991/p-57d9ed6000c604059b6d5265 (cited), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), socialsecurity-temporary-unemployment-application-about/p-ba19dab183b29b6ad449355b (context), socialsecurity-temporary-unemployment-application-about/p-2d9eda2380390bbf5bbf14fb (cited), socialsecurity-temporary-unemployment-application-about/p-a5753c657a672bea6fa677c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31b53224-4e16-44ab-814a-8850dc38f90f","kind":"obligation","title":"Royal decree of 25 November 1991, art. 137, § 6 (from 1 January 2018): the employer communicates to the RVA electronically the temporary unemployment that is the direct or indirect result of a strike or lock-out; registered letter or fax only in three cases","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-fa5594792b199fce636e992f","quote":"De werkgever is er toe gehouden de tijdelijke werkloosheid die het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out, mee te delen aan de Rijksdienst."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-fa5594792b199fce636e992f","quote":"De mededeling wordt verricht op elektronische wijze, gebruik makend van het daartoe door het beheerscomit"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-fa5594792b199fce636e992f","quote":"kan de mededeling gebeuren bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de plaats waar de onderneming gevestigd is."},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"Voor de toepassing van het vorige lid wordt een faxbericht gelijkgesteld met een ter post aangetekende brief."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"(8)<KB 2017-06-14/11, art. 3, 263; Inwerkingtreding : 01-01-2018>"},{"id":"e9","sourceId":"socialsecurity-temporary-unemployment-application-about","passageId":"p-2d9eda2380390bbf5bbf14fb","quote":"oblige l'employeur de communiquer électroniquement à l'ONEM le chômage temporaire qui est la conséquence d'une grève."}],"actor":{"text":"The employer whose workers are temporarily unemployed as the direct or indirect result of a strike or lock-out.","evidenceIds":["e1"]},"action":{"text":"Communicates that temporary unemployment to the National Employment Office (RVA) electronically, using the electronic address and identification procedure set by RVA's management committee (art. 137, § 6, first and third paragraphs).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Guidance (social security portal, not law): the portal page cites art. 137, § 6, and states that strike-related temporary unemployment must be communicated electronically; this agrees with the decree.","evidenceIds":["e9"]}],"exceptions":[{"text":"By derogation, the communication may be made by registered letter to the unemployment office of the place where the undertaking is established (a fax counts as one) in three cases: the first communication following a suspension (communications outside the preceding 24 months, and those under case 2, not counted); a period of exemption granted by the office director; technical problems proved in the letter.","evidenceIds":["e3","e4","e5","e6","e7"]}],"timing":[{"text":"Art. 137, § 6, was inserted by the royal decree of 14 June 2017, in force 1 January 2018.","evidenceIds":["e8"]}],"limitations":["Royal decree of 25 November 1991 read in the archived Justel consolidation (unemployment-royal-decree-1991, text updated to 14 October 2026); section signs and some accented letters are damaged in the extraction, so quotes stop before them.","Overlap: record lk-e24d6632-194c-424b-be32-4824ecd43e66 states art. 137, § 6, including the data items; this record holds only the channel duty as split from the portal-led original. A merge should be considered.","The period for cancelling or adjusting a strike communication is guidance only (record lk-a3e51b24-cacf-4659-b7e9-165b6764bf76).","Social security portal page 'À propos du chômage temporaire' (socialsecurity-temporary-unemployment-application-about, French, archived; INSTRUCTION, not law); its publication date and currency were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-63945f78-47ed-4a7e-9ada-9d76aeb107b2, which two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b, package lp-209801bc84507e1f2521203b) found bundled separate rules (channel, cancellation and modification periods per communication type, start-date bar, strike and agency-worker communications) led by portal guidance although the binding texts are archived; this record holds one of them. Quotations re-checked against the archived texts; the original keeps its text and history. This record: strike and lock-out communications (decree leads; portal as guidance).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-63945f78-47ed-4a7e-9ada-9d76aeb107b2","evidenceIds":["e9"],"note":"Atomic successor: electronic communication of strike or lock-out temporary unemployment (art. 137, § 6, of the royal decree of 25 November 1991)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e8"],"note":"Latest change of the part of art. 137 of the royal decree of 25 November 1991 that the record states, by art. 3 of the royal decree of 14 June 2017 according to the Justel footnote. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76

- inputSha256: `81766d37be4abe68300e3e553ae3847907d839f2704038038a5deb6de768035f`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-44faf1e9410006f5b021f06d (context), unemployment-royal-decree-1991/p-09073563713e41f1113ce950 (cited), unemployment-royal-decree-1991/p-99cb6f76546bb550f447f382 (context), unemployment-royal-decree-1991/p-6181108e8766bb6c8fe7cd24 (context), unemployment-royal-decree-1991/p-a5992b3545b9b89970a0c231 (cited), unemployment-royal-decree-1991/p-010dd0236a64d9c09a98dfc6 (context), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (context), rva-infoblad-e21-construction-economic/p-0c32fb329a34283647e0ab8c (context), rva-infoblad-e21-construction-economic/p-629c0ca711e62f962f1efa17 (cited), rva-infoblad-e21-construction-economic/p-ed711ae820276c04beac6130 (context), rva-infoblad-e29-construction-bad-weather/p-14a9959fb7eb3282c9fff514 (context), rva-infoblad-e29-construction-bad-weather/p-5aafbe7c4992e3984758d13d (cited), rva-infoblad-e29-construction-bad-weather/p-5cf60ef4f2ddbcda23b67295 (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context), unemployment-royal-decree-1991/p-754a243ed6ab447205274a03 (cited), unemployment-royal-decree-1991/p-d7957e4052cbcde3a8e9c21c (context), unemployment-royal-decree-1991/p-4d3cc8d4c7d076c12e25573c (context), unemployment-royal-decree-1991/p-77552b50fdb7796780024d7c (cited), unemployment-royal-decree-1991/p-547fe6500b55acaf9ba760a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76","kind":"financial","title":"Unemployment royal decree of 25 November 1991, art. 99, 3°: for temporary-unemployment benefits, whatever the cause (economic reasons, bad weather or another), only the loss of a full working day under the worker's normal schedule counts (half days only where art. 74, § 1 allows); RVA leaflets E21 and E29 (guidance) state it as: a manual worker can be placed in temporary unemployment only for full days, and in bad weather not for the remaining hours of a day on which work had to stop","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"P: het aantal uren waarop de werknemer tijdelijk werkloos werd gesteld in de beschouwde maand en waarvoor geen loon verschuldigd is;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"voor zover geen afwijking voorzien werd krachtens artikel 74,"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"slechts rekening gehouden met het verlies van een volledige arbeidsdag, zoals bepaald door het (normaal werkrooster van de betrokken werknemer);"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-a5992b3545b9b89970a0c231","quote":"In afwijking van artikel 44 kunnen de werknemers bedoeld in artikel 28, "},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-a5992b3545b9b89970a0c231","quote":"vastgesteld door de Minister na advies van het beheerscomit"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-a5992b3545b9b89970a0c231","quote":"uitkeringen genieten voor halve werkloosheidsdagen."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-629c0ca711e62f962f1efa17","quote":"Opgelet: u kan de arbeider slechts tijdelijk werkloos stellen voor een volledige arbeidsdag, d.w.z. voor het totaal aantal uren waarop hij normaal die dag zou hebben gewerkt."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-629c0ca711e62f962f1efa17","quote":"Zo is het bijvoorbeeld niet mogelijk een arbeider, die normaal 8 uur per dag werkt, voor 4 uur tijdelijk werkloos te stellen."},{"id":"e10","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5aafbe7c4992e3984758d13d","quote":"U kunt uw werknemer enkel voor een volledige arbeidsdag tijdelijk werkloos stellen, dus voor het totaal aantal uren waarop de werknemer die dag normaal zou hebben gewerkt."},{"id":"e11","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5aafbe7c4992e3984758d13d","quote":"U kunt een werknemer dus niet tijdelijk werkloos zetten voor de resterende uren van de dag als die het werk tijdens de dag heeft moeten stoppen door slecht weer."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden."},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"Wordt voor de toepassing van artikel 44 inzonderheid als loon beschouwd :"},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"het loon gewaarborgd door de wetgeving met betrekking tot de arbeidsovereenkomsten,"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-77552b50fdb7796780024d7c","quote":"(1)<W 2025-07-18/06, art. 96, 329; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Temporarily unemployed worker claiming unemployment benefits under the royal decree of 25 November 1991 (in construction: a manual worker placed in temporary unemployment by his employer, for economic reasons, or for bad weather under art. 50 of the Act of 3 July 1978).","evidenceIds":["e3","e1","e12"]},"action":{"text":"Binding rule (art. 99, 3°): in counting P, the hours of temporary unemployment without wage in the month, only the loss of a full working day as set by the worker's normal schedule is taken into account, unless a derogation applies under art. 74, § 1. RVA guidance (leaflet E21, INSTRUCTION, not law) turns this into employer practice: the employer may place the worker in temporary unemployment only for a full working day, i.e. for the total number of hours he would normally have worked that day. Leaflet E29 (guidance, not law) states the same for bad weather: only for a full working day, i.e. all the hours the worker would normally have worked that day, and not for the remaining hours of a day on which the worker had to stop work during the day because of bad weather.","evidenceIds":["e3","e5","e4","e1","e10","e11"]},"conditions":[{"text":"Binding context (art. 44): to receive benefits the unemployed person must be without work and without wage owing to circumstances beyond his control.","evidenceIds":["e9"]},{"text":"Binding context (art. 46, § 1, first paragraph, 1°, wording of the royal decree of 28 July 2006, in force 1 August 2006): for art. 44, wage guaranteed by the legislation on employment contracts is in particular treated as wage, so a day for which such a wage is due is not a day without wage (how far this reaches the wage for a day interrupted by bad weather is a reading; see limitations).","evidenceIds":["e13","e14"]}],"exceptions":[{"text":"Art. 74, § 1, derogating from art. 44: the workers referred to in art. 28, § 3, 1° and 3° (port workers; 3° has no text in the consolidation since the Act of 18 July 2025, from 1 March 2026) and the workers in categories set by the Minister after advice of the management committee may receive benefits for half unemployment days. No ministerial category covering construction workers was found in the archive (see limitations).","evidenceIds":["e6","e7","e8","e4"]}],"quantities":[{"text":"Example given by leaflet E21 (guidance): a worker who normally works 8 hours a day cannot be placed in temporary unemployment for 4 hours.","evidenceIds":["e2"]}],"limitations":["Binding text read in the archived consolidated Justel text of the royal decree of 25 November 1991 (unemployment-royal-decree-1991, legislation; text updated to 14 October 2026): art. 99, 3° as amended by the royal decree of 10 June 2001 (in force 1 January 2003), art. 74, § 1 as replaced by the royal decree of 9 November 1994 (in force 14 November 1994), art. 44, art. 46, § 1 as replaced by the royal decree of 28 July 2006 (in force 1 August 2006) and art. 28, § 3. The passages have no recorded versionId; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction renders the section sign, degree sign and some accented letters as U+FFFD, so quotes stop before them.","Art. 99, 3° is a rule for counting benefits; it does not itself address the employer. That an employer 'cannot' place a worker in temporary unemployment for part of a day is the wording of RVA leaflets E21 (rva-infoblad-e21-construction-economic, archived update of 18 March 2025) and E29 (rva-infoblad-e29-construction-bad-weather, update of 16 June 2026), which are administrative guidance (INSTRUCTION) and are cited only for that practice and E21's example, never as law; the binding text leads and prevails. Later versions of the leaflets were not verified.","Art. 74, § 1 categories: a text search of the archived ministerial decree of 26 November 1991 (Dutch unemployment-ministerial-decree-1991 and French unemployment-ministerial-decree-1991-11-26-fr) for references to art. 74 of the royal decree and for full-day, half-day and part-of-day wording found no ministerial category and no other full-day rule (only half-allowance rules, e.g. art. 104, § 1bis cases). An empty search does not prove that no category exists in another text; whether any applies to construction stays unknown.","The monthly benefit formula built on P (arts. 99, 106, 107 and 109) is held in lk-59d3fab5-c421-4b53-918b-526ed345cbde; this record holds only the full-day counting rule and its guidance wording.","For Flie: time records with partial days, including a day on which work stopped part way because of bad weather, would not support a half day of temporary unemployment for benefit purposes; Flie may show recorded full unemployment days but must not compute or claim benefit amounts.","LR5 improvement 2026-12-16: split from the compound record lk-11ed7d68-ff3b-4b48-9219-54200676283f, which two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b, package lp-209801bc84507e1f2521203b) found bundled independently amendable rules with different legal bases; this record holds one of them. Quotations re-checked against the archived texts; the original keeps its text and history. This record: full-day-only rule.","LR5 improvement 2026-12-16 (second): a blind final review (run-lr5-opus-w14-g1-fb) found that binding text exists in the archive although the record called its basis unknown. Art. 99, 3° now leads, with art. 44 as context and art. 74, § 1 as exception; the E21 wording stays as labelled guidance; the stale note that the ministerial decree was not searched was replaced (final review -fa).","Bad weather (context, not restated): bad weather suspends the contract under art. 50 of the Act of 3 July 1978 (lk-c864a32d-4bb8-4d51-abe8-40c7b63222b1). For a construction worker under joint committee 124 whose work begun is stopped by bad weather, the wage for the rest of that day is held in lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75 (art. 1bis of the royal decree of 16 December 1981) and lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d (art. 2, half wage with the subsistence fund paying the complement); that such a day is not a day without wage under arts. 44 and 46, § 1, 1°, of the unemployment royal decree (lk-82be730d-22cb-4c07-b5a9-6385be482921) is a reading, as no archived text says so expressly.","LR5 improvement 2026-12-16: two blind Opus final reviews (run-lr5-opus-w14-fin2-fa and -fb, package lp-279d5a49dd053c8e2c4d3930) found that lk-7313b2b6-bc97-4d1d-816c-ce3854b4a824 (bad weather, leaflet E29) stated the same art. 99, 3° rule with the same quotations. Merged: this record is the survivor and now covers temporary unemployment for any cause; it carries over the E29 wording (e10, e11; quotes re-checked against passage p-5aafbe7c4992e3984758d13d) as labelled guidance, the binding context of art. 46, § 1, first paragraph, 1° (e13, e14, checked against passage p-754a243ed6ab447205274a03), and art. 50, first paragraph, of the Act for the bad-weather actor (e12); the interrupted-day wage is referenced, not restated; MERGED_FROM edge added. The merge session run-lr5-opus-w14-surv-fix added the art. 46 condition, which the earlier draft of this merge had left out.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-11ed7d68-ff3b-4b48-9219-54200676283f","evidenceIds":["e1","e5"],"note":"Atomic successor: temporary unemployment only for a full working day (RVA guidance)."},{"type":"MERGED_FROM","target":"lk-7313b2b6-bc97-4d1d-816c-ce3854b4a824","evidenceIds":["e5","e10"],"note":"The merged record stated the same art. 99, 3° rule (same quotation e5) for bad weather with leaflet E29; its E29 wording is carried over here as labelled guidance."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e15"],"note":"The latest part used is the exception based on art. 28, § 3, of the royal decree of 25 November 1991, changed by art. 96 of the Programme Act of 18 July 2025 according to the Justel footnote. The core rule in art. 99, 3°, applies since 1 January 2003; before this date the exception was different."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-59d3fab5-c421-4b53-918b-526ed345cbde

- inputSha256: `36b40e95d0c908eb4d946eb7914d911d52d0586987fadc915a0548645407948f`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-44faf1e9410006f5b021f06d (context), unemployment-royal-decree-1991/p-09073563713e41f1113ce950 (cited), unemployment-royal-decree-1991/p-99cb6f76546bb550f447f382 (context), unemployment-royal-decree-1991/p-c091b778353df4861c785c80 (context), unemployment-royal-decree-1991/p-54a7c7031e0632d9a94024d3 (cited), unemployment-royal-decree-1991/p-73df3713619ef354e1a36938 (cited), unemployment-royal-decree-1991/p-4b3fd2bdf70af1226cbb3f35 (context), unemployment-royal-decree-1991/p-b411e7b8c53a3c70aa0db990 (context), unemployment-royal-decree-1991/p-942c282d94827f2a223fb786 (cited), unemployment-royal-decree-1991/p-9d5cee8bc4956e08ffae49ad (context), unemployment-royal-decree-1991/p-6181108e8766bb6c8fe7cd24 (context), unemployment-royal-decree-1991/p-a5992b3545b9b89970a0c231 (cited), unemployment-royal-decree-1991/p-010dd0236a64d9c09a98dfc6 (context), unemployment-royal-decree-1991/p-4d3cc8d4c7d076c12e25573c (context), unemployment-royal-decree-1991/p-77552b50fdb7796780024d7c (cited), unemployment-royal-decree-1991/p-547fe6500b55acaf9ba760a5 (context), rva-temporary-unemployment-strike-lockout/p-bc19792938b915733a37b917 (context), rva-temporary-unemployment-strike-lockout/p-2313fb39aa34f75e83eff1de (cited), rva-temporary-unemployment-strike-lockout/p-24822126d46e3a60e76bb320 (context), rva-infosheet-e21-construction-economic-causes/p-3347caa917c69a32aec35fb3 (context), rva-infosheet-e21-construction-economic-causes/p-fe5910d068de22fade52489a (cited), rva-infosheet-e21-construction-economic-causes/p-bf9050e53d9e29c369e75b08 (context), rva-infosheet-e14-c4-unemployment-certificate/p-b3726b7282aaaba755ea75fe (context), rva-infosheet-e14-c4-unemployment-certificate/p-ec09eca6d69bc61f6eb297a4 (cited), rva-infosheet-e14-c4-unemployment-certificate/p-2a71af94c932a92db69df341 (context), rva-infosheet-e14-c4-unemployment-certificate/p-c37c50a1004146795235031a (context), rva-infosheet-e14-c4-unemployment-certificate/p-ad5fe6eb4244821b0ae9f4aa (cited), rva-infosheet-e14-c4-unemployment-certificate/p-eac9044017ecc2ce9862b614 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-66f54174e6fbd204d08b33ed (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-a6f96cd616974b411b96d092 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-2cf6bda1f2492f403d40c85c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59d3fab5-c421-4b53-918b-526ed345cbde","kind":"financial","title":"Unemployment royal decree arts. 99, 106, 107 and 109: temporary unemployment benefits are counted per month as (P x 6) / Q, where P is the unpaid hours of temporary unemployment, counting only full lost working days","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"Q : [1 de contractueel gemiddelde wekelijkse arbeidsduur, verhoogd met de betaalde uren inhaalrust ingevolge een regeling tot vermindering van de arbeidsduur"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"S : de gemiddelde wekelijkse arbeidsduur van de maatpersoon"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"P: het aantal uren waarop de werknemer tijdelijk werkloos werd gesteld in de beschouwde maand en waarvoor geen loon verschuldigd is;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"voor zover geen afwijking voorzien werd krachtens artikel 74,"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"slechts rekening gehouden met het verlies van een volledige arbeidsdag, zoals bepaald door het (normaal werkrooster van de betrokken werknemer);"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-54a7c7031e0632d9a94024d3","quote":"kunnen in geval van tijdelijke werkloosheid uitkeringen genieten voor de uren van tijdelijke werkloosheid."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-54a7c7031e0632d9a94024d3","quote":"(P x 6) / Q"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-54a7c7031e0632d9a94024d3","quote":"Wanneer de decimale breuk van het bekomen resultaat minder dan 0,25 bedraagt, wordt het resultaat naar de lagere eenheid afgerond;"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-54a7c7031e0632d9a94024d3","quote":"wordt het resultaat naar 0,50 afgerond;"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-54a7c7031e0632d9a94024d3","quote":"wordt het resultaat naar de hogere eenheid afgerond."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-73df3713619ef354e1a36938","quote":"(P x 6) / S"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-942c282d94827f2a223fb786","quote":"voor de tijdelijk werkloze die uitkeringen geniet overeenkomstig artikel 106, voor elke zondag en elke gewone dag van inactiviteit"},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-942c282d94827f2a223fb786","quote":"behalve indien deze activiteit uitgeoefend wordt in het kader van zijn normale arbeidsregeling."},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-54a7c7031e0632d9a94024d3","quote":"De voltijdse werknemer en de deeltijdse werknemer met behoud van rechten die geen inkomensgarantie-uitkering geniet"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-73df3713619ef354e1a36938","quote":"De deeltijdse werknemer met behoud van rechten, niet bedoeld in artikel 106, kan in geval van tijdelijke werkloosheid uitkeringen genieten voor de uren van tijdelijke werkloosheid."},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-a5992b3545b9b89970a0c231","quote":"In afwijking van artikel 44 kunnen de werknemers bedoeld in artikel 28, "},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-a5992b3545b9b89970a0c231","quote":"uitkeringen genieten voor halve werkloosheidsdagen."},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-77552b50fdb7796780024d7c","quote":"de havenarbeiders van Antwerpen, Gent, Oostende, Brussel en Vilvoorde, Brugge en Zeebrugge"},{"id":"e19","sourceId":"rva-temporary-unemployment-strike-lockout","passageId":"p-2313fb39aa34f75e83eff1de","quote":"Werknemers kunnen maar tijdelijk werkloos worden gesteld voor een volledige arbeidsdag zoals bepaald in het arbeidsreglement."},{"id":"e20","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-fe5910d068de22fade52489a","quote":"Opgelet: u kan de arbeider slechts tijdelijk werkloos stellen voor een volledige arbeidsdag, d.w.z. voor het totaal aantal uren waarop hij normaal die dag zou hebben gewerkt."},{"id":"e21","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-ec09eca6d69bc61f6eb297a4","quote":"U vult hier de normale gemiddelde wekelijkse arbeidsduur in van uw werknemer, met inbegrip van de bezoldigde inhaalrust in het kader van een arbeidsduurvermindering."},{"id":"e22","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-ec09eca6d69bc61f6eb297a4","quote":"Bij het bepalen van de normale arbeidsduur mag dus geen rekening worden gehouden met gepresteerde overuren, afwezigheden wegens ziekte, tijdelijke werkloosheid, (ongewettigde) afwezigheden ..."},{"id":"e23","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-ad5fe6eb4244821b0ae9f4aa","quote":"De referentiepersoon werkt 40 uur per week – 5 dagen van 8 uur – en heeft 12 betaalde rustdagen per jaar."},{"id":"e24","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-ad5fe6eb4244821b0ae9f4aa","quote":"Dit is de situatie in de bouwsector."},{"id":"e25","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-a6f96cd616974b411b96d092","quote":"(PX6) / Q"},{"id":"e26","sourceId":"unemployment-royal-decree-1991","passageId":"p-77552b50fdb7796780024d7c","quote":"(1)<W 2025-07-18/06, art. 96, 329; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"A temporarily unemployed full-time worker, or part-time worker with retained rights who receives no income-guarantee allowance (art. 106); other part-time workers with retained rights fall under art. 107.","evidenceIds":["e14","e6","e15"]},"action":{"text":"Receives benefits for the hours of temporary unemployment; the number of daily benefits per month is (P x 6) / Q, rounded down below 0.25, to 0.50 from 0.25 to below 0.75, and up from 0.75.","evidenceIds":["e6","e7","e8","e9","e10"]},"conditions":[{"text":"P is the number of hours in the month for which the worker was put on temporary unemployment and no wage is due; unless a derogation under art. 74 applies, only the loss of a full working day according to the worker's normal schedule counts. Art. 74, § 1 allows benefits for half days of unemployment only to the workers of art. 28, § 3, 1° (dock workers of the named ports; 3° is repealed) and to categories the Minister sets after advice of the management committee.","evidenceIds":["e3","e4","e5","e16","e17","e18"]},{"text":"Q is the contractual average weekly working time plus paid recovery-rest hours under a working-time-reduction scheme; for other part-time workers with retained rights (art. 107) the formula uses S, the reference person's average weekly working time.","evidenceIds":["e1","e2","e11"]},{"text":"RVA's employer page on strike and lock-out (guidance, not law) reads the full-day rule the same way: incomplete working days cannot be declared as temporary unemployment, and workers who normally work a whole day cannot be put on temporary unemployment for half a day.","evidenceIds":["e19"]},{"text":"RVA's employer leaflet E21 on temporary unemployment for economic causes in construction (guidance, not law) states the full-day rule for construction workers themselves: a worker can only be put on temporary unemployment for a full working day, that is for all the hours he would normally have worked that day; a worker who normally works 8 hours cannot be put on temporary unemployment for 4 hours. The leaflet names no half-day exception for construction.","evidenceIds":["e20"]},{"text":"RVA's employer leaflet E14 on the C4 form (guidance, not law) explains factor Q as the normal average weekly working time, including paid recovery rest under a working-time reduction, as the contract provides it; overtime worked, sickness, temporary unemployment and other absences are left out. Its example 6, which it calls 'the situation in the construction sector', is a reference person working 40 hours a week (5 days of 8 hours) with 12 paid rest days a year, giving Q = S = 40. The worker leaflet T66 (guidance, not law) gives the same formula (P x 6) / Q.","evidenceIds":["e21","e22","e23","e24","e25"]}],"exceptions":[{"text":"Art. 109: one benefit unit is deducted for each Sunday or normal inactive day, between the first actual unemployment day and month end, on which the temporarily unemployed worker carried out an activity, unless within his normal working arrangement.","evidenceIds":["e12","e13"]}],"limitations":["Research package rq-37f4fc1975cc0eb91edd608a214a0a99 and rq-8f17b8c569a255f60fc2b2326ca795e0; passages cited: p-09073563713e41f1113ce950, p-54a7c7031e0632d9a94024d3, p-73df3713619ef354e1a36938, p-942c282d94827f2a223fb786.","9 December 2026, archived texts: arts. 74 and 28, § 3 were read in the first follow-up. A text search of the saved ministerial decree of 26 November 1991 found no provision referring to art. 74, so no ministerial category covering construction workers was found; an empty search does not prove that none exists. RVA's page on strike and lock-out (rva-temporary-unemployment-strike-lockout, not law), saved since, states the full-day rule without naming any exception for construction; it does not settle whether a ministerial category exists. Arts. 99 and 106-109 are in two packages; cited jointly.","The cited articles do not say who computes or pays the benefit. Art. 109, § 3 excludes the workers of art. 28, § 3, 1° and 3°: dock workers (1°); 3° is repealed from 1 March 2026 per the Justel footnote. The apprentice variant of Q and the apprentice rules of art. 106 are left out.","9 December 2026, later saved texts: RVA leaflets E21 (construction, economic causes), E14 (C4 form, factors Q and S) and T66 (benefit amount), all guidance and not law, were read and added. E21 states the full-day rule for construction workers and names no exception, which answers the practical question for a construction company as far as guidance can. The French text of the ministerial decree of 26 November 1991 (unemployment-ministerial-decree-1991-11-26-fr), saved since, was searched as well: a text search found no reference in it to art. 74 of the royal decree (the decree's own art. 74 is repealed). Whether a ministerial category under art. 74, § 1 exists in another text is therefore still not established. The value Q = S = 40 for construction is RVA's example, not a rule of the decree; a company's own Q follows from its contracts and working-time scheme.","For Flie: the employer's monthly declaration of temporary-unemployment hours and full lost days per worker (ASR scenario 5, see lk-7e93aa8b-de37-4004-b965-2ad849022154 and lk-995285c7-8619-456b-9b7d-3b1b3dd1ce1a) is what feeds P; Flie can show recorded unemployment days but must not compute or claim benefit amounts.","Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (legislation; Justel text updated to 14 October 2026). The passages have no recorded versionId. Later amendments, ministerial implementing rules, regional variants and the authentic Belgian Official Gazette wording were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e26"],"note":"The latest part used is art. 28, § 3, of the royal decree of 25 November 1991, changed by art. 96 of the Programme Act of 18 July 2025 according to the Justel footnote. The definitions in art. 99 are older (point 1° since 1 July 2015), so they applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-620cc963-8226-4486-8f3c-21d7ff28764e

- inputSha256: `26d051143f426c9c8ebcedd4066f340763fa1280a4de121359d25bbd81a402b9`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (cited), unemployment-royal-decree-1991/p-ae8779dc25c0b4adcddaad6a (cited), unemployment-ministerial-decree-1991/p-5440eedbdc4c04b48bc75f61 (context), unemployment-ministerial-decree-1991/p-3307f104f5ebc0f2e7d7b0b5 (cited), unemployment-ministerial-decree-1991/p-1920858742278a965f7bd775 (context), unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-620cc963-8226-4486-8f3c-21d7ff28764e","kind":"definition","title":"Unemployment royal decree arts. 44 and 45: benefits require being without work and wage through circumstances beyond one's will; work includes activity for a third party for a wage or benefit that can contribute to the upkeep of the worker or the family and any own activity that can enter economic exchange","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"Een werkloze kan, mits akkoord van de directeur, een vrijwillige en gratis activiteit voor een privé-persoon uitoefenen, indien deze activiteit niet plaats vindt in de professionele sfeer en de activiteit het voorwerp uitgemaakt heeft van een voorafgaandelijke aangifte bij het werkloosheidsbureau."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"De voorafgaandelijke aangifte bedoeld in het vorig lid moet schriftelijk worden gedaan"},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :\n1° studies betreffende de haalbaarheid van het vooropgestelde project;\n2° het inrichten van lokalen en het aanleggen van het materiaal;\n3° het leggen van contacten nodig voor de inwerkingstelling van het project."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-ae8779dc25c0b4adcddaad6a","quote":"De afwijking voorzien in het voorgaande lid geldt slechts gedurende ten hoogste zes maanden en kan slechts eenmaal verleend worden."},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-ae8779dc25c0b4adcddaad6a","quote":"(2)<KB 2023-01-19/08, art. 1, 310; Inwerkingtreding : 07-02-2023>"}],"actor":{"text":"Any unemployed worker, including a temporarily unemployed worker.","evidenceIds":["e1"]},"action":{"text":"To receive benefits the worker must be without work and without wage through circumstances beyond his will; 'work' includes activity for oneself that can enter the economic exchange of goods and services (beyond ordinary management of one's own property) and activity for a third party for which the worker receives any wage or material benefit that can contribute to the upkeep of the worker or the family.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Activity for a third party is presumed, until proven otherwise, to yield a wage or material benefit.","evidenceIds":["e4"]}],"exceptions":[{"text":"Certain activities are not work, such as non-commercial leisure activities meeting cumulative conditions, unpaid artistic training, guardianship of unaccompanied minors and some volunteer firefighting.","evidenceIds":["e5","e9"]},{"text":"Ministerial rules (ministerial decree of 26 November 1991, art. 18): with the director's agreement an unemployed person may do a voluntary, unpaid activity for a private person if it is outside the professional sphere and was declared beforehand in writing to the unemployment office; no decision within 12 working days of a complete declaration counts as acceptance.","evidenceIds":["e6","e7","e8"]},{"text":"An unemployed person who prepares to set up as self-employed or to found an undertaking may, after a prior declaration to the unemployment office, keep benefits while doing feasibility studies, fitting out premises and installing equipment, and making the contacts needed to start (art. 45). This applies for at most six months and can be granted only once.","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-84f2f66f75d40a683bcd6e10, p-3ea12490a08480f257e205d9).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","For Flie, attendance by a worker on a declared temporary-unemployment day may be work in this sense; Flie should show such a day as a conflict for the office rather than silently record it. Whether a given attendance is work under art. 45 is not decided here. 9 December 2026 follow-up: the ministerial rule on voluntary activity for a private person (art. 18 of the ministerial decree, source unemployment-ministerial-decree-1991) is now recorded.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-ministerial-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the upkeep element of art. 45, first paragraph, 2° and the derogation for preparing a self-employed activity are now stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-07","evidenceIds":["e12"],"note":"The latest part used is the wording on volunteer firefighting in art. 45 of the royal decree of 25 November 1991, from art. 1 of the royal decree of 19 January 2023 according to the Justel footnote. The other parts are older (1 August 2006 and 1 October 2022); an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6bc0cfd3-b35e-4f77-9326-6882973de31a

- inputSha256: `5cbc759b50bee82d25e40a0cbffd01641b3c710fa13fcb4ae8133df5194c0351`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-109c529bb8b4abe95b4dc4da (context), unemployment-royal-decree-1991/p-4119770423d9dea987d8737e (cited), unemployment-royal-decree-1991/p-52a91765ccd37ac7ec2641ff (context), unemployment-royal-decree-1991/p-aab530b77954c36a0f6c1663 (context), unemployment-royal-decree-1991/p-022027babebce3263ebc4ae9 (cited), unemployment-royal-decree-1991/p-30cc6df5da2c53eca88191ad (context), unemployment-ministerial-decree-1991/p-a48fb51e73bd2e797c703259 (context), unemployment-ministerial-decree-1991/p-4433ffbb6664d45953b28a42 (cited), unemployment-ministerial-decree-1991/p-5ef66dabc9e8818e18945b72 (context), rva-infosheet-e21-construction-economic-causes/p-992e5d040aacb64d17a06d67 (context), rva-infosheet-e21-construction-economic-causes/p-6e9ff955806ecdf336802a23 (cited), rva-infosheet-e21-construction-economic-causes/p-ec097bd1139d1a17eab492c8 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-4d16087473c60ef80c6e9091 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-96f2fd1f660ca49c6a139648 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-524144880a6043c368bc9a6a (context), rva-infosheet-e21-construction-economic-causes/p-6168bb8b8fde9df59a521ba9 (context), rva-infosheet-e21-construction-economic-causes/p-329d1fba27b19a8ac985b972 (cited), unemployment-royal-decree-1991/p-5ab5e847249b6339b1561214 (cited), unemployment-royal-decree-1991/p-6b4a41ba21b9a70943997d0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6bc0cfd3-b35e-4f77-9326-6882973de31a","kind":"obligation","title":"Unemployment royal decree arts. 133 § 1, 4° and 148, 2°: a temporarily unemployed worker must file a benefit dossier at the first day of temporary unemployment claimed, after 36 months without such benefits, after a change of Q or S, with a new employer, and in each 1 October-30 September period for a higher benefit","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"Een dossier bevattende een uitkeringsaanvraag en alle stukken welke de directeur nodig heeft om over het recht op uitkeringen te beslissen en het bedrag ervan te bepalen, moet bij de uitbetalingsinstelling ingediend worden door:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"a) bij de eerste dag tijdelijke werkloosheid"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"bij de eerste dag van tijdelijke werkloosheid gelegen na een onderbreking van het genot van de uitkeringen als tijdelijk werkloze gedurende ten minste 36 kalendermaanden;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"b) bij de eerste dag tijdelijke werkloosheid waarvoor hij uitkeringen wenst te bekomen na iedere wijziging van de factor Q of van de factor S, bedoeld in artikel 99;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"wordt ambtshalve door de uitbetalingsinstelling ingediend;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"c) bij de eerste dag tijdelijke werkloosheid, waarvoor hij uitkeringen wenst te bekomen na de indiensttreding bij een nieuwe werkgever;"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"bij de eerste dag tijdelijke werkloosheid gelegen in elke periode van 1 oktober tot 30 september van het daarop volgende jaar, indien de werknemer een hogere uitkering wenst te bekomen;"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"[11 de aanvraag die uitsluitend valt onder toepassing van deze littera"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-022027babebce3263ebc4ae9","quote":"vanaf 1 oktober, volgend op de datum van de uitkeringsaanvraag als tijdelijk werkloze;"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"de aanvraag die uitsluitend valt onder de toepassing van deze littera"},{"id":"e11","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :"},{"id":"e12","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd."},{"id":"e13","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133, "},{"id":"e14","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd"},{"id":"e15","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-6e9ff955806ecdf336802a23","quote":"De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 16 juni. De uitkeringsaanvraag moet op het werkloosheidsbureau toekomen ten laatste op 31 augustus."},{"id":"e16","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-6e9ff955806ecdf336802a23","quote":"De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 1 september. De uitkeringsaanvraag moet ten laatste op 30 november toekomen op het werkloosheidsbureau."},{"id":"e17","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen"},{"id":"e18","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"Als u zich in een van de laatste 2 situaties bevindt, wordt de aanvraag automatisch ingediend door uw uitbetalingsinstelling (vakbond of Hulpkas voor Werkloosheidsuitkeringen) en moet u zelf geen uitkeringsaanvraag indienen."},{"id":"e19","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-329d1fba27b19a8ac985b972","quote":"U moet bij de aanvang van de werkloosheid én op uw eigen initiatief, een ASR scenario 2 verrichten"},{"id":"e20","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-329d1fba27b19a8ac985b972","quote":"bij de eerste tijdelijke werkloosheid na 30/09 (in functie van de eventuele jaarlijkse herziening van het bedrag van de uitkering)."},{"id":"e21","sourceId":"unemployment-royal-decree-1991","passageId":"p-5ab5e847249b6339b1561214","quote":"(11)<KB 2024-06-20/01, art. 1, 320; Inwerkingtreding : 26-06-2024>"},{"id":"e22","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-4433ffbb6664d45953b28a42","quote":"(3)<MB 2024-06-20/03, art. 1, 131; Inwerkingtreding : 26-06-2024>"}],"actor":{"text":"The temporarily unemployed worker, through his payment institution.","evidenceIds":["e1"]},"action":{"text":"Must file a dossier with a benefit application at the payment institution at the first day of temporary unemployment for which he claims benefits, and again at the first such day after an interruption of temporary-unemployment benefits of at least 36 calendar months, after any change of factor Q or S, after starting with a new employer, and in each 1 October-30 September period if he wants a higher benefit. These are the occasions that require a dossier; the filing deadline is in the ministerial decree (see timing).","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"conditions":[{"text":"RVA guidance (not law) reads the occasions the same way as the text. Worker leaflet T66 lists a change of employer, a return to temporary unemployment after more than 36 months, a change of contractual working time and a wish for a higher benefit after a pay rise; the worker files a new application in the first two cases, and the payment institution files it automatically in the last two. Employer leaflet E21 asks the employer, on its own initiative and at the start of the unemployment, for the electronic declaration ASR scenario 2 at the worker's first temporary unemployment in the company, after an interruption of at least 36 months, after a change of factor Q or S, and at the first temporary unemployment after 30 September.","evidenceIds":["e17","e18","e19","e20"]}],"exceptions":[{"text":"An application that falls only under d) (new 1 October-30 September period) is filed ex officio by the payment institution; since 26 June 2024 (royal decree of 20 June 2024, Justel footnote 11 of art. 133) the same holds for an application that falls only under b) (change of Q or S), and each may be combined with the other.","evidenceIds":["e5","e8","e10"]}],"timing":[{"text":"Art. 148, 2°: the benefit card of a temporarily unemployed worker loses its validity from 1 October following the date of the application.","evidenceIds":["e9"]},{"text":"Ministerial decree of 26 November 1991, art. 92, § 2: for temporary unemployment the dossier must reach the unemployment office within two months from the first day of the month after the month for which benefits are claimed; within three years from that day for an application under art. 133, § 1, 4°, b) or d); and within six months from that day where the unemployment results directly or indirectly from a strike or lock-out.","evidenceIds":["e11","e12","e13","e14"]},{"text":"RVA's construction leaflet E21 (guidance, not law) illustrates the two-month term the same way as art. 92, § 2: a first day of temporary unemployment on 16 June means the application must reach the unemployment office by 31 August; a first day on 1 September means by 30 November.","evidenceIds":["e15","e16"]}],"limitations":["Research package rq-8a4855137021105c1f12119266009556 and rq-eff9f501739e61b854c2803154f18e31; passages cited: p-022027babebce3263ebc4ae9, p-4119770423d9dea987d8737e.","The filing deadlines of art. 92, § 2 of the ministerial decree were added in the follow-up of 9 December 2026; see also lk-5c3def68-cf3f-479f-bf39-992551d347bd (two-month deadline) and lk-6da8e97e-1165-4022-873b-e67a73a71ffc (C3.2 forms). The models of the documents (art. 138) were not read.","Art. 133 also has a Flemish-region variant (p-5ab5e847249b6339b1561214, p-6b4a41ba21b9a70943997d0c, p-dfe99ae272362cd1fd1cc00f). Its 4° was compared with the federal text in the follow-up of 9 December 2026: the wording is identical and only the footnote numbers differ, so the variant does not change this proposition. Which other provisions of art. 133 the variant changes, and for whom, was not examined.","9 December 2026, later saved texts: RVA leaflets T66 and E21 (guidance, not law) were read and added; they confirm the occasions, the automatic filing in the cases of b) and d) and the two-month term, and add nothing the decrees do not say. E21 tells the worker to contact his payment institution for a C3.2 form without separating the cases that the payment institution files itself; T66 makes that separation. This is a difference in detail between two leaflets, not in the rule.","For Flie: the employer's second copy of the temporary-unemployment certificate is needed in cases a) to c) (art. 137, see the separate proposition); Flie can flag a worker's first temporary-unemployment day or a change of contractual weekly hours but files nothing.","Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (legislation; Justel text updated to 14 October 2026). The passages have no recorded versionId. Later amendments, ministerial implementing rules, regional variants and the authentic Belgian Official Gazette wording were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-26","evidenceIds":["e21","e22"],"note":"The latest parts used are art. 133 of the royal decree of 25 November 1991, changed by art. 1 of the royal decree of 20 June 2024, and the matching change to the ministerial decree of 26 November 1991 on the same day according to the Justel footnote. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6ec62b8b-e485-48d7-a67c-381f7213c1a6

- inputSha256: `f5aaf967f3d8c37eadee325b1e3b66ec279f1c07cbebf07fc5695cc3b55cf8f8`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-f09acb3e8a6d4055235f8985 (context), unemployment-royal-decree-1991/p-e37d2cc2907ebd3f76f44b9a (cited), unemployment-royal-decree-1991/p-83bd8bbdc1fb0bc049cb314c (context), rva-infosheet-e21-construction-economic-causes/p-e1e67b290fd183d736c0c1eb (context), rva-infosheet-e21-construction-economic-causes/p-c080ddadf45495fa2db3c1dd (cited), rva-infosheet-e21-construction-economic-causes/p-150d33eee4dc47899d586650 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ec62b8b-e485-48d7-a67c-381f7213c1a6","kind":"prohibition","title":"Unemployment royal decree art. 154: a worker who works for an employer during notified temporary unemployment without meeting the control-card duties can be excluded from benefits for 4 to 26 weeks, or 27 to 52 weeks if in bad faith","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"kan van de uitkeringen uitgesloten worden gedurende ten minste 4 weken en ten hoogste 26 weken, doordat hij :"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"zich niet gedragen heeft naar de bepalingen van artikel 71, eerste lid, 3"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"De duur van de uitsluiting wordt bepaald op ten minste 27 weken en ten hoogste 52 weken wanneer de werkloze bovendien :"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"hetzij arbeidt voor een werkgever terwijl de schorsing van de uitvoering van zijn arbeidsovereenkomst is meegedeeld zoals voorzien door of krachtens de artikelen 49, 50 of 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en de verplichtingen van het eerste lid niet naleeft ten einde te kwader trouw uitkeringen te verkrijgen waarop hij geen recht heeft;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"hetzij arbeidt voor een werkgever terwijl hij weet of moet weten, inzonderheid omdat hij van deze werkgever nooit sociale documenten heeft ontvangen"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"Bij herhaling mag de duur van de uitsluiting niet minder bedragen dan het dubbele van de vorige sanctie"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"Bij herhaling verliest hij het recht op uitkeringen."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"die de aangifte heeft verricht bedoeld in artikel 71ter,"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"(4)<KB 2024-07-09/07, art. 5, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"voor zover hij op het ogenblik van de vordering een activiteit verricht bedoeld in artikel 45."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"De uitsluiting houdt eerst op wanneer de werkloze opnieuw voldoet aan de toelaatbaarheidsvereisten gesteld door de"},{"id":"e12","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-c080ddadf45495fa2db3c1dd","quote":"Vanaf 01.01.2025 moet de werknemer de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch invullen."},{"id":"e13","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-c080ddadf45495fa2db3c1dd","quote":"Zo moet de arbeider o.a. (vóór de aanvang van de arbeid) alle arbeidsprestaties vermelden die hij verricht voor zichzelf of voor een derde, alsook de ziektedagen, de vakantiedagen en de niet-gepresteerde dagen gedekt door loon."},{"id":"e14","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-c080ddadf45495fa2db3c1dd","quote":"Op het einde van de maand moet de arbeider de elektronische controlekaart eC3.2 versturen naar zijn uitbetalingsinstelling"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"(5)<W 2025-07-18/06, art. 186, 329; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"The unemployed worker, including a temporarily unemployed worker.","evidenceIds":["e1"]},"action":{"text":"Can be excluded from benefits for 4 to 26 weeks when he received or could receive undue benefits because he did not comply with the control duties of art. 71, first paragraph, 3° or 4° (or art. 71ter, § 2), or with art. 71, first paragraph, 5° where he was performing an activity within the meaning of art. 45 at the time of the request.","evidenceIds":["e1","e2","e10"]},"conditions":[{"text":"27 to 52 weeks when he moreover works for an employer while the suspension of his contract was notified under arts. 49, 50 or 51 of the Employment Contracts Act and ignores those duties in order to obtain undue benefits in bad faith, or works for an employer he knows or should know did not declare him. The provision lists two further aggravated cases (bad-faith part-time work; self-employed work of a professional character) not detailed here.","evidenceIds":["e3","e4","e5"]},{"text":"What the control duties mean in practice for a construction worker, according to RVA's employer leaflet E21 (guidance, not law): since 1 January 2025 the worker must fill in the temporary-unemployment control card electronically (eC3.2). From the first unemployment day he records on it, before starting work, all work he does for himself or for a third party, and also sickness days, holidays and unworked days covered by wage; at the end of the month he sends the card to his payment institution and confirms the sending.","evidenceIds":["e12","e13","e14"]}],"exceptions":[{"text":"Not applicable to an unemployed person who made the declaration referred to in art. 71ter, § 3, first and second paragraphs (wording as amended from 1 January 2025).","evidenceIds":["e8","e9"]}],"quantities":[{"text":"4-26 weeks; on repetition at least double the previous sanction (max 52 weeks). 27-52 weeks in the aggravated cases; on repetition of those, loss of the right to benefits until the admissibility conditions (arts. 30 and 33) are met again.","evidenceIds":["e1","e3","e6","e7","e11"]}],"limitations":["Research package rq-eff9f501739e61b854c2803154f18e31; passages cited: p-e37d2cc2907ebd3f76f44b9a.","Arts. 71 and 71ter (control-card duties, electronic eC3.2) are outside this package; see lk-d5c114f0-b082-438b-b34c-d15747e36503.","9 December 2026, later saved texts: RVA leaflet E21 (rva-infosheet-e21-construction-economic-causes, guidance, not law) was read and added for the practical content of the control-card duties. It is no source for the sanction itself, which rests on art. 154 alone.","For Flie: a check-in recorded on a day the employer declared as temporary unemployment is exactly the conflict these duties address; Flie should surface such conflicts to the office rather than silently accept them, and must not decide on benefits.","Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (legislation; Justel text updated to 14 October 2026). The passages have no recorded versionId. Later amendments, ministerial implementing rules, regional variants and the authentic Belgian Official Gazette wording were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e15"],"note":"The latest part used is the rule on repeated sanctions in art. 154 of the royal decree of 25 November 1991, changed by art. 186 of the Programme Act of 18 July 2025 according to the Justel footnote. The other parts are older (the art. 71ter exception since 1 January 2025); an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7185aca2-ee13-4646-99b3-a0a22dd653ab

- inputSha256: `1702805081517d1b13e12685c819609271a9f133e3373b69071f59d6cfe06c7e`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-0b9ae8025705010d443c2273 (context), unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (cited), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (context), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), unemployment-royal-decree-1991/p-b5bba7cf68e41e6eaae4606b (cited), unemployment-royal-decree-1991/p-557ab57ebb49a58375857ce3 (context), rva-infoblad-e29-construction-bad-weather/p-ba5839325e790f008a2bc06b (context), rva-infoblad-e29-construction-bad-weather/p-ef02f57890546e6dcefb4705 (cited), rva-infoblad-e29-construction-bad-weather/p-7b8aa990b25ee391b40ffc84 (context), unemployment-royal-decree-1991/p-109c529bb8b4abe95b4dc4da (context), unemployment-royal-decree-1991/p-4119770423d9dea987d8737e (cited), unemployment-royal-decree-1991/p-52a91765ccd37ac7ec2641ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7185aca2-ee13-4646-99b3-a0a22dd653ab","kind":"obligation","title":"Unemployment royal decree arts. 137, § 1, 2°, c), and 138bis: where the temporarily unemployed worker must file a benefit application (art. 133, § 1, 4°, a) to c)), the employer provides on its own initiative the second copy of the temporary-unemployment certificate with the data for the application, transmitted electronically (leaflet E29 calls this ASR scenario 2)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"De werkgever overhandigt uit eigen beweging:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28,"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"een tweede exemplaar van het \" bewijs van tijdelijke werkloosheid \", vermeldend de gegevens vereist voor de uitkeringsaanvraag;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"De werkgever, zijn aangestelde of lasthebber moet op de wijze en binnen de voorwaarden bepaald door de wet van 24 februari 2003"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"door middel van een elektronische techniek overmaken."},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"bezorgt de werkgever, zijn aangestelde of lasthebber onmiddellijk aan de sociaal verzekerde een afschrift van de in het eerste lid bedoelde elektronische mededelingen."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"(4)<KB 2024-07-09/07, art. 4, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e8","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-ef02f57890546e6dcefb4705","quote":"Als de werknemer een uitkeringsaanvraag moet indienen, moet u een ASR scenario 2 invoeren."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"waarvoor hij uitkeringen wenst te bekomen en bij de eerste dag van tijdelijke werkloosheid gelegen na een onderbreking van het genot van de uitkeringen als tijdelijk werkloze gedurende ten minste 36 kalendermaanden;"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"bij de eerste dag tijdelijke werkloosheid waarvoor hij uitkeringen wenst te bekomen na iedere wijziging van de factor Q of van de factor S"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"bij de eerste dag tijdelijke werkloosheid, waarvoor hij uitkeringen wenst te bekomen na de indiensttreding bij een nieuwe werkgever;"}],"actor":{"text":"Employer of a worker whose performances are temporarily reduced or suspended under arts. 26, 28, 1°, 49, 50, 51 or 77/4 of the Act of 3 July 1978 (including bad-weather suspension under art. 50).","evidenceIds":["e1","e2"]},"action":{"text":"Provides, on its own initiative, a second copy of the temporary-unemployment certificate stating the data required for the benefit application, and transmits those data electronically under art. 138bis, § 1, in the manner set under the Act of 24 February 2003.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Only in the cases of art. 133, § 1, 4°, a) to c): the first day of temporary unemployment for which the worker wants benefits, and the first such day after an interruption of benefits as temporarily unemployed of at least 36 calendar months; the first such day after any change of the factor Q or S; and the first such day after joining a new employer.","evidenceIds":["e9","e10","e11"]},{"text":"The employer, its appointee or mandatary immediately gives the insured person a copy of the electronic communication.","evidenceIds":["e6"]},{"text":"RVA guidance E29 (not law) names this the ASR scenario 2, to be entered where the worker must file a benefit application; equating the scenario with the art. 137 document is a reading.","evidenceIds":["e8"]}],"timing":[{"text":"Art. 138bis, § 1, applies in the wording given by the royal decree of 9 July 2024, art. 4, in force 1 January 2025.","evidenceIds":["e7"]}],"limitations":["Split in LR5 from lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3; passages: p-03f9c371ff57b0670446cdde (art. 137), p-b5bba7cf68e41e6eaae4606b (art. 138bis), p-4119770423d9dea987d8737e (art. 133), p-ef02f57890546e6dcefb4705 (leaflet E29, guidance).","Sources: royal decree of 25 November 1991 on unemployment rules, archived Justel consolidated text (unemployment-royal-decree-1991, updated to 14 October 2026). Passages have no version ID; amendments after the archived copy were not verified. The extraction renders the section and degree signs as U+FFFD, so quotes stop before them. RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, archive title: update of 16 June 2026) and RVA page E53 (rva-temporary-unemployment-electronic-communication, update of 20 September 2024) are administrative guidance (INSTRUCTION), not law.","Art. 138bis was inserted by the royal decree of 20 January 2017 and amended by the royal decree of 9 July 2024, art. 4, in force 1 January 2025; under art. 7 of that decree the earlier wording of arts. 137 and 138bis stayed applicable until 30 June 2025 (at the latest 31 December 2025) for employers and workers admitted to the paper control-card transition. The model and content of the documents are set by the RVA management committee (art. 138, not re-read here). Art. 133, § 1, 4°, b) states that an application falling only under b) (or d)) is filed ex officio by the payment institution; whether the employer's second copy is then still required was not established.","The ASR scenario 2 name and its technical content come from the RVA and social-security guidance; the binding duty is the art. 137 document and its electronic transmission under art. 138bis. Overlap: lk-a23edc8c-7d33-4079-8c80-fe53b8dba75c records art. 137, §§ 1 and 2, as a whole.","For Flie: recorded temporary-unemployment days and hours are input the company or its social secretariat needs for this declaration; Flie must not claim to send it or that it was accepted.","LR5 improvement 2026-12-16: split from lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3 after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4); the binding basis of the ASR scenario 2 duty, reported as not located, is art. 137, § 1, 2°, c), with art. 138bis of the unemployment royal decree (archived, read now).","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3","evidenceIds":["e1"],"note":"Atomic successor: the ASR scenario 2 duty (unemployment royal decree arts. 137 and 138bis)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7"],"note":"The latest part used is art. 138bis of the royal decree of 25 November 1991 on electronic transmission, changed by art. 4 of the royal decree of 9 July 2024 according to the Justel footnote. The duty in art. 137 to give the certificate is older; an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-penal-code-2010 p-b9c7ba80daa455162db6f616 (context by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
§ 2. Alle personen die toegang hebben tot de databank epv, het eDossier-platform of de Ginaa-databank
moeten de nodige maatregelen nemen om het vertrouwelijk karakter te garanderen van de persoonsgegevens
die opgenomen zijn in deze databanken en om te garanderen dat deze gegevens enkel gebruikt zullen worden
met het oog op de in de artikelen 100/6, derde lid, 100/11, tweede lid en 100/12/3, § 2, bedoelde doeleinden.
Iedere inbreuk op de in het eerste lid bedoelde geheimhoudingsplicht wordt bestraft overeenkomstig [2 artikel
352]2 van het Strafwetboek.]1
----------
(1)<W 2023-05-13/17, art. 32, 060; Inwerkingtreding : 22-06-2023>
(2)<W 2026-03-16/16, art. 20, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5/1. [1 - Bepalingen betreffende de bescherming van natuurlijke personen in verband met de
verwerking van persoonsgegevens in het sociaal strafrecht.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 59, 030; Inwerkingtreding : 10-09-2018>
Pagina 53 van 130 Copyright Belgisch S taatsblad 10-09-2026
Afdeling 1. [1 - Het recht op informatie bij de verzameling van persoonsgegevens en op mededeling van
persoonsgegevens.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 60, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-35cc91203df1c3730eb7aa5e (cited by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
Art. 100/14.[2 Het recht op informatie bij de verzameling van persoonsgegevens]2
[1 § 1. In afwijking van de artikelen 13 en 14 van verordening (EU) 2016/679 van 27 april 2016 van het
Europees Parlement en de Raad betreffende de bescherming van natuurlijke personen in verband met de
verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van
richtlijn 95/46/EG (algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van
de sociale zekerheid te waarborgen, en voor zover artikel 14, § 5, d), in het specifieke geval niet kan worden
ingeroepen, kan het recht op informatie worden uitgesteld, beperkt of uitgesloten voor wat betreft verwerkingen
van persoonsgegevens waarvan hetzij de sociale inspectiediensten bedoeld in het Sociaal Strafwetboek en in het
koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal
Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende
bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de administratieve geldboeten of de Directie van
het epv en het eDos-sier van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij
de Dienst administratieve geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale
verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de controle van de sociale verzekeringsfondsen
voor zelfstandigen, hetzij de Dienst voor administratieve controle of de Dienst voor geneeskundige evaluatie en
controle van het Rijksinstituut voor ziekte- en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en
Opsporingsdienst de verwerkingsverantwoordelijke zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-b712e8e9e4a96f5b9cedcbad (cited by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegevens die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan
noodzakelijk voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2
na de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen
die voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag
overschrijden. [2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien
anonimisering niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of
historisch onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
```

### social-penal-code-2010 p-c5b65155fefc4b90e60de39b (cited by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
§ 2. Deze afwijkingen gelden gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een
controle of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door
de voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten, alsook gedurende
de periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDos-sier
van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve
geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen,
de inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het
onderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van
personen dreigt te schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke de artikelen 13
en 14 van de algemene verordening gegevensbescherming niet van toepassing zijn, mag niet meer bedragen
dan één jaar vanaf de ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie
met toepassing van deze artikelen 13 en 14.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op gegevens die los staan van het voorwerp van
het onderzoek dat of van de controle die de weigering of beperking van informatie rechtvaardigt.
```

### social-penal-code-2010 p-fba491291268853f372377d1 (cited by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
§ 3. Bij ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie bedoeld in § 2,
derde lid, bevestigt de functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke de
ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van informatie, alsook over de redenen voor deze weigering of beperking. Die informatie
over de weigering of beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één van de
Pagina 54 van 130 Copyright Belgisch S taatsblad 10-09-2026
doelstellingen genoemd in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de verzoeken en
van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden verlengd. De
verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van
deze verlenging en van de redenen van het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
```

### social-penal-code-2010 p-833bfbf2ee87a691ff9d4faf (cited by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 61, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 33, 060; Inwerkingtreding : 22-06-2023>
Afdeling 2. [1 - Het recht op inzage van persoonsgegevens.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 62, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-fb94f78a464022bd32754c20 (context by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
Art. 100/15.[2 Het recht op inzage van persoonsgegevens]2
[1 § 1. In afwijking van artikel 15 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op inzage van de hem betreffende persoonsgegevens geheel of
gedeeltelijk worden uitgesteld en beperkt voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij
de sociale inspectiediensten bedoeld in het Sociaal Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot
uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de
datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, hetzij [2
de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de Federale
Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij de Dienst administratieve geldboeten of de
Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, hetzij de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke
zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### subcontracting-act-2024-05-15 p-bbb69e75b577cf817e218838 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 51. Artikel 108 van hetzelfde Wetboek wordt vervangen als volgt:
"Bij herhaling binnen de drie jaar die volgen op een veroordeling voor een inbreuk op de bepalingen van boek 2, kan de strafrechtelijke geldboete op het dubbele van het maximum worden gebracht.
Hoofdstuk V. van boek 1 van het Strafwetboek is niet van toepassing op de inbreuken bedoeld in boek 2.".
```

### subcontracting-act-2024-05-15 p-4722bc9e6b2f524601f93cf3 (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 52. In hetzelfde Wetboek wordt een artikel 110/1 ingevoegd, luidende:
"Art. 110/1. Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij wetens en willens gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze van de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties.".
```

### subcontracting-act-2024-05-15 p-d64edfa2ade53bb4e79c7b3e (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 53. Artikel 111 van hetzelfde Wetboek wordt vervangen als volgt:
"In geval van herhaling binnen de drie jaar die volgen op een administratieve of gerechtelijke beslissing tot schuldigverklaring, op een administratieve beslissing tot oplegging van een administratieve geldboete van niveau 1, 2, 3 of 4 of op een gerechtelijke beslissing tot veroordeling tot een sanctie van niveau 1, 2, 3 of 4, kan het bedrag van de administratieve geldboete op het dubbele van het maximum worden gebracht.
Deze termijn van drie jaar gaat in op de dag waarop de administratieve beslissing niet meer vatbaar is voor beroep of op de dag waarop de gerechtelijke beslissing in kracht van gewijsde is gegaan.
De termijn wordt van de zoveelste tot de dag vóór de zoveelste berekend, vanaf de dag na de handeling of gebeurtenis die er aanleiding toe geeft.
Deze regels zijn ook van toepassing in geval van herhaling binnen de voormelde termijn van drie jaar die volgt op een administratieve beslissing tot schuldigverklaring of tot het opleggen van een administratieve geldboete van een overheid die afhangt van de gefedereerde entiteiten, voor inbreuken van sociaal strafrecht, of op gerechtelijke beslissingen tot veroordeling of tot schuldigverklaring met betrekking tot deze inbreuken.".
```

### subcontracting-act-2024-05-15 p-28bc6f05dfd707bb94454d4e (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 55. In artikel 114 van hetzelfde Wetboek worden de woorden "drie jaar" telkens vervangen door de woorden "vijf jaar".
```

### subcontracting-act-2024-05-15 p-f78d2c0b224c1d9e18ad40aa (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 56. In hetzelfde Wetboek wordt een artikel 115/1 ingevoegd, luidende:
"Art. 115/1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij wetens en willens gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet nemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4.".
```

### subcontracting-act-2024-05-15 p-757be9122a2eab342a99f905 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 57. In artikel 116 van hetzelfde Wetboek, gewijzigd bij de wet van 11 november 2013, worden de volgende wijzigen meegebracht:
1° paragraaf 1 wordt aangevuld met twee leden, luidende:
"De bevoegde administratie mag ook besluiten dat de beslissing tot oplegging van een administratieve geldboete niet of slechts gedeeltelijk zal worden ten uitvoer gelegd, voor zover aan de overtreder geen administratieve geldboete werd opgelegd door een overheid van de gefedereerde entiteiten, die hoger is dan het maximum van niveau 1 na de toepassing van de vermenigvuldiging met opdeciemen en opgelegd werd tijdens de vijf jaren die de nieuwe inbreuk voorafgaan, voor inbreuken op het sociaal strafrecht.
Nochtans vormt een administratieve geldboete die vroeger werd opgelegd door een overheid van de gefedereerde entiteiten voor feiten die voortvloeien uit eenzelfde misdadig opzet, geen beletsel voor het verlenen van een uitstel.";
2° paragraaf 4 wordt aangevuld met een lid, luidende;
"Het uitstel wordt eveneens van rechtswege herroepen ingeval gedurende de proeftijd een nieuwe inbreuk begaan werd en de toepassing meebrengt van een administratieve geldboete van een hoger niveau dan de administratieve geldboete die tevoren gepaard ging met uitstel en werd opgelegd door een overheid van de gefedereerde entiteiten voor inbreuken op het sociaal strafrecht.";
3° paragraaf 5 wordt aangevuld met een lid, luidende:
"Het uitstel kan eveneens herroepen worden ingeval gedurende de proeftijd een nieuwe inbreuk is begaan die de toepassing meebrengt van een administratieve geldboete van een gelijk of lager niveau dan de administratieve geldboete die tevoren gepaard ging met uitstel en werd opgelegd door een overheid van de gefedereerde entiteit voor inbreuken op het sociaal strafrecht.";
3° paragraaf 9 wordt aangevuld met een lid, luidende:
"De arbeidsgerechten kunnen uitstel verlenen onder dezelfde voorwaarden en volgens dezelfde nadere regels als deze die in de vorige paragrafen zijn bepaald voor de bevoegde administratie.".
```

### subcontracting-act-2024-05-15 p-83312a361b1e2f8ad0bd73f2 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 177. In het voornoemde hoofdstuk 5/3 wordt een artikel 184/1/4 ingevoegd, luidende:
"Art. 184/1/4. De organisatie van de onderaanneming in het kader van concessieovereenkomsten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met het koninklijk besluit van 25 juni 2017 betreffende de plaatsing en de algemene uitvoeringsregels van de concessieovereenkomsten, het geheel van de uitvoering van de concessie die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze concessie heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met het koninklijk besluit van 25 juni 2017 betreffende de plaatsing en de algemene uitvoeringsregels van de concessieovereenkomsten, in strijd met het verbod op onderaanneming op een bijkomend niveau, een in artikel 53, § 2, 1°, van het voormelde koninklijk besluit, bedoelde concessie voor werken, toegewezen door de aanbestedende overheid aan de aanbesteder, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.
§ 3. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het tweede niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het tweede niveau, hun aangestelde of hun lasthebber, die, in strijd met het koninklijk besluit van 25 juni 2017 betreffende de plaatsing en de algemene uitvoeringsregels van de concessieovereenkomsten, in strijd met het verbod op onderaanneming op een bijkomend niveau, een in artikel 53, § 2, 2°, van het voormelde koninklijk besluit, bedoelde concessie voor werken of een in artikel 53, § 2, 3°, van het voormelde koninklijk besluit, bedoelde concessie voor diensten, toegewezen door de aanbestedende overheid aan de aanbesteder, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### social-penal-code-2010 p-3f91a00b79a77682a359f6b3 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
, loon- en tewerkstellingsvoorwaarden, wordt er rekening gehouden met dit gebrek aan informatie bij het bepalen
van de sanctie overeenkomstig het eerste en derde lid van dit artikel.]1
Pagina 62 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2020-06-12/05, art. 18, 046; Inwerkingtreding : 30-07-2020>
(2)<W 2026-03-16/16, art. 1, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-e883483edb6eb643587bd161 (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 110/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze
van de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties.]1
[2 Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het
maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 31, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 4. - De op de administratieve geldboeten toepasselijke regels
```

### social-penal-code-2010 p-ccdc2aa03a0518de161c4b2a (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 111.Herhaling
[1 In geval van herhaling binnen de drie jaar die volgen op een administratieve of gerechtelijke beslissing tot
schuldigverklaring, op een administratieve beslissing tot oplegging van een administratieve geldboete van niveau
1, 2, 3 of 4 of op een gerechtelijke beslissing tot veroordeling tot een sanctie van niveau 1, 2, 3 of 4, kan het
bedrag van de administratieve geldboete op het dubbele van het maximum worden gebracht.
Deze termijn van drie jaar gaat in op de dag waarop de administratieve beslissing niet meer vatbaar is voor
beroep of op de dag waarop de gerechtelijke beslissing in kracht van gewijsde is gegaan.
De termijn wordt van de zoveelste tot de dag vóór de zoveelste berekend, vanaf de dag na de handeling of
gebeurtenis die er aanleiding toe geeft.
Deze regels zijn ook van toepassing in geval van herhaling binnen de voormelde termijn van drie jaar die volgt
op een administratieve beslissing tot schuldigverklaring of tot het opleggen van een administratieve geldboete
van een overheid die afhangt van de gefedereerde entiteiten, voor inbreuken van sociaal strafrecht, of op
gerechtelijke beslissingen tot veroordeling of tot schuldigverklaring met betrekking tot deze inbreuken.]1
----------
(1)<W 2024-05-15/19, art. 53, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-d5a23f2f5a12f32e12046dec (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
----------
(1)<W 2020-06-12/05, art. 19, 046; Inwerkingtreding : 30-07-2020>
```

### social-penal-code-2010 p-90ffbba0fe38bf8907e94c54 (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 115/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet
nemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4.]1
[2 Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het
maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 33, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-ea0f0eb783e909530305d0ec (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 116. Uitstel
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-c7e74f3d3396a58fd38e10ba (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 4. Artikel 115/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-4315560480c8009f60e612e6 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 5. Artikel 209, vijfde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met de volgende zin:
"Als een strafrechtelijke of een administratieve geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke of administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.".
HOOFDSTUK 4. - Inwerkingtreding
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### social-penal-code-aggravation-act-2025-12-19 p-f41f154089c7bf345ae6da53 (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 6. Deze wet treedt in werking op de eerste dag van de maand na afloop van een termijn van tien dagen te rekenen van de dag volgend op de bekendmaking ervan in het Belgisch Staatsblad.
```

### social-penal-code-aggravation-act-2025-12-19 p-4cfb67e6bb82fa35a83e2074 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1094 Integraal Verslag : 18 december 2025
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-65989a59939d1de13f6ad522 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 30. In artikel 110 van hetzelfde Wetboek, gewijzigd bij de wet van 12 juni 2020, worden de volgende wijzigingen aangebracht:
1° in het tweede lid worden de woorden "overeenkomstig artikel 85 van het Strafwetboek" vervangen door de woorden ", waarbij het evenwel niet lager mag zijn dan één euro";
2° in de Franse tekst van het derde lid worden de woorden "conformément à l'article 85 du Code pénal" vervangen door de woorden "sans qu'elle puisse être inférieure à un mois";
3° in het derde lid, worden de woorden "kan de gevangenisstraf overeenkomstig artikel 85 van het Strafwetboek worden verminderd" vervangen door de woorden "kan de gevangenisstraf worden verminderd, waarbij zij evenwel niet lager mag zijn dan één maand".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-2e873974efe8855fd120b41e (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 31. In artikel 110/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024 en gewijzigd bij de wet van 19 december 2025, worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-2f7adcd0581e6f766e6f14a8 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 32. In artikel 113 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, wordt het woord "misdadig" telkens opgeheven.
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-66ab865915387b11676fb31b (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 33. In artikel 115/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024 en gewijzigd bij de wet van 19 december 2025, worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-d44bdc0dbcbcfecbcbc1df3f (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 34. In artikel 116, § 1, van hetzelfde Wetboek, gewijzigd bij de wetten van 11 november 2013 en 15 mei 2024, wordt het woord "misdadig" telkens opgeheven.
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0bb23cd1cacfc6600a04d000 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-da6e4b6519e4f893e2a7c741 (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 16 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Justitie,
A. VERLINDEN
De Minister van Socialefraudebestrijding,
R. BEENDERS
De minister van Zelfstandigen,
E. SIMONET
Met 's Lands zegel gezegeld :
De Minister van Justitie,
A. VERLINDEN
_______
Nota
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-058b79be5daa37c466aee68e (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
(1) Kamer van volksvertegenwoordigers
(www.dekamer.be)
Stukken : 56-1373
Integraal Verslag : 10 maart 2026
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-book-2-introduction-act-2024-02-29 p-14a936265b358b337e8dfd43 (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 118.
<Opgeheven bij W 2026-03-16/08, art. 126, 006; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Inwerkingtredingsbepaling
```

### criminal-code-book-2-introduction-act-2024-02-29 p-ce2ef0664a868b7435acb04e (cited by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1.
----------
(1)<W 2026-03-30/01, art. 253, 004; Inwerkingtreding : 03-04-2026>
```

### criminal-code-book-2-introduction-act-2024-02-29 p-9bc665e10ac9ddfedf6f95ac (context by lk-3e76496f-de19-4f4b-acdc-c935174bee28)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3518 (2023-2024) Integraal verslag: 22 februari 2024
```

### unemployment-ministerial-decree-1991 p-a71f82bd3849de776a360dda (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0, lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Art. 40. <MB 2006-03-05/37, art. , 074; Inwerkingtreding : 15-12-2005> De inhoud en het model van de controlekaart worden door het beheerscomité vastgesteld.
```

### unemployment-ministerial-decree-1991 p-b98241ff51f7bb12884055a5 (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 41. <MB 2006-03-05/37, art. 5, § 3, 074; Inwerkingtreding : 15-12-2005> De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever.
De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling.
```

### unemployment-ministerial-decree-1991 p-ad94885eadd790de933548ef (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 42. (Opgeheven) <MB 2006-03-05/37, art. 5, § 4, 074; Inwerkingtreding : 15-12-2005>
```

### unemployment-royal-decree-1991 p-84d1dd5a1ed0dfc0fe0f572e (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
(5)<KB 2022-07-30/10, art. 7, 305; Inwerkingtreding : 01-10-2022>
```

### unemployment-royal-decree-1991 p-23a1eafc9d2c02dcd0e8482a (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 71ter.[1 § 1. De volledig werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 100 of 103 kan de verplichtingen voorzien in artikel 71, naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De volledig werkloze die opteert voor deze elektronische techniek, dient deze keuze elektronisch via de daartoe door de Rijksdienst ter beschikking gestelde toepassing te bevestigen. Door deze keuze kunnen de verplichtingen bedoeld in artikel 71, eerste lid, enkel nog elektronisch worden voldaan.
[2 De keuze geldt voor onbepaalde duur en kan door de [4 volledig]4 werkloze tijdelijk, voor de lopende en de volgende maand, of volledig worden herroepen via een gemotiveerde verklaring die ingediend wordt bij de uitbetalingsinstelling en die door haar ingediend wordt bij het werkloosheidsbureau. [4 ...]4]2
[2 De volledige herroeping heeft uitwerking vanaf de eerste dag van de maand volgend op de ontvangst van de verklaring door het werkloosheidsbureau.]2
§ 2. De invoer van gegevens via de elektronische toepassing bedoeld in dit artikel wordt voor de toepassing van dit besluit gelijkgesteld met de vermelding van gegevens op de controlekaart.
Een inschrijving door een werkgever in het personeelsregister, uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat, stelt de werkloze vrij van de verplichting voorzien in artikel 71, eerste lid, 4°.
De werkloze voldoet aan de verplichting van artikel 71, eerste lid, 6°, door een elektronische bevestiging, ten vroegste de voorlaatste werkdag van de maand waarvoor de bevestiging wordt verricht.
De in toepassing van het vorige lid bevestigde gegevens worden gelijkgesteld met de gegevens van een controlekaart voor de toepassing van de artikelen 160, § 1, derde lid, 161, eerste lid, en de verificatieprocedure voorzien in de artikelen 164 en volgende.
De toepassing van de elektronische techniek stelt de werkloze niet vrij van de eventuele verplichting om een papieren verantwoordingsstuk betreffende de beschouwde maand in te dienen, inzonderheid het aanwezigheidsattest betreffende het volgen van een opleiding, het verblijfsbewijs bedoeld in artikel 66bis en het prestatieformulier bedoeld in artikel 79.
De bevestiging vóór de voorlaatste werkdag van de maand is evenwel toegelaten:
1° vanaf de voorlaatste werkdag voorafgaand aan de datum waarop het beheerscomité overeenkomstig artikel 161, vierde lid, de betaling van uitkeringen vóór het einde van de maand heeft toegelaten;
2° indien uit de door de werkloze ingevoerde gegevens blijkt dat hij geen aanspraak meer maakt op uitkeringen voor de periode van de beschouwde maand, volgend op de bevestiging.
Voor de toepassing van deze paragraaf worden alle dagen van de week, met uitzondering van de zaterdagen, de zondagen en de feestdagen, als werkdagen beschouwd.
§ 3. In geval de werkloze in de onmogelijkheid is de verplichting bedoeld in artikel 71, eerste lid, 4°, elektronisch te vervullen, inzonderheid ingevolge technische problemen of ingevolge het feit dat de gebeurtenis plaats vindt na de bevestiging bedoeld in § 2, stelt hij het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk in kennis van de arbeid door middel van een email-bericht, een telefonisch contact [4 ...]4 of een persoonlijke aanmelding. Het werkloosheidsbureau maakt aan de werkloze een ontvangstbewijs van de melding over.
Indien er een andere gebeurtenis die de vergoedbaarheid verhindert, dan deze bedoeld in het vorige lid, plaats vindt na de bevestiging bedoeld in § 2, stelt de werkloze het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk hiervan in kennis door middel van een email-bericht, een telefonisch contact [4 ...]4 of een persoonlijke aanmelding. Het werkloosheidsbureau maakt aan de werkloze een ontvangstbewijs van de melding over.
[2 ...]2.]1
[2 § 4. [4 De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.]4]2
----------
(1)<Ingevoegd bij KB 2014-08-23/08, art. 2, 234; Inwerkingtreding : 20-09-2014>
```

### unemployment-royal-decree-1991 p-1fafe2f78a23b33d5b92142d (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
(2)<KB 2016-07-12/03, art. 2, 254; Inwerkingtreding : 01-08-2016>
(3)<KB 2022-12-11/03, art. 1, 308; Inwerkingtreding : 26-12-2022>
(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>
```

### unemployment-royal-decree-1991 p-0d7a28815f6213382ef475ef (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 72.
<Opgeheven bij KB 2020-05-13/09, art. 1, 296; Inwerkingtreding : 01-07-2020>
Afdeling 7. - Bijzondere regelingen.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 7. § 1. Dit besluit treedt in werking op 1 januari 2025.
§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° de werknemer is tewerkgesteld bij een werkgever die bij het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening, bevoegd voor de plaats waar de maatschappelijke zetel van de onderneming is gevestigd, door middel van een formulier, waarvan de inhoud door deze Rijksdienst wordt bepaald, een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;
2° de in 1° bedoelde aanvraag moet op het werkloosheidsbureau toekomen uiterlijk de eerste dag gelegen na 31 december 2024 waarop de uitvoering van een arbeidsovereenkomst van een door de werkgever tewerkgestelde werknemer wordt geschorst in toepassing van de artikelen 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de werkgever heeft de werknemers van het verrichten van deze aanvraag ingelicht.
De directeur van het werkloosheidsbureau beoordeelt de aanvraag, inzonderheid rekening houdend met het door de werkgever leveren van voldoende inspanningen in de begeleiding van de werknemers in het gebruik van de toepassing om de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 op elektronische wijze te vervullen.
De aanvraag kan worden toegestaan voor de maand waarin zich de eerste dag van tijdelijke werkloosheid bevindt en de twee daaropvolgende maanden en is hernieuwbaar na een nieuwe aanvraag door de werkgever.
§ 3. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers voor de tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, te kennen gegeven dat hij in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 wenst te vervullen door het gebruik van een papieren controlekaart;
2° Uiterlijk op de dertigste dag van de maand volgend op de maand waarin de werknemer na 31 december 2024 voor het eerst tijdelijk werkloos werd gesteld, deelt de werknemer met een formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, aan zijn uitbetalingsinstelling en aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening bevoegd voor zijn woonplaats mee dat hij aan zijn werkgever te kennen heeft gegeven in geval van tijdelijke werkloosheid voor het vervullen van de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 gebruik te willen maken van een papieren controlekaart;
3° De werknemer heeft in toepassing van artikel 71ter, § 1, tweede lid, het voormelde koninklijk besluit van 25 november 1991 als tijdelijk werkloze nog geen keuze gemaakt voor het gebruik van een elektronische techniek.
Indien de voormelde voorwaarden zijn vervuld, wordt aan de werknemer toegestaan om voor de maand waarin de eerste dag van tijdelijke werkloosheid na 31 december 2024 is gelegen en de twee daaropvolgende maanden de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te vervullen door middel van een papieren controlekaart.
De werknemer die zijn werkgever daarvan in kennis heeft gesteld kan uiterlijk op de dertigste dag van de maand volgend op de maand waarin hij na afloop van de periode van toelating voor het eerst tijdelijk werkloos werd gesteld onder dezelfde modaliteiten een aanvraag tot verlenging van de toelating indienen.
Indien de voorwaarden vermeld in het eerste lid, 1° tot 3°, niet zijn vervuld en voor zover paragraaf 2 niet van toepassing is, deelt de Rijksdienst voor Arbeidsvoorziening aan de werknemer en aan de werkgever mee dat deze laatste er vanaf de maand volgend op deze mededeling in geval van tijdelijke werkloosheid niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren.
§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-295a6f0470d923c044599f68 (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 5. In artikel 154, vijfde lid, van hetzelfde besluit, vervangen bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij het koninklijk besluit van 12 juli 2016, worden de woorden "de tijdelijk werkloze, bedoeld in artikel 71, vierde lid, die nog niet in het bezit is van een vervangende controlekaart aangezien de aangifte niet gepaard ging met een persoonlijke aanmelding en op" geschrapt.
```

### unemployment-ministerial-decree-1991 p-05496d590511a6486a63bd8d (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Art. 38bis.
<Opgeheven bij MB 2014-06-26/03, art. 2, 102; Inwerkingtreding : 01-07-2014>
HOOFDSTUK VIII. - Bepalingen ter uitvoering van artikel 66 van het koninklijk besluit, betreffende de voorwaarden waaronder uitkeringen toegekend kunnen worden aan de werkloze die niet effectief in België verblijft.
```

### unemployment-ministerial-decree-1991 p-dd5bfa3ae394f4a5c55fe2fc (cited by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Art. 39. De werkloze die niet effectief in België verblijft kan uitkeringen genieten :
1° voor de periode die hij op de controlekaart aanduidt als jaarlijkse vakantie, gedurende een periode van maximaal vier weken per kalenderjaar;
2° voor de periode van ten hoogste twee weken indien de directeur erkent dat het verblijf in het buitenland gewettigd is voor het zoeken naar een dienstbetrekking;
3° indien hij een grensarbeider is, woonachtig in het buitenland, die in België tijdelijk werkloos wordt gesteld;
4° (voor een periode van ten hoogste vier weken per kalenderjaar indien hij, anders dan als toeschower, op onbezoldigde wijze deelneemt aan een culturele manifestatie ingericht door een instantie, erkend door een Belgische, buitenlandse of internationale overheid, voor zover hij geen beroep meer kan doen op het voordeel van punt 1° en voor zover de directeur de vrijstelling verleent. De vraag om vrijstelling moet voorafgaandelijk op het werkloosheidsbureau toekomen, gestaafd met een attest uitgaande van de inrichtende instantie;) <MB 1995-11-30/32, art. 2, 028; Inwerkingtreding : 01-01-1996>
(5° voor een peiode van ten hoogste vier weken per kalenderjaar indien hij op onbezoldigde wijze deelneemt aan een sportmanifestatie of een oefenkamp, voor zover hij geen beroepssportbeoefenaar is en geen beroep meer kan doen op het voordeel van punt 1° en voor zover de directeur de vrijstelling verleent. De vraag om vrijstelling moet voorafgaandelijk op het werkloosheidsbureau toekomen, gestaafd met een attest uitgaande van het voor de betrokken sporttak door de overheid erkende comité. Betreft het een oefenkamp, dan moet het attest onder meer de reden vermelden waarom dit in het buitenland doorgaat;
6° voor de periode aangeduid bij ministeriële beslissing, genomen na advies van het beheerscomité.) <MB 1995-11-30/32, art. 2, 028; Inwerkingtreding : 01-01-1996>
(Lid 2 opgeheven) <MB 2006-03-05/37, art. 4, 074; Inwerkingtreding : 15-12-2005>
HOOFDSTUK IX. - (Bepalingen ter uitvoering van artikel 71 van het koninklijk besluit, betreffende de aangifte en de controle van de werkloosheidsperiodes.) <MB 2006-03-05/37, art. 5, § 1, 074; Inwerkingtreding : 15-12-2005>
(NOTA : De onderverdeling van hoofdstuk IX van hetzelfde besluit in afdelingen wordt opgeheven bij <MB 2006-03-05/37, art. 5, § 2, 074; Inwerkingtreding : 15-12-2005>
```

### regulation-883-2004 p-03977fbbe2e325369a91e424 (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Gerectificeerd bij:
►C1
Rectificatie, PB L 200, 7.6.2004, blz. 1 (nr. 883/2004)
▼B
▼C1
VERORDENING (EG) Nr. 883/2004 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 29 april 2004
betreffende de coördinatie van de socialezekerheidsstelsels
(Voor de EER en Zwitserland relevante tekst)
TITEL I
ALGEMENE BEPALINGEN
```

### regulation-883-2004 p-ac15830d76dc2fd49eb069c9 (cited by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Artikel 1
Definities
Voor de toepassing van deze verordening:
a) worden onder „werkzaamheden in loondienst” verstaan werkzaamheden of daarmee gelijkgestelde situaties die als zodanig worden beschouwd voor de toepassing van de socialezekerheidswetgeving van de lidstaat waar die werkzaamheden worden verricht, of waar die gelijkgestelde situaties zich voordoen;
b) worden onder „werkzaamheden anders dan in loondienst” verstaan werkzaamheden of daarmee gelijkgestelde situaties die als zodanig worden beschouwd voor de toepassing van de socialezekerheidswetgeving van de lidstaat waar die werkzaamheden worden verricht, of waar die gelijkgestelde situaties zich voordoen;
c) wordt onder „verzekerde”, ten aanzien van de onder titel III, hoofdstukken 1 en 3, vallende takken van sociale zekerheid, verstaan iedere persoon die voldoet aan de voorwaarden die voor het recht op prestaties worden gesteld door de wetgeving van de uit hoofde van titel II bevoegde lidstaat, met inachtneming van de bepalingen van deze verordening;
d) wordt onder „ambtenaar” verstaan de persoon die door de lidstaat waaronder de dienst waarbij hij werkzaam is, ressorteert, wordt beschouwd als ambtenaar of daarmee gelijkgestelde persoon;
e) wordt onder „bijzonder stelsel voor ambtenaren” verstaan elk stelsel van sociale zekerheid dat verschilt van het algemeen stelsel van sociale zekerheid dat van toepassing is op werknemers in de betreffende lidstaat en waaraan alle, of bepaalde categorieën van, ambtenaren rechtstreeks onderworpen zijn;
f) wordt onder „grensarbeider” verstaan eenieder die werkzaamheden al dan niet in loondienst verricht in een lidstaat maar die woont in een andere lidstaat, waarnaar hij in beginsel dagelijks of ten minste eenmaal per week terugkeert;
g) heeft de term „vluchteling” de betekenis welke daaraan wordt toegekend in artikel 1 van het op 28 juli 1951 te Genève ondertekende Verdrag betreffende de status van vluchtelingen;
h) heeft de term „staatloze” de betekenis welke daaraan wordt toegekend in artikel 1 van het op 28 september 1954 te New York ondertekende Verdrag betreffende de status van staatlozen;
i) wordt onder „gezinslid” verstaan:
1.
i) eenieder die als gezinslid wordt aangemerkt of erkend of als huisgenoot wordt aangeduid door de wetgeving krachtens welke de prestaties worden verleend;
ii) wat betreft verstrekkingen overeenkomstig titel III, hoofdstuk 1 inzake prestaties bij ziekte, en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen, eenieder die als gezinslid wordt aangemerkt of erkend dan wel als huisgenoot wordt aangemerkt krachtens de wetgeving van de lidstaat waar de betrokkene woont.
2. Indien in de krachtens onderdeel 1 toepasselijke wetgeving van een lidstaat geen onderscheid wordt gemaakt tussen gezinsleden en de overige personen op wie deze wetgeving van toepassing is, worden de echtgeno(o)t(e), de minderjarige kinderen en de meerderjarige kinderen die recht op onderhoud hebben, als gezinsleden beschouwd.
3. Indien een persoon volgens de onderdelen 1 en 2 toepasselijke wetgeving slechts als gezinslid of huisgenoot wordt beschouwd wanneer hij bij de verzekerde of de gepensioneerde inwoont, wordt aan deze voorwaarde geacht te zijn voldaan indien de betrokkene in hoofdzaak op kosten van de verzekerde of de gepensioneerde wordt onderhouden;
j) wordt onder „woonplaats” verstaan de plaats waar een persoon pleegt te wonen;
k) wordt onder „verblijfplaats” verstaan de tijdelijke verblijfplaats;
l) wordt ten aanzien van elke lidstaat onder „wetgeving” verstaan de wetten, regelingen, statutaire bepalingen en alle andere uitvoeringsmaatregelen die betrekking hebben op de in artikel 3, lid 1, bedoelde takken van sociale zekerheid.
```

### regulation-883-2004 p-798648cdda0877be132ed77a (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Contractuele bepalingen vallen niet onder deze term. Wel blijft de term gelden voor contractuele bepalingen die een verzekeringsplicht instellen die is afgeleid van de in de eerste zin bedoelde wetten of regelingen die bij een besluit van het bevoegde overheidsorgaan algemeen verbindend zijn verklaard, dan wel een ruimere werkingssfeer hebben gekregen, mits de betrokken lidstaat een verklaring in die zin opstelt waarvan hij de voorzitter van het Europees Parlement en de voorzitter van de Raad van de Europese Unie in kennis stelt. Deze verklaring wordt bekendgemaakt in het Publicatieblad van de Europese Unie;
m) wordt ten aanzien van elke lidstaat onder „bevoegde autoriteit” verstaan de minister of ministers, dan wel een andere, vergelijkbare autoriteit, onder wie in de gehele betrokken staat of in een deel daarvan de regelingen inzake sociale zekerheid ressorteren;
n) wordt onder „Administratieve Commissie” verstaan de commissie bedoeld in artikel 71;
▼M9
n bis) wordt onder „Europese Arbeidsautoriteit” het orgaan verstaan dat bij Verordening (EU) 2019/1149 van het Europees Parlement en de Raad ( 1 ) is opgericht en wordt bedoeld in artikel 74 bis;
▼C1
o) wordt onder „toepassingsverordening” verstaan de verordening bedoeld in artikel 89;
p) wordt ten aanzien van elke lidstaat onder „orgaan” verstaan het lichaam dat of de autoriteit die belast is met de uitvoering van de gehele wetgeving of een deel daarvan;
q) wordt onder „bevoegd orgaan” verstaan:
i) het orgaan waarbij de betrokkene is verzekerd op het tijdstip waarop hij om prestaties verzoekt,
of
ii) het orgaan ten opzichte waarvan de betrokkene aanspraak op prestaties heeft of zou hebben, indien hij of een of meer van zijn gezinsleden zouden wonen in de lidstaat waar dit orgaan zich bevindt,
of
iii) het door de bevoegde autoriteit van de betrokken lidstaat aangewezen orgaan,
of
iv) indien het een regeling betreft inzake de verplichtingen van de werkgever ten aanzien van de in artikel 3, lid 1, bedoelde prestaties, de werkgever of de betrokken verzekeraar, dan wel bij ontstentenis van dezen, het lichaam dat of de autoriteit die door de bevoegde autoriteit van de betrokken lidstaat is aangewezen;
r) worden onder „orgaan van de woonplaats” en „orgaan van de verblijfplaats” verstaan, het orgaan dat ter plaatse waar de betrokkene woont, bevoegd is de prestaties te verlenen, respectievelijk het orgaan dat ter plaatse waar de betrokkene verblijft, bevoegd is de prestaties te verlenen, volgens de wetgeving die door dit orgaan wordt toegepast, of, indien een zodanig orgaan niet bestaat, het door de bevoegde autoriteit van de betrokken lidstaat aangewezen orgaan;
s) wordt onder „bevoegde lidstaat” verstaan de lidstaat waar het bevoegde orgaan zich bevindt;
t) worden onder „tijdvakken van verzekering” verstaan de tijdvakken van premie- of bijdragebetaling, van werkzaamheden in loondienst of van anders dan in loondienst verrichte werkzaamheden, die als tijdvakken van verzekering worden omschreven of aangemerkt op grond van de wetgeving waaronder zij zijn vervuld, of geacht worden te zijn vervuld, alsmede alle met deze tijdvakken gelijkgestelde tijdvakken, voorzover zij door die wetgeving als gelijkgesteld met tijdvakken van verzekering zijn erkend;
u) worden onder „tijdvakken van werkzaamheden in loondienst” en „tijdvakken van anders dan in loondienst verrichte werkzaamheden” verstaan de tijdvakken die als zodanig worden omschreven of aangemerkt op grond van de wetgeving waaronder zij zijn vervuld, alsmede alle met deze tijdvakken gelijkgestelde tijdvakken, voorzover zij door die wetgeving als gelijkgesteld met tijdvakken van werkzaamheden in loondienst of met tijdvakken van anders dan in loondienst verrichte werkzaamheden zijn erkend;
```

### regulation-883-2004-consolidated-2026-11-01 p-2cf2482d629f14c8a03f0672 (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
►M10
VERORDENING (EU) 2026/2359 VAN HET EUROPEES PARLEMENT EN DE RAAD van 7 oktober 2026
L 2359
1
27.10.2026
Gerectificeerd bij:
►C1
Rectificatie, PB L 200, 7.6.2004, blz. 1 (nr. 883/2004)
▼B
▼C1
VERORDENING (EG) Nr. 883/2004 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 29 april 2004
betreffende de coördinatie van de socialezekerheidsstelsels
(Voor de EER en Zwitserland relevante tekst)
TITEL I
ALGEMENE BEPALINGEN
```

### regulation-883-2004-consolidated-2026-11-01 p-cdea923da86d7c383b886656 (cited by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Artikel 1
Definities
Voor de toepassing van deze verordening:
a)
worden onder „werkzaamheden in loondienst” verstaan werkzaamheden of daarmee gelijkgestelde situaties die als zodanig worden beschouwd voor de toepassing van de socialezekerheidswetgeving van de lidstaat waar die werkzaamheden worden verricht, of waar die gelijkgestelde situaties zich voordoen;
b)
worden onder „werkzaamheden anders dan in loondienst” verstaan werkzaamheden of daarmee gelijkgestelde situaties die als zodanig worden beschouwd voor de toepassing van de socialezekerheidswetgeving van de lidstaat waar die werkzaamheden worden verricht, of waar die gelijkgestelde situaties zich voordoen;
c)
wordt onder „verzekerde”, ten aanzien van de onder titel III, hoofdstukken 1 en 3, vallende takken van sociale zekerheid, verstaan iedere persoon die voldoet aan de voorwaarden die voor het recht op prestaties worden gesteld door de wetgeving van de uit hoofde van titel II bevoegde lidstaat, met inachtneming van de bepalingen van deze verordening;
d)
wordt onder „ambtenaar” verstaan de persoon die door de lidstaat waaronder de dienst waarbij hij werkzaam is, ressorteert, wordt beschouwd als ambtenaar of daarmee gelijkgestelde persoon;
e)
wordt onder „bijzonder stelsel voor ambtenaren” verstaan elk stelsel van sociale zekerheid dat verschilt van het algemeen stelsel van sociale zekerheid dat van toepassing is op werknemers in de betreffende lidstaat en waaraan alle, of bepaalde categorieën van, ambtenaren rechtstreeks onderworpen zijn;
f)
wordt onder „grensarbeider” verstaan eenieder die werkzaamheden al dan niet in loondienst verricht in een lidstaat maar die woont in een andere lidstaat, waarnaar hij in beginsel dagelijks of ten minste eenmaal per week terugkeert;
g)
heeft de term „vluchteling” de betekenis welke daaraan wordt toegekend in artikel 1 van het op 28 juli 1951 te Genève ondertekende Verdrag betreffende de status van vluchtelingen;
h)
heeft de term „staatloze” de betekenis welke daaraan wordt toegekend in artikel 1 van het op 28 september 1954 te New York ondertekende Verdrag betreffende de status van staatlozen;
i)
```

### regulation-883-2004-consolidated-2026-11-01 p-814327f6fc93b5436c68da56 (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
wordt onder „gezinslid” verstaan:
1.
i)
eenieder die als gezinslid wordt aangemerkt of erkend of als huisgenoot wordt aangeduid door de wetgeving krachtens welke de prestaties worden verleend;
▼M10
ii)
wat betreft verstrekkingen op grond van titel III, hoofdstuk 1, eenieder die als gezinslid wordt beschreven of erkend, of als huisgenoot wordt aangemerkt door de wetgeving van de lidstaat waar hij of zij woont;
▼C1
2.
Indien in de krachtens onderdeel 1 toepasselijke wetgeving van een lidstaat geen onderscheid wordt gemaakt tussen gezinsleden en de overige personen op wie deze wetgeving van toepassing is, worden de echtgeno(o)t(e), de minderjarige kinderen en de meerderjarige kinderen die recht op onderhoud hebben, als gezinsleden beschouwd.
3.
Indien een persoon volgens de onderdelen 1 en 2 toepasselijke wetgeving slechts als gezinslid of huisgenoot wordt beschouwd wanneer hij bij de verzekerde of de gepensioneerde inwoont, wordt aan deze voorwaarde geacht te zijn voldaan indien de betrokkene in hoofdzaak op kosten van de verzekerde of de gepensioneerde wordt onderhouden;
j)
wordt onder „woonplaats” verstaan de plaats waar een persoon pleegt te wonen;
k)
wordt onder „verblijfplaats” verstaan de tijdelijke verblijfplaats;
l)
wordt ten aanzien van elke lidstaat onder „wetgeving” verstaan de wetten, regelingen, statutaire bepalingen en alle andere uitvoeringsmaatregelen die betrekking hebben op de in artikel 3, lid 1, bedoelde takken van sociale zekerheid.
Contractuele bepalingen vallen niet onder deze term. Wel blijft de term gelden voor contractuele bepalingen die een verzekeringsplicht instellen die is afgeleid van de in de eerste zin bedoelde wetten of regelingen die bij een besluit van het bevoegde overheidsorgaan algemeen verbindend zijn verklaard, dan wel een ruimere werkingssfeer hebben gekregen, mits de betrokken lidstaat een verklaring in die zin opstelt waarvan hij de voorzitter van het Europees Parlement en de voorzitter van de Raad van de Europese Unie in kennis stelt. Deze verklaring wordt bekendgemaakt in het Publicatieblad van de Europese Unie;
m)
```

### regulation-883-2004 p-06f6f4e7c6fcd6fcdf1585e4 (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Artikel 64
Werklozen die zich naar het grondgebied van een andere lidstaat begeven
1. De volledig werkloze die voldoet aan de bij de wetgeving van de bevoegde lidstaat gestelde voorwaarden om recht te hebben op uitkeringen die zich naar een andere lidstaat begeeft om daar werk te zoeken, behoudt het recht op werkloosheidsuitkering onder de hieronder aangegeven voorwaarden en beperkingen:
a) vóór vertrek dient de werkloze gedurende ten minste vier weken na de aanvang van zijn werkloosheid als werkzoekende ingeschreven te zijn geweest en ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat te zijn gebleven. De bevoegde diensten of organen kunnen hem evenwel toestemming geven vóór het verstrijken van deze termijn te vertrekken;
b) de werkloze dient zich als werkzoekende in te schrijven bij de diensten voor arbeidsvoorziening van de lidstaat waar hij heen is gegaan, zich te onderwerpen aan de daar georganiseerde controle en zich aan de voorwaarden krachtens de wetgeving van die lidstaat te houden. Deze voorwaarde wordt als vervuld beschouwd voor het tijdvak dat aan de inschrijving voorafgaat, indien de inschrijving plaatsvindt binnen zeven dagen na de datum waarop hij niet meer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij heeft verlaten. In uitzonderingsgevallen kunnen de bevoegde diensten of organen deze termijn verlengen;
c) het recht op uitkering wordt gehandhaafd gedurende een tijdvak van drie maanden vanaf de datum waarop de werkloze niet langer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij heeft verlaten, zonder dat de totale duur waarover uitkering wordt verleend, de totale duur mag overschrijden waarover hij krachtens de wetgeving van bedoelde lidstaat recht op uitkeringheeft. De periode van drie maanden kan door de bevoegde dienst of het bevoegde orgaan tot maximaal zes maanden worden verlengd;
d) de uitkering wordt door en voor rekening van het bevoegde orgaan verleend volgens de door dit orgaan toegepaste wetgeving.
2. Indien de betrokkene bij of vóór het verstrijken van het tijdvak waarover hij krachtens lid 1, onder c), recht op uitkering heeft, naar de bevoegde lidstaat terugkeert, behoudt hij het recht op uitkeringovereenkomstig de wetgeving van deze lidstaat; hij verliest elk recht op uitkering krachtens de wetgeving van de bevoegde lidstaat, indien hij niet bij of vóór het verstrijken van dit tijdvak naar deze staat terugkeert, behoudens gunstiger bepalingen in die wetgeving. In uitzonderingsgevallen kunnen de bevoegde diensten of organen de betrokken persoon toestaan op een latere datum terug te keren met behoud van zijn recht op uitkering.
3. Behoudens gunstiger wetgeving van de bevoegde lidstaat, bedraagt het totale tijdvak tussen twee tijdvakken van arbeid waarin het recht op uitkeringen op grond van lid 1 wordt gehandhaafd ten hoogste drie maanden. Deze periode kan door de bevoegde diensten of het bevoegde orgaan tot maximaal zes maanden worden verlengd.
4. De wijze van uitwisseling van informatie, samenwerking en wederzijdse bijstandverlening tussen de organen en diensten van de bevoegde lidstaat en die van de lidstaat waarheen de betrokkene zich begeeft om werk te zoeken, wordt vastgesteld in de toepassingsverordening.
```

### regulation-883-2004 p-982b17d48e7c0eaa396f3d53 (cited by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Artikel 65
Werklozen die tijdens het verrichten van hun laatste werkzaamheden in een andere dan de bevoegde lidstaat woonden
1. De gedeeltelijke of door onvoorziene omstandighedenwerkloos geraakte werkloze die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, moet zich ter beschikking van zijn werkgever of van de arbeidsvoorzieningsdiensten van de bevoegde lidstaat stellen. Hij heeft recht op uitkering volgens de wetgeving van de bevoegde lidstaat alsof hij in die lidstaat woonde. Deze uitkering wordt door het orgaan van de bevoegde lidstaat verleend.
2. De volledig werkloze, die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde en in die lidstaat blijft wonen of ernaar terugkeert, stelt zich ter beschikking van de arbeidsvoorzieningsdiensten van de lidstaat waar hij woont. Onverminderd de toepassing van artikel 64 mag een volledig werkloze zich daarnaast ter beschikking stellen van de arbeidsvoorzieningsdiensten van de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht.
Een werkloze die geen grensarbeider is en die niet terugkeert naar de lidstaat van zijn woonplaats, stelt zich ter beschikking te stellen van de arbeidsvoorzieningsdiensten van de lidstaat aan de wetgeving waarvan hij het laatst onderworpen was.
3. De in lid 2, eerste zin, bedoelde werkloze registreert zich als werkzoekende bij de bevoegde diensten voor arbeidsvoorziening van de lidstaat waar hij woont, wordt onderworpen aan de daar georganiseerde controles, en houdt zich aan de door de wetgeving van die lidstaat gestelde voorwaarden. Indien hij zich tevens als werkzoekende wenst in te registreren in de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht, voldoet hij volledig aan de in die lidstaat geldende verplichtingen.
4. De uitvoering van lid 2, tweede zin, en van lid 3, tweede zin, alsmede de regelingen voor de uitwisseling van informatie, de samenwerking en wederzijdse bijstandverlening tussen de organen en diensten van de lidstaat van de woonplaats en de lidstaat waar de betrokkene het laatst werkzaamheden heeft verricht, worden vastgesteld in de toepassingsverordening.
5.
a) De in lid 2, eerste en tweede zin, bedoelde werkloze heeft recht op uitkering volgens de wetgeving van de lidstaat waar hij woont, alsof hij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst aan die wetgeving onderworpen was. Deze prestaties worden verleend door het orgaan van de woonplaats.
b) Een werknemer die geen grensarbeider is, en aan wie uitkering is verleend voor rekening van het bevoegde orgaan van de lidstaat aan welks wetgeving hij het laatst onderworpen was, heeft echter bij zijn terugkeer naar de lidstaat van de woonplaats, eerst recht op uitkering overeenkomstig artikel 64, waarbij het recht op uitkering krachtens onderdeel a) geschorst wordt, zolang hij recht op uitkering heeft krachtens de wetgeving waaraan hij het laatst onderworpen was.
6. De door het orgaan van de woonplaats verleende uitkeringen krachtens lid 5 blijven ten laste van dit orgaan. Onverminderd lid 7 vergoedt het bevoegde orgaan van de lidstaat aan welks wetgeving de betrokkene het laatst onderworpen was, echter het orgaan van de woonplaats volledig voor de uitkeringen die gedurende ten hoogste de eerste drie maanden door laatstgenoemd orgaan zijn verstrekt. De vergoeding over dit tijdvak mag niet hoger zijn dan de werkloosheidsuitkeringen krachtens de wetgeving van de bevoegde lidstaat. In het in lid 5, onder b), bedoelde geval wordt het tijdvak waarin er uitkeringen uit hoofde van artikel 64 worden verleend, afgetrokken van het in de tweede zin van dit lid bedoelde tijdvak. De bijzonderheden betreffende de vergoeding worden vastgesteld in de toepassingsverordening.
7. Het in lid 6 bedoelde tijdvak van vergoeding wordt evenwel op vijf maanden gebracht wanneer de betrokkene tijdens de voorafgaande 24 maanden gedurende tijdvakken van ten minste twaalf maanden al dan niet in loondienst heeft gewerkt in de lidstaten aan welks wetgeving hij het laatst onderworpen was, indien die tijdvakken in aanmerking komen voor de vaststelling van het recht op werkloosheidsuitkering.
8. Voor de toepassing van de leden 6 en 7 kunnen twee of meer lidstaten of hun bevoegde autoriteiten andere wijzen van vergoeding vaststellen of van iedere vergoeding tussen de onder hun bevoegdheid vallende organen afzien.
▼M3
```

### regulation-883-2004 p-dd1dc295ae6c1ddbd42b21de (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Artikel 65 bis
Bijzondere bepalingen voor volledig werkloze grensarbeiders anders dan in loondienst indien personen anders dan in loondienst werkzaam in de lidstaat waar zij wonen niet onder een werkloosheidsverzekeringsstelsel vallen
1. In afwijking van artikel 65 schrijft de volledig werkloze die als grensarbeider het laatst tijdvakken van verzekering anders dan in loondienst of tijdvakken van anders dan in loondienst verrichte werkzaamheden heeft vervuld die worden erkend voor het verlenen van recht op een werkloosheidsuitkering in een andere lidstaat dan de lidstaat van zijn woonplaats en wiens lidstaat van woonplaats ervan kennis heeft gegeven dat er voor geen enkele categorie van personen anders dan in loondienst werkzaam een mogelijkheid bestaat om in die lidstaat van woonplaats onder een werkloosheidsuitkeringsstelsel te vallen, zich in bij, en stelt hij zich ter beschikking van de diensten voor arbeidsvoorziening van de lidstaat waar hij zijn laatste werkzaamheid anders dan in loondienst heeft uitgeoefend en voldoet hij, wanneer hij om uitkeringen verzoekt, zonder onderbreking aan de voorwaarden die in de wetgeving van deze lidstaat zijn vastgesteld. De volledig werkloze kan zich aanvullend tevens ter beschikking stellen van de diensten voor arbeidsvoorziening in de lidstaat van zijn woonplaats.
2. De in lid 1 bedoelde volledig werkloze ontvangt uitkeringen van de lidstaat aan de wetgeving waarvan hij het laatst onderworpen was overeenkomstig de wetgeving van die lidstaat.
3. Indien de in lid 1 bedoelde volledig werkloze zich niet of niet langer ter beschikking wenst te stellen van de diensten voor arbeidsvoorziening van de lidstaat waar hij het laatst werkzaam was, nadat hij zich daar heeft ingeschreven, en werk wenst te zoeken in de lidstaat van zijn woonplaats, is artikel 64, behalve, lid 1, onder a), van overeenkomstige toepassing. Het bevoegde orgaan kan het in de eerste zin van artikel 64, lid 1, onder c), genoemde tijdvak verlengen tot het einde van de periode waarin een recht op uitkering bestaat.
▼C1
HOOFDSTUK 7
Uitkeringen bij vervroegde uittreding
```

### regulation-883-2004 p-d7ea572abd5b675cd7f9026d (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Artikel 90
Intrekkingen
1. Verordening (EEG) nr. 1408/71 wordt met ingang van de toepassingsdatum van deze verordening ingetrokken.
Verordening (EEG) nr. 1408/71 blijft evenwel van kracht en de rechtsgevolgen ervan worden gehandhaafd voor:
a) Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen ( 2 ), zulks zolang genoemde verordening niet wordt ingetrokken of gewijzigd;
b) Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland ( 3 ), zulks zolang genoemde verordening niet wordt ingetrokken of gewijzigd;
c) de Overeenkomst betreffende de Europese Economische Ruimte ( 4 ), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen ( 5 ) alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 1408/71, zulks zolang genoemde overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 1408/71 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen ( 6 ) moeten worden gelezen als verwijzingen naar deze verordening.
```

### regulation-883-2004 p-53660ddec1f167ee7169e9b6 (cited by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Artikel 91
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHOTTEN OP ONDERHOUDSVERPLICHTINGEN, BIJZONDERE UITKERINGEN BIJ GEBOORTE OF ADOPTIE
(artikel 1, onder z))
I. Voorschotten op onderhoudsverplichtingen
▼M1
BELGIË
▼C1
Voorschotten op onderhoudsgelden als bedoeld in de wet van 21 februari 2003 tot oprichting van een Dienst voor alimentatievorderingen bij de FOD Financiën.
▼M1
BULGARIJE
Onderhoudsbetalingen door de staat uit hoofde van artikel 92 van het Gezinswetboek.
▼M1
DENEMARKEN
▼C1
Voorschotbetaling voor kinderalimentatie uit hoofde van de Wet betreffende prestaties voor kinderen.
```

### regulation-883-2004 p-3e63b912f51ab4ff9d2c1799 (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Voorschotbetaling voor kinderalimentatie geconsolideerd door Wet nr. 765 van 11 september 2002.
▼M1
DUITSLAND
▼C1
Voorschotten op de onderhoudsverplichtingen uit hoofde van de Duitse wet inzake voorschotten op onderhoudsverplichtingen (Unterhaltungsvorschussgesetz) van 23 juli 1979.
▼M1
ESTLAND
Onderhoudsuitkeringen uit hoofde van de Wet inzake onderhoudsuitkeringen van 21 februari 2007.
SPANJE
Voorschotten op onderhoudsbetalingen uit hoofde van Koninklijk Decreet nr. 1618/2007 van 7 december 2007.
▼M1
FRANKRIJK
▼C1
Gezinssteuntoelage voor een kind van wie een van de ouders of beide ouders in gebreke blijven of niet in staat zijn hun onderhoudsverplichtingen te voldoen of de door een rechter opgelegde onderhoudsbetalingen te verrichten.
▼M5
KROATIË
Door de sociale diensten uitgekeerde voorschotten op de onderhoudsverplichtingen uit hoofde van de gezinswet (Staatsblad 116/03, als gewijzigd)
▼M1
LITOUWEN
Betalingen van het fonds voor het onderhoud van kinderen uit hoofde van de Wet inzake kinderonderhoud.
```

### regulation-987-2009 p-028f40dfd592b6be383566e4 (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Artikel 96
Intrekking
1. Verordening (EEG) nr. 574/72 wordt met ingang van 1 mei 2010 ingetrokken.
Verordening (EEG) nr. 574/72 blijft evenwel van kracht en behoudt haar rechtsgevolgen voor de toepassing van:
a)
Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen (6), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
b)
Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland (7), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
c)
de Overeenkomst betreffende de Europese Economische Ruimte (8), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen (9), alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 574/72, zulks zolang deze overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 574/72 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen (10), en meer in het algemeen in alle andere handelingen van de Gemeenschap, moeten worden gelezen als verwijzingen naar de toepassingsverordening.
```

### regulation-987-2009 p-b578b7262175ca22893f0d3e (cited by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
Artikel 97
Bekendmaking en inwerkingtreding
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie en treedt in werking op 1 mei 2010.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 16 september 2009.
Voor het Europees Parlement
De voorzitter
J. BUZEK
Voor de Raad
De voorzitster
C. MALMSTRÖM
(1) PB L 166 van 30.4.2004, blz. 1.
(2) PB C 324 van 30.12.2006, blz. 59.
(3) Advies van het Europees Parlement van 9 juli 2008 (nog niet bekendgemaakt in het Publicatieblad), gemeenschappelijk standpunt van de Raad van 17 december 2008 (PB C 38 E van 17.2.2009, blz. 26) en standpunt van het Europees Parlement van 22 april 2009. Besluit van de Raad van 27 juli 2009.
(4) PB L 150 van 10.6.2008, blz. 28.
(5) PB L 74 van 27.3.1972, blz. 1.
(6) PB L 124 van 20.5.2003, blz. 1.
(7) PB L 160 van 20.6.1985, blz. 7.
(8) PB L 1 van 3.1.1994, blz. 1.
(9) PB L 114 van 30.4.2002, blz. 6.
```

### regulation-987-2009 p-8d5425b180f77fa04e981c41 (context by lk-fe69c734-cfe8-414c-8b1e-836d986c038c)

```text
(10) PB L 209 van 25.7.1998, blz. 46.
BIJLAGE 1
Van kracht gebleven toepassingsbepalingen van bilaterale overeenkomsten, en nieuwe bilaterale uitvoeringsovereenkomsten
(bedoeld in artikel 8, lid 1, en artikel 9, lid 2, van de toepassingsverordening)
BELGIË — DENEMARKEN
Briefwisseling van 8 mei 2006 en 21 juni 2006 betreffende de overeenkomst inzake de vergoeding van het werkelijke bedrag van de prestatie die is verleend aan de gezinsleden van een in België verzekerde persoon die al dan niet in loondienst werkzaam is, in het geval dat het gezinslid in Denemarken verblijft, en aan in België verzekerde, maar in Denemarken verblijvende gepensioneerden en/of hun gezinsleden
BELGIË — DUITSLAND
Akkoord van 29 januari 1969 betreffende de inning en terugvordering van socialezekerheidsbijdragen
BELGIË — IERLAND
Briefwisseling van 19 mei 1981 en 28 juli 1981 betreffende artikel 36, lid 3, en artikel 70, lid 3, van Verordening (EEG) nr. 1408/71 (wederzijds afzien van vergoeding van de kosten van verstrekkingen en werkloosheidsuitkeringen uit hoofde van de hoofdstukken 1 en 6 van titel III van Verordening (EEG) nr. 1408/71) en artikel 105, lid 2, van Verordening (EEG) nr. 574/72 (wederzijds afzien van vergoeding van de kosten van administratieve en medische controles)
BELGIË — SPANJE
Overeenkomst van 25 mei 1999 over de vergoeding van de uitgaven voor verstrekkingen die verleend zijn overeenkomstig de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72
BELGIË — FRANKRIJK
a)
Akkoord van 4 juli 1984 inzake de geneeskundige controles van in het ene land verblijvende en in het andere land tewerkgestelde grensarbeiders
b)
Overeenkomst van 14 mei 1976 betreffende het afzien van vergoeding van de kosten van administratieve en medische controle, gesloten op grond van artikel 105, lid 2, van Verordening (EEG) nr. 574/72
c)
Akkoord van 3 oktober 1977 ter uitvoering van artikel 92 van Verordening (EEG) nr. 1408/71 (inning van socialezekerheidspremies)
d)
```

### unemployment-royal-decree-1991 p-305e02c08e7859900753da55 (context by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
Art. 114.[1 § 1. De volledig werkloze die in toepassing van artikel 30 of 33 wordt toegelaten tot het recht op uitkeringen, verwerft dit recht voor een periode van twaalf maanden, te rekenen van datum tot datum, vanaf de datum van de uitkeringsaanvraag. Deze periode van twaalf maanden wordt de eerste vergoedingsperiode genoemd.
Het recht op uitkeringen gedurende twaalf maanden wordt uitgebreid met één maand per periode van beroepsverleden van 104 arbeidsdagen of gelijkgestelde dagen, of, indien het gaat om een toelating in toepassing van artikel 33, 104 halve arbeidsdagen of gelijkgestelde dagen. Er wordt enkel rekening gehouden met het beroepsverleden dat verworven is op het ogenblik dat de werkloze wordt toegelaten tot het recht op uitkeringen in toepassing van artikel 30 of 33. De uitbreiding wordt bovendien beperkt tot maximaal twaalf maanden. De periode waarin het recht op uitkeringen met maximaal twaalf maanden wordt uitgebreid, wordt de tweede vergoedingsperiode genoemd.
Voor de uitbreiding van het recht op uitkeringen zoals bedoeld in het tweede lid, wordt bij het bepalen van het beroepsverleden geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen:
1° die in aanmerking werden genomen als de vereiste 312 arbeidsdagen of gelijkgestelde dagen voor een toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33;
2° die bij een eerdere toelating tot het recht op uitkeringen in toepassing van de artikelen 30 of 33 al in aanmerking werden genomen voor een uitbreiding van de periode van twaalf maanden. Er wordt meer bepaald geen rekening meer gehouden met een schijf van 104 volle of halve dagen beroepsverleden van zodra de werkloze tijdens de maand waarin het recht op uitbreiding op basis van die schijf van 104 dagen werd toegekend, minstens voor één dag uitkeringen heeft genoten of er tijdens die maand een gebeurtenis plaatsvond die niet in aanmerking kan worden genomen voor de toepassing van artikel 116, § 1;
3° die voor de toepassing van paragraaf 2 zoals van toepassing vóór de inwerkingtreding van deze bepaling, in aanmerking werden genomen als beroepsverleden dat aanleiding heeft gegeven tot een verlenging van de tweede vergoedingsperiode die effectief heeft geleid tot de toekenning van een voordeel;
4° die in aanmerking werden genomen als beroepsverleden dat werd gebruikt om de duur van de periode te bepalen bedoeld in artikel 212, § 1, tweede lid, van de programmawet van 18 juli 2025, die effectief heeft geleid tot de toekenning van een voordeel.
§ 2. In afwijking van paragraaf 1, wordt het recht op uitkeringen voor de volgende werknemers niet in de tijd beperkt:
1° de werknemer bedoeld in artikel 28, § 3;
2° de werknemer die, op het ogenblik van de uitkeringsaanvraag, waarbij het recht op uitkeringen in toepassing van artikel 30 of 33 wordt vastgesteld, de leeftijd van 55 jaar heeft bereikt en een voldoende beroepsverleden bewijst;
3° de werknemer die uitkeringen geniet in toepassing van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag;
4° de werknemer die in toepassing van artikel 4, tweede lid, van het koninklijk besluit van 21 september 2004 tot wijziging van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector en houdende diverse bepalingen, de uitkering geniet bedoeld in artikel 78, zoals van toepassing tot 30 juni 2004;
5° de werknemer aan wie het recht op de beschermingsuitkering als bedoeld in artikel 27, 20°, werd toegekend, binnen de voorwaarden voor het behoud van deze uitkering;
6° de werknemer die werd toegelaten tot het recht op de kunstwerkuitkering als bedoeld in artikel 27, 24°, binnen de voorwaarden voor het behoud van deze uitkering;
7° de werknemer van wie het recht op de kunstwerkuitkering als bedoeld in artikel 27, 24°, is afgelopen en die in toepassing van artikel 114bis aanspraak kan maken op een forfaitaire uitkering.
Voor de toepassing van het eerste lid, 2°, wordt de werknemer geacht een voldoende beroepsverleden te bewijzen wanneer hij minstens 31 jaar beroepsverleden bewijst, berekend overeenkomstig artikel 119, 3°.
Het vereiste aantal jaren beroepsverleden bedoeld in het eerste lid, 2°, en het tweede lid, wordt verhoogd tot:
1° 32 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2027;
2° 33 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2028;
3° 34 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2029;
```

### unemployment-royal-decree-1991 p-03dbadce8be447883e897db5 (cited by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
4° 35 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld vanaf 2030.
Eens vastgesteld dat het recht van de werknemer in toepassing van het eerste lid, 2°, niet in de tijd werd beperkt, blijft dat recht onbeperkt in de tijd toegekend, wanneer zijn toelaatbaarheid op een later tijdstip opnieuw zou worden vastgesteld, zelfs indien hij op dat latere tijdstip, in toepassing van het derde lid, niet meer aan de voorwaarden inzake het vereiste beroepsverleden zou voldoen.
§ 2/1. De werknemer die bij het verstrijken van de periode waarvoor het recht in toepassing van paragraaf 1, eventueel verlengd in toepassing van artikel 116, §§ 1, 2 en 3, werd toegekend, een opleiding volgt in voorbereiding op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige, waarvoor door de gewestelijke dienst voor arbeidsbemiddeling een vrijstelling wordt toegekend, behoudt het recht op uitkeringen voor de ononderbroken duur van deze opleiding, beperkt tot een periode die eindigt een jaar na afloop van de normale totale minimale duur van de opleiding en in ieder geval tot uiterlijk vijf jaar te rekenen vanaf het ogenblik waarop de opleiding werd aangevat. Dit voordeel kan slechts eenmalig worden toegekend gedurende de volledige beroepsloopbaan.
De vakantieperiodes vormen geen onderbreking voor de toepassing van het eerste lid.
De in het eerste lid bedoelde opleidingen worden vastgesteld door de minister, op voorstel van de bevoegde gewestelijke diensten voor arbeidsbemiddeling.
De maatregel ingevoerd door deze paragraaf zal worden geëvalueerd vóór 1 januari 2028.
§ 3. Gedurende de eerste vergoedingsperiode bedoeld in paragraaf 1, eerste lid, wordt het dagbedrag van de werkloosheidsuitkering van de volledig werkloze vastgesteld in functie van een percentage van het gemiddeld dagloon, de gezinscategorie waartoe de werkloze behoort, bedoeld in artikel 110, het toepasselijke grensbedrag, bedoeld in artikel 111, en de werkloosheidsduur.
Gedurende de eerste drie maanden van de eerste vergoedingsperiode, is de werknemer gerechtigd op een uitkeringsbedrag van 65 % van het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen als berekeningsbasis voor de werkloosheidsuitkering, begrensd tot de in artikel 111 bepaalde loongrens A1.
Gedurende de maanden vier tot zes van de eerste vergoedingsperiode, is de werknemer gerechtigd op een uitkeringsbedrag van 60 % van het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen als berekeningsbasis voor de werkloosheidsuitkering, begrensd tot de in artikel 111 bepaalde loongrens A2.
Gedurende de maanden zeven tot twaalf van de eerste vergoedingsperiode, is de werknemer gerechtigd op een uitkeringsbedrag van 60 % van het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen als berekeningsbasis voor de werkloosheidsuitkering, begrensd tot de in artikel 111 bepaalde loongrens B.
§ 4. Gedurende de tweede vergoedingsperiode, bedoeld in paragraaf 1, tweede lid, wordt het dagbedrag van de uitkering bepaald:
1° voor de werknemer die op het ogenblik van de uitkeringsaanvraag waarbij het recht op uitkeringen in toepassing van artikel 30 of 33 wordt vastgesteld, een voldoende beroepsverleden bewijst in de zin van paragraaf 2, tweede en derde lid, op het minimum dagbedrag van de werkloosheidsuitkering voor de gezinscategorie waartoe de werkloze behoort, zoals voorzien in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, d);
2° voor de werknemer niet bedoeld in de bepaling onder 1°, op het minimum dagbedrag van de werkloosheidsuitkering voor de gezinscategorie waartoe de werkloze behoort, zoals voorzien in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, e).
§ 5. In afwijking van de voorgaande paragrafen, bedraagt het dagbedrag van de werkloosheidsuitkering van de werknemer die geniet van de vrijstelling voorzien in artikel 90 [2 16,48 euro ]2.
§ 6. Het dagbedrag van de werkloosheidsuitkering van de tijdelijk werkloze wordt vastgesteld op:
1° 65 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van overmacht in de zin van artikel 26 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
2° 60 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van een andere reden.
De in deze paragraaf bedoelde uitkering wordt vastgesteld rekening houdend met het in artikel 111 bedoelde grensbedrag C.
Voor de werknemer die de inkomensgarantie-uitkering geniet en tijdelijk werkloos wordt gesteld, is het dagbedrag van de werkloosheidsuitkering gelijk aan het bedrag van de referte-uitkering vastgesteld krachtens artikel 131bis, § 2bis, vijfde lid, gedeeld door 26.
§ 7. In afwijking van de vorige paragrafen, stemt het dagbedrag van de werkloosheidsuitkering voor de leerling overeen met het bedrag bepaald in artikel 124, eerste lid, voor de werknemer die jonger is dan 18 jaar, wanneer de uitvoering van de leerovereenkomst tijdelijk geheel of gedeeltelijk wordt geschorst. Artikel 115 is niet van toepassing op deze bedragen.
```

### unemployment-royal-decree-1991 p-a6693f2deeef8759c1b2279f (cited by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
§ 8. In afwijking van de paragrafen 3 en 4 wordt het dagbedrag van de werkloosheidsuitkering van de werknemer bedoeld in artikel 28, § 3, ongeacht de duur van de werkloosheid of de gezinscategorie waartoe de werknemer behoort, vastgesteld op 60 % van het gemiddeld dagloon, begrensd tot de in artikel 111 bepaalde loongrens C.
§ 9. De beslissing waarbij, in toepassing van paragraaf 1, het recht op werkloosheidsuitkeringen voor een in de tijd beperkte periode wordt toegekend, wordt voor de toepassing van artikel 146, vierde lid, 1°, niet beschouwd als een beslissing tot ontzegging, uitsluiting of schorsing van het recht op uitkeringen.]1
----------
(1)<W 2025-07-18/06, art. 169, 329; Inwerkingtreding : 01-03-2026>
(2)<W 2026-03-22/02, art. 9, 332; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-cc1579940108b1871925fa79 (context by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
Art. 114bis.[1 De werknemer van wie het recht op de toepassing van hoofdstuk XII afgelopen is op grond van artikel 184, § 1, eerste lid, 1° tot 3°, heeft recht op een forfaitaire werkloosheidsuitkering als hij voldoet aan de volgende, cumulatieve voorwaarden:
1° hij heeft ten minste één kunstwerkuitkering ontvangen in de laatste toepassingsperiode;
2° hij dient bij een uitbetalingsinstelling een uitkeringsaanvraag conform artikel 133 in waarin hij uitdrukkelijk vraagt om die forfaitaire werkloosheidsuitkering te ontvangen;
3° de aanvraag bedoeld in 2° moet aankomen bij het werkloosheidsbureau binnen een termijn van 12 maanden die ingaat op de dag volgend op de dag waarop het recht op de toepassing van hoofdstuk XII is afgelopen op grond van artikel 184, § 1, eerste lid, 1° tot 3°.
De voormelde termijn van 12 maanden wordt verlengd met het aantal dagen dat begrepen is in de periode van:
1° arbeidsongeschiktheid die aanleiding heeft gegeven tot de betaling van een vergoeding in toepassing van de wetgeving betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, of van een vergoeding van de schade die voortvloeit uit arbeidsongevallen, ongevallen op de weg van en naar het werk en beroepsziekten, als de ononderbroken duur ervan ten minste drie maanden bedraagt;
2° dekking door moederschapsuitkeringen en uitkeringen toegekend in het kader van het adoptie- en vaderschapsverlof.
Het bedrag van de forfaitaire uitkering bedoeld in het eerste lid stemt overeen met dat van de uitkering bedoeld in [2 artikel 115, § 1, eerste lid, 1°, b), 2°, b) of 3°, e)]2.
De forfaitaire uitkering bedoeld in het eerste lid wordt voor de toepassing van [2 artikel]2 97 niet gelijkgesteld met werkloosheidsuitkeringen.".
```

### rva-temporary-unemployment-wage-ceiling-t66 p-a42cb8f40f594f94bb255e67 (context by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
Sur la base de quelle rémunération votre allocation est-elle calculée ?
Si vous êtes travailleur à temps plein, travailleur à temps partiel assimilé à un temps plein ou travailleur à temps partiel volontaire, il est tenu compte de la dernière rémunération perçue durant le cycle de travail en cours. La rémunération qui est prise en considération est toutefois plafonnée : il est tenu compte d’un montant de 3571,18 € au maximum par mois (montant indexé au 01.09.2026).
Si vous gagnez plus, votre allocation sera calculée sur la base de cette rémunération plafonnée.
Si, au moment de la reprise de travail, vous étiez âgé de 45 ans au moins, vous pouvez choisir l'allocation la plus avantageuse (calculée sur la base de la rémunération du cycle de travail en cours ou sur la base de la dernière rémunération à temps plein perçue).
Si vous êtes travailleur à temps partiel avec maintien des droits (avec ou sans allocation complémentaire), il est tenu compte de la dernière rémunération à temps plein que vous perceviez avant de commencer à travailler à temps partiel.
Aussi longtemps que vous restez occupé auprès du même employeur, le montant de votre allocation reste en principe maintenu.
Le montant de votre allocation est toutefois revu si vous :
changez d'employeur;
êtes à nouveau en chômage temporaire et que vous n'avez pas été mis en chômage temporaire plus de 36 mois;
êtes à nouveau chômeur temporaire après un changement de votre durée de travail contractuelle (p.ex. si vous travaillez moins d’heures ou si vous prenez une interruption de carrière ou un crédit-temps);
souhaitez percevoir une allocation plus élevée parce que vous avez obtenu une augmentation salariale chez votre employeur actuel.
Si vous vous trouvez dans les 2 premières situations, vous devez introduire une nouvelle demande d’allocations (pour plus d’informations, lisez la feuille info « Avez-vous droit aux allocations de chômage temporaire ? » n° T32).
Si vous vous trouvez dans les 2 dernières situations, la demande d’allocation est alors introduite d’office par votre organisme de paiement (le syndicat ou la Caisse auxiliaire de paiement des allocations de chômage) et vous ne devez pas vous-même introduire de demande d’allocations.
Dans la dernière situation, votre organisme de paiement vérifiera d’office si vous pouvez prétendre à une allocation plus élevée le premier jour de chômage temporaire qui survient entre le 1er octobre d’une année et le 30 septembre de l’année suivante.
Si vous êtes un apprenti visé à l’article 1bis de l’AR du 28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs (notamment, un apprenti avec un contrat d’alternance en Communauté française et un contrat de formation en alternance en Communauté flamande), le montant de votre allocation est forfaitaire.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-77a5d4c15cc277916d26ea88 (cited by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
A combien s’élève votre allocation ?
A partir du 01.01.2024, vous percevez :
pour toutes les formes de chômage temporaire (excepté le chômage temporaire pour force majeure), 60 % de votre rémunération (éventuellement plafonnée);
en cas de chômage temporaire pour force majeure, 65 % de votre rémunération (éventuellement plafonnée).
Ces montants sont octroyés quelle que soit votre situation familiale.
Contrairement aux allocations qui sont payées en cas de chômage complet, les allocations en cas de chômage temporaire ne diminuent pas.
Si vous êtes travailleur à temps partiel avec maintien des droits et avec allocation de garantie de revenus, il est tenu compte de l’allocation de référence sur base de laquelle l’allocation de garantie de revenus est calculée.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-0a11205bdfa64dbc42859f72 (context by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
Avez-vous droit à un supplément en plus de vos allocations ?
La loi prévoit deux types de suppléments :
Un supplément prévu par l’article 51, §8 de la loi du 3 juillet 1978 relative aux contrats de travail pour les ouvriers;
Un supplément prévu par l’article 77/4, §7 de la loi du 3 juillet 1978 relative aux contrats de travail pour les employés.
Si vous êtes un ouvrier et vous êtes mis en chômage temporaire pour accident technique, intempéries ou manque de travail pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire.
​Le montant minimal du supplément s'élève à 2 € par jour de chômage.
Si vous êtes un employé et vous êtes mis en chômage temporaire pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire.
Le montant du supplément est fixé dans la CCT ou dans le plan d’entreprise qui prévoit l’introduction d’un régime de chômage temporaire pour cause de manque de travail pour raisons économiques pour les employés.
Le montant minimal du supplément s'élève à 5 € par jour de chômage.
La Commission des plans d’entreprise peut autoriser une dérogation au montant minimum de 5 €, mais celui-ci ne peut pas être inférieur à 2 € par jour.
Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge d’un fonds de sécurité d’existence.
En outre, l’article 29 de la loi du 3 juillet 1978 relative aux contrats de travail prévoit que vous avez (*)droit à une indemnité supplémentaire de 5 € (montant de base non indexé) pour chaque jour couvert par une allocation de chômage temporaire (en plus du supplément légal prévu à l’article 51, §8 et à l’article 77/4, §4 de la loi relative aux contrats de travail).
Ce supplément compense le fait que le montant de vos allocations de chômage temporaire (à l’exception du chômage temporaire pour force majeure) s’élève à 60 % de la rémunération journalière moyenne à partir du 1er janvier 2024.
Le montant de base de 5 € est lié à l'indice-pivot en vigueur au 1er janvier 2024.
Vous avez droit à ce supplément pour tous les types de chômage temporaire, à l’exception du chômage temporaire pour force majeure.
Si votre salaire mensuel brut n’est pas supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du premier jour de chômage pour chaque jour couvert par une allocation de chômage temporaire ;
Si votre salaire mensuel brut est supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du 27e jour de chômage temporaire dans la même année calendrier et auprès du même employeur.
​Pour le comptage des jours de chômage temporaire, l’on ne tient pas compte des jours de chômage temporaire pour force majeure.
Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge du Fonds de sécurité d’existence.
(*) Exception : Votre employeur ne doit pas payer ce supplément si une CCT garantit un pourcentage du salaire en cas de chômage temporaire qui vous permet de recevoir un supplément au moins égal à l’indemnité supplémentaire.
```

### rva-temporary-unemployment-amounts p-d75d86872dc8a23300fe5ee7 (context by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
Tijdelijke werkloosheid (brutobedragen)
```

### rva-temporary-unemployment-amounts p-00019d76a3ae26aff251f2b4 (cited by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
Online diensten
Interactieve statistieken RVA Belgisch Staatsblad Bestelling van brochures
65% overmacht 60% andere
dag dag
MIN MAX MIN MAX
samenwonende met gezinslast 70,14 89,06 64,74 82,33
alleenwonende 70,14 89,06 64,74 82,33
samenwonende 70,14 89,06 64,74 82,33
Bedragen geldig vanaf 01.09.2026
De RVA
Over de RVA
De RVA en de maatschappij
Partners
Overheidsopdrachten
Pers
International
Woordenlijst
Klokkenluiders
Snelle toegang
Hervorming van de werkloosheidsreglementering
```

### rva-temporary-unemployment-amounts p-7518340920dceadfa8762f88 (context by lk-08b87e97-1139-4707-9ede-712c2b710ef2)

```text
BreakAtWork
RVATech
Online diensten
Interactieve statistieken
Jaarverslag RVA
Opgelet voor phishing!
FSO
Het Fonds werd opgericht binnen de RVA, die het Fonds voorziet van diensten, personeel, materieel en faciliteiten.
Ga naar de website van het FSO
Voorwaarden voor het hergebruik
Toegankelijkheidsverklaring
Cookiebeleid
Privacyverklaring
© 2026 RVA
```

### unemployment-royal-decree-1991 p-7ca8cf1784f7e5a8fdca5010 (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-20b09f2a-34b8-42b4-8639-e3b23f530ce4)

```text
Art. 47. De werknemer die de vergoeding of schadevergoeding waarop hij eventueel aanspraak kan maken wegens beëindiging van zijn arbeidsovereenkomst, niet of slechts gedeeltelijk ontvangen heeft, kan voorlopig uitkeringen genieten gedurende de periode die gedekt zou zijn door deze vergoeding, indien de volgende voorwaarden vervuld zijn:
1° zich ertoe verbinden van zijn werkgever de betaling te eisen, indien nodig langs gerechtelijke weg, van de vergoeding of schadevergoeding waarop hij eventueel recht heeft;
2° zich ertoe verbinden de voorlopig ontvangen uitkeringen terug te storten van zodra hij de vergoeding of de schadevergoeding verkregen heeft;
3° zich ertoe verbinden de Rijksdienst op de hoogte te brengen van elke schuldbekentenis die zijn werkgever doet of van elke gerechtelijke beslissing die wordt genomen met betrekking tot de vergoeding of de schadevergoeding;
4° aan de Rijksdienst de vergoeding of de schadevergoeding, waarvan het recht hem is erkend, over te dragen ten belope van het bedrag van de voorlopig toegekende uitkeringen.
Indien de werknemer binnen het jaar dat volgt op het einde van zijn arbeidsovereenkomst geen rechtsvordering heeft ingesteld bij het bevoegde gerecht ten einde de vergoeding of de schadevergoeding te verkrijgen, wordt hij uitgesloten van het recht op uitkeringen vanaf de datum van de beëindiging van de overeenkomst en voor de periode gedekt door de wettelijke minimum opzeggingstermijnen die gelden in zijn geval.
```

### unemployment-royal-decree-1991 p-1503d0c06c0022702c8ec161 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-20b09f2a-34b8-42b4-8639-e3b23f530ce4)

```text
Art. 48.<KB 2006-07-28/33, art. 4, 154; Inwerkingtreding : 01-08-2006> § 1. De werkloze die op bijkomstige wijze een activiteit uitoefent in de zin van artikel 45, [2 ...]2 kan mits toepassing van artikel 130, uitkeringen genieten op voorwaarde dat :
1° hij daarvan aangifte doet bij zijn uitkeringsaanvraag;
2° hij deze activiteit reeds uitoefende terwijl hij tewerkgesteld was als werknemer, en dit ten minste gedurende de drie maanden voorafgaand aan de uitkeringsaanvraag; deze periode wordt verlengd met de periodes van tijdelijke werkloosheid in het hoofdberoep en met de periodes van werkverhindering ingevolge overmacht;
3° hij deze activiteit voornamelijk verricht tussen 18 u en 7 uur. Deze beperking geldt niet voor de zaterdagen en de zondagen, en voor de tijdelijk werkloze, evenmin voor de dagen waarop hij in zijn hoofdberoep gewoonlijk inactief is;
4° het geen activiteit betreft :
a) in een beroep dat alleen na 18 uur wordt uitgeoefend;
b) in een beroep dat valt onder het hotelbedrijf, met inbegrip van de restaurants en de drankgelegenheden, of onder de vermaakondernemingen, of het geen activiteit betreft als leurder, reiziger, verzekeringsagent of -makelaar, tenzij de activiteit van gering belang is;
c) die, krachtens de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, niet verricht mag worden.
De werknemer wordt vrijgesteld van de in het eerste lid, 2°, vermelde voorwaarde indien hij, ten aanzien van dezelfde activiteit, reeds voldeed aan deze voorwaarde :
1° ter gelegenheid van een vorige uitkeringsaanvraag;
2° of, in de periode die de vestiging als zelfstandige in hoofdberoep voorafging, indien de werknemer een uitkeringsaanvraag indient bij de stopzetting van dit hoofdberoep.
Voor de volledig werkloze wordt bovendien geen uitkering verleend voor elke zaterdag waarop hij zijn activiteit uitoefent en wordt een uitkering in mindering gebracht voor elke zondag waarop hij zijn activiteit uitoefent.
Voor de tijdelijk werkloze wordt bovendien één uitkering in mindering gebracht voor elke zondag en voor elke gewone dag waarop hij gewoonlijk geen activiteit uitoefent in zijn hoofdberoep, tijdens dewelke hij zijn activiteit uitoefent.
De werkloze wordt vrijgesteld van de in het eerste lid, 3° bedoelde voorwaarde, indien de activiteit die hij uitoefent bestaat uit de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002 ". Wordt de betreffende activiteit uitgeoefend op een zaterdag, een zondag of een gewone inactiviteitsdag, dan wordt geen toepassing gemaakt van het derde en het vierde lid. De werkloze mag de betreffende activiteit evenwel niet uitbreiden, behalve indien hij vrijgesteld is van de vereiste van § 1, eerste lid, 2°.
[1 § 1bis. [2 Onverminderd de mogelijkheid om de toepassing te vragen van de regeling voorzien in § 1, kan de werkloze, niet bedoeld in Hoofdstuk XII, die op bijkomstige wijze een activiteit uitoefent in de zin van artikel 45, eerste lid, 1°, mits toepassing van artikel 130, het recht op uitkeringen behouden gedurende een periode van twaalf maanden te rekenen van datum tot datum, vanaf de aanvang van de activiteit of vanaf het tijdstip waarop hij zich op het voordeel van deze bepaling beroept, op voorwaarde dat:]2
1° indien het een volledig werkloze betreft, de werkloosheid niet haar oorsprong vindt in de stopzetting of de vermindering van de arbeid als loontrekkende met het oog op het verkrijgen van dit voordeel;
2° het voordeel niet gevraagd wordt voor een zelfstandige activiteit die in de voorbije 6 jaar, gerekend van datum tot datum, reeds als hoofdberoep werd uitgeoefend;
3° de werkloze de activiteiten die het voorwerp uitmaken van zijn bijberoep niet laat uitoefenen door derden, inzonderheid in het kader van een arbeidsovereenkomst of een aannemingsovereenkomst, behalve indien dit slechts uitzonderlijk gebeurt;
4° de werkloze van de uitoefening van de bijkomstige activiteit aangifte doet en het voordeel van deze bepaling vraagt. De aangifte moet voorafgaandelijk op het werkloosheidsbureau toekomen of moet toekomen binnen de termijn bepaald krachtens artikel 138, eerste lid, 4°, indien de werkloze de aangifte indient ter gelegenheid van een uitkeringsaanvraag.
In afwijking van artikel 71, eerste lid, 4°, moet de werkloze bedoeld in het eerste lid de uitoefening van de toegestane activiteiten niet vermelden op zijn controlekaart, en in afwijking van artikel 71bis, § 2, eerste lid, is hij vrijgesteld van de aldaar vermelde mededeling van de uitoefening van de toegestane activiteiten.
```

### unemployment-royal-decree-1991 p-d43c7e791ffe730992f67682 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-20b09f2a-34b8-42b4-8639-e3b23f530ce4)

```text
In afwijking van de artikelen 44, 55, 7° en 109, leidt de uitoefening van de toegestane activiteiten niet tot het verlies van de uitkering of tot de vermindering van het aantal uitkeringen.
Het voordeel van deze paragraaf kan slechts opnieuw worden verleend indien de werkloze gedurende de voorbije 6 jaar, gerekend van datum tot datum, niet genoten heeft van dit voordeel.]1
§ 2. De verklaringen die de werkloze aflegt betreffende zijn activiteit, worden terzijde geschoven wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens worden tegengesproken.
§ 3. Het recht op uitkeringen wordt ontzegd, zelfs voor de dagen waarop de werkloze geen activiteit verricht, indien de activiteit ingevolge het aantal arbeidsuren of het bedrag van de inkomsten, niet of niet langer het karakter heeft van een bijkomstige activiteit.
De beslissing bedoeld in het eerste lid gaat in :
1° vanaf de dag waarop de activiteit niet langer het karakter heeft van een bijkomstige activiteit, indien er nog geen geldige uitkeringskaart bestond die het recht op uitkeringen verleent voor de periode ingaand vanaf de aangifte of in geval van ontbreken van aangifte of onjuiste of onvolledige aangifte;
2° vanaf de maandag volgend op de afgifte ter post van de brief waarbij de beslissing ter kennis wordt gebracht van de werkloze, in de andere gevallen.
[1 Deze paragraaf is van toepassing zelfs indien de activiteit wordt uitgeoefend buiten de voorwaarden van de §§ 1 en 1bis.]1
----------
(1)<KB 2016-09-11/03, art. 6, 255; Inwerkingtreding : 01-10-2016>
(2)<KB 2022-07-30/10, art. 6, 305; Inwerkingtreding : 01-10-2022>
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-84f2f66f75d40a683bcd6e10 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-3ea12490a08480f257e205d9 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 45.<KB 2006-07-28/33, art. 1, 154; Inwerkingtreding : 01-08-2006> Wordt voor de toepassing van artikel 44 als arbeid beschouwd :
1° de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;
2° de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen.
Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren.
De Minister bepaalt na advies van het beheerscomité :
1° de voorwaarden en de modaliteiten die dienen vervuld te worden, zowel door de werkloze als door de begunstigde privé-persoon, opdat een vrijwillige en gratis activiteit voor een privé-persoon zou kunnen uitgeoefend worden met behoud van het recht op uitkeringen;
2° de gevallen waarin een vergoeding of een materieel voordeel dat aan een werkloze wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé persoon of van sportieve activiteiten als amateuristische sportbeoefenaar, voor de toepassing van het eerste lid, 2° en van artikel 46 buiten beschouwing worden gelaten.
Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :
1° [3 de niet bezoldigde activiteit in het kader van een artistieke vorming;]3
2° [3 de artistieke activiteit die als hobby wordt verricht;]3
3° [3 de aanwezigheid van de kunstenaar bij een publieke tentoonstelling van zijn artistieke creaties, niet bedoeld in artikel 188, § 1, tweede lid, 4°;]3
4° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
5° de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :
a) de activiteit kan gezien zijn aard en omvang niet ingeschakeld worden in het economische ruilverkeer van goederen en diensten;
b) de werkloze bewijst dat de activiteit geen commercieel karakter heeft;
6° de activiteiten als vrijwillige brandweerman of als vrijwilliger bij de civiele bescherming indien zij, overeenkomstig een door de Minister vastgestelde lijst, beschouwd worden als activiteiten waaraan levensgevaar verbonden is of indien geen enkel voordeel toegekend wordt [2 of indien zij verricht zijn tijdens een periode waarin tijdelijke maatregelen van toepassing zijn genomen op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid of van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie]2.
In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :
1° studies betreffende de haalbaarheid van het vooropgestelde project;
2° het inrichten van lokalen en het aanleggen van het materiaal;
3° het leggen van contacten nodig voor de inwerkingstelling van het project.
```

### unemployment-royal-decree-1991 p-49acd28e5b9ab201e88e2401 (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-20b09f2a-34b8-42b4-8639-e3b23f530ce4)

```text
Art. 48bis.
<Opgeheven bij KB 2022-07-30/10, art. 6, 305; Inwerkingtreding : 01-10-2022>
```

### unemployment-royal-decree-1991 p-0b9ae8025705010d443c2273 (context by lk-180c570b-b6be-4a57-b0b5-1c8701624d8b, lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Art. 136.De werkloze dateert en ondertekent zijn verklaringen onder de vermelding: "Ik bevestig op mijn eer dat deze aangifte echt en volledig is".
Indien hij niet kan tekenen, worden zijn verklaringen opgetekend door de gemachtigde van zijn uitbetalingsinstelling die de stukken samen met een getuige ondertekent. De werkloze zet een kruisje in de plaats van zijn handtekening.
[2 Ter uitvoering van artikel 9, tweede lid, van het Handvest bezorgt de uitbetalingsinstelling aan de werkloze die, ofwel zich persoonlijk aanmeldt voor de indiening van een uitkeringsaanvraag of voor de aangifte van een wijzigende gebeurtenis, ofwel in toepassing van artikel 138bis, § 2, stukken overmaakt door middel van een elektronische techniek, een ontvangstbewijs, in de vorm van een papieren formulier of van een elektronisch bericht, waarvan de inhoud door de Rijksdienst wordt goedgekeurd. Dit ontvangstbewijs vermeldt :
1° de stukken die hij heeft ingediend of die hij ter plaatse heeft ondertekend;
2° de toepasselijke indieningsprocedure en -termijnen;
3° de termijn waarbinnen de controlekaart en de verantwoordingsstukken ingediend moeten worden of waarbinnen de elektronische bevestiging bedoeld in artikel 71ter, § 2, moet gebeuren, ten einde de uitkering voor een beschouwde maand te bekomen.]2
De uitbetalingsinstelling moet evenwel geen ontvangstbewijs afgeven indien de aangifte geschiedt op een formulier waarvan de werkloze een dubbel ontvangt.) <KB 1999-04-30/32, art. 6, 083; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2014-08-23/08, art. 3, 234; Inwerkingtreding : 20-09-2014>
(2)<KB 2017-01-20/13, art. 1, 258; Inwerkingtreding : 08-02-2017>
```

### unemployment-royal-decree-1991 p-03f9c371ff57b0670446cdde (cited by lk-180c570b-b6be-4a57-b0b5-1c8701624d8b, lk-31b53224-4e16-44ab-814a-8850dc38f90f, lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Art. 137.§ 1. De werkgever overhandigt uit eigen beweging:
1° (een "werkloosheidsbewijs", aan de werknemer wiens arbeidsovereenkomst, niet bedoeld in artikel 79, § 4, een einde heeft genomen, uiterlijk de laatste arbeidsdag;) <KB 1999-06-13/48, art. 5, 085; Inwerkingtreding : 01-01-2000>
2° (aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28, 1°, 49, [3 50, 51 of 77/4]3 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten of van artikel 5 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
c) in de gevallen (bedoeld in artikel 133, § 1, 4°, a), b) en c) [8 ...]8 een tweede exemplaar van het " bewijs van tijdelijke werkloosheid ", vermeldend de gegevens vereist voor de uitkeringsaanvraag;) <KB 2004-06-22/31, art. 10, 1°, 134; Inwerkingtreding : 01-01-2004> <KB 2006-09-24/46, art. 3, a), 157; Inwerkingtreding : 01-10-2006>
3° (en "prestatiestaat" aan de werknemer die het in § 2, 1° vermelde "werkloosheidsbewijs voor de inactiviteitsuren" heeft gevraagd en gerichtigd is op uitkerringen na het verstrijken van iedere maand.) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993>
4° [4 aan de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, het "bewijs van aanvang van een tewerkstelling met activeringsuitkeringen", bij de aanvang van de tewerkstelling; dit document bevat eveneens de verklaring van de werkgever bedoeld in artikel 152quater, § 7";] (Erratum, zie B.St. 30-03-2017, p. 42699);]4
5°[4 aan de werknemer bedoeld in 4°, het "activeringsvergoedingsbewijs", na het verstrijken van elke kalendermaand. Dit bewijs vervangt de controlekaart voor de toepassing van artikel 160;]4
6° [9 aan de werknemer bedoeld in artikel 71bis, § 5, een "prestatiestaat", na het verstrijken van elke kalendermaand.]9
7° (...) <KB 2004-06-22/31, art. 10, 2°, 134; Inwerkingtreding : 01-01-2004>
[5 In afwijking van het eerste lid, 1°, is de werkgever er niet toe gehouden het "werkloosheidsbewijs" te overhandigen aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen en een nieuwe arbeidsovereenkomst wordt gesloten bij dezelfde werkgever, zonder dat er een onderbreking is tussen de twee arbeidsovereenkomsten.
Voor de toepassing van het tweede lid wordt verstaan onder "ononderbroken opeenvolgende deeltijdse tewerkstellingen", een deeltijdse tewerkstelling op basis van meerdere arbeidsovereenkomsten bij dezelfde werkgever, die slechts worden onderbroken door een weekend, een feestdag of een compenserende rustdag en waarbij de factor S bedoeld in artikel 99, eerste lid, 2°, identiek is voor elk van deze arbeidsovereenkomsten.]5
§ 2. De werkgever overhandigt op verzoek van de werknemer:
1° (een "werkloosheidsbewijs voor de inactiviteitsuren", aan (...) de deeltijdse werknemer [2 ...]2 wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt en bij iedere verlaging van de overeengekomen arbeidsduur;) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993> <KB 1995-11-22/31, art. 43, 051; Inwerkingtreding : 01-01-1996>
2° een "arbeidsbewijs" betreffende de tewerkstellingsperiode;
[6 2°bis in de situatie bedoeld in § 1, tweede lid, een "werkloosheidsbewijs" aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen, wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen zoals bedoeld in § 1, derde lid.]6
3° (aan de werknemer [8 ...]8 wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
```

### unemployment-royal-decree-1991 p-fa5594792b199fce636e992f (cited by lk-180c570b-b6be-4a57-b0b5-1c8701624d8b, lk-31b53224-4e16-44ab-814a-8850dc38f90f, lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
c) [8 in de gevallen bedoeld in artikel 133, § 1, 4°, a), b) en c), voor de maand waarin de werkloosheid ingevolge staking of lock-out een aanvang kent, een tweede exemplaar van het "bewijs van tijdelijke werkloosheid", vermeldend de gegevens vereist voor de uitkeringsaanvraag;]8
(4° een "bewijs van jeugdvakantie" aan de jonge werknemer bedoeld (in artikel 78bis, § 1), die aanspraak maakt op de jeugdvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de jongere in het vakantiejaar voor het eerst jeugdvakantiedagen neemt;) <KB 2001-06-13/31, art. 9, 096; Inwerkingtreding : 01-01-2001> <AR 2007-01-24/32, art. 7, 160; Inwerkingtreding : 01-01-2007>
(5° een "bewijs van seniorvakantie" aan de werknemer bedoeld in artikel 78bis, § 2, die aanspraak maakt op de seniorvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de werknemer in het vakantiejaar voor het eerst seniorvakantiedagen neemt.) <AR 2007-01-24/32, art. 6, 160; Inwerkingtreding : 01-01-2007>
§ 3. [11 ...]11
[3 Voor de leerling bedoeld in artikel 27, 2°, c, dient de werkgever de formaliteiten na te leven inzake aangifte van de tijdelijke werkloosheid, toepasbaar in geval van schorsing van de arbeidsovereenkomst.]3
(§ 4. [11 ...]11
[3 § 5. Voor de toepassing van de vorige paragrafen alsook voor de toepassing van de uitvoeringsbepalingen genomen krachtens de vorige paragrafen, wordt de leerling bedoeld in artikel 27, 2°, c, van wie de overeenkomst wordt geschorst omwille van gelijkaardige redenen als deze voorzien in deze bepalingen, gelijkgesteld met een werknemer.]3
[8 § 6. De werkgever is er toe gehouden de tijdelijke werkloosheid die het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out, mee te delen aan de Rijksdienst.
De mededeling vermeldt inzonderheid de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werknemer die werkloos is zonder loon ten gevolge van een staking of een lock-out en die overeenkomstig § 2, 3°, de werkgever verzocht heeft een controleformulier te ontvangen;
3° de eerste dag, niet gedekt door loon, waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt als rechtstreeks of onrechtstreeks gevolg van een staking of een lock-out;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de omschrijving en de aard van de staking of lock-out;
6° het feit of de werknemer behoort tot de stakende eenheid en tewerkgesteld is in de stakende eenheid;
7° in voorkomend geval, de omstandigheden waardoor het voor de werknemer onmogelijk is om de arbeidsovereenkomst uit te voeren.
De mededeling wordt verricht op elektronische wijze, gebruik makend van het daartoe door het beheerscomité vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling gebeurt door het invullen van een elektronisch formulier, dat beschikbaar wordt gesteld via het in het vorig lid bedoelde elektronisch adres, en waarvan de inhoud door het beheerscomité wordt vastgesteld of, vanaf het tijdstip waarop het beheerscomité deze techniek voorziet, door transmissie van de betreffende gegevens via een gegevensbestand.
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
In afwijking van het derde lid, kan de mededeling gebeuren bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
```

### unemployment-royal-decree-1991 p-57d9ed6000c604059b6d5265 (cited by lk-180c570b-b6be-4a57-b0b5-1c8701624d8b, lk-31b53224-4e16-44ab-814a-8850dc38f90f)

```text
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Voor de toepassing van het vorige lid wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.]8
----------
(1)<KB 2009-05-31/05, art. 2, 183; Inwerkingtreding : 01-07-2009>
(2)<KB 2013-06-07/03, art. 12, 216; Inwerkingtreding : 01-07-2013>
(3)<KB 2014-07-01/09, art. 16, 237; Inwerkingtreding : 01-07-2015>
(4)<KB 2015-07-17/06, art. 9, 242; Inwerkingtreding : 01-08-2015>
(5)<KB 2014-08-31/13, art. 2, 244; Inwerkingtreding : 01-01-2016>
(6)<KB 2014-08-31/13, art. 3, 244; Inwerkingtreding : 01-01-2016>
(7)<KB 2016-07-12/03, art. 3, 254; Inwerkingtreding : 01-08-2016>
(8)<KB 2017-06-14/11, art. 3, 263; Inwerkingtreding : 01-01-2018>
(9)<KB 2017-10-22/06, art. 2, 271; Inwerkingtreding : 18-04-2017>
(10)<KB 2022-12-11/03, art. 2, 308; Inwerkingtreding : 26-12-2022>
(11)<KB 2024-07-09/07, art. 3, 326; Inwerkingtreding : 01-01-2025>
```

### unemployment-royal-decree-1991 p-6cd4076fd47c97fcff5be809 (context by lk-180c570b-b6be-4a57-b0b5-1c8701624d8b, lk-31b53224-4e16-44ab-814a-8850dc38f90f, lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Art. 138. De Minister bepaalt na advies van het beheerscomité:
1° de stukken die als uitkeringsaanvraag gelden;
2° welke stukken het dossier inzonderheid moet bevatten om volledig te zijn;
3° wat moet worden verstaan onder een onderbreking van het genot van de uitkeringen bedoeld in artikel 133, § 1, 2°;
4° de wijze waarop en de termijnen waarbinnen de stukken bedoeld in de artikelen 133 tot 135 door de werkloze aan de uitbetalingsinstelling, en door deze aan het werkloosheidsbureau worden bezorgd.
Het beheerscomité bepaalt (...) de inhoud en het model van de stukken bedoeld in de artikelen 133 tot 137. <KB 2003-03-12/42, art. 17, 126; Inwerkingtreding : 01-01-2003>
(Voor de toepassing van artikel 11bis van het Handvest worden de procedure en de termijnen bepaald krachtens het eerste lid, 1°, 2° en 4°, in samenlezing met de artikelen 145 en 167, §§ 3 en 4, en met de bepalingen opgenomen in of uitgevaardigd krachtens artikel 147 van onderhavig besluit, geacht minstens gelijkwaardige waarborgen te bieden voor de werkloze. De voormelde procedure en termijnen treden dus in de plaats van deze vermeld in de artikelen 10 en 11 van het Handvest.) <KB 1999-04-30/33, art. 1, 080; Inwerkingtreding : 01-01-1997>
```

### unemployment-royal-decree-1991 p-c614232537c68e4ef81e0f82 (context by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Art. 59decies.
<Opgeheven bij W 2025-07-18/06, art. 141, 329; Inwerkingtreding : 01-03-2026>
Afdeling 3. - Arbeidsgeschiktheid.
```

### unemployment-royal-decree-1991 p-772b2db919a59c4b4cee8531 (cited by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Art. 60. Om uitkeringen te genieten moet de werknemer arbeidsgeschikt zijn in de zin van de wetgeving op de verplichte ziekte- en invaliditeitsverzekering.
```

### unemployment-royal-decree-1991 p-e871a165442cec9e64a0c2e2 (cited by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Art. 61.§ 1. Kan geen uitkeringen genieten de werknemer die een uitkering ontvangt ingevolge een Belgische ziekte- of invaliditeitsverzekering.
In afwijking van het eerste lid kan hij nochtans uitkeringen als tijdelijk werkloze genieten indien hij krachtens de op hem toepasselijke verzekeringsregeling bepaalde arbeid mag verrichten onder voorbehoud van schorsing of tijdelijke vermindering van zijn recht op uitkering of pensioen wegens ziekte of invaliditeit.
[1 Het voorbehoud bedoeld in het tweede lid geldt niet voor de gerechtigde die een tewerkstelling uitoefent, buiten het normale arbeidscircuit, in een onderneming die onder het Paritair Comité 327 voor de beschutte werkplaatsen, de sociale werkplaatsen en de "maatwerkbedrijven" valt, als bedoeld in artikel 230, § 1, zesde lid, van het koninklijk besluit van 3 juli 1996 tot uitvoering van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994.]1
§ 2. Kan geen uitkeringen genieten de werknemer die tijdelijk volledig of gedeeltelijk arbeidsongeschikt is overeenkomstig de Belgische wetgeving die betrekking heeft op de schadeloosstelling voor arbeidsongevallen, ongevallen op de weg naar of van het werk of beroepsziekten.
In afwijking van het eerste lid kan hij nochtans uitkeringen als tijdelijk werkloze genieten indien hij krachtens de op hem toepasselijke verzekeringsregeling bepaalde arbeid mag verrichten onder voorbehoud van schorsing of tijdelijke vermindering van zijn recht op vergoeding.
De werknemer die blijvend arbeidsongeschikt is overeenkomstig de voormelde Belgische wetgeving kan uitkeringen genieten, behalve indien hij overeenkomstig artikel 62 als arbeidsongeschikt wordt beschouwd.
§ 3. Kan niet van uitkeringen genieten de werknemer die, ingevolge een regeling inzake sociale zekerheid anders dan deze bedoeld in de voorgaande paragrafen, een prestatie geniet wegens een arbeidsongeschiktheid of een invaliditeit.
De werknemer bedoeld in het voorgaande lid kan evenwsel uitkeringen genieten indien hij, op advies van de voor het werkloosheidsbureau aangewezen geneesheer overeenkomstig de procedure voorzien in artikel 141, door de directeur als arbeidsgeschikt in de zin van de Belgische verplichte ziekte- en invaliditeitsverzekering wordt beschouwd en voor zover de regeling die de prestatie toekent het genot niet afhankelijk stelt van het verbod nog te arbeiden. Artikel 130 is van toepassing behalve indien de prestatie toegekend wordt ingevolge een vreemde wetgeving inzake arbeidsongevallen, ongevallen op de weg naar en van het werk of beroepsziekten.
----------
(1)<W 2020-05-04/14, art. 2, 294; Inwerkingtreding : 13-03-2020>
```

### unemployment-royal-decree-1991 p-c49317550afbacaef5162ff7 (context by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Art. 62. § 1. Kan geen uitkeringen genieten de werknemer die, op advies van de voor het werkloosheidsbureau aangewezen geneesheer, overeenkomstig de procedure voorzien in artikel 141, door de directeur wordt beschouwd als ongeschikt tot werken in de zin van de wetgeving op de verplichte ziekte- en invaliditeitsverzekering. De beslissing van de directeur heeft uitwerking de dag volgend op de afgifte ter post van de brief waarbij de beslissing ter kennis wordt gebracht van de werkloze.
Indien de werknemer, die als ongeschikt wordt beschouwd, deze beslissing voor de bevoegde rechtsmacht betwist en in het gelijk wordt gesteld, betaalt de Rijksdienst aan de verzekeringsinstelling het bedrag terug van de uitkeringen van de ziekte- en invaliditeitsverzekering, inmiddels door de werknemer ontvangen, ten belope van het bedrag van de uitkeringen die hem door de Rijksdienst verschuldigd zijn.
Voor periodes waarvoor de werkloze uitkeringen heeft genoten ten laste van de verzekeringsinstelling geldt het voorgaande lid evenwel slechts voor zover de rechterlijke uitspraak tegenstelbaar werd verklaard aan de verzekeringsinstelling of de werknemer zich bereid verklaart afstand te doen van de uitkeringen die hij ontving van de ziekte- en invaliditeitsverzekering.
§ 2. De werknemer die bij toepassing van de wetgeving op de verplichte ziekte- en invaliditeitsverzekering als geschikt wordt beschouwd en die deze beslissing voor de bevoegde rechtsmacht betwist, kan voorlopig uitkeringen genieten.
Indien hij in het gelijk wordt gesteld, betaalt de verzekeringsinstelling aan de Rijksdienst het bedrag van de intussen aan de werknemer betaalde uitkeringen terug ten belope van het totaal van de achterstallige uitkeringen van de ziekte- en invaliditeitsverzekering waarop de betrokkene recht heeft, terwijl het saldo wordt teruggevorderd door de Rijksdienst.
Deze werknemer blijft als geschikt beschouwd zolang de bevoegde rechtsmacht er niet anders over beslist. Hij blijft onderworpen aan de bepalingen van dit besluit, zonder nochtans uitgesloten te kunnen worden uit hoofde van dezelfde ongeschiktheid.
Afdeling 4. - Leeftijdsvoorwaarden.
```

### rva-infosheet-e21-construction-economic-causes p-bee40374eae31705453c6eef (context by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Tijdelijke werkloosheid – bouwsector - werkgebrek op grond van economische oorzaken voor arbeiders
```

### rva-infosheet-e21-construction-economic-causes p-3ea5fb3808ad512fe6d6ee5b (cited by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Inhoud van deze pagina
E21
Laatste update : 18.03.2025
Snelle toegang
```

### rva-infosheet-e21-construction-economic-causes p-69c96aa6378c10ec3c0517a3 (context by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Waarom dit infoblad?
Om u te informeren over de te volgen procedure indien u een regeling wil invoeren van tijdelijke werkloosheid wegens werkgebrek om economische redenen voor uw arbeiders in de bouwsector.
De uitgelegde procedure is in het bijzonder gebaseerd op:
het koninklijk besluit van 30.07.2010 tot vaststelling, voor de ondernemingen die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, van de voorwaarden waaronder het gebrek aan werk wegens economische oorzaken de uitvoering van de arbeidsovereenkomst voor werklieden schorst;
```

### rva-infosheet-e21-construction-economic-causes p-01a6584d7b2c5399bc6bfdbb (context by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Wat indien u zich vergist heeft?
Indien de werkgever zich vergist heeft en ten onrechte een mededeling van de eerste effectieve werkloosheidsdag heeft verstuurd, dan moet hij de mededeling aan de RVA (in principe via elektronische weg) zo snel mogelijk annuleren. De wet voorziet dat dit moet gebeuren ten laatste de werkdag volgend op de dag die als eerste effectieve werkloosheidsdag is meegedeeld aan de RVA.
Voorbeeld: u hebt op donderdag 10.04 een mededeling verstuurd van de eerste effectieve werkloosheidsdag wegens werkgebrek vanaf dinsdag 15.04. Naar aanleiding van en onverwachte opdracht is er toch werk. U hebt tot uiterlijk woensdag 16.04 de tijd om uw mededeling van de eerste effectieve werkloosheidsdag te annuleren.
De elektronische toepassing laat toe dat de mededeling na deze datum kan geannuleerd worden. Met deze annulatie wordt evenwel geen rekening gehouden indien blijkt dat de werkgever ter kwader trouw is of de annulaties een repetitief karakter vertonen.
Stelt de werkgever de werknemers later in de maand effectief tijdelijk werkloos, dan moet hij een nieuwe mededeling van de eerste effectieve werkloosheidsdag versturen aan de RVA.
Indien u de eerste - foutieve - mededeling bent vergeten te annuleren vooraleer u een nieuwe mededeling verstuurt, dan zal de RVA u contacteren met de vraag welke mededeling moet worden geannuleerd. Indien u niet reageert, zal de RVA ervan uitgaan dat de tweede mededeling overbodig was. Omdat de eerst medegedeelde datum niet overeenstemt met de eerste werkloosheidsdag vermeld in de ASR scenario 5 (zie verder Maandelijkse elektronische aangifte - ASR scenario 5 ‘Maandelijkse aangifte van de uren tijdelijke werkloosheid of schorsing bedienden’), mag de uitbetalingsinstelling voor die maand geen uitkering betalen. U moet dan loon betalen voor alle dagen van tijdelijke werkloosheid tot aan het einde van de maand (zie verder ‘Wat gebeurt er als de mededelingen niet voortijdig of laattijdig verstuurd worden aan de RVA?’).
```

### rva-infosheet-e21-construction-economic-causes p-8a7bd96d43fa2dc0e29d245f (cited by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Wat indien de arbeidsovereenkomst op de 1ste effectieve werkloosheidsdag omwille van een andere reden geschorst is?
Indien op de eerste effectieve werkloosheidsdag de arbeidsovereenkomst gelijktijdig ook geschorst is omwille van een andere reden (bv. als gevolg van ziekte, individuele vakantie of inhaalrust), dan wordt de mededeling ten aanzien van die arbeider als geldig beschouwd. De arbeider moet die gebeurtenis (ziekte, vakantie …) aanduiden op zijn controlekaart en hij zal voor die dagen geen werkloosheidsuitkeringen ontvangen. In dit geval stemt de door u meegedeelde eerste effectieve werkloosheidsdag dus niet overeen met de eerste dag waarvoor werkloosheidsuitkeringen worden toegekend.
```

### rva-infosheet-e21-construction-economic-causes p-8b09894277f0b8fa787464f9 (context by lk-19e0c468-dcb6-470a-b8be-14d3439adbb9)

```text
Wie verstuurt de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag voor werknemers uitzendkrachten?
Voor de uitzendkrachten worden de mededelingen tijdelijke werkloosheid verstuurd door het uitzendkantoor. Het uitzendkantoor vermeldt dan dat de mededelingen worden verstuurd voor uitzendkrachten, en vermeldt tevens de naam en het KBO-nummer van uw onderneming.
```

### unemployment-royal-decree-1991 p-b8281d47220411e251dfea47 (context by lk-1a67ff0f-5842-46ae-bf2f-b5cf120eb35d)

```text
Art. 143.[1 De directeur en de in artikel 142, § 2, eerste lid, bedoelde personen kunnen eveneens beslissingen nemen inzake het recht op uitkeringen ten aanzien van de werknemer die, de dag waarop de beslissing wordt genomen, de dag waarop ze ter kennis wordt gebracht of de dag waarop ze in werking moet treden, geen uitkeringen verkregen of aangevraagd heeft.]1
----------
(1)<KB 2015-07-17/06, art. 13, 242; Inwerkingtreding : 01-08-2015>
```

### unemployment-royal-decree-1991 p-b4dfec57fb3c5c213d79549f (cited by lk-1a67ff0f-5842-46ae-bf2f-b5cf120eb35d)

```text
Art. 144.§ 1. [5 Vooraleer in toepassing van artikel 142, § 1, of 149 door de directeur een beslissing genomen wordt inzake ontzegging, uitsluiting of schorsing van het recht op uitkeringen, wordt de werknemer opgeroepen om gehoord te worden omtrent de feitelijke grondslag van de beslissing en omtrent zijn verweermiddelen.]5.
Het verhoor vindt ten vroegste plaats de tiende dag na de afgifte van de uitnodiging ter post. De oproeping gebeurt door middel van een geschrift dat de reden, de dag en het uur van het verhoor vermeldt, alsmede de mogelijkheid om niet te verschijnen doch schriftelijk verweermiddelen naar voren te brengen.
Indien de werknemer de dag waarvoor hij opgeroepen werd belet is, mag hij vragen dat het verhoor verdaagd wordt tot een datum die niet later mag vallen dat vijftien dagen na die welke eerst was vastgesteld. Behoudens gevallen van overmacht wordt het uitstel slechts eenmaal verleend. (De vraag tot uitstel moet, behoudens overmacht, uiterlijk toekomen op het werkloosheidsbureau de dag voorafgaand aan deze waarvoor hij opgeroepen werd.) <KB 1998-07-10/35, art. 1, 066; Inwerkingtreding : 01-08-1998>
De werknemer kan zich laten vertegenwoordigen of bijstaan door een advocaat of door een afgevaardigde van een werknemersorganisatie welke een erkende uitbetalingsinstelling heeft opgericht.
(De werknemer die via zijn uitbetalingsinstelling schriftelijk heeft medegedeeld dat hij niet wenst gehoord te worden, wordt in afwijking van onderhavig artikel, niet opgeroepen.) <KB 1998-07-10/35, art. 1, 066; Inwerkingtreding : 01-08-1998>
§ 2. De werknemer moet evenwel niet opgeroepen worden indien:
(1° het recht op uitkeringen ontzegd wordt op grond van artikel 27, 1° of 2°, 28 of 29, inzonderheid omdat de uitvoering van de arbeidsovereenkomst, van de werknemer die aanspraak maakt op uitkeringen als tijdelijk werkloze, niet geldig werd geschorst aangezien de vormvereisten niet werden nageleefd of aangezien de feitelijke omstandigheden niet overeenstemmen met deze die de wetgeving vereist;) <KB 1998-07-10/35, art. 1, 066; Inwerkingtreding : 01-08-1998>
2° hij niet voldoet aan de toelaatbaarheidsvoorwaarden vermeld in de artikelen 30 tot 43;
3° het recht op uitkeringen ontzegd wordt op grond van artikel 44 omdat hij als tijdelijk werkloze aanspraak kan maken op loon;
4° [4 het recht op uitkeringen ontzegd wordt op grond van artikel 44 omdat hij aanspraak kan maken op loon in de zin van artikel 46, § 1, 1°, 2°, 3° of 4° of omdat hij op grond van artikel 46, § 2 [7 ...]7 geacht wordt een loon te hebben ontvangen;]4
(4bis° het recht op uitkeringen ingetrokken wordt op grond van de artikelen 44, 46, § 1, eerste lid, 5° en 47, omdat de werknemer de vergoeding of de schadevergoeding heeft verkregen waarop hij aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst;) <KB 1994-12-14/32, art. 1, 041; Inwerkingtreding : 29-12-1994>
5° (hij niet voldoet aan de voorwaarden vermeld in de artikelen 52, § 3, tweede lid, 52bis, § 2, derde lid, [7 ...]7 of 155, tweede lid;) <KB 1995-11-22/31, art. 44, 051; Inwerkingtreding : 01-01-1996>
5°bis [7 ...]7
(6° het recht op uitkeringen wordt ontzegd op grond van de artikelen 55, 2°, 4° tot 7°, 60 tot 70, 73, 74, § 2, derde lid, 75, 76, [7 of 78bis]7;) <KB 2001-12-19/39, art. 26, 104; Inwerkingtreding : 01-01-2002, met beperkingen>
7° (het recht op uitkeringen ontzegd wordt op grond van de bepalingen betreffende de berekening van de uitkeringen vermeld in de artikelen 99 tot 129 en [7 in de artikelen 131bis, 131ter, 131quinquies, 131septies/1 en 131septies/2]7.) <KB 2002-01-25/35, art. 2, 109; Inwerkingtreding : 01-04-2002>
8° de datum vanaf dewelke het recht op uitkeringen wordt toegekend of waarop de wijzigende gebeurtenis invloed heeft op de uitkering, krachtens artikel 147, derde lid, wordt verschoven;
9° hij reeds opgeroepen werd in toepassing van § 1 en de directeur bijkomende inlichtingen ingewonnen heeft betreffende feiten waarover de werknemer reeds gehoord werd;
10° (het recht op een toeslag wordt ontzegd op grond van de artikelen 129bis tot 129quater [7 en]7 131septies /1.) <KB 2009-01-15/37, art. 6, 179; Inwerkingtreding : 01-02-2009; zie ook art. 7>
[2 11° [7 ...]7]2
(In afwijking van het voorgaande lid moet de werknemer opgeroepen worden indien de beslissing leidt tot de terugvordering van uitkeringen op grond van artikel 170, behalve indien deze beslissing genomen is in toepassing van :
```

### unemployment-royal-decree-1991 p-654955dfe10af3439cd8e01c (cited by lk-1a67ff0f-5842-46ae-bf2f-b5cf120eb35d)

```text
1° artikel 44, 46, § 1, eerste lid, 5° en 47, omdat de werknemer de vergoeding of de schadevergoeding waarop hij aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, heeft verkregen;
2° artikel 27, 2° of artikel 44 en 46, § 1, eerste lid, 1°, omdat de uitvoering van de arbeidsovereenkomst, van de werknemer die aanspraak maakt op uitkeringen als tijdelijk werkloze, niet geldig werd geschorst aangezien de vormvereisten niet werden nageleefd of aangezien de feitelijke omstandigheden niet overeenstemmen met deze die de wetgeving vereist; in voorkomend geval wordt de werknemer evenwel schriftelijk in kennis gesteld van de mogelijkheid schriftelijk zijn verweermiddelen in te dienen binnen de termijn van 10 dagen na de verzending van de kennisgeving;
3° artikel 62, § 2, tweede lid.) <KB 1998-07-10/35, art. 1, 066; Inwerkingtreding : 01-08-1998>
[1 4° artikel 70.]1
§ 3. De werknemer wordt opgeroepen om gehoord te worden overeenkomstig de procedure vermeld in § 1, vooraleer een beslissing wordt genomen die leidt tot een vermindering van het bedrag van de uitkering in toepassing van artikel 130 [7 ...]7.
De oproeping is niet vereist wanneer de werknemer voorheen reeds opgeroepen werd in toepassing van het eerste lid en het bedrag van de uitkering aangepast wordt ten gevolge van de wijziging van het bedrag van het inkomen of ten gevolge van de toepassing van de bepalingen betreffende de berekening van de uitkeringen, vermeld in de artikelen 99 tot 129, (...). <KB 1998-07-10/35, art. 1, 066; Inwerkingtreding : 01-08-1998>
§ 4. De werknemer moet niet opgeroepen worden om gehoord te worden vooraleer een beslissing wordt genomen waarbij een aanvraag tot vrijstelling van controle of tot vrijstelling van bepaalde toekenningsvoorwaarden wordt afgewezen.
[§ 5. De bepalingen van de §§ 1 en 2 zijn evenwel niet toepasselijk indien navermelde voorwaarden gelijktijdig vervuld zijn :
1° de Rijksdienst heeft een niet toegelaten cumulatie vastgesteld door een vergelijking van gegevensbestanden betreffende de betaalde uitkeringen in de zin van artikel 27 enerzijds, met gegevensbestanden betreffende de indienstname als werknemer, betreffende loon- en arbeidstijdgegevens of betreffende uitkeringen toegekend ten laste van de ziekte- en invaliditeitsverzekering anderzijds;] <KB 2007-06-03/37, art. 1, 167; Inwerkingtreding : 01-07-2007>
[1 2° de werknemer werd schriftelijk in kennis gesteld van deze vaststelling en van de mogelijkheid om binnen de vijftien dagen na de afgifte ter post van de brief waarmee hij in kennis wordt gesteld, schriftelijk verweer te laten geworden of schriftelijk te vragen om gehoord te worden.]1
[Indien de werkloze in toepassing van het eerste lid, 2° vraagt om gehoord te worden, wordt toepassing gemaakt van § 1.] <KB 2007-06-03/37, art. 1, 167; Inwerkingtreding : 01-07-2007>
----------
(1)<KB 2009-06-07/16, art. 1, 185; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-04-19/04, art. 4, 190; Inwerkingtreding : 01-05-2010>
(3)<KB 2012-07-20/03, art. 12, 204; Inwerkingtreding : 09-08-2012>
(4)<KB 2014-04-19/13, art. 1, 227; Inwerkingtreding : 08-05-2014>
(5)<KB 2015-07-17/06, art. 14, 242; Inwerkingtreding : 01-08-2015>
(6)<KB 2019-06-23/05, art. 2, 289; Inwerkingtreding : 15-07-2019>
(7)<W 2025-07-18/06, art. 185, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-55ad432748fc3bfd6551aa3e (context by lk-1a67ff0f-5842-46ae-bf2f-b5cf120eb35d)

```text
Art. 145.[2 De beslissing van de directeur over het recht op uitkeringen wordt genomen binnen een termijn van één maand, te rekenen vanaf de dag volgend op deze waarop het werkloosheidsbureau in het bezit is van het volledig dossier.]2.
(Indien de beslissing de uitvoering van een rechterlijke beslissing betreft, gaat deze termijn in de dag volgend op deze waarop de beroepstermijn verstrijkt of, indien de uitvoering de indiening van bijkomende stukken door de werkloze vereist, de dag volgend op de latere dag waarop de werkloze bij het werkloosheidsbureau een volledig dossier indient.
Indien de beslissing een vraag tot herziening betreft bedoeld in artikel 149, ingediend door de werkloze met het oog op de toekenning van uitkeringen, gaat deze termijn in op de dag volgend op deze waarop de werkloze bij het werkloosheidsbureau een volledig dossier betreffende de vraag tot herziening heeft ingediend.) <KB 1999-04-30/32, art. 7, 083; Inwerkingtreding : 01-01-1997>
In het geval bedoeld in artikel 73 gaat deze termijn ten vroegste in de dag volgend op deze waarop het beheerscomité een beslissing neemt.
Indien de werkloze in toepassing van artikel 144 wordt opgeroepen om gehoord te worden, wordt deze termijn met tien dagen verlengd. Indien het verhoor, in toepassing van artikel 144, § 1, derde lid, wordt verdaagd, wordt de termijn van één maand en tien dagen op evenredige wijze verlengd.
[1 Indien de werkloze in toepassing van artikel 141 wordt opgeroepen om een medisch onderzoek te ondergaan, wordt deze termijn met tien dagen verlengd. Indien het medisch onderzoek in toepassing van artikel 141, tweede lid wordt uitgesteld, wordt de termijn van één maand en tien dagen ten belope van de duur van het uitstel verlengd.]1
----------
(1)<KB 2009-06-07/15, art. 2, 184; Inwerkingtreding : 01-07-2009>
(2)<KB 2015-07-17/06, art. 15, 242; Inwerkingtreding : 01-08-2015>
```

### unemployment-royal-decree-1991 p-31e1a7499d1550843f44284f (context by lk-2471318e-6ffd-4836-861b-96b46d9623fe)

```text
Art. 53bis.<Ingevoegd bij KB 2000-06-29/32, art. 4; Inwerkingtreding : 01-08-2000> § 1. Voor de gebeurtenissen, bedoeld in artikel 51, [2 en voor zover artikel 52bis, § 2, niet van toepassing is]2 kan de directeur zich beperken tot het geven van een verwittiging.
De verwittiging, bedoeld in het vorige lid, wordt aan de werkloze betekend.
§ 2. Voor de gebeurtenissen bedoeld in artikel 51, [2 en voor zover artikel 52bis, § 2, niet van toepassing is,]2 kan de directeur de uitsluitingsbeslissing gepaard laten gaan met een geheel of gedeeltelijk uitstel.
De termijn van het uitstel wordt uitgedrukt in weken.
§ 3. De directeur kan de maatregelen, bepaald in de §§ 1 en 2 enkel toepassen, indien, binnen de twee jaar die de gebeurtenis voorafgaan, geen gebeurtenis plaatsgevonden heeft die aanleiding heeft gegeven tot de toepassing van artikel 52 of 52bis.
[1 § 4. Voor de toepassing van dit artikel worden de personen die, ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, door de bevoegde gewestelijke overheden zijn aangesteld voor de controle van de passieve beschikbaarheid van werklozen en voor het nemen van de beslissingen die hiermee verband houden, gelijkgesteld met de directeur.]1
----------
(1)<KB 2015-07-17/06, art. 4, 242; Inwerkingtreding : 01-08-2015>
(2)<W 2025-07-18/06, art. 119, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-0e04fae496b27b975192dd69 (cited by lk-2471318e-6ffd-4836-861b-96b46d9623fe)

```text
Art. 54.[1 Onverminderd de toepassing van artikel 51 tot 53bis, wordt geen uitkering toegekend gedurende vier weken te rekenen vanaf de verandering van dienstbetrekking aan de werknemer die, zonder uitkeringen aan te vragen, een passende dienstbetrekking heeft verlaten om een andere uit te oefenen, tenzij hij in de loop van deze vier weken tijdelijk werkloos wordt gesteld of zijn nieuwe dienstbetrekking verliest ten gevolge van overmacht.]1
De ziekteperiode verlengt op evenredige wijze de duur van de uitsluiting.
----------
(1)<KB 2018-01-18/19, art. 4, 276; Inwerkingtreding : 19-02-2018>
```

### unemployment-royal-decree-1991 p-24a64b2365912b40aca3efb1 (context by lk-2471318e-6ffd-4836-861b-96b46d9623fe)

```text
Art. 55.Geen uitkering wordt toegekend:
1° voor de werkdagen waarop gewoonlijk niet gewerkt wordt ingevolge de gebruiken in de sector, de streek, de plaats of de onderneming, zolang de werknemer door een arbeidsovereenkomst verbonden blijft. De beëindiging van de arbeidsovereenkomst komt evenwel niet in aanmerking indien zij uitsluitend betrekking heeft op de werkdagen waarop gewoonlijk niet gewerkt wordt, wanneer de werknemer na die dagen zijn arbeid normaal hervat, behalve indien de duur van de werkonderbreking meer dan dertig dagen bedraagt. (Deze bepaling geldt niet voor de inkomensgarantie-uitkering die de deeltijdse werknemer [1 ...]1 normaal geniet tijdens de periode van deeltijdse activiteit;) <KB 1995-11-22/31, art. 11, 051; Inwerkingtreding : 01-01-1996>
2° in geval van verlating van de betrekking in loondienst om een beroep uit te oefenen waardoor de werknemer niet valt onder de sociale zekerheid, sector werkloosheid, gedurende de periode van de uitoefening van dit beroep, en in ieder geval ten minste gedurende zes maanden te rekenen vanaf de werkverlating;
3° gedurende de tijdelijke onderbreking van de uitoefening van een beroep waardoor de werknemer niet valt onder de sociale zekerheid, sector werkloosheid;
4° in geval van verlating van de betrekking in loondienst om zijn kind op te voeden, gedurende de duur van de onbeschikbaarheid, en in ieder geval ten minste gedurende zes maanden te rekenen vanaf de werkverlating;
5° in geval van vermindering met ten minste de helft van de betrekking in loondienst om zijn kind op te voeden, gedurende de duur van de onbeschikbaarheid, en in ieder geval ten minste gedurende zes maanden te rekenen vanaf de vermindering van de prestaties. Deze bepaling geldt niet voor periodes van tijdelijk werkloosheid;
6° gedurende de periode waarvoor de werknemer onderbrekingsuitkeringen geniet ingevolge de onderbrekking van zijn beroepsloopbaan;
7° (voor de zaterdagen of halve zaterdagen, die door de Minister, na advies van het beheerscomité, gelijkgesteld worden met niet-vergoedbare dagen of halve dagen.) <KB 1996-12-13/33, art. 3, 056; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2013-06-07/03, art. 2, 216; Inwerkingtreding : 01-07-2013>
Afdeling 2. - Beschikbaarheid voor de arbeidsmarkt.
```

### socialsecurity-temporary-unemployment-application-about p-ba19dab183b29b6ad449355b (context by lk-31b53224-4e16-44ab-814a-8850dc38f90f)

```text
Force majeure
L'article 26 de la loi sur les contrats de travail traite de la suspension temporaire du contrat suite à la force majeure. Cette forme de suspension peut survenir tant chez les ouvriers que chez les employés. Il n'y a aucune obligation de communication, mais la possibilité de communiquer la situation de force majeure est toutefois prévue pour préserver la sécurité juridique de l'employeur et du travailleur.
```

### socialsecurity-temporary-unemployment-application-about p-2d9eda2380390bbf5bbf14fb (cited by lk-31b53224-4e16-44ab-814a-8850dc38f90f)

```text
Grève
L'article 137 § 6 de l'arrêté royal portant sur la réglementation du chômage oblige l'employeur de communiquer électroniquement à l'ONEM le chômage temporaire qui est la conséquence d'une grève.
```

### socialsecurity-temporary-unemployment-application-about p-a5753c657a672bea6fa677c7 (context by lk-31b53224-4e16-44ab-814a-8850dc38f90f)

```text
Modifications et annulations
En cas de communication pour intempéries ou de communication du premier jour de chômage effectif pour causes économiques, une modification ou une annulation est possible jusqu’au 15ème jour du mois suivant le mois au cours duquel survient le premier jour de chômage.
Toutefois, une modification portant sur la date de début du chômage temporaire n’est pas autorisée.
Pour les autres types de chômage, une modification ou annulation est possible jusqu’au 15ème jour du mois suivant le mois au cours duquel survient le dernier jour de chômage.
```

### unemployment-royal-decree-1991 p-44faf1e9410006f5b021f06d (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 98ter.[1 Voor de toepassing van [2 artikel 97]2 moet de vrijwillig deeltijdse werknemer evenveel halve uitkeringen bewijzen als het aantal uitkeringen dat vereist is voor de voltijdse werknemer. Het ontvangen aantal halve uitkeringen mag evenwel slechts in rekening worden gebracht ten belope van ten hoogste 26 halve uitkeringen per maand.
Het beheerscomité bepaalt de inhoud en het model van de documenten die gelden als aanvraag om vrijstelling bedoeld in [2 de artikelen 90 en 94ter tot 97]2.
De directeur kan in de navermelde gevallen de werkloze die bewijst dat hij te goeder trouw heeft gehandeld, gelijkstellen met een werkloze die voldeed aan de reglementaire bepalingen :
1° het dossier van de werkloze werd ingediend bij een ander werkloosheidsbureau dan datgene bedoeld in de artikelen 138, eerste lid, 4° en 142;
2° de werkloze die verhuist heeft nagelaten een nieuw dossier in te dienen in toepassing van artikel 133, § 1, 6°, of van artikel 134, § 1, 1°.
De personen die, ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus1980 tot hervorming der instellingen, door de bevoegde gewestelijke overheden zijn aangesteld voor de controle van de passieve beschikbaarheid van werklozen en voor het nemen van de beslissingen die hiermee verband houden, kunnen de werkloze die bewijst dat hij zich te goeder trouw heeft ingeschreven als werkzoekende bij een andere gewestelijke dienst voor arbeidsbemiddeling dan de bevoegde dienst bedoeld in artikel 58, gelijkstellen met een werkloze die voldeed aan de reglementaire bepalingen.]1
----------
(1)<Ingevoegd bij KB 2015-07-17/06, art. 7, 242; Inwerkingtreding : 01-08-2015>
(2)<W 2025-07-18/06, art. 163, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK IV. - Berekening van de uitkeringen.
Afdeling 1. - Aantal daguitkeringen.
Onderafdeling 1. - Algemene bepalingen.
```

### unemployment-royal-decree-1991 p-09073563713e41f1113ce950 (cited by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 99.Voor de toepassing van dit hoofdstuk moet verstaan worden onder:
1° Q : [1 de contractueel gemiddelde wekelijkse arbeidsduur, verhoogd met de betaalde uren inhaalrust ingevolge een regeling tot vermindering van de arbeidsduur of het gemiddeld aantal uren dat dient voor de berekening van de vergoeding, indien het een leerling betreft bedoeld in artikel 27, 14°;]1
(2° S : de gemiddelde wekelijkse arbeidsduur van de maatpersoon, verhoogd met de betaalde uren inhaalrust ingevolge een regeling tot vermindering van de arbeidsduur) <KB 2001-06-10/60, art. 68, 097; Inwerkingtreding : 01-01-2003>
3° P: het aantal uren waarop de werknemer tijdelijk werkloos werd gesteld in de beschouwde maand en waarvoor geen loon verschuldigd is; voor de berekening van dit aantal uren wordt, voor zover geen afwijking voorzien werd krachtens artikel 74, § 1, slechts rekening gehouden met het verlies van een volledige arbeidsdag, zoals bepaald door het (normaal werkrooster van de betrokken werknemer); <KB 2001-06-10/60, art. 68, 097; Inwerkingtreding : 01-01-2003>
4° (opgeheven) <KB 1995-12-22/54, art. 4, 052; Inwerkingtreding : 01-01-1996>
5° (opgeheven) <KB 1995-12-22/54, art. 4, 052; Inwerkingtreding : 01-01-1996>
----------
(1)<KB 2014-07-01/09, art. 12, 237; Inwerkingtreding : 01-07-2015>
Onderafdeling 2. - Uitkeringsstelsel in geval van volledige werkloosheid.
```

### unemployment-royal-decree-1991 p-99cb6f76546bb550f447f382 (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 100.[1 De voltijdse werknemer en de jonge werknemer bedoeld in artikel 36 kunnen, in geval van volledige werkloosheid, uitkeringen genieten voor alle dagen van de week, behalve de zondagen.]1
----------
(1)<W 2025-07-18/06, art. 164, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-6181108e8766bb6c8fe7cd24 (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 73. De voorwaarden waaronder uitkeringen worden toegekend aan de werknemers die aan een staking deelnemen of die getroffen worden door een lock-out, worden door Ons bepaald, na advies van het beheerscomité.
De werknemers wier werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out kunnen slechts uitkeringen genieten mits toelating van het beheerscomité.
Het beheerscomité houdt bij het verlenen van zijn toelating inzonderheid rekening met het feit of de werknemers niet behoren tot de arbeidseenheid waarin zich stakende werknemers bevinden en of zij geen belang kunnen hebben bij de inwilliging van de eisen van de stakers.
```

### unemployment-royal-decree-1991 p-a5992b3545b9b89970a0c231 (cited by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 74. (§ 1. In afwijking van artikel 44 kunnen de werknemers bedoeld in artikel 28, § 3, 1° en 3°, en de werknemers die behoren tot de categorieën vastgesteld door de Minister na advies van het beheerscomité, uitkeringen genieten voor halve werkloosheidsdagen.) <KB 1994-11-09/31, art. 4, 039; Inwerkingtreding : 14-11-1994>
(De Minister kan na advies van het beheerscomité beslissen welke categorieën van werknemers, behorende tot een bijzondere beroepscategorie, in afwijking van de artikelen 100 tot 105 voor de dagen of de halve dagen van volledige werkloosheid :
1° een aantal uitkeringen kunnen genieten volgens een vijfdaags uitkeringsstelsel. In dit geval wordt het dagbedrag van de uitkering verhoogd met 20 %;
2° een aantal uitkeringen volgens het zesdaagse uitkeringsstelsel kunnen genieten, berekend volgens de formule bedoeld in artikel 106. In dit geval is de factor P gelijk aan het theoretisch aantal arbeidsuren van de (maatpersoon) voor de periode in beschouwde maand waarvoor een geldige uitkeringskaart bestaat die het recht op uitkeringen verleent, verminderd met het aantal uren waarvoor loon verschuldigd is, gelegen in deze periode. Het bekomen aantal wordt verminderd met één eenheid voor elke dag waarvoor er krachtens de bepalingen van dit besluit geen uitkeringen kunnen toegekend worden.) <KB 1997-12-22/53, art. 1, 065; Inwerkingtreding : 01-01-1998> <KB 2001-06-10/60, art. 67, 097; Inwerkingtreding : 01-01-2003>
§ 2. In afwijking van artikel 44 worden de havenarbeiders bedoeld in artikel 28, § 3, 1°, geacht zonder arbeid en loon te zijn, de dagen waarop zij afwezig zijn om een reden die aanleiding geeft tot verlof wegens bijzondere gebeurtenissen, overeenkomstig het besluit vastgesteld ter uitvoering van de wetgeving die betrekking heeft op de arbeidsovereenkomsten, of overeenkomstig een algemeen verbindend verklaarde collectieve arbeidsovereenkomst van het bevoegd paritair comité. Deze regel geldt ook voor de werknemers van deze havens die, hoewel zij geen regeling voor bestaanszekerheid genieten, door het bevoegd paritair comité niettemin worden aangezien als behorend tot het havenbedrijf.
Het eerste lid is niet toepasselijk op de havenarbeiders van Antwerpen wanneer de in dit lid bedoelde afwezigheidsdagen vallen in een periode waarvoor deze arbeiders recht hebben op een loon gewaarborgd door een loonovereenkomst.
De havenarbeiders, niet bedoeld in artikel 28, § 3, 1°, kunnen slechts uitkeringen genieten voor een feestdag indien zij tijdens de week waarin de feestdag gelegen is minder dan vier dagen werden tewerkgesteld.
§ 3. (Om uitkeringen te kunnen genieten moeten de havenarbeiders bedoeld in artikel 28, § 3, ingeschreven zijn en blijven bij de dienst voor arbeidsbemiddeling, bevoegd voor de categorie waartoe zij behoren en zich dagelijks aanmelden in het kantoor voor de havenarbeiders aangewezen door de bevoegde gewestelijke dienst voor arbeidsbemiddeling.
Om uitkeringen te kunnen genieten moeten de erkende zeevissers, vislossers en vissorteerders en de werknemers die vallen onder het Paritair Subcomité voor de handel in brandstoffen van Oost-Vlaanderen bedoeld in artikel 28, § 3, ingeschreven zijn en blijven bij de dienst voor arbeidsbemiddeling, bevoegd voor de categorie waartoe zij behoren en zich één maal per maand aanmelden in het kantoor aangewezen door de bevoegde gewestelijke dienst voor arbeidsbemiddeling.
De aanmelding bedoeld in de vorige leden gebeurt overeenkomstig de specifieke modaliteiten die door de Rijksdienst worden bepaald in overleg met de bevoegde gewestelijke dienst voor arbeidsbemiddeling.
De voormelde werknemers zijn evenwel vrijgesteld van aanmelding indien zij zich niet ter controle kunnen aanmelden om een reden van overmacht die door de directeur wordt erkend.
De havenarbeider bedoeld in artikel 28, § 3, is bovendien vrijgesteld van aanmelding op de navermelde dagen :
1° de verlofdagen en de feestdagen bedoeld in artikel 74, § 2;
2° de dagen waarop hij zich niet ter controle kan aanmelden aangezien hij een geneesheer of een paramedicus heeft moeten raadplegen, op voorwaarde dat hij een attest indient waaruit deze raadpleging blijkt;
3° de dagen van afwezigheid toegestaan door het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van de werklieden, de bedienden en de werknemers aangeworven voor de dienst op binnenschepen voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten, op voorwaarde dat hij een document ter rechtvaardiging van deze gebeurtenis indient;
4° de dagen waarop hij jaarlijkse vakantie neemt, ten belope van maximaal vier weken per jaar, en overeenkomstig de voorwaarden vastgesteld door de Rijksdienst. Een vrijstelling voor vakantiedagen die niet gedekt zijn door vakantiegeld kan slechts toegekend worden nadat de havenarbeider de dagen die gedekt zijn door vakantiegeld heeft uitgeput;
5° de dagen waarop hij zich niet ter controle kan aanmelden ingevolge deelname aan studiedagen of een vormingssessie om zijn professionele, intellectuele, morele of sociale vorming te vervolmaken, op voorwaarde dat hij een attest indient dat de dagen van deelname vermeldt;
6° de dagen waarop hij zich niet ter controle kan aanmelden ingevolge de uitoefening van een mandaat van gemeenteraadslid, provincieraadslid of van lid van een openbaar centrum voor maatschappelijk welzijn, of de functie van rechter in sociale zaken, op voorwaarde dat hij een attest indient ter rechtvaardiging van deze gebeurtenis.) <KB 2006-03-05/36, art. 9, 145; Inwerkingtreding : 15-12-2005>
(§ 4. Het beheerscomité kan, na overleg met de bevoegde gewestelijke dienst voor arbeidsbemiddeling, een gedeeltelijke of een volledige vrijstelling van aanmelding verlenen aan de beroepscategorieën vermeld in § 3.) <KB 2006-03-05/36, art. 9, 145; Inwerkingtreding : 15-12-2005>
```

### unemployment-royal-decree-1991 p-010dd0236a64d9c09a98dfc6 (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 74bis.
<Opgeheven bij KB 2014-02-07/08, art. 5, 224; Inwerkingtreding : 01-04-2014>
```

### rva-infoblad-e21-construction-economic p-0c32fb329a34283647e0ab8c (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Hoe en waarom een ASR scenario 5 verrichten?
U verricht de elektronische aangifte via de portaalsite van de sociale zekerheid (http://www.socialsecurity.be > Onderneming> Sociale risico's > ASR > werkloosheid > scenario 5 'Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden') of via batch en u overhandigt een print van de elektronische aangifte aan de arbeider.
Meer informatie over het invullen van de factor Q en S en het theoretisch gemiddeld brutoloon, vindt u in het infoblad voor werkgevers nr. E14 ‘Het formulier C4 - werkloosheidsbewijs’.
U vermeldt het aantal uren dat de arbeider tijdelijk werkloos is gesteld samen met de gepaste code naargelang van de aard van tijdelijke werkloosheid.
Aan de hand van de controlekaart C 3.2A en de ASR scenario 5, kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop de arbeider recht heeft.
```

### rva-infoblad-e21-construction-economic p-629c0ca711e62f962f1efa17 (cited by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Welke dagen mag u niet opgeven als dagen tijdelijke werkloosheid?
U mag de arbeiders niet tijdelijk werkloos stellen op de volgende dagen:
wettelijke feestdagen (of de vervangingsdagen ervan) die gelegen zijn in een periode van tijdelijke werkloosheid. U moet loon betalen voor die dagen. Voor een aantal feestdagen (afhankelijk van het aantal dagen tijdelijke werkloosheid tijdens het betrokken kalenderjaar), geniet u een vermindering van sociale bijdragen;
dagen waarvoor u loon (bv. 7 dagen loon in geval van laattijdige mededeling zonder regularisatie) of gewaarborgd dagloon (in toepassing van artikel 27 van de wet op de arbeidsovereenkomsten) moet betalen;
dagen waarop de arbeider normaal niet werkt (bv. zaterdag als dat de normale inactiviteitsdag is);
volledig verworven inhaalrustdagen waarop de arbeider recht heeft ingevolge arbeid op een zondag, een feestdag of het presteren van overuren. De arbeider moet eerst die dagen inhaalrust uitputten alvorens hij tijdelijk werkloos kan worden gesteld wegens economische oorzaken (artikel 51 bis van de wet op de arbeidsovereenkomsten). Dat geldt ook voor volledige inhaalrustdagen verworven ingevolge overschrijdingen van de arbeidsduur in het kader van de invoering van flexibele arbeidsregelingen.
De volgende inhaalrustdagen moeten niet eerst worden uitgeput:
inhaalrust die niet ten minste een volledige dag bedraagt;
inhaalrust – individueel of collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering.
Opgelet: u kan de arbeider slechts tijdelijk werkloos stellen voor een volledige arbeidsdag, d.w.z. voor het totaal aantal uren waarop hij normaal die dag zou hebben gewerkt. Zo is het bijvoorbeeld niet mogelijk een arbeider, die normaal 8 uur per dag werkt, voor 4 uur tijdelijk werkloos te stellen.
```

### rva-infoblad-e21-construction-economic p-ed711ae820276c04beac6130 (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Hoeveel ASR scenario's 5 moet u verrichten?
U levert in principe slechts één formulier af of doet slechts één ASR per maand en per arbeider, ook indien er in de loop van de maand meerdere vormen van tijdelijke werkloosheid zijn.
```

### rva-infoblad-e29-construction-bad-weather p-14a9959fb7eb3282c9fff514 (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Hoe?
U doet de elektronische aangifte via de portaalsite van de sociale zekerheid (ASR Werkloosheid scenario 5 – Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden) of via batch (Onderneming > Technische informatie > Gestructureerde berichten van de portaalsite van de sociale zekerheid) en u bezorgt een kopie van de elektronische aangifte aan de werknemer.
Meer informatie over het invullen van de factoren Q en S en het theoretisch gemiddeld brutoloon vindt u in het infoblad E14.
In het kalenderrooster noteert u het aantal uren tijdelijke werkloosheid, voorafgegaan door de correcte code afhankelijk van de vorm van tijdelijke werkloosheid.
Voor slecht weer vermeldt u in het rooster de code 5.2.
U overhandigt een kopie van de elektronische aangifte aan de werknemer ter informatie.
De ASR scenario 5 wordt automatisch verstuurd naar de uitbetalingsinstelling van de werknemer.
Op basis van de controlekaart C3.2A en de ASR scenario 5 kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop de werknemer recht heeft.
```

### rva-infoblad-e29-construction-bad-weather p-5aafbe7c4992e3984758d13d (cited by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Welke dagen mogen niet worden aangegeven?
De dagen waarvoor u loon moet storten (bv. loon voor 7 dagen in geval van laattijdige mededeling zonder regularisatie) of een gewaarborgd dagloon (in toepassing van artikel 27 van de wet op de arbeidsovereenkomsten).
Wettelijke feestdagen (of hun vervangingsdagen) die vallen binnen een periode van tijdelijke werkloosheid. U bent voor die dagen loon verschuldigd. U kunt wel een vermindering van sociale bijdragen krijgen voor een aantal feestdagen, afhankelijk van het aantal dagen tijdelijke werkloosheid dat in de loop van het jaar al werd ingevoerd.
De dagen waarop de werknemer normaal niet werkt (bv. op zaterdag als dat de gebruikelijke inactiviteitsdag is).
De volledig verworven inhaalrustdagen waarop de werknemer recht heeft na arbeid op een zondag of een feestdag of na het presteren van overuren. De werknemer moet eerst die dagen inhaalrust uitputten vooraleer die tijdelijk werkloos gesteld kan worden wegens slecht weer (artikel 51 bis van de wet op de arbeidsovereenkomsten).
Dat geldt ook voor volledige dagen inhaalrust die worden toegekend omdat de arbeidsduur werd overschreden bij flexibele werkregelingen.
De volgende dagen inhaalrust hoeven niet eerst te worden uitgeput:
inhaalrust die niet minstens een volledige dag bedraagt;
inhaalrust – al dan niet collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering.
Opmerking
U kunt uw werknemer enkel voor een volledige arbeidsdag tijdelijk werkloos stellen, dus voor het totaal aantal uren waarop de werknemer die dag normaal zou hebben gewerkt.
U kunt een werknemer dus niet tijdelijk werkloos zetten voor de resterende uren van de dag als die het werk tijdens de dag heeft moeten stoppen door slecht weer.
```

### rva-infoblad-e29-construction-bad-weather p-5cf60ef4f2ddbcda23b67295 (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Welke formaliteiten moeten de werknemers vervullen?
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Art. 49.[2 � 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de be�indiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1� de datum en de aard van de technische stoornis;
2� de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 � 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, � 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van � 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### unemployment-royal-decree-1991 p-b9e0d9e7c15c333cbc355a35 (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 45bis. <Ingevoegd bij KB 2006-07-28/33, art. 2; Inwerkingtreding : 01-08-2006> § 1. Een uitkeringsgerechtigde werkloze kan, in afwijking van de artikelen 44, 45 en 46 met behoud van uitkeringen vrijwilligerswerk in de zin van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers uitoefenen, op voorwaarde dat hij dit voorafgaandelijk schriftelijk aangeeft bij het werkloosheidsbureau.
De voorafgaandelijke aangifte vermeldt de identiteit van de werkloze en van de organisatie, de aard, de duur, de frequentie en de plaats van het werk en de toegekende materiële of financiële voordelen. Zij wordt door beide partijen ondertekend.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. De directeur kan de uitoefening van de activiteit verbieden of slechts aanvaarden binnen bepaalde perken indien hij vaststelt dat één of meer van de volgende punten vervuld is :
1° de activiteit niet of niet langer de kenmerken vertoont van vrijwilligerswerk als bedoeld in de voormelde wet;
2° de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die in het verenigingsleven gewoonlijk door vrijwilligers wordt verricht;
3° de toegekende materiële of financiële voordelen, overeenkomstig de voormelde wet van 3 juli 2005, of van de fiscale wetgeving, niet geneutraliseerd kunnen worden;
4° de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen, behalve indien de werkloze vrijgesteld is van de verplichting beschikbaar te zijn voor de arbeidsmarkt.5
Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in het eerste lid opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
De directeur maakt een kopie van zijn beslissing over aan de werkloze en aan de organisatie bedoeld in § 1, tweede lid.
§ 3. Indien de Rijksdienst op eigen initiatief of op vraag van een belanghebbende, op algemene wijze vaststelt dat de betreffende activiteiten beantwoorden aan de definitie van vrijwilligerswerk, dat de uitoefening van de activiteit de beschikbaarheid voor de arbeidsmarkt niet in de weg staat en dat de toegekende materiële of financiële voordelen geen beletsel vormen voor de toekenning van werkloosheidsuitkeringen, dan kan hij op algemene voorafgaandelijke wijze de uitoefening van het vrijwilligerswerk toelaten en vrijstelling van aangifte van de betreffende activiteiten overeenkomstig § 1 verlenen.
```

### unemployment-royal-decree-1991 p-754a243ed6ab447205274a03 (cited by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006> § 1. Wordt voor de toepassing van artikel 44 inzonderheid als loon beschouwd :
1° het loon gewaarborgd door de wetgeving met betrekking tot de arbeidsovereenkomsten, door een collectieve arbeidsovereenkomst die de onderneming bindt en door de wetgeving betreffende de bezoldiging door een openbare overheid;
2° het loon voor feestdagen, vervangingsdagen van een feestdag en feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;
3° het vakantiegeld;
4° de bezoldiging voor een schoolvakantieperiode, ontvangen door de leerkracht, tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap;
5° de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, [4 met inbegrip van de vergoedingen in het kader van het niet-concurrentiebeding en van de uitwinningsvergoeding,]4 met uitzondering van de vergoeding wegens morele schade en de vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering;
6° [5 de voordelen die worden toegekend aan de werknemer in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, ongeacht de betalingswijze en het tijdstip waarop deze voordelen worden toegekend;]5
[3 7° de vergoeding bedoeld in artikel 19, § 1, vijfde lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]3
De Minister kan na advies van het beheerscomité bepalen :
1° het tijdstip waarop de werkloze de dagen gedekt door vakantiegeld of door de bezoldiging bedoeld in het eerste lid, 3° en 4° moet uitputten alsmede de wijze waarop het aantal dagen dat door deze bezoldiging gedekt is wordt berekend;
2° in welke gevallen en onder welke voorwaarden het voordeel bedoeld in het eerste lid, 6°, niet als loon wordt beschouwd.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding voor morele schade, de vergoeding toegekend ter compensatie van de extra-patrimoniale schade die het gevolg is van een foutief gedrag in hoofde van de gewezen werkgever, en die dus niet in de plaats kan treden van de voordelen toegekend in het kader van een normale ontslagregeling.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering, de vergoeding of het gedeelte van de vergoeding, toegekend ingevolge de uitdiensttreding van een onvrijwillig werkloze, indien de navermelde voorwaarden vervuld zijn :
- de vergoeding werd door de partijen niet als opzeggingsvergoeding aangemerkt;
- de vergoeding of het gedeelte van de vergoeding kan niet in de plaats treden van de voordelen toegekend in het kader van een normale ontslagregeling, aangezien deze laatste voordelen daadwerkelijk werden toegekend.
[4 ...]4
§ 2. Voor de toepassing van artikel 44 wordt de werknemer geacht een loon te hebben ontvangen voor de dagen inhaalrust.
De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comité van het bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten, krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon.
§ 3. Worden voor de toepassing van artikel 44 niet beschouwd als loon, de inkomsten voortvloeiend uit :
1° een mandaat van gemeenteraadslid of een mandaat van provincieraadslid;
```

### unemployment-royal-decree-1991 p-d7957e4052cbcde3a8e9c21c (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76)

```text
2° een mandaat van lid van een openbaar centrum voor maatschappelijk welzijn;
3° een functie van rechter in sociale zaken;
4° [8 ...]8
5° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
[6 6° een mandaat van lid van het bijzonder comité voor de sociale dienst, krachtens het Vlaams decreet over het lokaal bestuur van 22 december 2017;]6
[7 7° een mandaat als lid van een adviesorgaan in de culturele sectoren aangewezen door de gemeenschappen krachtens de decreten die die sectoren regelen, of een mandaat als lid van de Commissie Kunstenaars ingesteld bij de programmawet (I) van 24 december 2002, tot een totaalbedrag van 1225,32 euro per jaar toegekend voor één of meerdere mandaten.
Het mandaat wordt aangegeven volgens de regels bepaald door de Rijksdienst op het ogenblik van de uitkeringsaanvraag of later, uiterlijk op de laatste dag van de kalendermaand die volgt op deze van de eerste uitoefening van het mandaat in de loop van een maand waarvoor een werkloosheidsuitkering wordt gevraagd.
Het bedrag van 1225,32 euro wordt gekoppeld aan de spilindex 103,14, geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113.]7
[1 § 4. Voor de toepassing van § 1, eerste lid, 5°, wordt de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, met uitzondering van de vergoeding wegens morele schade en de vergoeding toegekend ter aanvulling van de werkloosheidsuitkering, geacht een aantal maanden te dekken dat wordt vastgesteld overeenkomstig deze paragraaf.
[3 De door de werkgever verschuldigde bedragen, in voorkomend geval samengeteld]3, exclusief het bedrag dat in voorkomend geval toegekend wordt aan de werknemer in toepassing van de wetgeving inzake jaarlijkse vakantie, en exclusief het bedrag dat betrekking heeft op een eindejaarspremie, wordt gedeeld door het normale loon waarop de werknemer gerechtigd zou zijn voor een tewerkstelling gedurende één maand.
Het voormelde resultaat wordt geproportioneerd indien het bedrag betrekking heeft op een periode waarvoor de werknemer normaal recht zou gehad hebben op één van de hierna vermelde uitkeringen, indien de arbeidsovereenkomst niet ware beëindigd :
1° een onderbrekingsuitkering ingevolge een vermindering van de arbeidsprestaties, voor zover de vergoeding die aan de werknemer verschuldigd is, niet werd berekend op het loon dat vooraf gaat aan de vermindering;
2° de deeltijdse werknemer met behoud van rechten die een inkomensgarantie-uitkering geniet;
3° [2 de vrijwillig deeltijdse werknemer die gedurende de werkhervatting in toepassing van artikel 104, § 1bis, gerechtigd is op een inkomensgarantie-uitkering;]2
4° de deeltijdse werknemer bedoeld in het koninklijk besluit van 30 juli 1994 betreffende het halftijds brugpensioen.
De proportionering geschiedt door het voormelde resultaat :
1° te vermenigvuldigen met de factor Q, zoals bedoeld in artikel 99, 1°, en te delen door de wekelijkse arbeidsduur die voorafging aan de vermindering, in de hypothese bedoeld in het vorige lid, 1°;
2° te vermenigvuldigen met de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding in de hypotheses bedoeld in het vorige lid, 2° en 4°;
3° te vermenigvuldigen met Q/(S x n/12), in functie van de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding, in de hypotheses bedoeld in het vorige lid, 3°. In dit geval correspondeert "n" met het aantal halve uitkeringen waarop de werknemer gerechtigd is overeenkomstig artikel 103.
De rest van het resultaat van de berekening overeenkomstig de vorige leden wordt omgezet naar een aantal kalenderdagen door vermenigvuldiging met 30, waarbij het resultaat van deze laatste berekening wordt afgerond naar de hogere eenheid.]1
```

### unemployment-royal-decree-1991 p-4d3cc8d4c7d076c12e25573c (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
(7)<KB 2017-10-08/07, art. 1, 270; Inwerkingtreding : 16-11-2017>
(8)<KB 2019-05-06/04, art. 1, 286; Inwerkingtreding : 01-07-2019>
(9)<KB 2022-07-30/10, art. 1, 305; Inwerkingtreding : 01-10-2022>
(10)<KB 2024-06-20/02, art. 1, 321; Inwerkingtreding : 01-10-2022>
(11)<W 2025-07-18/06, art. 95, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-77552b50fdb7796780024d7c (cited by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 28.(§ 1. In afwijking van artikel 9 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet, en wiens loon overeenstemt met dat verschuldigd voor een volledige werkweek, geacht een voltijdse werknemer te zijn.) <KB 2001-06-10/60, art. 58, 097; Inwerkingtreding : 01-01-2003>
§ 2. (Wordt gelijkgesteld met een voltijdse werknemer, de werknemer die normaal gemiddeld een maandloon ontvangt dat ten minste gelijk is aan het refertemaandloon, vastgesteld door de Minister na advies van het beheerscomité, op voorwaarde dat de werknemer de toelaatbaarheidsvoorwaarden om aanspraak te kunnen maken op uitkeringen als voltijdse werknemer vervult en dat hij zich, behoudens indien hij ervan vrijgesteld is, inschrijft als werkzoekende voor een voltijdse arbeidsregeling op het tijdstip van de uitkeringsaanvraag). <KB 1995-11-22/31, art. 1, 051; Inwerkingtreding : 01-12-1995>
§ 3. Worden gelijkgesteld met voltijdse werknemers:
1° de havenarbeiders van Antwerpen, Gent, Oostende, Brussel en Vilvoorde, Brugge en Zeebrugge, die een regeling voor bestaanszekerheid genieten of door het bevoegd paritair comité worden aangezien als behorende tot het havenbedrijf;
2° (opgeheven) <KB 1994-11-09/31, art. 3, 039; Inwerkingtreding : 14-11-1994>
3° [1 ...]1
4° (de erkende zeevissers, de vislossers en de vissorteerders die vallen onder het paritair comité voor de zeevisserij.) <KB 1995-03-14/32, art. 1, 044; Inwerkingtreding : 01-04-1995>
----------
(1)<W 2025-07-18/06, art. 96, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-547fe6500b55acaf9ba760a5 (context by lk-4d050fd4-9b8c-4a36-8f2e-9654e47d0f76, lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 29.<KB 1993-05-25/30, art. 1, 021; Inwerkingtreding : 01-03-1993> § 1. (opgeheven) <KB 1995-11-22/31, art. 2, 051; Inwerkingtreding : 01-01-1996>
§ 2. (Wordt vanaf de aanvang van zijn deeltijdse betrekking, geacht een deeltijdse werknemer met behoud van rechten te zijn, de werknemer die in een arbeidsregeling getreden is die niet beantwoordt aan de bepalingen van artikel 28, §§ 1 of 3 en waarvan de wekelijkse duur [2 [3 beantwoordt aan de bepalingen van artikel 11bis, vijfde en volgende leden van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]3]2 indien hij) : <KB 1995-11-22/31, art. 2, 051; Inwerkingtreding : 01-01-1996>
1° a) [1 ofwel alle toelaatbaarheids- en toekenningsvoorwaarden om aanspraak te kunnen maken op uitkeringen als voltijdse werknemer vervult op het tijdstip dat hij in de deeltijdse arbeidsregeling treedt, ofwel op het tijdstip van de uitkeringsaanvraag indien het een jonge werknemer betreft die studies of een leertijd beëindigd heeft of een werknemer betreft die de overgangsuitkering voorzien in de pensioenregelgeving heeft genoten en waarvoor gelijkgestelde dagen in toepassing van artikel 38, § 3, in rekening werden gebracht ter gelegenheid van de toelating tot het recht op grond van artikel 30;]1
b) ofwel in de deeltijdse arbeidsregeling treedt gedurende een periode gedekt door een verbrekingsvergoeding in een voltijdse betrekking in de zin van artikel 28 op voorwaarde dat hij aantoont dat hij op het einde van de periode gedekt door deze verbrekingsvergoeding, de toelaatbaarheids- en toekenningsvoorwaarden zou vervuld hebben om aanspraak te kunnen maken op uitkeringen als voltijdse werknemer indien hij deze deeltijdse betrekking niet aanvaard had;
c) ofwel in de deeltijdse arbeidsregeling treedt in de periode gelegen tussen de dag waarop hem de opzeg in een voltijdse betrekking in de zin van artikel 28 werd betekend en de dag waarop de opzeg ten einde liep, op voorwaarde dat hij aantoont dat hij op het einde van deze opzeggingsperiode, alle toelaatbaarheids- en toekenningsvoorwaarden zou vervuld hebben om aanspraak te maken op uitkeringen als voltijdse werknemer, indien hij deze deeltijdse betrekking niet aanvaard had;
d) ofwel overgegaan is van een voltijdse arbeidsregeling in de zin van artikel 28 naar een deeltijdse arbeidsregeling, binnen het kader van een herstructureringsplan goedgekeurd door de Minister, in zoverre hij op het ogenblik waarop hij in deze deeltijdse arbeidsregeling treedt de toelaatbaarheidsvoorwaarden als voltijdse werknemer vervult.
(e) overgegaan is van een voltijdse arbeidsregeling in de zin van artikel 28 naar een deeltijdse arbeidsregeling, binnen het kader :
- ofwel van een bedrijfsplan tot herverdeling van de arbeid gesloten in overeenstemming met de bepalingen van titel IV van het koninklijk besluit van 24 december 1993 tot uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen;
- ofwel van een tewerkstellingsakkoord gesloten in overeenstemming met de bepalingen van de wet van 3 april 1995 houdende maatregelen ter bevordering van de tewerkstelling en met de bepalingen van de collectieve arbeidsovereenkomst nr. 60 van 20 december 1994 gesloten in de Nationale Arbeidsraad;
- [2 ...]2
- [2 ...]2
- ofwel van een bedrijfsplan tot herverdeling van de arbeid in de openbare sector dat beantwoordt aan de bepalingen bedoeld in de wet van 10 april 1995, betreffende de herverdeling van de arbeid in de openbare sector
in zoverre hij op het ogenblik waarop hij in deze deeltijdse arbeidsregeling treedt de toelaatbaarheidsvoorwaarden als voltijdse werknemer vervult.) <KB 1997-12-22/50, art. 1, 056; Inwerkingtreding : 01-01-1997>
2° een aanvraag indient tot het verkrijgen van de hoedanigheid van deeltijdse werknemer met behoud van rechten binnen een termijn van twee maanden die een aanvang neemt de dag na die waarop hij zijn deeltijdse betrekking aanvangt, behalve indien hij binnen dezelfde termijn een aanvraag tot het bekomen van een inkomensgarantie-uitkering indient.
(§ 2bis. De werknemer die voldoet aan de voorwaarden van § 2, 1 , en die geen aanvraag tot het verkrijgen van de hoedanigheid heeft ingediend binnen de termijn vastgesteld in § 2, 2 , wordt beschouwd als deeltijdse werknemer met behoud van rechten indien hij tegelijkertijd aan de volgende voorwaarden voldoet :
1° een aanvraag indienen tot het verkrijgen van de hoedanigheid van deeltijdse werknemer met behoud van rechten;
2° op het ogenblik van de aanvraag de toelaatbaarheidsvoorwaarden vervullen om toegelaten te worden tot het recht op uitkeringen als voltijdse werknemer.
De toekenning van de hoedanigheid van deeltijds werknemer met behoud van rechten en toepassing van onderhavige paragraaf heeft ten vroegste uitwerking vanaf de dag waarop de aanvraag voor het verkrijgen van de hoedanigheid op het werkloosheidsbureau toekomt.) <KB 1995-04-07/75, art. 1, 050; Inwerkingtreding : 18-05-1995>
(§ 3. Worden beschouwd als deeltijdse werknemers met behoud van rechten zoals bedoeld in § 2 :
1° (opgeheven) <KB 2001-06-13/31, art. 1, 096; Inwerkingtreding : 01-01-2001>
```

### unemployment-royal-decree-1991 p-c091b778353df4861c785c80 (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 105.<KB 1993-05-25/30, art. 9, 021; Inwerkingtreding : 01-03-1993> De werknemer die onderbrekingsuitkeringen geniet ten gevolge van een vermindering van zijn arbeidsprestaties en volledig werkloos wordt gesteld, wordt voor de toepassing van de artikelen (100, 103 en 131bis), geacht werkloos te zijn geworden in de arbeidsregeling van toepassing vóór de vermindering van zijn arbeidsprestaties. <KB 1995-11-22/31, art. 33, 051; Inwerkingtreding : 01-01-1996>
[1 ...]1
----------
(1)<W 2025-07-18/06, art. 165, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 3. - Uitkeringsstelsel in geval van tijdelijke werkloosheid.
```

### unemployment-royal-decree-1991 p-54a7c7031e0632d9a94024d3 (cited by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 106.(De voltijdse werknemer en de deeltijdse werknemer met behoud van rechten die geen inkomensgarantie-uitkering geniet, kunnen in geval van tijdelijke werkloosheid uitkeringen genieten voor de uren van tijdelijke werkloosheid.) <KB 1997-06-09/31, art. 5, 058; Inwerkingtreding : 21-06-1997>
Het aantal uitkeringen wordt per maand bekomen door toepassing van de formule:
(P x 6) / Q
Wanneer de decimale breuk van het bekomen resultaat minder dan 0,25 bedraagt, wordt het resultaat naar de lagere eenheid afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,25 zonder 0,75 te bereiken, wordt het resultaat naar 0,50 afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,75, wordt het resultaat naar de hogere eenheid afgerond.
[1 De voormelde bepalingen zijn van toepassing op de leerling bedoeld in artikel 27, 14°. De leerling kan uitkeringen voor de uren tijdelijke werkloosheid genieten voor de maanden tijdens dewelke hij bij zijn attest van tijdelijke werkloosheid een door de verantwoordelijke van de alternerende opleiding afgeleverd maandelijks getuigschrift voegt, waaruit blijkt dat hij de opleiding regelmatig volgt.
Voor de werkloze die een vrijstelling geniet in toepassing van artikel 94, § 6, vormen de uitkeringen bedoeld in het vorige lid geen beletsel voor het genot van de uitkering waarvan het bedrag wordt vastgesteld overeenkomstig artikel 130ter.]1
----------
(1)<KB 2014-07-01/09, art. 13, 237; Inwerkingtreding : 01-07-2015>
```

### unemployment-royal-decree-1991 p-73df3713619ef354e1a36938 (cited by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 107. (De deeltijdse werknemer met behoud van rechten, niet bedoeld in artikel 106, kan in geval van tijdelijke werkloosheid uitkeringen genieten voor de uren van tijdelijke werkloosheid.) <KB 1995-11-22/31, art. 35, 051; Inwerkingtreding : 01-01-1996>
Het aantal uitkeringen wordt per maand bekomen door toepassing van de formule:
(P x 6) / S
Wanneer de decimale breuk van het bekomen resultaat minder dan 0,25 bedraagt, wordt het resultaat naar de lagere eenheid afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,25 zonder 0,75 te bereiken, wordt het resultaat naar 0,50 afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,75, wordt het resultaat naar de hogere eenheid afgerond.
```

### unemployment-royal-decree-1991 p-4b3fd2bdf70af1226cbb3f35 (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 108. De vrijwillig deeltijdse werknemer kan in geval van tijdelijke werkloosheid halve uitkeringen genieten voor de uren van tijdelijke werkloosheid.
Het aantal halve uitkeringen wordt per maand bekomen door toepassing van de formule:
(P x 12) / S
De decimale breuk van het bekomen resultaat wordt hetzij naar de hogere, hetzij naar de lagere eenheid afgerond, naargelang zij al dan niet 0,50 bereikt.
```

### unemployment-royal-decree-1991 p-b411e7b8c53a3c70aa0db990 (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 108bis.
<Opgeheven bij W 2025-07-18/06, art. 166, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 4. - Bijzondere bepalingen.
```

### unemployment-royal-decree-1991 p-942c282d94827f2a223fb786 (cited by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 109. § 1. Het aantal uitkeringen voor een beschouwde maand wordt met één eenheid verminderd:
1° voor de volledig werkloze die uitkeringen geniet overeenkomstig artikel 100, voor elke zondag waarop hij een activiteit in de zin van artikel 45 verricht heeft;
2° (opgeheven) <KB 1995-11-22/31, art. 36, 051; Inwerkingtreding : 01-01-1996>
3° voor de tijdelijk werkloze die uitkeringen geniet overeenkomstig artikel 106, voor elke zondag en elke gewone dag van inactiviteit, gelegen tussen de eerste effectieve werkloosheidsdag in de beschouwde maand en het einde van de maand, waarop hij een activiteit in de zin van artikel 45 verricht heeft, behalve indien deze activiteit uitgeoefend wordt in het kader van zijn normale arbeidsregeling.
§ 2. (Het aantal halve uitkeringen voor een beschouwde maand wordt met twee halve eenheden verminderd :
1° voor de volledig werkloze die halve uitkeringen geniet overeenkomstig artikel 103, voor elke dag die overeenkomstig het wekelijks uitkeringsstelsel niet vergoedbaar is, waarop hij een activiteit in de zin van artikel 45 verricht heeft of die krachtens artikel 55, 7° gelijkgesteld wordt met een niet-vergoedbare dag;
2° voor de tijdelijk werkloze die halve uitkeringen geniet overeenkomstig artikel 108, voor elke zondag en elke gewone dag van inactiviteit, gelegen tussen de eerste effectieve werkloosheidsdag in de beschouwde maand en het einde van de maand, waarop hij een activiteit in de zin van artikel 45 verricht heeft, behalve indien deze activiteit uitgeoefend wordt in het kader van zijn normale deeltijdse arbeidsregeling.
In afwijking van het eerste lid, 1° wordt het aantal halve uitkeringen slechts met één halve eenheid verminderd voor elke zaterdag die krachtens artikel 55, 7° gelijkgesteld wordt met een niet vergoedbare halve dag.) <KB 1996-12-13/33, art. 9, 056; Inwerkingtreding : 01-01-1997>
§ 3. (Dit artikel is niet van toepassing op de werknemers bedoeld in artikel 28, § 3, 1° en 3°.) <KB 1994-11-09/31, art. 5, 039; Inwerkingtreding : 14-11-1994>
Afdeling 2. - Het bedrag van de daguitkering.
Onderafdeling 1. - Algemene bepalingen.
```

### unemployment-royal-decree-1991 p-9d5cee8bc4956e08ffae49ad (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Art. 110.§ 1. Onder werknemer met gezinslast wordt verstaan de werknemer die:
1° samenwoont met een echtgeno(o)t(e), die noch over beroepsinkomens, noch over vervangingsinkomens beschikt; in dat geval wordt geen rekening gehouden met het al dan niet bestaan van inkomens in hoofde van andere personen met wie de werknemer samenwoont;
2° niet samenwoont met een echtgeno(o)t(e) doch uitsluitend samenwoont met:
a) één of meerdere kinderen, op voorwaarde dat hij aanspraak kan maken op gezinsbijslagen voor ten minste één ervan of dat geen onder hen over beroeps- of vervangingsinkomens beschikt;
b) één of meerdere kinderen en andere bloed- of aanverwanten tot en met de derde graad, op voorwaarde dat hij aanspraak kan maken op gezinsbijslagen voor ten minste één van die kinderen en dat de andere bloed- of aanverwanten noch over beroeps- noch over vervangingsinkomens beschikken;
c) één of meerdere bloed- of aanverwanten tot en met de derde graad, die noch over beroeps-, noch over vervangingsinkomens beschikken;
(3° alleen woont en effectief onderhoudsuitkeringen betaalt :
a) op grond van een rechterlijke beslissing;
b) op grond van een notariële akte in het kader van een procedure tot echtscheiding door onderlinge toestemming of van een scheiding van tafel en bed;
c) op grond van een notariële akte ten voordele van zijn kind, hetzij aan de persoon die het ouderlijk gezag uitoefent, hetzij aan het meerderjarig kind, indien de staat van behoeftigheid voortduurt.) <KB 2002-01-24/35, art. 1, 111; Inwerkingtreding : 01-03-2002>
4° alleen woont en wiens echtgeno(o)t(e), in toepassing van artikel 221 van het Burgerlijk Wetboek, gemachtigd werd door derden verschuldigde geldsommen te ontvangen;
5° bedoeld wordt in artikel 28, § 3;
6° recht heeft op een aanvullende vergoeding ten laste van zijn voormalige werkgever, op grond van artikel 9 van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990 betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties, algemeen verbindend verklaard bij koninklijk besluit van 10 mei 1990, gedurende de periode van vijf jaar tijdens dewelke hij recht heeft op dit voordeel.
(7° op 7 november 2001 verbonden was door een arbeidsovereenkomst met de onderneming NV SABENA, geboren is in de loop van het jaar 1953 en geen aanspraak maakt op de compensatiepremie bedoeld in het sociaal begeleidingsplan voor SABENA, gesloten op 8 november 2001, en dit uiterlijk tot het einde van de maand waarin hij de leeftijd van 55 jaar bereikt.) <KB 2001-12-17/35, art. 1, 103; Inwerkingtreding : 08-11-2001>
(Voor de toepassing van het eerste lid, 1° en 2°, wordt met de echtgeno(o)t(e) gelijkgesteld, de persoon die met de werknemer een feitelijk gezin vormt en die financieel te zijnen laste is, in zoverre deze persoon geen bloed- of aanverwant is tot en met de derde graad, noch een kind waarvoor de werknemer of een ander gezinslid aanspraak kan maken op gezinsbijslag.
Voor de toepassing van het eerste lid, 2°, en van het tweede lid worden de pleegouders van de werkloze gelijkgesteld met zijn ouders.
Voor de toepassing van het eerste lid, 2°, wordt abstractie gemaakt van eventuele andere personen waarmee de werkloze samenwoont, indien deze personen noch over beroeps- noch over vervangingsinkomens beschikken.) <KB 1996-08-04/58, art. 4, 054; Inwerkingtreding : 01-09-1996>
§ 2. Onder alleenwonende werknemer wordt verstaan de werknemer die alleen woont met uitzondering van de werknemer bedoeld in § 1, 3° tot 6°.
§ 3. Onder samenwonende werknemer wordt verstaan de werknemer die noch bedoeld is in § 1, noch in § 2.
§ 4. (De werknemer met gezinslast en de alleenwonende werknemer moet het bewijs leveren van de samenstelling van zijn gezin door middel van het document waarvan de inhoud en het model bepaald wordt door het beheerscomité.) <KB 2005-11-10/51, art. 2, 144 ; Inwerkingtreding : 01-01-2006>
```

### rva-temporary-unemployment-strike-lockout p-bc19792938b915733a37b917 (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Welke vermeldingen?
De maandelijkse mededeling aan de RVA moet de volgende informatie bevatten:
de naam, het adres en het ondernemingsnummer van de onderneming;
de naam, de voornaam en het identificatienummer van de sociale zekerheid van de werknemers die werkloos zijn zonder loon als gevolg van de staking of lock-out;
de eerste dag waarop de arbeidsovereenkomst van de werknemers in kwestie wordt geschorst als gevolg van de staking of lock-out;
het volledige adres van de plaats waar de werknemers die dag normaal zouden hebben gewerkt;
de omschrijving en de aard van de staking of lock-out;
het feit of de werknemers behoren tot de stakende eenheid en tewerkgesteld zijn in de stakende eenheid;
de omstandigheden waardoor het voor de werknemers onmogelijk is om de arbeidsovereenkomst uit te voeren.
```

### rva-temporary-unemployment-strike-lockout p-2313fb39aa34f75e83eff1de (cited by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Welke dagen kunnen niet opgegeven worden als tijdelijke werkloosheid?
Dagen waarvoor gewaarborgd dagloon verschuldigd is.
Onvolledige arbeidsdagen.
Werknemers kunnen maar tijdelijk werkloos worden gesteld voor een volledige arbeidsdag zoals bepaald in het arbeidsreglement. Het is dus niet mogelijk werknemers tijdelijk werkloos te stellen voor een halve dag als ze normaal een hele dag werken.
Feestdagen die liggen in de periode van 30 dagen die volgt op het begin van de schorsing. Voor die dagen hebben de werknemers recht op loon.
Dagen waarop de werknemers normaal niet werken (bv. de zaterdag als dat de gebruikelijke inactiviteitsdag is, of betaalde of niet-betaalde compenserende rustdagen toegekend in het kader van een regeling van arbeidsduurvermindering).
```

### rva-temporary-unemployment-strike-lockout p-24822126d46e3a60e76bb320 (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Hoe moet de mededeling gebeuren?
De mededeling moet elektronisch gebeuren:
via de portaalsite van de sociale zekerheid (tijdelijke werkloosheid);
via een gestructureerde elektronische boodschap (Onderneming > Technische informatie > Gestructureerde berichten van de portaalsite van de sociale zekerheid).
Meer informatie over de elektronische mededelingen en de mogelijke uitzonderingen op de verzending van elektronische mededelingen vindt u in infoblad E53.
```

### rva-infosheet-e21-construction-economic-causes p-3347caa917c69a32aec35fb3 (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Hoe en waarom een ASR scenario 5 verrichten?
U verricht de elektronische aangifte via de portaalsite van de sociale zekerheid (http://www.socialsecurity.be > Onderneming> Sociale risico's > ASR > werkloosheid > scenario 5 'Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden') of via batch en u overhandigt een print van de elektronische aangifte aan de arbeider.
Meer informatie over het invullen van de factor Q en S en het theoretisch gemiddeld brutoloon, vindt u in het infoblad voor werkgevers nr. E14 ‘Het formulier C4 - werkloosheidsbewijs’.
U vermeldt het aantal uren dat de arbeider tijdelijk werkloos is gesteld samen met de gepaste code naargelang van de aard van tijdelijke werkloosheid.
Aan de hand van de controlekaart C 3.2A en de ASR scenario 5, kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop de arbeider recht heeft.
```

### rva-infosheet-e21-construction-economic-causes p-fe5910d068de22fade52489a (cited by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Welke dagen mag u niet opgeven als dagen tijdelijke werkloosheid?
U mag de arbeiders niet tijdelijk werkloos stellen op de volgende dagen:
wettelijke feestdagen (of de vervangingsdagen ervan) die gelegen zijn in een periode van tijdelijke werkloosheid. U moet loon betalen voor die dagen. Voor een aantal feestdagen (afhankelijk van het aantal dagen tijdelijke werkloosheid tijdens het betrokken kalenderjaar), geniet u een vermindering van sociale bijdragen;
dagen waarvoor u loon (bv. 7 dagen loon in geval van laattijdige mededeling zonder regularisatie) of gewaarborgd dagloon (in toepassing van artikel 27 van de wet op de arbeidsovereenkomsten) moet betalen;
dagen waarop de arbeider normaal niet werkt (bv. zaterdag als dat de normale inactiviteitsdag is);
volledig verworven inhaalrustdagen waarop de arbeider recht heeft ingevolge arbeid op een zondag, een feestdag of het presteren van overuren. De arbeider moet eerst die dagen inhaalrust uitputten alvorens hij tijdelijk werkloos kan worden gesteld wegens economische oorzaken (artikel 51 bis van de wet op de arbeidsovereenkomsten). Dat geldt ook voor volledige inhaalrustdagen verworven ingevolge overschrijdingen van de arbeidsduur in het kader van de invoering van flexibele arbeidsregelingen.
De volgende inhaalrustdagen moeten niet eerst worden uitgeput:
inhaalrust die niet ten minste een volledige dag bedraagt;
inhaalrust – individueel of collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering.
Opgelet: u kan de arbeider slechts tijdelijk werkloos stellen voor een volledige arbeidsdag, d.w.z. voor het totaal aantal uren waarop hij normaal die dag zou hebben gewerkt. Zo is het bijvoorbeeld niet mogelijk een arbeider, die normaal 8 uur per dag werkt, voor 4 uur tijdelijk werkloos te stellen.
```

### rva-infosheet-e21-construction-economic-causes p-bf9050e53d9e29c369e75b08 (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Hoeveel ASR scenario's 5 moet u verrichten?
U levert in principe slechts één formulier af of doet slechts één ASR per maand en per arbeider, ook indien er in de loop van de maand meerdere vormen van tijdelijke werkloosheid zijn.
```

### rva-infosheet-e14-c4-unemployment-certificate p-b3726b7282aaaba755ea75fe (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
De tewerkstellingsbreuk (Q/S)
```

### rva-infosheet-e14-c4-unemployment-certificate p-ec09eca6d69bc61f6eb297a4 (cited by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Factor Q
U vult hier de normale gemiddelde wekelijkse arbeidsduur in van uw werknemer, met inbegrip van de bezoldigde inhaalrust in het kader van een arbeidsduurvermindering.
Onder ‘gemiddelde’ wordt begrepen: het gemiddelde van de arbeidscyclus die een afgesloten geheel vormt, samengesteld uit werkdagen en rustdagen, en die zich volgens eenzelfde patroon herhaalt. In flexibele arbeidsregelingen kan die cyclus zich uitstrekken over twaalf maanden.
Onder ‘normale’ wordt begrepen: de theoretische gemiddelde wekelijkse arbeidsduur, zoals die is voorzien in de arbeidsovereenkomst en in de eventuele aanpassingen daarvan. Bij het bepalen van de normale arbeidsduur mag dus geen rekening worden gehouden met gepresteerde overuren, afwezigheden wegens ziekte, tijdelijke werkloosheid, (ongewettigde) afwezigheden ...
```

### rva-infosheet-e14-c4-unemployment-certificate p-2a71af94c932a92db69df341 (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Factor S
U vermeldt hier de normale gemiddelde wekelijkse arbeidsduur van een voltijdse werknemer, met inbegrip van de bezoldigde inhaalrust in het kader van een arbeidsduurvermindering.
Het gaat hier om de zgn. ‘referentiepersoon’, als zijnde de persoon die voltijds tewerkgesteld is in uw onderneming of in dezelfde activiteitstak, in een functie analoog aan die van uw werknemer.
Onder ‘gemiddelde’ wordt begrepen: het gemiddelde van de arbeidscyclus die een afgesloten geheel vormt, samengesteld uit werkdagen en rustdagen, en die zich volgens eenzelfde patroon herhaalt. In flexibele arbeidsregelingen kan die cyclus zich uitstrekken over twaalf maanden.
Onder ‘normale’ wordt begrepen: de theoretische gemiddelde wekelijkse arbeidsduur, zoals die is voorzien in de arbeidsovereenkomst en in de eventuele aanpassingen daarvan. Bij het bepalen van de normale arbeidsduur mag dus geen rekening worden gehouden met gepresteerde overuren, afwezigheden wegens ziekte, tijdelijke werkloosheid, (ongewettigde) afwezigheden ...
```

### rva-infosheet-e14-c4-unemployment-certificate p-c37c50a1004146795235031a (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Algemene regel
Het gemiddeld aantal uur per week van de werknemer gedeeld door het gemiddeld aantal uur per week van de referentiepersoon bepaalt de tewerkstellingsbreuk van de werknemer.
Voor een voltijdse werknemer is de factor Q gelijk aan de factor S.
Voor een deeltijdse werknemer bedraagt de factor Q minder dan de factor S.
De arbeidsduur drukt u decimaal uit door de minuten te delen door 60 (tot 2 cijfers na de komma). 7 uur 40 minuten wordt bijvoorbeeld 7,66 (enkel de eerste 2 cijfers na de komma worden behouden).
Opgelet! Indien het tewerkstellingsregime onbetaalde inhaalrust bevat worden deze uren in de aangifte DMFA niet in aanmerking genomen voor het bepalen van de factor Q/S. Hierdoor zal bijvoorbeeld het aantal per week te presteren uren opgenomen in de arbeidsovereenkomst niet overeenstemmen met de factor Q/S in de aangifte DMFA.
Voorbeeld 1
De referentiepersoon werkt 40 uur per week (5 dagen van 8 uur) en heeft 10 rustdagen op jaarbasis die niet betaald worden op het ogenblik dat ze opgenomen worden (al dan niet vrij te kiezen). Er wordt rekening gehouden met 48 arbeidsweken per jaar (52 weken min 4 weken vakantie).
Q = [(40 uur * 48 weken) – (10 dagen * 8 uur)] / 48 weken
Q = S = 38,33 uur
Voorbeeld 2
Een deeltijdse werknemer in hetzelfde bedrijf werkt 20 uur per week (5 dagen van 4 uur). De deeltijdse werknemers hebben geen recht op inhaalrust. Er wordt rekening gehouden met 48 arbeidsweken per jaar (52 weken min 4 weken vakantie).
Q = (20 uur * 48 weken) / 48 weken = 20 uur
S = 40 uur
Het gemiddeld aantal uren per week van de referentiepersoon moet berekend worden alsof op de referentiepersoon dezelfde arbeidsregeling van toepassing zou zijn als op de deeltijdse werknemer.
Voorbeeld 3
Een deeltijdse werknemer in hetzelfde bedrijf werkt 20 uur per week (5 dagen van 4 uur) en heeft 1 inhaalrustdag om de 4 weken die niet betaald wordt op het moment dat hij wordt genomen.
Q = (20 +20 + 20 + 16) / 4 weken = 19 uur
S = (40 + 40 + 40 + 32) / 4 = 38 uur
Voorbeeld 4
```

### rva-infosheet-e14-c4-unemployment-certificate p-ad5fe6eb4244821b0ae9f4aa (cited by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Een deeltijdse werknemer in hetzelfde bedrijf werkt 20 uur per week (5 dagen van 4 uur) en heeft 1 inhaalrustdag per 4 weken die betaald wordt op het moment dat hij wordt genomen.
Q = (20 + 20 + 20 + 20) / 4 weken = 20 uur
S = (40 + 40 + 40 + 40) / 4 = 40 uur
Voorbeeld 5
De referentiepersoon werkt 40 uur per week (5 dagen van 8 uur) en heeft 6 niet-betaalde rustdagen per jaar. De arbeidsduur wordt verminderd naar 5 dagen van 7,6 uur met een verhoogd uurloon en de inhaalrust wordt geschrapt.
Q = S = 5 * 7,6 = 38 uur
Voorbeeld 6
De referentiepersoon werkt 40 uur per week – 5 dagen van 8 uur – en heeft 12 betaalde rustdagen per jaar.
Q = S = 48 weken * 40 u (inclusief betaalde rust) / 48 = 40 uur
Dit is de situatie in de bouwsector.
```

### rva-infosheet-e14-c4-unemployment-certificate p-eac9044017ecc2ce9862b614 (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
En als uw werknemer minder dan een week werkt?
Uit de gegevens Q en S kan de verhouding tussen het aantal uur per week van de werknemer en van de referentiepersoon worden afgeleid. Het aantal uur van de referentiepersoon heeft altijd betrekking op een week. Die voorwaarde geldt ook voor de werknemer. Dit betekent dat, indien uw werknemer slechts één of twee dagen in dienst is, u het gemiddeld aantal uur per week moet berekenen alsof hij voor een langere periode in dienst zou zijn geweest.
Voorbeeld 1
De werknemer wordt in dienst genomen met een voltijdse arbeidsovereenkomst voor 2 dagen van 7,6 uur per dag. De arbeidsregeling van de referentiepersoon is 7,6 uur per dag van maandag tot vrijdag.
Q = 7,6 u * 5 = 38 uur
S = 38 uur
Voorbeeld 2
De werknemer wordt in dienst genomen met een voltijdse arbeidsovereenkomst voor 2 dagen van 8 uur per dag. De arbeidsregeling van de referentiepersoon is 8 uur per dag van maandag tot donderdag en 6 uur op vrijdag.
Q = [(8 u * 4) + 6 u] = 38 uur
S = 38 uur
Voorbeeld 3
De werknemer wordt in dienst genomen met een deeltijdse arbeidsovereenkomst voor 2 dagen: een dag van 4 uur en een dag van 6 uur. De arbeidsregeling van de referentiepersoon bedraagt 38 uur.
Q = [(4u+6u) / 2dagen)] * 5 = 25 uur
S = 38 uur
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-66f54174e6fbd204d08b33ed (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Heeft u recht op een supplement bovenop uw uitkering?
Een supplement voorzien in artikel 51, §8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, voor de arbeiders;
een supplement voorzien in artikel 77/4, §7 van de wet van 03juli 1978 betreffende de arbeidsovereenkomsten, voor de bedienden.
Als u arbeider bent en tijdelijk werkloos wordt gesteld wegens technische stoornis, slecht weer of werkgebrek wegens economische oorzaken, heeft u recht op een supplement bovenop uw werkloosheidsuitkering voor elke dag van tijdelijke werkloosheid.
​Het minimumbedrag van het supplement bedraagt € 2 per werkloosheidsdag.
Als u bediende bent en tijdelijk werkloos wordt gesteld om economische redenen, heeft u recht op een supplement bovenop uw werkloosheidsuitkeringen voor elke dag van tijdelijke werkloosheid.
Het bedrag van het supplement wordt in de cao vastgelegd of in het ondernemingsplan dat een invoering van een stelsel van tijdelijke werkloosheid wegens werkgebrek om economische redenen voorziet voor bedienden.
Het minimumbedrag van het supplement bedraagt € 5 per werkloosheidsdag.
De Commissie ondernemingsplannen kan een afwijking toestaan op het minimumbedrag van € 5, maar dat kan niet minder bedragen dan € 2 per dag.
Uw werkgever moet dat supplement betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van een fonds voor bestaanszekerheid.
Daarnaast voorziet artikel 29 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten dat u vanaf 1 januari 2024 (*) recht heeft op een bijkomende toeslag van 5 euro per dag (niet-geïndexeerd bedrag) voor elke dag die gedekt wordt door een tijdelijke werkloosheidsuitkering (bovenop het wettelijk supplement voorzien in artikel 51, §8 en artikel 77/4, §4 van de wet betreffende de arbeidsovereenkomsten).
Die toeslag compenseert het feit dat het bedrag van de tijdelijke werkloosheidsuitkeringen (met uitzondering van tijdelijke werkloosheid wegens overmacht) vanaf 1 januari 2024 60% van het gemiddelde dagloon bedraagt.
Het basisbedrag van € 5 is gekoppeld aan de spilindex van kracht op 1 januari 2024.
U heeft recht op deze toeslag voor alle vormen van tijdelijke werkloosheid, behalve tijdelijke werkloosheid wegens overmacht.
Indien uw bruto maandloon niet hoger is dan 4.000 euro niet-geïndexeerd basisbedrag), heeft u recht op deze toeslag vanaf de eerste werkloosheidsdag voor elke dag gedekt door een tijdelijke werkloosheidsuitkering;
Indien uw bruto maandloon hoger is dan 4.000 euro niet-geïndexeerd basisbedrag), heeft u recht op deze toeslag vanaf de 27ste dag tijdelijke werkloosheid in hetzelfde kalenderjaar bij dezelfde werkgever. Voor de telling van de tijdelijke werkloosheidsdagen wordt geen rekening gehouden met de dagen tijdelijke werkloosheid wegens overmacht.
Uw werkgever moet deze toeslag betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
(*) Uitzondering: uw werkgever moet deze toeslag niet betalen indien door een cao bij tijdelijke werkloosheid een percentage van het loon wordt gewaarborgd waardoor u een supplement ontvangt dat ten minste gelijk is aan de bijkomende toeslag.
Meer informatie over de geïndexeerde bedragen vindt u op de website van de FOD WASO.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-a6f96cd616974b411b96d092 (cited by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
Hoeveel uitkeringen tijdelijke werkloosheid ontvangt u per maand?
U bent vergoedbaar voor de uren tijdelijke werkloosheid volgens de volgende formules:
Indien u voltijdse of daarmee gelijkgestelde werknemer bent of deeltijdse werknemer met behoud van rechten zonder inkomensgarantie-uitkering
dan wordt het aantal uitkeringen per maand berekend volgens de formule:
(PX6) / Q
waarbij
P = aantal uren tijdelijke werkloosheid
Q = aantal arbeidsuren per week dat u verricht in uw onderneming
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent
dan is het aantal uitkeringen gelijk aan:
(PX6) / S
waarbij
P = aantal uren tijdelijke werkloosheid
S = aantal arbeidsuren per week verricht door een voltijds in dezelfde functie en in dezelfde onderneming tewerkgestelde werknemer.
Indien u vrijwillig deeltijds werknemer bent
dan heeft u recht op halve uitkeringen. Deze worden als volgt berekend:
het aantal halve uitkeringen =
(PX12) / S
waarbij
P = aantal uren tijdelijke werkloosheid
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-2cf6bda1f2492f403d40c85c (context by lk-59d3fab5-c421-4b53-918b-526ed345cbde)

```text
S = aantal arbeidsuren per week verricht door een voltijds in dezelfde functie en in dezelfde onderneming tewerkgestelde werknemer.
```

### unemployment-royal-decree-1991 p-ae8779dc25c0b4adcddaad6a (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
De afwijking voorzien in het voorgaande lid geldt slechts gedurende ten hoogste zes maanden en kan slechts eenmaal verleend worden.
Een activiteit wordt voor de toepassing van het eerste lid, 1°, slechts beschouwd als een activiteit die beperkt is tot het gewone beheer van het eigen bezit indien gelijktijdig voldaan is aan de volgende voorwaarden :
1° de activiteit is niet daadwerkelijk ingeschakeld in het economisch ruilverkeer van goederen en diensten en wordt niet uitgeoefend met het oog op het verkrijgen van een opbrengst;
2° door de activiteit wordt de waarde van het bezit in stand gehouden of slechts in beperkte mate verhoogd;
3° de activiteit brengt door haar omvang het zoeken naar en het uitoefenen van een dienstbetrekking niet in het gedrang.
----------
(1)<KB 2022-07-30/10, art. 5, 305; Inwerkingtreding : 01-10-2022>
(2)<KB 2023-01-19/08, art. 1, 310; Inwerkingtreding : 07-02-2023>
(3)<KB 2024-06-20/02, art. 2, 321; Inwerkingtreding : 01-10-2022>
```

### unemployment-ministerial-decree-1991 p-5440eedbdc4c04b48bc75f61 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 17. Wanneer niet voldaan werd aan de voorwaarden van artikel 16, tweede lid, 2°, worden de arbeidsdagen waavoor een loon werd betaald waarop de voorgeschreven inhoudingen voor de sociale zekerheid, niet of slechts ten dele werden verricht, niettemin in aanmerking genomen, met uitwerking op de datum van de uitkeringsaanvraag, indien gelijktijdig voldaan is aan de volgende voorwaarden :
1° de arbeidsprestaties werden verricht in een onder de sociale zekerheid, sector werkloosheid, vallend beroep of onderneming;
2° de werknemer levert het bewijs dat de werkgever werkelijk de ontbrekende inhoudingen aan de bevoegde instelling heeft gestort.
HOOFDSTUK V. - Bepalingen ter uitvoering van de artikelen 45, 46, 51 en 55 van het koninklijk besluit, betreffende de vereiste onvrijwillig zonder arbeid en zonder loon te zijn.
Afdeling I. - Zonder loon zijn.
```

### unemployment-ministerial-decree-1991 p-3307f104f5ebc0f2e7d7b0b5 (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 18. <MB 2006-07-31/31, art. 1, 077; Inwerkingtreding : 01-08-2006> § 1. Een werkloze kan, mits akkoord van de directeur, een vrijwillige en gratis activiteit voor een privé-persoon uitoefenen, indien deze activiteit niet plaats vindt in de professionele sfeer en de activiteit het voorwerp uitgemaakt heeft van een voorafgaandelijke aangifte bij het werkloosheidsbureau.
De voorafgaandelijke aangifte bedoeld in het vorig lid moet schriftelijk worden gedaan en de identiteit van de partijen, de aard, de duur, de frequentie en de plaats van het werk vermelden en door beide partijen ondertekend worden.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in § 3, opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
§ 3. De directeur kan zijn akkoord weigeren, inzonderheid wanneer de tewerkstelling of haar verlenging tot gevolg zou hebben dat de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen of wanneer de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die gewoonlijk door vrijwilligers wordt verricht.
§ 4. Een vergoeding of een materieel voordeel, toegekend aan een werkloze, wordt voor de toepassing van artikel 45, eerste lid, 2°, en van artikel 46 van het koninklijk besluit buiten beschouwing gelaten indien de navermelde voorwaarden gelijktijdig vervuld zijn :
1° het voordeel wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé-persoon of sportieve activiteiten als amateuristische sportbeoefenaar;
2° het voordeel dekt de kosten die door de werkloze in het kader van de voormelde activiteit werden gemaakt of het voordeel wordt door de fiscale wetgeving beschouwd als een niet belastbaar voordeel;
3° er werd voldaan aan de vereisten van §§ 1 tot 3 of de Rijksdienst heeft op eigen initiatief of op vraag van een belanghebbende overheid of vereniging, voorafgaandelijk op algemene wijze vastgesteld dat de betreffende activiteiten beantwoorden aan de omschrijving van punt 1° en dat de voordelen die worden toegekend in het kader van de betreffende activiteit voldoen aan de vereisten van punt 2°.
In de situatie bedoeld in het eerste lid, 3°, kan de Rijksdienst zijn algemene toelating afhankelijk stellen van de naleving van bepaalde voorwaarden; daarbij kan beslist worden dat bepalingen van § 1 inzake de aangifte en van de §§ 2 en 3 inzake het akkoord van de directeur, verder toepasselijk blijven.
```

### unemployment-ministerial-decree-1991 p-1920858742278a965f7bd775 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 19.[1 [3 De voordelen die toegekend zijn in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, worden niet beschouwd als loon in de zin van artikel 46, § 1, eerste lid, 6°, van het koninklijk besluit, in hoofde van de werkloze die, overeenkomstig artikel 152quinquies van het koninklijk besluit, deze studies, opleiding,stage of leertijd mag volgen met behoud van de uitkeringen voor zover hij de studies, opleiding, stage of leertijd effectief volg]3.
De voordelen die toegekend zijn in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, worden niet beschouwd als loon in de zin van artikel 46, § 1, eerste lid, 6°, van het koninklijk besluit, in hoofde van de persoon met wie de werkloze samenwoont [3 ...]3.
[3 ...]3
[3 ...]3
[3 ...]3
[3 ...]3
[3 ...]3
In afwijking van de vorige leden, wordt een studiebeurs waarop inhoudingen voor de sociale zekerheid worden verricht wel als een loon beschouwd.
In afwijking [2 van het eerste [3 en tweede]3]2, worden de voordelen die toegekend zijn in het kader, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, beschouwd als loon in hoofde van de werkloze en in hoofde van de persoon met wie de werkloze samenwoont wanneer de activiteit die deze voordelen verschaft, wordt uitgeoefend in het kader van een arbeidsovereenkomst of wordt uitgeoefend als zelfstandige.]1
----------
(1)<MB 2017-10-08/08, art. 2, 114; Inwerkingtreding : 16-11-2017>
(2)<MB 2019-06-23/06, art. 1, 120; Inwerkingtreding : 15-07-2019>
(3)<MB 2022-06-21/06, art. 1, 123; Inwerkingtreding : 01-09-2022>
```

### unemployment-royal-decree-1991 p-109c529bb8b4abe95b4dc4da (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a, lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Art. 132. De werkloze kiest vrij zijn uitbetalingsinstelling.
De Minister bepaalt, na advies van het beheercomité, de voorwaarden en modaliteiten om van een uitbetalingsinstelling naar een andere over te gaan en de datum vanaf dewelke de overgang uitwerking heeft.
```

### unemployment-royal-decree-1991 p-4119770423d9dea987d8737e (cited by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a, lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Art. 133.§ 1. Een dossier bevattende een uitkeringsaanvraag en alle stukken welke de directeur nodig heeft om over het recht op uitkeringen te beslissen en het bedrag ervan te bepalen, moet bij de uitbetalingsinstelling ingediend worden door:
1° De werkloze die voor het eerst uitkeringen wenst te bekomen;
2° de volledig werkloze na een onderbreking van het genot van de uitkeringen;
3° [5 de deeltijdse werknemer met behoud van rechten en de deeltijdse werknemer bedoeld in artikel 104, § 1bis :
a) wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt of later, wanneer hij uitkeringen wenst te verkrijgen;
b) bij het einde van de periode van ononderbroken opeenvolgende deeltijdse tewerkstellingen, zoals bedoeld in artikel 137, § 1, derde lid;]5
4° (de tijdelijk werkloze :
a) bij de eerste dag tijdelijke werkloosheid [6 ...]6, waarvoor hij uitkeringen wenst te bekomen en bij de eerste dag van tijdelijke werkloosheid gelegen na een onderbreking van het genot van de uitkeringen als tijdelijk werkloze gedurende ten minste 36 kalendermaanden;
b) bij de eerste dag tijdelijke werkloosheid waarvoor hij uitkeringen wenst te bekomen na iedere wijziging van de factor Q of van de factor S, bedoeld in artikel 99; [11 de aanvraag die uitsluitend valt onder toepassing van deze littera, en in voorkomend geval onder de toepassing van littera d), wordt ambtshalve door de uitbetalingsinstelling ingediend;]11
c) bij de eerste dag tijdelijke werkloosheid, waarvoor hij uitkeringen wenst te bekomen na de indiensttreding bij een nieuwe werkgever;
d) bij de eerste dag tijdelijke werkloosheid gelegen in elke periode van 1 oktober tot 30 september van het daarop volgende jaar, indien de werknemer een hogere uitkering wenst te bekomen; de aanvraag die uitsluitend valt onder de toepassing van deze littera [11 , en in voorkomend geval onder de toepassing van littera b),]11 wordt ambtshalve door de uitbetalingsinstelling ingediend;) <KB 2006-09-24/46, art. 2, 157; Inwerkingtreding : 01-10-2006>
[6 e) [9 ...]9]6
5° [8 ...]8
6° de werkloze die verhuist, wanneer de gemeente van de nieuwe (hoofdverblijfplaats) onder een ander werkloosheidsbureau ressorteert; <KB 2003-02-06/37, art. 5, 122; Inwerkingtreding : 01-04-2003>
7° de werkloze die het voorwerp uitmaakte van een beslissing inzake ontzegging, uitsluiting of schorsing van het recht op uitkeringen en die opnieuw uitkeringen wenst te bekomen;
8° (de werknemer bedoeld in artikel 28, § 3, 1° en 3°, de erkende zeevisser bedoeld in artikel 28, § 3, 4 ° en de havenarbeider, ter gelegenheid van elke uitbetaling van uitkeringen.) <KB 1995-03-14/32, art. 3, 044; Inwerkingtreding : 01-04-1995>
9° [2 de jonge werknemer die de jeugdvakantie-uitkering bedoeld in artikel 78bis, § 1, aanvraagt. Het dossier moet op het werkloosheidsbureau aankomen uiterlijk op het einde van de tweede maand volgend op het vakantiejaar;]2
(9°bis [2 de werknemer die de seniorvakantie-uitkering bedoeld in artikel 78bis, § 2, aanvraagt. Het dossier moet op het werkloosheidsbureau aankomen uiterlijk op het einde van de tweede maand volgend op het vakantiejaar;]2
10° [4 de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, bij de aanvang van de tewerkstelling;]4
11° [4 ...]4;
```

### unemployment-royal-decree-1991 p-52a91765ccd37ac7ec2641ff (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a, lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
12° [4 ...]4;
13° (de werknemer die de kinderopvangtoeslag bedoeld in artikel 131septies /1 aanvraagt; dit dossier bevat een kopie van de arbeidsovereenkomst of een bewijs van aansluiting bij een sociaal verzekeringsfonds voor zelfstandigen.) <KB 2009-01-15/37, art. 5, 179; Inwerkingtreding : 01-02-2009; zie ook art. 7>
[1 14° [12 ...]12]1
[2 15° [12 ...]12]2
[10 16° de werknemer bedoeld in artikel 27, 21°, die voor het eerst de toepassing van hoofdstuk XII vraagt en telkens hij de vernieuwing ervan aanvraagt of die de toepassing vraagt van hoofdstuk XII op grond van artikel 184, § 1 of § 2;
17° de werkloze die voor het eerst vraagt om de uitkering bedoeld in artikel 114bis te ontvangen.]10
§ 2. Het dossier bedoeld in § 1 moet inzonderheid een aangifte van de persoonlijke en familiale toestand bevatten indien:
1° de werkloze voor het eerst uitkeringen wenst te bekomen [7 en de werkloze voor het eerst uitkeringen als volledig werkloze wenst te bekomen]7;
2° het genot van de uitkeringen onderbroken werd gedurende meer dan één jaar;
3° de werkloze zijn overgang vraagt van een uitbetalingsinstelling naar een andere;
4° de werkloze verhuist, wanneer de gemeente van de nieuwe (hoofdverblijfplaats) onder een ander werkloosheidsbureau ressorteert; <KB 2003-02-06/37, art. 5, 122; Inwerkingtreding : 01-04-2003>
5° er zich een wijzigende gebeurtenis heeft voorgedaan in de persoonlijke of familiale toestand van de werkloze die van invloed is op het recht op uitkeringen of op het bedrag ervan;
[7 6° de werkloze opnieuw uitkeringen als volledig werkloze aanvraagt na een onderbreking van het genot van de uitkeringen waarbij hij voor minstens één kalendermaand geen aanspraak op uitkeringen als volledig werkloze heeft gemaakt, indien de uitbetalingsinstelling in de periode van onderbreking, tijdens een maand waarin geen aanspraak op uitkeringen als volledig werkloze werd gemaakt, een wijzigingsbericht zoals bedoeld in artikel 24, § 2, 5°, van het Rijksregister of de Kruispuntbankregisters heeft ontvangen. Deze bepaling is niet van toepassing indien de uitbetalingsinstelling naar aanleiding van de ontvangst van het wijzigingsbericht bedoeld in artikel 24, § 2, 5°, in toepassing van artikel 134ter een indiening bij het werkloosheidsbureau heeft verricht;]7
[10 7° de werkloze die voor het eerst vraagt om de uitkering bedoeld in artikel 114bis te ontvangen.]10
----------
(1)<KB 2010-04-19/04, art. 3, 190; Inwerkingtreding : 01-05-2010>
(2)<KB 2012-09-06/02, art. 5, 207; Inwerkingtreding : 01-11-2012>
(3)<KB 2013-06-07/03, art. 11, 216; Inwerkingtreding : 01-07-2013>
(4)<KB 2015-07-17/06, art. 8, 242; Inwerkingtreding : 01-08-2015>
(5)<KB 2014-08-31/13, art. 1, 244; Inwerkingtreding : 01-01-2016>
```

### unemployment-royal-decree-1991 p-aab530b77954c36a0f6c1663 (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Art. 147. Het recht op uitkeringen wordt toegekend vanaf de datum van de uitkeringsaanvraag, indien het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald krachtens artikel 138, eerste lid, 4°. De uitkeringskaart draagt deze datum als geldigheidsdatum.
De wijzigende gebeurtenis die zich heeft voorgedaan gedurende de werkloosheid heeft invloed op de uitkering vanaf de dag waarop zij zich heeft voorgedaan, indien het volledig dossier toekomt op het werkloosheidsbureau binnen de termijnen bepaald krachtens artikel 138 ,eerste lid, 4°. De uitkeringskaart draagt deze datum als geldigheidsdatum.
De Minister bepaalt, na advies van het beheerscomité, de datum vanaf dewelke het recht op uitkeringen wordt toegekend wanneer het dossier onvolledig of buiten de gestelde termijnen toekomt op het werkloosheidsbureau.
```

### unemployment-royal-decree-1991 p-022027babebce3263ebc4ae9 (cited by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Art. 148.De uitkeringskaart die het recht op uitkeringen verleent, verliest haar geldigheid:
1° in geval van een onderbreking van het genot van de uitkeringen zoals bepaald ter uitvoering van artikel 138, eerste lid, 3°, vanaf de eerste dag van een onderbreking;
2° vanaf 1 oktober, volgend op de datum van de uitkeringsaanvraag als tijdelijk werkloze;
3° vanaf de dag waarop zich een wijzigende gebeurtenis heeft voorgedaan die van invloed is op het recht op uitkeringen of op het bedrag ervan. De uitkeringskaart behoudt evenwel ten aanzien van de uitbetalingsinstelling haar geldigheid voor de betalingen die zij heeft verricht vooraleer zij op de hoogte werd gebracht van de wijzigende gebeurtenis [1 of hiervan op de hoogte moest zijn door [2 aadpleging van het Rijksregister en van de Kruispuntbankregisters in toepassing van artikel 24, § 2, 4° en 5°]2;]1;
4° ten aanzien van de uitbetalingsinstelling die de werkloze wenst te verlaten, vanaf de dag waarop een overgang in de zin van artikel 132 uitwerking heeft;
5° voor een periode waarvoor de werknemer bedoeld in artikel 73 uitkeringen aanvraagt;
[2 6° vanaf de dag waarop zich een wijzigende gebeurtenis heeft voorgedaan, in geval deze wijziging werd ontvangen via een informatiestroom afkomstig van de gegevensbank van het Rijksregister of de Kruispuntbankregisters die valt onder het toepassingsgebied van artikel 24, § 2, 5°.
De uitkeringskaart behoudt evenwel ten aanzien van de uitbetalingsinstelling haar geldigheid voor de betalingen die zij heeft verricht vooraleer zij op de hoogte was van deze wijzigende gebeurtenis.
De uitbetalingsinstelling wordt geacht op de hoogte te zijn van de wijzigende gebeurtenis de vijfde werkdag na de dag waarop het bericht hiervan door de Rijksdienst naar de uitbetalingsinstelling werd verzonden.
Op schriftelijk verzoek van het hoofdbestuur van de uitbetalingsinstelling, kan het hoofdbestuur van de Rijksdienst beslissen dat deze termijn, op ten hoogste tien werkdagen wordt gebracht, indien uitzonderlijke omstandigheden in hoofde van de uitbetalingsinstelling, inzonderheid brugdagen op het einde of in het begin van een maand, er toe kunnen leiden dat, door het behoud van de termijn van vijf werkdagen, een abnormale vertraging in de betaling van de uitkeringen kan optreden.
Als werkdagen worden beschouwd: alle dagen van de week uitgezonderd de zaterdagen, de zondagen en de feestdagen."]2
----------
(1)<KB 2014-07-01/05, art. 3, 232; Inwerkingtreding : 25-07-2014>
(2)<KB 2017-01-20/15, art. 4, 259; Inwerkingtreding : 01-03-2017>
Afdeling 4. - (Herziening van een beslissing en de herziening van het recht op uitkeringen). <KB 1999-04-30/32, art. 9; Inwerkingtreding : 01-01-1997>
```

### unemployment-royal-decree-1991 p-30cc6df5da2c53eca88191ad (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Art. 149. <KB 1999-04-30/32, art. 10, 083; Inwerkingtreding : 01-01-1997> § 1. De directeur herziet in toepassing van onderhavig besluit en van de artikelen 17, 18 en 19 van het Handvest, op eigen initiatief de hierna vermelde beslissing, of hij herziet het recht op uitkeringen :
1° met terugwerkende kracht, wanneer hij vaststelt dat de beslissing waarbij de uitkeringen niet of slechts gedeeltelijk werden toegekend, aangetast is door een juridische of materiële vergissing van het werkloosheidsbureau;
2° vanaf de eerste dag van de maand volgend op de derde werkdag na de afgifte ter post van de brief, waarbij de beslissing overeenkomstig artikel 146ter kennis wordt gebracht van de werkloze, of bij gebreke daaraan, na de verzending van de beslissing aan de uitbetalingsinstelling, wanneer hij vaststelt dat de beslissing aangetast is door een juridische of materiële vergissing in hoofde van het werkloosheidsbureau, waardoor uitkeringen geheel of gedeeltelijk ten onrechte werden toegekend;
3° met terugwerkende kracht tot de datum van de verkeerde of onrechtmatige toekenning van uitkeringen of tot op de datum waarop de werkloze niet of niet langer voldeed aan alle vereisten om uitkeringen te kunnen genieten, indien blijkt dat de werkloze onjuiste of onvolledige verklaringen heeft afgelegd, een vereiste aangifte niet of te laat heeft gedaan, onjuiste of vervalste stukken heeft voorgelegd of onregelmatigheden heeft begaan;
4° met terugwerkende kracht tot de datum van de verkeerde of onrechtmatige toekenning of tot op de datum waarop de werkloze niet of niet langer voldeed aan alle vereisten om uitkeringen te kunnen genieten, indien blijkt dat uitkeringen werden toegekend zonder vergissing van het werkloosheidsbureau.
De herziening bedoeld in het eerste lid, 2°, heeft evenwel terugwerkende kracht in de volgende situaties :
1° de foutieve beslissing heeft geleid tot een betaling van uitkeringen waarop de sociaal verzekerde geen recht had en die hij te kwader trouw heeft behouden, terwijl hij wist of moest weten, in de zin van het koninklijk besluit van 31 mei 1933 betreffende de verklaringen te doen in verband met subsidies, vergoedingen en toelagen, dat hij geen recht heeft of meer heeft op het gehele bedrag van de uitkering;
2° de herziening vindt plaats binnen de drie maanden te rekenen vanaf de derde werkdag na de dag waarop de beslissing verzonden werd naar de uitbetalingsinstelling.
§ 2. De directeur herziet in toepassing van onderhavig besluit en van de artikelen 17, 18 en 19 van het Handvest, met terugwerkende kracht een beslissing, wanneer de uitkeringen worden ontzegd of niet of slechts gedeeltelijk werden toegekend en de werkloze zich beroept op een nieuw feit of op nieuw bewijsmateriaal dat door de directeur niet gekend was en dat tot wijziging of vernietiging van de beslissing kan leiden.
De aanvraag tot herziening moet ingediend worden binnen de drie jaar na de ontvangst van het schrijven waarbij de beslissing ter kennis werd gebracht van de werkloze, of bij gebreke daaraan, na de dag waarop de werkloze er kennis van had, of binnen één jaar na de dag van de rechterlijke uitspraak over een geschil waarin de werkloze partij was of waaruit hij een direct belang kan putten, indien deze uitspraak het nieuwe feit uitmaakt. De werkloze wordt geacht het schrijven te hebben ontvangen de derde werkdag na de afgifte van de brief ter post.
Heeft het nieuwe feit of het nieuwe bewijsmateriaal tevens een invloed op het lopende recht, inzonderheid omdat het leidt tot een wijziging van de categorie waartoe de werkloze overeenkomstig artikel 110 behoort, dan is dit recht voor een periode die aanvangt op de dag waarop de werkloze kennis heeft van dit feit of dit bewijsmateriaal, tevens afhankelijk van een aangifte ervan binnen de termijnen bepaald krachtens artikel 133, § 1 of 134, § 1.
Bestaat het bewijsmateriaal uit stukken die de werkloze in toepassing van artikel 133, § 1 of 134, § 1, diende toe te voegen bij het dossier, dan wordt het recht slechts herzien vanaf de dag waarop de ontbrekende stukken door het werkloosheidsbureau worden ontvangen of aan het bevoegde gerecht worden voorgelegd, behalve indien de werkloze de onmogelijkheid de stukken voorheen in te dienen, aantoont.
§ 3. De herzieningen bedoeld in de §§ 1 en 2 hebben slechts gevolgen voor zover geen verjaring is ingetreden.
```

### unemployment-ministerial-decree-1991 p-a48fb51e73bd2e797c703259 (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Art. 91. <MB 1999-04-11/57, art. 1, 045; Inwerkingtreding : 01-05-1999> Voor de toepassing van artikel 133, § 1, 2°, van het koninklijk besluit moet verstaan worden onder onderbreking van het genot van de uitkeringen een niet vergoede periode van 28 opeenvolgende kalenderdagen.
```

### unemployment-ministerial-decree-1991 p-4433ffbb6664d45953b28a42 (cited by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Art. 92.§ 1. De uitbetalingsinstelling dient het dossier in bij het bevoegde werkloosheidsbureau, na op alle stukken een stempel te hebben aangebracht, vermeldende de datum waarop zij ze ontvangen heeft.
[1 In afwijking van het eerste lid, houdt de uitbetalingsinstelling de datum waarop zij stukken die zij door middel van een elektronische techniek ontvangt, op elektronische wijze bij en dient zij deze stukken door middel van elektronische gegevensbestanden in bij het hoofdbestuur van de Rijksdienst, dat deze bestanden overmaakt aan het bevoegde werkloosheidsbureau.
In het geval bedoeld in het tweede lid, wordt voor de toepassing van dit besluit het hoofdbestuur van de Rijksdienst gelijkgesteld met het bevoegde werkloosheidsbureau.]1
§ 2. Indien het een uitkeringsaanvraag betreft, dan moet het dossier toekomen op het werkloosheidsbureau binnen een termijn van twee maanden ingaande :
1° in geval van volledige werkloosheid, de dag volgend op de eerste dag waarvoor de uitkeringen worden aangevraagd;
2° in geval van tijdelijke werkloosheid, de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd.
(In afwijking van het eerste lid, 2°, moet het dossier slechts toekomen binnen de termijn van drie jaar ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft bedoeld in artikel 133, § 1, 4°, [3 b) of]3 d), van het koninklijk besluit.) <MB 2006-09-24/48, art. 1, 079; Inwerkingtreding : 01-10-2006>
[2 In afwijking van het eerste lid, 2°, moet het dossier slechts toekomen binnen een termijn van zes maanden, ingaande de eerste dag van de maand volgend op deze waarvoor de uitkeringen worden aangevraagd, indien het een aanvraag betreft door een werknemer wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out.]2
[4 ...]4.
§ 3. Indien het een wijzigende gebeurtenis betreft die zich voordeed gedurende de werkloosheid dan moet het dossier toekomen op het werkloosheidsbureau uiterlijk de laatste dag van de kalendermaand volgend op deze tijdens dewelke de wijzigende gebeurtenis zich heeft voorgedaan.
Nochtans mag, indien de wijzigende gebeurtenis plaatsvindt vooraleer een uitkeringsaanvraag toegekomen is op het werkloosheidsbureau, de aangifte van deze gebeurtenis ook ingediend worden samen met uitkeringsaanvraag binnen de termijn voorzien in § 2.
(§ 4. Wanneer de uitbetalingsinstelling bij de indiening bedoeld in de vorige paragrafen vaststelt dat er ingevolge blijvende onmogelijkheid geen volledig dossier zal kunnen ingediend worden, deelt zij dit aan het werkloosheidsbureau mee, vergezeld van het bewijs van de redenen van de blijvende onmogelijkheid.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat hij de nodige onderzoekingen heeft laten verrichten; het dossier wordt voor de toepassing van de artikelen 95 of 96 beschouwd als volledig. Wanneer de directeur de blijvende onmogelijkheid niet erkent, wordt de procedure voorzien in artikel 93, § 2, toegepast.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen en, desgevallend, omtrent de niet aanvaarding.) <MB 1999-04-30/34, art. 1, 046; Inwerkingtreding : 01-06-1999>
(§ 5. Wanneer de uitbetalingsinstelling vaststelt dat zij geen volledig dossier zal kunnen indienen binnen de termijn bedoeld in § 2, eerste lid, of § 3, kan zij het werkloosheidsbureau binnen deze termijn in kennis stellen van de identiteit van de werknemer en de datum vanaf dewelke uitkeringen worden aangevraagd. De voormelde indieningstermijn wordt in dat geval met één maand verlengd.) <MB 2002-06-14/33, art. 1, 059; Inwerkingtreding : 01-07-2002>
----------
(1)<MB 2017-01-20/12, art. 2, 112; Inwerkingtreding : 08-02-2017>
(2)<MB 2017-06-14/12, art. 2, 117; Inwerkingtreding : 01-01-2018>
(3)<MB 2024-06-20/03, art. 1, 131; Inwerkingtreding : 26-06-2024>
(4)<W 2025-07-18/06, art. 206, 134; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-5ef66dabc9e8818e18945b72 (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Art. 93. § 1. (Het werkloosheidsbureau registreert de datum van ontvangst van alle stukken die de uitbetalingsinstelling aan dat bureau toezendt, hetzij door er een datumstempel op aan te brengen, hetzij door die datum op elektronische wijze bij te houden. In het laatste geval voegt het werkloosheidsbureau, in geval van overdracht van het dossier aan de arbeidsrechtbank, een attest toe vermeldend de betreffende data van ontvangst.) <MB 2005-11-29/33, art. 1, 073; Inwerkingtreding : 01-01-2006>
Het gaat na of de ingediende formulieren behoorlijk werden ingevuld en of alle stukken die noodzakelijk zijn om een beslissing te treffen aangaande het recht op uitkeringen en het bedrag ervan werden ingediend.
§ 2. Indien het dossier onvolledig is, zendt het werkloosheidsbureau het dossier terug naar de uitbetalingsinstelling vergezeld van een formulier " terugzending van het dossier " C 51 vermeldend alle ontbrekende stukken en inlichtingen.
Het dossier moet behoorlijk aangevuld op het werkloosheidsbureau toekomen, vergezeld van het formulier C 51, binnen een termijn van één maand ingaand de dag volgend op deze waarop het werkloosheidsbureau het dossier terugzond.
De laatste dag van deze herindieningstermijn mag echter niet gelegen zijn vóór de laatste dag van de termijn bedoeld in artikel 92, § 2.
§ 3. Wanneer de uitbetalingsinstelling onmogelijk het dossier kan vervolledigen binnen de termijn bedoeld in § 2, zendt ze het onvolledig dossier binnen die termijn terug naar het werkloosheidsbureau vergezeld van het bewijs van de redenen van onmogelijkheid.
Wanneer de directeur erkent dat het tijdelijk onmogelijk is het dossier te vervolledigen, zendt hij het opnieuw terug naar de uitbetalingsinstelling en kent hij een bijkomende indieningstermijn van twee maanden toe, ingaande de dag volgend op deze van de terugzending.
Wanneer de directeur erkent dat het blijvend onmogelijk is het dossier te vervolledigen, beslist hij over het recht op uitkeringen nadat de nodige onderzoekingen heeft laten verrichten.
(Het laattijdig heringediende dossier dat op het werkloosheidsbureau toekomt vóór het einde van de vijfde maand volgend op de in artikel 92 vermelde indieningstermijnen, wordt als tijdig heringediend beschouwd indien de redenen van onmogelijkheid door de directeur worden erkend.
De uitbetalingsinstelling licht de werkloze in omtrent de vraag de onmogelijkheid te erkennen.) <MB 1999-04-30/34, art. 2, 046; Inwerkingtreding : 01-06-1999>
```

### rva-infosheet-e21-construction-economic-causes p-992e5d040aacb64d17a06d67 (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Wie verricht de ASR scenario 2 voor uitzendarbeiders?
Wanneer het gaat om uitzendarbeiders, moet de ASR altijd verricht worden door het uitzendkantoor, met vermelding van het KBO-nummer.
```

### rva-infosheet-e21-construction-economic-causes p-6e9ff955806ecdf336802a23 (cited by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Wat moet de arbeider doen ?
De werknemer houdt ter informatie de afdruk bij van de elektronische aangifte die u hebt overhandigd en contacteert zo snel mogelijk zijn uitbetalingsinstelling (ABVV, SYNOVA, ACV, HVW) om een kaart C3.2-werknemer (aanvraag om uitkeringen tijdelijke werkloosheid) in te vullen.
De uitbetalingsinstelling zal de ASR scenario 2 ophalen.
Voorbeelden:
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 16 juni. De uitkeringsaanvraag moet op het werkloosheidsbureau toekomen ten laatste op 31 augustus.
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 1 september. De uitkeringsaanvraag moet ten laatste op 30 november toekomen op het werkloosheidsbureau.
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 31 september. De uitkeringsaanvraag moet ook ten laatste op 30 november toekomen op het werkloosheidsbureau.
```

### rva-infosheet-e21-construction-economic-causes p-ec097bd1139d1a17eab492c8 (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Welke formaliteiten moet u vervullen TIJDENS de periode van tijdelijke werkloosheid?
Voor zover nog van toepassing is, overhandig een nieuwe controlekaart aan de arbeiders voor het begin van elke maand (zie hierboven 'Maandelijkse afgifte van een controlekaart C3.2A-bouw aan de arbeiders');
Deel aan de RVA de eerste effectieve werkloosheidsdag mee van elke maand voor elke arbeider (zie hierboven 'Mededeling van de eerste effectieve werkloosheidsdag aan de RVA') ;
Dien maandelijks na het einde van de maand een elektronische aangifte in (ASR scenario 5) voor de werkloos gestelde arbeiders;
Als de contractuele arbeidsduur wijzigt (de factor Q of S), verricht u een ASR scenario 2 (zie hierboven Elektronische aangifte - ASR scenario 2 ‘Aangifte vaststellen recht op tijdelijke werkloosheid en schorsing bedienden’).
Indien u een arbeider aanwerft wanneer er al een regeling van tijdelijke werkloosheid lopende is, moet u de arbeider op tijd informeren en, desgevallend, op tijd een nieuwe mededeling sturen naar de RVA;
In geval van stijging van het aantal werkloosheidsdagen of overgang van een regeling van gedeeltelijke arbeid naar volledige schorsing, moet u een nieuwe kennisgeving / mededeling doen aan alle partijen (behalve aan de ondernemingsraad);
Indien u een lopende regeling wil stopzetten, informeert u de arbeiders en het werkloosheidsbureau van de RVA daarvan en voert u gedurende minstens 7 dagen vóór het verstrijken van de maximumduur van 4 weken of 3 maanden opnieuw de volledige arbeidsregeling in.
De formaliteiten die nog niet werden uitgelegd worden hieronder nader besproken.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-4d16087473c60ef80c6e9091 (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Inhoud van deze pagina
T66
Laatste update : 1.09.2026
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-96f2fd1f660ca49c6a139648 (cited by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026). Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32).
Als u zich in een van de laatste 2 situaties bevindt, wordt de aanvraag automatisch ingediend door uw uitbetalingsinstelling (vakbond of Hulpkas voor Werkloosheidsuitkeringen) en moet u zelf geen uitkeringsaanvraag indienen.
Als u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Als u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-524144880a6043c368bc9a6a (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### rva-infosheet-e21-construction-economic-causes p-6168bb8b8fde9df59a521ba9 (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
De elektronische aangifte - ASR scenario 2 ‘Aangifte vaststellen recht op tijdelijke werkloosheid of schorsing bedienden’
```

### rva-infosheet-e21-construction-economic-causes p-329d1fba27b19a8ac985b972 (cited by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
Wanneer moet u een ASR scenario 2 verrichten?
Wanneer de arbeider een uitkeringsaanvraag moet indienen, d.w.z.:
bij de eerste tijdelijke werkloosheid van de arbeider in uw onderneming;
indien hij opnieuw tijdelijk werkloos wordt gesteld na een onderbreking van de uitkeringen tijdelijke werkloosheid van minstens 36 maanden;
indien hij opnieuw tijdelijk werkloos wordt gesteld na een wijziging van zijn contractuele arbeidsregeling (de factor Q of S) (bv. indien hij deeltijds gaat werken of in loopbaanonderbreking of tijdskrediet gaat).
bij de eerste tijdelijke werkloosheid na 30/09 (in functie van de eventuele jaarlijkse herziening van het bedrag van de uitkering).
U moet bij de aanvang van de werkloosheid én op uw eigen initiatief, een ASR scenario 2 verrichten via de portaalsite van de sociale zekerheid (www.socialsecurity.be > Onderneming > Sociale risico’s > ASR > Werkloosheid > Scenario 2 ‘Aangifte vaststellen recht tijdelijke werkloosheid of schorsing bedienden’) of via batch.
U overhandigt, ter informatie, een print van de elektronische aangifte aan de arbeider.
Voor meer informatie over de factoren Q en S en het theoretisch gemiddeld brutoloon, lees het infoblad Werkgevers ‘Het formulier C4 – werkloosheidsbewijs’ nr. E14.
Aan de hand van de ASR scenario 2 berekent de RVA het bedrag van de uitkeringen waarop de arbeider recht heeft.
```

### unemployment-royal-decree-1991 p-5ab5e847249b6339b1561214 (cited by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
(6)<KB 2016-09-11/03, art. 9, 255; Inwerkingtreding : 01-10-2016>
(7)<KB 2017-01-20/15, art. 2, 259; Inwerkingtreding : 01-03-2017>
(8)<KB 2017-06-14/11, art. 2, 263; Inwerkingtreding : 01-01-2018>
(9)<KB 2022-07-07/01, art. 3, 302; Inwerkingtreding : 01-07-2022>
(10)<KB 2022-07-30/10, art. 12, 305; Inwerkingtreding : 01-10-2022>
(11)<KB 2024-06-20/01, art. 1, 320; Inwerkingtreding : 26-06-2024>
(12)<W 2025-07-18/06, art. 183, 329; Inwerkingtreding : 01-03-2026>
Art. 133_VLAAMS_GEWEST.
§ 1. Een dossier bevattende een uitkeringsaanvraag en alle stukken welke de directeur nodig heeft om over het recht op uitkeringen te beslissen en het bedrag ervan te bepalen, moet bij de uitbetalingsinstelling ingediend worden door:
1° De werkloze die voor het eerst uitkeringen wenst te bekomen;
2° de volledig werkloze na een onderbreking van het genot van de uitkeringen;
3° [5 de deeltijdse werknemer met behoud van rechten en de deeltijdse werknemer bedoeld in artikel 104, § 1bis :
a) wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt of later, wanneer hij uitkeringen wenst te verkrijgen;
b) bij het einde van de periode van ononderbroken opeenvolgende deeltijdse tewerkstellingen, zoals bedoeld in artikel 137, § 1, derde lid;]5
4° (de tijdelijk werkloze :
a) bij de eerste dag tijdelijke werkloosheid [7 ...]7, waarvoor hij uitkeringen wenst te bekomen en bij de eerste dag van tijdelijke werkloosheid gelegen na een onderbreking van het genot van de uitkeringen als tijdelijk werkloze gedurende ten minste 36 kalendermaanden;
b) bij de eerste dag tijdelijke werkloosheid waarvoor hij uitkeringen wenst te bekomen na iedere wijziging van de factor Q of van de factor S, bedoeld in artikel 99; [12 de aanvraag die uitsluitend valt onder toepassing van deze littera, en in voorkomend geval onder de toepassing van littera d), wordt ambtshalve door de uitbetalingsinstelling ingediend;]12
c) bij de eerste dag tijdelijke werkloosheid, waarvoor hij uitkeringen wenst te bekomen na de indiensttreding bij een nieuwe werkgever;
d) bij de eerste dag tijdelijke werkloosheid gelegen in elke periode van 1 oktober tot 30 september van het daarop volgende jaar, indien de werknemer een hogere uitkering wenst te bekomen; de aanvraag die uitsluitend valt onder de toepassing van deze littera [12 , en in voorkomend geval onder de toepassing van littera b),]12 wordt ambtshalve door de uitbetalingsinstelling ingediend;) <KB 2006-09-24/46, art. 2, 157; Inwerkingtreding : 01-10-2006>
[7 e) [10 ...]10]7
```

### unemployment-royal-decree-1991 p-6b4a41ba21b9a70943997d0c (context by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a)

```text
5° de werknemer die aan een staking deelneemt, die getroffen wordt door een lock-out of wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out, bij de aanvang van elke staking of lock-out;
6° de werkloze die verhuist, wanneer de gemeente van de nieuwe (hoofdverblijfplaats) onder een ander werkloosheidsbureau ressorteert; <KB 2003-02-06/37, art. 5, 122; Inwerkingtreding : 01-04-2003>
7° de werkloze die het voorwerp uitmaakte van een beslissing inzake ontzegging, uitsluiting of schorsing van het recht op uitkeringen en die opnieuw uitkeringen wenst te bekomen;
8° (de werknemer bedoeld in artikel 28, § 3, 1° en 3°, de erkende zeevisser bedoeld in artikel 28, § 3, 4 ° en de havenarbeider, ter gelegenheid van elke uitbetaling van uitkeringen.) <KB 1995-03-14/32, art. 3, 044; Inwerkingtreding : 01-04-1995>
9° [2 de jonge werknemer die de jeugdvakantie-uitkering bedoeld in artikel 78bis, § 1, aanvraagt. Het dossier moet op het werkloosheidsbureau aankomen uiterlijk op het einde van de tweede maand volgend op het vakantiejaar;]2
(9°bis [2 de werknemer die de seniorvakantie-uitkering bedoeld in artikel 78bis, § 2, aanvraagt. Het dossier moet op het werkloosheidsbureau aankomen uiterlijk op het einde van de tweede maand volgend op het vakantiejaar;]2
10° [4 de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, bij de aanvang van de tewerkstelling;]4
11° [4 ...]4;
12° [4 ...]4;
13° (de werknemer die de kinderopvangtoeslag bedoeld in artikel 131septies /1 aanvraagt; dit dossier bevat een kopie van de arbeidsovereenkomst of een bewijs van aansluiting bij een sociaal verzekeringsfonds voor zelfstandigen.) <KB 2009-01-15/37, art. 5, 179; Inwerkingtreding : 01-02-2009; zie ook art. 7>
[1 14° [8 ...]8]1
15° [6 ...]6;
[11 16° de werknemer bedoeld in artikel 27, 21°, die voor het eerst de toepassing van hoofdstuk XII vraagt en telkens hij de vernieuwing ervan aanvraagt of die de toepassing vraagt van hoofdstuk XII op grond van artikel 184, § 1 of § 2;
17° de werkloze die voor het eerst vraagt om de uitkering bedoeld in artikel 114bis te ontvangen.]11
§ 2. Het dossier bedoeld in § 1 moet inzonderheid een aangifte van de persoonlijke en familiale toestand bevatten indien:
1° de werkloze voor het eerst uitkeringen wenst te bekomen [9 en de werkloze voor het eerst uitkeringen als volledig werkloze wenst te bekomen;]9;
2° het genot van de uitkeringen onderbroken werd gedurende meer dan één jaar;
3° de werkloze zijn overgang vraagt van een uitbetalingsinstelling naar een andere;
4° de werkloze verhuist, wanneer de gemeente van de nieuwe (hoofdverblijfplaats) onder een ander werkloosheidsbureau ressorteert; <KB 2003-02-06/37, art. 5, 122; Inwerkingtreding : 01-04-2003>
5° er zich een wijzigende gebeurtenis heeft voorgedaan in de persoonlijke of familiale toestand van de werkloze die van invloed is op het recht op uitkeringen of op het bedrag ervan.
```

### unemployment-royal-decree-1991 p-f09acb3e8a6d4055235f8985 (context by lk-6ec62b8b-e485-48d7-a67c-381f7213c1a6)

```text
Art. 153.<KB 2000-06-29/32, art. 7, 089; Inwerkingtreding : 01-08-2000> [2 De werkloze kan van de uitkeringen uitgesloten worden gedurende ten minste 4 weken en ten hoogste 13 weken indien hij onverschuldigde uitkeringen heeft of kan ontvangen doordat hij:]2
1° een onjuiste of onvolledige verklaring heeft afgelegd;
2° een verplichte verklaring, anders dan deze bedoeld in artikel 134, § 3, niet of te laat heeft afgelegd.
[2 De werkloze kan van de uitkeringen uitgesloten worden gedurende ten minste 4 weken en ten hoogste 13 weken indien bij de toepassing van artikel 139/1 blijkt dat hij gehandeld heeft met het oogmerk onverschuldigde uitkeringen te ontvangen.]2
[3 In afwijking van het eerste lid bedraagt de minimumduur evenwel 8 weken indien de toepassing van dit lid het gevolg is van een onjuiste of onvolledige verklaring of van het niet of het te laat afleggen van een verplichte verklaring, aangaande de gezinstoestand bedoeld in artikel 110.]3
Bij herhaling mag de duur van de uitsluiting niet minder bedragen dan het dubbele van de vorige sanctie, zonder 26 weken te overschrijden.
----------
(1) niet meer in nederlandse
(2)<KB 2016-09-11/03, art. 11, 255; Inwerkingtreding : 01-10-2016>
(3)<KB 2018-01-18/19, art. 5, 276; Inwerkingtreding : 19-02-2018>
```

### unemployment-royal-decree-1991 p-e37d2cc2907ebd3f76f44b9a (cited by lk-6ec62b8b-e485-48d7-a67c-381f7213c1a6)

```text
Art. 154.[2 De werkloze die onverschuldigde uitkeringen heeft of kan ontvangen, kan van de uitkeringen uitgesloten worden gedurende ten minste 4 weken en ten hoogste 26 weken, doordat hij :]2
1° zich niet gedragen heeft naar de bepalingen van artikel 71, eerste lid, 3° of 4° [1 of van 71ter, § 2]1;
2° zich niet gedragen heeft naar de bepalingen van artikel 71, eerste lid, 5°, voor zover hij op het ogenblik van de vordering een activiteit verricht bedoeld in artikel 45.
Bij herhaling mag de duur van de uitsluiting niet minder bedragen dan het dubbele van de vorige sanctie, zonder tweeënvijftig weken te overschrijden.
(De duur van de uitsluiting wordt bepaald op ten minste 27 weken en ten hoogste 52 weken wanneer de werkloze bovendien :
1° hetzij arbeidt voor een werkgever terwijl hij weet of moet weten, inzonderheid omdat hij van deze werkgever nooit sociale documenten heeft ontvangen, dat de werkgever zijn tewerkstelling niet of niet tijdig heeft meegedeeld aan de instelling die belast is met de inning van de socialezekerheidsbijdragen;
2° hetzij arbeidt voor een werkgever terwijl de schorsing van de uitvoering van zijn arbeidsovereenkomst is meegedeeld zoals voorzien door of krachtens de artikelen 49, 50 of 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en de verplichtingen van het eerste lid niet naleeft ten einde te kwader trouw uitkeringen te verkrijgen waarop hij geen recht heeft;
3° hetzij arbeidt voor een werkgever als deeltijdse werknemer en de verplichtingen van het eerste lid niet naleeft ten einde te kwader trouw uitkeringen te verkrijgen waarop hij geen recht heeft;
4° hetzij arbeidt voor zichzelf terwijl die arbeid een specifiek professioneel karakter heeft, ofwel door het voeren van reclame om cliënteel te winnen, ofwel door het aanbieden van bijzonder voordelige prijsvoorwaarden, ofwel door zijn omvang en zijn technische aard, ofwel door zijn frequentie, ofwel door het aanwenden van materialen of van werktuigen die doorgaans niet gebruikt worden voor een activiteit die als hobby wordt verricht.
Bij herhaling verliest hij het recht op uitkeringen. De uitsluiting houdt eerst op wanneer de werkloze opnieuw voldoet aan de toelaatbaarheidsvereisten gesteld door de [5 artikelen 30 en 33]5.) <KB 2006-08-22/41, art. 1, 155; Inwerkingtreding : 01-10-2006>
[1 De vorige leden zijn niet toepasselijk op [4 ...]4 [3 de werkloze]3 die de aangifte heeft verricht bedoeld in artikel 71ter, § 3, eerste en tweede lid.]1
----------
(1)<KB 2014-08-23/08, art. 4, 234; Inwerkingtreding : 20-09-2014>
(2)<KB 2014-12-30/06, art. 17, 235; Inwerkingtreding : 01-01-2015>
(3)<KB 2016-07-12/03, art. 4, 254; Inwerkingtreding : 01-08-2016>
(4)<KB 2024-07-09/07, art. 5, 326; Inwerkingtreding : 01-01-2025>
(5)<W 2025-07-18/06, art. 186, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-83bd8bbdc1fb0bc049cb314c (context by lk-6ec62b8b-e485-48d7-a67c-381f7213c1a6)

```text
Art. 155.<KB 2000-06-29/32, art. 9, 089; Inwerkingtreding : 01-08-2000> Kan van het genot van de uitkeringen uitgesloten worden gedurende (ten minste 27 weken en ten hoogste 52 weken), de werkloze die gebruik maakt van : <KB 2006-08-22/41, art. 2, 155; Inwerkingtreding : 01-10-2006>
1° onjuiste stukken teneinde te kwader trouw uitkeringen te verkrijgen waarop hij geen recht heeft;
2° een vals stempelmerk.
[1 Kan van het genot van de uitkeringen uitgesloten worden gedurende ten minste 27 weken en ten hoogste 52 weken, de werkloze die gebruik maakt van onjuiste stukken ten einde te kwader trouw een onverschuldigd voordeel te bekomen met betrekking tot de toepassing van de werkloosheidsreglementering.]1
Bij herhaling verliest hij het recht op uitkeringen. De uitsluiting houdt eerst op wanneer de werkloze opnieuw voldoet aan de toelaatbaarheidsvoorwaarden gesteld door de [2 artikelen 30 en 33]2.
[2 Voor de toepassing van het derde lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen die voorafgaan aan de gebeurtenis die tot de toepassing van het derde lid aanleiding gaf.]2
----------
(1)<KB 2014-12-30/06, art. 18, 235; Inwerkingtreding : 01-01-2015>
(2)<W 2025-07-18/06, art. 187, 329; Inwerkingtreding : 01-03-2026>
```

### rva-infosheet-e21-construction-economic-causes p-e1e67b290fd183d736c0c1eb (context by lk-6ec62b8b-e485-48d7-a67c-381f7213c1a6)

```text
Controlekaart tijdelijke werkloosheid
```

### rva-infosheet-e21-construction-economic-causes p-c080ddadf45495fa2db3c1dd (cited by lk-6ec62b8b-e485-48d7-a67c-381f7213c1a6)

```text
Principe
Vanaf 01.01.2025 moet de werknemer de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch invullen.
Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen.
Vanaf de eerste werkloosheidsdag moet de werknemer de elektronische controlekaart eC3.2 invullen volgens de instructies vermeld in de legende. Zo moet de arbeider o.a. (vóór de aanvang van de arbeid) alle arbeidsprestaties vermelden die hij verricht voor zichzelf of voor een derde, alsook de ziektedagen, de vakantiedagen en de niet-gepresteerde dagen gedekt door loon.
Op het einde van de maand moet de arbeider de elektronische controlekaart eC3.2 versturen naar zijn uitbetalingsinstelling (HVW,SYNOVA, ACV, ABVV) en de verzending bevestigen.
Voor meer uitleg over de elektronische controlekaart, zie het infoblad E74 (“De elektronische controlekaart eC3.2”).
```

### rva-infosheet-e21-construction-economic-causes p-150d33eee4dc47899d586650 (context by lk-6ec62b8b-e485-48d7-a67c-381f7213c1a6)

```text
Uitzondering
In de volgende twee situaties kunt u nog verder papieren controlekaarten C3.2A afleveren aan de werknemers:
Indien u gebruik maakt van de overgangsregeling, zoals uitgelegd in het infoblad E2/T2 - Overgangsregeling, kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren.
Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u voor onbepaalde duur verder papieren controlekaarten C3.2A overhandigen aan de werknemers. Indien u een maatwerkbedrijf bent en verder gebruik maakt van de papieren controlekaart C3.2A, kunt u voor uw doelgroepwerknemers aan de RVA een afwijking vragen op de reglementaire procedure voor het bijhouden van de papieren controlekaart C3.2A-tijdelijke werkloosheid. U kunt deze afwijking aanvragen door gebruik te maken van het formulier Aanvraag-Afwijking-C3.2A-Maatwerkbedrijf.
```

### unemployment-royal-decree-1991 p-b5bba7cf68e41e6eaae4606b (cited by lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Art. 138bis.[1 § 1. De werkgever, zijn aangestelde of lasthebber moet op de wijze en binnen de voorwaarden bepaald door de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid, de gegevens, vermeld op de documenten bedoeld in [4 artikel 137, § § 1 en 2]4, en op de prestatiestaat bedoeld in artikel 163, derde lid, door middel van een elektronische techniek overmaken.
De verplichting voorzien in het eerste lid geldt evenwel niet voor :
1° [4 ...]4
2° het "werkloosheidsbewijs" bedoeld in artikel 137, § 1, eerste lid, 1°;
3° het "arbeidsbewijs" bedoeld in artikel 137, § 2, 2°;
[3 4° het loonboek bedoeld in artikel 137, § 1, eerste lid, 6°.]3
In toepassing van artikel 4, § 2, vierde lid, van de voormelde wet van 24 februari 2003 bezorgt de werkgever, zijn aangestelde of lasthebber onmiddellijk aan de sociaal verzekerde een afschrift van de in het eerste lid bedoelde elektronische mededelingen. Dit afschrift is in een voor de sociaal verzekerde begrijpelijke taal opgesteld.
§ 2. De werkloze kan, op de wijze en binnen de voorwaarden bepaald door de in § 1 vermelde wet van 24 februari 2003 en door artikel 138, eerste lid, 4°, de stukken bedoeld in artikel 138, eerste lid, 1° en 2°, en die uitsluitend een persoonlijke verklaring van de werkloze bevatten, door middel van een elektronische techniek overmaken.
De toepassing van de elektronische techniek stelt de werkloze niet vrij van de eventuele verplichting om bijkomende papieren verantwoordingsstukken in te dienen.]1
----------
(1)<KB 2017-01-20/13, art. 2, 258; Inwerkingtreding : 08-02-2017>
(2)<KB 2017-10-22/06, art. 3, 271; Inwerkingtreding : 18-04-2017>
(3)<KB 2019-05-02/16, art. 3, 285; Inwerkingtreding : 01-05-2018>
(4)<KB 2024-07-09/07, art. 4, 326; Inwerkingtreding : 01-01-2025>
Afdeling 2. - Toezicht.
```

### unemployment-royal-decree-1991 p-557ab57ebb49a58375857ce3 (context by lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Art. 139.Het werkloosheidsbureau kan alle verklaringen en stukken, door de werkloze ingediend, nazien.
Het kan alle nodige onderzoekingen en navorsingen doen, inzonderheid bij de gemeentebesturen en bij de werkgevers.
Het kan ook op elk ogenblik nagaan of de werknemer voldoet aan alle vereisten om op uitkering aanspraak te maken.
[1 De onderzoekingen die aanleiding geven tot het uitoefenen van de bevoegdheden voorzien door het Sociaal Strafwetboek kunnen alleen worden verricht door de ambtenaren aangewezen krachtens het koninklijk besluit van 9 juli 1990 tot aanwijzing van de ambtenaren belast met het toezicht op de naleving van de wetgeving betreffende de toekenning van werkloosheidsuitkeringen en de daarmee gelijkgestelde uitkeringen en overeenkomstig de bepalingen van het Sociaal Strafwetboek.]1
----------
(1)<W 2025-07-18/06, art. 184, 329; Inwerkingtreding : 01-03-2026>
```

### rva-infoblad-e29-construction-bad-weather p-ba5839325e790f008a2bc06b (context by lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Formaliteiten
```

### rva-infoblad-e29-construction-bad-weather p-ef02f57890546e6dcefb4705 (cited by lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Welke formaliteiten moet u vervullen?
Vanaf het begin van de werkloosheid moet voor elke werknemer maandelijks de eerste effectieve dag van werkloosheid door slecht weer worden meegedeeld.
Als de werknemer een uitkeringsaanvraag moet indienen, moet u een ASR scenario 2 invoeren.
Na het einde van elke maand moet u een ASR scenario 5 invoeren.
```

### rva-infoblad-e29-construction-bad-weather p-7b8aa990b25ee391b40ffc84 (context by lk-7185aca2-ee13-4646-99b3-a0a22dd653ab)

```text
Wie voert de formaliteiten uit?
U of uw sociaal secretariaat (als uw mandataris).
Als u uitzendkrachten tewerkstelt, worden bepaalde formaliteiten altijd uitgevoerd door het uitzendkantoor, namelijk:
de mededelingen van de eerste effectieve werkloosheidsdag aan de RVA. Daarin moet staan dat ze worden verstuurd voor uitzendkrachten-arbeiders en ze moeten de naam en het KBO-nummer van uw onderneming bevatten;
de aangiften sociaal risico, scenario's 2 en 5. Ook daarin moet het KBO-nummer van uw onderneming staan.
Indien nodig levert u of het uitzendkantoor ook de papieren controlekaart C3.2A af.
Hieronder vindt u meer uitleg over de verschillende formaliteiten:
```

