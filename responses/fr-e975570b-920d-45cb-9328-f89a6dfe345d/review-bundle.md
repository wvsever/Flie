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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.2,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e

- inputSha256: `1ec726819a9e3aa470d3375dd78ddf97aaa015899a649098372a6cc177b9c42e`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-abdb2b10be22d9bb27f515b4 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-865fdc76b862ff1e0005fc5a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d76ec42f90ae4afa0fa803dc (cited), vat-royal-decrees-fisconet-collection-2026-02/p-aaf329525e79de63276bc217 (context), vat-royal-decrees-fisconet-collection-2026-02/p-af90157d5ae36b4dadd0b468 (context), vat-royal-decrees-fisconet-collection-2026-02/p-95cd01ac0861d72a1ba3fab2 (context), vat-royal-decrees-fisconet-collection-2026-02/p-239950245ecfc6e5d2eb2460 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-c781c491d2c86732a5934a00 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-444f100db7dc3c6c6385fd87 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e","kind":"financial","title":"Non-proportional VAT fines for invoices (royal decree no. 44 of 9 July 2012, annex section 2, I, as in the FisconetPlus collection): an invoice or replacing document not drawn up or not issued within the prescribed period costs, per invoice, EUR 50 (maximum EUR 500) for a first offence, EUR 125 (maximum EUR 1,250) for a second and EUR 250 (maximum EUR 5,000) for later offences; another invoicing breach (B) costs, per invoice, EUR 25 (minimum EUR 50, maximum EUR 250) for a first offence that is purely accidental or harms no Treasury interest, EUR 50 (maximum EUR 500) for another first offence, EUR 125 (maximum EUR 1,250) for a second and EUR 250 (maximum EUR 5,000) for later offences; under arts. 2 and 3 of the same decree, the highest fine is doubled (up to EUR 5,000 per offence) when the offence was committed to evade tax, and the same offences of the four preceding years count in setting the fine","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"A. Non établi ou délivré dans le délai prévu par ou en vertu de la Par facture ou document en"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"- 1ère infraction : 50 EUR"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"avec un maximum de 500"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"- 2ème infraction : 125 EUR"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"avec un maximum de 1.250"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"- infractions suivantes : 250"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"5.000 EUR"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"B. Ne satisfait pas à une autre obligation prévue par ou en vertu Par facture ou document en"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"* Purement accidentelle"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"préjudice aux intérêts"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"du Trésor : 25 EUR"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"59264,Numac: 2025005169) à partir du 01.01.2026 (Art. 6, AR 08.07.2025))"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-abdb2b10be22d9bb27f515b4","quote":"(Le texte de l’AR n° 44, Annexe, Section 2, I, C., est inséré (Art. 5, AR 08.07.2025, M.B.14.07.2025, p."},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"avec un minimum de"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d76ec42f90ae4afa0fa803dc","quote":"50 EUR et un\nmaximum de 250 EUR"},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d76ec42f90ae4afa0fa803dc","quote":"* Autre : 50 EUR avec un\nmaximum de 500 EUR"},{"id":"e17","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d76ec42f90ae4afa0fa803dc","quote":"- 2ème infraction : 125 EUR\navec un maximum de 1.250\nEUR"},{"id":"e18","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d76ec42f90ae4afa0fa803dc","quote":"- infractions suivantes : 250\nEUR avec un maximum de\n5.000 EUR"},{"id":"e19","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-239950245ecfc6e5d2eb2460","quote":"Lorsque l’infraction a été commise dans le but d’éluder la taxe, le montant de l’amende la plus élevée prévu\npour cette infraction est doublé sans pouvoir dépasser 5.000 euros par infraction."},{"id":"e20","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c781c491d2c86732a5934a00","quote":"Pour la détermination du montant de l’amende à appliquer, les mêmes infractions sont prises en\nconsidération pendant une période de quatre années précédant le moment où l’infraction est commise."},{"id":"e21","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c781c491d2c86732a5934a00","quote":"Les infractions sont considérées comme des premières infractions lorsque des mêmes infractions n’ont pas\nété réprimées préalablement à la date où elles ont été commises."},{"id":"e22","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-865fdc76b862ff1e0005fc5a","quote":"59264,Numac: 2025005169) à partir du 01.01.2026"},{"id":"e23","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-239950245ecfc6e5d2eb2460","quote":"(Le texte de l’AR n° 44, dd. 09.07.2012, article 2, est applicable à partir du 01.07.2012"},{"id":"e24","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c781c491d2c86732a5934a00","quote":"(Le texte de l’AR n° 44, dd. 09.07.2012, article 3, est applicable à partir du 01.07.2012"}],"actor":{"text":"A taxable person required to issue invoices or replacing documents under VAT rules.","evidenceIds":["e1"]},"action":{"text":"Is liable, per invoice or replacing document, to fixed fines when the invoice is not drawn up or issued in time (A) or another invoicing obligation is not met (B).","evidenceIds":["e1","e8"]},"conditions":[{"text":"Point A: invoice or replacing document not drawn up or issued within the period set by or under the regulations.","evidenceIds":["e1"]},{"text":"Point B: any other obligation set by or under the regulations not met, except offences covered by other sections; a first offence that is purely accidental or harms no Treasury interest is fined at the lowest rate, other first offences at the next rate.","evidenceIds":["e8","e9","e10","e11","e16"]},{"text":"Art. 3 of royal decree no. 44: to set the fine, the same offences committed during the four years before the offence are taken into account; offences are first offences when the same offences were not penalised before the date on which they were committed.","evidenceIds":["e20","e21"]}],"exceptions":[{"text":"Art. 2 of royal decree no. 44: where the offence was committed with the aim of evading the tax, the highest fine provided for that offence is doubled, without exceeding EUR 5,000 per offence.","evidenceIds":["e19"]}],"timing":[{"text":"Point C of the same section (no technical means to issue and receive a structured electronic invoice) was inserted with effect from 1 January 2026 by the royal decree of 8 July 2025, per the collection's note at the head of the section.","evidenceIds":["e13","e12"]}],"quantities":[{"text":"Point A, per invoice: first offence EUR 50 (max EUR 500), second EUR 125 (max EUR 1,250), later offences EUR 250 (max EUR 5,000).","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Point B, per invoice: first offence purely accidental or harming no Treasury interest EUR 25 (minimum EUR 50, maximum EUR 250); other first offence EUR 50 (max EUR 500); second EUR 125 (max EUR 1,250); later offences EUR 250 (max EUR 5,000).","evidenceIds":["e9","e10","e11","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-d2274a9d594fac146491c3e36cc6d630 (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-865fdc76b862ff1e0005fc5a. The note on point C starts in the previous passage p-abdb2b10be22d9bb27f515b4 (context, cited for its first line only).","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","The amounts of point B after 'avec un minimum de' are in context passage p-d76ec42f90ae4afa0fa803dc and are cited from it (e15 to e18); point C (EUR 1,500 / 3,000 / 5,000), in the same passage, is not claimed here; point C is also covered by lk-61500d54-6e57-4df6-aa6c-2dab83479fec (Dutch text of the royal decree of 8 July 2025). The rule that a second offence counts only if found at least three months after the previous fine follows point C (p-af90157d5ae36b4dadd0b468); whether it also applies to points A and B is not clear from the layout.","Table cells are split over several extracted lines; amounts and maxima were matched by their order in the PDF and must be checked against the original. The VAT Code provision that these fines enforce (art. 70 § 4) and the deadline to issue invoices (royal decree no. 1) were not read in this batch.","For Flie: if Flie issues invoices, a late or missing invoice is the company's risk; Flie can warn the office about finished work orders that have not been invoiced but must not claim compliance.","LR5 improvement 2026-12-11: point B completed from context passage p-d76ec42f90ae4afa0fa803dc (minimum EUR 50 and maximum EUR 250 for the accidental first offence; EUR 50/500, EUR 125/1,250 and EUR 250/5,000 for the other steps) in the title and quantities.","LR5 improvement 2026-12-11: added art. 2 (doubling of the highest fine, up to EUR 5,000 per offence, where the aim was to evade tax) as an exception and art. 3 (four-year look-back; first offence where the same offences were not penalised before) as a condition, quoted from p-239950245ecfc6e5d2eb2460 and p-c781c491d2c86732a5934a00 of the same collection, and qualified the title. How art. 3 combines with the three-month rule printed after point C was not determined.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e22","e23","e24"],"note":"Section 2, I, of the annex to royal decree no. 44 was last amended from 1 January 2026 (insertion of point C, which this record mentions). Points A and B, and arts. 2 and 3 (1 July 2012), are older. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3046470d-fa43-495b-98fe-9f0ebae82cef

- inputSha256: `72ab3137f9a8781ff250fa20da56c2c9819a3b1d4645f682206e1c37b1eff16a`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-6c00bed26e6781d7fd805a7b (context), vat-royal-decrees-fisconet-collection-2026-02/p-5643ab171a308fccf38fc0c1 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-4e0df6b9c73c484a6475527c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-3173aacaae397d69c4956130 (context), vat-royal-decree-2025-12-17/p-6ad713955179c29b278b6615 (context), vat-royal-decree-2025-12-17/p-8327c79033a12f2ce2455064 (cited), vat-royal-decree-2025-12-17/p-1818cdd815e78e481c157441 (context), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3046470d-fa43-495b-98fe-9f0ebae82cef","kind":"obligation","title":"Royal decree no. 8 on VAT rounding, arts. 1-2 (unofficial FisconetPlus coordination, marked 'Droit futur disponible à partir du 01.01.2026'): VAT amounts with more than two decimals are rounded to the nearest cent (up from a third decimal of 5) per document on invoices and other VAT documents and per box of the returns, or per item or rate for accounting reasons; structured e-invoices under VAT Code art. 53, § 2bis instead follow the rounding rules of the e-invoicing standards; deductible-share and restitution amounts are rounded the same way","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-5643ab171a308fccf38fc0c1","quote":"Lorsque le montant de la taxe due comprend une fraction d'euro avec plus de deux décimales, cette fraction\ndoit être arrondie au cent supérieur ou inférieur, selon que la troisième décimale atteint ou n'atteint pas 5."},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-5643ab171a308fccf38fc0c1","quote":"par document, dans tous les cas où le montant de la taxe doit être mentionné soit sur une facture ou un\nautre document dressé en exécution du Code"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-5643ab171a308fccf38fc0c1","quote":"par rubrique des déclarations prévues"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-5643ab171a308fccf38fc0c1","quote":"L'arrondissement peut toutefois, pour des raisons d'organisation comptable, être opéré par bien ou service,\npar taux de taxe ou autrement, pour autant qu'il soit fait conformément à l'alinéa 1er."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-5643ab171a308fccf38fc0c1","quote":"les factures électroniques structurées émises en vertu de l'article 53, §\n2bis, du Code sont soumises aux règles d'arrondissement faisant partie des normes visées à l'article 13ter"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-5643ab171a308fccf38fc0c1","quote":"(Droit futur disponible à partir du 01.01.2026, voir l'historique)"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4e0df6b9c73c484a6475527c","quote":"le résultat du calcul effectué pour déterminer la partie de la taxe déductible en vertu des articles 45 à\n49 du Code"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4e0df6b9c73c484a6475527c","quote":"le montant de la taxe à restituer et à inscrire soit dans le document rectificatif prévu par l'article 4"},{"id":"e9","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-8327c79033a12f2ce2455064","quote":"Art. 10. Artikel 1 van het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 20 februari 2004, wordt aangevuld met een lid, luidende:"},{"id":"e10","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4e0df6b9c73c484a6475527c","quote":"(Le texte de AR n° 8, article 2, est applicable à partir du 01.01.2002"}],"actor":{"text":"Anyone who states a VAT amount on an invoice or another document drawn up under the VAT Code, in a VAT register or in a VAT return.","evidenceIds":["e2","e3"]},"action":{"text":"Rounds a VAT amount with more than two decimals to the higher or lower cent, according to whether the third decimal reaches 5 or not.","evidenceIds":["e1"]},"conditions":[{"text":"Rounding is done per document (invoice, other VAT document or register entry) and per box of the returns; for accounting reasons it may be done per good or service, per rate or otherwise, as long as the same rounding rule is used.","evidenceIds":["e2","e3","e4"]},{"text":"The same rounding applies to the deductible share computed under VAT Code arts. 45-49 and to the amount to be restituted in a rectifying document or restitution request.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Structured electronic invoices issued under VAT Code art. 53, § 2bis follow the rounding rules that are part of the standards referred to in royal decree no. 1, art. 13ter, instead of paragraphs 1 to 3.","evidenceIds":["e5"]}],"timing":[{"text":"The collection marks the article with 'future law available from 1 January 2026'; the archived text already contains the structured e-invoice paragraph, which reads as the version applying from 1 January 2026, but the history was not checked.","evidenceIds":["e6"]}],"limitations":["Research package rq-256f8c101dedc7772213d41aacf408aa (batch P1-069). Assigned passage p-5643ab171a308fccf38fc0c1; art. 2 (p-4e0df6b9c73c484a6475527c) is in package rq-3ae7e33a891ef2cdaaba8c67e2613871.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 8 of 12 March 1970, 'dernièrement modifié à partir du 01.01.2026' by the royal decree of 17 December 2025. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","Overlap: royal decree no. 8, art. 1 is already recorded from the dedicated FisconetPlus document (source vat-royal-decree-8-art-1, authority LEGISLATION) in lk-7150f264-36d1-46d6-8c2c-81ca3895f62b (text from 1 January 2026) and its version history in lk-400f2731; for art. 1 this proposition repeats them from the secondary collection and adds only art. 2. Related existing propositions from other sources: lk-ad49bad6-2270-4b3b-b268-50cc670ed884 (original explanatory report and repeal marker in the e-invoicing royal decree) and lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068 (circular 2026/C/65, guidance). This proposition records the decree text as printed in the FisconetPlus collection; it agrees with them. The EN 16931 rounding rules themselves were not read. Royal decree no. 1 art. 13ter is in batch P1-068 or earlier batches and was not re-read.","For Flie: any quote, invoice preview or export that shows VAT should round per document (or per line or rate consistently) to the cent with half-up on the third decimal; for structured e-invoices it should follow the EN 16931 / Peppol rules. Display calculations belong in the frontend.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6","e9","e10","e11"],"note":"The paragraph of art. 1 of royal decree no. 8 on structured electronic invoices was added by art. 10 of the royal decree of 17 December 2025, in force on 1 January 2026 (art. 33). The other rounding rules of arts. 1 and 2 are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d

- inputSha256: `d241ef4e0f8caab7da8a0beba8bb22b738db1849363afdc7b3ed832dad0bcc5e`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-f61030a762c0417fc5cf1fa5 (context), vat-royal-decrees-fisconet-collection-2026-02/p-680212bc00290f6b7902920f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-133ccf261a8b5e21a0320b67 (context), vat-royal-decrees-fisconet-collection-2026-02/p-90a5dc356d57043239a0bc94 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-6485a612150b8ad31c5a912e (context), vat-royal-decrees-fisconet-collection-2026-02/p-a8129d20d631b78b861eae92 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-fe090a5d81134fceca139677 (context), vat-royal-decrees-fisconet-collection-2026-02/p-12c2b92b55f4c509713c7f87 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0ec2033c55d7e4d080bcb9ed (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a108d29ece0f283ac43a266a (context), vat-royal-decree-2025-12-17/p-ae205c02d328b3d8a088b5f0 (context), vat-royal-decree-2025-12-17/p-cf14228dc669c540e518421a (cited), vat-royal-decree-2025-12-17/p-564281cf9565cc72d64ef499 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d","kind":"threshold","title":"Small-enterprise VAT exemption scheme, leaving it (royal decree no. 19 of 15 December 2024, art. 5 §§ 1, 3 and 5): if annual turnover exceeds the art. 56ter § 1 amount by at most 10%, the normal regime applies from 1 January of the next year and must be notified by 15 December; a taxable person that habitually carries out art. 56bis § 2 activities is under the normal regime from the first such operation; an option for the normal regime takes effect at the end of the month after the declaration, and a return to the scheme is possible only from 1 January of the second year after","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-680212bc00290f6b7902920f","quote":"§ 1er. Lorsque, au cours d'une année civile, le montant total du chiffre d'affaires dépasse de dix p.c. au"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-680212bc00290f6b7902920f","quote":"maximum le montant visé à l'article 56ter, § 1er, alinéa 1er, du Code, l'assujetti qui fait usage du régime de la"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-680212bc00290f6b7902920f","quote":"franchise de taxe est soumis au régime normal de la taxe dès le 1er janvier de l'année civile qui suit."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-680212bc00290f6b7902920f","quote":"L'assujetti visé à l'alinéa 1er le notifie à l'administration en charge de la taxe sur la valeur ajoutée, au plus tard"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-680212bc00290f6b7902920f","quote":"le 15 décembre de l'année civile en cours, au moyen de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-90a5dc356d57043239a0bc94","quote":"qu'il réalise de manière habituelle des activités visées à l'article 56bis, § 2, alinéa 2, du Code, il est alors soumis"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-90a5dc356d57043239a0bc94","quote":"au régime normal de la taxe dès la première opération réalisée dans le cadre d'une activité habituelle visée à"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-90a5dc356d57043239a0bc94","quote":"L'assujetti visé à l'alinéa 1er le notifie immédiatement à l'administration en charge de la taxe sur la valeur"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-90a5dc356d57043239a0bc94","quote":"L'assujetti peut revenir au régime de la franchise de taxe au plus tôt le 1er janvier de la deuxième année qui"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a8129d20d631b78b861eae92","quote":"§ 5. L'assujetti visé à l'article 56ter, § 1er, du Code peut opter pour le régime normal de la taxe, au moyen"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a8129d20d631b78b861eae92","quote":"de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10. Cette option prend effet à l'expiration du"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a8129d20d631b78b861eae92","quote":"mois qui suit celui au cours duquel cette déclaration est introduite."},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a8129d20d631b78b861eae92","quote":"L'assujetti ne peut revenir au régime de la franchise de taxe avant le 1er janvier de la deuxième année qui suit"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a8129d20d631b78b861eae92","quote":"notifié à l'administration en charge de la taxe sur la valeur ajoutée avant le 15 décembre au moyen de la"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2033c55d7e4d080bcb9ed","quote":"Le présent arrêté entre en vigueur le 1er janvier 2025."},{"id":"e16","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-cf14228dc669c540e518421a","quote":"Art. 26. In artikel 2 van het koninklijk besluit nr. 19 van 15 december 2024"}],"actor":{"text":"A taxable person using the small-enterprise exemption scheme of VAT Code art. 56ter § 1.","evidenceIds":["e2","e10"]},"action":{"text":"Moves to the normal VAT regime and notifies the VAT administration with the declaration of art. 2 or 7bis of royal decree no. 10 when the turnover exceeds the threshold by at most 10% in a calendar year, when it is excluded for habitual art. 56bis § 2, second paragraph activities, or by its own option.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10","e11"]},"conditions":[{"text":"Turnover over the calendar year exceeds the art. 56ter § 1, first paragraph amount by at most ten per cent.","evidenceIds":["e1","e2"]},{"text":"Exclusion: the person habitually carries out the activities of VAT Code art. 56bis § 2, second paragraph.","evidenceIds":["e6"]}],"timing":[{"text":"Excess of at most 10%: normal regime from 1 January of the following calendar year; notification at the latest on 15 December of the current year.","evidenceIds":["e3","e4","e5"]},{"text":"Exclusion for habitual art. 56bis activities: normal regime from the first operation in such an activity, notified immediately; return possible at the earliest on 1 January of the second year after the exclusion began, if those activities have stopped, notified before 15 December with effect on 1 January.","evidenceIds":["e7","e8","e9"]},{"text":"Option for the normal regime: takes effect at the end of the month following the month the declaration is filed; no return to the scheme before 1 January of the second year after the option took effect, notified before 15 December with effect on 1 January of the next year.","evidenceIds":["e11","e12","e13","e14"]}],"quantities":[{"text":"Tolerance: an excess of at most 10% of the threshold amount.","evidenceIds":["e1"]}],"limitations":["Research package rq-296a8549d7eb514f77f9e69117590c8f (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-680212bc00290f6b7902920f, p-90a5dc356d57043239a0bc94, p-a8129d20d631b78b861eae92.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","Art. 5 § 2 (excess of more than 10%: normal regime from the first operation that exceeds the amount, notified immediately) is in passage p-133ccf261a8b5e21a0320b67, outside this batch; it was read only as context and is not claimed here.","The threshold amount is set in VAT Code art. 56ter § 1, not in this decree.","For Flie: Flie does not compute VAT turnover thresholds. If it ever shows invoiced totals per year, it may show them as information for the office, never as a decision on the company's VAT regime.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15","e16"],"note":"Art. 15 of royal decree no. 19 of 15 December 2024: in force on 1 January 2025. The collection shows no amendment of art. 5; the royal decree of 17 December 2025 changed only art. 2. The provisions of the VAT Code to which the decree refers are not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-43e04a97-80d2-4ce0-a63f-981089368d3d

- inputSha256: `2d1efcd226dfb17a4fb94cdb603539d4ea048b7f7b8faf01fa7a03577df66a6f`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-462a347aad2c7a07d37d9e1e (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f8fb6fddcce0bbc4f89040b3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-57701bb9e32be04ea684252f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a1582a0b752cf074d28c633e (cited), vat-royal-decrees-fisconet-collection-2026-02/p-bd9d050d29f3391b0788c148 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-0f1a631815d1c80ac57ede95 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a9ce2a9904e7b2c86e1eb955 (context), vat-royal-decrees-fisconet-collection-2026-02/p-2e578e0140336ebd75296f2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43e04a97-80d2-4ce0-a63f-981089368d3d","kind":"obligation","title":"Royal decree no. 1 art. 20 §§ 1, 3 and 4: for immovable works and assimilated operations (including placing staff at disposal for such work) supplied by a taxable person established in Belgium, a customer that files periodic VAT returns pays the VAT (reverse charge); the invoice omits rate and tax and, unless the customer informed the supplier that it does not file returns, carries the \"Autoliquidation\" mention with a one-month written contest clause","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-f8fb6fddcce0bbc4f89040b3","quote":"le cocontractant de l'assujetti établi en Belgique qui"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-f8fb6fddcce0bbc4f89040b3","quote":"effectue une des opérations indiquées au paragraphe 2, acquitte la taxe due en raison de cette opération"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-f8fb6fddcce0bbc4f89040b3","quote":"lorsqu'il est lui-même un assujetti tenu au dépôt de la déclaration visée à l'article 53, § 1er, alinéa 1er, 2°, du"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-f8fb6fddcce0bbc4f89040b3","quote":"qu'il ne remplit pas les conditions prévues à l'alinéa 1er."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-57701bb9e32be04ea684252f","quote":"§ 2. Est visé tout travail immobilier au sens de l'article 19 § 2, du Code."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a1582a0b752cf074d28c633e","quote":"Est aussi visée la mise à disposition de personnel en vue de l'exécution d'un travail immobilier ou d'une des"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bd9d050d29f3391b0788c148","quote":"justificatifs de l'application du présent article, ne mentionnent pas pour ces opérations le taux et le montant"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bd9d050d29f3391b0788c148","quote":"\"Autoliquidation : En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bd9d050d29f3391b0788c148","quote":"la facture, le client est présumé reconnaître qu'il est un assujetti tenu au dépôt de déclarations périodiques."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bd9d050d29f3391b0788c148","quote":"Sauf collusion entre les parties, l'absence de contestation de la facture par le client décharge la responsabilité"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0f1a631815d1c80ac57ede95","quote":"§ 4. Le cocontractant visé au paragraphe 1er reprend la taxe due en raison de ces opérations dans la"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-462a347aad2c7a07d37d9e1e","quote":"§ 4, est remplacé (Art. 2, AR 17.12.2023"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bd9d050d29f3391b0788c148","quote":"la mention suivante :"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-462a347aad2c7a07d37d9e1e","quote":"(Le texte de l’AR n° 1, article 20, § 4, est remplacé (Art. 2, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du\n01.01.2024"}],"actor":{"text":"Customer of a taxable person established in Belgium that performs immovable works or assimilated operations, when the customer files periodic VAT returns.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Pays the VAT on the operation itself and reports it in the return for the period of chargeability.","evidenceIds":["e2","e11"]},"conditions":[{"text":"Covers every immovable work under VAT Code art. 19, § 2, assimilated installation operations, and making staff available for such work.","evidenceIds":["e5","e6"]},{"text":"A customer identified for VAT but not filing periodic returns must tell the supplier that it does not meet the condition.","evidenceIds":["e4"]},{"text":"The supplier (a different actor) states the operation on its invoice without the rate and amount of tax and, when the customer has not told it that it does not file periodic returns, adds the prescribed \"Autoliquidation\" text with a one-month written contest period.","evidenceIds":["e7","e13","e8","e9"]}],"exceptions":[{"text":"Barring collusion, the customer's failure to contest the invoice discharges the supplier's liability as to the customer's status.","evidenceIds":["e10"]}],"timing":[{"text":"§ 4 replaced from 1 January 2024 according to the publisher.","evidenceIds":["e12"]}],"limitations":["Research package rq-803fece22a71c738b9c6bbb5a51f1d98.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","The full list of art. 20, § 2 operations was only partly read (cited as context). The mention is quoted in French from the secondary collection; the Dutch text of art. 20 with the Dutch mention is archived as vat-royal-decree-1-art-20 and read in lk-0f4cdebe-8a22-4955-8226-21d8258280b7; the German mention was not read.","For Flie: when a company prepares invoice data for construction work for a business customer, Flie may suggest the reverse-charge mention; whether it applies (customer status, nature of work) is the company's decision; never block.","LR5 improvement 2026-12-11: the supplier's invoice duty (art. 20, § 3) moved from the exceptions to a condition naming the supplier as actor; the discharge sentence stays as the exception. A separate record for the supplier's invoice duty was not created in this run.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e14"],"note":"Art. 20 of royal decree no. 1 was last amended from 1 January 2024 (§ 4). The Dutch text dates §§ 1 and 3 from 1 January 2023. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-45ca6d64-1443-413f-ac06-ab595710e50f

- inputSha256: `975361c47dbe85a5ab47b610888481f56dc11f2078f092ca5a5a37f0a4a445de`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-15387cb978e9a2b12f4737b1 (context), vat-royal-decrees-fisconet-collection-2026-02/p-8446b361cfd7ac1bf5692f18 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-7aed784be6c26742620b539a (context), vat-royal-decrees-fisconet-collection-2026-02/p-803816bdec16f120903b421d (context), vat-royal-decrees-fisconet-collection-2026-02/p-a374df273fd7aa9555b38cf2 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-501897cbb966b801002afb6b (context), vat-royal-decrees-fisconet-collection-2026-02/p-74857d56a998bfd2a23c7928 (context), vat-royal-decrees-fisconet-collection-2026-02/p-336e14cd1c27672f9da0a7f6 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-bfbc923c71b6c584a0ee47b0 (context), vat-royal-decrees-fisconet-collection-2026-02/p-29c210928f98ecef4b95afcb (cited), vat-royal-decrees-fisconet-collection-2026-02/p-20535769e6925dcdc335c0bc (context), vat-royal-decrees-fisconet-collection-2026-02/p-ad2e8902b75118ed211a5d76 (context), vat-royal-decrees-fisconet-collection-2026-02/p-1f0f5f7e29f31473e797138b (cited), vat-royal-decree-2025-12-17/p-d7775ff042479dcc46f1c07a (context), vat-royal-decree-2025-12-17/p-227a641459c7579f8d8eefe5 (cited), vat-royal-decree-2025-12-17/p-d9be9fb026400715c64f5fc1 (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45ca6d64-1443-413f-ac06-ab595710e50f","kind":"financial","title":"Proportional VAT fines, reduction scale (royal decree no. 41 of 30 January 1987, art. 1 and table G of the annex): for offences committed after 31 October 1993 the scale is table G for VAT Code art. 70 § 1, table H for § 1bis, table C for § 2, table I for § 3, table E for § 5 and table J for art. 71; the scale does not apply when the offence was committed with intent to evade tax; table G's footnotes attach to particular rows: the footnotes on 'purely accidental irregularities' (for example (7) and (10)) define them as irregularities due to ignorance, error or negligence where good faith cannot be doubted; footnote (8), any part of a month counts as a full month, belongs to the per-month-of-delay fine for weekly-credit infringements on imports (section 2, VIII.4); footnote (9) prorates the EUR 1,250 bracket to the audited period for the row on the import scheme of art. 5, § 3 of royal decree no. 7 (VIII.5)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"L'échelle de réduction des amendes fiscales proportionnelles en matière de taxe sur la valeur ajoutée est fixée:"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"commises après le 31 octobre 1993, au tableau G de l'annexe au présent arrêté, en cas d'infractions"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"visées à l'article 70, § 1er, du Code de la taxe sur la valeur ajoutée;"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"3° au tableau C de l'annexe au présent arrêté, en cas d'infractions visées à l'article 70, § 2, du même Code;"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"Toutefois, l'échelle de réduction prévue aux tableaux A à J de l'annexe au présent arrêté n'est pas applicable"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"en cas d'infractions commises dans l'intention d'éluder ou de permettre d'éluder la taxe."},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a374df273fd7aa9555b38cf2","quote":"(10) Il y a lieu d'entendre par \"irrégularités purement accidentelles\", les irrégularités dues à l'ignorance, l'erreur ou la"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a374df273fd7aa9555b38cf2","quote":"négligence pour lesquelles la bonne foi du contrevenant ne peut être mise en doute."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-336e14cd1c27672f9da0a7f6","quote":"(8) Toute fraction de mois est comptée pour un mois entier."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-336e14cd1c27672f9da0a7f6","quote":"(9) Lorsque la période contrôlée est inférieure ou supérieure à un an, le montant de 1.250 EUR est diminué ou augmenté"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-29c210928f98ecef4b95afcb","quote":"- inférieur ou égal à 1.250 EUR 10 p.c. de la taxe due"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-29c210928f98ecef4b95afcb","quote":"- supérieur à 1.250 EUR 20 p.c. de la taxe due"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-29c210928f98ecef4b95afcb","quote":"A) Exemption invoquée ou appliquée à tort 10 p.c. de la taxe due"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-29c210928f98ecef4b95afcb","quote":"B) Défaut de preuve du droit à l'exemption 10 p.c. de la taxe due"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"commises après le 31 octobre 1993, au tableau H de l'annexe au présent arrêté, en cas d'infractions"},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"visées à l'article 70, § 1erbis, du même Code;"},{"id":"e17","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"commises après le 31 octobre 1993, au tableau I de l'annexe au présent arrêté, en cas d'infractions"},{"id":"e18","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"visées à l'article 70, § 3, du même Code;"},{"id":"e19","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"5° au tableau E de l'annexe au présent arrêté, en cas d'infractions visées à l'article 70, § 5, du même Code;"},{"id":"e20","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"commises après le 31 octobre 1993, au tableau J de l'annexe au présent arrêté, en cas d'infractions"},{"id":"e21","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"visées à l'article 71 du même Code."},{"id":"e22","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1f0f5f7e29f31473e797138b","quote":"4. Infractions en matière de crédit hebdomadaire par mois de retard (8), un"},{"id":"e23","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1f0f5f7e29f31473e797138b","quote":"5. Infractions relatives à l'application ou à l'utilisation à tort"},{"id":"e24","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1f0f5f7e29f31473e797138b","quote":"d'un an (9), est :"},{"id":"e25","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1f0f5f7e29f31473e797138b","quote":"(7) Il y a lieu d'entendre par \"irrégularités purement accidentelles\", les irrégularités dues à l'ignorance, l'erreur ou la"},{"id":"e26","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-227a641459c7579f8d8eefe5","quote":"Art. 30. In de bepaling onder 5 van rubriek VIII van afdeling 2 van tabel G van de bijlage bij hetzelfde besluit, vervangen bij het koninklijk besluit van 29 juni 2021, wordt het eerste lid vervangen als volgt:"},{"id":"e27","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-227a641459c7579f8d8eefe5","quote":"van het koninklijk besluit nr. 7 van 29 december 1992 met betrekking tot de invoer van goederen voor de toepassing van de belasting over de toegevoegde waarde bedoelde verleggingsregeling of met het ten onrechte inroepen van die regeling."},{"id":"e28","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"},{"id":"e29","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Art. 33. Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."},{"id":"e30","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8446b361cfd7ac1bf5692f18","quote":"(Le texte de l’AR n° 41, article 1, est applicable à partir du 01.11.1993"}],"actor":{"text":"The VAT administration when setting a proportional VAT fine.","evidenceIds":["e1"]},"action":{"text":"Reduces proportional VAT fines according to the tables of the annex, table G for offences under VAT Code art. 70 § 1 committed after 31 October 1993; table H applies to art. 70 § 1bis, table C to § 2, table I to § 3, table E to § 5 and table J to art. 71.","evidenceIds":["e1","e2","e3","e4","e15","e16","e17","e18","e19","e20","e21"]},"conditions":[{"text":"'Purely accidental irregularities' means irregularities due to ignorance, error or negligence where the offender's good faith cannot be doubted (footnote (10), attached to section 2, XI.2 A; footnote (7) on another row has the same wording).","evidenceIds":["e7","e8","e25"]}],"exceptions":[{"text":"The reduction scale of tables A to J does not apply to offences committed with intent to evade tax or to allow tax to be evaded.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The first paragraph of section 2, VIII.5 of table G was replaced by art. 30 of the royal decree of 17 December 2025 (chapter 7; the Justel record gives entry into force on 10 January 2026, art. 33 sets other dates only for chapter 4 and art. 11). From 10 January 2026 it reads, in the authentic Dutch text, infringements in connection with applying the reverse-charge scheme of art. 5, § 3 of royal decree no. 7 of 29 December 1992 or with wrongly invoking that scheme. The wording quoted in e23 (collection, French: 'Infractions relatives à l'application ou à l'utilisation à tort' of the payment-deferral scheme) is the earlier text, which the collection still prints; it identifies the row only and is not current wording. Footnote (9) and the amounts of the row were not changed by art. 30.","evidenceIds":["e23","e26","e27","e28","e29"]}],"quantities":[{"text":"Example rows of table G section 1: a bracket of at most EUR 1,250 and above EUR 1,250 of tax due per audited year (10% or 20% of the tax due in the row shown); exemption under arts. 39bis, 39ter or 42 wrongly claimed or applied, or no proof of the right to exemption: 10% of the tax due.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Footnote (8): any part of a month counts as a whole month, for the fine per month of delay on weekly-credit infringements (section 2, VIII.4). Footnote (9): the EUR 1,250 bracket is reduced or increased in proportion when the audited period is shorter or longer than one year, for the row on the import scheme of art. 5, § 3 of royal decree no. 7 (section 2, VIII.5).","evidenceIds":["e9","e10","e22","e23","e24"]}],"limitations":["Research package rq-d2274a9d594fac146491c3e36cc6d630, rq-dca2b8c6c799a3be4ca2eb3433a746cf (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-8446b361cfd7ac1bf5692f18, p-a374df273fd7aa9555b38cf2, p-336e14cd1c27672f9da0a7f6, p-29c210928f98ecef4b95afcb.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","The row heading for the 10%/20% bracket (late payment by a person not required to file returns) starts in the previous passage of table G, outside this batch; the other rows of table G (including the row on wrongly applying VAT Code art. 51 § 2 and art. 20 of royal decree no. 1, the construction reverse charge, in p-bfbc923c71b6c584a0ee47b0) were seen only as context and are not claimed here.","The collection marks the decree as last amended from 10 January 2026; whether the scale still matches the current wording of VAT Code art. 70 was not verified.","For Flie: wrong VAT rates or wrong reverse-charge mentions are the company's risk; Flie must not decide the VAT treatment of an invoice.","Footnote numbering in table G restarts per page of the collection but is defective on PDF pages 270 to 273 (checked with pdftotext): footnote (6) on page 270 prorates the bracket of section 1, row IV; the '(7)' on row V (page 271) has no footnote (7) on that page; on page 272 '(7)' on section 2, VIII.2 A matches the footnote (7) printed there (purely accidental irregularities), but '(8)' on VIII.3 A has no matching footnote on that page, and the only footnote (8) (page 273) is 'any part of a month counts as a whole month', which fits VIII.4. The attribution of footnotes to rows rests on the page layout and must be checked against the Official Gazette text.","LR5 improvement 2026-12-11: footnotes (8) and (9) of table G are now tied to their rows (section 2, VIII.4 and VIII.5; context passage p-1f0f5f7e29f31473e797138b) instead of being stated as general rules of table G.","LR5 improvement 2026-12-11: corrected the footnote limitation (defective numbering on PDF pages 270 to 273 instead of 'each footnote belongs to the row that carries its number'); added a timing entry, with the authentic Dutch text of art. 30 of the royal decree of 17 December 2025 (p-227a641459c7579f8d8eefe5), bounding e23 to the wording before 10 January 2026; the row is now described by its import scheme rather than by the old 'payment deferral' wording. The current French wording of VIII.5 is not archived. Footnotes (8), (9) and the rest of the claims are unchanged.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e28","e26","e30"],"note":"The current wording of table G, section 2, VIII.5, that this record states was set by art. 30 of the royal decree of 17 December 2025, in force on 10 January 2026. That is the latest amendment of royal decree no. 41 that the collection shows. The reduction scale itself (art. 1) applies from 1 November 1993 and most rows are older; the record also quotes the former wording of VIII.5 and dates it. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-467375d1-175f-4cc0-9fea-47d63305fafe

- inputSha256: `9c13be2eb6d3ccc0f12408b2c5743bf65511b9715a2b135f629fb655a79b828a`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-857d9035fc6f7b8c06cc3b6b (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a1c46781f0dd15d9b93b18f3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-cd49523df0d1ef0e31ee10f4 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-1f9104bac955b49e705bd2fd (context), vat-royal-decrees-fisconet-collection-2026-02/p-fb2bff9aec8b13a4ea26af5c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-16a4f1e77f9e3e7eebb5039c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f69faf6baaa818d5210054e9 (context), vat-royal-decrees-fisconet-collection-2026-02/p-d3784ea142dc01d7ccf34825 (context), vat-royal-decrees-fisconet-collection-2026-02/p-b7144b1c0ed730e28fbf950c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-33f0ba2be4604956a9054811 (context), vat-royal-decrees-fisconet-collection-2026-02/p-1bb42d93ca227057560c12eb (context), vat-royal-decrees-fisconet-collection-2026-02/p-0bf7078373d3121bf4b2005f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a46dfd358a1d9b350e8b227c (context), vat-royal-decrees-fisconet-collection-2026-02/p-fb7be748a4ceac5c885e6743 (context), vat-royal-decrees-fisconet-collection-2026-02/p-61f034268f20c0d40a31a520 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d20dd20111a9ba9d767e35ba (context), vat-royal-decree-2025-12-17/p-35f808d90113ec6067d56a1d (context), vat-royal-decree-2025-12-17/p-224d83d3a509d91fbc955463 (cited), vat-royal-decree-2025-12-17/p-6574a147cbc0c2d78947867c (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context), vat-royal-decree-2025-12-17/p-0a06f49aa4eded6979b51d9d (context), vat-royal-decree-2025-12-17/p-fd84332dfad42fd30e11b317 (cited), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context), vat-royal-decree-2025-12-17/p-0d8f8e40e8e126ddab7493e7 (context), vat-royal-decree-2025-12-17/p-df74c2e043eb546b29bc2102 (cited), vat-royal-decree-2025-12-17/p-9f631e7e630a8f337d9768e5 (context), vat-royal-decrees-fisconet-collection-2026-02/p-c1c02c8bad729ce0b2b007e9 (context), vat-royal-decrees-fisconet-collection-2026-02/p-4e2bc3489e43130f4e27368a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-467375d1-175f-4cc0-9fea-47d63305fafe","kind":"obligation","title":"Royal decree no. 1 arts. 23 to 27 and 29, art. 27 as replaced by art. 3 of the royal decree of 17 December 2025 (text from 10 January 2026): a taxable person records in its accounts the art. 24 particulars of goods it sends to another EU Member State for work on them, for temporary use there for its own services or for temporary use up to 24 months, and the art. 26 particulars of goods entrusted to it for contract work; recording them takes the place of keeping the art. 23 and art. 25 registers. The text of art. 27 before 10 January 2026 is not archived and the earlier position is unknown here; the report to the King (explanatory, not binding) describes the earlier art. 27 as already relieving taxable persons whose accounts contained those particulars from keeping the registers; registers that are kept follow art. 29 (entries without gaps, legible corrections, electronic keeping allowed)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a1c46781f0dd15d9b93b18f3","quote":"§ 1. Tout assujetti doit tenir un registre dans lequel il inscrit les biens qu'il a expédiés ou transportés ou qui"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a1c46781f0dd15d9b93b18f3","quote":"3° l'utilisation temporaire de ces biens sur le territoire de l'Etat membre d'arrivée de l'expédition ou du"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a1c46781f0dd15d9b93b18f3","quote":"transport de ces biens, pour les besoins d'une prestation de services effectuée par l'assujetti;"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a1c46781f0dd15d9b93b18f3","quote":"4° l'utilisation temporaire de ces biens, pour une période qui ne peut excéder 24 mois, sur le territoire d'"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-cd49523df0d1ef0e31ee10f4","quote":"doit être tenu par chaque membre, pour les opérations qui le concernent."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-16a4f1e77f9e3e7eebb5039c","quote":"§ 1er Tout assujetti doit tenir un registre des biens qui lui sont confiés par un assujetti en vue de la délivrance"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b7144b1c0ed730e28fbf950c","quote":"§ 4. Les dispositions des §§ 1er, 2 et 3 ne sont pas applicables pour les opérations qui doivent être inscrites"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0bf7078373d3121bf4b2005f","quote":"Les inscriptions dans les registres visés aux articles 23, 25 et 28 sont faites sans blanc ni lacune; en cas de"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0bf7078373d3121bf4b2005f","quote":"Les registres visés aux articles 23, 24bis, 24ter, 25 et 28 peuvent être tenus de façon informatisée, selon les"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0bf7078373d3121bf4b2005f","quote":"Les registres doivent avant tout usage être cotés et être"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-61f034268f20c0d40a31a520","quote":"La reprise de"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-61f034268f20c0d40a31a520","quote":"ces mentions tient lieu de tenue des registres visés aux articles 23 et 25."},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a1c46781f0dd15d9b93b18f3","quote":"2° la prestation d'un service effectuée pour l'assujetti et ayant pour objet des expertises ou des travaux"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-61f034268f20c0d40a31a520","quote":"Texte à partir du 10.01.2026"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-61f034268f20c0d40a31a520","quote":"Les assujettis reprennent dans leur comptabilité les mentions prescrites aux articles 24 et 26."},{"id":"e16","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-224d83d3a509d91fbc955463","quote":"Art. 3. Artikel 27 van hetzelfde besluit wordt vervangen als volgt:"},{"id":"e17","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-224d83d3a509d91fbc955463","quote":"De belastingplichtigen nemen in hun boekhouding de in artikelen 24 en 26 voorgeschreven vermeldingen op. Het opnemen van die vermeldingen geldt als het houden van de in artikelen 23 en 25 bedoelde registers."},{"id":"e18","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Publicatie: 31 december 2025"},{"id":"e19","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"},{"id":"e20","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-fd84332dfad42fd30e11b317","quote":"HOOFDSTUK 2. - Vereenvoudigingen inzake het houden van bepaalde btw-registers"},{"id":"e21","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Art. 33. Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."},{"id":"e22","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-df74c2e043eb546b29bc2102","quote":"Bijgevolg zullen de in de artikelen 23 en 25 bedoelde registers slechts als dusdanig daadwerkelijk formeel moeten worden gehouden door belastingplichtigen die nog geen boekhouding voeren overeenkomstig de momenteel algemeen gangbare standaarden."},{"id":"e23","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-df74c2e043eb546b29bc2102","quote":"Tenslotte preciseert artikel 27 van het koninklijk besluit nr. 1 dat de belastingplichtigen die een boekhouding voeren waarin de bedoelde vermeldingen met betrekking tot de in de artikelen 23 en 25 bedoelde registers voorkomen, ervan ontheven zijn die registers te houden."},{"id":"e24","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-857d9035fc6f7b8c06cc3b6b","quote":"(Le texte de l’AR n° 1, article 23, § 1, 2°, est remplacé et § 2, est modifié à partir du 01.01.2013"},{"id":"e25","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-fb2bff9aec8b13a4ea26af5c","quote":"(Le texte de l’AR n° 1, article 25, §§ 1 et 2, est modifié à partir du 01.12.2022"},{"id":"e26","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0bf7078373d3121bf4b2005f","quote":"(Le texte de l’AR n° 1, article 29, alinéa 2, est modifié à partir du 01.01.2020"}],"actor":{"text":"Taxable person sending its own goods (for example tools or machinery) to another EU Member State in the art. 23 cases, or receiving goods for contract work (art. 25).","evidenceIds":["e1","e6"]},"action":{"text":"From 10 January 2026: records the particulars prescribed by arts. 24 and 26 in its accounts ('Les assujettis reprennent dans leur comptabilité les mentions prescrites aux articles 24 et 26. La reprise de ces mentions tient lieu de tenue des registres visés aux articles 23 et 25.'); this takes the place of keeping the art. 23 and art. 25 registers.","evidenceIds":["e15","e11","e12","e14","e16","e17"]},"conditions":[{"text":"Art. 23 covers goods sent for work or expertise there and returned, temporary use there for the taxable person's own services, and temporary use up to 24 months under temporary admission conditions; for a VAT unit each member keeps the art. 23 register for its own operations.","evidenceIds":["e13","e2","e3","e4","e5"]},{"text":"Art. 25 covers goods entrusted to the taxable person by another taxable person for contract work within the meaning of VAT Code art. 1, § 22.","evidenceIds":["e6"]}],"exceptions":[{"text":"Art. 25 does not apply to operations to be recorded in the art. 28 register.","evidenceIds":["e7"]},{"text":"Where the art. 23 or art. 25 registers are kept as such, art. 29 requires entries without blanks or gaps, the original entry to stay legible on correction, numbering and stamping before use, and allows electronic keeping under ministerial rules. The report to the King of the royal decree of 17 December 2025, which explains and does not bind, expects registers to be kept as such only by taxable persons who do not yet keep accounts by current standards.","evidenceIds":["e8","e9","e10","e22"]}],"timing":[{"text":"Art. 27 in its text from 10 January 2026 was replaced by art. 3 of the royal decree of 17 December 2025 (chapter 2), published 31 December 2025; the Justel record gives entry into force on 10 January 2026, and art. 33 sets other dates only for chapter 4 and art. 11. The earlier text of art. 27 is not archived, so the position before 10 January 2026 is unknown here. According to the report to the King of the royal decree of 17 December 2025 (explanation, not binding, not checked against the earlier text), the earlier art. 27 already relieved taxable persons keeping accounts that contained the particulars of the art. 23 and 25 registers from keeping those registers, and art. 3 generalises that rule.","evidenceIds":["e14","e16","e18","e19","e20","e21","e23"]}],"quantities":[{"text":"Temporary use up to 24 months.","evidenceIds":["e4"]}],"limitations":["Research package rq-803fece22a71c738b9c6bbb5a51f1d98. Passage p-0bf7078373d3121bf4b2005f belongs to package rq-9107e257f62923254dc9907d2f323cb2; p-61f034268f20c0d40a31a520 is context.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","The report to the King of the royal decree of 17 December 2025 (passage p-df74c2e043eb546b29bc2102, e22) explains that the registers as such will only have to be kept formally by taxable persons who do not yet keep accounts by current standards; it is explanation only and sets no obligation.","Whether art. 29 numbering and stamping has any object for particulars recorded in the accounts under art. 27 was not established from the texts read; art. 29 (last amended from 1 January 2020) was not changed by the royal decree of 17 December 2025.","Related existing guidance proposition on art. 27: lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c.","For Flie: if a company uses equipment on a site abroad, an optional equipment log could support this record; not a default feature.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: restated as the current rule of art. 27 (text from 10 January 2026, authentic Dutch text of art. 3 of the royal decree of 17 December 2025 added): recording the arts. 24 and 26 particulars in the accounts replaces the arts. 23 and 25 registers; the register obligation is bounded to before 10 January 2026 and the 'unresolved tension' wording is removed.","LR5 improvement 2026-12-11: removed the unsupported statement that before 10 January 2026 the art. 23 and 25 registers had to be kept (title and timing). The earlier art. 27 is not archived; the position before that date is stated as unknown, with the report to the King's description of the earlier art. 27 (e23, explanatory only) labelled as such. The current rule is unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e14","e19","e24","e25","e26"],"note":"Art. 27 of royal decree no. 1, as replaced by art. 3 of the royal decree of 17 December 2025, applies from 10 January 2026, the latest start among the quoted articles. Arts. 23, 25 and 29 were last amended from 1 January 2013, 1 December 2022 and 1 January 2020. The earlier text of art. 27 is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47dad787-c51a-4af2-9cf1-7c4c282710cf

- inputSha256: `28dd06b2316c300bc9282c3e6372aa7a0ec7ffd8f504c7f5a64e0ea72be68c3d`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-cd4fa8a25a78bf993ff5275b (context), vat-royal-decrees-fisconet-collection-2026-02/p-03cae56a61cb76b21432187a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-2261853efaba55d4d8a53076 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d0cfdf7e2abf3c7031513aef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47dad787-c51a-4af2-9cf1-7c4c282710cf","kind":"obligation","title":"Royal decree no. 1 arts. 13ter-13quater (from 1 January 2026): a taxable person required to issue a structured electronic invoice under VAT Code art. 53, § 2bis issues it in the European standard as Peppol BIS UBL via the Peppol network, or by agreement between the parties in another format conforming to the European standard and by other digital means, while keeping the means to send and receive Peppol BIS invoices","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-03cae56a61cb76b21432187a","quote":"L'assujetti tenu d'émettre une facture électronique structurée conformément à l'article 53, § 2bis, alinéa"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-03cae56a61cb76b21432187a","quote":"de la directive 2014/55/UE telles que concrétisées dans le format Peppol BIS dans la version UBL ;"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-03cae56a61cb76b21432187a","quote":"2° via le réseau de transmission Peppol."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-03cae56a61cb76b21432187a","quote":"est autorisé, sous réserve d'un accord entre les parties intéressées, à émettre une facture électronique"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2261853efaba55d4d8a53076","quote":"dispose des moyens techniques lui permettant d'émettre et de"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-03cae56a61cb76b21432187a","quote":"est inséré à partir du 01.01.2026"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-03cae56a61cb76b21432187a","quote":"la norme européenne sur la facturation électronique et à la liste des syntaxes en vertu de la directive"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-03cae56a61cb76b21432187a","quote":"(Le texte de l’AR n° 1, article 13ter, est inséré à partir du 01.01.2026"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2261853efaba55d4d8a53076","quote":"(Le texte de l’AR n° 1, article 13quater, est inséré à partir du 01.01.2026"}],"actor":{"text":"Taxable person required to issue structured electronic invoices under VAT Code art. 53, § 2bis.","evidenceIds":["e1"]},"action":{"text":"Issues the invoice in Peppol BIS (UBL) according to the European standard, through the Peppol network.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"By agreement between the parties, another format conforming to the European standard and another digital channel may be used; the issuer must still be able to send and receive Peppol BIS invoices (art. 13quater).","evidenceIds":["e4","e7","e5"]}],"timing":[{"text":"Inserted from 1 January 2026 by the royal decree of 8 July 2025 according to the publisher.","evidenceIds":["e6"]}],"limitations":["Research package rq-ea89e402a67b40f64b5d1ec7da6cc531.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","VAT Code art. 53, § 2bis (who must issue structured e-invoices and exemptions) was not read in this batch.","For Flie: Flie is not an invoicing or Peppol access point; if it exports invoice data, the company's accounting or Peppol provider issues the e-invoice.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e8","e9"],"note":"Arts. 13ter and 13quater of royal decree no. 1 were inserted from 1 January 2026 by the royal decree of 8 July 2025. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4b19b7c2-be87-4f77-a220-c2fc533f47f5

- inputSha256: `086fc1ea7f1f58c257ad0a3a365328bc48b1cc54483b3b3b5d9e3a1cfd53ff9a`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-d61907f21a1bddf1964c8952 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-9836aec6d682991b1d265be3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-6b38349fb1e5e3c75fad3c5b (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a10b5b6735402d17bda51f67 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0a95f1e04a54622d294a635e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b19b7c2-be87-4f77-a220-c2fc533f47f5","kind":"obligation","title":"Annual listing of VAT-registered customers (royal decree no. 23 of 9 December 2009, art. 1 §§ 1-2): every year before 31 March, persons covered by VAT Code art. 53quinquies file a list of each customer identified for VAT to whom they supplied goods or services in the previous year (except non-taxable legal persons and customers making only art. 44 exempt supplies) with the customer's VAT number, the total amount excluding VAT and the total VAT charged; a nil situation must be notified; only operations that require an invoice are included","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9836aec6d682991b1d265be3","quote":"§ 1er. Les personnes visées à l’article 53quinquies, du Code, sont tenues de déposer auprès de"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9836aec6d682991b1d265be3","quote":"l’administration en charge de la taxe sur la valeur ajoutée, chaque année avant le 31 mars, une liste contenant,"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9836aec6d682991b1d265be3","quote":"pour chaque client qui doit être identifié à la T.V.A. en vertu de l’article 50 du Code, à l’exception des personnes"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9836aec6d682991b1d265be3","quote":"morales non assujetties et des clients assujettis qui effectuent exclusivement des opérations exemptées de"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9836aec6d682991b1d265be3","quote":"1° le numéro d’identification à la T.V.A. de ce client assujetti"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9836aec6d682991b1d265be3","quote":"2° le montant total, taxe non comprise, des biens qui lui ont été livrés et des services qui lui ont été fournis;"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9836aec6d682991b1d265be3","quote":"3° le montant total de la taxe qui lui a été portée en compte."},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9836aec6d682991b1d265be3","quote":"Lorsqu’aucune opération visée par la liste n’a été effectuée, les personnes visées à l’alinéa 1er sont tenues"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6b38349fb1e5e3c75fad3c5b","quote":"§ 2. Pour l’application du paragraphe 1er, la liste ne doit contenir que les opérations pour lesquelles"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6b38349fb1e5e3c75fad3c5b","quote":"l’assujetti ou le membre d’une unité T.V.A. au sens de l’article 4, § 2, du Code, doit, soit émettre une facture"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d61907f21a1bddf1964c8952","quote":"(Le texte de AR n° 23, article 1er, § 1er, alinéa 1er, est modifié à partir du 16.05.2014"}],"actor":{"text":"Persons referred to in VAT Code art. 53quinquies (taxable persons and VAT-unit members).","evidenceIds":["e1"]},"action":{"text":"File with the VAT administration a list of the VAT-identified customers supplied in the previous year with, per customer, the VAT number, the total amount excluding VAT and the total VAT charged; inform the administration when there is nothing to list.","evidenceIds":["e2","e3","e5","e6","e7","e8"]},"conditions":[{"text":"Only operations for which an invoice (or the document of VAT Code art. 53 § 3) must be issued are listed.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Customers excluded: non-taxable legal persons and taxable customers making only supplies exempt under VAT Code art. 44.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Every year before 31 March, for the previous calendar year.","evidenceIds":["e2"]}],"limitations":["Research package rq-d19e87fc61175cb2430874e92b8c5bd2 (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-9836aec6d682991b1d265be3, p-6b38349fb1e5e3c75fad3c5b.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","Fines for late, missing or wrong listings are in royal decree no. 44 (see the separate proposition of this batch on its annex, section 1, IV, 1).","For Flie: Flie is not an accounting package and does not file the listing. If invoices are ever kept in Flie, a per-customer yearly total excluding VAT and VAT charged could be exported for the accountant; the customer's VAT number must come from the office's customer record.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-16","evidenceIds":["e11"],"note":"Art. 1 of royal decree no. 23 was last amended from 16 May 2014 (§ 1, first paragraph). The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-55e491f3-890f-47a9-9d17-d9f7f1c60ae7

- inputSha256: `c8c6fd44d3fbad68fdd67ba670024c7377c5f0595be628db10afee5f0f38b762`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-6e1b693d6fa0fe71ae6dbd3a (context), vat-royal-decrees-fisconet-collection-2026-02/p-1478ea7b84df41c2221b92bf (cited), vat-royal-decrees-fisconet-collection-2026-02/p-7200d33c1920e7c87113c423 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-cd4fa8a25a78bf993ff5275b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55e491f3-890f-47a9-9d17-d9f7f1c60ae7","kind":"exception","title":"Royal decree no. 1 art. 13 (from 1 January 2025): a simplified invoice is allowed up to EUR 100 excluding VAT and in other listed cases, with reduced mentions, but not for listed cross-border operations nor for operations where the customer owes the tax under VAT Code art. 51, §§ 2 or 4","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1478ea7b84df41c2221b92bf","quote":"Les assujettis sont autorisés à émettre une facture simplifiée dans les cas suivants :"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1478ea7b84df41c2221b92bf","quote":"1° lorsque le montant de la facture n'est pas supérieur à 100 euros, hors taxe sur la valeur ajoutée;"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1478ea7b84df41c2221b92bf","quote":"4° lorsque l'assujetti bénéficie du régime de la franchise de taxe visé aux articles 56bis à 56undecies du"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1478ea7b84df41c2221b92bf","quote":"En tout état de cause, la facture simplifiée doit contenir les éléments suivants :"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-7200d33c1920e7c87113c423","quote":"4° l'identification du type de biens livrés ou des services prestés;"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-7200d33c1920e7c87113c423","quote":"5° l'indication, par taux, de la base d'imposition et le montant total des taxes dues;"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-7200d33c1920e7c87113c423","quote":"Code, ni aux opérations pour lesquelles la taxe est due par le cocontractant en vertu de l'article 51, §§ 2 ou 4"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1478ea7b84df41c2221b92bf","quote":"à partir du 01.01.2025"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1478ea7b84df41c2221b92bf","quote":"(Le texte de l’AR n° 1, article 13, alinéa 1er, 4°, est inséré et alinéa 2, 2°, est remplacé (Art. 3, AR 15.12.2024, M.B. 24.12.2024, p. 141348,\nNumac : 2024011655) à partir du 01.01.2025"}],"actor":{"text":"Taxable person issuing invoices.","evidenceIds":["e1"]},"action":{"text":"May issue a simplified invoice with at least date, number, supplier, customer identification, type of goods or services, and base and tax per rate.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"Invoice amount not above EUR 100 excluding VAT, or other listed cases including the small-business exemption regime.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Not for operations of VAT Code arts. 14, § 3, 15, §§ 1-2, 25ter and 39bis, nor where the customer owes the tax under art. 51, §§ 2 or 4.","evidenceIds":["e7"]}],"timing":[{"text":"Point 4° inserted and second paragraph, 2° replaced from 1 January 2025 according to the publisher.","evidenceIds":["e8"]}],"quantities":[{"text":"EUR 100 excluding VAT.","evidenceIds":["e2"]}],"limitations":["Research package rq-ea89e402a67b40f64b5d1ec7da6cc531.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","Whether the construction reverse charge of art. 20 counts as \"art. 51, § 2\" for this exclusion was not established (art. 20 is a royal-decree measure under the Code); VAT Code art. 51 was not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e9"],"note":"Art. 13 of royal decree no. 1 was last amended from 1 January 2025. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5970deb0-8c50-45eb-970c-e31fb844a358

- inputSha256: `e9a13eb3f508e0fa473128df24d110276b8fb8fed1ab6fe1529e906186097dc3`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-33af4cdb25d29eee1e0042de (cited), vat-royal-decrees-fisconet-collection-2026-02/p-64f85ebb6efacf6e7bc01abc (cited), vat-royal-decrees-fisconet-collection-2026-02/p-e09a83dcaafffd42d0f9b007 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-57e4f3d1d4c271a114447a5a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-6c3a5a796689cd9026f09878 (context), vat-royal-decrees-fisconet-collection-2026-02/p-7fa08a188776839a7f779458 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5970deb0-8c50-45eb-970c-e31fb844a358","kind":"obligation","title":"Royal decree no. 3 arts. 1-2 (French collection): subject to VAT Code art. 45, §§ 1bis, 2 and 3, a taxable person deducts, under the conditions of arts. 2-4, the input VAT on goods and services it intends for the operations referred to in VAT Code art. 45, § 1, 1° to 5°; tax on goods and services for private or non-business use is never deductible and partial private use excludes deduction to that extent; the right to deduct arises when the tax becomes chargeable","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-64f85ebb6efacf6e7bc01abc","quote":"l'assujetti opère, dans les conditions prévues par les articles 2 à 4 du présent arrêté, la déduction des taxes"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e09a83dcaafffd42d0f9b007","quote":"§ 2. Ne sont en aucun cas déductibles, les taxes grevant les biens et les services qu'un assujetti destine à"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e09a83dcaafffd42d0f9b007","quote":"un usage privé ou à des fins autres que celles qui relèvent de son activité économique."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e09a83dcaafffd42d0f9b007","quote":"Lorsqu'un bien ou un service est destiné à être affecté partiellement à de telles fins, la déduction est exclue"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-57e4f3d1d4c271a114447a5a","quote":"1° pour la taxe grevant les biens et les services fournis à l'assujetti, à la date à laquelle la taxe est exigible"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-64f85ebb6efacf6e7bc01abc","quote":"pas la déduction, il se conforme, pour la détermination des déductions à opérer, aux dispositions des articles"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-33af4cdb25d29eee1e0042de","quote":"est modifié à partir du 16.05.2014"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-64f85ebb6efacf6e7bc01abc","quote":"§ 1er. Sous réserve de l'application de l'article 45, §§ 1erbis, 2 et 3, du Code de la taxe sur la valeur ajoutée,"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-64f85ebb6efacf6e7bc01abc","quote":"grevant les biens et les services qu'il destine à la réalisation d'opérations visées par l'article 45, § 1er, 1er à\n5e, du Code."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-33af4cdb25d29eee1e0042de","quote":"(Le texte de l’AR n° 3, art. 1, § 2, alinéa 2, est modifié à partir du 16.05.2014"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-57e4f3d1d4c271a114447a5a","quote":"(Le texte de l’AR n° 3, art. 2, est remplacé à partir du 01.01.2013"}],"actor":{"text":"Taxable person.","evidenceIds":["e1"]},"action":{"text":"Subject to VAT Code art. 45, §§ 1bis, 2 and 3, deducts input VAT on goods and services it intends for the operations referred to in VAT Code art. 45, § 1, 1° to 5° (the collection prints '1er à 5e'), within the conditions of arts. 2-4; which operations art. 45, § 1 lists was not read.","evidenceIds":["e8","e1","e9"]},"conditions":[{"text":"The right to deduct arises when the tax on supplies to the taxable person becomes chargeable.","evidenceIds":["e5"]},{"text":"Mixed taxable persons follow VAT Code arts. 46 and 48 and arts. 12-21 of the decree.","evidenceIds":["e6"]}],"exceptions":[{"text":"Art. 1, § 1 applies 'Sous réserve de l'application de l'article 45, §§ 1erbis, 2 et 3, du Code' (deduction limits, for example for passenger cars); those provisions were not read.","evidenceIds":["e8"]},{"text":"Tax on goods and services for private or non-business purposes is never deductible; partial private use excludes deduction to that extent, determined by the taxable person under the administration's control.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Art. 1, § 2, second paragraph amended from 16 May 2014 according to the publisher.","evidenceIds":["e7"]}],"limitations":["Research package rq-37851277a9be88ea7fa0ac5834dbc17d.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","Relevant to private use of company vehicles; VAT Code art. 45 (limits such as for cars) was not read. Related: lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","LR5 improvement 2026-12-11: the reservation of VAT Code art. 45, §§ 1bis, 2 and 3 at the start of art. 1, § 1 added to the title, the action and as an exception.","LR5 improvement 2026-12-11: 'taxed operations' replaced by the decree's own reference to the operations of VAT Code art. 45, § 1, 1° to 5° (e9) in the title and action; that list (which may include operations other than taxed ones) was not read and is not characterised.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-16","evidenceIds":["e10","e11"],"note":"Art. 1 of royal decree no. 3 was last amended from 16 May 2014 (§ 2, second paragraph); art. 2 was replaced from 1 January 2013. VAT Code arts. 45, 46 and 48, to which they refer, are not dated here. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-609ea85b-6a24-4ffd-893c-e2f857a6e1af

- inputSha256: `e23b02ca7b55899c1f7633654fc037b5da058a0d54766c7c742581bcab94b0ee`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-a06b51c28954ff75ffe09610 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-8eff562faff65c3b9e630bde (cited), vat-royal-decrees-fisconet-collection-2026-02/p-64bf0ab374f256aa78f48a7a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-dadccee36c77188614aa7084 (context), vat-royal-decrees-fisconet-collection-2026-02/p-26e3d923dbdf881764266403 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-609ea85b-6a24-4ffd-893c-e2f857a6e1af","kind":"obligation","title":"Royal decree no. 3 art. 5 (from 1 January 2011): a taxable person revises the initial deduction on goods and services other than capital goods when it was higher or lower than allowed, in the case of VAT Code art. 79, § 1, second paragraph, when deduction factors change (including starting non-deductible operations), and when it loses all right to deduct for goods not yet sold and services not yet used","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8eff562faff65c3b9e630bde","quote":"§ 1er. L’assujetti procède à la révision de la déduction initialement opérée:"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8eff562faff65c3b9e630bde","quote":"2° dans la situation prévue à l’article 79, § 1er , alinéa 2, du Code;"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8eff562faff65c3b9e630bde","quote":"3° lorsque des variations sont intervenues dans les éléments pris en considération pour le calcul des taxes"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8eff562faff65c3b9e630bde","quote":"4° lorsqu’il perd tout droit à déduction, pour les biens meubles corporels non encore cédés et les services"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-64bf0ab374f256aa78f48a7a","quote":"l’assujetti procède à la révision de la déduction lorsque ces"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a06b51c28954ff75ffe09610","quote":"est remplacé à partir du 01.01.2011"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8eff562faff65c3b9e630bde","quote":"1° lorsque cette déduction est supérieure ou inférieure à celle qu’il était en droit d’opérer au moment"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a06b51c28954ff75ffe09610","quote":"(Le texte de l’AR n° 3, art. 5, est remplacé à partir du 01.01.2011"}],"actor":{"text":"Taxable person that deducted input VAT on goods and services other than capital goods.","evidenceIds":["e1"]},"action":{"text":"Revises the initial deduction in the listed cases.","evidenceIds":["e1","e7","e2","e3","e4"]},"conditions":[{"text":"§ 2: tax on services relating to buildings (VAT Code art. 1, § 9) that gave no deduction is revised when the services are later used for deductible operations.","evidenceIds":["e5"]}],"timing":[{"text":"Article replaced from 1 January 2011 according to the publisher.","evidenceIds":["e6"]}],"limitations":["Research package rq-37851277a9be88ea7fa0ac5834dbc17d.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","VAT Code art. 79 was not read.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e8"],"note":"Art. 5 of royal decree no. 3 was replaced from 1 January 2011. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63fda475-75b2-4213-9558-5ac0507b0dc0

- inputSha256: `e97889f9e41be9cd6b984c6c9025ab483058089a9edd2827e8449a31488f1874`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-b3481eb692023be1b75d2631 (context), vat-royal-decrees-fisconet-collection-2026-02/p-aaafa831ba8a8344d6634189 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-de5f6849b888be2d58f68b10 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63fda475-75b2-4213-9558-5ac0507b0dc0","kind":"exception","title":"Royal decree no. 1 art. 8 (from 1 January 2013): where keeping documents other than invoices and books causes significant difficulties, the Minister of Finance or delegate may shorten their retention period","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-aaafa831ba8a8344d6634189","quote":"Dans le cas où la conservation des documents, autres que des factures et des livres, conduit à des difficultés"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-aaafa831ba8a8344d6634189","quote":"importantes, le Ministre des Finances ou son délégué peut accorder une réduction du délai de conservation."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-aaafa831ba8a8344d6634189","quote":"est remplacé à partir du 01.01.2013"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-aaafa831ba8a8344d6634189","quote":"(Le texte de l’AR n° 1, article 8, est remplacé à partir du 01.01.2013"}],"actor":{"text":"Minister of Finance or delegate.","evidenceIds":["e2"]},"action":{"text":"May grant a reduced retention period for documents other than invoices and books.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Keeping the documents leads to significant difficulties.","evidenceIds":["e1"]}],"timing":[{"text":"Text replaced from 1 January 2013 according to the publisher.","evidenceIds":["e3"]}],"limitations":["Research package rq-3f20b871da3d171396f9af57567016fd.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","Invoices and books are excluded; the general retention period (VAT Code art. 60) was not read.","For Flie: retention reductions are individual decisions; Flie should not assume one.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e4"],"note":"Art. 8 of royal decree no. 1 was replaced from 1 January 2013. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66318f97-845b-478e-9716-8f81ca702d6b

- inputSha256: `b05f9713281299c77c2b68afd6f15e588c0d3e2993be8010f2a38ffb99542c67`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-157954c2570bf7362cb8c394 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-2484cedf85c6b1a6179cdfe3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-b5df1251f64f46e69926c0df (cited), vat-royal-decrees-fisconet-collection-2026-02/p-62d1e8faf48f6f521fa730b3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-97fcf4ae03df7b85b8f3bd2f (context), vat-royal-decrees-fisconet-collection-2026-02/p-07a6a2987e00dbc988653489 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66318f97-845b-478e-9716-8f81ca702d6b","kind":"obligation","title":"Royal decree no. 1 art. 5 § 1 (partial list): an invoice must contain, among other particulars not listed here, date and sequential number, supplier and customer names, addresses and VAT numbers, the chargeable-event date where different, the usual description and quantity of goods and nature of services, the base, unit price and discounts per rate or exemption, the rates and total tax, the mention \"Autoliquidation\" instead of rate and tax when the customer owes the tax, \"Autofacturation\" for self-billing, and the legal basis for an exemption","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2484cedf85c6b1a6179cdfe3","quote":"1° la date à laquelle ils sont respectivement émis ou établi et un numéro séquentiel, basé sur une ou"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2484cedf85c6b1a6179cdfe3","quote":"2° le nom ou la dénomination sociale du fournisseur de biens ou du prestataire de services, l'adresse de"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2484cedf85c6b1a6179cdfe3","quote":"3° le nom ou la dénomination sociale, l'adresse et le numéro d'identification à la T.V.A. visé à l'article 50,"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b5df1251f64f46e69926c0df","quote":"5° la date à laquelle intervient le fait générateur pour la livraison de biens ou la prestation de services ou"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b5df1251f64f46e69926c0df","quote":"6° les éléments nécessaires pour déterminer l'opération et le taux de la taxe, notamment la dénomination"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-62d1e8faf48f6f521fa730b3","quote":"usuelle des biens livrés et des services fournis et leur quantité ainsi que l'objet des services;"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-62d1e8faf48f6f521fa730b3","quote":"8° pour chaque taux ou exemption, la base d'imposition, le prix unitaire hors taxe, ainsi que les escomptes,"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-62d1e8faf48f6f521fa730b3","quote":"9° l'indication des taux de la taxe et le montant total des taxes à payer ou à régulariser."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-62d1e8faf48f6f521fa730b3","quote":"9°bis la mention « Autoliquidation » en lieu et place de l'indication des taux et du montant total des taxes"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-62d1e8faf48f6f521fa730b3","quote":"dues lorsque la taxe est due par le cocontractant;"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-62d1e8faf48f6f521fa730b3","quote":"9°ter la mention « Autofacturation » lorsque le cocontractant émet la facture au nom et pour le compte du"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-62d1e8faf48f6f521fa730b3","quote":"10° l'indication de la disposition pertinente de la directive ou de la disposition nationale correspondante en"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-62d1e8faf48f6f521fa730b3","quote":"les travaux autres que le lavage, relatifs à des véhicules à moteur, l'indication du numéro de la plaque"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-157954c2570bf7362cb8c394","quote":"(Le texte de l’AR n° 1, article 5, § 1er, 10°quater, est inséré (Art. 2, AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac : 2024011655) à partir"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-157954c2570bf7362cb8c394","quote":"du 01.01.2025 (Art. 16, AR 15.12.2024))"},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-157954c2570bf7362cb8c394","quote":"(Le texte de l’AR n° 1, article 5, § 1er, 10°quater, est inséré (Art. 2, AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac : 2024011655) à partir\ndu 01.01.2025"}],"actor":{"text":"Taxable person issuing an invoice or the art. 2 document.","evidenceIds":["e1"]},"action":{"text":"Includes the mandatory mentions on the invoice.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8"]},"conditions":[{"text":"The chargeable-event or payment date only where determined and different from the invoice date.","evidenceIds":["e4"]},{"text":"Instead of rates and tax amount, the mention \"Autoliquidation\" when the tax is owed by the customer (for example under the construction reverse charge of art. 20).","evidenceIds":["e9","e10"]},{"text":"\"Autofacturation\" when the customer issues the invoice on behalf of the supplier; for exempt operations, the legal basis of the exemption; for work on motor vehicles, the registration plate.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"Version note of art. 5: § 1, 10°quater inserted from 1 January 2025 by the royal decree of 15 December 2024, according to the publisher.","evidenceIds":["e14","e15"]}],"limitations":["Research package rq-3f20b871da3d171396f9af57567016fd.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","The list here is not complete: art. 5, § 1, 2°bis, 3°bis, 4°, most of 7°, 10°bis to 12° and §§ 1bis to 3 (in the following passages of the collection) are not stated. The official Dutch text of art. 5 is archived as vat-royal-decree-1-art-5 and read in lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9. Whether art. 5 is affected by the 2026 structured e-invoicing changes was not checked.","For Flie: if Flie prepares invoice drafts or exports, it can prefill these fields and show the \"Autoliquidation\" mention as a hint for reverse-charge construction work; it must not block and must not claim an invoice is compliant.","LR5 improvement 2026-12-11: the title now says the list is partial; the omitted particulars (among them 2°bis, 3°bis, 4°, the rest of 7°, 10°bis to 10°quater, 11° and 12°) are not restated here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e16"],"note":"Art. 5 of royal decree no. 1 was last amended from 1 January 2025 (insertion of § 1, 10°quater, which this record does not quote); most of the quoted particulars are probably older. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-69437b11-c9a4-4873-8291-5d6a6b940e2f

- inputSha256: `709e52b8ed22c4189ffdcf872cb91b3652b9c561a4c867033aeaa346fbc06b1b`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-bbbbf1fa1ae63b9dbcd2b28d (context), vat-royal-decrees-fisconet-collection-2026-02/p-63ff3c1f9d60238358300545 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-483639f49b010b8e0712d79b (cited), vat-royal-decrees-fisconet-collection-2026-02/p-e8afb582c96ff75211830508 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-d543198a6886aaa1056a9c27 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-565de93bd89afcff39512b01 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-80b8aeb073ed214964a87d6d (context), vat-royal-decrees-fisconet-collection-2026-02/p-2261853efaba55d4d8a53076 (context), vat-royal-decrees-fisconet-collection-2026-02/p-d0cfdf7e2abf3c7031513aef (cited), vat-royal-decrees-fisconet-collection-2026-02/p-6a5d5d6400a175e6f923d49f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69437b11-c9a4-4873-8291-5d6a6b940e2f","kind":"obligation","title":"Royal decree no. 1 art. 14 § 2, 3°: the receipts journal may be paper or electronic and must stay at the establishment until the end of the third month after its closure; an electronic cash register issuing tickets counts as a digital receipts journal with prescribed ticket and daily report data; taxable persons with several establishments keep a centralising register per rate","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-63ff3c1f9d60238358300545","quote":"Ce journal peut être tenu sous la forme papier conformément à l’article 15, § 1er, alinéas 2 et 3, ou au"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-63ff3c1f9d60238358300545","quote":"du troisième mois qui suit celui au cours duquel ledit journal des recettes a été clôturé."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-63ff3c1f9d60238358300545","quote":"est assimilée à la tenue digitale d'un journal des recettes pour leur siège d'exploitation."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-483639f49b010b8e0712d79b","quote":"b) le numéro d'ordre de minimum 4 et maximum 8 positions, pris dans une suite ininterrompue de"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e8afb582c96ff75211830508","quote":"c) le numéro d'ordre du rapport, pris dans une série ininterrompue ;"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d543198a6886aaa1056a9c27","quote":"Les assujettis qui disposent de plusieurs sièges d’exploitation doivent, en outre, tenir un registre"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d543198a6886aaa1056a9c27","quote":"centralisateur dans lequel ils inscrivent, par taux, à la fin de chaque période de déclaration, le montant total"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-565de93bd89afcff39512b01","quote":"§ 3. Par dérogation au paragraphe 2, 3°, les assujettis qui bénéficient du régime forfaitaire établi par"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-565de93bd89afcff39512b01","quote":"l'article 56, du Code, sont dispensés de la tenue du journal."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e8afb582c96ff75211830508","quote":"ou des reçus visés à l'article 22 ou la caisse enregistreuse visée au paragraphe 2, 3°, alinéa 3, doivent se"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d543198a6886aaa1056a9c27","quote":"l'utilisation d'une caisse enregistreuse électronique, celle-ci devra être accessible électroniquement au siège"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-63ff3c1f9d60238358300545","quote":"Pour ces opérations, le ticket de caisse doit obligatoirement être délivré sous forme papier."},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d0cfdf7e2abf3c7031513aef","quote":"Texte à partir du 10.01.2026"}],"actor":{"text":"Taxable persons that keep a receipts journal for operations without invoice.","evidenceIds":["e1"]},"action":{"text":"Keep the journal on paper or electronically, at the establishment, and a centralising register when there are several establishments.","evidenceIds":["e1","e2","e6","e7"]},"conditions":[{"text":"An electronic cash register with daily financial reports and tickets to customers counts as a digital receipts journal; tickets and reports carry unbroken sequence numbers.","evidenceIds":["e3","e4","e5"]},{"text":"The cash ticket may be electronic or paper, except that it must be on paper for operations for which a ticket from a registered cash system (VAT Code art. 21bis § 1, first paragraph) or a note or receipt under art. 22 must be issued.","evidenceIds":["e12"]}],"exceptions":[{"text":"Taxable persons under the flat-rate scheme of VAT Code art. 56 are dispensed from keeping the receipts journal (art. 14 § 3).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Journal and supporting documents stay at the establishment until the end of the third month after the month of closure.","evidenceIds":["e2"]},{"text":"Where an electronic cash register is used, it must also be at the establishment and remain electronically accessible there for the same period.","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-ea89e402a67b40f64b5d1ec7da6cc531.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","Mostly relevant to retail sales without invoice; construction services to private persons require an invoice under art. 1.","LR5 improvement 2026-12-11: added the art. 14 § 3 flat-rate dispensation, the on-site accessibility of an electronic cash register and the paper-ticket rule (review lp-d182aebca78816e92df516d1).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e13"],"note":"Art. 14 of royal decree no. 1 is printed in its text from 10 January 2026. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d1eb976-47c2-4487-90ed-9c6029844387

- inputSha256: `9889f5ab02c4622e4409266167ea3f0ce1c054e4224dbedf5ca1d430aa070773`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-3e6a946659578270413a03c2 (context), vat-royal-decrees-fisconet-collection-2026-02/p-6e98813bd167c4d8b7d2fe68 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-22147075ed2c329a684fff45 (context), vat-act-2026-02-10/p-a180a895b1261956e3574b5e (context), vat-act-2026-02-10/p-6bce7ad427c991fd006443ab (cited), vat-act-2026-02-10/p-000d5f514736cb776de06719 (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-royal-decrees-fisconet-collection-2026-02/p-12c2b92b55f4c509713c7f87 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0ec2033c55d7e4d080bcb9ed (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a108d29ece0f283ac43a266a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d1eb976-47c2-4487-90ed-9c6029844387","kind":"obligation","title":"Small-enterprise VAT exemption scheme, start of activity (royal decree no. 19 of 15 December 2024, art. 3 § 1): a taxable person established in Belgium that starts an activity may use the scheme if it notifies its intention in advance with the start-of-activity declaration of royal decree no. 10 and its activity will in all likelihood meet the conditions of VAT Code art. 56ter § 1; the notification has effect for an indefinite period from the first day of activity and a VAT number is assigned within fifteen working days unless fraud checks need longer","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e98813bd167c4d8b7d2fe68","quote":"l'assujetti qui a établi le siège de son activité"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e98813bd167c4d8b7d2fe68","quote":"économique en Belgique et qui commence une activité économique peut faire usage du régime de la franchise"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e98813bd167c4d8b7d2fe68","quote":"de taxe lorsqu'il notifie préalablement à l'administration en charge de la taxe sur la valeur ajoutée son"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e98813bd167c4d8b7d2fe68","quote":"intention de bénéficier de ce régime et que selon toute probabilité, son activité répondra aux conditions fixées"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e98813bd167c4d8b7d2fe68","quote":"L'assujetti envoie la notification visée à l'alinéa 1er au moyen de la déclaration visée à l'article 1er ou 7bis de"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e98813bd167c4d8b7d2fe68","quote":"La notification visée à l'alinéa 1er produit ses effets pour une durée indéterminée à partir du premier jour de"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e98813bd167c4d8b7d2fe68","quote":"dans un délai de quinze jours ouvrables à compter de la notification visée à l'alinéa 1er, sauf si ce délai s'avère"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e98813bd167c4d8b7d2fe68","quote":"insuffisant pour effectuer les contrôles nécessaires en vue d'éviter la fraude ou l'évasion fiscale."},{"id":"e9","sourceId":"vat-act-2026-02-10","passageId":"p-6bce7ad427c991fd006443ab","quote":"Wanneer de in het eerste lid bedoelde belastingplichtige zijn activiteit aanvangt in de loop van een kalenderjaar, wordt het in het eerste lid bedoelde bedrag verminderd in evenredigheid met het aantal verlopen dagen tussen 1 januari van het betrokken kalenderjaar en de datum van aanvang van de activiteit."},{"id":"e10","sourceId":"vat-act-2026-02-10","passageId":"p-6bce7ad427c991fd006443ab","quote":"het vierde lid, dat het vijfde lid wordt, wordt vervangen als volgt:"},{"id":"e11","sourceId":"vat-act-2026-02-10","passageId":"p-6bce7ad427c991fd006443ab","quote":"De in het eerste lid bedoelde belastingplichtige die de vrijstellingsregeling wenst toe te passen, stelt voorafgaandelijk de administratie belast met de belasting over de toegevoegde waarde in kennis van zijn voornemen."},{"id":"e12","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Inwerkingtreding : 2 maart 2026"},{"id":"e13","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"en artikel 16, 1°, treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2033c55d7e4d080bcb9ed","quote":"Le présent arrêté entre en vigueur le 1er janvier 2025."}],"actor":{"text":"A taxable person with the seat of its economic activity in Belgium that starts an economic activity.","evidenceIds":["e1","e2"]},"action":{"text":"Notifies the VAT administration in advance of its intention to use the small-enterprise exemption scheme, using the declaration of art. 1 or 7bis of royal decree no. 10 (start-of-activity declaration).","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The activity will in all likelihood meet the conditions of VAT Code art. 56ter § 1 for the scheme.","evidenceIds":["e4"]},{"text":"Since the Act of 10 February 2026 (art. 16), VAT Code art. 56ter § 1 reduces the turnover threshold pro rata to the days elapsed since 1 January when the activity starts during a calendar year, and the fourth paragraph the decree refers to has become the fifth paragraph, replaced by a duty to notify the VAT administration in advance of the intention to apply the scheme. The decree text in the collection still cites the fourth paragraph.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The notification has effect for an indefinite period from the first day of the activity.","evidenceIds":["e6"]},{"text":"A VAT identification number (VAT Code art. 50 § 1, first paragraph, 1°) is assigned within fifteen working days of the notification, unless that period is insufficient for the checks needed to prevent fraud or tax evasion.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-296a8549d7eb514f77f9e69117590c8f (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-6e98813bd167c4d8b7d2fe68.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","The turnover threshold itself is in VAT Code art. 56ter § 1 and is not in this passage; see lk-b8197c50-63e2-4699-9875-4d3fb60f6e37 (VAT Act of 10 February 2026) for the Code rules on the scheme and the pro-rata threshold for a start during the year. Whether the collection already reflects that Act was not checked.","For Flie: a company under the scheme charges no VAT on its invoices; Flie should let the administrator record the company's VAT regime and its start date as the company's own data, never derive it.","LR5 improvement 2026-12-11: recorded the Act of 10 February 2026, art. 16 (archived as vat-act-2026-02-10, LEGISLATION) in a condition (review lp-d182aebca78816e92df516d1). Its entry into force (art. 16, 1° on publication, 20 February 2026; art. 16, 2° from 2 March 2026 per the Justel note) is recorded in lk-b8197c50-63e2-4699-9875-4d3fb60f6e37. The FisconetPlus collection predates the Act; whether royal decree no. 19 art. 3 was itself amended afterwards was not checked.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-02","evidenceIds":["e12","e13","e14"],"note":"Latest start among the stated parts: art. 16, 2°, of the Act of 10 February 2026 (renumbered and replaced paragraph of VAT Code art. 56ter, § 1, on prior notice) is in force on 2 March 2026 according to the Justel header. Art. 16, 1° (pro rata threshold), applies from publication on 20 February 2026 (art. 22) and art. 3 of royal decree no. 19 from 1 January 2025 (its art. 15). Before 2 March 2026 the scheme applied without the later parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78eac199-9704-47d1-b092-3ffc201ce312

- inputSha256: `d9ff88d39ea0781c429104f49c4f87a2babd09a81ca8308b290a809258fd923e`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-0bf7078373d3121bf4b2005f (context), vat-royal-decrees-fisconet-collection-2026-02/p-a46dfd358a1d9b350e8b227c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f959b8f830f471b00556f85d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78eac199-9704-47d1-b092-3ffc201ce312","kind":"obligation","title":"Royal decree no. 1 art. 30 (from 1 January 2010): where the VAT number must be communicated under VAT Code art. 53quater, it must appear on all contracts, invoices, order forms, delivery notes and other documents of the person's economic activity; VAT-unit members state only their sub-number","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a46dfd358a1d9b350e8b227c","quote":"ce numéro doit être mentionné sur tous les contrats, factures, bons de commande, notes d’envoi et"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a46dfd358a1d9b350e8b227c","quote":"autres documents relatifs à l’activité économique de la personne concernée."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a46dfd358a1d9b350e8b227c","quote":"Dans la mesure où le numéro d’identification à la T.V.A. doit être communiqué en vertu de l’article 53quater"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a46dfd358a1d9b350e8b227c","quote":"visés à l’alinéa 1er qu’ils délivrent que le sous-numéro d’identification à la T.V.A. qui leur a été attribué en"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a46dfd358a1d9b350e8b227c","quote":"est remplacé à partir du 01.01.2010"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-a46dfd358a1d9b350e8b227c","quote":"(Le texte de l’AR n° 1, article 30, est remplacé à partir du 01.01.2010"}],"actor":{"text":"Person required to communicate its VAT number under VAT Code art. 53quater.","evidenceIds":["e3"]},"action":{"text":"States its VAT number on all contracts, invoices, order forms, delivery notes and other business documents.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only to the extent the number must be communicated under VAT Code art. 53quater.","evidenceIds":["e3"]}],"exceptions":[{"text":"VAT-unit members state only their sub-number.","evidenceIds":["e4"]}],"timing":[{"text":"Article replaced from 1 January 2010 according to the publisher.","evidenceIds":["e5"]}],"limitations":["Research package rq-9107e257f62923254dc9907d2f323cb2.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","VAT Code art. 53quater was not read.","For Flie: quotes, work orders or delivery notes Flie prints for customers should show the company's VAT number from company settings.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e6"],"note":"Art. 30 of royal decree no. 1 was replaced from 1 January 2010. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7fe2e361-380a-41c6-acb6-0602f6459294

- inputSha256: `13b922d4af450c650af0a6354e29d2a91dbba0907d291c0ac2546b69120fa07f`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-f3e5e72a534e504408369ca3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-ef7fbf6fbe1d5058932d35ad (cited), vat-royal-decrees-fisconet-collection-2026-02/p-df178aa3cc6d02df6466c781 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-84cd1cefd1136adc75d1bd9d (context), vat-royal-decrees-fisconet-collection-2026-02/p-5b262611129653015ab70138 (context), vat-royal-decrees-fisconet-collection-2026-02/p-12d6d30b908428003e3b87e6 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-01853b242ff41ebf18ada3c0 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-5926104346b8216e3283793b (context), vat-royal-decrees-fisconet-collection-2026-02/p-19c3498efb6663d80821174f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fe2e361-380a-41c6-acb6-0602f6459294","kind":"deadline","title":"Refund of VAT paid in another EU member state to a taxable person established in Belgium (royal decree no. 56 of 10 April 2022, arts. 24, 26 and 27): the request, filed through the Belgian administration with activity description, refund period, invoice date and number, taxable amount and VAT per invoice and bank details, is due by 30 September of the year after the refund period; the request counts as filed only once all information required by arts. 24 and 25 is supplied; exempt transport services, supplies where the recipient is liable (reverse charge) and supplies under the special schemes of Title XII, chapter 6, sections 3-4 of Directive 2006/112/EC do not bar it; the administration does not forward it if the applicant uses the small-enterprise exemption scheme, makes only exempt supplies without deduction right, is not taxable or uses the agricultural flat-rate scheme","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ef7fbf6fbe1d5058932d35ad","quote":"3° une description des activités professionnelles du requérant pour lesquelles les biens ou les services"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ef7fbf6fbe1d5058932d35ad","quote":"aucune livraison de biens ou prestation de services réputée avoir eu lieu dans l'Etat membre de"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ef7fbf6fbe1d5058932d35ad","quote":"b) les livraisons de biens et les prestations de services pour lesquelles le destinataire est le"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ef7fbf6fbe1d5058932d35ad","quote":"redevable de la T.V.A. conformément aux articles 194 à 197 et à l'article 199 de la directive"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-df178aa3cc6d02df6466c781","quote":"4° la date et le numéro de la facture ou du document d'importation ;"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-df178aa3cc6d02df6466c781","quote":"5° la base d'imposition et le montant de T.V.A., libellés dans la devise de l'Etat membre de"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-df178aa3cc6d02df6466c781","quote":"7° ses données bancaires, y compris le numéro IBAN et le code BIC."},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-12d6d30b908428003e3b87e6","quote":"La demande de remboursement est introduite au plus tard le 30 septembre de l'année civile qui suit la période"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-12d6d30b908428003e3b87e6","quote":"L'administration accuse, par voie électronique, réception de la demande du requérant dans les meilleurs"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-01853b242ff41ebf18ada3c0","quote":"L'administration ne transmet pas la demande à l'Etat membre de remboursement lorsque, au cours de la"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-01853b242ff41ebf18ada3c0","quote":"période de remboursement, le requérant établi en Belgique :"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-01853b242ff41ebf18ada3c0","quote":"1° n'est pas assujetti à la taxe sur la valeur ajoutée ;"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-01853b242ff41ebf18ada3c0","quote":"2° n'effectue que des livraisons de biens ou des prestations de services exemptées sans droit à déduction"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-01853b242ff41ebf18ada3c0","quote":"3° bénéficie du régime de la franchise de taxe visé aux articles 56bis à 56undecies du Code ;"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-01853b242ff41ebf18ada3c0","quote":"4° bénéficie du régime forfaitaire des exploitants agricoles prévu à l'article 57 du Code."},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-12d6d30b908428003e3b87e6","quote":"de remboursement. La demande de remboursement est réputée introduite uniquement lorsque le requérant"},{"id":"e17","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-12d6d30b908428003e3b87e6","quote":"a fourni tous les renseignements exigés aux articles 24 et 25."},{"id":"e18","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ef7fbf6fbe1d5058932d35ad","quote":"a) les prestations de services de transport et les opérations accessoires qui sont exemptées"},{"id":"e19","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ef7fbf6fbe1d5058932d35ad","quote":"conformément aux articles 144, 146, 148, 149, 151, 153, 159 ou 160 de la directive"},{"id":"e20","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ef7fbf6fbe1d5058932d35ad","quote":"c) les livraisons de biens et les prestations de services pour lesquelles l'assujetti se prévaut d'un"},{"id":"e21","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-ef7fbf6fbe1d5058932d35ad","quote":"des régimes particuliers visés au titre XII, chapitre 6, section 3 ou 4, de la directive 2006/112/CE"},{"id":"e22","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-01853b242ff41ebf18ada3c0","quote":"(Le texte de l’AR n° 56 (2022), article 27, alinéa 1er, 3°, est modifié (Art. 10, AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac : 2024011655)\nà partir du 01.01.2025"},{"id":"e23","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-f3e5e72a534e504408369ca3","quote":"(Le texte de l’AR n° 56 (2022), article 24, est applicable à partir du 01.07.2022"},{"id":"e24","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-12d6d30b908428003e3b87e6","quote":"(Le texte de l’AR n° 56 (2022), article 26, est applicable à partir du 01.07.2022"}],"actor":{"text":"A taxable person established in Belgium asking for a refund of VAT charged in another member state (Belgium as member state of establishment).","evidenceIds":["e10","e11"]},"action":{"text":"Files the refund request with the required data, declaring that it made no supplies in the member state of refund other than the listed exceptions, and per invoice the date and number, the taxable amount and VAT in that state's currency.","evidenceIds":["e1","e2","e5","e6","e7"]},"conditions":[{"text":"Supplies for which the recipient is liable for VAT under arts. 194-197 and 199 of Directive 2006/112/EC (reverse charge) do not prevent the request.","evidenceIds":["e2","e3","e4"]},{"text":"Transport services and ancillary operations exempt under arts. 144, 146, 148, 149, 151, 153, 159 or 160 of Directive 2006/112/EC do not prevent the request (art. 24 § 1, 5°, a)).","evidenceIds":["e18","e19"]},{"text":"Supplies for which the applicant uses one of the special schemes of Title XII, chapter 6, section 3 or 4 of Directive 2006/112/EC do not prevent the request (art. 24 § 1, 5°, c)).","evidenceIds":["e20","e21"]}],"exceptions":[{"text":"Not forwarded where during the refund period the applicant was not a taxable person, made only exempt supplies without deduction right, used the small-enterprise exemption scheme of VAT Code arts. 56bis-56undecies or the agricultural flat-rate scheme of art. 57.","evidenceIds":["e10","e11","e12","e13","e14","e15"]}],"timing":[{"text":"At the latest on 30 September of the calendar year after the refund period; the administration acknowledges receipt electronically as soon as possible.","evidenceIds":["e8","e9"]},{"text":"The request is deemed filed only when the applicant has supplied all information required by arts. 24 and 25 (art. 26, first paragraph).","evidenceIds":["e16","e17"]}],"limitations":["Research package rq-7db7a5cb759ddb90b8115a8cc58c5008 (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-ef7fbf6fbe1d5058932d35ad, p-df178aa3cc6d02df6466c781, p-12d6d30b908428003e3b87e6, p-01853b242ff41ebf18ada3c0.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","Arts. 22-23 (electronic portal) and art. 25 were not in this batch. The request is decided by the member state of refund under its own rules; Belgian art. 12 sets the same 30 September deadline for foreign applicants in Belgium (p-e53683b5f569ce10eec2206a, not turned into a proposition).","For Flie: relevant only to companies working abroad; Flie keeps no foreign purchase invoices and should not track refund claims.","LR5 improvement 2026-12-11: added the art. 26 completeness rule to timing and the declaration exceptions a) and c) of art. 24 § 1, 5° (review lp-d182aebca78816e92df516d1). Art. 25 was not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e22","e23","e24"],"note":"Art. 27 of royal decree no. 56 (2022) was last amended from 1 January 2025 (first paragraph, 3°, quoted as an exception). Arts. 24 and 26 apply from 1 July 2022, for requests filed after 30 June 2022. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### vat-royal-decrees-fisconet-collection-2026-02 p-abdb2b10be22d9bb27f515b4 (cited by lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e)

```text
- autres cas 50 EUR par donnée erronée avec un
maximum de 1.200 EUR
c) non-respect de la procédure de dépôt 400 EUR par document
d) non-respect des conditions relatives à la 250 EUR
périodicité de dépôt
3. Autres listes et relevés
A. Non-dépôt 250 EUR par document
B. Dépôt tardif 50 EUR par document et par mois de
retard (1) avec un maximum de 250
EUR
- AR n° 44 / 6 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 44 (2012) -
C. Données manquantes ou erronées 50 EUR par donnée manquante ou
erronée avec un maximum de 200
EUR
D. Non-respect de la procédure de dépôt 200 EUR par document
SECTION 2 : FACTURES ET AUTRES DOCUMENTS PREVUS PAR OU EN VERTU DE LA
REGLEMENTATION
I. Facture et document en tenant lieu
(Le texte de l’AR n° 44, Annexe, Section 2, I, C., est inséré (Art. 5, AR 08.07.2025, M.B.14.07.2025, p.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-865fdc76b862ff1e0005fc5a (cited by lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e)

```text
59264,Numac: 2025005169) à partir du 01.01.2026 (Art. 6, AR 08.07.2025))
A. Non établi ou délivré dans le délai prévu par ou en vertu de la Par facture ou document en
réglementation tenant lieu :
- 1ère infraction : 50 EUR
avec un maximum de 500
EUR
- 2ème infraction : 125 EUR
avec un maximum de 1.250
EUR
- infractions suivantes : 250
EUR avec un maximum de
5.000 EUR
B. Ne satisfait pas à une autre obligation prévue par ou en vertu Par facture ou document en
de la réglementation, à l’exception des infractions visées aux tenant lieu :
autres sections - 1ère infraction :
* Purement accidentelle
ou qui ne porte aucun
préjudice aux intérêts
du Trésor : 25 EUR
avec un minimum de
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d76ec42f90ae4afa0fa803dc (cited by lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e)

```text
50 EUR et un
maximum de 250 EUR
* Autre : 50 EUR avec un
maximum de 500 EUR
- 2ème infraction : 125 EUR
avec un maximum de 1.250
EUR
- infractions suivantes : 250
EUR avec un maximum de
5.000 EUR
C. Non-disposition des moyens techniques permettant -1ère infraction : 1500
- EUR
d'émettre et de recevoir une facture électronique
structurée -2ème infraction :3000 EUR
-infractions suivantes :
5.000 EUR
- AR n° 44 / 7 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 44 (2012) -
Pour l'application de l'alinéa 1er, une infraction ne peut
être considérée comme une deuxième infraction ou une
```

### vat-royal-decrees-fisconet-collection-2026-02 p-aaf329525e79de63276bc217 (context by lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e)

```text
2bis. Liste des livraisons intracommunautaires de moyens de transport neufs visée à l'article
53sexies, § 2, du Code
(AR n° 44, annexe, section 1re, IV, 2bis. est inséré à partir du 01.01.2020 (Art. 7, AR 11.12.2019, M.B. 23.12.2019, p.
116136))
A. Non-dépôt 3.000 EUR par document
B. Dépôt tardif Par document :
a) retard de maximum 2 mois 25 EUR par livraison à reprendre
avec un minimum de 75 EUR et un
maximum de 1.500 EUR
b) retard de maximum 6 mois 75 EUR par livraison à reprendre
avec un minimum de 225 EUR et un
maximum de 2.250 EUR
c) retard de plus de 6 mois 3.000 EUR par document
C. Irrégularités
a) données manquantes 150 EUR par donnée manquante
avec un maximum de 1.350 EUR
b) données erronées
- données exactes reprises dans la liste 25 EUR par donnée erronée avec un
visée suivante à déposer minimum de 50 EUR et un maximum
de 750 EUR
```

### vat-royal-decrees-fisconet-collection-2026-02 p-af90157d5ae36b4dadd0b468 (context by lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e)

```text
infraction suivante qu'après la constatation de cette
infraction par l'administration, au plus tôt trois mois
après que l'infraction précédente ayant donné lieu à
une amende administrative ait été constatée par
l'administration.
II. Ticket de caisse et note ou reçu
Texte à partir du 10.01.2026
A. Non-détention d'un système de caisse qui satisfait à - 1ère infraction : 1.500 EUR
l'arrêté royal du 30 décembre 2009 fixant la définition - 2ème infraction : 3.000 EUR
et les conditions auxquelles doit répondre un système - infractions suivantes : 5.000
de caisse enregistreuse EUR
B. Non-respect de l'obligation de délivrance d'un ticket de Par ticket de caisse, note ou reçu :
caisse, note ou reçu visés à l'arrêté royal n° 1 du 29 - 1ère infraction : 50 EUR avec
décembre 1992 un maximum de 500 EUR
- 2ème infraction : 125 EUR avec
un maximum de 1.250 EUR
- infractions suivantes : 250
EUR avec un maximum de
5.000 EUR
C. Non-respect de toute autre obligation relative au ticket Par ticket de caisse, note ou reçu :
```

### vat-royal-decrees-fisconet-collection-2026-02 p-95cd01ac0861d72a1ba3fab2 (context by lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e)

```text
Article 1
(Le texte de l’AR n° 44, dd. 09.07.2012, article 1, est applicable à partir du 01.07.2012 (Art. 1, AR 09.07.2012, M.B. 17.07.2012))
Les montants des amendes fiscales non proportionnelles en cas d’infractions visées à l’article 70, § 4, alinéa
1er, du Code de la taxe sur la valeur ajoutée, sont fixés dans l’annexe au présent arrêté.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-239950245ecfc6e5d2eb2460 (cited by lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e)

```text
Article 2
(Le texte de l’AR n° 44, dd. 09.07.2012, article 2, est applicable à partir du 01.07.2012 (Art. 2, AR 09.07.2012, M.B. 17.07.2012))
Lorsque l’infraction a été commise dans le but d’éluder la taxe, le montant de l’amende la plus élevée prévu
pour cette infraction est doublé sans pouvoir dépasser 5.000 euros par infraction.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-c781c491d2c86732a5934a00 (cited by lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e)

```text
Article 3
(Le texte de l’AR n° 44, dd. 09.07.2012, article 3, est applicable à partir du 01.07.2012 (Art. 3, AR 09.07.2012, M.B. 17.07.2012))
Pour la détermination du montant de l’amende à appliquer, les mêmes infractions sont prises en
considération pendant une période de quatre années précédant le moment où l’infraction est commise.
Les infractions sont considérées comme des premières infractions lorsque des mêmes infractions n’ont pas
été réprimées préalablement à la date où elles ont été commises.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-444f100db7dc3c6c6385fd87 (context by lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e)

```text
Article 4
(Le texte de l’AR n° 44, dd. 09.07.2012, article 4, est applicable à partir du 01.07.2012 (Art. 4, AR 09.07.2012, M.B. 17.07.2012))
Le présent arrêté remplace l’arrêté royal n° 44 du 21 octobre 1993 fixant le montant des amendes fiscales
non proportionnelles en matière de taxe sur la valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6c00bed26e6781d7fd805a7b (context by lk-3046470d-fa43-495b-98fe-9f0ebae82cef)

```text
Exécution des articles 49, 54, 80 et 99, § 5 du Code de la TVA.
Dernièrement modifiée à partir du 01.01.2026 :
- 17 décembre 2025. - Arrêté royal modifiant les arrêtés royaux nos 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 et 59 en matière de taxe sur la
valeur ajoutée, p. 99208, Numac: 2025009888
```

### vat-royal-decrees-fisconet-collection-2026-02 p-5643ab171a308fccf38fc0c1 (cited by lk-3046470d-fa43-495b-98fe-9f0ebae82cef)

```text
Article 1
(Le texte de l’AR n° 8, article 1, § 2, 2°, est modifié à partir du 01.01.2004 (Art.14, AR 20.02.2004, M.B. 27.02.2004))
(Droit futur disponible à partir du 01.01.2026, voir l'historique)
Lorsque le montant de la taxe due comprend une fraction d'euro avec plus de deux décimales, cette fraction
doit être arrondie au cent supérieur ou inférieur, selon que la troisième décimale atteint ou n'atteint pas 5.
Cet arrondissement est opéré :
1° par document, dans tous les cas où le montant de la taxe doit être mentionné soit sur une facture ou un
autre document dressé en exécution du Code, soit dans un des registres prévus à l'article 14 de l'arrêté royal
n° 1 relatif aux mesures tendant à assurer le paiement de la taxe sur la valeur ajoutée;
2° par rubrique des déclarations prévues, selon le cas, par les articles 53, § 1, alinéa 1er, 2°, 53ter, 1°, et
53nonies, § 1er, du Code.
L'arrondissement peut toutefois, pour des raisons d'organisation comptable, être opéré par bien ou service,
par taux de taxe ou autrement, pour autant qu'il soit fait conformément à l'alinéa 1er.
Par dérogation aux alinéas 1er à 3, les factures électroniques structurées émises en vertu de l'article 53, §
2bis, du Code sont soumises aux règles d'arrondissement faisant partie des normes visées à l'article 13ter de
l'arrêté royal n° 1, du 29 décembre 1992, relatif aux mesures tendant à assurer le paiement de la taxe sur la
valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4e0df6b9c73c484a6475527c (cited by lk-3046470d-fa43-495b-98fe-9f0ebae82cef)

```text
Article 2
(Le texte de AR n° 8, article 2, est applicable à partir du 01.01.2002 (Art.6, § 13, 3°, AR 20.07.2000))
Doivent également être arrondis conformément à l'article 1er, alinéa 1er :
1° le résultat du calcul effectué pour déterminer la partie de la taxe déductible en vertu des articles 45 à
49 du Code;
2° (Abrogé)
3° le montant de la taxe à restituer et à inscrire soit dans le document rectificatif prévu par l'article 4, par.
1er, 1er, de l'arrêté royal n° 4, du 29 décembre 1969, soit dans la demande en restitution.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-3173aacaae397d69c4956130 (context by lk-3046470d-fa43-495b-98fe-9f0ebae82cef)

```text
Article 3
(Le texte de AR n° 8, article 3, est applicable à partir du 01.01.1971 (AR 12.03.1970))
Le présent arrêté entre en vigueur à la même date que la loi du 3 juillet 1969 créant le Code de la taxe sur la
valeur ajoutée.
```

### vat-royal-decree-2025-12-17 p-6ad713955179c29b278b6615 (context by lk-3046470d-fa43-495b-98fe-9f0ebae82cef)

```text
Art. 9. In artikel 3, § 1, van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 18 december 2015, worden de volgende wijzigingen aangebracht:
a) in de bepaling onder 1°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2";
b) in de bepaling onder 7°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2".
```

### vat-royal-decree-2025-12-17 p-8327c79033a12f2ce2455064 (cited by lk-3046470d-fa43-495b-98fe-9f0ebae82cef)

```text
Art. 10. Artikel 1 van het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 20 februari 2004, wordt aangevuld met een lid, luidende:
"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.".
```

### vat-royal-decree-2025-12-17 p-1818cdd815e78e481c157441 (context by lk-3046470d-fa43-495b-98fe-9f0ebae82cef)

```text
Art. 11. Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven.
HOOFDSTUK 5. - Aangiftesysteem voor de uitvoer van goederen
```

### vat-royal-decree-2025-12-17 p-30443adcd3e7263ffa111c65 (context by lk-3046470d-fa43-495b-98fe-9f0ebae82cef, lk-45ca6d64-1443-413f-ac06-ab595710e50f, lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Art. 32. Artikel 4 van het koninklijk besluit nr. 53 van 23 december 1994 met betrekking tot de bijzondere regeling van belastingheffing over de winstmarge voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### vat-royal-decree-2025-12-17 p-5d92e9d8e6bb36917069d1f6 (cited by lk-3046470d-fa43-495b-98fe-9f0ebae82cef, lk-45ca6d64-1443-413f-ac06-ab595710e50f, lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Art. 33. Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026.
In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### vat-royal-decree-2025-12-17 p-48445c5e7dbca5a043e5a67a (context by lk-3046470d-fa43-495b-98fe-9f0ebae82cef, lk-45ca6d64-1443-413f-ac06-ab595710e50f, lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Art. 34. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f61030a762c0417fc5cf1fa5 (context by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
Article 5
```

### vat-royal-decrees-fisconet-collection-2026-02 p-680212bc00290f6b7902920f (cited by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
§ 1er. Lorsque, au cours d'une année civile, le montant total du chiffre d'affaires dépasse de dix p.c. au
maximum le montant visé à l'article 56ter, § 1er, alinéa 1er, du Code, l'assujetti qui fait usage du régime de la
franchise de taxe est soumis au régime normal de la taxe dès le 1er janvier de l'année civile qui suit.
L'assujetti visé à l'alinéa 1er le notifie à l'administration en charge de la taxe sur la valeur ajoutée, au plus tard
le 15 décembre de l'année civile en cours, au moyen de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal
n° 10.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-133ccf261a8b5e21a0320b67 (context by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
§ 2. Lorsque, au cours d'une année civile, le montant total du chiffre d'affaires dépasse de plus de dix p.c. le
montant visé à l'article 56ter, § 1er, alinéa 1er, du Code, l'assujetti est soumis au régime normal de la taxe dès
la première opération, considérée dans sa totalité, pour laquelle le montant susvisé est dépassé.
L'assujetti visé à l'alinéa 1er le notifie immédiatement à l'administration en charge de la taxe sur la valeur
ajoutée au moyen de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-90a5dc356d57043239a0bc94 (cited by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
§ 3. Lorsque l'assujetti visé à l'article 56ter, § 1er, du Code est exclu du régime de la franchise de taxe parce
qu'il réalise de manière habituelle des activités visées à l'article 56bis, § 2, alinéa 2, du Code, il est alors soumis
au régime normal de la taxe dès la première opération réalisée dans le cadre d'une activité habituelle visée à
l'article 56bis, § 2, alinéa 2, du Code.
L'assujetti visé à l'alinéa 1er le notifie immédiatement à l'administration en charge de la taxe sur la valeur
ajoutée au moyen de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10.
L'assujetti peut revenir au régime de la franchise de taxe au plus tôt le 1er janvier de la deuxième année qui
suit celle au cours de laquelle l'exclusion visée à l'alinéa 1er a pris cours, pour autant qu'à ce moment, il ne
réalise plus de manière habituelle les activités visées à l'article 56bis, § 2, alinéa 2, du Code. L'assujetti notifie
ce changement de régime de taxation à l'administration en charge de la taxe sur la valeur ajoutée avant le 15
décembre au moyen de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10. Ce changement a effet
au 1er janvier de l'année qui suit.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6485a612150b8ad31c5a912e (context by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
§ 4. Lorsque l'assujetti visé à l'article 56ter, § 1er, du Code est exclu du régime de la franchise de taxe parce
qu'il établit le siège de son activité économique en dehors de la Belgique, cette exclusion prend effet à la date
du changement du lieu du siège de son activité économique en dehors de la Belgique.
L'assujetti visé à l'alinéa 1er le notifie immédiatement à l'administration en charge de la taxe sur la valeur
ajoutée au moyen de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10.
- AR n° 19 / 3 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 19 (2024) -
L'assujetti visé à l'alinéa 1er peut revenir au régime de la franchise de taxe lorsqu'il établit à nouveau le siège
de son activité économique en Belgique, dans les conditions et moyennant les formalités visées à
l'article 3, § 2.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a8129d20d631b78b861eae92 (cited by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
§ 5. L'assujetti visé à l'article 56ter, § 1er, du Code peut opter pour le régime normal de la taxe, au moyen
de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10. Cette option prend effet à l'expiration du
mois qui suit celui au cours duquel cette déclaration est introduite.
L'assujetti ne peut revenir au régime de la franchise de taxe avant le 1er janvier de la deuxième année qui suit
celle au cours de laquelle l'option visée à l'alinéa 1er a pris cours. Ce changement de régime de taxation est
notifié à l'administration en charge de la taxe sur la valeur ajoutée avant le 15 décembre au moyen de la
déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10. Ce changement a effet au 1er janvier de l'année
qui suit.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-fe090a5d81134fceca139677 (context by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
Article 6
```

### vat-royal-decrees-fisconet-collection-2026-02 p-12c2b92b55f4c509713c7f87 (context by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d, lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Article 14
L'arrêté royal n° 19, du 29 juin 2014, relatif au régime de la franchise de taxe sur la valeur ajoutée en faveur
des petites entreprises est abrogé.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0ec2033c55d7e4d080bcb9ed (cited by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d, lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Article 15
Le présent arrêté entre en vigueur le 1er janvier 2025.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a108d29ece0f283ac43a266a (context by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d, lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Article 16
Le ministre qui a les Finances dans ses attributions est chargé de l'exécution du présent arrêté.
- AR n° 19 / 7 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 20 -
Arrêté royal n° 20, du 20 juillet 1970, fixant les taux de la taxe sur la valeur ajoutée et déterminant la
répartition des biens et des services selon ces taux
Exécution de l'article 37 du Code de la TVA.
Dernièrement modifié par :
*14 FEVRIER 2026. - Arrêté royal modifiant l'arrêté royal n° 20, du 20 juillet 1970, fixant les taux de la taxe sur la valeur ajoutée et déterminant
la répartition des biens et des services selon ces taux en ce qui concerne la réforme de certains taux de T.V.A. dans le cadre de l'accord budgétaire
pluriannuel, Numac : 2026001322
* 10 FEVRIER 2026. - Loi portant des dispositions diverses en matière de taxe sur la valeur ajoutée, Numac: 2026001291
```

### vat-royal-decree-2025-12-17 p-ae205c02d328b3d8a088b5f0 (context by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
Art. 25. In het opschrift van het koninklijk besluit nr. 10 van 29 december 1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 29 juni 2021, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decree-2025-12-17 p-cf14228dc669c540e518421a (cited by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
Art. 26. In artikel 2 van het koninklijk besluit nr. 19 van 15 december 2024 met betrekking tot de vrijstellingsregeling van belasting over de toegevoegde waarde in het voordeel van kleine ondernemingen, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decree-2025-12-17 p-564281cf9565cc72d64ef499 (context by lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d)

```text
Art. 27. In artikel 8 van het koninklijk besluit nr. 22 van 15 september 1970 met betrekking tot de bijzondere regeling voor landbouwondernemers inzake belasting over de toegevoegde waarde, vervangen bij het koninklijk van 27 december 2021 en laatstelijk gewijzigd bij het koninklijk besluit van 15 december 2024, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decrees-fisconet-collection-2026-02 p-462a347aad2c7a07d37d9e1e (cited by lk-43e04a97-80d2-4ce0-a63f-981089368d3d)

```text
Article 20
(Le texte de l’AR n° 1, article 20, § 4, est remplacé (Art. 2, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du
01.01.2024 (Art. 36, alinéa 1er, AR 17.12.2023))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f8fb6fddcce0bbc4f89040b3 (cited by lk-43e04a97-80d2-4ce0-a63f-981089368d3d)

```text
§ 1er Par dérogation à l'article 51, § 1er, 1°, du Code, le cocontractant de l'assujetti établi en Belgique qui
effectue une des opérations indiquées au paragraphe 2, acquitte la taxe due en raison de cette opération
lorsqu'il est lui-même un assujetti tenu au dépôt de la déclaration visée à l'article 53, § 1er, alinéa 1er, 2°, du
Code. Il acquitte la taxe de la manière prévue au paragraphe 4.
Le cocontractant identifié à la T.V.A. conformément à l'article 50, § 1er, alinéa 1er, 1°, du Code qui n'est pas
tenu au dépôt de la déclaration visée à l'article 53, § 1er, alinéa 1er, 2°, du Code, informe le prestataire de
services, lorsqu'il communique à ce dernier son numéro d'identification à la T.V.A. conformément à l'article
53quater, § 1er, alinéa 1er, 1°, du Code, qu'il ne remplit pas les conditions prévues à l'alinéa 1er.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-57701bb9e32be04ea684252f (cited by lk-43e04a97-80d2-4ce0-a63f-981089368d3d)

```text
§ 2. Est visé tout travail immobilier au sens de l'article 19 § 2, du Code.
Sont également visés, dans la mesure ou ils ne sont pas des travaux immobiliers :
1° toute opération comportant à la fois la fourniture et la fixation à un bâtiment :
a) de tout ou partie des éléments constitutifs d'une installation de chauffage central ou de
climatisation, en ce compris les brûleurs, réservoirs et appareils de régulation et de contrôle
reliés à la chaudière ou aux radiateurs;
b) de tout ou partie des éléments constitutifs d'une installation sanitaire d'un bâtiment et, plus
généralement, de tous appareils fixes pour usages sanitaires ou hygiéniques branchés sur une
conduite d'eau ou d'égout;
c) de tout ou partie des éléments constitutifs d'une installation électrique d'un bâtiment, à
l'exclusion des appareils d'éclairage et des lampes;
d) de tout ou partie des éléments constitutifs d'une installation de sonnerie électrique, d'une
installation de détection d'incendie et de protection contre le vol, d'une installation de téléphonie
intérieure;
e) d'armoires de rangement, éviers, armoires-éviers et sous-éviers, armoires-lavabos et sous-
lavabos, hottes, ventilateurs et aérateurs équipant une cuisine ou une salle de bains;
f) de volets, persiennes et stores placés à l'extérieur du bâtiment;
2° toute opération comportant à la fois la fourniture et le placement dans un bâtiment de revêtements de
mur ou de sol, qu'il y ait fixation au bâtiment ou que le placement ne nécessite qu'un simple découpage,
sur place, aux dimensions de la surface à recouvrir;
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a1582a0b752cf074d28c633e (cited by lk-43e04a97-80d2-4ce0-a63f-981089368d3d)

```text
3° tout travail de fixation, de placement, de réparation, d'entretien et de nettoyage des biens visés au 1°
ou 2° ci-avant.
Est aussi visée la mise à disposition de personnel en vue de l'exécution d'un travail immobilier ou d'une des
opérations visées au 1°, 2° ou 3° ci-avant.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-bd9d050d29f3391b0788c148 (cited by lk-43e04a97-80d2-4ce0-a63f-981089368d3d)

```text
§ 3. La facture émise par le prestataire de services visé au paragraphe 1er et le double qu'il conserve,
relatifs aux opérations visées au paragraphe 2 qu'il effectue, constatent l'existence des divers éléments
justificatifs de l'application du présent article, ne mentionnent pas pour ces opérations le taux et le montant
- AR n°1 / 20 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
de la taxe due mais portent, lorsque le preneur n'a pas procédé à l'information visée au paragraphe 1er, alinéa
2, la mention suivante :
"Autoliquidation : En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de
la facture, le client est présumé reconnaître qu'il est un assujetti tenu au dépôt de déclarations périodiques.
Si cette condition n'est pas remplie, le client endossera, par rapport à cette condition, la responsabilité quant
au paiement de la taxe, des intérêts et des amendes dus.".
Sauf collusion entre les parties, l'absence de contestation de la facture par le client décharge la responsabilité
du prestataire de services par rapport à la condition relative à la qualité du client visée à l'alinéa 1er.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0f1a631815d1c80ac57ede95 (cited by lk-43e04a97-80d2-4ce0-a63f-981089368d3d)

```text
§ 4. Le cocontractant visé au paragraphe 1er reprend la taxe due en raison de ces opérations dans la
déclaration relative à la période au cours de laquelle la taxe est exigible.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a9ce2a9904e7b2c86e1eb955 (context by lk-43e04a97-80d2-4ce0-a63f-981089368d3d)

```text
Article 20bis
(Le texte de l’AR n° 1, article 20bis, est remplacé (Art. 3, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 202304832) à partir du
01.01.2024 (Art. 36, alinéa 1er, AR 17.12.2023))
Par dérogation à l'article 51, § 1er, 1°, du Code, le cocontractant de l'assujetti qui effectue une livraison visée
à l'alinéa 2, acquitte la taxe due en raison de cette livraison lorsqu'il est lui-même un assujetti tenu au dépôt
de la déclaration visée à l'article 53, § 1er, alinéa 1er, 2°, du Code. Il acquitte la taxe de la manière prévue à
l'alinéa 5.
Sont visées, pour l'application du présent article :
1° les livraisons d'or sous la forme de matière première ou de produits semi-ouvrés d'une pureté égale
ou supérieure à 325 millièmes ;
2° les livraisons d'or d'investissement visées à l'article 44bis, § 1er, alinéa 1er, du Code, effectuées par un
assujetti qui, conformément à l'article 44bis, § 1er, alinéas 2 ou 3, du Code a opté pour la taxation de
ces livraisons.
L'assujetti qui effectue des opérations visées à l'alinéa 2, ne reprend pas sur les factures qu'il émet pour ces
opérations, le taux et le montant de la taxe due, mais il y porte la mention suivante :
"Autoliquidation : En l'absence de contestation par écrit, dans un délai d'un mois à compter de la réception de
la facture, le client est présumé reconnaître qu'il est un assujetti tenu au dépôt de déclarations périodiques.
Si cette condition n'est pas remplie, le client endossera, par rapport à cette condition, la responsabilité quant
au paiement de la taxe, des intérêts et des amendes dus.".
Sauf collusion entre les parties, l'absence de contestation de la facture par le client décharge la responsabilité
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2e578e0140336ebd75296f2f (context by lk-43e04a97-80d2-4ce0-a63f-981089368d3d)

```text
Article 19
(Le texte de l’AR n° 1, article 19, est abrogé à partir du 10.04.2021 (AR 29.03.2021, M.B. 31.03.2021, p. 30566))
- AR n°1 / 19 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
(Abrogé)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-15387cb978e9a2b12f4737b1 (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
Article 4
(Le texte de l'AR n° 35, article 4, est applicable à partir du 01.01.2000 (AR 28.12.1999))
Notre Ministre des Finances est chargé de l'exécution du présent arrêté.
- AR n° 35 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 41 -
Arrêté royal n° 41, du 30 janvier 1987, fixant le montant des amendes fiscales proportionnelles en matière
de taxe sur la valeur ajoutée
Exécution des articles 70, 71 et 84 du Code de la TVA.
Dernièrement modifié à partir du 10.01.2026 par :
- 17 décembre 2025. - Arrêté royal modifiant les arrêtés royaux nos 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 et 59 en matière de taxe sur la
valeur ajoutée, p. 99208, Numac: 2025009888
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8446b361cfd7ac1bf5692f18 (cited by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
Article 1
(Le texte de l’AR n° 41, article 1, est applicable à partir du 01.11.1993 (Art.1, AR 21.10.1993))
L'échelle de réduction des amendes fiscales proportionnelles en matière de taxe sur la valeur ajoutée est fixée:
1° pour les infractions commises avant le 1er novembre 1993, au tableau A, et pour les infractions
commises après le 31 octobre 1993, au tableau G de l'annexe au présent arrêté, en cas d'infractions
visées à l'article 70, § 1er, du Code de la taxe sur la valeur ajoutée;
2° pour les infractions commises avant le 1er novembre 1993, au tableau B, et pour les infractions
commises après le 31 octobre 1993, au tableau H de l'annexe au présent arrêté, en cas d'infractions
visées à l'article 70, § 1erbis, du même Code;
3° au tableau C de l'annexe au présent arrêté, en cas d'infractions visées à l'article 70, § 2, du même Code;
4° pour les infractions commises avant le 1er novembre 1993, au tableau D, et pour les infractions
commises après le 31 octobre 1993, au tableau I de l'annexe au présent arrêté, en cas d'infractions
visées à l'article 70, § 3, du même Code;
5° au tableau E de l'annexe au présent arrêté, en cas d'infractions visées à l'article 70, § 5, du même Code;
6° pour les infractions commises avant le 1er novembre 1993, au tableau F, et pour les infractions
commises après le 31 octobre 1993, au tableau J de l'annexe au présent arrêté, en cas d'infractions
visées à l'article 71 du même Code.
Toutefois, l'échelle de réduction prévue aux tableaux A à J de l'annexe au présent arrêté n'est pas applicable
en cas d'infractions commises dans l'intention d'éluder ou de permettre d'éluder la taxe.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-7aed784be6c26742620b539a (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
Article 2
(Le texte de l’AR n° 41, article 2, est abrogé à partir du 01.04.2019 (Art. 17, AR 17.03.2019, M.B. 08.04.2019, p. 35699). L’arrêté du 17.03.2019
n'est pas applicable à la contrainte qui a été notifiée ou signifiée avant la date de son entrée en vigueur – 01.04.2019 (Art. 23, AR 17.03.2019))
(Abrogé)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-803816bdec16f120903b421d (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
Section 3.- Exportations.
XII. Infractions commises dans l'application de l'article 39 du Code.
1. A) Exemption invoquée ou appliquée à tort 10 p.c. de la taxe due
B) Défaut de preuve du droit à l'exemption 10 p.c. de la taxe due
2. Infractions commises dans l'application de la suspension
du paiement de la taxe prévue par l'article 15 de l'arrêté
royal n° 18 du 29 décembre 1992 relatif aux exemptions
concernant les exportations de biens et de services en
dehors de la Communauté, en matière de taxe sur la
valeur ajoutée, en exécution de l'article 39, § 3, du Code.
A) Le bénéfice de la suspension a été invoqué pour 10 p.c. de la taxe dont la
des opérations non visées par elle, qui rendent la suspension a été invoquée
taxe exigible abusivement
B) Les biens reçoivent une destination non prévue 10 p.c. de la taxe due
par le régime de la suspension, qui rend la taxe
exigible et l'assujetti n'a pas effectué la
régularisation devenue obligatoire au moment où
intervient cette modification
XIII. (abrogée)
XIV. Infractions dans l'application de l'article 42, § 3, 8°, et de l'article
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a374df273fd7aa9555b38cf2 (cited by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
40, § 1er, 1°, a, du Code, relatif aux importations et aux
(10) Il y a lieu d'entendre par "irrégularités purement accidentelles", les irrégularités dues à l'ignorance, l'erreur ou la
négligence pour lesquelles la bonne foi du contrevenant ne peut être mise en doute.
- AR n° 41 / 19 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 41 -
acquisitions intracommunautaires de biens visés à l'article 42, §
3, 8°, du Code.
1. Une autorisation a été délivrée à tort sur la base de 20 p.c. de la taxe dont la
renseignements erronés fournis par le demandeur franchise a été obtenue
2. Infractions dans l'application de l'autorisation.
A) Le bénéfice de l'autorisation a été invoqué pour 10 p.c. de la taxe dont la
des opérations non visées par elle franchise a été obtenue
abusivement
B) Le registre de comparaison ou la comptabilité, 20 p.c. de la taxe dont la
prescrit pour le contrôle de la franchise, n'est pas franchise a été obtenue
tenu ou est tenu de telle façon que ce contrôle est
très difficile. Le titulaire de l'autorisation ne
satisfait pas à la demande de l'agent du contrôle
de dresser ou d'adapter le registre ou la
comptabilité dans un délai raisonnable
```

### vat-royal-decrees-fisconet-collection-2026-02 p-501897cbb966b801002afb6b (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
C) Les biens ne sont pas exportés dans le délai prévu
par l'autorisation et :
1° le titulaire de l'autorisation a opéré la 10 p.c. de la taxe à régulariser
régularisation conformément aux
conditions de l'autorisation
2° au moment du contrôle, le titulaire de 20 p.c. de la taxe à régulariser
l'autorisation n'a pas encore opéré la
régularisation devenue obligatoire
Section 4.- Entrepôt autre que douanier.
XV. Infractions commises dans l'application de l'article 39quater du 10 p.c. de la taxe due
Code
- AR n° 41 / 20 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 41 -
TABLEAU H
______
AMENDES APPLICABLES EN CAS D'INFRACTIONS
VISEES A L'ARTICLE 70, § 1erbis, DU CODE
Taxes déduites à tort.
Le montant des taxes déduites erronément pour une période contrôlée
d'un an (11) est :
```

### vat-royal-decrees-fisconet-collection-2026-02 p-74857d56a998bfd2a23c7928 (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
- supérieur à 1.250 EUR 10 p.c. de la taxe pour laquelle le
report a été appliqué ou utilisé à
tort;
6. Paiement tardif de la taxe en raison d'infractions 10 p.c. de la taxe due
relatives aux régimes douaniers suspensifs visés à
l'article 23, §§ 4 et 5, du Code, et aux régimes fiscaux
suspensifs visés au § 5 du même article
(L'intitulé de la rubrique IX, est remplacé à partir du 01.07.2021 (Art. 30, 2°, AR 29.06.2021, M.B. 01.07.2021, p. 66782, Numac :
2021042537, Errata M.B. 19.07.2021, p. 71155. Numac : 2021031859))
IX. Infractions relatives aux exemptions visées à l'article 40, § 1er, 10 p.c. de la taxe due
1°, 1° bis et 2°, et § 4, du Code
(L'intitulé de la rubrique IXbis, est inséré à partir du 01.07.2021 (Art. 30, 3°, AR 29.06.2021, M.B. 01.07.2021, p. 66782, Numac :
2021042537, Errata M.B. 19.07.2021, p. 71155. Numac : 2021031859))
IXbis. Défaut de paiement, en tout ou en partie, ou paiement tardif des 10 p.c. de la taxe due
taxes dues dont l'exigibilité résulte du dépôt de la déclaration
visée à l'articles 58sexies, § 3, du Code et qui restent dues au
dix-septième jour du mois qui suit la période à laquelle la
déclaration se rapporte.
X. Irrégularités relatives aux exemptions prévues par l'article 40, § 10 p.c. de la taxe due
1er, 1°, a, du Code, pour les importations de biens visés à
```

### vat-royal-decrees-fisconet-collection-2026-02 p-336e14cd1c27672f9da0a7f6 (cited by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
l'article 42, §§ 1er et 2, du Code, et irrégularités relatives aux
exemptions prévues par l'article 42, § 3, 1° à 6°, du Code
(8) Toute fraction de mois est comptée pour un mois entier.
(9) Lorsque la période contrôlée est inférieure ou supérieure à un an, le montant de 1.250 EUR est diminué ou augmenté
proportionnellement.
- AR n° 41 / 18 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 41 -
XI. Infractions en matière d'importation temporaire de moyens de
transport.
1. Moyen de transport régulièrement importé en franchise
temporaire et mis exceptionnellement à la disposition
d'une personne ayant sa résidence normale en Belgique;
abus de franchise.
A) Première infraction 10 p.c. de la taxe due
B) Deuxième infraction 20 p.c. de la taxe due
C) Infractions suivantes 100 p.c. de la taxe due
2. Moyen de transport qui ne peut pas être importé en
franchise temporaire.
A) Irrégularités purement accidentelles (10) 10 p.c. de la taxe due
B) Autres irrégularités 100 p.c. de la taxe due
```

### vat-royal-decrees-fisconet-collection-2026-02 p-bfbc923c71b6c584a0ee47b0 (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
reprise ci-après, constatée lors du contrôle des livres et
documents présentés.
Le montant des taxes dues pour une période contrôlée d'un an
(6) est :
- inférieur ou égal à 1.250 EUR 5 p.c. de la taxe due
- supérieur à 1.250 EUR 10 p.c. de la taxe due
Application à tort de :
- l'article 51, § 2, du Code ;
- l'article 20 de l'arrêté royal n° 1 du 29 décembre 1992 20 p.c. de la taxe due
relatif aux mesures tendant à assurer le paiement de la
taxe sur la valeur ajoutée
(6) Lorsque la période contrôlée est inférieure ou supérieure à un an, le montant de 1.250 EUR est diminué ou augmenté
proportionnellement.
- AR n° 41 / 15 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 41 -
V. Inexactitudes constatées lors du contrôle de la comptabilité
quant à son contenu ;
les opérations imposables n'ont pas été inscrites, en totalité ou
en partie, ou ont été inscrites tardivement dans la déclaration
prévue à cet effet ;
```

### vat-royal-decrees-fisconet-collection-2026-02 p-29c210928f98ecef4b95afcb (cited by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
la personne qui n'est pas tenue au dépôt d'une déclaration
néglige de payer la taxe due dans le délai prescrit et de la
manière prévue.
Le montant des taxes dues pour une période contrôlée d'un an
(7) est:
- inférieur ou égal à 1.250 EUR 10 p.c. de la taxe due
- supérieur à 1.250 EUR 20 p.c. de la taxe due
VI. Taxe à reverser à la suite du défaut de présenter le registre des 10 p.c. de la taxe à reverser
restitutions ou d'y inscrire une pièce rectificative
VII. 1. Application à tort de l'article 25ter, § 1er, alinéa 2, 1°, du 10 p.c. de la taxe due
Code
2. Infractions commises dans l'application des articles
39bis, 39ter et 42, §§ 1er, 2 et 3, 1° à 6°, du Code.
A) Exemption invoquée ou appliquée à tort 10 p.c. de la taxe due
B) Défaut de preuve du droit à l'exemption 10 p.c. de la taxe due
Section 2.- Importations.
(Le texte de l’AR n° 41, Tableau G, Section 1er, Rubrique VIII, point 5. est remplacé à partir du 01.07.2021 (Art. 2, AR 29.06.2021, M.B.
01.07.2021, p. 66782, Numac : 2021042537, Errata M.B. 19.07.2021, p. 71155. Numac : 2021031859))
VIII. Infractions à l'obligation de déclarer les biens et d'acquitter la
taxe dans les conditions prescrites par l'article 52 du Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-20535769e6925dcdc335c0bc (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
1. Importation des biens sans déclaration ou non
déclaration d'une partie des biens importés.
A) Les biens non déclarés sont des biens 25 p.c. de la taxe due
d'investissement
B) Les biens non déclarés ne sont pas des biens
d'investissement.
Le montant de la taxe due est :
- inférieur ou égal à 1.250 EUR 50 p.c. de la taxe due
- supérieur à 1.250 EUR 100 p.c. de la taxe due
- AR n° 41 / 16 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 41 -
2. Infractions relatives au montant de la taxe due sur les
biens déclarés ; sont notamment visées ici les erreurs
relatives :
- à la détermination de la base d'imposition ;
- à la conversion en franc belge ou en euro des
éléments constituant la base d'imposition ;
- à l'indication du taux de la T.V.A. ;
- à l'indication du montant de la taxe due.
A) Irrégularités purement accidentelles (7).
```

### vat-royal-decrees-fisconet-collection-2026-02 p-ad2e8902b75118ed211a5d76 (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
Le montant de la taxe complémentaire
est:
- inférieur ou égal à 1.250 EUR 5 p.c. de la taxe complé-
mentaire
- supérieur à 1.250 EUR 10 p.c. de la taxe complé-
mentaire
B) Autres irrégularités.
1° Erreurs relatives à l'indication du voir tableau I, 2
prix ou de ses accessoires
2° Autres erreurs 50 p.c. de la taxe complé-
mentaire
3. Infractions relatives à l'indication de la nature ou de la
quantité des biens importés.
A) Irrégularités purement accidentelles (8).
Le montant de la taxe complémentaire est:
- inférieur ou égal à 1.250 EUR 5 p.c. de la taxe complé-
mentaire
- supérieur à 1.250 EUR 10 p.c. de la taxe complé-
mentaire
B) Autres infractions voir tableau I, 1
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1f0f5f7e29f31473e797138b (cited by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
(7) Il y a lieu d'entendre par "irrégularités purement accidentelles", les irrégularités dues à l'ignorance, l'erreur ou la
négligence pour lesquelles la bonne foi du contrevenant ne peut être mise en doute.
- AR n° 41 / 17 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 41 -
4. Infractions en matière de crédit hebdomadaire par mois de retard (8), un
pourcentage égal à celui de
l'intérêt de retard, tel qu'il est
prévu à l'article 91, § 1er, du
Code, à calculer sur le montant
dû ou restant dû
5. Infractions relatives à l'application ou à l'utilisation à tort
du régime du report de paiement prévu à l'article 5, § 3,
de l'arrêté royal n° 7 du 29 décembre 1992 relatif aux
importations de biens pour l'application de la taxe sur la
valeur ajoutée.
Le montant des taxes dues pour une période contrôlée
d'un an (9), est :
- inférieur ou égal à 1.250 EUR 5 p.c. de la taxe pour laquelle le
report a été appliqué ou utilisé à
tort
```

### vat-royal-decree-2025-12-17 p-d7775ff042479dcc46f1c07a (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
Art. 29. In afdeling 1 van tabel G van de bijlage bij het koninklijk besluit nr. 41 van 30 januari 1987 tot vaststelling van het bedrag van de proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 29 september 2024, wordt de bepaling onder Ibis vervangen als volgt:
"Ibis. Défaut de paiement, en tout ou en partie, ou paiement tardif des taxes dues dont l'exigibilité résulte du dépôt de la déclaration visée aux articles 58ter, § 6, 58quater, § 6, et 58quinquies, § 6, du Code ou du dépôt de la déclaration visée aux articles 364, 369 septies et 369 vicies de la directive 2006/112/CE et qui restent dues au dixième jour du deuxième mois qui suit la période de déclaration pour laquelle la déclaration a été déposée. 10 p.c. de la taxe due". "Ibis. Gehele of gedeeltelijke niet-betaling of niet-tijdige betaling van de verschuldigde belasting waarvan de opeisbaarheid blijkt uit de ingediende aangifte bedoeld in de artikelen 58ter, § 6, 58quater, § 6, en 58quinquies, § 6, van het Wetboek of uit de ingediende aangifte bedoeld in de artikelen 364, 369 septies en 369 vicies van Richtlijn 2006/112/EG, en die nog verschuldigd blijft de tiende dag van de tweede maand die volgt op het aangiftetijdvak waarvoor de aangifte werd ingediend. 10 pct. van de verschuldigde belasting".
```

### vat-royal-decree-2025-12-17 p-227a641459c7579f8d8eefe5 (cited by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
Art. 30. In de bepaling onder 5 van rubriek VIII van afdeling 2 van tabel G van de bijlage bij hetzelfde besluit, vervangen bij het koninklijk besluit van 29 juni 2021, wordt het eerste lid vervangen als volgt:
"Inbreuken in verband met het toepassen van de in artikel 5, § 3, van het koninklijk besluit nr. 7 van 29 december 1992 met betrekking tot de invoer van goederen voor de toepassing van de belasting over de toegevoegde waarde bedoelde verleggingsregeling of met het ten onrechte inroepen van die regeling.".
```

### vat-royal-decree-2025-12-17 p-d9be9fb026400715c64f5fc1 (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f)

```text
Art. 31. In de bepaling onder A van afdeling 2, II, van de bijlage bij het koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde, vervangen bij het koninklijk besluit van 11 mei 2017, worden de woorden "in de horecasector" opgeheven.
```

### vat-royal-decree-2025-12-17 p-39a95f95d8c2e9065d30d211 (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f, lk-467375d1-175f-4cc0-9fea-47d63305fafe)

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

### vat-royal-decree-2025-12-17 p-764c6c3b3c9ace797186c718 (cited by lk-45ca6d64-1443-413f-ac06-ab595710e50f, lk-467375d1-175f-4cc0-9fea-47d63305fafe)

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

### vat-royal-decree-2025-12-17 p-1806d8d4486f191da8e1c44a (context by lk-45ca6d64-1443-413f-ac06-ab595710e50f, lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### vat-royal-decrees-fisconet-collection-2026-02 p-857d9035fc6f7b8c06cc3b6b (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Article 23
(Le texte de l’AR n° 1, article 23, § 1, 2°, est remplacé et § 2, est modifié à partir du 01.01.2013 (Art. 27, AR 19.12.2012, M.B. 31.12.2012, Ed.
1er))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a1c46781f0dd15d9b93b18f3 (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
§ 1. Tout assujetti doit tenir un registre dans lequel il inscrit les biens qu'il a expédiés ou transportés ou qui
ont été expédiés ou transportés, pour son compte, pour les besoins de son entreprise, à destination d'un autre
Etat membre de la Communauté, en vue de :
1° (Abrogé);
2° la prestation d'un service effectuée pour l'assujetti et ayant pour objet des expertises ou des travaux
portant sur ces biens, qui sont matériellement exécutés dans l'Etat membre d'arrivée de l'expédition
ou du transport des biens, pour autant que les biens, après expertises ou travaux, soient réexpédiés à
destination de cet assujetti en Belgique d'où ils avaient été initialement expédiés ou transportés;
- AR n°1 / 26 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
3° l'utilisation temporaire de ces biens sur le territoire de l'Etat membre d'arrivée de l'expédition ou du
transport de ces biens, pour les besoins d'une prestation de services effectuée par l'assujetti;
4° l'utilisation temporaire de ces biens, pour une période qui ne peut excéder 24 mois, sur le territoire d'
un autre Etat membre à l'intérieur duquel l'importation des mêmes biens en provenance d'un pays
tiers, en vue d'une utilisation temporaire, bénéficierait du régime de l'admission temporaire en
exonération totale de droits à l'importation;
5° la vente éventuelle si l'assujetti est un assujetti-revendeur visé à l'article 58, § 4, du Code, qui soumet
les biens au régime particulier d'imposition de la marge bénéficiaire.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-cd49523df0d1ef0e31ee10f4 (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
§ 2. En ce qui concerne l’unité T.V.A. au sens de l’article 4, § 2, du Code, le registre visé au paragraphe 1er,
doit être tenu par chaque membre, pour les opérations qui le concernent.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1f9104bac955b49e705bd2fd (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Article 24
(Le texte de l’AR n° 1, article 24, est applicable à partir du 01.01.1993 (AR 29.12.1992))
Dans le registre visé à l'article 23, l'assujetti inscrit, pour chaque opération :)
1° un numéro d'ordre;
2° la date de l'opération;
3° le nom et l'adresse du destinataire des biens concernés;
4° le cas échéant, le numéro d'identification à la T.V.A de ce destinataire et le lieu de destination des biens
concernés;
5° la quantité des biens expédiés ou transportés et la dénomination usuelle de ces biens;
6° leurs numéros ou marques d'identification lorsqu'ils en sont pourvus;
7° la valeur des biens expédiés ou transportés déterminée conformément à l'article 33, 1°, du Code;
8° la date de retour des biens;
9° la quantité et la dénomination usuelle des biens retournés lorsque celles-ci sont différentes de celles
des biens expédiés ou transportés;
10° la quantité des biens qui ne sont pas retournés ainsi que le motif du non-retour;
11° la date et le numéro d' inscription aux facturiers des factures ou documents en tenant lieu et des notes
de crédit qu'il a reçues ou délivrées concernant ces opérations.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-fb2bff9aec8b13a4ea26af5c (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Article 25
(Le texte de l’AR n° 1, article 25, §§ 1 et 2, est modifié à partir du 01.12.2022 (Art. 18, AR 26.10.2022, M.B. 10.11.2022 - Ed. 2, p. 82151, Numac
: 2022042522))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-16a4f1e77f9e3e7eebb5039c (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
§ 1er Tout assujetti doit tenir un registre des biens qui lui sont confiés par un assujetti en vue de la délivrance
à ce dernier d'un travail à façon au sens de l'article 1er, § 22, du Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f69faf6baaa818d5210054e9 (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
§ 2. Dans le registre visé au § 1er, l'assujetti inscrit également les biens qui lui ont été expédiés à partir d'un
autre Etat membre, par ou pour le compte d'un assujetti identifié à la taxe sur la valeur ajoutée dans cet autre
Etat membre, et qui font l'objet d'une expertise ou d'un travail matériel autre qu'un travail à façon au sens de
l'article 1er, § 22, du Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d3784ea142dc01d7ccf34825 (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
§ 3. Les dispositions des §§ 1er et 2 s’appliquent à chaque membre de l’unité T.V.A. au sens de l’article 4, §
2, du Code, pour les opérations qui le concernent.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b7144b1c0ed730e28fbf950c (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
§ 4. Les dispositions des §§ 1er, 2 et 3 ne sont pas applicables pour les opérations qui doivent être inscrites
dans le registre visé à l'article 28, § 1er.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-33f0ba2be4604956a9054811 (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Article 26
(Le texte de l’AR n° 1, article 26, est applicable à partir du 01.01.1996 (Art. 7, AR 25.02.1996))
Dans le registre visé à l'article 25, l'assujetti inscrit :
1° un numéro d'ordre;
2° la date de réception des biens;
3° le nom et l'adresse du donneur d'ordre;
- AR n°1 / 28 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
4° le numéro d'identification à la T.V.A. du donneur d'ordre;
5° la quantité des biens qui lui ont été confiés;
6° la dénomination usuelle de ces biens et leurs numéros ou marques d'identification lorsqu'ils en sont
pourvus;
7° dès l'achèvement de l'expertise ou du travail, la date de l'expédition ou du transport des biens ayant
fait l'objet de la prestation de services;
8° par envoi, la quantité de biens envoyés ainsi que leur dénomination usuelle;
9° la quantité et la dénomination usuelle des biens qui lui ont été confiés et qui ne sont pas retournés au
donneur d'ordre;
10° la date et le numéro d'inscription au facturier de sortie des factures et notes de crédit qu'il a délivrées
concernant la prestation de services effectuée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1bb42d93ca227057560c12eb (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
§ 5. Les registres tenus pour l'application du présent article, autres que ceux qui ont été clôturés depuis
plus de trois mois, doivent se trouver au siège d'exploitation.
Sur demande expresse des agents de l'administration en charge de la taxe sur la valeur ajoutée, de
l'administration en charge de l'établissement des impôts sur les revenus et de l'Administration générale des
douanes et accises, l'assujetti doit communiquer au siège d'exploitation les registres visés à l'alinéa
précédent.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0bf7078373d3121bf4b2005f (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe, lk-78eac199-9704-47d1-b092-3ffc201ce312)

```text
Article 29
(Le texte de l’AR n° 1, article 29, alinéa 2, est modifié à partir du 01.01.2020 (Art. 4, AR 11.12.2019, M.B. 23.12.2019, p. 116136))
Les inscriptions dans les registres visés aux articles 23, 25 et 28 sont faites sans blanc ni lacune; en cas de
rectification, l'écriture primitive doit rester lisible. Les registres doivent avant tout usage être cotés et être
soumis ensuite, pour être visés et paraphés, à l'office de contrôle de la T.V.A. dont relève l'assujetti.
Les registres visés aux articles 23, 24bis, 24ter, 25 et 28 peuvent être tenus de façon informatisée, selon les
modalités déterminées par le Ministre des Finances ou son délégué.
- AR n°1 / 32 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a46dfd358a1d9b350e8b227c (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe, lk-78eac199-9704-47d1-b092-3ffc201ce312)

```text
Article 30
(Le texte de l’AR n° 1, article 30, est remplacé à partir du 01.01.2010 (Art. 8, AR 09.12.2009, M.B. 17.12.2009))
Dans la mesure où le numéro d’identification à la T.V.A. doit être communiqué en vertu de l’article 53quater
du Code, ce numéro doit être mentionné sur tous les contrats, factures, bons de commande, notes d’envoi et
autres documents relatifs à l’activité économique de la personne concernée.
Les membres d’une unité T.V.A. au sens de l’article 4, § 2, du Code, ne peuvent mentionner sur les documents
visés à l’alinéa 1er qu’ils délivrent que le sous-numéro d’identification à la T.V.A. qui leur a été attribué en
vertu de l’article 50, §§ 1er, alinéa 1er, 6° ou 2, alinéa 2, du Code.
Chapitre V
DISPOSITION TEMPORAIRE
```

### vat-royal-decrees-fisconet-collection-2026-02 p-fb7be748a4ceac5c885e6743 (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Article 26quater
(Le texte de l’AR n° 1, article 26quater7, est inséré (Art. 6, AR 17.12.2023, M.B. 22.12.2023, p. 120969, Numac : 2023048329) à partir du
01.01.2024 (Art. 36, alinéa 1er, AR 17.12.2023))
Les registres visés à l'article 93duodecies/1, § 4, 2°, du Code, sont mis à disposition de l'administration belge
en charge de la taxe sur la valeur ajoutée au plus tard à la fin du mois suivant le trimestre civil auquel se
rapportent les informations.
Cette mise à disposition se fait par voie électronique, au moyen d'un formulaire électronique type.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-61f034268f20c0d40a31a520 (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Article 27
Texte à partir du 10.01.2026
Les assujettis reprennent dans leur comptabilité les mentions prescrites aux articles 24 et 26. La reprise de
ces mentions tient lieu de tenue des registres visés aux articles 23 et 25.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d20dd20111a9ba9d767e35ba (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Article 28
Texte à partir du 10.01.2026
```

### vat-royal-decree-2025-12-17 p-35f808d90113ec6067d56a1d (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Art. 2. In artikel 15, § 4, tweede lid, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, gewijzigd bij het koninklijk besluit van 20 juli 2000, worden de woorden "250 EUR" vervangen door de woorden "500 euro".
```

### vat-royal-decree-2025-12-17 p-224d83d3a509d91fbc955463 (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Art. 3. Artikel 27 van hetzelfde besluit wordt vervangen als volgt:
"Art. 27. De belastingplichtigen nemen in hun boekhouding de in artikelen 24 en 26 voorgeschreven vermeldingen op. Het opnemen van die vermeldingen geldt als het houden van de in artikelen 23 en 25 bedoelde registers.".
```

### vat-royal-decree-2025-12-17 p-6574a147cbc0c2d78947867c (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Art. 4. In artikel 28, § 1, eerste lid, inleidende zin, van hetzelfde besluit, vervangen bij het koninklijk besluit van 6 februari 2002, worden de woorden ", met uitzondering van de bromfietsen van klasse A, de bromfietsen van klasse B en de Speed Pedelecs," ingevoegd tussen de woorden "de motorvoertuigen" en de woorden "die in zijn inrichting aanwezig zijn".
```

### vat-royal-decree-2025-12-17 p-0a06f49aa4eded6979b51d9d (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Tekst
HOOFDSTUK 1. - Algemene bepaling
```

### vat-royal-decree-2025-12-17 p-fd84332dfad42fd30e11b317 (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Artikel 1. Dit koninklijk besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde.
HOOFDSTUK 2. - Vereenvoudigingen inzake het houden van bepaalde btw-registers
```

### vat-royal-decree-2025-12-17 p-0d8f8e40e8e126ddab7493e7 (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Dit besluit brengt bovendien een aantal wijzingen aan met betrekking tot de verplichting om gestructureerde elektronische facturen uit te reiken, met name inzake het recht op aftrek en de afronding van op dergelijke facturen opgenomen verschuldigde btw-bedragen.
Dit besluit brengt daarnaast een aantal wijzigingen aan in het koninklijk besluit nr. 18 om rekening te houden met de digitalisering van de uitvoerprocedure inzake douane.
Dit besluit verlengt ook de maximale termijn tussen het tijdstip van onttrekking van levensmiddelen voor liefdadigheidsdoeleinden en de uiterste datum waarop het goed nog kan worden verhandeld om liefdadigheidsorganisaties toe te laten over voldoende voedselvoorraden te beschikken voor de uitvoering van hun missie.
Tot slot brengt dit besluit een aantal wijzigingen van louter technische aard aan in tal van andere uitvoeringsbesluiten van het Wetboek van de belasting over de toegevoegde waarde (hierna: "het Wetboek").
Het ontwerp van dit besluit heeft het voorwerp uitgemaakt van het advies 78.498/3 van de Raad van State van 15 december 2025. Er werd met alle opmerkingen van de Raad van State rekening gehouden.
Dit besluit heeft eveneens het voorwerp uitgemaakt van het advies nr. 126/2025 van de Gegevensbeschermingsautoriteit van 26 november 2025. Er werd akte genomen van de ontstentenis van bijzondere opmerkingen over het ontwerp van dit besluit, waardoor het advies geen aanleiding geeft tot wijzigingen van dat ontwerp.
Alle wijzigingen aan de voormelde koninklijke besluiten worden hierna verder toegelicht.
Toelichting bij de artikelen
HOOFDSTUK 1. - Algemene bepaling
```

### vat-royal-decree-2025-12-17 p-df74c2e043eb546b29bc2102 (cited by lk-467375d1-175f-4cc0-9fea-47d63305fafe; excerpt; retrieve the complete passage with source.passages)

```text
[... 3289 characters before]
n hun dagboek van ontvangsten in te schrijven.
De tweede maatregel voert een administratieve vereenvoudiging in met betrekking tot het houden van de in artikelen 23 en 25 van het koninklijk besluit nr. 1 bedoelde registers. Dit betreft:
- het zogenaamde register van "niet-overbrengingen" dat betrekking heeft op de goederen die werden verzonden of vervoerd naar een andere lidstaat om die daar in principe tijdelijk te gebruiken voor bepaalde handelingen of werkzaamheden (artikel 23 van het koninklijk besluit nr. 1);
- het zogenaamde maakloonwerkregister dat enerzijds betrekking heeft op de goederen die door een andere belastingplichtige aan de belastingplichtige werden toevertrouwd om voor eerstgenoemde een maakloonwerk te verrichten in de zin van artikel 1, § 22, van het Wetboek en anderzijds op de goederen die naar de belastingplichtige worden verstuurd door een belastingplichtige die voor btw-doeleinden is geïdentificeerd in een andere lidstaat van waaruit de goederen werden vervoerd en die het voorwerp uitmaken van een expertise of een ander materieel werk dan een maakloonwerk (artikel 25 van het koninklijk besluit nr. 1).
Op grond van de artikelen 24 en 26 van het koninklijk besluit nr. 1, moet de belastingplichtige die die registers houdt daarin een reeks vermeldingen inschrijven. Die vermeldingen hebben met name betrekking op de oorsprong van de goederen, hun kenmerken of de identificatiegegevens van de belastingplichtige die die goederen heeft toevertrouwd of vervoerd.
Tenslotte preciseert artikel 27 van het koninklijk besluit nr. 1 dat de belastingplichtigen die een boekhouding voeren waarin de bedoelde vermeldingen met betrekking tot de in de artikelen 23 en 25 bedoelde registers voorkomen, ervan ontheven zijn die registers te houden.
Deze in artikel 3 van dit besluit opgenomen vereenvoudigingsmaatregel strekt ertoe de in dat artikel 27 opgenomen regel te veralgemenen en aldus als principe voorop te stellen dat die vermeldingen worden opgenomen in de boekhouding van de belastingplichtige, die er in principe toe gehouden is de in artikelen 23 en 25 bedoelde registers te houden. Momenteel beschikt het merendeel van de belastingplichtigen over een boekhouding die het hen mogelijk maakt die vermeldingen daarin op te nemen. Bijgevolg zullen de in de artikelen 23 en 25 bedoelde registers slechts als dusdanig daadwerkelijk formeel moeten worden gehouden door belastingplichtigen die nog geen boekhouding voeren overeenkomstig de momenteel algemeen gangbare standaarden.
De derde maatregel heeft betrekking op het register van motorvoertuigen dat overeenkomstig artikel 28 van het koninklijk besluit nr. 1 wordt gehouden door de garagisten. Artikel 4 van dit besluit strekt ertoe om in de reglementering de administratieve tolerantie te verankeren die voortvloeit uit de circulaire 2018/C/47 van 19 april 2018 met betrekking tot het btw-register van de motorvoertuigen, op grond waarvan "De bromfietsen van klasse A, de bromfietsen van klasse B en de Speed Pedelecs [...] niet beoogd [worden] door de verplichting tot inschrijving in het register." (punt 6, in fine, van de circulaire).
```

### vat-royal-decree-2025-12-17 p-9f631e7e630a8f337d9768e5 (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
Artikel 4 van dit besluit neemt die uitsluiting bijgevolg expliciet op in artikel 28, § 1, eerste lid, van het koninklijk besluit nr. 1.
De vierde en laatste maatregel heeft tenslotte betrekking op het register dat moet worden gehouden in elk slachthuis voor de dieren die in het slachthuis binnenkomen om te worden geslacht. Dat register, waarin wordt voorzien in artikel 1, § 2, van het koninklijk besluit nr. 27, bevat een hele reeks gegevens met betrekking tot de classificatie van het dier, de herkomst van het dier, de eigenaar(s) van het dier, de informatie inzake de slachting van het dier, het gewicht van het dier na de slacht en andere vereiste gegevens.
Momenteel wordt voorzien dat dat register wordt gehouden volgens een (papieren) model bepaald door de Minister van Financiën of zijn gemachtigde, dat elke bladzijde van dat register wordt genummerd en dat de eerste bladzijde wordt ondertekend door de exploitant van het slachthuis.
Dit formalisme is niet meer aangepast aan de huidige manier van functioneren van die slachthuizen die veelal volledig geïnformatiseerd zijn, al is het maar op grond van de sanitaire regels die momenteel op hen van toepassing zijn. Bijgevolg vult artikel 5 van dit besluit artikel 1, § 2, van het koninklijk besluit nr. 27 aan met een derde lid dat bepaalt dat dat register door de exploitant van het slachthuis op elektronische wijze mag worden gehouden (middels zijn computerboekhouding).
Overeenkomstig de suggestie van de Raad van State in punt 7 van zijn voormeld advies 78.498/3 wordt in deze bepaling gepreciseerd dat het houden van dit register op elektronische wijze de belastingplichtige uiteraard ontslaat van de verplichtingen voorzien in artikel 1, § 2, tweede lid, van koninklijk besluit nr. 27, namelijk dat de bladzijden van het register (wanneer het in papieren vorm wordt gehouden) worden genummerd en dat de exploitant van het slachthuis (...) op de eerste bladzijde voluit, onder zijn handtekening, het aantal bladzijden dat het register bevat [vermeldt]. Dergelijke formaliteiten hebben immers geen zin wanneer dit register in elektronische vorm wordt gehouden.
HOOFDSTUK 3. - Periodiciteit voor de indiening van de periodieke btw-aangifte en de bezwaarprocedure in het kader van de nieuwe btw-ketting
```

### vat-royal-decrees-fisconet-collection-2026-02 p-c1c02c8bad729ce0b2b007e9 (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
§ 9. Le Ministre des Finances ou son délégué peuvent, dans les cas visés au paragraphe 1er, 1° et 3°, et
sous les conditions qu'ils déterminent, autoriser le remplacement des notes ou reçus par des bons débités
par des caisses enregistreuses ou par une procédure utilisant la technique de l'informatique.
Le Ministre des Finances ou son délégué règle les modalités d'application du présent article.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4e2bc3489e43130f4e27368a (context by lk-467375d1-175f-4cc0-9fea-47d63305fafe)

```text
§ 2. Chaque membre d'une unité T.V.A. au sens de l'article 4, § 2, du Code, tient le registre visé au
paragraphe 1er, pour les opérations qui le concernent.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-cd4fa8a25a78bf993ff5275b (context by lk-47dad787-c51a-4af2-9cf1-7c4c282710cf, lk-55e491f3-890f-47a9-9d17-d9f7f1c60ae7)

```text
Article 13bis
(Le texte de l’AR n° 1, article 13bis, est abrogé à partir du 01.01.2013 (Art. 18, AR 19.12.2012, M.B. 31.12.2012, Ed. 1er)
(abrogé)
Section 6. - Factures électroniques structurées
(Le titre Section 6, est inséré à partir du 01.01.2026 (Art. 3, AR 08.07.2025, M.B. 14.07.2025, 59264, Numac:
2025005169))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-03cae56a61cb76b21432187a (cited by lk-47dad787-c51a-4af2-9cf1-7c4c282710cf)

```text
Article 13ter
- AR n°1 / 11 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
(Le texte de l’AR n° 1, article 13ter, est inséré à partir du 01.01.2026 (Art. 3, AR 08.07.2025, M.B. 14.07.2025,
59264, Numac: 2025005169)) [historique]
L'assujetti tenu d'émettre une facture électronique structurée conformément à l'article 53, § 2bis, alinéa
1er, du Code, émet cette facture :
1° en conformité avec la norme européenne sur la facturation électronique et la liste des syntaxes en vertu
de la directive 2014/55/UE telles que concrétisées dans le format Peppol BIS dans la version UBL ;
2° via le réseau de transmission Peppol.
Par dérogation à l'alinéa 1er et conformément à l'article 53, § 2bis, alinéa 2, du Code, l'assujetti visé à l'alinéa
1er est autorisé, sous réserve d'un accord entre les parties intéressées, à émettre une facture électronique
structurée dans un format autre que Peppol BIS dans la version UBL et le cas échéant par tout autre moyen
digital que via un réseau de transmission visé à l'alinéa 1er, 2°, à la condition que ce format soit conforme à
la norme européenne sur la facturation électronique et à la liste des syntaxes en vertu de la directive
2014/55/UE.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2261853efaba55d4d8a53076 (cited by lk-47dad787-c51a-4af2-9cf1-7c4c282710cf, lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
Article 13quater
(Le texte de l’AR n° 1, article 13quater, est inséré à partir du 01.01.2026 (Art. 3, AR 08.07.2025, M.B. 14.07.2025,
59264, Numac: 2025005169)) [historique]
L'assujetti visé à l'article 13ter, alinéa 2, dispose des moyens techniques lui permettant d'émettre et de
recevoir une facture électronique structurée conformément à l'article 13ter, alinéa 1er.
CHAPITRE II
LA COMPTABILITÉ
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d0cfdf7e2abf3c7031513aef (cited by lk-47dad787-c51a-4af2-9cf1-7c4c282710cf, lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
Article 14
Texte à partir du 10.01.2026
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d61907f21a1bddf1964c8952 (cited by lk-4b19b7c2-be87-4f77-a220-c2fc533f47f5)

```text
Article 1
(Le texte de AR n° 23, article 1er, § 1er, alinéa 1er, est modifié à partir du 16.05.2014 (Art. 20, AR 24.01.2015, M.B. 20.02.2015 – Ed. 2, p.
13872))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-9836aec6d682991b1d265be3 (cited by lk-4b19b7c2-be87-4f77-a220-c2fc533f47f5)

```text
§ 1er. Les personnes visées à l’article 53quinquies, du Code, sont tenues de déposer auprès de
l’administration en charge de la taxe sur la valeur ajoutée, chaque année avant le 31 mars, une liste contenant,
pour chaque client qui doit être identifié à la T.V.A. en vertu de l’article 50 du Code, à l’exception des personnes
morales non assujetties et des clients assujettis qui effectuent exclusivement des opérations exemptées de
la taxe en vertu de l’article 44 du Code, et auquel ils ont livré des biens ou fourni des services au cours de
l’année précédente, les indications suivantes :
1° le numéro d’identification à la T.V.A. de ce client assujetti ou le sous-numéro d’identification à la T.V.A.
de tout client, membre d’une unité T.V.A. au sens de l’article 4, § 2, du Code;
2° le montant total, taxe non comprise, des biens qui lui ont été livrés et des services qui lui ont été fournis;
3° le montant total de la taxe qui lui a été portée en compte.
Lorsqu’aucune opération visée par la liste n’a été effectuée, les personnes visées à l’alinéa 1er sont tenues
d’en informer l’administration selon les modalités fixées par le Ministre des Finances ou son délégué.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6b38349fb1e5e3c75fad3c5b (cited by lk-4b19b7c2-be87-4f77-a220-c2fc533f47f5)

```text
§ 2. Pour l’application du paragraphe 1er, la liste ne doit contenir que les opérations pour lesquelles
l’assujetti ou le membre d’une unité T.V.A. au sens de l’article 4, § 2, du Code, doit, soit émettre une facture
ou le document visé à l’article 53, § 3, du Code, à son client, soit recevoir de son client le document visé par
l’article 4 de l’arrêté royal n° 22 relatif au régime particulier applicable aux exploitants agricoles en matière de
taxe sur la valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a10b5b6735402d17bda51f67 (context by lk-4b19b7c2-be87-4f77-a220-c2fc533f47f5)

```text
§ 3. Lorsqu’un assujetti visé au paragraphe 1er, n’effectue plus que des opérations exemptées par l’article
44 du Code, n’ouvrant aucun droit à déduction ou qu’il perd cette qualité, la liste de cet assujetti doit être
déposée dans les trois mois de cette modification ou de cette perte.
Lorsqu’une unité T.V.A. au sens de l’article 4, § 2, du Code, n’effectue plus que des opérations exemptées par
l’article 44 du Code, n’ouvrant aucun droit à déduction ou qu’elle perd la qualité d’assujetti, les listes des
membres de cette unité T.V.A. doivent être déposées dans les trois mois de cette modification ou de cette
perte.
Lorsqu’un membre d’une unité T.V.A. au sens de l’article 4, § 2, du Code, cesse son activité, la liste de ce
membre doit être déposée dans les trois mois de la cessation.
- AR n° 23 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 23 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0a95f1e04a54622d294a635e (context by lk-4b19b7c2-be87-4f77-a220-c2fc533f47f5)

```text
Article 14
(Le texte de l’AR n° 22, article 14, est applicable à partir du 01.01.1971 (Art. 98, L 03.07.1969))
Notre Ministre des Finances est chargé de l’exécution du présent arrêté.
- AR n° 22 / 6 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 23 -
Arrêté royal n° 23, du 9 décembre 2009, relatif à la liste annuelle des clients assujettis à la T.V.A.
Exécution des articles 53quinquies et 53 octies du Code de la TVA.
Coordination officieuse, n° 5 - Dernièrement modifié à partir du 01.01.2025 (AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac :
2024011655)
L’arrêté royal du 9 décembre 2009 remplace, à partir du 01.01.2010, l'arrêté royal n° 23 du 29 décembre
1992 réglant les modalités d'application de l'article 53quinquies du Code de la taxe sur la valeur ajoutée.
(AR 09.12.2009, M.B. 17.12.2009)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6e1b693d6fa0fe71ae6dbd3a (context by lk-55e491f3-890f-47a9-9d17-d9f7f1c60ae7)

```text
§ 5. En ce qui concerne l'application de l'article 10, le document rectificatif et sa copie doivent être signés,
pour accord, par les parties contractantes, avec mention de la qualité des signataires.
Section 5
Factures simplifiées
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1478ea7b84df41c2221b92bf (cited by lk-55e491f3-890f-47a9-9d17-d9f7f1c60ae7)

```text
Article 13
(Le texte de l’AR n° 1, article 13, alinéa 1er, 4°, est inséré et alinéa 2, 2°, est remplacé (Art. 3, AR 15.12.2024, M.B. 24.12.2024, p. 141348,
Numac : 2024011655) à partir du 01.01.2025 (Art. 16, KB 15.12.2024))
- AR n°1 / 10 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
Les assujettis sont autorisés à émettre une facture simplifiée dans les cas suivants :
1° lorsque le montant de la facture n'est pas supérieur à 100 euros, hors taxe sur la valeur ajoutée;
2° lorsque, aux conditions fixées par le Ministre des Finances, les pratiques commerciales ou
administratives du secteur d'activité concerné ou les conditions techniques d'émission de ces factures
rendent difficile le respect de toutes les obligations prévues;
3° lorsque le document ou le message émis est assimilé à une facture conformément à l'article 53, § 2,
alinéa 3, du Code.
4° lorsque l'assujetti bénéficie du régime de la franchise de taxe visé aux articles 56bis à 56undecies du
Code.
En tout état de cause, la facture simplifiée doit contenir les éléments suivants :
1° la date à laquelle elle est émise et un numéro séquentiel, basé sur une ou plusieurs séries, qui identifie
la facture de façon unique, sous lequel elle est inscrite au facturier de sortie du fournisseur ou du
prestataire;
2° le nom ou la dénomination sociale du fournisseur ou du prestataire, l'adresse de son siège administratif
ou social et son numéro d'identification à la T.V.A. visé à l'article 50 du Code ou le numéro individuel qui
```

### vat-royal-decrees-fisconet-collection-2026-02 p-7200d33c1920e7c87113c423 (cited by lk-55e491f3-890f-47a9-9d17-d9f7f1c60ae7)

```text
lui a été attribué par son Etat membre d'établissement conformément à l'article 292 ter, deuxième
alinéa, de la directive 2006/112/CE ou, dans le cadre de l'unité T.V.A. au sens de l'article 4, § 2, du Code,
les mentions qui sont propres au membre concerné;
3° le numéro d'identification à la T.V.A. visé à l'article 50 du Code, de l'acquéreur ou du preneur ou, à
défaut, ses nom ou dénomination sociale et adresse complète;
4° l'identification du type de biens livrés ou des services prestés;
5° l'indication, par taux, de la base d'imposition et le montant total des taxes dues;
6° lorsque le document ou message émis est assimilé à une facture conformément à l'article 53, § 2,
alinéa 3, du Code, une référence spécifique et non équivoque à cette facture initiale et les mentions
spécifiques qui sont modifiées.
L'alinéa 1er ne peut s'appliquer aux opérations visées aux articles 14, § 3, 15, §§ 1er et 2, 25ter et 39bis du
Code, ni aux opérations pour lesquelles la taxe est due par le cocontractant en vertu de l'article 51, §§ 2 ou 4
du Code
```

### vat-royal-decrees-fisconet-collection-2026-02 p-33af4cdb25d29eee1e0042de (cited by lk-5970deb0-8c50-45eb-970c-e31fb844a358)

```text
Article 1
(Le texte de l’AR n° 3, art. 1, § 2, alinéa 2, est modifié à partir du 16.05.2014 (Art. 6, A.R. 24.01.2015, M.B. 20.02.2015 - Ed. 2, p. 13872))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-64f85ebb6efacf6e7bc01abc (cited by lk-5970deb0-8c50-45eb-970c-e31fb844a358)

```text
§ 1er. Sous réserve de l'application de l'article 45, §§ 1erbis, 2 et 3, du Code de la taxe sur la valeur ajoutée,
l'assujetti opère, dans les conditions prévues par les articles 2 à 4 du présent arrêté, la déduction des taxes
grevant les biens et les services qu'il destine à la réalisation d'opérations visées par l'article 45, § 1er, 1er à
5e, du Code.
Lorsque l'assujetti effectue, dans l'exercice de son activité économique, d'autres opérations qui ne permettent
pas la déduction, il se conforme, pour la détermination des déductions à opérer, aux dispositions des articles
46 et 48 du Code et 12 à 21 du présent arrêté.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-e09a83dcaafffd42d0f9b007 (cited by lk-5970deb0-8c50-45eb-970c-e31fb844a358)

```text
§ 2. Ne sont en aucun cas déductibles, les taxes grevant les biens et les services qu'un assujetti destine à
un usage privé ou à des fins autres que celles qui relèvent de son activité économique.
Lorsqu'un bien ou un service est destiné à être affecté partiellement à de telles fins, la déduction est exclue
dans la mesure de cette affectation. Cette mesure est à déterminer par l'assujetti sous le contrôle de
l'administration en charge de la taxe sur la valeur ajoutée.
- AR n° 3 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 3 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-57e4f3d1d4c271a114447a5a (cited by lk-5970deb0-8c50-45eb-970c-e31fb844a358)

```text
Article 2
(Le texte de l’AR n° 3, art. 2, est remplacé à partir du 01.01.2013 (Art. 4, A.R. 30.04.2013, M.B. 08.05.2013))
Le droit à déduction prend naissance :
1° pour la taxe grevant les biens et les services fournis à l'assujetti, à la date à laquelle la taxe est exigible
en vertu des articles 16, § 1er, 17, 22, § 1er et 22bis du Code;
2° pour la taxe grevant une opération qu'effectue l'assujetti pour les besoins de son activité économique
et qui est assimilée à une livraison de biens par l'article 12, § 1er, alinéa 1er, 3° et 4°, du Code, ou à
une prestation de services par l'article 19, § 2, alinéa 1er, 1°, ou § 3, du Code, à la date à laquelle la taxe
est exigible en vertu des articles 16, § 1er, 17, 22, § 1er et 22bis du Code;
3° pour la taxe grevant une importation, à la date à laquelle cette taxe est exigible en vertu de l'article 24
du Code;
4° pour la taxe grevant une acquisition intracommunautaire de biens, à la date à laquelle cette taxe est
exigible en vertu de l'article 25sexies du Code;
5° pour la taxe grevant une opération que l'assujetti effectue pour les besoins de son activité économique
et qui est assimilée à une acquisition intracommunautaire de biens par l'article 25quater du Code, à la
date à laquelle la taxe est exigible en vertu de l'article 25sexies du Code;
6° pour la taxe due ou acquittée dans les situations visées à l'article 58, § 4, 7°, alinéa 2, du Code, au
moment fixé à l'article 58, § 4, 7°, alinéa 3, du Code;
7° pour la taxe grevant une opération visée à l'article 7, § 3, de l'arrêté royal n° 54 relatif au régime de
l'entrepôt autre que douanier visé à l'article 39quater du Code de la taxe sur la valeur ajoutée, à la date
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6c3a5a796689cd9026f09878 (context by lk-5970deb0-8c50-45eb-970c-e31fb844a358)

```text
à laquelle cette taxe est exigible en vertu de l'article 9 du même arrêté.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-7fa08a188776839a7f779458 (context by lk-5970deb0-8c50-45eb-970c-e31fb844a358)

```text
Table des matières
Section I. Conditions de l'exercice du droit à déduction. (art. 1 - art. 4)
Section II. Révision des déductions pour les taxes autres que celles qui ont grevé les biens d'investissement.
(art. 5)
Section III. Révision des déductions pour les taxes ayant grevé les biens d'investissement. (art. 6 - art. 11)
Section IV. Dispositions concernant le prorata général de déduction. (art. 12 - art. 18)
Section V. Dispositions concernant la déduction selon l'affectation réelle des biens et des services. (art. 19 -
art. 21)
Section VI. Disposition particulière. (art. 21bis - art. 23)
Section première
Conditions de l'exercice du droit à déduction
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a06b51c28954ff75ffe09610 (cited by lk-609ea85b-6a24-4ffd-893c-e2f857a6e1af)

```text
Article 5
(Le texte de l’AR n° 3, art. 5, est remplacé à partir du 01.01.2011 (Art. 2, AR 19.12.2010, M.B. 24.12.2010))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8eff562faff65c3b9e630bde (cited by lk-609ea85b-6a24-4ffd-893c-e2f857a6e1af)

```text
§ 1er. L’assujetti procède à la révision de la déduction initialement opérée:
1° lorsque cette déduction est supérieure ou inférieure à celle qu’il était en droit d’opérer au moment
oùétaient remplies les formalités visées à l’article 4;
2° dans la situation prévue à l’article 79, § 1er , alinéa 2, du Code;
3° lorsque des variations sont intervenues dans les éléments pris en considération pour le calcul des taxes
déduites, telles celles visées aux articles 15 et 19, ou celles intervenues lorsqu’un assujetti qui
effectuait exclusivement des opérations ouvrant droit à déduction, effectue par la suite des opérations
qui ne permettent pas la déduction;
4° lorsqu’il perd tout droit à déduction, pour les biens meubles corporels non encore cédés et les services
non utilisés au moment de cette perte.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-64bf0ab374f256aa78f48a7a (cited by lk-609ea85b-6a24-4ffd-893c-e2f857a6e1af)

```text
§ 2. Pour la taxe grevant les services relatifs aux biens visés à l’article 1er, § 9, du Code qui n’ont pas ouvert
droit à déduction au moment où la taxe était due, l’assujetti procède à la révision de la déduction lorsque ces
services sont utilisés par la suite pour effectuer des opérations permettant la déduction.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-dadccee36c77188614aa7084 (context by lk-609ea85b-6a24-4ffd-893c-e2f857a6e1af)

```text
§ 3. Le Ministre des Finances ou son délégué règlent les modalités d’application du présent article.
Section III
Révision des déductions pour les taxes ayant grevé
les biens d'investissement.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-26e3d923dbdf881764266403 (context by lk-609ea85b-6a24-4ffd-893c-e2f857a6e1af)

```text
Article 4
(Le texte, uniquement en français, de l’AR n° 3, art. 4, alinéa 2, est modifié à partir du 01.01.2013 (Art. 6, AR 30.04.2013, M.B. 08.05.2013))
L'assujetti exerce globalement son droit à déduction en imputant sur le total des taxes dues pour une période
de déclaration, le total des taxes pour lesquelles le droit à déduction a pris naissance au cours de la même
période et peut être exercé en vertu de l'article 3.
Lorsque les formalités auxquelles l'exercice du droit à déduction est subordonné, sont remplies tardivement
et, plus spécialement, lorsque la facture visée à l'article 3, § 1er, 1°, a été émise après le délai fixé par l'article
4, § 1er, de l'arrêté royal n° 1, du 29 décembre 1992, ce droit est exercé dans la déclaration relative à la
période au cours de laquelle les formalités sont remplies ou dans une déclaration relative à une période
subséquente, déposée avant l'expiration de la troisième année civile qui suit celle durant laquelle la taxe à
déduire est devenue exigible.
- AR n° 3 / 3 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 3 -
Section II
Révision des déductions pour les taxes autres que celles qui ont
grevé les biens d'investissement.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b3481eb692023be1b75d2631 (context by lk-63fda475-75b2-4213-9558-5ac0507b0dc0)

```text
§ 2. Lorsque l'assujetti qui vend les biens à l'essai ou qui les envoie à vue ou en consignation n'est pas établi
en Belgique et n'est pas tenu à l'obligation prévue au paragraphe 1er, l'assujetti qui reçoit les biens est tenu
d'établir lui-même un document comportant les éléments visés au paragraphe 1er, alinéa 1er, à l'exception
de la date d'envoi qui est remplacée par la date de réception des biens.
L'assujetti visé à l'alinéa 1er, qui a reçu les biens est également tenu d'établir un document lors de la
restitution des biens, en tout ou en partie. Ce document porte les mentions visées à l'alinéa 1er, à l'exception
de la date de réception des biens, qui est remplacée par la date de leur restitution.
Il porte une référence au document établi sur la facture qui lui est émise lorsqu'il devient propriétaire des
biens.
Les dispositions des alinéas 1er, 2 et 3 ne sont pas applicables en cas de vente en consignation lorsque
l'assujetti qui reçoit les biens doit compléter le registre visé à l'article 24ter.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-aaafa831ba8a8344d6634189 (cited by lk-63fda475-75b2-4213-9558-5ac0507b0dc0)

```text
Article 8
(Le texte de l’AR n° 1, article 8, est remplacé à partir du 01.01.2013 (Art. 12, AR 19.12.2012, M.B. 31.12.2012, Ed. 1er))
Dans le cas où la conservation des documents, autres que des factures et des livres, conduit à des difficultés
importantes, le Ministre des Finances ou son délégué peut accorder une réduction du délai de conservation.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-de5f6849b888be2d58f68b10 (context by lk-63fda475-75b2-4213-9558-5ac0507b0dc0)

```text
Article 9
(Le texte de l’AR n° 1, article 9, § 1er, est modifié à partir du 01.01.2016 (Art. 3, AR 18.12.2015, M.B. 28.12.2015, Ed. 2, p. 79604))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-157954c2570bf7362cb8c394 (cited by lk-66318f97-845b-478e-9716-8f81ca702d6b)

```text
Article 5
(Le texte de l’AR n° 1, article 5, § 1er, 10°quater, est inséré (Art. 2, AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac : 2024011655) à partir
du 01.01.2025 (Art. 16, AR 15.12.2024))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2484cedf85c6b1a6179cdfe3 (cited by lk-66318f97-845b-478e-9716-8f81ca702d6b)

```text
§ 1er. La facture et le document visé à l'article 2 portent les mentions suivantes :
1° la date à laquelle ils sont respectivement émis ou établi et un numéro séquentiel, basé sur une ou
plusieurs séries qui identifie ces documents de façon unique, sous lequel ils sont inscrits au facturier
de sortie du fournisseur ou du prestataire de services;
2° le nom ou la dénomination sociale du fournisseur de biens ou du prestataire de services, l'adresse de
son siège administratif ou social et son numéro d'identification à la T.V.A. visé à l'article 50 du Code.
Dans le cadre de l'unité T.V.A. au sens de l'article 4, § 2, du Code, ces mentions sont remplacées par les
mentions qui sont propres au membre concerné;
2°bis lorsque le redevable est le fournisseur de biens ou le prestataire de services qui n'est pas établi en
Belgique et que :
a) il a fait agréer un représentant responsable dans le pays conformément à l'article 55, § 1er ou §
2, du Code, l'identité et l'adresse de ce représentant responsable et l'indication de sa qualité;
b) il est représenté par une personne préalablement agréée conformément à l'article 55, § 3, du
Code, l'identité, l'adresse et le numéro d'identification à la T.V.A. attribué à cette personne et
l'indication de sa qualité;
- AR n°1 / 4 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
3° le nom ou la dénomination sociale, l'adresse et le numéro d'identification à la T.V.A. visé à l'article 50,
du Code, du cocontractant ou, en cas de livraisons visées à l'article 39bis, alinéa 1er, 4°, du Code, le
nom ou la dénomination sociale, l'adresse et le numéro d'identification à la T.V.A., attribué à l'assujetti
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b5df1251f64f46e69926c0df (cited by lk-66318f97-845b-478e-9716-8f81ca702d6b)

```text
dans l'Etat membre de destination des biens;
3°bis lorsque le redevable est le cocontractant qui n'est pas établi en Belgique et que :
a) il a fait agréer un représentant responsable dans le pays conformément à l'article 55, § 1er ou §
2, du Code, l'identité et l'adresse de ce représentant responsable et l'indication de sa qualité;
b) il est représenté par une personne préalablement agréée conformément à l'article 55, § 3, du
Code, l'identité, l'adresse et le numéro d'identification à la T.V.A. attribué à cette personne et
l'indication de sa qualité;
4° a) pour les prestations de services visées à l'article 21, § 2, du Code, le numéro par lequel le preneur
est identifié à la T.V.A. et sous lequel le service lui a été rendu;
b) pour les opérations visées à l'article 39bis, alinéa 1er, 1°, du Code, le numéro par lequel
l'acquéreur est identifié à la T.V.A. dans un autre Etat membre;
c) en cas d'application de la disposition prévue à l'article 25ter, § 1er, alinéa 2, 3°, du Code, une
référence à l'application de cette disposition, le numéro par lequel l'assujetti est identifié à la
T.V.A. dans un autre Etat membre et sous lequel il a effectué l'acquisition intracommunautaire
et la livraison subséquente des biens, et le numéro par lequel le destinataire de la livraison est
identifié à la T.V.A., conformément à l'article 50 du Code;
5° la date à laquelle intervient le fait générateur pour la livraison de biens ou la prestation de services ou
la date de l'encaissement de tout ou partie du prix, dans la mesure où une telle date est déterminée et
différente de la date de l'émission de la facture;
6° les éléments nécessaires pour déterminer l'opération et le taux de la taxe, notamment la dénomination
```

### vat-royal-decrees-fisconet-collection-2026-02 p-62d1e8faf48f6f521fa730b3 (cited by lk-66318f97-845b-478e-9716-8f81ca702d6b)

```text
usuelle des biens livrés et des services fournis et leur quantité ainsi que l'objet des services;
7° les données énumérées à l'article 8bis, § 2, du Code pour les livraisons de moyens de transport visés à
l'article 8bis, § 1er, du Code, ainsi que la marque, le modèle, la cylindrée, la puissance du moteur et le
numéro de châssis pour la livraison de voitures ou de voitures mixtes, neuves ou d'occasion, et la date
de la première mise en circulation pour les voitures d'occasion et les voitures mixtes d'occasion et, pour
les travaux autres que le lavage, relatifs à des véhicules à moteur, l'indication du numéro de la plaque
minéralogique du véhicule;
8° pour chaque taux ou exemption, la base d'imposition, le prix unitaire hors taxe, ainsi que les escomptes,
rabais ou ristournes éventuels s'ils ne sont pas compris dans le prix unitaire;
9° l'indication des taux de la taxe et le montant total des taxes à payer ou à régulariser. Le montant total
des taxes à payer ou à régulariser doit être exprimé dans la monnaie nationale de l'Etat membre qui
détermine les règles applicables à l'émission des factures conformément à l'article 53decies, § 1er, du
Code et, lorsque l'opération visée est localisée dans un autre Etat membre de la Communauté,
l'indication que le taux applicable et la taxe à payer ou à régulariser concernent cet Etat membre;
9°bis la mention « Autoliquidation » en lieu et place de l'indication des taux et du montant total des taxes
dues lorsque la taxe est due par le cocontractant;
9°ter la mention « Autofacturation » lorsque le cocontractant émet la facture au nom et pour le compte du
fournisseur ou du prestataire;
10° l'indication de la disposition pertinente de la directive ou de la disposition nationale correspondante en
vertu de laquelle l'opération est exonérée de la taxe, ou toute autre mention indiquant que l'opération
```

### vat-royal-decrees-fisconet-collection-2026-02 p-97fcf4ae03df7b85b8f3bd2f (context by lk-66318f97-845b-478e-9716-8f81ca702d6b)

```text
est exonérée;
- AR n°1 / 5 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
10°bis en cas d'application du régime particulier des agences de voyages, la mention « Régime particulier -
Agences de voyages »;
10°ter en cas d'application du régime particulier applicable dans le domaine des biens d'occasion, des objets
d'art, de collection ou d'antiquité, respectivement la mention « Régime particulier - Biens d'occasion »,
« Régime particulier - Objets d'art » ou « Régime particulier - Objets de collection et d'antiquité »;
10°quater en cas d'application du régime de la franchise de taxe visé aux articles 56bis à 56undecies du
Code, la mention "Régime particulier de la franchise de taxe", en lieu et place de la taxe ;
11° une référence à la pièce ou aux pièces antérieures, lorsque plusieurs factures ou documents sont émis
ou établis pour la même opération. La facture ne peut débiter le cocontractant, à titre de taxe, d'un
montant dont il a été débité antérieurement;
12° toutes autres mentions prescrites en exécution du Code ou des arrêtés pris pour son exécution.
§ 1erbis. Le document visé à l'article 53, § 3, alinéa 1er, du Code, porte les mentions suivantes:
1° la date à laquelle le bien ou le service a été fourni, tout ou partie du prix encaissé ou, pour les services
à caractère continu, la période à laquelle se rapporte le décompte;
2° la date à laquelle il est émis et le numéro séquentiel, basé sur une ou plusieurs séries qui identifie ce
document de façon unique et sous lequel il est inscrit au facturier de sortie;
3° le nom ou la dénomination sociale du membre de l'unité T.V.A. qui fournit le bien ou le service, l'adresse
```

### vat-royal-decrees-fisconet-collection-2026-02 p-07a6a2987e00dbc988653489 (context by lk-66318f97-845b-478e-9716-8f81ca702d6b)

```text
§ 4. Le document visé à l'article 53, § 3, alinéa 1er, du Code, est émis au plus tard le quinzième jour du mois
qui suit celui au cours duquel le bien ou le service a été fourni à un autre membre.
Toutefois, lorsque tout ou partie du prix est encaissé avant la fourniture du bien ou du service, le document
est émis au plus tard le quinzième jour du mois qui suit celui au cours duquel a lieu l'encaissement de tout ou
partie du prix.
Section 3
Mentions
```

### vat-royal-decrees-fisconet-collection-2026-02 p-bbbbf1fa1ae63b9dbcd2b28d (context by lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
§ 2. La comptabilité des assujettis, à l'exception de ceux qui effectuent exclusivement des opérations visées
aux articles 8 et 8bis du Code, comprend au moins les registres suivants :
- AR n°1 / 12 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
1° un facturier d'entrée dans lequel ils inscrivent les factures et documents relatifs à leur activité
économique et qui concernent les opérations suivantes :
- les livraisons de biens et les prestations de services;
- les importations;
- les acquisitions intracommunautaires de biens;
- les opérations visées aux articles 12, § 1er, alinéa 1er, 3° et 4°, 19, §§ 2, alinéa 1er, 1° et 3 et
25quater du Code;
- les cessions visées à l'article 11 du Code et les opérations visées à l'article 18, § 3, du Code, qui
leur ont été faites;
- les opérations visées à l'article 10;
2° un facturier de sortie, dans lequel ils inscrivent les factures, les documents visés aux articles 2, 3, 6 et
11 et ceux visés à l’article 53, § 3, alinéa 1er, du Code, ainsi que les documents rectificatifs qui s’y
rapportent;
3° un journal, par siège d'exploitation, dans lequel s'inscrivent les recettes relatives aux opérations pour
lesquelles ils n'ont pas d'obligation d'émettre une facture ou le document visé à l'article 53, § 3, alinéa
1er, du Code et pour lesquelles ils n'ont pas émis de facture ou ce document.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-63ff3c1f9d60238358300545 (cited by lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
Ce journal peut être tenu sous la forme papier conformément à l’article 15, § 1er, alinéas 2 et 3, ou au
moyen d’un système électronique selon les modalités déterminées par le Ministre des Finances.
Le journal des recettes relatif aux opérations effectuées dans le siège d’exploitation, ainsi que les pièces
justificatives visées à l’article 15, § 2, qui s’y rapportent, en compris, le cas échéant, les doubles des
notes ou des reçus visés à l’article 22, doivent se trouver à ce siège d’exploitation jusqu’à l’expiration
du troisième mois qui suit celui au cours duquel ledit journal des recettes a été clôturé. Si le journal des
recettes est tenu au moyen d’un système électronique, il doit être accessible électroniquement au
siège d’exploitation durant la période précitée.
L'utilisation par les assujettis d'une caisse enregistreuse électronique, générant un ou des rapports
financiers à la fin de chaque période d'ouverture journalière de chaque établissement, avec remise
systématique au client du ticket de caisse, pour l'enregistrement de manière digitale des données des
opérations effectuées dans le siège d'exploitation pour lesquelles aucune facture ne doit être délivrée,
est assimilée à la tenue digitale d'un journal des recettes pour leur siège d'exploitation. Le ticket de
caisse peut être délivré sous forme électronique ou sous forme papier excepté pour les opérations pour
lesquelles un ticket de caisse au moyen d'un système de caisse enregistreuse en application de l'article
21bis, § 1er, alinéa 1er ou une note ou un reçu en application de l'article 22 doit être délivré au client.
Pour ces opérations, le ticket de caisse doit obligatoirement être délivré sous forme papier.
Les données des opérations effectuées dans le siège d'exploitation qui seront enregistrées dans la
caisse enregistreuse électronique sont d'une part, celles visées à l'article 15, § 4 et d'autre part, les
données suivantes reprises dans le ticket de caisse :
```

### vat-royal-decrees-fisconet-collection-2026-02 p-483639f49b010b8e0712d79b (cited by lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
a) la date d'émission ;
b) le numéro d'ordre de minimum 4 et maximum 8 positions, pris dans une suite ininterrompue de
numéros. Cette suite peut, selon l'organisation administrative et technique de l'assujetti, être
définie par caisse distincte, par série de caisses dans le même établissement ou pour toutes les
caisses réunies dans le même établissement ;
c) l'identification de la caisse et de l'établissement s'il y en a plusieurs ;
d) la référence de l'article, le nombre de pièces par article et le montant total pour ce nombre de
pièces, en tenant compte du prix affiché (T.V.A. comprise);
- AR n°1 / 13 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
e) les réductions et les remboursements ;
f) le montant total, T.V.A. comprise, à payer par le client ou en cas de remboursement, le solde à
payer au client ;
g) les huit derniers caractères de la signature digitale de l'enregistrement généré par le système
de sécurisation.
Un rapport financier doit être généré par la caisse enregistreuse électronique à la fin de chaque période
d'ouverture journalière de l'établissement par série de numéros d'ordre octroyée comme décrit au
paragraphe 2, 3°, alinéa 4, b), et comporter au moins les indications suivantes :
a) l'identification de la (des) caisse(s) à laquelle (auxquelles) a trait ce rapport et, s'il y a différents
établissements, l'identification de l'établissement ;
```

### vat-royal-decrees-fisconet-collection-2026-02 p-e8afb582c96ff75211830508 (cited by lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
b) le moment précis (date, heure, minute) auquel le rapport a été généré ;
c) le numéro d'ordre du rapport, pris dans une série ininterrompue ;
d) la période à laquelle le rapport se rapporte ;
e) la somme des montants totaux visés au paragraphe 2, 3°, alinéa 4, d) ;
f) le montant total des réductions et des remboursements ;
g) le montant total du chiffre d'affaires net, T.V.A. comprise ;
h) dans le cas où l'assujetti ne fait pas usage de la possibilité qui lui est offerte par l'article 15, § 4,
alinéa 4, et si toutes les données requises à cette fin ont déjà été calculées, une scission du
montant total visé au g), par taux de T.V.A. distinct ;
i) les huit derniers caractères de la signature digitale de l'enregistrement de la dernière opération
effectuée à laquelle a trait ce rapport.
Le ministre des Finances détermine les modalités relatives à la conservation et l'intégrité du contenu des
tickets de caisse visés au paragraphe 2, 3°, alinéa 4, ainsi que les modalités de conservation des rapports
financiers visés au paragraphe 2, 3°, alinéa 5.
Le journal des recettes relatif aux opérations effectuées dans le siège d'exploitation, ainsi que les pièces
justificatives visées à l'article 15, § 2, qui s'y rapportent, en ce compris, le cas échéant, les doubles des notes
ou des reçus visés à l'article 22 ou la caisse enregistreuse visée au paragraphe 2, 3°, alinéa 3, doivent se
trouver à ce siège d'exploitation jusqu'à l'expiration du troisième mois qui suit celui au cours duquel ledit
journal des recettes a été clôturé. Si le journal des recettes est tenu au moyen d'un système électronique, il
doit être accessible électroniquement au siège d'exploitation durant la période précitée. Dans le cas de
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d543198a6886aaa1056a9c27 (cited by lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
l'utilisation d'une caisse enregistreuse électronique, celle-ci devra être accessible électroniquement au siège
d'exploitation durant la période précitée.
Les assujettis qui disposent de plusieurs sièges d’exploitation doivent, en outre, tenir un registre
centralisateur dans lequel ils inscrivent, par taux, à la fin de chaque période de déclaration, le montant total
des recettes de la période inscrites dans les différents journaux des recettes. Ce journal centralisateur peut
être tenu sous la forme papier conformément à l’article 15, § 1er, alinéas 2 et 3, ou au moyen d’un système
informatisé selon les modalités déterminées par le Ministre des Finances.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-565de93bd89afcff39512b01 (cited by lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
§ 3. Par dérogation au paragraphe 2, 3°, les assujettis qui bénéficient du régime forfaitaire établi par
l'article 56, du Code, sont dispensés de la tenue du journal.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-80b8aeb073ed214964a87d6d (context by lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
§ 4. Les assujettis visés à l'article 56ter du Code sont dispensés de la tenue des registres visés au
paragraphe 2, 1° et 2°, lorsqu'ils conservent les factures et documents ou, le cas échéant, les doubles des
- AR n°1 / 14 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
factures et documents visés par ces dispositions suivant l'ordre d'une série ininterrompue de numéros de
classement qu'ils leur assignent lors de leur réception, de leur émission ou de leur établissement et qu'ils
tiennent le registre visé au paragraphe 5.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6a5d5d6400a175e6f923d49f (context by lk-69437b11-c9a4-4873-8291-5d6a6b940e2f)

```text
§ 1er Les assujettis doivent tenir une comptabilité appropriée à l'étendue de leurs activités en vue de
permettre l'application et le contrôle de la taxe sur la valeur ajoutée.
Pour l’unité T.V.A. au sens de l’article 4, § 2, du Code, une telle comptabilité doit être tenue par chaque membre
en ce qui concerne ses propres activités.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-3e6a946659578270413a03c2 (context by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Article 3
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6e98813bd167c4d8b7d2fe68 (cited by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
§ 1er. Conformément à l'article 56ter, § 1er, alinéa 4, du Code, l'assujetti qui a établi le siège de son activité
économique en Belgique et qui commence une activité économique peut faire usage du régime de la franchise
de taxe lorsqu'il notifie préalablement à l'administration en charge de la taxe sur la valeur ajoutée son
- AR n° 19 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 19 (2024) -
intention de bénéficier de ce régime et que selon toute probabilité, son activité répondra aux conditions fixées
à l'article 56ter, § 1er, du Code pour l'application de ce régime.
L'assujetti envoie la notification visée à l'alinéa 1er au moyen de la déclaration visée à l'article 1er ou 7bis de
l'arrêté royal n° 10.
La notification visée à l'alinéa 1er produit ses effets pour une durée indéterminée à partir du premier jour de
l'activité de l'assujetti.
Un numéro d'identification à la T.V.A. visé à l'article 50, § 1er, alinéa 1er, 1°, du Code est attribué à l'assujetti
dans un délai de quinze jours ouvrables à compter de la notification visée à l'alinéa 1er, sauf si ce délai s'avère
insuffisant pour effectuer les contrôles nécessaires en vue d'éviter la fraude ou l'évasion fiscale.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-22147075ed2c329a684fff45 (context by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
§ 2. Lorsque, pour l'année civile en cours, le chiffre d'affaires d'un assujetti soumis au régime normal de la
taxe ou au régime forfaitaire visé par l'article 56 du Code ne dépasse pas le montant visé à l'article 56ter, §
1er, alinéa 1er, du Code, cet assujetti peut faire usage du régime de la franchise de taxe à compter du 1er
janvier, du 1er avril, du 1er juillet ou du 1er octobre de l'année civile qui suit.
L'assujetti qui souhaite faire usage de ce régime en fait dans ce cas la demande avant le 15 décembre de
l'année civile en cours ou avant le 15 mars, le 15 juin ou le 15 septembre de l'année civile qui suit, au moyen
de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10.
La déclaration visée à l'alinéa 2 mentionne également, selon l'hypothèse, le montant du chiffre d'affaires
réalisé au cours du ou des trimestres de l'année en cours écoulés, ainsi qu'une estimation du chiffre d'affaires
du ou des trimestres restant à courir de l'année en cours.
Pour autant que l'assujetti n'ait pas dépassé, au cours de l'année civile en cours, le montant de chiffre
d'affaires visé à l'article 56ter, § 1er, alinéa 1er, du Code, la déclaration visée à l'alinéa 2 produit ses effets
pour une durée indéterminée à partir du 1er janvier de l'année civile qui suit lorsque la déclaration est
introduite avant le 15 décembre.
Pour autant que l'assujetti n'ait pas dépassé, au cours de l'année civile qui précède et de l'année civile en cours,
le montant de chiffre d'affaires visé à l'article 56ter, § 1er, alinéa 1er, du Code, la déclaration visée à l'alinéa 2
produit ses effets pour une durée indéterminée à partir du 1er avril, du 1er juillet ou du 1er octobre de l'année
civile en cours lorsque la déclaration est introduite respectivement avant le 15 mars, le 15 juin ou le 15
septembre.
```

### vat-act-2026-02-10 p-a180a895b1261956e3574b5e (context by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Art. 15. Artikel 56bis van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2014 en vervangen bij de wet van 21 maart 2024, wordt aangevuld met een paragraaf 4, luidende:
" § 4. De belastingplichtigen die de vrijstellingsregeling genieten, kunnen de belasting geheven van de goederen en diensten die ze gebruiken om hun handelingen te verrichten met vrijstelling van de belasting, niet in aftrek brengen.".
```

### vat-act-2026-02-10 p-6bce7ad427c991fd006443ab (cited by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Art. 16. In artikel 56ter, § 1, van hetzelfde Wetboek, ingevoegd bij de wet van 21 maart 2024, worden de volgende wijzigingen aangebracht:
1° tussen het eerste en het tweede lid wordt een lid ingevoegd, luidende:
"Wanneer de in het eerste lid bedoelde belastingplichtige zijn activiteit aanvangt in de loop van een kalenderjaar, wordt het in het eerste lid bedoelde bedrag verminderd in evenredigheid met het aantal verlopen dagen tussen 1 januari van het betrokken kalenderjaar en de datum van aanvang van de activiteit.";
2° het vierde lid, dat het vijfde lid wordt, wordt vervangen als volgt:
"De in het eerste lid bedoelde belastingplichtige die de vrijstellingsregeling wenst toe te passen, stelt voorafgaandelijk de administratie belast met de belasting over de toegevoegde waarde in kennis van zijn voornemen.".
```

### vat-act-2026-02-10 p-000d5f514736cb776de06719 (context by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Art. 17. In artikel 56undecies van hetzelfde Wetboek, ingevoegd bij de wet van 21 maart 2024, worden de woorden "56ter, § 1, vierde lid" vervangen door de woorden "56ter, § 1, vijfde lid".
HOOFDSTUK 6. - Bijzondere regeling voor landbouwondernemers
```

### vat-act-2026-02-10 p-d249ef38fefd9ee28450a294 (context by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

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
Dossiernummer : 2026021004
Naar boven
Naar boven
```

### vat-act-2026-02-10 p-4b897e01956cfb4b2be81cb2 (cited by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Titel
2026001291
10 FEBRUARI 2026. - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 20 februari 2026
Nummer: 2026001291
bladzijde: 8927
Dossiernummer: 2026-02-10/04
Inwerkingtreding : 2 maart 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969121005 2024001635 1970072012 1969070305
```

### vat-act-2026-02-10 p-90b4e65f5c88de141a3c65d9 (context by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### vat-act-2026-02-10 p-73004f4e18877244839cbedf (context by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Art. 21. In de Nederlandse tekst van rubriek XXXVII, § 7, derde lid, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, ingevoegd bij de wet van 27 december 2006 en vervangen bij de wet van 18 juli 2025, worden de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project" vervangen door de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project".
HOOFDSTUK 8. - Inwerkingtreding
```

### vat-act-2026-02-10 p-8bd2777ad890a4792ee54968 (cited by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1°, treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
```

### vat-act-2026-02-10 p-1bec9bfa82f88c052b0a04fe (context by lk-6d1eb976-47c2-4487-90ed-9c6029844387)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers ( www.dekamer.be ) Stukken : K56-1205 Integraal verslag: 5 februari 2026.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f959b8f830f471b00556f85d (context by lk-78eac199-9704-47d1-b092-3ffc201ce312)

```text
Article 30bis
(Le texte de l’AR n° 1, article 30bis, alinéa 1er, est modifié à partir du 01.01.2015 (Art. 1, AR 22.02.2015, M.B. 10.03.2015, p. 15799)) (1)
Par dérogation à l'article 21bis, alinéa 1er, l'exploitant d'un établissement où sont consommés régulièrement
des repas ainsi que le traiteur qui effectue régulièrement des prestations de restauration sont tenus, pour la
période du 1er janvier 2013 au 31 décembre 2015, de continuer à délivrer des tickets de caisse au moyen de
la caisse enregistreuse.
Lorsqu'un tel assujetti met en service ce système de caisse enregistreuse durant la période précitée, il est
tenu de délivrer un ticket de caisse conformément à l'alinéa 1er. A défaut de disposer d'une telle caisse
enregistreuse durant cette période, il est tenu de délivrer la note ou le reçu visés à l'article 22, § 1er, alinéa
1er, 2°.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f3e5e72a534e504408369ca3 (cited by lk-7fe2e361-380a-41c6-acb6-0602f6459294)

```text
Article 24
(Le texte de l’AR n° 56 (2022), article 24, est applicable à partir du 01.07.2022 (AR 10.04.2022, M.B. 19.04.2022, p. 36857, Numac:
2022031695. Erratum M.B. 07.06.2022, p. 47862, Numac: 2022032296))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-ef7fbf6fbe1d5058932d35ad (cited by lk-7fe2e361-380a-41c6-acb6-0602f6459294)

```text
§ 1er. La demande de remboursement comporte les renseignements suivants :
1° le nom et l'adresse complète du requérant ;
2° une adresse de contact par voie électronique ;
3° une description des activités professionnelles du requérant pour lesquelles les biens ou les services
sont acquis ;
4° la période de remboursement couverte par la demande ;
5° une déclaration du requérant selon laquelle il n'a effectué au cours de la période de remboursement
aucune livraison de biens ou prestation de services réputée avoir eu lieu dans l'Etat membre de
remboursement, à l'exception des opérations suivantes :
- AR n° 56 (2022) / 9 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 56 (2022) -
a) les prestations de services de transport et les opérations accessoires qui sont exemptées
conformément aux articles 144, 146, 148, 149, 151, 153, 159 ou 160 de la directive
2006/112/CE ;
b) les livraisons de biens et les prestations de services pour lesquelles le destinataire est le
redevable de la T.V.A. conformément aux articles 194 à 197 et à l'article 199 de la directive
2006/112/CE ;
c) les livraisons de biens et les prestations de services pour lesquelles l'assujetti se prévaut d'un
des régimes particuliers visés au titre XII, chapitre 6, section 3 ou 4, de la directive 2006/112/CE
;
```

### vat-royal-decrees-fisconet-collection-2026-02 p-df178aa3cc6d02df6466c781 (cited by lk-7fe2e361-380a-41c6-acb6-0602f6459294)

```text
6° le numéro d'identification à la T.V.A. visé à l'article 50 du Code ;
7° ses données bancaires, y compris le numéro IBAN et le code BIC.
Outre les renseignements indiqués à l'alinéa 1er, pour chaque facture ou document d'importation, la demande
de remboursement inclut les renseignements suivants :
1° le nom et l'adresse complète du fournisseur ou du prestataire ;
2° sauf en cas d'importation, le numéro d'identification à T.V.A. du fournisseur ou du prestataire ou son
numéro d'enregistrement fiscal, tel qu'attribué par l'Etat membre de remboursement conformément
aux dispositions des articles 239 et 240 de la directive 2006/112/CE ;
3° sauf en cas d'importation, le préfixe de l'Etat membre de remboursement, conformément aux
dispositions de l'article 215 de la directive 2006/112/CE ;
4° la date et le numéro de la facture ou du document d'importation ;
5° la base d'imposition et le montant de T.V.A., libellés dans la devise de l'Etat membre de
remboursement;
6° le montant déductible de la taxe sur la valeur ajoutée calculé conformément aux dispositions relatives
au droit à déduction, telles qu'elles sont prévues dans l'Etat membre de remboursement et libellé dans
la devise de cet Etat membre. Lorsque l'assujetti effectue en Belgique à la fois des opérations ouvrant
droit à déduction et des opérations n'ouvrant pas droit à déduction, ce montant n'est admis que pour
la partie de la T.V.A. qui est déductible conformément à l'article 46 du Code ;
7° le cas échéant, le prorata de déduction calculé conformément aux dispositions de l'article 46 du Code
et exprimé sous forme de pourcentage ;
```

### vat-royal-decrees-fisconet-collection-2026-02 p-84cd1cefd1136adc75d1bd9d (context by lk-7fe2e361-380a-41c6-acb6-0602f6459294)

```text
8° la nature des biens et des services acquis ventilée selon les codes prévus à l'article 9 de la directive
2008/9/CE, tel que transposé dans l'Etat membre de remboursement.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-5b262611129653015ab70138 (context by lk-7fe2e361-380a-41c6-acb6-0602f6459294)

```text
Article 25
(Le texte de l’AR n° 56 (2022), article 25, est applicable à partir du 01.07.2022 (AR 10.04.2022, M.B. 19.04.2022, p. 36857, Numac :
2022031695))
Il peut être demandé au requérant de fournir la description de ses activités professionnelles au moyen de
codes NACE numériques harmonisés.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-12d6d30b908428003e3b87e6 (cited by lk-7fe2e361-380a-41c6-acb6-0602f6459294)

```text
Article 26
- AR n° 56 (2022) / 10 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 56 (2022) -
(Le texte de l’AR n° 56 (2022), article 26, est applicable à partir du 01.07.2022 (AR 10.04.2022, M.B. 19.04.2022, p. 36857, Numac :
2022031695))
La demande de remboursement est introduite au plus tard le 30 septembre de l'année civile qui suit la période
de remboursement. La demande de remboursement est réputée introduite uniquement lorsque le requérant
a fourni tous les renseignements exigés aux articles 24 et 25.
L'administration accuse, par voie électronique, réception de la demande du requérant dans les meilleurs
délais.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-01853b242ff41ebf18ada3c0 (cited by lk-7fe2e361-380a-41c6-acb6-0602f6459294)

```text
Article 27
(Le texte de l’AR n° 56 (2022), article 27, alinéa 1er, 3°, est modifié (Art. 10, AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac : 2024011655)
à partir du 01.01.2025 (Art. 16, AR 15.12.2024))
L'administration ne transmet pas la demande à l'Etat membre de remboursement lorsque, au cours de la
période de remboursement, le requérant établi en Belgique :
1° n'est pas assujetti à la taxe sur la valeur ajoutée ;
2° n'effectue que des livraisons de biens ou des prestations de services exemptées sans droit à déduction
en vertu du Code ;
3° bénéficie du régime de la franchise de taxe visé aux articles 56bis à 56undecies du Code ;
4° bénéficie du régime forfaitaire des exploitants agricoles prévu à l'article 57 du Code.
L'administration notifie au requérant, par voie électronique, la décision qu'elle a prise en vertu de l'alinéa 1er.
CHAPITRE 3
Remboursements en matière de taxe sur la valeur ajoutée en faveur des
assujettis non établis dans la Communauté
```

### vat-royal-decrees-fisconet-collection-2026-02 p-5926104346b8216e3283793b (context by lk-7fe2e361-380a-41c6-acb6-0602f6459294)

```text
Article 28
(Le texte de l’AR n° 56 (2022), article 28, est applicable à partir du 01.07.2022 (AR 10.04.2022, M.B. 19.04.2022, p. 36857, Numac :
2022031695))
Le régime de remboursement visé au présent chapitre est applicable à tout assujetti visé à l'article 2, 2°, qui
remplit les conditions suivantes :
1° au cours de la période sur laquelle porte la demande de remboursement, l'assujetti n'a eu dans la
Communauté ni le siège de son activité économique, ni un établissement stable à partir duquel les
opérations sont effectuées, ni, à défaut d'un tel siège ou d'un tel établissement stable, son domicile ou
sa résidence habituelle ;
2° au cours de la période sur laquelle porte la demande de remboursement, l'assujetti n'a effectué aucune
livraison de biens ou prestation de services réputée avoir eu lieu en Belgique, à l'exception des
opérations suivantes :
- AR n° 56 (2022) / 11 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 56 (2022) -
a) les prestations de services de transport et les opérations accessoires qui sont exemptées
conformément aux articles 39 à 42 du Code ;
b) les livraisons de biens et les prestations de services pour lesquelles le cocontractant est le
redevable de la taxe conformément à l'article 51, § 2, du Code ;
c) les livraisons de biens et les prestations de services pour lesquelles l'assujetti se prévaut d'un
des régimes particuliers visés au titre XII, chapitre 6, section 2 à 4, de la directive 2006/112/CE.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-19c3498efb6663d80821174f (context by lk-7fe2e361-380a-41c6-acb6-0602f6459294)

```text
Article 23
(Le texte de l’AR n° 56 (2022), article 23, est applicable à partir du 01.07.2022 (AR 10.04.2022, M.B. 19.04.2022, p. 36857, Numac :
2022031695))
Pour bénéficier du remboursement de la T.V.A. dans un autre Etat membre, le requérant établi en Belgique,
adresse à l'Etat membre de remboursement une demande de remboursement électronique qu'il introduit via
le portail électronique qui est mis à sa disposition en Belgique par l'administration.
```

