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
  "seconds": 9.5,
  "detail": "run by the remote factory executor at 0d72445ec9309e56d77350f30ae9a7ed4b09ed03"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 0d72445ec9309e56d77350f30ae9a7ed4b09ed03"
 }
]
```

## lk-1304f507-8dac-4801-93ef-e01956c58dd0

- inputSha256: `4eb7486cb82497b2e896344c5d1d959c4366df6d2cdc7634a70f493d55fe01a3`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-6477e2a43209710a6092a647 (context), civil-code-book-7-act-2026/p-dae21a6032876b4d0bbc7922 (cited), civil-code-book-7-act-2026/p-4895c52d1f0b3955bd301a8c (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1304f507-8dac-4801-93ef-e01956c58dd0","kind":"financial","title":"Book 7 remunerated services payment and included costs","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-dae21a6032876b4d0bbc7922","quote":"Bij een dienstencontract onder bezwarende titel moet de opdrachtgever de prijs op het tijdstip en de plaats van de levering van de afgewerkte opdracht betalen."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-dae21a6032876b4d0bbc7922","quote":"De prijs wordt vermoed de kosten te omvatten voor de uitvoering van de opdracht, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Client under a services contract for consideration.","evidenceIds":["e1"]},"action":{"text":"Article 7.4.7 provides for payment at the time and place of delivery of the completed assignment. Price is presumed to include execution costs, including custody of entrusted property.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-f4a1c17a236e8822a159cc4eeaa6481c. Act of 22 July 2026, NUMAC 2026005775. General Book 7 commencement 1 September 2027, subject to articles 49 and 50; verify authentic current text and transitional facts.","General supplementary-law default; verify contractual instalments, applicable mandatory law, and special construction and late-payment provisions.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-145898ea-629c-4368-b0c0-7ba52fdaf3e3

- inputSha256: `caf5c5407d1f98b4c8fb34e81e8f95929a3a6b97e3b6e194be2e117adba497de`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-6477e2a43209710a6092a647 (context), civil-code-book-7-act-2026/p-dae21a6032876b4d0bbc7922 (cited), civil-code-book-7-act-2026/p-4895c52d1f0b3955bd301a8c (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-145898ea-629c-4368-b0c0-7ba52fdaf3e3","kind":"financial","title":"Book 7 gratuitous services expenses and losses","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-dae21a6032876b4d0bbc7922","quote":"Bij een dienstencontract ten kosteloze titel, vergoedt de opdrachtgever aan de opdrachtnemer de uitgaven en kosten die de opdrachtnemer voor de uitvoering van de opdracht heeft gemaakt, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-dae21a6032876b4d0bbc7922","quote":"De opdrachtgever vergoedt de opdrachtnemer ook voor de verliezen die de opdrachtnemer door de uitvoering van de opdracht lijdt, voor zover zij niet voortvloeien uit de onvoorzichtigheid van de opdrachtnemer."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Client under a gratuitous services contract.","evidenceIds":["e1"]},"action":{"text":"Article 7.4.7 requires reimbursement of execution expenses and costs including custody and execution-related losses not resulting from the provider's imprudence.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Losses resulting from the service provider's imprudence are excluded from this reimbursement rule.","evidenceIds":["e2"]}],"limitations":["Research package rq-f4a1c17a236e8822a159cc4eeaa6481c. Act of 22 July 2026, NUMAC 2026005775. General Book 7 commencement 1 September 2027, subject to articles 49 and 50; verify authentic current text and transitional facts.","Gratuitous status does not establish that all expenses are recoverable; verify scope and underlying facts.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3d215e39-0f10-40df-af6a-9c13d01216db

- inputSha256: `d5e02febdb878cc24014b21fb28e2f4a5a8c912708649127351a09e5f960b266`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-08a4d86b6805754460f6547b (context), civil-code-book-7-act-2026/p-ae28f09f9c092764f4d99208 (cited), civil-code-book-7-act-2026/p-d7076d4597fb8851795b161f (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d215e39-0f10-40df-af6a-9c13d01216db","kind":"reference","title":"Book 7: settlement of civil claim does not prevent criminal proceedings","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-ae28f09f9c092764f4d99208","quote":"Een dading kan worden gesloten over de burgerlijke vordering die uit een misdrijf ontstaat. In dat geval verhindert zij het instellen van de strafvordering niet."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Parties settling a civil claim arising from an offence.","evidenceIds":["e1"]},"action":{"text":"May settle the civil claim; the settlement does not prevent institution of criminal proceedings.","evidenceIds":["e1"]},"limitations":["Archived Book 7 enactment; check commencement and transitional articles, applicable contractual regime, mandatory exceptions and current amendments before applying. This does not establish present applicability.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e2"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-89538ccb-d10c-4c98-9af7-4a43e0734165

- inputSha256: `9bc1ebba9c4447f8d1ec17a269406ae3072496c203d5b8ceee010a6d55906b8d`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-08a4d86b6805754460f6547b (context), civil-code-book-7-act-2026/p-ae28f09f9c092764f4d99208 (cited), civil-code-book-7-act-2026/p-d7076d4597fb8851795b161f (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89538ccb-d10c-4c98-9af7-4a43e0734165","kind":"reference","title":"Book 7: scope and lawful subject of settlement agreements","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-ae28f09f9c092764f4d99208","quote":"De partijen kunnen een dading sluiten over elk geschil van vermogensrechtelijke aard, en ook over elk geschil van niet-vermogensrechtelijke aard voor zover dit betrekking heeft op rechten waarover zij kunnen beschikken."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-ae28f09f9c092764f4d99208","quote":"In ieder geval moeten het voorwerp en de oorzaak van de dading geoorloofd zijn overeenkomstig de artikelen 5.51 en 5.56."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Parties negotiating settlement of a dispute.","evidenceIds":["e1"]},"action":{"text":"May settle patrimonial disputes and non-patrimonial disputes over disposable rights.","evidenceIds":["e1"]},"conditions":[{"text":"Subject and cause of settlement must be lawful under articles 5.51 and 5.56.","evidenceIds":["e2"]}],"limitations":["Archived Book 7 enactment; check commencement and transitional articles, applicable contractual regime, mandatory exceptions and current amendments before applying. This does not establish present applicability.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5fcdab4b-d78d-4c58-b2f4-7291c08e087e

- inputSha256: `8ed1b4a7525acd95b794e7eda2f28ffc3445a14e138cd6e024204d93b0a1cfdb`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-e7256d8f351ad417f7d25859 (context), civil-code-book-7-act-2026/p-4500c3a2c4dc928fe15e3a43 (cited), civil-code-book-7-act-2026/p-404ab805486f278249b6f02d (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5fcdab4b-d78d-4c58-b2f4-7291c08e087e","kind":"obligation","title":"Book 7: strict interpretation of settled dispute and waiver","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-4500c3a2c4dc928fe15e3a43","quote":"Het geschil begrepen in de dading, en de afstand van recht die hieruit voortvloeit, moeten strikt worden uitgelegd."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Parties and persons interpreting the settlement.","evidenceIds":["e1"]},"action":{"text":"Interpret the settled dispute and resulting waiver of rights strictly.","evidenceIds":["e1"]},"limitations":["Archived Book 7 enactment; check commencement and transitional articles, applicable contractual regime, mandatory exceptions and current amendments before applying. This does not establish present applicability.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e2"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c2893cd9-dc89-4fc6-9344-1278f41ee3bc

- inputSha256: `713398601dd334a76e30e3849361dd81872e16e029565d4a991b049ee1366b10`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-404ab805486f278249b6f02d (context), civil-code-book-7-act-2026/p-3e0b1cbc6f6c2cbf470b0069 (cited), civil-code-book-7-act-2026/p-635eba51d4c740418be4a517 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2893cd9-dc89-4fc6-9344-1278f41ee3bc","kind":"prohibition","title":"Book 7: settlement dissolution and price reduction by notification","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-3e0b1cbc6f6c2cbf470b0069","quote":"In afwijking van artikel 5.93 kan de dading niet worden ontbonden door schriftelijke kennisgeving, onverminderd de mogelijkheid om een ontbindend beding in werking te stellen in de zin van artikel 5.92."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-3e0b1cbc6f6c2cbf470b0069","quote":"In afwijking van artikel 5.97, tweede lid, is bij een dading de prijsvermindering door kennisgeving onmogelijk."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Parties to a settlement agreement.","evidenceIds":["e1"]},"action":{"text":"Dissolution by written notification and price reduction by notification are excluded.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Possibility of triggering a resolutory clause under article 5.92 remains.","evidenceIds":["e1"]}],"limitations":["Archived Book 7 enactment; check commencement and transitional articles, applicable contractual regime, mandatory exceptions and current amendments before applying. This does not establish present applicability.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-61ecc235-7088-42b1-831c-436f5138a34f

- inputSha256: `1ba6351679ab2d4144f2ea80d0cd978bb76319a343840f440bba6d14acf79122`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-27598813d5bf32fcd71fcd68 (context), economic-law-code-2013/p-098d024696723d298aad7a76 (cited), economic-law-code-2013/p-27ceb1588b732a9e8f9eae5e (cited), economic-law-code-2013/p-1efe7094e9cea2b38e9d4ca1 (context), economic-law-code-2013/p-44f22471414006c03df69cd9 (cited), economic-law-code-2013/p-2782542af267046fd61f838d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61ecc235-7088-42b1-831c-436f5138a34f","kind":"definition","title":"Code of Economic Law art. I.1, 1°-2°: “enterprise” covers every self-employed natural person, every legal person and other organisations without legal personality (with exclusions); a “consumer” is a natural person acting outside a trade or profession","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(a) iedere natuurlijke persoon die zelfstandig een beroepsactiviteit uitoefent;"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(b) iedere rechtspersoon;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) iedere andere organisatie zonder rechtspersoonlijkheid."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"iedere publiekrechtelijke rechtspersoon die geen goederen of diensten aanbiedt op een markt;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"consument : iedere natuurlijke persoon die handelt voor doeleinden die buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit vallen;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"Behoudens andersluidende bepaling"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) de Federale Staat, de gewesten, de gemeenschappen, de provincies, de hulpverleningszones, de prezones, de Brusselse Agglomeratie, de gemeenten"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-44f22471414006c03df69cd9","quote":"<W 2018-04-15/14, art. 36, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Parties classified under the Code of Economic Law and laws referring to it (for example Civil Code Book 8 art. 8.11).","evidenceIds":["e7"]},"action":{"text":"An enterprise is any self-employed natural person, any legal person and any other organisation without legal personality; a consumer is any natural person acting for purposes outside his trade, business, craft or profession.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"Not enterprises, unless provided otherwise: organisations without legal personality that do not distribute profits, public-law legal persons that offer no goods or services on a market, and the listed public authorities (State, regions, communities, provinces, municipalities, public social welfare centres and others).","evidenceIds":["e4","e5","e8","e9"]}],"limitations":["Research package rq-3e7e017257813eb61ea0117ffb9a90ef.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Several books of the Code use their own enterprise definitions (for example art. I.4/1 and art. I.20, 7°: any natural or legal person pursuing an economic purpose on a lasting basis); the general definition applies only “unless otherwise provided”.","For Flie: customer records could distinguish business customers (enterprises) from consumers because evidence (art. 8.9 / 8.11 Book 8) and consumer-protection rules differ; no such field is claimed to exist.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e10","e11"],"note":"Start of the general application of this wording. Justel shows 1 May 2018 for Art. I.1 (art. 35 of the Act of 15 April 2018) and 1 November 2018 for the neighbouring definitions changed by the same Act. According to its art. 260, read by the reviewer in the text adopted by the Chamber (DOC 54 2828/010) and not archived here, the new definition applied from 1 May 2018 only for Book XX (insolvency) and from 1 November 2018 for everything else. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c86937ce-7bd4-49d3-8f74-19bfe0d1ea6f

- inputSha256: `b05f2f06efe1faf58d0234cfc78d5a70020936d68b8b1ca97f26c3f0e23f0f27`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-8f5663dcacfda175572be72c (context), flemish-central-heating-maintenance-decree-2006-12-08/p-9bc491fdfcd3750e8e8d9e04 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-d0da2218c25d2ce23163c9be (context), flemish-central-heating-maintenance-decree-2006-12-08/p-a2067287e0999c06e9f27028 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-3642298554dd4c81331c71e9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c86937ce-7bd4-49d3-8f74-19bfe0d1ea6f","kind":"deadline","title":"Central heating appliances decree, art. 10, § 2: if the cleaning or combustion certificate after maintenance shows that the appliance is not in good and safe working order, or that the flue, boiler room or appliance needs repair, the user and the owner put it right within three months of the certificate date and prove it with a new certificate showing the defect was remedied and containing the results of a new combustion check","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-9bc491fdfcd3750e8e8d9e04","versionStart":"2014-10-04","quote":"§2. Als na de onderhoudsbeurt uit het reinigings- en/of verbrandingsattest blijkt dat het centrale stooktoestel niet in goede en veilige staat van werking verkeert, of dat herstellingen aan het rookgasafvoerkanaal, het stooklokaal of het centrale stooktoestel noodzakelijk zijn,"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-9bc491fdfcd3750e8e8d9e04","versionStart":"2014-10-04","quote":"dan hebben de gebruiker en de eigenaar de plicht om het rookgasafvoerkanaal, het stooklokaal of het centrale stooktoestel binnen de drie maanden na de datum van het reinigings- en/of verbrandingsattest in orde te brengen en om hiervan het bewijs te leveren."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-9bc491fdfcd3750e8e8d9e04","versionStart":"2014-10-04","quote":"Dit bewijs bestaat uit een nieuw attest waaruit minstens blijkt dat deze tekortkoming verholpen werd en dat de meetresultaten van een nieuwe verbrandingscontrole bevat."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3642298554dd4c81331c71e9","versionStart":"2014-10-04","quote":"ART. 10. (vanaf 2014-10-04)"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3642298554dd4c81331c71e9","versionStart":"2014-10-04","quote":"Wegwerken van tekortkomingen"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3642298554dd4c81331c71e9","versionStart":"2014-10-04","quote":"ART. 10. (vanaf 2014-10-04)"}],"actor":{"text":"The user and the owner of the central heating appliance.","evidenceIds":["e2"]},"action":{"text":"Put the flue, boiler room or appliance in order and provide proof in the form of a new certificate that shows at least that the defect was remedied and contains the measurement results of a new combustion check.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The cleaning and/or combustion certificate after maintenance shows the appliance is not in good and safe working order, or that repairs to the flue, boiler room or appliance are needed.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Within three months of the date of the cleaning and/or combustion certificate. Art. 10 in this wording since 4 October 2014.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Three months from the certificate date.","evidenceIds":["e2"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 10 from 4 October 2014. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Unlike art. 10, § 1 for a new appliance, § 2 does not say the appliance may not be used during the three months; whether use is allowed in the meantime, and any duty under other rules (for example gas-safety rules) to shut down a dangerous appliance immediately, is not decided here.","The duty is the customer's; for a heating company it suggests a follow-up visit with a new combustion check within three months, which Flie may propose as a reminder but must not present as a legal deadline met or missed.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e6"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 10. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4c47150d-5b2b-4beb-81f8-9bb92382c167

- inputSha256: `7c1ff3eda7b9c4303c90c4cef8571dac53d2f0558d6c7f7ea5296fb02a742dc7`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-40be6e32ad6337c525edbb48 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-8fdf11959904b5656742556a (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-4230d515c02692df60ecbff4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-43c6bb433f894529855e947d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-48a8f77c2be670e3172fad99 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-6e7c86649098153e1c1f8e06 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ad58c1b1539a112debaa0b2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c47150d-5b2b-4beb-81f8-9bb92382c167","kind":"obligation","title":"Central heating appliances decree, art. 11 (from 1 July 2024): the owner keeps the inspection report or a duplicate with the appliance as long as it is used unchanged; user and owner keep at least the duplicates of the cleaning and combustion certificates of the last two maintenance visits; the user gives a duplicate to the owner and the owner gives a duplicate of reports and certificates to a user; all are shown to the supervisor on simple request","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-40be6e32ad6337c525edbb48","versionStart":"2024-07-01","quote":"ART. 11. (vanaf 2024-07-01)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-8fdf11959904b5656742556a","versionStart":"2024-07-01","quote":"§ 1. De eigenaar van een centraal stooktoestel zorgt ervoor dat het keuringsrapport of een duplicaat daarvan bij het toestel blijft zolang dat ongewijzigd in gebruik is."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-4230d515c02692df60ecbff4","versionStart":"2024-07-01","quote":"§ 2. De gebruiker en eigenaar houden minstens de duplicaten van het reinigings- en verbrandingsattest van de laatste twee onderhoudsbeurten bij. De gebruiker bezorgt een duplicaat van het reinigings- en verbrandingsattest aan de eigenaar."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-48a8f77c2be670e3172fad99","versionStart":"2024-07-01","quote":"§ 4. De attesten en rapporten, bedoeld in § 1 en § 2, worden ter beschikking gehouden van de toezichthouder en voorgelegd op eenvoudig verzoek."},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-6e7c86649098153e1c1f8e06","versionStart":"2024-07-01","quote":"§ 5. De eigenaar van het toestel bezorgt een duplicaat van de attesten en rapporten, bedoeld in § 1 en § 2 aan een gebruiker."},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-40be6e32ad6337c525edbb48","versionStart":"2024-07-01","quote":"Ter beschikking houden van attesten en rapporten"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-40be6e32ad6337c525edbb48","versionStart":"2024-07-01","quote":"ART. 11. (vanaf 2024-07-01)"}],"actor":{"text":"The owner and the user of a central heating appliance.","evidenceIds":["e2","e3"]},"action":{"text":"Keep the inspection report (or a duplicate) with the appliance while it is used unchanged, and keep at least the duplicates of the cleaning and combustion certificates of the last two maintenance visits; exchange duplicates between user and owner; make them available to the supervisor and show them on simple request.","evidenceIds":["e2","e3","e4","e5","e6"]},"timing":[{"text":"The inspection report stays with the appliance as long as it is used unchanged; the certificates of the last two maintenance visits are kept. Art. 11 in this wording since 1 July 2024.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"At least the certificates of the last two maintenance visits.","evidenceIds":["e3"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 11 from 1 July 2024. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Art. 11, § 3 appears as '...'. These are the customer's duties; an installer's portal that stores certificates for customers would support them but does not discharge them.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 11. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a

- inputSha256: `9c31ad0bd0f5a109e219ee8a91c86d0cb6bac25cce7c7ed3b13a892c05e1b9ae`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-59e20135c7215adfdd4f05ba (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-403eed89bc5d4059435b4392 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-b19cf23e724632c16637e503 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-f2d204e1f0b70367db2d72e9 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e2411e7969d69f2c274a99f4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-65e7c95e296ffef41dc4b3a8 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a","kind":"obligation","title":"Central heating appliances decree, art. 12, §§ 1-4: the first-use inspection covers good and safe working order with the control tests, the general state (including burner-boiler connection), the flue and its suitability, presence of user and maintenance instructions, and boiler-room ventilation and combustion-air supply; new liquid and gas appliances have flue-gas measuring openings; the technician, recognised for the fuel concerned (§ 4), ends with a combustion check","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-403eed89bc5d4059435b4392","versionStart":"2019-10-01","quote":"§ 1. De keuring van een nieuw centraal stooktoestel, bedoeld in art. 7, bestaat uit :"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-403eed89bc5d4059435b4392","versionStart":"2019-10-01","quote":"1° het onderzoek van de goede en veilige staat van werking van het stooktoestel, met inbegrip van de controleproeven omtrent de goede staat van werking;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-403eed89bc5d4059435b4392","versionStart":"2019-10-01","quote":"2° het onderzoek van de algemene staat van het centrale stooktoestel, inzonderheid de goede verbinding tussen de brander en de centrale stookketel indien van toepassing;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-403eed89bc5d4059435b4392","versionStart":"2019-10-01","quote":"3° de controle van het rookgasafvoerkanaal, met inbegrip van de goede werking ervan, en het onderzoek naar de geschiktheid van het rookgasafvoerkanaal voor het stooktoestel waarmee het verbonden is;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-403eed89bc5d4059435b4392","versionStart":"2019-10-01","quote":"4° de controle op de aanwezigheid van de gebruikers- en onderhoudsinstructies;"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-403eed89bc5d4059435b4392","versionStart":"2019-10-01","quote":"5° het controleren van de verluchting van het stooklokaal en de aanvoer van verbrandingslucht."},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-403eed89bc5d4059435b4392","versionStart":"2019-10-01","quote":"De technicus voert de controleproeven omtrent de goede staat van werking, opgenomen in hoofdstuk I van bijlage I bij dit besluit uit volgens de instructies van de fabrikant, met apparatuur die minstens voldoet aan de technische specificaties, opgenomen in hoofdstuk II van bijlage I bij dit besluit, en daarbij rekening houdend met de voorschriften van hoofdstuk I van bijlage I bij dit besluit."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b19cf23e724632c16637e503","versionStart":"2019-10-01","quote":"§ 2. Een nieuw centraal stooktoestel, gevoed met vloeibare of gasvormige brandstof, moet voorzien zijn van meetopeningen aan rookgaszijde voor het uitvoeren van de controleproeven omtrent de goede staat van werking."},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-f2d204e1f0b70367db2d72e9","versionStart":"2019-10-01","quote":"§ 3. De technicus voert na de uitvoering van de keuring een verbrandingscontrole uit als vermeld in artikel 13."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-59e20135c7215adfdd4f05ba","versionStart":"2019-10-01","quote":"ART. 12. (vanaf 2019-10-01)"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e2411e7969d69f2c274a99f4","versionStart":"2019-10-01","quote":"De persoon die belast is met het uitvoeren van de keuring voor eerste ingebruikname van een nieuw centraal stooktoestel beschikt over een erkenning als :"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e2411e7969d69f2c274a99f4","versionStart":"2019-10-01","quote":"1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;"},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e2411e7969d69f2c274a99f4","versionStart":"2019-10-01","quote":"2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof."},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-59e20135c7215adfdd4f05ba","versionStart":"2019-10-01","quote":"ART. 12. (vanaf 2019-10-01)"}],"actor":{"text":"The technician carrying out the first-use inspection of a new central heating appliance, who holds a recognition as gas technician for a gas-fired appliance or as liquid-fuel technician for a liquid-fuel appliance (art. 12, § 4).","evidenceIds":["e7","e9","e11","e12","e13"]},"action":{"text":"Examines good and safe working order including the control tests, the general state including the burner-boiler connection, the flue (operation and suitability for the appliance), the presence of the user and maintenance instructions, and boiler-room ventilation and combustion-air supply; performs the control tests per annex I with conforming equipment and the manufacturer's instructions; then performs a combustion check as in art. 13. Separately, art. 12, § 2 requires a new liquid- or gas-fired appliance itself to have flue-gas-side measuring openings for the control tests.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e9","e8"]},"timing":[{"text":"In this wording since 1 October 2019.","evidenceIds":["e10"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 12 from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The model inspection report (annex III, model III) is not reproduced in the archived text; its fields were not read.","LR5 improvement 2026-12-11: the measuring-openings requirement of art. 12, § 2, a requirement on the appliance rather than a condition of the inspection, moved from the conditions to the action; the recognition the inspecting technician must hold under art. 12, § 4 added to the actor (e11 to e13).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e14"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 12. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d2c3ccf-6b01-49ee-8485-9a00e68e651c

- inputSha256: `f86cf4ec3d0aad818c68f6cd11b9ecbed329578fd4fe44ce930f1467b4cf4020`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-e2411e7969d69f2c274a99f4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-65e7c95e296ffef41dc4b3a8 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-59e20135c7215adfdd4f05ba (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-403eed89bc5d4059435b4392 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d2c3ccf-6b01-49ee-8485-9a00e68e651c","kind":"obligation","title":"Central heating appliances decree, art. 12, § 5: when a heating appliance is placed or replaced, the ventilation system of the room where it is placed must meet the applicable standards NBN B 61-001, NBN B 61-002, NBN D 51-003, NBN D 51-004 and NBN D 51-006","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-216254c2b17d185f574fd3a6","versionStart":"2019-10-01","quote":"§ 5. Bij de plaatsing of de vervanging van een stooktoestel moet het ventilatiesysteem in het lokaal waar dit stooktoestel geplaatst wordt, voldoen aan de van toepassing zijnde normen NBN B 61-001, NBN B 61-002, NBN D 51-003, NBN D 51-004 en NBN D 51-006."},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-59e20135c7215adfdd4f05ba","versionStart":"2019-10-01","quote":"ART. 12. (vanaf 2019-10-01)"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-59e20135c7215adfdd4f05ba","versionStart":"2019-10-01","quote":"Keuring vóór eerste ingebruikname van een nieuw centraal stooktoestel"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-59e20135c7215adfdd4f05ba","versionStart":"2019-10-01","quote":"ART. 12. (vanaf 2019-10-01)"}],"actor":{"text":"Whoever places or replaces a heating appliance (in practice the installer and the owner); the text names no actor.","evidenceIds":["e1"]},"action":{"text":"Ensures that the ventilation system of the room where the appliance is placed meets the applicable standards NBN B 61-001, NBN B 61-002, NBN D 51-003, NBN D 51-004 and NBN D 51-006.","evidenceIds":["e1"]},"conditions":[{"text":"On placement or replacement of a heating appliance; the paragraph sits in the article on the first-use inspection.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"In this wording since 1 October 2019.","evidenceIds":["e2"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 12 from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The NBN standards are not archived and were not read; which of them is 'applicable' depends on fuel and appliance type. Their editions and whether a later edition replaces one were not checked.","The provision names no responsible person; whether it binds the installer, the owner or both is not decided here.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 12. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275

- inputSha256: `8b0d5c3754e6595a2c46872be65b5cc187f9efc4cd9bb1e124bc8b459817788f`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ce8d7856126ffff1431b59b0 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-c2c253d8e660cc2b3a493dfd (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e7c3b8ad68492e012d6b0283 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275","kind":"obligation","title":"Central heating appliances decree, annex I, chapter I (from 1 October 2019): control tests on liquid and gas appliances are done at every periodic maintenance, after every intervention on the combustion part and before first use; they measure at least O2, CO2, CO and flue-gas temperature (plus smoke index for liquid fuel, determined first), with an initial series on arrival and a final series at the end (more series for boilers of 1 MW or more), separately per stage for multi-stage burners with one combustion certificate per stage; measuring openings are closed afterwards","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"De controleproeven omtrent de goede staat van werking van centrale stooktoestellen, gevoed met vloeibare brandstof, en van centrale stooktoestellen, gevoed met gasvormige brandstof, worden uitgevoerd:"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"1° tijdens elke periodieke onderhoudsbeurt;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"2° na elke interventie aan het verbrandingsgedeelte van het centrale stooktoestel;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"3° vóór de ingebruikname van een nieuw centraal stooktoestel, als onderdeel van de keuring."},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"a) de bepaling van de rookindex van de rookgassen;"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"a) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"c) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"Er worden minstens twee meetreeksen uitgevoerd : een initiële meetreeks en een eindmeetreeks."},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"1° Initiële meetreeks : Bij aankomst stelt de erkende technicus het stooktoestel in werking, en meet de verschillende parameters nog voor enige onderhouds- of vervangingsactiviteit heeft plaatsgevonden."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"b) voor \"alles of weinig\"-branders (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen en een meetreeks bij minimaal gebruiksvermogen;"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"Bij meertrapsbranders worden de hierboven bedoelde initiële meetreeks en eindmeetreeks uitgevoerd voor elke trap afzonderlijk. Per trap wordt een corresponderend verbrandingsattest opgemaakt."},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"Bij het beëindigen van de controlemetingen worden de meetopeningen vakkundig afgesloten."},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"De rookindex wordt bepaald voor enige andere parameter. Indien de technicus het stooktoestel niet zodanig geregeld krijgt dat aan de voorwaarde van de maximale toegelaten rookindex wordt voldaan, dan hoeven de overige parameters niet verder bepaald te worden. Het centrale stooktoestel wordt dan geacht niet in goede staat van werking te zijn."},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"Het stooktoestel wordt al dan niet in goede staat van werking verklaard op basis van de resultaten van de eindmeetreeks."},{"id":"e15","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"Het verbrandingsattest vermeldt de waarden, gemeten met het elektronische rookgasanalysetoestel. De afdruk van het toestel wordt opgenomen in de daarvoor bestemde ruimte."},{"id":"e16","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"BIJLAGE I (vanaf 2019-10-01)"},{"id":"e17","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"c) voor branders met een door de gebruiker regelbaar gebruiksvermogen (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen, een meetreeks bij minimaal gebruiksvermogen, en drie meetreeksen bij tussenliggend gebruiksvermogen, respectievelijk op 75%, 50% en 25% van het regelbereik."},{"id":"e18","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen."},{"id":"e19","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-910ae0620e37d8bb5f03dc27","versionStart":"2019-10-01","quote":"ART. 13. (vanaf 2019-10-01)"}],"actor":{"text":"The recognised technician carrying out control tests on a liquid- or gas-fired central heating appliance.","evidenceIds":["e1","e9"]},"action":{"text":"Performs the control tests, measuring at least oxygen, carbon dioxide, carbon monoxide and flue-gas temperature (and for liquid fuel first the smoke index), with an initial measurement series on arrival before any work and a final series at the end; declares good working order on the final series; records the electronic analyser values and printout on the combustion certificate; closes the measuring openings properly.","evidenceIds":["e5","e6","e7","e8","e9","e12","e13","e14","e15"]},"conditions":[{"text":"At every periodic maintenance, after every intervention on the combustion part, and before first use of a new appliance as part of the inspection.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Boilers of 1 MW or more with high/low burners: a series at maximum and minimum output; with user-modulated burners also at 75 %, 50 % and 25 % of the range.","evidenceIds":["e10","e17"]},{"text":"Multi-stage burners: initial and final series for each stage and one combustion certificate per stage.","evidenceIds":["e11"]}],"exceptions":[{"text":"Liquid fuel: if the technician cannot meet the maximum smoke index, the other parameters need not be determined and the appliance is deemed not in good working order.","evidenceIds":["e13"]},{"text":"Where the decree allows it, the control tests may lapse for some existing gas-fired appliances: under art. 32, § 2 (lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb), for a gas-fired appliance first used before 1 June 2007 without a measuring opening that can technically be made, the technician gives detailed reasons and the tests lapse.","evidenceIds":["e18"]}],"timing":[{"text":"Annex I in this wording since 1 October 2019.","evidenceIds":["e16"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: annex I from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Only the main measurement rules are summarised; sampling technique, measuring-point rules for type C appliances and parasitic-air precautions are in the same passages and were not separately proposed.","For Flie, the combustion certificate content (initial and final series, per stage) is the technician's record; Flie may store an image or file of it but must not compute the pass or fail itself.","LR5 improvement 2026-12-11: the lapse of the control tests for some existing gas-fired appliances, stated in annex I, chapter I, point 1 itself (e18), added as an exception with a pointer to art. 32, § 2 in lk-39a4cde7; raised by both reviews and the trial review.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e19"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 13. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad

- inputSha256: `df0e7db1ca2b8dd0bf565474397071d3e3bd1d8fa205f62a04a0e3cc7d68c716`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-ce8d7856126ffff1431b59b0 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-c2c253d8e660cc2b3a493dfd (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-5b1ebba03d7c0f35c00e493f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e7c3b8ad68492e012d6b0283 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad","kind":"obligation","title":"Central heating appliances decree, annex I, chapter II (from 1 October 2019): flue-gas analysers meet NBN EN 50379-1 (table 1), take two temperature sensors and print or transfer unalterable results with date and time; minimum resolution and accuracy per parameter apply; the device is checked and zeroed before each measurement; electronic equipment is checked and calibrated at least every two years by the manufacturer or importer with a sticker and a certificate of good working kept with the device; the technician shows devices and certificate to the supervisor on request","jurisdiction":"BE-VLG","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"De toestellen gebruikt voor het meten van de CO-, O2- en CO2-concentratie in verbrandingsgassen, voor het meten van de temperatuur van de verbrandingsgassen en van de temperatuur van de verbrandingslucht, evenals voor het meten van de onderdruk van de leiding voor de afvoer van verbrandingsgassen voldoen aan de technische eisen van tabel 1 van norm NBN EN 50379-1 voor wat de meting van deze parameters betreft."},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"1° het is mogelijk om gelijktijdig twee temperatuursensoren aan te sluiten zodat bij verwarmingsketels type C tegelijkertijd de temperatuur van de verbrandingsgassen en die van de omgevingslucht gemeten kan worden;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"2° de toestellen kunnen ofwel een afdruk maken waarop de resultaten van de uitgevoerde metingen en de datum en het uur waarop deze uitgevoerd werden, vermeld staan, ofwel deze resultaten doorsturen zonder dat ze gewijzigd kunnen worden naar een informaticaprogramma dat verslagen en attesten kan genereren."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Koolstofmonoxide (CO) | Een koolstofmonoxide-analysator | 1 ppm | ± 20 ppm"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Zuurstof (O2) | Een zuurstofanalysator | 0,1 % | ±0,3 %"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Druk in het rookgasafvoerkanaal | Een drukmeter | 1 Pa | ± 2 Pa"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Vóór elke meting wordt het meettoestel gecontroleerd (goede werking, lekdichtheid) en gekalibreerd (nulpuntinstelling) volgens de voorschriften van de fabrikant. De erkende technicus moet de door hem gebruikte meettoestellen tonen aan de toezichthouder wanneer hem daar om gevraagd wordt."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Elektronische meetapparatuur wordt minstens eenmaal om de twee jaar door de fabrikant of invoerder ervan nagekeken en geijkt. De fabrikant of invoerder bevestigt na controle van het apparaat een klever op de toegangswegen tot het toestel. Op deze klever wordt de datum van de laatste controle en de uiterlijke datum van de eerstvolgende controle genoteerd."},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"De fabrikant of invoerder maakt een zogenaamd attest van goede werking van het toestel op. Dit attest van goede werking bevindt zich steeds bij het desbetreffende apparaat. De erkende technicus moet het attest tonen aan de toezichthouder wanneer hem daar om gevraagd wordt."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"BIJLAGE I (vanaf 2019-10-01)"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Rookgastemperatuur Omgevingstemperatuur | Een thermometer | 1 °C | ± 3 °C"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"De verschillende meettoestellen bevinden zich steeds in goede staat van werking en onderhoud."},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-910ae0620e37d8bb5f03dc27","versionStart":"2019-10-01","quote":"ART. 13. (vanaf 2019-10-01)"}],"actor":{"text":"The recognised technician using measuring equipment for control tests; the manufacturer or importer of electronic measuring equipment.","evidenceIds":["e7","e8"]},"action":{"text":"Uses only measuring devices that meet NBN EN 50379-1 table 1 and the minimum specifications, can take two temperature sensors and print or transfer unalterable results with date and time; keeps them in good working order; checks and zeroes them before each measurement; has electronic equipment checked and calibrated by the manufacturer or importer at least every two years; shows the devices and the certificate of good working to the supervisor on request.","evidenceIds":["e1","e2","e3","e7","e8","e9","e12"]},"conditions":[{"text":"After each check the manufacturer or importer puts a sticker with the date of the last check and the latest date of the next check, and issues a certificate of good working that stays with the device.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Before each measurement (check and zero); at least once every two years (manufacturer or importer check and calibration). Annex I in this wording since 1 October 2019.","evidenceIds":["e7","e8","e10"]}],"quantities":[{"text":"Minimum resolution and maximum absolute error, for example CO 1 ppm and ±20 ppm, O2 0.1 % and ±0.3 %, temperature 1 °C and ±3 °C, flue pressure 1 Pa and ±2 Pa; calibration interval at most two years.","evidenceIds":["e4","e5","e6","e8","e11"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: annex I from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","NBN EN 50379-1 was not read; its current edition was not checked. The calibration duty falls on the manufacturer or importer, and the equipment duties on the technician; whether an employer that owns the analysers carries any duty under this decree is not stated.","For Flie this fits equipment tracking (next calibration date from the sticker) as a company-entered value, without claiming the device conforms.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e13"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 13. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb

- inputSha256: `912d7a36493b10d02208ac6b4b62ae60c9773be0c6b204cb9abffa0c17240e52`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-9bc491fdfcd3750e8e8d9e04 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d0da2218c25d2ce23163c9be (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-fabc6133cefcb4c3c487864e (context), flemish-central-heating-maintenance-decree-2006-12-08/p-c7b79eb9c3017a58b79a22d4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-369d5282cb3bdaa8f610fddf (context), flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e7c3b8ad68492e012d6b0283 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb","kind":"exception","title":"Central heating appliances decree, art. 32, § 2 (transitional, from 4 October 2014): for a gas-fired central heating appliance first used before 1 June 2007, where the control tests are impossible because there is no measuring opening and one cannot technically be made (in particular type C), the technician gives detailed reasons and the control tests lapse","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d0da2218c25d2ce23163c9be","versionStart":"2014-10-04","quote":"ART. 32. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d0da2218c25d2ce23163c9be","versionStart":"2014-10-04","quote":"Eerste onderhoud en verder periodiek onderhoud van een bestaand centraal stooktoestel, gevoed met gasvormige brandstof"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c7b79eb9c3017a58b79a22d4","versionStart":"2014-10-04","quote":"§ 2. Als het uitvoeren van de controleproeven omtrent de goede staat van werking op een centraal stooktoestel, dat vóór 1 juni 2007 voor het eerst in gebruik genomen werd, gevoed met gasvormige brandstof, niet mogelijk is, wegens afwezigheid van de vereiste meetopening en de technische onmogelijkheid tot het aanbrengen van een meetopening, inzonderheid bij een stooktoestel aangesloten als type C, dan motiveert de technicus dit omstandig. In dit geval vervallen de controleproeven omtrent de goede staat van werking."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen."},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-910ae0620e37d8bb5f03dc27","versionStart":"2019-10-01","quote":"ART. 13. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d0da2218c25d2ce23163c9be","versionStart":"2014-10-04","quote":"ART. 32. (vanaf 2014-10-04)"}],"actor":{"text":"The technician maintaining an existing gas-fired central heating appliance first used before 1 June 2007.","evidenceIds":["e2","e3"]},"action":{"text":"Gives detailed reasons ('motiveert ... omstandig') when the control tests cannot be carried out; the control tests then lapse.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Gas-fired appliance first put into use before 1 June 2007; no required measuring opening and technically impossible to make one, in particular with a type C connection.","evidenceIds":["e3"]}],"timing":[{"text":"Transitional provision in chapter VII, in this wording since 4 October 2014.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 32 from 4 October 2014. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Art. 32, § 1 appears as '...'; the other transitional articles 33 to 40 also appear as '...' and were not read. Where the detailed reasons must be recorded (presumably on the combustion certificate) is not stated.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e5","e6"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 13, Art. 32. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b

- inputSha256: `107dec22dcb92dffb18e9387b3c5fd2c1a5dff7465e86ee4a3efb8750721d7d8`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (context), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-3574c89d072026b89fddfbe6 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-710f9ce088fbe0488e3d5d0a (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-270d7e5e132af13c62853f59 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-f8765eaa4f2818f1a69373fd (context), flemish-central-heating-maintenance-decree-2006-12-08/p-c2c253d8e660cc2b3a493dfd (context), flemish-central-heating-maintenance-decree-2006-12-08/p-5b1ebba03d7c0f35c00e493f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-7f5340122ad94406b7018ebc (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e7c3b8ad68492e012d6b0283 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b","kind":"threshold","title":"Central heating appliances decree, art. 4 (from 1 October 2019): a liquid-fuel central heating appliance is in good working order when no fuel trace or soot shows on the smoke-test filter, no unintended condensation occurs in the flue, and at operating temperature the smoke index is at most 1 (Bacharach), CO at most 150 mg/kWh and combustion efficiency (Hi) at least 90 %; safe working order for type B requires sufficiently low flue pressure, literally 'een druk van minstens -5 Pa' for natural draught (sign convention not stated) and boiler-room vents sized per kW, for type C sound flue parts and ventilation per good practice","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-a3d94733eea2e54e9ea2cb23","versionStart":"2019-10-01","quote":"ART. 4. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"§ 1. Een centraal stooktoestel, gevoed met vloeibare brandstof, wordt geacht in goede staat van werking te zijn, indien het zo is afgesteld dat :"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"1° geen spoor van brandstof, rokende roetdeeltjes of samengeklonterde gesuspendeerde deeltjes zichtbaar is op het filterpapier dat gebruikt wordt om de rookindex van de verbrandingsgassen te bepalen"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"2° in het rookgasafvoerkanaal geen condensatie optreedt, tenzij het ervoor is voorzien;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"| maximale rookindex (Bacharach) | maximaal CO-gehalte (mg/kWh) | minimaal verbrandingsrendement (Hi) (%)"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"centraal stooktoestel gevoed met vloeibare brandstof | 1 | 150 | 90"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"De metingen moeten worden uitgevoerd wanneer het toestel op bedrijfstemperatuur is."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-710f9ce088fbe0488e3d5d0a","versionStart":"2019-10-01","quote":"Voor centrale stooktoestellen waarbij de rookgassen worden afgevoerd op basis van natuurlijke trek betekent dit een druk van minstens -5 Pa bij werking bij normale weersomstandigheden;"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-710f9ce088fbe0488e3d5d0a","versionStart":"2019-10-01","quote":"Voor stooktoestellen met een vermogen kleiner dan 70 kW betekent dit een lage en hoge verluchting met een nuttige (onbelemmerde) oppervlakte van respectievelijk minstens 3 cm²/kW nominaal geïnstalleerd stooktoestelvermogen en 1 cm²/kW nominaal geïnstalleerd stooktoestelvermogen, welke beiden niet kleiner mogen zijn dan 50 cm², als er geen andere waarden bepaald zijn in de code van goede praktijk."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-710f9ce088fbe0488e3d5d0a","versionStart":"2019-10-01","quote":"Voor stooktoestellen met een vermogen groter dan of gelijk aan 70 kW betekent dit een verluchting met een nuttige (onbelemmerde) oppervlakte van minstens 150 cm² per 17,5 kW nominaal geïnstalleerd stooktoestelvermogen, als er geen andere waarde bepaald is in de code van goede praktijk."},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-270d7e5e132af13c62853f59","versionStart":"2019-10-01","quote":"1° de rookgasafvoerende delen geplaatst zijn volgens de code van goede praktijk, en de goede werking en de dichtheid ervan steeds verzekerd zijn;"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-270d7e5e132af13c62853f59","versionStart":"2019-10-01","quote":"2° de ventilatie van het stooklokaal in overeenstemming is met de code van goede praktijk."},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-5b1ebba03d7c0f35c00e493f","versionStart":"2019-10-01","quote":"De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 4) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent."},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-710f9ce088fbe0488e3d5d0a","versionStart":"2019-10-01","quote":"in het rookgasafvoerkanaal steeds voldoende lage druk heerst voor een vlotte afvoer van de rookgassen"},{"id":"e15","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-a3d94733eea2e54e9ea2cb23","versionStart":"2019-10-01","quote":"ART. 4. (vanaf 2019-10-01)"},{"id":"e16","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-910ae0620e37d8bb5f03dc27","versionStart":"2019-10-01","quote":"ART. 13. (vanaf 2019-10-01)"}],"actor":{"text":"None: art. 4 is a deeming definition ('wordt geacht') of good and safe working order, addressed to no one. It is used by the technician who assesses a liquid-fuel central heating appliance during inspection or maintenance, and by the user, who must keep the appliance in good and safe working order under art. 8.","evidenceIds":["e2"]},"action":{"text":"Defines when a liquid-fuel appliance is deemed in good working order (set so that the smoke-test filter shows no fuel, sooty or clotted particles, there is no unintended flue condensation and the table values are met) and in safe working order (the flue and ventilation conditions for its connection type are met).","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Measurements at operating temperature; the CO limit is expressed in mg/kWh at 0 % oxygen (annex II conversion).","evidenceIds":["e7","e13"]},{"text":"Type B (open) appliance: flue placed per good practice and always working, with sufficiently low pressure in the flue for smooth evacuation of the flue gases; for natural draught the text adds 'een druk van minstens -5 Pa' under normal weather. Read with 'voldoende lage druk', this points to an underpressure of at least 5 Pa (a measured flue pressure of -5 Pa or lower), but the text states no sign convention and read literally as arithmetic 'at least -5 Pa' would also admit 0 Pa or overpressure; both readings are recorded and neither is settled here. Boiler-room ventilation below 70 kW at least 3 cm²/kW low and 1 cm²/kW high, each at least 50 cm²; at 70 kW or more at least 150 cm² per 17.5 kW; unless good practice sets other values.","evidenceIds":["e8","e9","e10","e14"]},{"text":"Type C (closed) appliance: flue parts placed per good practice, working and tight; boiler-room ventilation per good practice.","evidenceIds":["e11","e12"]}],"timing":[{"text":"In this wording since 1 October 2019.","evidenceIds":["e1"]}],"quantities":[{"text":"Smoke index max. 1 (Bacharach); CO max. 150 mg/kWh; combustion efficiency (Hi) min. 90 %; natural-draught flue pressure 'minstens -5 Pa' (wording kept literally: in context an underpressure of at least 5 Pa, i.e. -5 Pa or lower, but not stated as such); vents 3 and 1 cm²/kW (min. 50 cm²) below 70 kW, 150 cm² per 17.5 kW from 70 kW.","evidenceIds":["e6","e8","e9","e10","e14"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 4 and annex II from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","'Code van goede praktijk' (art. 2, 25°) includes Belgian and Flemish law, NBN and European standards and federation rules, which were not read; they may set other ventilation values that take precedence under the wording 'als er geen andere waarden bepaald zijn'.","A Flie form may compare entered measurements with these values for display only; the technician's assessment, not Flie's, determines the certificate. Do not implement a '>= -5 Pa' comparison for the draught value: the direction of the comparison is not stated in the text and is left to the technician.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-11: the draught value is now quoted literally ('een druk van minstens -5 Pa') with the surrounding requirement of 'voldoende lage druk', and both readings (contextual underpressure of at least 5 Pa versus literal arithmetic) are recorded without choosing; the actor is now stated as none, because art. 4 is a deeming definition used by the technician and the user."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e15","e16"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 4, Art. 13. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c67d3364-b2da-433d-9f3b-5687ac700ae5

- inputSha256: `6efa376b7af56ae40c5e2f2b47eda2f5d56fccdef774064808718309d540bdfb`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-90298e95a41ddebbb720ec71 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-8fd9c3689693bf58dd2cf46b (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-b737739bfa8abc711e08037b (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-65e7c95e296ffef41dc4b3a8 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-59e20135c7215adfdd4f05ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c67d3364-b2da-433d-9f3b-5687ac700ae5","kind":"threshold","title":"Central heating appliances decree, art. 6 (from 1 October 2019): a solid-fuel central heating appliance is in good working order if it only rarely and briefly spreads nuisance-causing, polluting smoke, and in safe working order if its flue is placed per good practice with adequate draught and its room is adequately ventilated with sufficient combustion air per good practice","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-8fd9c3689693bf58dd2cf46b","versionStart":"2019-10-01","quote":"ART. 6. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b737739bfa8abc711e08037b","versionStart":"2019-10-01","quote":"§ 1. Een centraal stooktoestel, gevoed met vaste brandstof, wordt geacht in goede staat van werking te zijn, indien het voldoet aan de voorwaarde dat het slechts zelden en op kortstondige wijze hinderlijke en milieuverontreinigende rook verspreidt."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-65e7c95e296ffef41dc4b3a8","versionStart":"2019-10-01","quote":"1° het rookgasafvoerkanaal volgens de code van goede praktijk geplaatst is en de goede werking ervan altijd verzekerd is, en in het rookgasafvoerkanaal steeds een voldoende lage druk heerst voor een vlotte afvoer van de rookgassen, overeenkomstig de code van goede praktijk;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-65e7c95e296ffef41dc4b3a8","versionStart":"2019-10-01","quote":"2° het lokaal waarin het centrale stooktoestel staat voldoende verlucht is, en er voldoende aanvoer is van verbrandingslucht, dit betekent volgens de code van goede praktijk."},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-8fd9c3689693bf58dd2cf46b","versionStart":"2019-10-01","quote":"ART. 6. (vanaf 2019-10-01)"}],"actor":{"text":"The person assessing a solid-fuel central heating appliance (trained professional) and the user.","evidenceIds":["e2"]},"action":{"text":"Treats a solid-fuel appliance as in good working order if it spreads nuisance-causing, polluting smoke only rarely and briefly, and as in safe working order if flue and room ventilation meet good practice.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"In this wording since 1 October 2019.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 6 from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","No numeric limits are set for solid fuel in this decree; emission rules for solid-fuel appliances elsewhere (for example product rules or VLAREM) were not read.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e5"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 6. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8d38ee07-6384-49fb-96da-77e7d462ba82

- inputSha256: `d84b15367fe544293fed4aa9318594b733999038c003ee0d595a0b5c7ff7e681`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-613e820b61420953290a7c64 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d38ee07-6384-49fb-96da-77e7d462ba82","kind":"deadline","title":"Central heating appliances decree, art. 8, 4°, second paragraph: the time between two successive maintenance visits may not exceed the maintenance frequency plus 3 months, and that extra margin does not shift the maintenance frequency","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"De tijd tussen twee opeenvolgende onderhoudsbeurten mag niet langer zijn dan de weergegeven onderhoudsfrequentie, vermeerderd met 3 maanden. Die vermeerdering verstoort de onderhoudsfrequentie, vermeld in het eerste lid, niet."},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"ART. 8. (vanaf 2016-09-05)"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"4° Het centraal stooktoestel periodiek een onderhoudsbeurt laten geven in overeenstemming met de bepalingen in onderstaande tabel :"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Vaste brandstof | Alle | Jaarlijks | geschoolde vakman\nVloeibare brandstof | >= 20 kW | Jaarlijks | erkende technicus vloeibare brandstof\nGasvormige brandstof | >= 20 kW | Tweejaarlijks | erkende technicus gasvormige brandstof"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"ART. 8. (vanaf 2016-09-05)"}],"actor":{"text":"The user of a central heating appliance subject to periodic maintenance under art. 8, 4°.","evidenceIds":["e3"]},"action":{"text":"Ensures that no more than the applicable maintenance frequency plus 3 months elapses between two successive maintenance visits.","evidenceIds":["e1"]},"timing":[{"text":"Maximum gap: the frequency from the art. 8, 4° table (yearly for solid fuel of any output and for liquid fuel from 20 kW, two-yearly for gaseous fuel from 20 kW) plus 3 months; the margin does not change the frequency itself. In force in this wording since 5 September 2016.","evidenceIds":["e1","e2","e4"]}],"quantities":[{"text":"Tolerance of 3 months on top of the maintenance frequency.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 8 from 5 September 2016. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","How 'Die vermeerdering verstoort de onderhoudsfrequentie ... niet' applies in practice (whether the next due date is counted from the previous due date or from the actual visit) is not explained in the text; a scheduler that reminds customers should treat the anchor date as a company setting until a human confirms it.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e5"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 8. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d4d29b2f-406c-4b2e-ba9a-bf93a8af3761

- inputSha256: `fdd5cfc0e1a7aebfda8cacff6c87887688c2a81d41ec70de02c5916c97557592`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-613e820b61420953290a7c64 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4d29b2f-406c-4b2e-ba9a-bf93a8af3761","kind":"obligation","title":"Central heating appliances decree, art. 8, 1°, 2°, 3° and 5°: the user of a central heating appliance uses only the fuel it was built and set for, keeps it in good and safe working order, follows the manufacturer's user instructions and fires it so that nuisance and pollutant emissions are as low as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"De gebruiker van een centraal stooktoestel moet :"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"1° uitsluitend de brandstof gebruiken waarvoor dit toestel gebouwd en afgesteld is;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"2° het nodige doen om dit toestel steeds in goede en veilige staat van werking te houden;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"3° de gebruikersinstructies van de fabrikant van het centrale stooktoestel respecteren;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"5° zodanig stoken dat de hinder en de uitstoot aan verontreinigende stoffen zo klein mogelijk is."},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"ART. 8. (vanaf 2016-09-05)"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"ART. 8. (vanaf 2016-09-05)"}],"actor":{"text":"The user (gebruiker) of a central heating appliance.","evidenceIds":["e1"]},"action":{"text":"Uses only the fuel for which the appliance was built and set, does what is needed to keep it in good and safe working order at all times, respects the manufacturer's user instructions and fires it so that nuisance and pollutant emissions are as low as possible.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"In this wording since 5 September 2016.","evidenceIds":["e6"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 8 from 5 September 2016. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The decree does not define 'gebruiker' (user); whether a landlord, tenant, building manager (syndic) or the company operating a building is the user for a given appliance is not decided here. For an installer these are duties of its customer, not of the installer.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 8. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f

- inputSha256: `6b33ca1de21a0d5b53f28f85aca21ded4bc88bcc67f376acc6e469a296d877e0`
- dependencyDigests: `{"lk-1a35d7fc-8466-4d89-b2f4-48d2309cd4b0": "244690ae5bd418ef4f6fcb500a8b428a694656f1c169f37d855b08f8a344ff08", "lk-654558d4-edb0-4cee-9d54-bb744c272519": "25d0d8c700e56bac68735a4baf15556418491a198046e3d7163d571872b3e542"}`
- passages: flemish-dabm-decree-1995/p-32602ec73e18d0a88a2847b2 (context), flemish-dabm-decree-1995/p-24d7f6a257f74bacc19211c6 (cited), flemish-dabm-decree-1995/p-b60c072f2d1c399733f7ec6f (context), flemish-dabm-decree-1995/p-67d38bbbe2cfe71506e24860 (context), flemish-dabm-decree-1995/p-0df936122212520ae32b3991 (cited), flemish-dabm-decree-1995/p-47ddfc217f20cc93e0caa41b (context), flemish-dabm-decree-1995/p-f5e6b5156f425cb875d2eef1 (context), flemish-dabm-decree-1995/p-1643808945070f14d1a93f48 (cited), flemish-dabm-decree-1995/p-dd44dcca16973d502c7c6472 (context), flemish-dabm-decree-1995/p-84b500804b759f9b1d6946dc (context), flemish-dabm-decree-1995/p-63eff049856dae7327812cce (cited), flemish-dabm-decree-1995/p-6c84a2676f0a9e39de9162b3 (context), flemish-dabm-decree-1995/p-848391baee0d4e4cfa2c5c05 (cited), flemish-dabm-decree-1995/p-064f25c6cef279d54dd0aae8 (cited), flemish-dabm-decree-1995/p-1669313298e3d3c4c3588036 (context), flemish-dabm-decree-1995/p-9079e25b415a787c174b1592 (context), flemish-dabm-decree-1995/p-ea4cd6ded2ea994efaff6efb (cited), flemish-dabm-decree-1995/p-1b8e17f261b2201c1aced839 (context), flemish-dabm-decree-1995/p-0c5b43377ccbfbb8879a13bf (context), flemish-dabm-decree-1995/p-66141f022ed68bda21fc7402 (cited), flemish-dabm-decree-1995/p-3103376ea0b3108c501eeabf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f","kind":"exception","title":"DABM art. 15.5.6 (version from 30 April 2007), environmental damage (title XV, not soil damage): an operator need not bear the costs of remedial measures taken under title XV if it proves both that it was not at fault or negligent and that the damage was caused by emissions, activities or any manner of using a product in the course of an activity that were not considered harmful according to the state of scientific and technical knowledge at the time they took place","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-24d7f6a257f74bacc19211c6","versionStart":"2007-04-30","quote":"Deze titel is van toepassing op milieuschade die wordt veroorzaakt door enige beroepsactiviteit, zoals vermeld in bijlage IV, of op een onmiddellijke dreiging dat dergelijke schade ontstaat als gevolg van een van die beroepsactiviteiten."},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-0df936122212520ae32b3991","versionStart":"2007-04-30","quote":"3° schade, indien het meer dan dertig jaar geleden is dat de emissie, de gebeurtenis of het incident die/dat tot schade heeft geleid, heeft plaatsgevonden."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-1643808945070f14d1a93f48","versionStart":"2007-04-30","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op bodemschade."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-63eff049856dae7327812cce","versionStart":"2007-04-30","quote":"De exploitant draagt de kosten van de overeenkomstig deze titel genomen maatregelen, onverminderd de eventuele latere toepassing van artikelen 15.5.1 tot en met 15.5.6."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-064f25c6cef279d54dd0aae8","versionStart":"2007-04-30","quote":"§ 1. Voor de gevallen waarin de exploitant meent te voldoen aan de voorwaarden vermeld in de artikelen 15.5.3, 15.5.4, 15.5.5 of 15.5.6, betekent de exploitant zijn gemotiveerd standpunt tot terugbetaling van de gemaakte kosten bij aangetekende brief aan de bevoegde instantie."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-064f25c6cef279d54dd0aae8","versionStart":"2007-04-30","quote":"Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na het voltooien van de maatregelen."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-ea4cd6ded2ea994efaff6efb","versionStart":"2007-04-30","quote":"De exploitant behoeft niet de kosten te dragen van de op grond van deze titel genomen herstelmaatregelen, indien hij bewijst dat hij :"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-ea4cd6ded2ea994efaff6efb","versionStart":"2007-04-30","quote":"1° niet in gebreke of nalatig is geweest;"},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-ea4cd6ded2ea994efaff6efb","versionStart":"2007-04-30","quote":"2° de milieuschade is veroorzaakt door emissies of activiteiten of alle manieren waarop een product tijdens een activiteit wordt gebruikt, waarvan de exploitant kan bewijzen dat die op grond van de stand van de wetenschappelijke en technologische kennis op het tijdstip dat zij plaatsvonden, niet als schadelijk werden beschouwd."},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-ea4cd6ded2ea994efaff6efb","versionStart":"2007-04-30","quote":"ART. 15.5.6. (vanaf 2007-04-30)"},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-24d7f6a257f74bacc19211c6","versionStart":"2007-04-30","quote":"ART. 15.1.2. (vanaf 2007-04-30)"},{"id":"e12","sourceId":"flemish-dabm-decree-1995","passageId":"p-66141f022ed68bda21fc7402","versionStart":"2007-04-30","quote":"ART. 15.1.6. (vanaf 2007-04-30)"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-1643808945070f14d1a93f48","versionStart":"2007-04-30","quote":"ART. 15.5.2. (vanaf 2007-04-30)"},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-63eff049856dae7327812cce","versionStart":"2007-04-30","quote":"ART. 15.4.1. (vanaf 2007-04-30)"},{"id":"e15","sourceId":"flemish-dabm-decree-1995","passageId":"p-848391baee0d4e4cfa2c5c05","versionStart":"2007-04-30","quote":"ART. 15.5.1. (vanaf 2007-04-30)"},{"id":"e16","sourceId":"flemish-dabm-decree-1995","passageId":"p-ea4cd6ded2ea994efaff6efb","versionStart":"2007-04-30","quote":"ART. 15.5.6. (vanaf 2007-04-30)"}],"actor":{"text":"An operator that has borne the costs of remedial measures under title XV.","evidenceIds":["e7"]},"action":{"text":"Need not bear the costs of remedial (herstel) measures taken under title XV if it proves absence of fault and that the cause was not considered harmful by the state of scientific and technical knowledge at the time.","evidenceIds":["e7","e8","e9"]},"conditions":[{"text":"Title XV applies: environmental damage (or an imminent threat) caused by an occupational activity of annex IV, or damage to protected species and natural habitats by another occupational activity where the operator was at fault (art. 15.1.2); none of the art. 15.1.6 exclusions applies (among others war, exceptional natural phenomena, damage from an emission before 30 April 2007 or more than thirty years ago).","evidenceIds":["e1","e2"]},{"text":"The operator proves both: (1) it was not at fault or negligent; and (2) the damage was caused by emissions, activities or any manner of using a product during an activity that, according to the state of scientific and technical knowledge at the time they took place, were not considered harmful.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Only the costs of remedial measures are covered, not those of preventive measures.","evidenceIds":["e7"]},{"text":"Chapter V, including this defence, does not apply to soil damage.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 15.5.6 applies in its version from 30 April 2007 (no later version in the archived copy). The state of knowledge is assessed at the time of the emissions or activities. The defence is invoked by a reasoned claim by registered letter within ninety days after completion of the measures, on pain of forfeiture (art. 15.5.1); see lk-1a35d7fc-8466-4d89-b2f4-48d2309cd4b0.","evidenceIds":["e10","e9","e5","e6"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","Scope and exclusions of title XV (arts. 15.1.2 and 15.1.6, versions from 30 April 2007) are recorded in lk-f41505b0-5674-4956-babe-02597df3733a; the operator's basic cost duty and joint liability (arts. 15.4.1-15.4.2) in lk-654558d4-edb0-4cee-9d54-bb744c272519; the competent authority's own recovery of its costs (art. 15.8.12, likewise without prejudice to arts. 15.5.1-15.5.6) in lk-0a232fe4-28ff-4dce-aa12-a914f6ffed8c. Chapter V does not apply to soil damage (art. 15.5.2); for soil, the Soil Decree applies and was not read for this record.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-814dee65-b6ba-42ef-afc8-16c5488f0e1b, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the state-of-knowledge defence of art. 15.5.6, limited to remedial measures and requiring absence of fault, with the title XV scope and the soil-damage exclusion. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history.","LR5 improvement 2026-12-16: the EXCEPTION_TO edge and the cross-reference for the cost duty now target lk-654558d4-edb0-4cee-9d54-bb744c272519 (arts. 15.4.1-15.4.2), because the former target lk-be47b4a6-056a-4047-b7de-85332da2b5f4 was split into lk-654558d4-edb0-4cee-9d54-bb744c272519 (operator cost duty) and lk-0a232fe4-28ff-4dce-aa12-a914f6ffed8c (authority recovery); the defence relieves the operator of the art. 15.4.1 cost duty, which only the first successor holds."],"relationships":[{"type":"SPLIT_FROM","target":"lk-814dee65-b6ba-42ef-afc8-16c5488f0e1b","evidenceIds":["e7","e8","e9"],"note":"Atomic successor: the state-of-knowledge defence of art. 15.5.6."},{"type":"EXCEPTION_TO","target":"lk-654558d4-edb0-4cee-9d54-bb744c272519","evidenceIds":["e4","e7"],"note":"Art. 15.4.1 makes the operator bear the costs 'onverminderd de eventuele latere toepassing van artikelen 15.5.1 tot en met 15.5.6'; this defence relieves the operator of that cost duty, recorded in lk-654558d4-edb0-4cee-9d54-bb744c272519."},{"type":"DEPENDS_ON","target":"lk-1a35d7fc-8466-4d89-b2f4-48d2309cd4b0","evidenceIds":["e5","e6"],"note":"The defence is asserted through the reimbursement procedure and ninety-day term of art. 15.5.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-30","evidenceIds":["e11","e12","e13","e14","e15","e16"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 15.1.2, Art. 15.1.6, Art. 15.5.2, Art. 15.4.1, Art. 15.5.1, Art. 15.5.6. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### civil-code-book-7-act-2026 p-6477e2a43209710a6092a647 (context by lk-1304f507-8dac-4801-93ef-e01956c58dd0, lk-145898ea-629c-4368-b0c0-7ba52fdaf3e3)

```text
Art. 7.4.6. Opsomming
De opdrachtgever heeft de verbintenis:
1° de prijs en de kosten te betalen;
2° de afgewerkte opdracht te aanvaarden en in ontvangst te nemen; en
3° de werkzaamheden van de verschillende opdrachtnemers die desgevallend bij de uitvoering van de opdracht betrokken zijn en waarmee hij heeft gecontracteerd, te coördineren.
```

### civil-code-book-7-act-2026 p-dae21a6032876b4d0bbc7922 (cited by lk-1304f507-8dac-4801-93ef-e01956c58dd0, lk-145898ea-629c-4368-b0c0-7ba52fdaf3e3)

```text
Art. 7.4.7. Prijs en kosten
§ 1. Bij een dienstencontract onder bezwarende titel moet de opdrachtgever de prijs op het tijdstip en de plaats van de levering van de afgewerkte opdracht betalen.
De prijs wordt vermoed de kosten te omvatten voor de uitvoering van de opdracht, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
§ 2. Bij een dienstencontract ten kosteloze titel, vergoedt de opdrachtgever aan de opdrachtnemer de uitgaven en kosten die de opdrachtnemer voor de uitvoering van de opdracht heeft gemaakt, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
De opdrachtgever vergoedt de opdrachtnemer ook voor de verliezen die de opdrachtnemer door de uitvoering van de opdracht lijdt, voor zover zij niet voortvloeien uit de onvoorzichtigheid van de opdrachtnemer.
```

### civil-code-book-7-act-2026 p-4895c52d1f0b3955bd301a8c (context by lk-1304f507-8dac-4801-93ef-e01956c58dd0, lk-145898ea-629c-4368-b0c0-7ba52fdaf3e3)

```text
Art. 7.4.8. Ongekende omstandigheden
De opdrachtnemer voert de opdracht voor de overeengekomen prijs uit.
Wanneer een forfaitaire prijs werd overeengekomen, kan de opdrachtnemer geen enkele verhoging eisen, zelfs wanneer de opdracht meer werk of meer uitgaven vereist dan hetgeen werd voorzien.
Onverminderd de toepassing van artikel 5.74, kan de opdrachtnemer evenwel aan de opdrachtgever vragen om het contract opnieuw te onderhandelen met het oog op de aanpassing of beëindiging ervan indien aan de volgende vereisten is voldaan:
1° omstandigheden die bij de contractsluiting al bestonden, maken de uitvoering van het contract door de opdrachtnemer buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet kan worden geëist;
2° die omstandigheden waren bij de contractsluiting redelijkerwijze niet kenbaar;
3° die omstandigheden zijn niet aan de opdrachtnemer toerekenbaar;
4° de opdrachtnemer heeft dit risico niet voor zijn rekening genomen; en
5° noch de wet noch het contract sluiten die mogelijkheid uit.
De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen.
Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van de opdrachtnemer, ofwel het contract aanpassen om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij met de daaraan voorafbestaande omstandigheden rekening hadden gehouden, ofwel het contract geheel of gedeeltelijk beëindigen op een datum die niet mag voorafgaan aan de vraag tot heronderhandeling en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding.
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (context by lk-1304f507-8dac-4801-93ef-e01956c58dd0, lk-145898ea-629c-4368-b0c0-7ba52fdaf3e3, lk-3d215e39-0f10-40df-af6a-9c13d01216db, lk-89538ccb-d10c-4c98-9af7-4a43e0734165, lk-5fcdab4b-d78d-4c58-b2f4-7291c08e087e, lk-c2893cd9-dc89-4fc6-9344-1278f41ee3bc)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-1304f507-8dac-4801-93ef-e01956c58dd0, lk-145898ea-629c-4368-b0c0-7ba52fdaf3e3, lk-3d215e39-0f10-40df-af6a-9c13d01216db, lk-89538ccb-d10c-4c98-9af7-4a43e0734165, lk-5fcdab4b-d78d-4c58-b2f4-7291c08e087e, lk-c2893cd9-dc89-4fc6-9344-1278f41ee3bc)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-1304f507-8dac-4801-93ef-e01956c58dd0, lk-145898ea-629c-4368-b0c0-7ba52fdaf3e3, lk-3d215e39-0f10-40df-af6a-9c13d01216db, lk-89538ccb-d10c-4c98-9af7-4a43e0734165, lk-5fcdab4b-d78d-4c58-b2f4-7291c08e087e, lk-c2893cd9-dc89-4fc6-9344-1278f41ee3bc)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-08a4d86b6805754460f6547b (context by lk-3d215e39-0f10-40df-af6a-9c13d01216db, lk-89538ccb-d10c-4c98-9af7-4a43e0734165)

```text
Art. 7.7.9. Definitie
Dading is een contract waarbij de partijen, door wederzijdse toegevingen, een geschil beëindigen of vermijden.
```

### civil-code-book-7-act-2026 p-ae28f09f9c092764f4d99208 (cited by lk-3d215e39-0f10-40df-af6a-9c13d01216db, lk-89538ccb-d10c-4c98-9af7-4a43e0734165)

```text
Art. 7.7.10. Voorwerp en oorzaak
De partijen kunnen een dading sluiten over elk geschil van vermogensrechtelijke aard, en ook over elk geschil van niet-vermogensrechtelijke aard voor zover dit betrekking heeft op rechten waarover zij kunnen beschikken.
Een dading kan worden gesloten over de burgerlijke vordering die uit een misdrijf ontstaat. In dat geval verhindert zij het instellen van de strafvordering niet.
In ieder geval moeten het voorwerp en de oorzaak van de dading geoorloofd zijn overeenkomstig de artikelen 5.51 en 5.56.
```

### civil-code-book-7-act-2026 p-d7076d4597fb8851795b161f (context by lk-3d215e39-0f10-40df-af6a-9c13d01216db, lk-89538ccb-d10c-4c98-9af7-4a43e0734165)

```text
Art. 7.7.11. Bekwaamheid
Onverminderd bijzondere wetten, kunnen publiekrechtelijke rechtspersonen een dading sluiten.
```

### civil-code-book-7-act-2026 p-e7256d8f351ad417f7d25859 (context by lk-5fcdab4b-d78d-4c58-b2f4-7291c08e087e)

```text
Art. 7.7.13. Uitsluiting van de rechtsdwaling en de nietigverklaring op kennisgeving
De dading kan niet worden vernietigd op basis van de rechtsdwaling.
In afwijking van artikel 5.59, derde lid, kan de dading niet worden nietig verklaard op kennisgeving.
```

### civil-code-book-7-act-2026 p-4500c3a2c4dc928fe15e3a43 (cited by lk-5fcdab4b-d78d-4c58-b2f4-7291c08e087e)

```text
Art. 7.7.14. Interpretatie
Het geschil begrepen in de dading, en de afstand van recht die hieruit voortvloeit, moeten strikt worden uitgelegd.
```

### civil-code-book-7-act-2026 p-404ab805486f278249b6f02d (context by lk-5fcdab4b-d78d-4c58-b2f4-7291c08e087e, lk-c2893cd9-dc89-4fc6-9344-1278f41ee3bc)

```text
Art. 7.7.15. Gevolgen
De dading verhindert het instellen of het voortzetten van een vordering in rechte tussen de partijen in dezelfde hoedanigheid over het geschil dat de dading beoogt te beëindigen of te vermijden.
Zij houdt geen erkenning in van de gegrondheid van de aanspraken van de andere partij.
```

### civil-code-book-7-act-2026 p-3e0b1cbc6f6c2cbf470b0069 (cited by lk-c2893cd9-dc89-4fc6-9344-1278f41ee3bc)

```text
Art. 7.7.16. Uitsluiting van de ontbinding op kennisgeving en de prijsvermindering op kennisgeving
In afwijking van artikel 5.93 kan de dading niet worden ontbonden door schriftelijke kennisgeving, onverminderd de mogelijkheid om een ontbindend beding in werking te stellen in de zin van artikel 5.92.
In afwijking van artikel 5.97, tweede lid, is bij een dading de prijsvermindering door kennisgeving onmogelijk.".
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1. - Wijzigingen van het Burgerlijk Wetboek
```

### civil-code-book-7-act-2026 p-635eba51d4c740418be4a517 (context by lk-c2893cd9-dc89-4fc6-9344-1278f41ee3bc)

```text
Art. 3. In artikel 1.8 van het Burgerlijk Wetboek, gewijzigd bij de wet van 19 december 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 4 wordt aangevuld met een lid, luidende:
"Binnen een door hem opgelegde redelijke termijn kan de derde van de vertegenwoordigde eisen om standpunt in te nemen. Na het verstrijken van deze termijn vervalt het recht van de vertegenwoordigde om de rechtshandeling te bekrachtigen.";
2° in paragraaf 6, eerste zin, worden de woorden "noch in geval van een belangenconflict" opgeheven.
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

### flemish-central-heating-maintenance-decree-2006-12-08 p-8f5663dcacfda175572be72c (context by lk-c86937ce-7bd4-49d3-8f74-19bfe0d1ea6f)

```text
§1. Als na de keuring vóór de eerste ingebruikname uit het keuringsrapport blijkt dat een verbouwing of een aanpassing van het centrale stooktoestel, het stooklokaal of het rookgasafvoerkanaal noodzakelijk is, omdat de goede en veilige staat van werking onvoldoende gegarandeerd is, dan mag het toestel niet in gebruik worden genomen en heeft de eigenaar de plicht om het centrale stooktoestel, het stooklokaal of het rookgasafvoerkanaal te verbouwen of aan te passen en om hiervan het bewijs te leveren. Het bewijs bestaat uit een nieuw keuringsrapport.
<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-9bc491fdfcd3750e8e8d9e04 (cited by lk-c86937ce-7bd4-49d3-8f74-19bfe0d1ea6f, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
§2. Als na de onderhoudsbeurt uit het reinigings- en/of verbrandingsattest blijkt dat het centrale stooktoestel niet in goede en veilige staat van werking verkeert, of dat herstellingen aan het rookgasafvoerkanaal, het stooklokaal of het centrale stooktoestel noodzakelijk zijn, dan hebben de gebruiker en de eigenaar de plicht om het rookgasafvoerkanaal, het stooklokaal of het centrale stooktoestel binnen de drie maanden na de datum van het reinigings- en/of verbrandingsattest in orde te brengen en om hiervan het bewijs te leveren. Dit bewijs bestaat uit een nieuw attest waaruit minstens blijkt dat deze tekortkoming verholpen werd en dat de meetresultaten van een nieuwe verbrandingscontrole bevat.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d0da2218c25d2ce23163c9be (cited by lk-c86937ce-7bd4-49d3-8f74-19bfe0d1ea6f, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
ART. 32. (vanaf 2014-10-04)
Eerste onderhoud en verder periodiek onderhoud van een bestaand centraal stooktoestel, gevoed met gasvormige brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-a2067287e0999c06e9f27028 (context by lk-c86937ce-7bd4-49d3-8f74-19bfe0d1ea6f)

```text
§ 3. Een nieuw centraal stooktoestel mag enkel in gebruik genomen worden als het keuringsrapport dat uitdrukkelijk toestaat. Als het keuringsrapport ontbreekt, dan wordt het centrale stooktoestel geacht niet te voldoen aan de bepalingen van dit besluit en dan mag het niet in gebruik worden genomen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-3642298554dd4c81331c71e9 (cited by lk-c86937ce-7bd4-49d3-8f74-19bfe0d1ea6f)

```text
ART. 10. (vanaf 2014-10-04)
Wegwerken van tekortkomingen
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e3dc7606d4a56c4e966936e9 (context by lk-4c47150d-5b2b-4beb-81f8-9bb92382c167)

```text
ART. 9. (vanaf 2024-07-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-40be6e32ad6337c525edbb48 (cited by lk-4c47150d-5b2b-4beb-81f8-9bb92382c167)

```text
ART. 11. (vanaf 2024-07-01)
Ter beschikking houden van attesten en rapporten
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-8fdf11959904b5656742556a (cited by lk-4c47150d-5b2b-4beb-81f8-9bb92382c167)

```text
§ 1. De eigenaar van een centraal stooktoestel zorgt ervoor dat het keuringsrapport of een duplicaat daarvan bij het toestel blijft zolang dat ongewijzigd in gebruik is.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-4230d515c02692df60ecbff4 (cited by lk-4c47150d-5b2b-4beb-81f8-9bb92382c167)

```text
§ 2. De gebruiker en eigenaar houden minstens de duplicaten van het reinigings- en verbrandingsattest van de laatste twee onderhoudsbeurten bij. De gebruiker bezorgt een duplicaat van het reinigings- en verbrandingsattest aan de eigenaar.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-43c6bb433f894529855e947d (context by lk-4c47150d-5b2b-4beb-81f8-9bb92382c167)

```text
§ 3. ...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-48a8f77c2be670e3172fad99 (cited by lk-4c47150d-5b2b-4beb-81f8-9bb92382c167)

```text
§ 4. De attesten en rapporten, bedoeld in § 1 en § 2, worden ter beschikking gehouden van de toezichthouder en voorgelegd op eenvoudig verzoek.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-6e7c86649098153e1c1f8e06 (cited by lk-4c47150d-5b2b-4beb-81f8-9bb92382c167)

```text
§ 5. De eigenaar van het toestel bezorgt een duplicaat van de attesten en rapporten, bedoeld in § 1 en § 2 aan een gebruiker.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ad58c1b1539a112debaa0b2f (context by lk-4c47150d-5b2b-4beb-81f8-9bb92382c167)

```text
ART. 14. (vanaf 2024-07-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-59e20135c7215adfdd4f05ba (cited by lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a, lk-6d2c3ccf-6b01-49ee-8485-9a00e68e651c, lk-c67d3364-b2da-433d-9f3b-5687ac700ae5)

```text
ART. 12. (vanaf 2019-10-01)
Keuring vóór eerste ingebruikname van een nieuw centraal stooktoestel
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-403eed89bc5d4059435b4392 (cited by lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a, lk-6d2c3ccf-6b01-49ee-8485-9a00e68e651c)

```text
§ 1. De keuring van een nieuw centraal stooktoestel, bedoeld in art. 7, bestaat uit :
1° het onderzoek van de goede en veilige staat van werking van het stooktoestel, met inbegrip van de controleproeven omtrent de goede staat van werking;
2° het onderzoek van de algemene staat van het centrale stooktoestel, inzonderheid de goede verbinding tussen de brander en de centrale stookketel indien van toepassing;
3° de controle van het rookgasafvoerkanaal, met inbegrip van de goede werking ervan, en het onderzoek naar de geschiktheid van het rookgasafvoerkanaal voor het stooktoestel waarmee het verbonden is;
4° de controle op de aanwezigheid van de gebruikers- en onderhoudsinstructies;
5° het controleren van de verluchting van het stooklokaal en de aanvoer van verbrandingslucht.
De technicus voert de controleproeven omtrent de goede staat van werking, opgenomen in hoofdstuk I van bijlage I bij dit besluit uit volgens de instructies van de fabrikant, met apparatuur die minstens voldoet aan de technische specificaties, opgenomen in hoofdstuk II van bijlage I bij dit besluit, en daarbij rekening houdend met de voorschriften van hoofdstuk I van bijlage I bij dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-b19cf23e724632c16637e503 (cited by lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a)

```text
§ 2. Een nieuw centraal stooktoestel, gevoed met vloeibare of gasvormige brandstof, moet voorzien zijn van meetopeningen aan rookgaszijde voor het uitvoeren van de controleproeven omtrent de goede staat van werking.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-f2d204e1f0b70367db2d72e9 (cited by lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a)

```text
§ 3. De technicus voert na de uitvoering van de keuring een verbrandingscontrole uit als vermeld in artikel 13.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e2411e7969d69f2c274a99f4 (cited by lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a, lk-6d2c3ccf-6b01-49ee-8485-9a00e68e651c)

```text
§ 4. De persoon die belast is met het uitvoeren van de keuring voor eerste ingebruikname van een nieuw centraal stooktoestel beschikt over een erkenning als :
1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;
2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-65e7c95e296ffef41dc4b3a8 (cited by lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a, lk-6d2c3ccf-6b01-49ee-8485-9a00e68e651c, lk-c67d3364-b2da-433d-9f3b-5687ac700ae5)

```text
§ 2. Een centraal stooktoestel, gevoed met vaste brandstof, wordt geacht in veilige staat van werking te zijn, indien :
1° het rookgasafvoerkanaal volgens de code van goede praktijk geplaatst is en de goede werking ervan altijd verzekerd is, en in het rookgasafvoerkanaal steeds een voldoende lage druk heerst voor een vlotte afvoer van de rookgassen, overeenkomstig de code van goede praktijk;
2° het lokaal waarin het centrale stooktoestel staat voldoende verlucht is, en er voldoende aanvoer is van verbrandingslucht, dit betekent volgens de code van goede praktijk.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-216254c2b17d185f574fd3a6 (cited by lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a, lk-6d2c3ccf-6b01-49ee-8485-9a00e68e651c, lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275, lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb, lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
§ 5. Bij de plaatsing of de vervanging van een stooktoestel moet het ventilatiesysteem in het lokaal waar dit stooktoestel geplaatst wordt, voldoen aan de van toepassing zijnde normen NBN B 61-001, NBN B 61-002, NBN D 51-003, NBN D 51-004 en NBN D 51-006.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-910ae0620e37d8bb5f03dc27 (cited by lk-6d2c3ccf-6b01-49ee-8485-9a00e68e651c, lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275, lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb, lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
ART. 13. (vanaf 2019-10-01)
Uitvoeren onderhoudsbeurt
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-1768a981f56d7b4162ca6d6d (context by lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275, lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
§4. Bij een centraal stooktoestel, gevoed met vaste brandstof, bestaat de onderhoudsbeurt, vermeld in artikel 8, 4°, uit:
1° het controleren van de algemene staat van het centrale stooktoestel, met inbegrip van het controleren van de verluchting in het lokaal waarin het centrale stooktoestel staat, en van de aanvoer van de verbrandingslucht.
2° het reinigen en het controleren van het rookgasafvoerkanaal: het mechanisch vegen van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel, het nakijken van de algemene staat van het rookgasafvoerkanaal, en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel en het controleren van de goede werking van het rookgasafvoerkanaal (onder meer de druk);
3° het reinigen van de inwendige delen van het centrale stooktoestel: het reinigen van de warmtewisselaar en alle andere inwendige delen die in contact komen met de rookgassen of de brandstof.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ac4d97d15bd035a72b5d970f (cited by lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275, lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
§ 5. De persoon die belast is met het uitvoeren van het onderhoud van een centraal stooktoestel beschikt over een erkenning als :
1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;
2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof.
Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren. Als de technicus het rookgasafvoerkanaal niet zelf reinigt en controleert, vat hij het onderhoud pas aan nadat hem het reinigingsattest is voorgelegd.
BIJLAGE I (vanaf 2019-10-01)
Controleproeven omtrent de goede staat van werking : Meetvoorschriften - Meetapparatuur
HOOFDSTUK I. - Meetvoorschriften
1 Inleiding
De controleproeven omtrent de goede staat van werking van centrale stooktoestellen, gevoed met vloeibare brandstof, en van centrale stooktoestellen, gevoed met gasvormige brandstof, worden uitgevoerd:
1° tijdens elke periodieke onderhoudsbeurt;
2° na elke interventie aan het verbrandingsgedeelte van het centrale stooktoestel;
3° vóór de ingebruikname van een nieuw centraal stooktoestel, als onderdeel van de keuring.
Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen.
Deze controleproeven omvatten minstens het volgende :
1° Voor centrale stooktoestellen, gevoed met vloeibare brandstof :
a) de bepaling van de rookindex van de rookgassen;
b) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
c) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het O2-gehalte);
d) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
e) de bepaling van de temperatuur van de rookgassen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-0fecdf90e5ea11102de39a6b (cited by lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275, lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
2° Voor centrale stooktoestellen, gevoed met gasvormige brandstof :
a) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
b) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het bepaalde O2-gehalte);
c) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
d) de meting van de temperatuur van de rookgassen.
Verder worden alle variabelen bepaald die noodzakelijk zijn voor het volledig en correct invullen van het reinigingsattest en het verbrandingsattest (o.a. de druk in het rookgasafvoerkanaal, het rookgasrendement, de omgevingstemperatuur, de druk in de vuurhaard, de olie- of gasdruk of het oliedebiet,...) en het beoordelen van de goede en veilige staat van werking en de algemene staat.
2 Uitvoering van de metingen
2.1 Algemeenheden
De metingen worden uitgevoerd met apparatuur die voldoet aan de technische vereisten van hoofdstuk II van deze bijlage.
De sonde voor het meten en het trekken van het rookgasmonster wordt in de kernstroom gebracht via de door de fabrikant van het stooktoestel daarvoor bestemde meetpunten. Als deze meetpunten niet aanwezig zijn, wordt een meetopening aangebracht volgens de code van goede praktijk.
Bij stooktoestellen aangesloten als type C (gesloten stooktoestellen) moet een meetpunt aanwezig zijn op de aansluiting van de verbrandingsgassen en op de aansluiting van de verbrandingslucht. Indien de verbrandingsluchttoevoer en verbrandingsgasafvoer via een concentrische buis gebeurt, moet hierbij een meetelement met twee meetpunten aanwezig zijn. Een meetpunt zal dienen om de rookgassen (verbrandingsproducten) te meten, het andere om de temperatuur van de verbrandingslucht te meten. Dit houdt in dat de meetapparatuur twee temperatuurvoelers moet kunnen ontvangen om het juiste verbrandingsrendement te kunnen bepalen.
Bij het trekken van het rookgasmonster en tijdens de verbrandingscontroleproeven worden alle maatregelen genomen om het aanzuigen van parasitaire lucht, die de meetresultaten kan beïnvloeden, te voorkomen.
Er worden minstens twee meetreeksen uitgevoerd : een initiële meetreeks en een eindmeetreeks.
1° Initiële meetreeks : Bij aankomst stelt de erkende technicus het stooktoestel in werking, en meet de verschillende parameters nog voor enige onderhouds- of vervangingsactiviteit heeft plaatsgevonden. De meet- en rekenresultaten worden op het verbrandingsattest genoteerd in de kolom 'Proef I : Initiële meting'.
2° Eindmeetreeks : Afhankelijk van de brander worden op het einde van de onderhoudsbeurt, na de reinigingsbeurt en de verbrandingscontrole, een of meerdere meetreeksen uitgevoerd :
a) voor "ketels met een nominaal vermogen lager dan 1 MW en" "alles of niets"-branders : een meetreeks tijdens de periode van continue werking van de brander;
b) voor "alles of weinig"-branders (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen en een meetreeks bij minimaal gebruiksvermogen;
c) voor branders met een door de gebruiker regelbaar gebruiksvermogen (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen, een meetreeks bij minimaal gebruiksvermogen, en drie meetreeksen bij tussenliggend gebruiksvermogen, respectievelijk op 75%, 50% en 25% van het regelbereik.
Deze meetreeksen gebeuren in normale bedrijfsomstandigheden, dit wil zeggen bij normale bedrijfstemperatuur, in afgesloten stooklokaal, en, indien van toepassing, met de branderkap of beschermkap geplaatst.
Tussen de initiële meetreeks en de eindmeetreeks staat het de technicus vrij zo veel metingen uit te voeren als hij nodig en nuttig acht om het centrale stooktoestel in goede staat van werking te kunnen brengen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ce8d7856126ffff1431b59b0 (cited by lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275, lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad)

```text
Bij meertrapsbranders worden de hierboven bedoelde initiële meetreeks en eindmeetreeks uitgevoerd voor elke trap afzonderlijk. Per trap wordt een corresponderend verbrandingsattest opgemaakt.
Bij het beëindigen van de controlemetingen worden de meetopeningen vakkundig afgesloten.
2.2 Meten van de parameters
2.2.1. Meting van de rookindex van de rookgassen (vloeibare brandstof)
De rookindex wordt bepaald door met behulp van een genormaliseerde rookindexpomp een welbepaalde hoeveelheid rookgassen door een genormaliseerd filterpapiertje te trekken.
Dit filterpapier filtert de onverbrande brandstofdelen uit de rookgassen, wat resulteert in een witte, grijze of zwarte vlek op het filterpapier. Deze vlek wordt visueel vergeleken met tien referentievlekken op een zogenaamde Bacharach-schaal. Het nummer van de referentievlek die het best de grijswaarde van de gemeten vlek benadert bepaalt de rookindex van de rookgassen.
Na het testen van de rookindexpomp op de goede werking (o.a. lekdichtheid pomp en slang) brengt men het uiteinde van de monsternameslang via de meetopening in de kernstroom van de rookgassen. Om het juiste volume aan rookgassen door het filterpapier te trekken, voert men tien volledige pompslagen uit.
De lengte van de monsternameslang wordt zo klein mogelijk gehouden.
Het handmodel van de rookindexpomp mag vervangen worden door een elektromechanische versie die zodanig geregeld wordt dat het juiste volume aan rookgassen door het filterpapier getrokken wordt.
Een gelijkwaardige opto-elektronische methode voor de bepaling van de rookindex mag eveneens gebruikt worden.
De rookindex wordt bepaald voor enige andere parameter. Indien de technicus het stooktoestel niet zodanig geregeld krijgt dat aan de voorwaarde van de maximale toegelaten rookindex wordt voldaan, dan hoeven de overige parameters niet verder bepaald te worden. Het centrale stooktoestel wordt dan geacht niet in goede staat van werking te zijn.
2.2.2 Meting van de temperatuur van de verbrandingslucht (omgevingstemperatuur)
De temperatuur van de verbrandingslucht wordt bij stooktoestellen aangesloten als type B gemeten in de buurt van de centrale stookketel, op een hoogte van ca. 1,5 meter.
Bij stooktoestellen aangesloten als type C wordt de temperatuur van de verbrandingslucht gemeten via het daartoe bestemde meetpunt.
2.2.3 Meting van de temperatuur van de rookgassen, het gehalte aan koolstofmonoxide en koolstofdioxide, en de druk in het rookgasafvoerkanaal
Het uiteinde van de meetsensor/monsternameslang wordt via de daartoe bestemde meetopening in de kernstroom van de rookgassen gebracht, waarna de meting begint.
3 Beoordeling goede staat van werking
Het stooktoestel wordt al dan niet in goede staat van werking verklaard op basis van de resultaten van de eindmeetreeks.
Het verbrandingsattest vermeldt de waarden, gemeten met het elektronische rookgasanalysetoestel. De afdruk van het toestel wordt opgenomen in de daarvoor bestemde ruimte.
HOOFDSTUK II. - Technische vereisten meetapparatuur
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-c2c253d8e660cc2b3a493dfd (cited by lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275, lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
De toestellen gebruikt voor het meten van de CO-, O2- en CO2-concentratie in verbrandingsgassen, voor het meten van de temperatuur van de verbrandingsgassen en van de temperatuur van de verbrandingslucht, evenals voor het meten van de onderdruk van de leiding voor de afvoer van verbrandingsgassen voldoen aan de technische eisen van tabel 1 van norm NBN EN 50379-1 voor wat de meting van deze parameters betreft.
De toestellen worden zo ontworpen dat ze aan de volgende voorwaarden voldoen:
1° het is mogelijk om gelijktijdig twee temperatuursensoren aan te sluiten zodat bij verwarmingsketels type C tegelijkertijd de temperatuur van de verbrandingsgassen en die van de omgevingslucht gemeten kan worden;
2° de toestellen kunnen ofwel een afdruk maken waarop de resultaten van de uitgevoerde metingen en de datum en het uur waarop deze uitgevoerd werden, vermeld staan, ofwel deze resultaten doorsturen zonder dat ze gewijzigd kunnen worden naar een informaticaprogramma dat verslagen en attesten kan genereren.
Voor het opmeten van de verschillende parameters worden uitsluitend meettoestellen gebruikt die voldoen aan de volgende minimale technische specificaties :
Parameter | Toestel | Resolutie | Absolute fout
Rookindex | Een lekdichte rookindexpomp, filterpapier, referentieschaal | | 1
Zuurstof (O2) | Een zuurstofanalysator | 0,1 % | ±0,3 %
Koolstofdioxide (C O2) | Een koolstofdioxideanalysator | 0,1 % | ± 0,3 %
Koolstofmonoxide (CO) | Een koolstofmonoxide-analysator | 1 ppm | ± 20 ppm
Rookgastemperatuur Omgevingstemperatuur | Een thermometer | 1 °C | ± 3 °C
Druk in het rookgasafvoerkanaal | Een drukmeter | 1 Pa | ± 2 Pa
De verschillende meettoestellen bevinden zich steeds in goede staat van werking en onderhoud.
Vóór elke meting wordt het meettoestel gecontroleerd (goede werking, lekdichtheid) en gekalibreerd (nulpuntinstelling) volgens de voorschriften van de fabrikant. De erkende technicus moet de door hem gebruikte meettoestellen tonen aan de toezichthouder wanneer hem daar om gevraagd wordt.
Elektronische meetapparatuur wordt minstens eenmaal om de twee jaar door de fabrikant of invoerder ervan nagekeken en geijkt. De fabrikant of invoerder bevestigt na controle van het apparaat een klever op de toegangswegen tot het toestel. Op deze klever wordt de datum van de laatste controle en de uiterlijke datum van de eerstvolgende controle genoteerd. De fabrikant of invoerder maakt een zogenaamd attest van goede werking van het toestel op. Dit attest van goede werking bevindt zich steeds bij het desbetreffende apparaat. De erkende technicus moet het attest tonen aan de toezichthouder wanneer hem daar om gevraagd wordt.
Art. (vanaf 2019-10-01)
Eenheden, conversies en berekeningsformules
1 Druk Eenheid: Pa (Pascal)
Omzettingen | 1 mm H2O = 9,81 Pa 1 bar = 100.000 Pa 1 mbar = 1 hPa 1 mm Hg = 13,6 mm H2O
2 Temperatuur Eenheid: °C (graden Celsius) Omzettingen: T (in Kelvin) = t (in °C) + 273
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e7c3b8ad68492e012d6b0283 (context by lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275, lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb, lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
§ 1. De erkende technicus voert de onderhoudsbeurt van een centraal stooktoestel uit volgens de regels van goed vakmanschap. Hij houdt rekening met de onderhoudsinstructies van de fabrikant van het stooktoestel.
De controleproeven omtrent de goede staat van werking, opgenomen in hoofdstuk I van bijlage I bij dit besluit, voert hij uit volgens de instructies van de fabrikant, met apparatuur die minstens voldoet aan de technische specificaties, opgenomen in hoofdstuk II van bijlage I bij dit besluit. Hij houdt daarbij rekening met de voorschriften van hoofdstuk I van bijlage I bij dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-5b1ebba03d7c0f35c00e493f (cited by lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
3 Vloeibare brandstof : conversie van het CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 4) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
3.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g %O2) = [(21-g) / (21 - Y)] * M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y Y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
3.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
| O2 = 0 % | CO
| | 1 ppm = 1 mg/m3 | 1,101 mg/kWh 0,889 mg/kWh
4 Berekening van het verbrandingsrendement Het verbrandingsrendement (η Hi) wordt berekend met de volgende formule: η Hi = 100 - [(tg -ta) * (A2/(21 - %O2) + B)]
met | %O2 = zuurstofpercentage gemeten in de verbrandingsgassen (volumeprocent) tg = temperatuur van de verbrandingsgassen ta = temperatuur van de verbrandingslucht (omgevingstemperatuur) A2 en B = parameters afhankelijk van de brandstof:
brandstof | A2 | B
aardgas | 0,65 | 0,009
propaan | 0,63 | 0,008
stookolie | 0,68 | 0,007
5 Gasvormige brandstof : conversie van het gemeten CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 5) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
5.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g% O2) = [ (21 - g) / (21 - y) *M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
5.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
O2 = 0% | CO | Aardgas (G20) | Aardgas (G25) | LPG (G30)
1 ppm = 1 mg/m3 | 1,074 mg/kWh 0,859 mg/kWh | 1,095 mg/kWh 0,875 mg/kWh | 1,091 mg/kWh 0,872 mg/kWh
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-fabc6133cefcb4c3c487864e (context by lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
§ 1. ...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-c7b79eb9c3017a58b79a22d4 (cited by lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
§ 2. Als het uitvoeren van de controleproeven omtrent de goede staat van werking op een centraal stooktoestel, dat vóór 1 juni 2007 voor het eerst in gebruik genomen werd, gevoed met gasvormige brandstof, niet mogelijk is, wegens afwezigheid van de vereiste meetopening en de technische onmogelijkheid tot het aanbrengen van een meetopening, inzonderheid bij een stooktoestel aangesloten als type C, dan motiveert de technicus dit omstandig. In dit geval vervallen de controleproeven omtrent de goede staat van werking.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-369d5282cb3bdaa8f610fddf (context by lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
ART. 33. (vanaf 2014-10-04)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-fa551b41682a182ef68991cc (cited by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b, lk-8d38ee07-6384-49fb-96da-77e7d462ba82, lk-d4d29b2f-406c-4b2e-ba9a-bf93a8af3761)

```text
ART. 8. (vanaf 2016-09-05)
Gebruik en onderhoud van een centraal stooktoestel
De gebruiker van een centraal stooktoestel moet :
1° uitsluitend de brandstof gebruiken waarvoor dit toestel gebouwd en afgesteld is;
2° het nodige doen om dit toestel steeds in goede en veilige staat van werking te houden;
3° de gebruikersinstructies van de fabrikant van het centrale stooktoestel respecteren;
4° Het centraal stooktoestel periodiek een onderhoudsbeurt laten geven in overeenstemming met de bepalingen in onderstaande tabel :
Centraal stooktoestel gevoed met | Nominaal vermogen V | Onderhoudsfrequentie | Onderhoud moet worden uitgevoerd door
Vaste brandstof | Alle | Jaarlijks | geschoolde vakman
Vloeibare brandstof | >= 20 kW | Jaarlijks | erkende technicus vloeibare brandstof
Gasvormige brandstof | >= 20 kW | Tweejaarlijks | erkende technicus gasvormige brandstof gasketels met niet-premix- of premixbrander : niveau GI of GII, gasketels met ventilatorbrander : niveau GII
De tijd tussen twee opeenvolgende onderhoudsbeurten mag niet langer zijn dan de weergegeven onderhoudsfrequentie, vermeerderd met 3 maanden. Die vermeerdering verstoort de onderhoudsfrequentie, vermeld in het eerste lid, niet.
Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;
Als bij de onderhoudsbeurt, vermeld in artikel 13, het rookgasafvoerkanaal gereinigd en gecontroleerd moet worden, zal dat voorafgaand aan de reinigingsbeurt van het centrale stooktoestel gebeuren. Als de technicus de reiniging en controle van het rookgasafvoerkanaal niet zelf uitvoert, zal het reinigingsattest daarvan aan de erkende technicus worden voorgelegd.
5° zodanig stoken dat de hinder en de uitstoot aan verontreinigende stoffen zo klein mogelijk is.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-a3d94733eea2e54e9ea2cb23 (cited by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b, lk-8d38ee07-6384-49fb-96da-77e7d462ba82, lk-d4d29b2f-406c-4b2e-ba9a-bf93a8af3761)

```text
ART. 4. (vanaf 2019-10-01)
Goede en veilige staat van werking van een centraal stooktoestel, gevoed met vloeibare brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-3574c89d072026b89fddfbe6 (cited by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
§ 1. Een centraal stooktoestel, gevoed met vloeibare brandstof, wordt geacht in goede staat van werking te zijn, indien het zo is afgesteld dat :
1° geen spoor van brandstof, rokende roetdeeltjes of samengeklonterde gesuspendeerde deeltjes zichtbaar is op het filterpapier dat gebruikt wordt om de rookindex van de verbrandingsgassen te bepalen, wat kan blijken uit een gele verkleuring van het filterpapier of een afzetting van zwarte deeltjes;
2° in het rookgasafvoerkanaal geen condensatie optreedt, tenzij het ervoor is voorzien;
3° voldaan is aan de in de volgende tabel weergegeven eisen voor de rookindex van de rookgassen, het gehalte aan koolstofmonoxide (CO) van de rookgassen en het verbrandingsrendement op basis van de onderste verbrandingswaarde van de brandstof (Hi). De metingen moeten worden uitgevoerd wanneer het toestel op bedrijfstemperatuur is.
| maximale rookindex (Bacharach) | maximaal CO-gehalte (mg/kWh) | minimaal verbrandingsrendement (Hi) (%)
centraal stooktoestel gevoed met vloeibare brandstof | 1 | 150 | 90
De berekening van het gehalte aan koolstofmonoxide (CO) gebeurt zoals aangegeven in bijlage II bij dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-710f9ce088fbe0488e3d5d0a (cited by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
§2. Een centraal stooktoestel aangesloten als type B, gevoed met vloeibare brandstof, wordt geacht in veilige staat van werking te zijn als:
1° het rookgasafvoerkanaal volgens de code van goede praktijk geplaatst werd en de goede werking ervan altijd verzekerd is, en in het rookgasafvoerkanaal steeds voldoende lage druk heerst voor een vlotte afvoer van de rookgassen. Voor centrale stooktoestellen waarbij de rookgassen worden afgevoerd op basis van natuurlijke trek betekent dit een druk van minstens -5 Pa bij werking bij normale weersomstandigheden;
2° het stooklokaal voldoende verlucht is en er voldoende aanvoer is van verbrandingslucht. Voor stooktoestellen met een vermogen kleiner dan 70 kW betekent dit een lage en hoge verluchting met een nuttige (onbelemmerde) oppervlakte van respectievelijk minstens 3 cm²/kW nominaal geïnstalleerd stooktoestelvermogen en 1 cm²/kW nominaal geïnstalleerd stooktoestelvermogen, welke beiden niet kleiner mogen zijn dan 50 cm², als er geen andere waarden bepaald zijn in de code van goede praktijk. Voor stooktoestellen met een vermogen groter dan of gelijk aan 70 kW betekent dit een verluchting met een nuttige (onbelemmerde) oppervlakte van minstens 150 cm² per 17,5 kW nominaal geïnstalleerd stooktoestelvermogen, als er geen andere waarde bepaald is in de code van goede praktijk.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-270d7e5e132af13c62853f59 (cited by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
§3. Een centraal stooktoestel aangesloten als type C, gevoed met vloeibare brandstof, wordt geacht in veilige staat van werking te zijn als:
1° de rookgasafvoerende delen geplaatst zijn volgens de code van goede praktijk, en de goede werking en de dichtheid ervan steeds verzekerd zijn;
2° de ventilatie van het stooklokaal in overeenstemming is met de code van goede praktijk.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-f8765eaa4f2818f1a69373fd (context by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
ART. 5. (vanaf 2019-10-01)
Goede en veilige staat van werking centraal stooktoestel, gevoed met gasvormige brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-7f5340122ad94406b7018ebc (context by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
Art. (vanaf 2019-10-01)
Modellen van attesten en rapporten
I. Model van het reiningingsattest
Reinigingsattest
II. Model van het verbrandingsattest
Verbrandingsattest
III. Model van het keuringsrapport
Keuringsrapport
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-90298e95a41ddebbb720ec71 (context by lk-c67d3364-b2da-433d-9f3b-5687ac700ae5)

```text
§ 4. Een centraal stooktoestel aangesloten altype C, gevoed met gasvormige brandstof, wordt geacht in veilige staat van werking te zijn indien :
1° de rookgasafvoerende delen geplaatst zijn volgens de code van goede praktijk, en de goede werking en de dichtheid ervan steeds verzekerd zijn;
2° de dichtheid van de toevoerleiding van de gasvormige brandstof steeds verzekerd is;
3° de ventilatie van het stooklokaal in overeenstemming is met de code van goede praktijk.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-8fd9c3689693bf58dd2cf46b (cited by lk-c67d3364-b2da-433d-9f3b-5687ac700ae5)

```text
ART. 6. (vanaf 2019-10-01)
Goede en veilige staat van werking centraal stooktoestel, gevoed met vaste brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-b737739bfa8abc711e08037b (cited by lk-c67d3364-b2da-433d-9f3b-5687ac700ae5)

```text
§ 1. Een centraal stooktoestel, gevoed met vaste brandstof, wordt geacht in goede staat van werking te zijn, indien het voldoet aan de voorwaarde dat het slechts zelden en op kortstondige wijze hinderlijke en milieuverontreinigende rook verspreidt.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-613e820b61420953290a7c64 (context by lk-8d38ee07-6384-49fb-96da-77e7d462ba82, lk-d4d29b2f-406c-4b2e-ba9a-bf93a8af3761)

```text
ART. 37. (vanaf 2014-10-04)
...
```

### flemish-dabm-decree-1995 p-32602ec73e18d0a88a2847b2 (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 2.1.24bis. (vanaf 2006-06-24)
Een gemeentelijk milieubeleidsplan als vermeld in artikel 2.1.21 wordt een eerste keer opgesteld in 2007. Op dat ogenblik kan ook gekozen worden voor een bekrachtiging of actualisering van het bestaande gemeentelijk milieubeleidsplan, eventueel gekoppeld aan een verlenging van de planperiode. In dit geval volstaat een herzieningsprocedure als vermeld in artikel 2.1.23bis.
```

### flemish-dabm-decree-1995 p-24d7f6a257f74bacc19211c6 (cited by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.1.2. (vanaf 2007-04-30)
Deze titel is van toepassing op milieuschade die wordt veroorzaakt door enige beroepsactiviteit, zoals vermeld in bijlage IV, of op een onmiddellijke dreiging dat dergelijke schade ontstaat als gevolg van een van die beroepsactiviteiten.
Deze titel is eveneens van toepassing op schade aan beschermde soorten en natuurlijke habitats die wordt veroorzaakt door enige andere dan de in bijlage IV vermelde beroepsactiviteiten, alsook op de onmiddellijke dreiging dat dergelijke schade ontstaat als gevolg van een van die andere beroepsactiviteiten, op voorwaarde dat kan worden aangetoond dat de exploitant in gebreke of nalatig is geweest.
```

### flemish-dabm-decree-1995 p-b60c072f2d1c399733f7ec6f (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.1.3. (vanaf 2007-04-30)
Deze titel is van toepassing onverminderd strengere bepalingen met betrekking tot de beroepsactiviteit die onder het toepassingsgebied van deze titel valt.
```

### flemish-dabm-decree-1995 p-67d38bbbe2cfe71506e24860 (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
§ 3. Deze titel is niet van toepassing op activiteiten die uitsluitend de bescherming tegen natuurrampen tot doel hebben.
```

### flemish-dabm-decree-1995 p-0df936122212520ae32b3991 (cited by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
§ 4. Deze titel is niet van toepassing op :
1° schade, die veroorzaakt is door een emissie, een gebeurtenis of een incident die/dat heeft plaatsgevonden vóór 30 april 2007;
2° schade, die veroorzaakt is door een emissie, een gebeurtenis of een incident die/dat heeft plaatsgevonden op of na 30 april 2007, indien de schade het gevolg is van een specifieke activiteit die heeft plaatsgevonden en beëindigd is voor die datum;
3° schade, indien het meer dan dertig jaar geleden is dat de emissie, de gebeurtenis of het incident die/dat tot schade heeft geleid, heeft plaatsgevonden.
```

### flemish-dabm-decree-1995 p-47ddfc217f20cc93e0caa41b (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
§ 5. Deze titel is niet van toepassing op nucleaire risico's en op milieuschade, of op de onmiddellijke dreiging dat dergelijke schade ontstaat, als gevolg van activiteiten waarop het verdrag tot oprichting van de Europese Gemeenschap voor Atoomenergie van toepassing is, of als gevolg van een incident of activiteit waarvoor de aansprakelijkheid of schadevergoeding binnen de werkingssfeer valt van een van de volgende internationale overeenkomsten, met inbegrip van toekomstige wijzigingen daarvan :
1° het Verdrag van Parijs van 29 juli 1960 inzake wettelijke aansprakelijkheid op het gebied van de kernenergie alsook het Verdrag van Brussel van 31 januari 1963 tot aanvulling van het Verdrag van Parijs;
2° het Verdrag van Wenen van 21 mei 1963 inzake de wettelijke aansprakelijkheid voor kernschade;
3° het Verdrag van 12 september 1997 inzake aanvullende vergoeding voor kernschade;
4° het gezamenlijk protocol van 21 september 1988 betreffende de toepassing van het verdrag van Wenen en het Verdrag van Parijs;
5° de overeenkomst van Brussel van 17 december 1971 inzake de wettelijke aansprakelijkheid op het gebied van het zeevervoer van nucleaire stoffen.
```

### flemish-dabm-decree-1995 p-f5e6b5156f425cb875d2eef1 (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
§ 4. Voor de gevallen waarin de exploitant zich beroept op het verweermiddel bedoeld in artikel 15.5.3 dient de exploitant de kosten in eerste instantie te verhalen op de derde. Wanneer niet kan worden vastgesteld wie de derdeveroorzaker is of deze niet solvabel is om de kosten geheel of gedeeltelijk te dragen, kan de exploitant zijn kosten of het niet-invorderbaar deel ervan verhalen overeenkomstig de in § 1, tweede lid, bedoelde maatregelen.
```

### flemish-dabm-decree-1995 p-1643808945070f14d1a93f48 (cited by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.5.2. (vanaf 2007-04-30)
De bepalingen van dit hoofdstuk zijn niet van toepassing op bodemschade.
```

### flemish-dabm-decree-1995 p-dd44dcca16973d502c7c6472 (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.5.3. (vanaf 2007-04-30)
Een exploitant is niet verplicht de kosten van de overeenkomstig deze titel genomen maatregelen te dragen, indien hij kan bewijzen dat de milieuschade of de onmiddellijke dreiging dat dergelijke schade ontstaat veroorzaakt is door een derde, ondanks het feit dat passende veiligheidsmaatregelen waren getroffen en voorzover de betrokken derde geen rechtsvoorganger, vertegenwoordiger, aangestelde of uitvoeringsagent is van de exploitant.
```

### flemish-dabm-decree-1995 p-84b500804b759f9b1d6946dc (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.3.12. (vanaf 2007-04-30)
De Vlaamse Regering kan nadere regels bepalen ter uitvoering van de bepalingen van dit hoofdstuk, in het bijzonder aangaande de inhoud en de procedure van de informatieplicht van de exploitant en wat het gebruik van de waardebepalingstechnieken betreft.
```

### flemish-dabm-decree-1995 p-63eff049856dae7327812cce (cited by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.4.1. (vanaf 2007-04-30)
De exploitant draagt de kosten van de overeenkomstig deze titel genomen maatregelen, onverminderd de eventuele latere toepassing van artikelen 15.5.1 tot en met 15.5.6.
De maatregelen die door de bevoegde instantie worden genomen op grond van artikelen 15.8.4 tot en met 15.8.7 laten deze verplichting voor de betrokken exploitant op grond van deze titel, alsook de maatregelen inzake staatssteun, onverlet.
```

### flemish-dabm-decree-1995 p-6c84a2676f0a9e39de9162b3 (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.4.2. (vanaf 2007-04-30)
Wanneer één en dezelfde schade of onmiddellijke dreiging van schade door meerdere partijen wordt veroorzaakt, zijn de partijen hoofdelijk gehouden tot het dragen van de kosten.
```

### flemish-dabm-decree-1995 p-848391baee0d4e4cfa2c5c05 (cited by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.5.1. (vanaf 2007-04-30)
```

### flemish-dabm-decree-1995 p-064f25c6cef279d54dd0aae8 (cited by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
§ 1. Voor de gevallen waarin de exploitant meent te voldoen aan de voorwaarden vermeld in de artikelen 15.5.3, 15.5.4, 15.5.5 of 15.5.6, betekent de exploitant zijn gemotiveerd standpunt tot terugbetaling van de gemaakte kosten bij aangetekende brief aan de bevoegde instantie.
Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na het voltooien van de maatregelen.
```

### flemish-dabm-decree-1995 p-1669313298e3d3c4c3588036 (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
§ 2. De bevoegde instantie onderzoekt het gemotiveerde standpunt en oordeelt of de exploitant voldoet aan de gestelde voorwaarden.
De bevoegde instantie stelt die exploitant in kennis van haar beslissing binnen een termijn van zestig dagen na ontvangst van het gemotiveerde standpunt.
```

### flemish-dabm-decree-1995 p-9079e25b415a787c174b1592 (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.5.5. (vanaf 2007-04-30)
De exploitant behoeft niet de kosten te dragen van de herstelmaatregelen die op grond van deze titel worden genomen, indien hij bewijst dat hij :
1° niet in gebreke of nalatig is geweest;
2° de milieuschade is veroorzaakt door een emissie of gebeurtenis die uitdrukkelijk is toegestaan op grond van, en geheel in overeenstemming is met de voorwaarden van, een vergunning die is verleend bij of krachtens de toepasselijke federale en gewestelijke bepalingen en uitvoeringsbesluiten welke uitvoering geven aan de in bijlage IV genoemde wettelijke maatregelen van de Gemeenschap, als toegepast op de datum van de emissie of de gebeurtenis.
```

### flemish-dabm-decree-1995 p-ea4cd6ded2ea994efaff6efb (cited by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.5.6. (vanaf 2007-04-30)
De exploitant behoeft niet de kosten te dragen van de op grond van deze titel genomen herstelmaatregelen, indien hij bewijst dat hij :
1° niet in gebreke of nalatig is geweest;
2° de milieuschade is veroorzaakt door emissies of activiteiten of alle manieren waarop een product tijdens een activiteit wordt gebruikt, waarvan de exploitant kan bewijzen dat die op grond van de stand van de wetenschappelijke en technologische kennis op het tijdstip dat zij plaatsvonden, niet als schadelijk werden beschouwd.
```

### flemish-dabm-decree-1995 p-1b8e17f261b2201c1aced839 (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.6.2. (vanaf 2007-04-30)
Het verzoek om maatregelen gaat vergezeld van de relevante informatie en gegevens ter ondersteuning van de opmerkingen die met betrekking tot de milieuschade in kwestie worden voorgelegd.
```

### flemish-dabm-decree-1995 p-0c5b43377ccbfbb8879a13bf (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.1.5. (vanaf 2007-04-30)
Deze titel is niet van toepassing op gevallen van lichamelijk letsel, schade aan particuliere eigendom of economisch verlies en geeft aldus personen geen recht op schadevergoeding vanwege milieuschade of een onmiddellijke dreiging van dergelijke schade.
```

### flemish-dabm-decree-1995 p-66141f022ed68bda21fc7402 (cited by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
ART. 15.1.6. (vanaf 2007-04-30)
```

### flemish-dabm-decree-1995 p-3103376ea0b3108c501eeabf (context by lk-2b0e8be6-a256-4ab1-98bf-25f7f645ce4f)

```text
§ 1. Deze titel is niet van toepassing op milieuschade, of op de onmiddellijke dreiging dat dergelijke schade ontstaat, als gevolg van :
1° een oorlogshandeling, vijandelijkheden, burgeroorlog of oproer;
2° een natuurverschijnsel dat uitzonderlijk, onontkoombaar en onafwendbaar is.
```

