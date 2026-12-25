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
  "seconds": 9.6,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 }
]
```

## lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746

- inputSha256: `5f28386311b8114edb4f0114d13650affea5457931190e2cc60cee31c826d426`
- dependencyDigests: `{}`
- passages: scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-27861bf59b3c5ef04e7b34d0 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-3e17c64507281680d494abe5 (context), wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746","kind":"obligation","title":"Wage Protection Act art. 5 § 6 and royal decree of 5 March 1986 art. 3: when the wage or the account is attached or assigned, the part that cannot be attached or assigned is paid by hand or by circular cheque, at the worker's choice","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check."},{"id":"e2","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht"},{"id":"e5","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;"},{"id":"e6","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"2) in geval van beslag, een afschrift van de aanzegging van het beslag."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"<W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>"},{"id":"e9","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"(1)<KB 2026-11-19/02, art. 12, 003; Inwerkingtreding : 26-11-2026>"}],"actor":{"text":"The employer; for an attached or assigned account, the worker informs the employer.","evidenceIds":["e1","e2"]},"action":{"text":"Pays the part of the wage that cannot be assigned or attached by hand or by circular cheque, at the worker's choice, at the worker's request.","evidenceIds":["e3","e1"]},"conditions":[{"text":"The worker's wage, or the balance of the bank or postal cheque account to which it is paid, is attached or assigned.","evidenceIds":["e4"]},{"text":"For an attached or assigned account balance, the worker informs the employer by registered letter at the latest on the fourth working day before the normal pay day. For an assignment the letter encloses a copy of the notification of the assignment to the assigned debtor, or a document from that debtor showing that the account balance is assigned; for an attachment, a copy of the notice of the attachment.","evidenceIds":["e2","e5","e6"]}],"timing":[{"text":"§ 6 was replaced from 1 January 2007 (Act of 27 December 2005, art. 8). The words 'circulaire cheque' were inserted in § 6 by art. 9 of the Act of 2 April 2026; the consolidation footnote gives 1 January 2026 as its date of effect, before the date of that Act, which is not archived.","evidenceIds":["e7","e8"]},{"text":"Art. 3, § 1 of the royal decree of 5 March 1986 reads as quoted from 26 November 2026 (royal decree of 19 November 2026, art. 12), when words before 'een circulaire check' were deleted; the deleted words are not in the archived text.","evidenceIds":["e1","e9"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Of its implementing decrees only the royal decree of 5 March 1986 (art. 3; Justel text updated to 26 November 2026) is cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The Act says 'op verzoek van de werknemer' and also allows another method set by the King; the royal decree gives the worker the choice between payment by hand and circular cheque. What happens when the worker does not inform the employer in time is not stated.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only payment when the wage or the account is attached or assigned.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e3"],"note":"Atomic successor: payment when the wage or the account is attached or assigned."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-26","evidenceIds":["e9","e8"],"note":"Latest part: royal decree of 5 March 1986 art. 3, amended by the royal decree of 19 November 2026 from 26 November 2026. Wage Protection Act art. 5, § 6, was last amended from 1 January 2026. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-738f8d47-b135-4a65-ba46-42fbef72f6c0

- inputSha256: `9d2eabab4d155ca6cda4fef49ea554c00cf02fce7e4a8dd7864c1e3a06bd4fcb`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-2daae62c908d993830b406c7 (context), social-documents-royal-decree-1980/p-8ec18c7969b3c96608f8d7e6 (cited), social-documents-royal-decree-1980/p-768a1d2a66f7d93d15ba96b3 (context), construction-works-act-1960/p-1cf998ca07adf6d29e91b4d9 (context), construction-works-act-1960/p-429078831b051d27fa3e9ae8 (cited), construction-works-act-1960/p-2c69dabf6c1f15420fa59e66 (cited), construction-works-act-1960/p-4a521767c701965a47644925 (cited), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-676237caa4f6d0aa10833fab (context), construction-works-act-1960/p-65c89598b89d2464a4f3e90a (cited), construction-works-act-1960/p-fee80bd5b667f5d08508ac73 (context), pc124-working-day-limits-royal-decree-2002/p-a62b6b2f84bd6e310145b4c0 (context), pc124-working-day-limits-royal-decree-2002/p-a2fc8cd3ec8425c0d83c9a21 (cited), pc124-working-day-limits-royal-decree-2002/p-3295485b8e66d28a2ce270d5 (context), pc124-working-day-limits-cao-1997-gazette/p-b38543342d8c65924e6eb849 (cited), pc124-working-day-limits-cao-1997-gazette/p-e01f2c84a0eebddc60b63564 (cited), pc124-working-day-limits-cao-1997-gazette/p-331d3ea11772de7d56c75a0b (context), construction-works-royal-decree-1960-05-30/p-178c283f548861d2fc1c0616 (context), construction-works-royal-decree-1960-05-30/p-a8ec6fa2ded1b9f9630fcd8f (cited), construction-works-royal-decree-1960-05-30/p-0b8d738afd672004d74faf9d (context), pc124-working-day-limits-royal-decree-2002/p-d338714c0ddc637255cc1753 (context), pc124-working-day-limits-royal-decree-2002/p-0c09ed3cc4216dc70ef6d7d4 (cited), pc124-working-day-limits-royal-decree-2002/p-7ab1a4089066698b124aa1e9 (context), social-documents-royal-decree-1980/p-388e6db5c1e7c363f5c8f432 (context), social-documents-royal-decree-1980/p-340cfeac7f1cf70fba35bcbd (cited), social-documents-royal-decree-1980/p-8631a1a65a67b0d5fd88dff9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-738f8d47-b135-4a65-ba46-42fbef72f6c0","kind":"exception","title":"Royal decree of 8 August 1980, article 11: special personnel register and the construction-works exemption","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"die de werknemers op meerdere plaatsen tewerkstelt houdt een speciaal personeelsregister bij."},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"Worden vrijgesteld van de verplichting een speciaal personeelsregister bij te houden :"},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"de werkgever die zijn werknemers tewerkstelt aan werken opgesomd in artikel 1 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken;"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"de werkgever die zijn werknemers gewoonlijk minder dan vijf achtereenvolgende arbeidsdagen op"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"voor zijn uitzendkrachten."},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"b) de plaats van het werk;"},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"b) de aanvangsdatum van de tewerkstelling, uiterlijk op het tijdstip van de tewerkstelling van de werknemer;"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"Het speciaal personeelsregister moet bijgehouden worden op een papieren of elektronische drager voorzover de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit op elk ogenblik er inzage kunnen van nemen op de plaats van het werk."},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;"},{"id":"e11","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De metsel- en betonwerken, daaronder begrepen het metselen van ketels, nijverheidsovens en ander dergelijke werken, het aanleggen van riolen en bouwen van fabrieksschoorstenen en het plaatsen van geprefabriceerde elementen;"},{"id":"e12","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De werken voor het bedekken van gebouwen;"},{"id":"e13","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"Het schilder-, decoratie- en behangerswerk;"},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De werken voor het aanleggen van verwarming, verluchting en luchtverversing;"},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-2c69dabf6c1f15420fa59e66","quote":"Het plaatsen van alle houten voorwerpen;"},{"id":"e16","sourceId":"construction-works-act-1960","passageId":"p-2c69dabf6c1f15420fa59e66","quote":"De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf."},{"id":"e17","sourceId":"construction-works-act-1960","passageId":"p-2c69dabf6c1f15420fa59e66","quote":"De metaalbouwwerken in het bouwbedrijf."},{"id":"e18","sourceId":"construction-works-act-1960","passageId":"p-4a521767c701965a47644925","quote":"kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken die onder de bevoegdheid van het Nationaal Paritair Comit"},{"id":"e19","sourceId":"construction-works-act-1960","passageId":"p-65c89598b89d2464a4f3e90a","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e20","sourceId":"pc124-working-day-limits-royal-decree-2002","passageId":"p-a2fc8cd3ec8425c0d83c9a21","quote":"Gelet op de wet van 6 april 1960 betreffende de uitvoering van bouwwerken; inzonderheid artikel 4;"},{"id":"e21","sourceId":"pc124-working-day-limits-cao-1997-gazette","passageId":"p-e01f2c84a0eebddc60b63564","quote":"Gelet op de wet van 6 april 1960 betreffende de uitvoering van bouwwerken; inzonderheid artikel 4;"},{"id":"e22","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-a8ec6fa2ded1b9f9630fcd8f","quote":"Gelet op de wet van 6 april 1960, betreffende de uitvoering van bouwwerken, inzonderheid op de artikelen 3, 5 en 6;"},{"id":"e23","sourceId":"pc124-working-day-limits-royal-decree-2002","passageId":"p-0c09ed3cc4216dc70ef6d7d4","quote":"17 JANUARI 2002. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 18 september 1997"},{"id":"e24","sourceId":"pc124-working-day-limits-cao-1997-gazette","passageId":"p-e01f2c84a0eebddc60b63564","quote":"17 JANUARI 2002. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 18 september 1997"},{"id":"e25","sourceId":"pc124-working-day-limits-royal-decree-2002","passageId":"p-0c09ed3cc4216dc70ef6d7d4","quote":"2002012029"},{"id":"e26","sourceId":"pc124-working-day-limits-cao-1997-gazette","passageId":"p-b38543342d8c65924e6eb849","quote":"Numac : 2002012029"},{"id":"e27","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"De werkgever bedoeld in artikel 3,"},{"id":"e28","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten"},{"id":"e29","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever die geen onmiddellijke aangifte van tewerkstelling moet verrichten"},{"id":"e30","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"Art. 11. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003>"},{"id":"e31","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"Art. 3. <KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"An employer referred to in article 3, paragraph 1 (bound to make the immediate declaration of employment, Dimona) or article 3, paragraph 2 (not bound to make it) of the royal decree of 8 August 1980 that employs workers at several places; the two paragraphs of article 11, paragraph 1 each impose the register on one of these groups.","evidenceIds":["e1","e27","e28","e29"]},"action":{"text":"Keeps a special personnel register, on paper or electronically, open to inspection at the place of work at any time, recording among other things the place of work and the start date of employment at the latest when the worker starts.","evidenceIds":["e1","e6","e7","e8"]},"conditions":[{"text":"Article 1 of the Act of 6 April 1960 lists 25 kinds of works, among them earthworks, foundations, road works, masonry and concrete (with sewers and prefabricated elements), demolition, asphalt, tiling and other wall and floor coverings, plastering, pointing, insulation, roofing, carpentry, glazing, painting and wallpapering, marble and stone work, heating and ventilation, sanitary installations, scaffolding, verges, parks and gardens, underground pipes and cables, placing wooden objects, electrical installations in construction and metal construction in construction. The King may remove works from the list or add works within the remit of the construction joint committee. The list as read is the Justel consolidated article 1 (text updated to 1 June 2026). Two implementing decrees of the Act were read and neither changes the list: the royal decree of 30 May 1960 cites articles 3, 5 and 6 of the Act in its preamble, and the royal decree of 17 January 2002 (numac 2002012029), saved twice (Justel text and Gazette of 29 March 2002), cites only article 4. Justel is recorded as listing three implementing decrees; the third is not identified or archived, so whether it changes the list is unknown.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"exceptions":[{"text":"An employer employing workers on works listed in article 1 of the Act of 6 April 1960 on construction works is exempted.","evidenceIds":["e2","e3"]},{"text":"Other exemptions: the employer that usually employs its workers for fewer than five consecutive working days at one and the same place, and the employer under the Joint Committee for temporary agency work, for its agency workers.","evidenceIds":["e2","e4","e5"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-8ec18c7969b3c96608f8d7e6).","9 December 2026, archived texts: The list of article 1 of the Act of 6 April 1960 was read in the saved Justel text (construction-works-act-1960, updated to 1 June 2026; arts. 4, 1° and 4bis were repealed by the Act of 18 May 2026, article 1 is unchanged). The exemption is worded by the works on which workers are employed, not by joint committee, so an employer whose workers do works outside the list is not covered for them. [Superseded by the LR5 improvement of 11 December 2026 below; original wording kept:] Justel lists three implementing decrees of the Act (per docs/texts-to-download.md; the list itself is not archived): the decree of 30 May 1960 and two decrees saved as pc124-working-day-limits-royal-decree-2002 and pc124-working-day-limits-cao-1997-gazette. The first rests on articles 3, 5 and 6 of the Act and the latter two on article 4 (limits of the working day); none of the three is based on article 2 or changes the list.","Flie relevance: notable for PC 124 companies, which may be exempt from the special register; Flie should not present site attendance as a special personnel register.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: pc124-working-day-limits-royal-decree-2002 (Justel, numac 2002012029) and pc124-working-day-limits-cao-1997-gazette (Gazette of 29 March 2002, numac 2002012029) are two copies of the same royal decree of 17 January 2002, not two decrees (e23-e26). Of the three implementing decrees of the Act of 6 April 1960 that Justel is recorded as listing (docs/texts-to-download.md; the Justel list itself is not archived), only the decree of 30 May 1960 and the decree of 17 January 2002 are archived and read; the third is unidentified and unread. That no implementing decree removes or adds works to the article 1 list is therefore verified only for those two decrees and for the Justel consolidated article 1 updated to 1 June 2026; for the third decree it is unknown.","LR5 improvement 2026-12-11: actor narrowed to the article 11, paragraph 1 wording, which addresses the employer referred to in article 3, paragraph 1 (Dimona-liable) and the employer referred to in article 3, paragraph 2 (not Dimona-liable) in two separate sentences (e27-e29); together the two groups cover employers with or without the Dimona obligation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e30","e31"],"note":"Royal decree of 8 August 1980 on social documents, arts. 3 and 11: both were replaced by the royal decree of 25 February 2003 with effect from 1 January 2003. Another wording applied before that date. The list of works in art. 1 of the Act of 6 April 1960 carries no amendment marker in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-22741d4b-a464-4839-a0a4-c3f626ea8cab

- inputSha256: `b80a5531d557e94a56e8e752cccda5d1a877c573b2fdc948c6a145413c475b12`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-5-1978/p-1701321579b8bfee4dbd8c17 (context), social-documents-royal-decree-5-1978/p-b766be45c2b4e56bcf23d7ee (cited), social-documents-royal-decree-5-1978/p-cb6a4bd79e910ba3b9198a62 (cited), social-documents-royal-decree-5-1978/p-dd17952e04340ed04357a556 (cited), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (cited), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (context), attendance-register-royal-decree-1994-06-17/p-5403bf92584c83ca6c9cf84d (context), attendance-register-royal-decree-1994-06-17/p-9d65c8e787b0f079b1eb346d (cited), attendance-register-royal-decree-1994-06-17/p-942f632877a9707e65ac6446 (context), attendance-register-royal-decree-1994-06-17/p-f2de119f01bb711163968fc3 (context), attendance-register-royal-decree-1994-06-17/p-654f9b3e6a3a0026546fc33d (cited), attendance-register-royal-decree-1994-06-17/p-77220fe918b34446d0e94e89 (context), attendance-register-royal-decree-1994-06-17/p-35007805349a4f5305501076 (context), attendance-register-royal-decree-1994-06-17/p-6fc41a9168dc14fd0401e571 (cited), attendance-register-royal-decree-1994-06-17/p-d078d7c829a9310731d57052 (context), attendance-register-royal-decree-1994-06-17/p-f0a15e222acb903a90c75d03 (cited), attendance-register-royal-decree-1994-06-17/p-9df45a1f9217d7667eb4471e (context), social-documents-royal-decree-1980/p-388e6db5c1e7c363f5c8f432 (context), social-documents-royal-decree-1980/p-340cfeac7f1cf70fba35bcbd (cited), social-documents-royal-decree-1980/p-8631a1a65a67b0d5fd88dff9 (context), social-documents-royal-decree-1980/p-2daae62c908d993830b406c7 (context), social-documents-royal-decree-1980/p-8ec18c7969b3c96608f8d7e6 (cited), social-documents-royal-decree-1980/p-768a1d2a66f7d93d15ba96b3 (context), mobility-greening-act-2021-11-25/p-018485cf419ac2523ea4167c (context), mobility-greening-act-2021-11-25/p-de5a66fa3c69a475fe8e2525 (cited), mobility-greening-act-2021-11-25/p-e55712f5b967297c1dacfa0d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22741d4b-a464-4839-a0a4-c3f626ea8cab","kind":"definition","title":"Royal decree No. 5 of 23 October 1978, articles 4 to 6bis: the list of social documents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"het algemeen personeelsregister en het speciaal personeelsregister;"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"de individuele rekening (, hetzij in papieren vorm, hetzij in elektronische vorm"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"het aanwezigheidsregister dat moet worden bijgehouden in de bedrijfstakken of de categorie"},{"id":"e5","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"het register voor werktijdregeling dat moet worden bijgehouden in de bedrijfstakken of de categorie"},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden."},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-cb6a4bd79e910ba3b9198a62","quote":"De Koning bepaalt de inhoud van de sociale documenten, hun vorm, het tijdstip waarop zij moeten worden opgemaakt en aangevuld, het tijdperk gedurende hetwelk zij dienen te worden bewaard"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-cb6a4bd79e910ba3b9198a62","quote":"Hij bepaalt ook de documenten waarvan een afschrift aan de werknemers dient te worden bezorgd"},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-dd17952e04340ed04357a556","quote":"Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-dd17952e04340ed04357a556","quote":"Dit geschrift moet worden opgesteld overeenkomstig de artikelen 123 en 124 van voornoemde wet van 3 juli 1978."},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"de overeenkomst bedoeld in artikel 7 van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding;"},{"id":"e12","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-9d65c8e787b0f079b1eb346d","quote":"Gelet op het koninklijk besluit nr. 5 van 23 oktober 1978, betreffende het bijhouden van sociale documenten, inzonderheid op de artikelen 4, "},{"id":"e13","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-654f9b3e6a3a0026546fc33d","quote":"Artikel 1. De werkgever moet een aanwezigheidsregister bijhouden overeenkomstig de bepalingen van dit besluit."},{"id":"e14","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-6fc41a9168dc14fd0401e571","quote":"Art. 15. Dit besluit treedt in werking op 1 juli 1994 voor de ondernemingen die onder het Paritair Comit"},{"id":"e15","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-6fc41a9168dc14fd0401e571","quote":"n van ondernemingen zal de datum van inwerkingtreding door Ons worden bepaald."},{"id":"e16","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-f0a15e222acb903a90c75d03","quote":"tekstbijwerking tot 07-03-2001"},{"id":"e17","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"De Koning bepaalt de sociale documenten die moeten worden bijgehouden in het kader van de tewerkstelling van werknemers die verbonden zijn door een PWA-arbeidsovereenkomst alsook de persoon die deze documenten zal moeten bijhouden."},{"id":"e18","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"het geschrift bedoeld in artikel 119.4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en opgesteld overeenkomstig de bepalingen van artikel 119.4;"},{"id":"e19","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"het geschrift dat de (beroepsinleverings-overeenkomst) vaststelt bedoeld in artikel 105 van de wet van... en opgesteld overeenkomstig artikel 106 van dezelfde wet."},{"id":"e20","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4."},{"id":"e21","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"de overeenkomst bedoeld in artikel 7 van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget."},{"id":"e22","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-f0a15e222acb903a90c75d03","quote":"20 uitvoeringbesluiten"},{"id":"e23","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten krachtens het koninklijk besluit van 5 november 2002"},{"id":"e24","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"moet enkel een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II."},{"id":"e25","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"Inwerkingtreding : 01-01-2003"},{"id":"e26","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"Worden vrijgesteld van de verplichting een speciaal personeelsregister bij te houden :"},{"id":"e27","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"de werkgever die zijn werknemers tewerkstelt aan werken opgesomd in artikel 1 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken;"},{"id":"e28","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"de werkgever die zijn werknemers gewoonlijk minder dan vijf achtereenvolgende arbeidsdagen op"},{"id":"e29","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"(1)<W 2018-03-30/32, art. 16, 017; Inwerkingtreding : 01-01-2018>"},{"id":"e30","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-de5a66fa3c69a475fe8e2525","quote":"laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof"},{"id":"e31","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"(2)<W 2019-03-17/05, art. 16, 019; Inwerkingtreding : 01-03-2019>"}],"actor":{"text":"Employers within the scope of royal decree No. 5.","evidenceIds":["e1"]},"action":{"text":"Article 4 lists the social documents whose keeping royal decree No. 5 imposes, subject to its implementing decrees and exemptions: the general and special personnel registers, the individual account (on paper or electronically), and an attendance register and a working-time register in branches or categories designated for them. The list does not by itself mean that every employer keeps every document (see the exceptions).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The King may exempt employers that communicate the data set under article 38 of the Act of 26 July 1996 to the social-security collecting institution from the general personnel register for the workers whose data are communicated (article 4, § 1bis); the royal decree of 8 August 1980 uses this power (see the exceptions).","evidenceIds":["e6"]},{"text":"The King sets the content, form, timing and retention period of the social documents and which copies go to workers.","evidenceIds":["e7","e8"]},{"text":"The writing referred to in article 123 of the Act of 3 July 1978 (drafted under articles 123 and 124) is also a social document (article 6), as are the documents listed in article 6bis: a) the writing referred to in article 119.4 of the Act of 3 July 1978 on employment contracts; b) the writing establishing the agreement referred to in article 105 of an Act whose date the saved text leaves blank ('de wet van...'), drafted under its article 106; c) the writing referred to in article 4 of the Act of 24 July 1987 on temporary work, temp-agency work and the placing of workers at users' disposal; e) the agreement under article 7 of the Act of 17 March 2019 on the mobility budget. Item d), the agreement under article 7 of the Act of 30 March 2018 on the mobility allowance ('cash for car'), is still printed in the consolidated text but must not be relied on for current periods, because the Constitutional Court annulled that Act by judgment no. 11/2020 (its extent and effect in time are in the limitations).","evidenceIds":["e9","e10","e18","e19","e20","e11","e21","e29","e30"]},{"text":"The attendance register of article 4, § 2 is worked out in the royal decree of 17 June 1994 on keeping an attendance register, whose preamble cites article 4, § 2 of royal decree No. 5. Its article 15 brings it into force on 1 July 1994 only for undertakings under the Joint Committee for horticulture; for other branches or categories of undertakings the King is to set the date. The saved consolidated text (updated to 7 March 2001) sets no such date for construction. Its Justel title block lists 20 implementing decrees, which were not read.","evidenceIds":["e12","e13","e14","e15","e16","e22"]},{"text":"Under article 4, § 4, the King determines the social documents to be kept for the employment of workers bound by a PWA employment contract and the person who must keep them; those documents are not listed in royal decree No. 5 itself.","evidenceIds":["e17"]}],"exceptions":[{"text":"Royal decree of 8 August 1980, article 3, § 1 (in force 1 January 2003): an employer bound to make the immediate declaration of employment (Dimona) under the royal decree of 5 November 2002 keeps only a special personnel register, and only in the cases of subsection 2 of chapter II, so no general personnel register. Stated in record lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3.","evidenceIds":["e23","e24","e25"]},{"text":"Royal decree of 8 August 1980, article 11, § 1, third paragraph: exempted from the special personnel register are, among others, the employer that employs its workers on works listed in article 1 of the Act of 6 April 1960 on construction works, and the employer that usually employs its workers for fewer than five consecutive working days at one and the same place. Stated in record lk-738f8d47-b135-4a65-ba46-42fbef72f6c0.","evidenceIds":["e26","e27","e28"]}],"limitations":["Research package rq-b0c18e728742a4cc86f09533901e19bb (p-b766be45c2b4e56bcf23d7ee, p-cb6a4bd79e910ba3b9198a62, p-dd17952e04340ed04357a556). Context passages outside the package: p-2721b2268f7c34ea0c131f7d.","9 December 2026, archived texts: the royal decree of 17 June 1994 on the attendance register (attendance-register-royal-decree-1994-06-17) was read: under its article 15 it applies to the horticulture joint committee only, and the saved text designates no other sector, so construction is not designated by it. Not settled: a royal decree of 14 October 2005 on an attendance register in certain sectors (numac 2005012500), named in docs/texts-to-download.md, is not saved, and no decree designating sectors for the working-time register of article 4, § 3 was read. This proposition does not establish that Flie records are such registers.","Flie relevance: names the categories of documents to which Flie data might contribute.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","LR5 improvement 2026-12-11: the condition on articles 6 and 6bis now names all items a) to e) of article 6bis (item d) only as a printed item that no longer applies), and a condition records article 4, § 4 (PWA employment contracts), so the list matches articles 4 to 6bis as saved. Which documents the King set for PWA employment under article 4, § 4 was not read and remains unknown. The Justel title block of the royal decree of 17 June 1994 lists '20 uitvoeringbesluiten' (implementing decrees); none of them was read, so whether any of them designates construction (or any other branch) for the attendance register of article 4, § 2 remains unknown; the decree of 14 October 2005 named above is one such unread text.","LR5 improvement 2026-12-12: the action now presents article 4 as the list of documents royal decree No. 5 imposes, and two exceptions from the royal decree of 8 August 1980 were added (article 3, § 1: Dimona employers keep no general personnel register; article 11, § 1: employers on construction works listed in article 1 of the Act of 6 April 1960 are exempt from the special personnel register), linked by ID to records lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3 and lk-738f8d47-b135-4a65-ba46-42fbef72f6c0. The EXCEPTION_TO edges belong on those records, which were not assigned to this session, so none was added here. Articles 6quater to 6sexies of royal decree No. 5 also exempt employers that made the Limosa declaration (posted workers) for a period set by the King; they are stated in records lk-c4b16ab1-699a-455c-933d-455f0c233db2, lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b and lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d and not repeated here. Whether a given construction company meets the conditions of these exceptions is not established by this record.","Judgment no. 11/2020 of the Constitutional Court of 23 January 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 30 March 2018 introducing a mobility allowance as a whole, so also its art. 16, which inserted item d) of article 6bis, and keeps the effects of the annulled Act until new provisions enter into force and at the latest until 31 December 2020. The archived Act of 25 November 2021 (art. 7) confirms the annulment only in its reference to art. 32 of the 2018 Act; Justel's text of article 6bis does not mark it.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-03-01","evidenceIds":["e31","e25"],"note":"Latest amendment of art. 6bis of Royal Decree no. 5 of 23 October 1978: Act of 17 March 2019, art. 16, from 1 March 2019. The register rules of the royal decree of 8 August 1980 used here date from 1 January 2003. An earlier wording applied before 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f386f890-6de1-4aec-931c-1f300c10c705

- inputSha256: `52684a8e97e69de01ad52b976759460cd65dde8b5a50be4f08e87cb5f20d83f2`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-5-1978/p-dd17952e04340ed04357a556 (context), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (cited), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (context), programme-act-2006-12-27/p-aba640a41a729a653285cbbf (context), programme-act-2006-12-27/p-b7e6698841eecec6d50484ab (cited), programme-act-2006-12-27/p-c308957dbae2eae3979e2ff3 (context), temporary-work-act-1987-recopy-2026-12/p-a623cfed67fe2aa4855f623c (context), temporary-work-act-1987-recopy-2026-12/p-ba20600c9b24bbc92ae04aa0 (cited), temporary-work-act-1987-recopy-2026-12/p-e0b391030540aa808bfc3c8d (context), social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (cited), social-documents-royal-decree-5-1978/p-c99ccdd889dd94338146e3a0 (context), social-documents-royal-decree-5-1978/p-d7a296d10f012ecd0391c386 (context), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (cited), social-documents-royal-decree-5-1978/p-4eba4fa6ee3364e37106d347 (cited), social-documents-royal-decree-5-1978/p-509c0bca5ea367f578f531a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f386f890-6de1-4aec-931c-1f300c10c705","kind":"obligation","title":"Royal Decree No. 5 of 1978 art. 6bis, c) (inserted by Programme Act (I) 2006 art. 182): the written temporary-work contract under art. 4 of the Act of 24 July 1987 is a social document to be kept (from 1 January 2007)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"Worden eveneens beschouwd als sociale documenten waarvan het bijhouden voorgeschreven is door dit besluit"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"(c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4.)"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"<W 2006-12-27/30, art. 182, 012; Inwerkingtreding : 01-01-2007>"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-b7e6698841eecec6d50484ab","quote":"Artikel 6bis van het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten"},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken."},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit."},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden."},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit."},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"An employer that concludes a written contract for temporary work under art. 4 of the Act of 24 July 1987.","evidenceIds":["e2"]},"action":{"text":"Keeps that written contract as a social document under Royal Decree No. 5 of 23 October 1978, with the other social documents whose keeping the decree prescribes.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Employers posting workers to Belgium that made the prior declaration of art. 139 of the Programme Act (I) of 27 December 2006, or that are exempt from it under art. 138, second paragraph, of that Act, are exempt for a period set by the King from drawing up and keeping the social documents of chapter II of Royal Decree No. 5, except the individual account (art. 6quater); after that period they must draw up and keep them (art. 6septies). For employers that employ posted drivers in road transport, arts. 6quater and 6septies do not apply; art. 6octies exempts them from the chapter II social documents.","evidenceIds":["e7","e6","e8","e9"]}],"timing":[{"text":"Item c) was inserted by art. 182 of the Programme Act (I) 2006, in force 1 January 2007.","evidenceIds":["e3","e4"]},{"text":"Where the temporary-work contract was concluded with an electronic signature, a copy is also stored with a provider of an electronic archiving service, at least until five years after the end of the contract (art. 4, § 2, of the Act of 24 July 1987).","evidenceIds":["e5"]}],"limitations":["Research package rq-961af47ce79863919bdd4fd6384f98d6. Real articles: Programme Act art. 182 amending art. 6bis of Royal Decree No. 5 of 23 October 1978; the consolidated decree text shows item c) still in force, with items d) and e) added in 2018 and 2019.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved. Royal Decree No. 5 is a special-powers decree with force of law.","Royal Decree No. 5 does not itself set where and how long social documents must be kept: its art. 5 leaves that to the King (social-documents-royal-decree-5-1978, p-cb6a4bd79e910ba3b9198a62). The implementing royal decree of 8 August 1980 (social-documents-royal-decree-1980, text updated to 29 July 2019) lists the documents whose keeping it governs in art. 1 (p-eb14a224bdfdc42fabdc7e7f) and those to be kept for five years in art. 25 (p-eec69824dbb5009ec0310eab); neither list names the contract of art. 4 of the Act of 24 July 1987. Apart from the storage of electronically signed contracts under art. 4, § 2, of that Act (see timing), no place or keeping period for this contract was found. Art. 4, § 1, requires the contract in writing at the latest when the worker starts, stating the reason, where applicable the duration and the reason for the replacement, and the length and rules of the trial period (temporary-work-act-1987-recopy-2026-12, p-ba20600c9b24bbc92ae04aa0).","For Flie: if Flie stores employment documents, a written temporary-work contract should be classed as a social document. The five-year period of art. 25 of the royal decree of 8 August 1980 does not name this contract, so applying the same period to a paper contract is a company choice, not a period set by that article.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e10","e11","e3"],"note":"Latest part: the road transport exceptions (Royal Decree no. 5 of 1978, arts. 6quater, 6septies and 6octies) from 11 July 2022, Act of 19 June 2022. The duty itself (art. 6bis, c) applies from 1 January 2007, with fewer exceptions before 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4

- inputSha256: `1b7db885788046800ae5c24e3aea450915a7accbbdaf100dbe60ef951d1b4be3`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-9fbbfac2e3d19a669c82167e (cited), social-penal-code-2010/p-bcb6faac0c1685fa6c54b2fb (cited), social-penal-code-2010/p-3131339ad727fd1b9b81e856 (context), social-penal-code-2010/p-e4c41570ac6046f041091d11 (context), work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (cited), work-rules-act-1965/p-7fd53ed5abc9ae7491e10405 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (context), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4","kind":"deadline","title":"Social Penal Code, article 202: notices for alternative schedules and temporary schedule changes (level 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"§ 2. Met een sanctie van niveau 2 wordt bestraft, de werkgever die toepassing maakt van artikel 20bis van de"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"1° de vervanging van de normale uurregeling door één van de andere uurregelingen opgenomen in het"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"arbeidsreglement, niet ter kennis heeft gebracht van de betrokken werknemers door een gedagtekend en"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"periode tijdens welke ze van toepassing is, via aanplakking in de lokalen van de onderneming ten minste zeven"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"2° het in 1° bedoelde bericht niet heeft aangeplakt zolang de alternatieve uurregeling van toepassing blijft;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"3° het in 1° bedoelde bericht niet heeft bewaard tot zes maanden na het einde van de periode gedurende welke"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-9fbbfac2e3d19a669c82167e","quote":"het einde van de gewone arbeidsdag en betreffende de rusttijden, door middel van een gedagtekend en"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-9fbbfac2e3d19a669c82167e","quote":"betrekking heeft, via aanplakking in de lokalen van de onderneming ten minste vierentwintig uur op voorhand en"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht."},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft."},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling."},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"de wekelijkse arbeidsduur gemiddeld moet worden nageleefd."},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"arbeidswet van 16 maart 1971, zijn aangestelde of zijn lasthebber die, in overtreding met de wet van 8 april 1965"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-9fbbfac2e3d19a669c82167e","quote":"§ 1. Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;"},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"ondertekend bericht dat de datum van inwerkingtreding van de aangeduide uurregeling vermeldt, alsmede de\nperiode tijdens welke ze van toepassing is, via aanplakking in de lokalen van de onderneming ten minste zeven\ndagen op voorhand op een zichtbare en toegankelijke plaats;"},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is."},{"id":"e22","sourceId":"social-penal-code-2010","passageId":"p-9fbbfac2e3d19a669c82167e","quote":"ondertekend bericht dat de datum van inwerkingtreding vermeldt van de wijziging van het regime waarop het\nbetrekking heeft, via aanplakking in de lokalen van de onderneming ten minste vierentwintig uur op voorhand en\nop een zichtbare en toegankelijke plaats."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e24","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"§ 2: an employer applying flexible working time under article 20bis of the Labour Act of 16 March 1971, its appointee or agent. § 1 (see conditions): any employer, its appointee or agent.","evidenceIds":["e1","e16","e17"]},"action":{"text":"Is punished with a level 2 sanction for not informing the workers concerned, by a dated and signed notice that states the date on which the indicated schedule takes effect and the period during which it applies, posted in a visible and accessible place in the company premises at least seven days in advance, that the normal schedule is replaced by another schedule from the work rules, not keeping it posted while it applies, or not keeping the notice until six months after the end of the period over which the average weekly working time must be respected (the reference period); this is not the same anchor as the period during which the alternative schedule applies.","evidenceIds":["e1","e2","e3","e4","e5","e6","e14","e20"]},"conditions":[{"text":"§ 1 concerns the notice of article 14 of the Work Rules Act and applies to any employer, its appointee or agent: a temporary change of the work-rules provisions on the start and end of the ordinary working day and the rest periods, following a derogation from the general working-time regime, must be announced to the workers concerned by a dated and signed notice that states the date on which the change takes effect, posted in a visible and accessible place in the premises at least twenty-four hours in advance.","evidenceIds":["e7","e8","e11","e12","e17","e22"]},{"text":"The underlying duty of § 2 is article 14bis of the Work Rules Act of 8 April 1965: the replacement of the normal schedule is brought to the workers' knowledge by a dated and signed notice that states the date on which the indicated schedule takes effect and the period during which it applies, posted in the premises of the establishment at least seven days in advance; the notice stays posted as long as the alternative schedule applies, and it is kept until six months after the end of the period over which the average weekly working time must be respected. The Act as saved (updated to 1 June 2026) names posting in the premises and no electronic alternative for these two notices.","evidenceIds":["e9","e10","e13","e15","e21"]}],"timing":[{"text":"The notice under § 2 and article 14bis is kept until six months after the end of the reference period over which the average weekly working time must be respected. Under article 20bis, § 1, first paragraph, 1°, of the Labour Act of 16 March 1971 (wording in force from 1 February 2017 according to the Justel footnote) that reference period is one calendar year unless another period of twelve consecutive months is set, and neither the work rules nor a collective agreement may derogate from it.","evidenceIds":["e6","e14","e15","e18","e19"]}],"limitations":["Research package rq-5f2b923cf8b5cbb4fcfd3d0d97cebc80 (p-bcb6faac0c1685fa6c54b2fb). Context passages outside the package: p-9fbbfac2e3d19a669c82167e.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","9 December 2026 follow-up: articles 14 and 14bis of the Work Rules Act were read in the saved text (work-rules-act-1965): both notices must be posted in the premises, so an electronic notice in Flie does not replace posting under the text as it stands. Passage p-9fbbfac2 is cited as context outside the package. Flie relevance: planning screens may show schedule changes; the posting duty and the retention of the notice until six months after the end of the period over which the average weekly working time must be respected remain with the employer.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","LR5 improvement 2026-12-11: the retention deadline of § 2, 3° and of article 14bis, fourth paragraph, is now anchored, as quoted, to the end of the period over which the average weekly working time must be respected (it had read as the end of the period during which the schedule applies); the actor now names the appointee or agent and records that § 1 applies to any employer. Neither article states the length of that reference period (see the 2026-12-12 improvement).","LR5 improvement 2026-12-12: article 20bis of the Labour Act of 16 March 1971 (labour-act-1971, p-3187d811727ce7eb439c21fa) was read; a timing entry now records that the reference period is one calendar year unless another period of twelve consecutive months is set, with no derogation by work rules or collective agreement, so the notice is kept until six months after the end of that calendar year or twelve-month period.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e23","e18","e24"],"note":"Latest start among the parts: the reference period in art. 20bis Labour Act, quoted for the keeping of the notice, stands in the wording from 1 February 2017. Art. 202 Social Penal Code shows no amendment and is in force since 1 July 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33

- inputSha256: `370e8b36d9752555c17dd967a0f57448e4df240b7ad80b1e7d617cb5a45ec699`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-bfd51b3244a2340e25fa920d (cited), social-penal-code-2010/p-bb8d0a8245be14c27905fe4f (cited), social-penal-code-2010/p-bf8dce8d3ca3b65ff3993dc3 (cited), social-penal-code-2010/p-d09310e450ba4290581a0568 (cited), social-penal-code-2010/p-e4c41570ac6046f041091d11 (context), social-penal-code-2010/p-45b78460adf13790589b5532 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c5a0e00693e5bd052c361646 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-abe38a8be61fbd4d86700f45 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-6491765f99fa656867a79d08 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-0bdfc74aed8a9ef8bb04e6e2 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-67d14e3c31b3838ca624d8df (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-22000d71dc37426c25c9a543 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-9a37c3ad6bc7fee83cbf3104 (context), various-labour-provisions-act-2018-01-15/p-1553893e052bafe2ceb0a38a (context), various-labour-provisions-act-2018-01-15/p-5ef6258063525e675a39eb8c (cited), various-labour-provisions-act-2018-01-15/p-92b8b930523e52df4f1b5468 (cited), various-labour-provisions-act-2018-01-15/p-210297ba3d8d164ce2471116 (context), economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (context), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (cited), economic-law-code-2013/p-de7349e7f22560d539a160b3 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (context), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (cited), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context), various-labour-provisions-act-2018-01-15/p-9a029ace051d70c3c019f13d (context), various-labour-provisions-act-2018-01-15/p-4255500b644771ffd650879f (cited), various-labour-provisions-act-2018-01-15/p-c51cc8784af1cfa7271db4f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33","kind":"obligation","title":"Social Penal Code, article 201 § 2: missing mandatory items in the work rules (level 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-bb8d0a8245be14c27905fe4f","quote":"§ 2. Met een sanctie van niveau 1 wordt bestraft, de werkgever die, in overtreding met de wet van 8 april1965"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-bb8d0a8245be14c27905fe4f","quote":"1° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-bb8d0a8245be14c27905fe4f","quote":"[4 1°/1 De door de voormelde wet van 8 april 1965 opgelegde vermeldingen in verband met de wijze, het tijdstip"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-bb8d0a8245be14c27905fe4f","quote":"2° [3 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-bb8d0a8245be14c27905fe4f","quote":"3° de duur van de jaarlijkse vakantie evenals de nadere regels voor toekenning van deze vakantie of de"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-bb8d0a8245be14c27905fe4f","quote":"4° de data van de feestdagen;"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-bb8d0a8245be14c27905fe4f","quote":"5° de data van de jaarlijkse collectieve vakantie;"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-bf8dce8d3ca3b65ff3993dc3","quote":"10° het adres van de inspectiediensten waar de ambtenaren en beambten, belast met het toezicht op de"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-bf8dce8d3ca3b65ff3993dc3","quote":"12° [2 de identiteit van de persoon die verantwoordelijk is, met toepassing van de wettelijke bepalingen"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-bf8dce8d3ca3b65ff3993dc3","quote":"14° de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt.]3"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-d09310e450ba4290581a0568","quote":"(2)<W 2018-01-15/02, art. 23, 026; Inwerkingtreding : onbepaald>"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-bfd51b3244a2340e25fa920d","quote":"onderbreking van de arbeid [5 f betreffende het kader van de gewone arbeidstijd bestaande uit de dagen van de"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-d09310e450ba4290581a0568","quote":"(5)<W 2026-05-18/09, art. 12, 074; Inwerkingtreding : 01-06-2026>"},{"id":"e14","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-abe38a8be61fbd4d86700f45","quote":"Dossiernummer: 2026-05-18/09"},{"id":"e15","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-67d14e3c31b3838ca624d8df","quote":"wordt de bepaling onder 1"},{"id":"e16","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-67d14e3c31b3838ca624d8df","quote":"aangevuld met de woorden \"of betreffende het kader van de gewone arbeidstijd bestaande uit de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld, het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld, de minimale en maximale dagelijkse arbeidsduur, en de normale en de maximale wekelijkse arbeidsduur\"."},{"id":"e17","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-22000d71dc37426c25c9a543","quote":"Art. 13. Dit hoofdstuk treedt in werking op 1 juni 2026."},{"id":"e18","sourceId":"various-labour-provisions-act-2018-01-15","passageId":"p-5ef6258063525e675a39eb8c","quote":"wordt de bepaling onder 12"},{"id":"e19","sourceId":"various-labour-provisions-act-2018-01-15","passageId":"p-5ef6258063525e675a39eb8c","quote":"\"12"},{"id":"e20","sourceId":"various-labour-provisions-act-2018-01-15","passageId":"p-92b8b930523e52df4f1b5468","quote":"Art. 24. Dit hoofdstuk treedt in werking op dezelfde datum als die bepaald door de Koning voor de inwerkingtreding van artikel XII.25, "},{"id":"e21","sourceId":"various-labour-provisions-act-2018-01-15","passageId":"p-92b8b930523e52df4f1b5468","quote":"derde lid, van het Wetboek van economisch recht."},{"id":"e22","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een verplichting tot het bewaren van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde elektronische archiveringsdienst, als de gebruiker van de dienst opteert voor de elektronische weg.]2"},{"id":"e23","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"(2)<W 2016-07-21/40, art. 7, 037; Inwerkingtreding : onbepaald (KB 2016-09-14/06, art. 1)>"},{"id":"e24","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen"},{"id":"e25","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"<W 2007-06-03/81, art. 24, 020; Inwerkingtreding : 02-08-2007>"},{"id":"e26","sourceId":"various-labour-provisions-act-2018-01-15","passageId":"p-4255500b644771ffd650879f","quote":"wordt de bepaling onder 17"},{"id":"e27","sourceId":"social-penal-code-2010","passageId":"p-d09310e450ba4290581a0568","quote":"(4)<W 2024-05-15/19, art. 107, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 1 sanction for work rules that do not contain mandatory items under the Act of 8 April 1965, including the ways work is measured and checked to determine pay, the termination procedure, the duration and rules of annual holiday, public holiday dates, collective holiday dates and the address of the inspection services.","evidenceIds":["e1","e2","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Item 1°/1 covers the statements required on the manner, time and place of wage payment (partly quoted); item 14° the social-security institution receiving contributions.","evidenceIds":["e3","e10"]},{"text":"The amendment of footnote (5) (Act of 18 May 2026, Justel 2026-05-18/09, art. 12, in force 1 June 2026) does not touch § 2: its marker stands in § 1, 1°, which now also covers the statements on the framework of ordinary working time (days of the week and daily time span in which work can be scheduled, minimum and maximum daily and normal and maximum weekly working time). § 1 is outside this proposition. The amending Act itself was read: its article 12 adds these words to § 1, 1° only (they begin with \"of\", so the stray \"f\" in the extracted Code stands for \"of\"), and its article 13 sets 1 June 2026 for the chapter amending the Code.","evidenceIds":["e12","e13","e14","e15","e16","e17"]},{"text":"Item 12° (identity of the person responsible for storing electronically signed employment contracts and electronically sent documents, and for the worker's access to them) is printed in the consolidated Code in the wording substituted by article 23 of the Act of 15 January 2018. That substitution is not yet in force: article 24 of that Act makes its chapter enter into force on the date the King sets for article XII.25, § 5, third paragraph, of the Code of Economic Law (the duty to use a qualified electronic archiving service where a text expressly requires keeping documents and the user opts for the electronic way), which the saved consolidated Code of Economic Law still shows as undetermined; the Justel footnote gives article 23 an undetermined entry into force. Because article 23 replaces an existing item 12°, the earlier wording of item 12° stays in force until then, so omitting the item it covers remains punishable under § 2. That earlier wording is not shown in the saved consolidation and was not read; it presumably corresponds to article 6, § 1, 17°, of the Work Rules Act in its wording in force since 2 August 2007 (identity of the provider of an electronic archiving service responsible under Title III of the Act of 3 June 2007 for storing e-signed contracts and electronically sent documents, and how the worker's access is guaranteed), whose replacement by article 20 of the Act of 15 January 2018 waits for the same date. Under either wording the item concerns employers that use electronic signature or electronic sending and storage of employment documents under those provisions; whether it requires anything from an employer that does not was not established.","evidenceIds":["e9","e11","e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"limitations":["Research package rq-5f2b923cf8b5cbb4fcfd3d0d97cebc80 (p-bb8d0a8245be14c27905fe4f). Context passages outside the package: p-bf8dce8d3ca3b65ff3993dc3, p-d09310e450ba4290581a0568.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","9 December 2026, archived texts: the Act of 18 May 2026 amending the voluntary-overtime rules and the Social Penal Code (voluntary-overtime-social-penal-code-act-2026-05-18, Justel 2026-05-18/09) was read: its article 12 changes only § 1, 1° of article 201 and its article 13 gives 1 June 2026, as footnote (5) says. Justel's header for that Act shows 11 June 2026 as its general entry into force; that does not concern article 12. The Act of 15 January 2018 (various-labour-provisions-act-2018-01-15, arts. 23 and 24) was read: item 12° waits for a date the King sets for article XII.25, § 5, third paragraph, of the Code of Economic Law, which the saved economic-law-code-2013 still shows as undetermined. Whether a royal decree setting that date has been published since the saved consolidations was not established. Flie relevance: if a company measures work through Flie time registration, its work rules may need to describe that method (item 1°); Flie can provide a neutral description but does not draft work rules.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: item 12° moved from exceptions to conditions. The earlier record treated it as an exception that is not in force; article 23 of the Act of 15 January 2018 replaces an existing item 12°, so only the new wording waits for its entry into force and the earlier wording still applies. The earlier Code wording was not read; Work Rules Act article 6, § 1, 17° (2007 wording, still shown as in force) and article 20 of the Act of 15 January 2018 were read for context."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e3","e27"],"note":"Latest start among the items of art. 201, § 2 in force: item 1°/1 was added by the Act of 15 May 2024, art. 107, in force on 1 July 2024. The other items are older. The amendment of 1 June 2026 concerns § 1 only, and the replacement of item 12° by the Act of 15 January 2018 is not in force; the record says both."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b09051b-99e8-4eef-9626-773bec983aac

- inputSha256: `68c7cb2577f0ba3a8fbd8d99a33324944412b7c9b27ab43365d8a4ef53574a2a`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-62f5b1b07e136da829f175aa (context), social-security-act-1969/p-c17d9b1881032ca4403351b9 (cited), social-security-act-1969/p-810194da1ba63880aac46468 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b09051b-99e8-4eef-9626-773bec983aac","kind":"prohibition","title":"Only parties that can be jointly liable may consult the RSZ withholding databases, and must be able to justify each consultation (art. 12, § 4, future law)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor priv"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"(3)<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."}],"actor":{"text":"Legal or natural persons that can be held jointly liable under the Act (principals and contractors).","evidenceIds":["e1"]},"action":{"text":"May consult the RSZ databases only for an undertaking with which they have concluded or consider concluding a contract for works, and must be able to justify each consultation under data-protection law and for the stated purposes.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Each consulting undertaking is responsible (controller) for the processing it performs at each consultation.","evidenceIds":["e3"]}],"exceptions":[{"text":"A natural person who has works carried out, or considers doing so, exclusively for private purposes cannot consult the databases.","evidenceIds":["e4"]}],"timing":[{"text":"Justel records entry into force on 1 January 2027 (Act of 15 May 2024, art. 202).","evidenceIds":["e5"]},{"text":"Law: art. 202 of the Act of 15 May 2024 is in chapter 12, section 2 of that Act, which enters into force on a date set by the King by decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204).","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Future-law ('toekomstig recht') version. Art. 204 of the Act of 15 May 2024 (subcontracting-act-2024-05-15) lets the King set an earlier date for its chapter 12, at the latest 1 January 2027; no such decree was found in the archive.","The King may add specific consultation conditions and a usage policy applies; neither was read.","LR5 improvement 2026-12-11: the 'at the latest 1 January 2027' rule now cites the archived art. 204 of the Act of 15 May 2024 instead of project notes."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5","e6"],"note":"Future rule on 24 December 2026. Justel shows 1 January 2027 for art. 12, § 4 of the Act of 27 June 1969, inserted by art. 202 of the Act of 15 May 2024. Art. 204 of that Act lets the King set an earlier date, with 1 January 2027 as the latest; no such decree was found in the archive."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3dcb2224-a729-4056-852f-fdc1c60917f0

- inputSha256: `b8eda77badf3d3a8c5d6d01b37a5758d2ef3ede895c75f92366beeeb8741b579`
- dependencyDigests: `{"lk-7368c528-355c-4fa9-8f98-f4a73e8753d5": "ebf64bc2cc1fc1585572f8d13b910b23471ea70c18da625eca60f562ab96fa68", "lk-9f3491da-311e-4b14-8f67-4bf316ce87b3": "c9832ea0b1dbf0d5ff904b2b2fbd3cd2fb5476e5633596e95df5b4bf447cbd3d", "lk-d82a33bc-7b72-448f-a085-2f9567c19907": "43fe1c32267b7ebc57615b87de4f724c214dc092da391161c8c9f9a18298ce35"}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (cited), social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (context), royal-decree-2007-12-27/p-50922e6c6af405d324353960 (context), royal-decree-2007-12-27/p-6f180d02a8a4d740c76cd78a (cited), royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-2007-12-27-gazette/p-4c965ae89185548123f35deb (context), royal-decree-2007-12-27-gazette/p-7092b0b16fc1422e3b900667 (cited), royal-decree-2007-12-27-gazette/p-022b0220d004bc4ce915502a (context), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), rsz-catena-chain-declaration-faq/p-b6db50a680cb8d09b84670a7 (context), rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (cited), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3dcb2224-a729-4056-852f-fdc1c60917f0","kind":"financial","title":"5% of the works not declared to RSZ, excl. VAT, owed by a contractor (or person treated as such) that does not comply with art. 30bis, § 7, first paragraph (art. 30bis, § 8, first paragraph), reduced by what its subcontractor actually paid","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"die zich niet schikt naar de verplichtingen van "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-af1069c8c6ad47cdba6ebd46","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten"},{"id":"e8","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"van die wet toegepaste som kan tot 50 pct. worden"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"kan worden verminderd of vrijstelling van betaling kan worden verleend"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing"},{"id":"e11","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut"},{"id":"e12","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"être diminuée de 50 p.c. lorsque le non-respect de l’obligation de"},{"id":"e13","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"lager is dan 30.000,00 EUR"},{"id":"e14","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-af1069c8c6ad47cdba6ebd46","quote":"geldt niet voor onderhouds- en/of reinigingsactiviteiten."},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever"},{"id":"e19","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren."},{"id":"e20","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969"},{"id":"e21","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>"},{"id":"e22","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>"}],"actor":{"text":"The contractor, or the person treated as such, that does not comply with the obligations of art. 30bis, § 7, first paragraph (declaration of the works to RSZ).","evidenceIds":["e1"]},"action":{"text":"Owes RSZ a sum equal to 5% of the total amount of the works, excluding VAT, that were not declared to RSZ.","evidenceIds":["e2"]},"conditions":[{"text":"The sum claimed from the contractor is reduced by the amount actually paid to RSZ by the subcontractor under the second paragraph of § 8 (the subcontractor's own sum, held in lk-7368c528-355c-4fa9-8f98-f4a73e8753d5).","evidenceIds":["e3"]}],"exceptions":[{"text":"Relief: the King may set the conditions under which the sum owed under § 8 is reduced or waived (§ 9, fourth paragraph), and under royal decree of 27 December 2007 art. 29 RSZ may waive the sum where justified force majeure made timely compliance impossible, or for a first offence without a related infringement of social legislation, and may reduce it where the non-compliance is exceptional and the other obligations are met. The extent of that reduction is read differently: the French text says the sum 'peut être diminuée de 50 p.c.' (reduced by 50%); the Dutch 'kan tot 50 pct. worden verminderd' can be read either as 'to 50%' (the same amount as the French) or as 'by up to 50%' (a range). Both language versions are authentic and the texts do not settle which; the relief is a discretionary RSZ decision that Flie does not compute, so no behaviour depends on it (documentation only). An appeal against the decision must be brought within three months of its notification, on pain of forfeiture. The relief is in lk-d82a33bc-7b72-448f-a085-2f9567c19907.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"No sum is owed where § 7 does not apply: contractors without a subcontractor for works below EUR 30,000.00 excluding VAT, and contractors with one single subcontractor for works below EUR 5,000.00 excluding VAT (royal decree art. 31), except the works of § 1, 1°, b) that require a prior safety notice under the Act of 4 August 1996 (§ 9, third paragraph): the thresholds do not apply to those works, which are declared whatever their amount. Once art. 49 of the Programme Act of 26 December 2022 is in force, the archived future-law text of § 9 also makes the limitation inapplicable to maintenance and/or cleaning activities; its in-force date is not determined in the archive and is unknown here.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Art. 30bis, § 10: the article does not apply to a natural-person client who has the works carried out exclusively for private purposes. On its wording this exempts the client, not the contractor. RSZ's FAQ on the declaration of works (INSTRUCTION, not law) says that the contractor must also declare works ordered by such a client and must indicate in the declaration that the client is a natural person acting for private purposes. On that reading the § 8 sum can also be owed for such works when they are not declared, unless art. 31 of the royal decree exempts them.","evidenceIds":["e18","e19","e20"]}],"quantities":[{"text":"5% of the total amount of the undeclared works excluding VAT. The future-law version repeats this.","evidenceIds":["e2","e4"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1. The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","The extent of the reduction under royal decree art. 29 is read differently in the two language versions (French 'peut être diminuée de 50 p.c.'; Dutch 'kan tot 50 pct. worden verminderd'): reduction by 50%, or by up to 50%. The texts read do not settle which; lk-d47495fe-b508-4f65-9416-4c7abe7e7631 reads it as a reduction by 50%, and the consolidated text archived for lk-d82a33bc-7b72-448f-a085-2f9567c19907 is Dutch only. The decision is RSZ's and Flie computes none, so this changes no behaviour.","Art. 30bis, § 10 (the article does not apply to a natural-person client who has the works carried out exclusively for private purposes) names only that client. That the contractor's § 7 duty remains for such works is RSZ's stated position (rsz-catena-chain-declaration-faq, guidance); no archived legal text or judgment says so expressly, and the FAQ does not mention the § 8 sum or the subcontractor's duty.","LR5 improvement 2026-12-10: split from lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1 (the record combined the contractor's and the subcontractor's sums, which have different actors, breaches and bases). This record holds the contractor's sum of § 8, first paragraph; the subcontractor's sum of § 8, second paragraph is in lk-7368c528-355c-4fa9-8f98-f4a73e8753d5. The two are linked by the deduction clause in the conditions. The exception for the works requiring a prior safety notice, the future-law maintenance and cleaning sentence and the appeal wording were reviewed in the same round.","The thresholds of royal decree art. 31 are written for contractors and § 7 as a whole; whether art. 31 covers persons treated as contractors is not stated in the text read."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1","evidenceIds":["e1","e2"],"note":"Atomic successor for the contractor's sum of art. 30bis, § 8, first paragraph (5% of the works not declared to RSZ, reduced by the subcontractor's payment)."},{"type":"DEPENDS_ON","target":"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3","evidenceIds":["e1"],"note":"The contractor's sum is owed for failing to comply with § 7, first paragraph, which is held in lk-9f3491da-311e-4b14-8f67-4bf316ce87b3."},{"type":"DEPENDS_ON","target":"lk-7368c528-355c-4fa9-8f98-f4a73e8753d5","evidenceIds":["e3"],"note":"The sum claimed from the contractor is reduced by what the subcontractor actually paid under § 8, second paragraph (the subcontractor's sum, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)."},{"type":"DEPENDS_ON","target":"lk-d82a33bc-7b72-448f-a085-2f9567c19907","evidenceIds":["e5","e8","e9"],"note":"The amount owed can be waived or reduced by RSZ under royal decree of 27 December 2007 art. 29 (lk-d82a33bc-7b72-448f-a085-2f9567c19907); read the two records together."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e1","e2","e21","e22"],"note":"Latest start among the parts of art. 30bis of the Act of 27 June 1969 used here: the present definition in § 7 of persons treated as the contractor, amended with effect from 1 April 2022 (Justel marker 14). The 5% sum of § 8, first paragraph is older and carries no marker; the thresholds of art. 31 of the royal decree of 27 December 2007 date from 1 January 2014 and the appeal term of § 9 from 1 September 2015. For ordinary contractors the rule therefore applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version of art. 30bis with an end to the § 9 limitations for maintenance and cleaning activities on an undetermined date, and changes from 1 January 2027; § 8 keeps the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-5dc70d0b-7a98-4442-bf97-f7b7f9cc8784

- inputSha256: `37c80db907906cd3949ead30558e12a5615c2fec7c4735903bdd249af7fbf66f`
- dependencyDigests: `{"lk-9631fe56-5fad-4ded-a28e-4db3142ba139": "4920ae56fdfa7c35129e9e7a0ec16545de88663be0bfcd0f50b402014f205bd6"}`
- passages: social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (cited), social-security-act-1969/p-810194da1ba63880aac46468 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dc70d0b-7a98-4442-bf97-f7b7f9cc8784","kind":"obligation","title":"RSZ databases let principals and contractors check whether invoice withholding is required; debt certificate limits the withholding (art. 12, § 2)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"stelt de voornoemde Rijksdienst gegevensbanken ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"(3)<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>"},{"id":"e9","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>"}],"actor":{"text":"RSZ, for principals or contractors that may be held jointly liable under the Act or its implementing decrees.","evidenceIds":["e1","e4"]},"action":{"text":"Makes databases available that allow the principal or contractor to check whether it must withhold on invoices presented by its co-contractor.","evidenceIds":["e1"]},"conditions":[{"text":"For each type of joint liability the King may set an invoice amount from which the invoice must be accompanied by a certificate of the co-contractor's debt, limiting the withholding to that amount.","evidenceIds":["e2"]},{"text":"The databases have evidential force for the laws the King lists.","evidenceIds":["e3"]},{"text":"What the databases show: debts for which the debtor obtained a payment plan from RSZ or a subsistence-security fund without court procedure or enforcement order, or by a final court decision, and proves the instalments are strictly respected, are not taken into account to decide whether debts exist (art. 12, § 3, second paragraph; lk-9631fe56-5fad-4ded-a28e-4db3142ba139).","evidenceIds":["e5"]}],"timing":[{"text":"The certificate reflects the debt on the day it is created; the King sets its period of validity.","evidenceIds":["e2"]},{"text":"Future law: art. 202 of the Act of 15 May 2024 (chapter 12, in force on a date set by royal decree and at the latest 1 January 2027, art. 204; Justel footnote (3) gives 1 January 2027) names RSZ as controller of the databases and inserts art. 12, § 4: only persons who can be held jointly liable under the Act may consult them, about an undertaking with which they have concluded or consider concluding a works contract; each consulting undertaking is controller of its own consultation and must be able to justify it under data-protection law; use is subject to the databases' usage policy; the consulting undertaking gets a login and its connection data are kept five years; a natural person having works done exclusively for private purposes may not consult. Detailed in lk-2b09051b-99e8-4eef-9626-773bec983aac, lk-1003630e-be6b-4083-b403-bde12e3a647f and lk-0779cf71-3265-4015-9623-866e26f582de.","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","The future-law version (passage p-c17d9b1881032ca4403351b9, in force at the latest 1 January 2027) keeps this paragraph, adds that RSZ is the controller of the databases and inserts a new § 4 restricting, justifying and logging consultation (see timing; lk-2b09051b-99e8-4eef-9626-773bec983aac, lk-1003630e-be6b-4083-b403-bde12e3a647f, lk-0779cf71-3265-4015-9623-866e26f582de); check which version applies on the date concerned.","LR5 improvement 2026-12-12: the future-law limitation said only that RSZ becomes controller; the future art. 12, § 4 (Act of 15 May 2024, arts. 202 and 204) also restricts consultation to persons who can be held jointly liable, makes each consulting undertaking controller and accountable for its consultation, and logs connection data for five years; added as a timing claim with evidence, and the limitation reworded. Added the payment-plan exclusion of art. 12, § 3, second paragraph as a condition with a DEPENDS_ON edge to lk-9631fe56-5fad-4ded-a28e-4db3142ba139. The databases' usage policy and any royal decree setting consultation conditions were not read."],"relationships":[{"type":"DEPENDS_ON","target":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139","evidenceIds":["e5"],"note":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139 records the art. 12, § 3, second paragraph exclusion that decides which debts the databases made available under § 2 take into account."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e5","e10","e11"],"note":"Start of the latest amended part of art. 12 of the Act of 27 June 1969 used here: the payment-plan rule of § 3, second paragraph, which also covers enforcement orders since 1 January 2017 (Justel marker 2). The databases and the debt certificate of § 2 apply since 1 July 2012 (marker 1)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text for the databases and the certificate. From 1 January 2027 § 2 also names RSZ as controller and a new § 4 limits who may consult the databases (see timing); the rest of § 2 and § 3 keeps the same wording."},"verifiedOn":"2026-12-24"}}
```

## lk-7368c528-355c-4fa9-8f98-f4a73e8753d5

- inputSha256: `ebf64bc2cc1fc1585572f8d13b910b23471ea70c18da625eca60f562ab96fa68`
- dependencyDigests: `{"lk-d82a33bc-7b72-448f-a085-2f9567c19907": "43fe1c32267b7ebc57615b87de4f724c214dc092da391161c8c9f9a18298ce35", "lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04": "da11067c9cc5d4edb9b0e8f22d9bbec3f7d7a380877b93c32d684aa5735ff5a2"}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), royal-decree-2007-12-27/p-50922e6c6af405d324353960 (context), royal-decree-2007-12-27/p-6f180d02a8a4d740c76cd78a (cited), royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-2007-12-27-gazette/p-4c965ae89185548123f35deb (context), royal-decree-2007-12-27-gazette/p-7092b0b16fc1422e3b900667 (cited), royal-decree-2007-12-27-gazette/p-022b0220d004bc4ce915502a (context), rsz-catena-chain-declaration-faq/p-b6db50a680cb8d09b84670a7 (context), rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (cited), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7368c528-355c-4fa9-8f98-f4a73e8753d5","kind":"financial","title":"5% of the total amount, excl. VAT, of the works it entrusted to its subcontractor or subcontractors, owed by a subcontractor that does not comply with art. 30bis, § 7, second paragraph (art. 30bis, § 8, second paragraph)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De onderaannemer die zich niet schikt naar de bepalingen van "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers."},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"van die wet toegepaste som kan tot 50 pct. worden"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"kan worden verminderd of vrijstelling van betaling kan worden verleend"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut"},{"id":"e10","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"être diminuée de 50 p.c. lorsque le non-respect de l’obligation de"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever"},{"id":"e12","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren."},{"id":"e13","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969"},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>"}],"actor":{"text":"The subcontractor that does not comply with the provisions of art. 30bis, § 7, second paragraph (duty to inform the contractor beforehand).","evidenceIds":["e1"]},"action":{"text":"Owes RSZ a sum equal to 5% of the total amount of the works, excluding VAT, that it has entrusted to its subcontractor or subcontractors.","evidenceIds":["e2"]},"exceptions":[{"text":"Relief: the King may set the conditions under which the sum owed under § 8 is reduced or waived (§ 9, fourth paragraph), and under royal decree of 27 December 2007 art. 29 RSZ may waive the sum where justified force majeure made timely compliance impossible, or for a first offence without a related infringement of social legislation, and may reduce it where the non-compliance is exceptional and the other obligations are met. The extent of that reduction is read differently: the French text says the sum 'peut être diminuée de 50 p.c.' (reduced by 50%); the Dutch 'kan tot 50 pct. worden verminderd' can be read either as 'to 50%' (the same amount as the French) or as 'by up to 50%' (a range). Both language versions are authentic and the texts do not settle which; the relief is a discretionary RSZ decision that Flie does not compute, so no behaviour depends on it (documentation only). An appeal against the decision must be brought within three months of its notification, on pain of forfeiture. The relief is in lk-d82a33bc-7b72-448f-a085-2f9567c19907.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"Art. 30bis, § 10: the article does not apply to a natural-person client who has the works carried out exclusively for private purposes. On its wording this exempts the client, not the contractor or the subcontractor. RSZ's FAQ on the declaration of works (INSTRUCTION, not law) says that the contractor must also declare works ordered by such a client; it does not mention the subcontractor's duty to inform the contractor (§ 7, second paragraph) or the § 8 sum. Whether the subcontractor's sum can be owed for such works is therefore not expressly settled by the texts read.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"5% of the total amount, excluding VAT, of the works the subcontractor entrusted to its own subcontractor(s); the base is all those works, not only the undeclared ones.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1. The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","The extent of the reduction under royal decree art. 29 is read differently in the two language versions (French 'peut être diminuée de 50 p.c.'; Dutch 'kan tot 50 pct. worden verminderd'): reduction by 50%, or by up to 50%. The texts read do not settle which; lk-d47495fe-b508-4f65-9416-4c7abe7e7631 reads it as a reduction by 50%, and the consolidated text archived for lk-d82a33bc-7b72-448f-a085-2f9567c19907 is Dutch only. The decision is RSZ's and Flie computes none, so this changes no behaviour.","Art. 30bis, § 10 (the article does not apply to a natural-person client who has the works carried out exclusively for private purposes) names only that client. That the contractor's § 7 duty remains for such works is RSZ's stated position (rsz-catena-chain-declaration-faq, guidance); no archived legal text or judgment says so expressly, and the FAQ does not mention the § 8 sum or the subcontractor's duty.","LR5 improvement 2026-12-10: split from lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1. This record holds the subcontractor's sum of § 8, second paragraph; the contractor's sum of § 8, first paragraph, which is reduced by what this subcontractor actually paid, is in lk-3dcb2224-a729-4056-852f-fdc1c60917f0. The subcontractor's breach is of § 7, second paragraph (duty to inform the contractor beforehand), not of the declaration to RSZ, which is the contractor's; its text is held in lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04.","Whether the thresholds of royal decree art. 31 (which speak of contractors and § 7) relieve a subcontractor of the § 7, second paragraph duty, and so of this sum, is not stated in the text read and is left unknown; they are not recorded as an exception here.","LR5 improvement 2026-12-10: the title said '5% of all works entrusted to its subcontractors'. Art. 30bis, § 8, second paragraph (e2, p-d256381376ae461ceb970f84) speaks of 'het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers' and has no 'all', which could be read as every subcontract of the undertaking; the title now keeps the law's wording. The quantities note that the text does not limit the base to undeclared works is unchanged."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1","evidenceIds":["e1","e2"],"note":"Atomic successor for the subcontractor's sum of art. 30bis, § 8, second paragraph (5% of the works it entrusted to its subcontractors)."},{"type":"DEPENDS_ON","target":"lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04","evidenceIds":["e1"],"note":"The subcontractor's sum is owed for failing to comply with § 7, second paragraph, which is held in lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04."},{"type":"DEPENDS_ON","target":"lk-d82a33bc-7b72-448f-a085-2f9567c19907","evidenceIds":["e3","e6","e7"],"note":"The amount owed can be waived or reduced by RSZ under royal decree of 27 December 2007 art. 29 (lk-d82a33bc-7b72-448f-a085-2f9567c19907); read the two records together."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-09-01","evidenceIds":["e1","e2","e8","e14"],"note":"Latest start among the parts used here: the three-month appeal term in art. 30bis, § 9 of the Act of 27 June 1969 applies since 1 September 2015 (Justel marker 9; Justel also refers to art. 9 of the Act of 20 July 2015, which was not read). The 5% sum of § 8, second paragraph is older and carries no marker; the relief rule in art. 29 of the royal decree of 27 December 2007 was last changed on 1 September 2013."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-78ea0afe-fcec-4587-8031-63462a9dc683

- inputSha256: `ff4a7d7f7d830083ad58253834c8682c4ca89346a34ecf0566d29eeece904894`
- dependencyDigests: `{"lk-9631fe56-5fad-4ded-a28e-4db3142ba139": "4920ae56fdfa7c35129e9e7a0ec16545de88663be0bfcd0f50b402014f205bd6"}`
- passages: social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78ea0afe-fcec-4587-8031-63462a9dc683","kind":"definition","title":"Social Security Act of 27 June 1969, art. 30bis, § 3, seventh paragraph, and § 3/1: what own social debts are and when an employer is, or is not, regarded as a debtor towards RSZ or a subsistence-security fund","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"voor het bouwbedrijf (PC 124);"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK)"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"Employers.","evidenceIds":["e1","e2"]},"action":{"text":"Own social debts are the sums that may be owed to RSZ or to a subsistence-security fund (Act of 7 January 1958) in the capacity of employer. An employer that has not sent all required declarations up to those for the penultimate elapsed quarter is regarded as a debtor towards RSZ; one whose gross wage data for workers up to that quarter are not all available to the subsistence-security fund is regarded as a debtor towards that fund.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Sums claimed under joint liability also count as social debts in the situations of the fifth and sixth paragraphs of § 3 (see the record on the listing of a jointly liable party).","evidenceIds":["e3"]}],"exceptions":[{"text":"Not a debtor towards RSZ (§ 3/1, first paragraph): an employer that has sent RSZ all required declarations up to those for the penultimate elapsed quarter and owes not more than EUR 2,500 in contributions, increases, fixed fees, late interest or legal costs; an employer under the joint committee for construction (PC 124), by derogation from the EUR 2,500 test, that has paid the provisions of art. 34bis of the royal decree of 28 November 1969.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Not a debtor towards a subsistence-security fund (§ 3/1, second paragraph): an employer under PC 124 whose gross wage data for workers up to the penultimate elapsed quarter are all available to the PDOK and that owes not more than EUR 70 as contribution financing the loyalty and bad-weather stamps.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Payment plan (art. 12, § 3, second paragraph, of the same Act): for the RSZ databases of art. 12, § 2, debts under a payment plan obtained without court procedure or enforcement order, or by a final court decision, are not taken into account if the debtor proves that the instalments are strictly respected.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"EUR 2,500 towards RSZ (employers outside PC 124) and EUR 70 towards the fund (PC 124): the text says 'niet meer dan', so an amount equal to the threshold does not make the employer a debtor.","evidenceIds":["e6","e11"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Art. 12, § 3 states the payment-plan exclusion 'for the application of paragraph 2' (the databases); art. 30bis, § 3/1 does not repeat it, so whether it also governs a joint-liability assessment made outside the databases is not stated and stays unknown. The King may add further excluded cases; none were read.","Art. 26, §§ 1, 2 and 2/1 of the royal decree of 27 December 2007, which set the same thresholds, are repealed from 1 April 2019; only § 3, the list of components of own social debts, remains (lk-f838fc1a). lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db and lk-b62565af-c28c-4a48-b851-2e046f0a3d83 record the 2007 wording.","Split on 23 December 2026 from lk-779d3696-bfdc-4084-9c84-e2ecd192aafc; this record states only own social debts and who is regarded as a debtor (§ 3, seventh paragraph, and § 3/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-779d3696-bfdc-4084-9c84-e2ecd192aafc","evidenceIds":["e1"],"note":"Atomic successor: own social debts and who is regarded as a debtor (§ 3, seventh paragraph, and § 3/1)."},{"type":"DEPENDS_ON","target":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139","evidenceIds":["e1"],"note":"Art. 12, § 3, second paragraph: debts under a strictly respected payment plan are not taken into account for the withholding databases."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e2","e4","e6","e15"],"note":"Start of the present rules on who is, or is not, regarded as a debtor in art. 30bis, § 3, seventh paragraph and § 3/1 of the Act of 27 June 1969 (Justel marker 11, Act of 21 December 2018, art. 45). The definition of own social debts is older (marker 9, 1 September 2015), and so is the payment-plan rule of art. 12, § 3 (1 January 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-89fd86ba-7db0-45dc-901f-e6a6d189e857

- inputSha256: `ddd2c6b47aec1d4a59d9aaa775166b9bef862df7a1d02a43912d0a480b2406fa`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-424d09a327f43f5b968f6e03 (context), social-security-act-1969/p-847566d99cea4f6023123711 (cited), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), programme-act-2026-05-30-justel/p-795f3f2fbb20e59b5fbb2de6 (context), programme-act-2026-05-30-justel/p-fbb5d733abbba787d77ae308 (cited), programme-act-2026-05-30-justel/p-9f7f7193a9507192b582267c (cited), programme-act-2026-05-30-justel/p-548f459bf74b4fb541929638 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89fd86ba-7db0-45dc-901f-e6a6d189e857","kind":"financial","title":"Employer mandataries that breach their obligations owe the RSZ a fixed fee (Act of 27 June 1969, art. 30)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-847566d99cea4f6023123711","quote":"Onverminderd de bij artikel 28, § 1bis, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-847566d99cea4f6023123711","quote":"De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-847566d99cea4f6023123711","quote":"Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e4","sourceId":"programme-act-2026-05-30-justel","passageId":"p-fbb5d733abbba787d77ae308","quote":"In artikel 30, eerste lid, van dezelfde wet, vervangen bij de wet van 25 januari 1999 en gewijzigd bij de wet van 20 juli 2015, worden de woorden \"artikel 28, § 1bis\" vervangen door de woorden \"artikel 28, § 2\"."},{"id":"e5","sourceId":"programme-act-2026-05-30-justel","passageId":"p-9f7f7193a9507192b582267c","quote":"Dit hoofdstuk treedt in werking op 1 januari 2027"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-847566d99cea4f6023123711","quote":"(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>"}],"actor":{"text":"Mandataries of employers who do not meet the obligations of their mandate or the provisions of the decrees implementing the Act.","evidenceIds":["e1"]},"action":{"text":"Owe the RSZ a fixed fee; the King sets its amount and conditions of application by royal decree.","evidenceIds":["e1"]},"conditions":[{"text":"The fee is due without prejudice to the fixed fees of arts. 28, § 1bis, and 29 and to the contribution surcharges and late interest of art. 28, § 1, first paragraph.","evidenceIds":["e1"]}],"exceptions":[{"text":"The King also sets the conditions under which the RSZ may grant the mandatary remission or reduction of the fee.","evidenceIds":["e2"]}],"timing":[{"text":"An appeal against the decision of the RSZ on remission or reduction must be brought within three months of its notification, on pain of forfeiture.","evidenceIds":["e3"]},{"text":"From 1 January 2027 the reference to art. 28, § 1bis, becomes a reference to art. 28, § 2 (Programme Act of 30 May 2026, arts. 118 and 119); the rest of art. 30 does not change by that article.","evidenceIds":["e4","e5"]}],"limitations":["Read in the archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026) and in the archived Programme Act of 30 May 2026. Later amendments were not checked.","The royal decree that sets the amount and conditions of the fee for mandataries was not found in the archive, so the amount is UNKNOWN. The archived royal decree of 28 November 1969 contains only fees for employers as far as located.","The recognition and duties of social secretariats (arts. 27 and 27bis) are not covered. Software used by an employer does not make its supplier a mandatary.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-09-01","evidenceIds":["e3","e6"],"note":"Start of the latest amended part of art. 30 of the Act of 27 June 1969: the appeal term of three months and the reference to art. 29 (Justel marker 1; Justel also refers to art. 9 of the Act of 20 July 2015, which was not read). The fixed fee itself applies since 16 February 1999 and the King's power to grant remission since 1 January 2004."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. From 1 January 2027 only the reference to art. 28, § 1bis changes, to art. 28, § 2 (see timing)."},"verifiedOn":"2026-12-24"}}
```

## lk-bda29778-fa3e-451d-9818-d1842019ef25

- inputSha256: `e9fac0e21f452eab1b6d0be50a5f30680011c96703abf744c1f7b7674159bcab`
- dependencyDigests: `{"lk-09cb3e22-78db-480e-9f33-f036186dc344": "7fcf509286fab8536e80ae2c462558a5847ba78dc30fbc4582bc5725313111fd", "lk-125e7a3c-5b54-40f5-9177-6df828745f37": "43da37a503f60ad7bbc3796a6c1b981f3bc4b6f4bb017d9b84e4f2312e6db3c3"}`
- passages: social-security-act-1969/p-ce48f8bf9c2ce0e0b4b8a437 (context), social-security-act-1969/p-35f772e8f248f90b23f82edb (cited), social-security-act-1969/p-2b237185ca00571803517f4a (cited), social-security-act-1969/p-424d09a327f43f5b968f6e03 (context), social-security-principles-act-1981/p-f958dd1f1786a35799f0cf2f (context), social-security-principles-act-1981/p-b2cfedfe4385b85aac5c462e (cited), social-security-principles-act-1981/p-bd5f5165c1b500f2e87a06f7 (cited), social-security-principles-act-1981/p-b4a20e703a42984a6a269f31 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bda29778-fa3e-451d-9818-d1842019ef25","kind":"financial","title":"Late, incomplete or incorrect contribution declaration incurs a fee set by royal decree (art. 29)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-35f772e8f248f90b23f82edb","quote":"De werkgever (of de curator) die de aangifte, beoogd bij artikel 21, niet binnen de reglementaire termijnen doet geworden, of die een onvolledige of onjuiste verklaring laat geworden is aan de inningorganisme van de socialezekerheidsbijdragen een vergoeding verschuldigd"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-35f772e8f248f90b23f82edb","quote":"Het beroep tegen deze beslissing inzake kwijtschelding of vermindering van het inningsorganisme van de socialezekerheidsbijdragen dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-2b237185ca00571803517f4a","quote":"bij de artikelen 21, 21/1 en 21/2]2"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-2b237185ca00571803517f4a","quote":"(2)<W 2026-05-30/01, art. 117, 094; Inwerkingtreding : 01-01-2028>"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-35f772e8f248f90b23f82edb","quote":"De Koning bepaalt ook de voorwaarden waaronder de inningorganisme van de socialezekerheidsbijdragen aan de werkgever (of de curator) de kwijtschelding of de vermindering van de vergoeding beoogd in het eerste lid kan toekennen, voor zover de werkgever (of de curator) zich niet in een van de in artikel 38,"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-35f772e8f248f90b23f82edb","quote":"3octies, eerste lid, van de voornoemde wet van 29 juni 1981 beschreven situaties bevindt."},{"id":"e7","sourceId":"social-security-principles-act-1981","passageId":"p-b2cfedfe4385b85aac5c462e","quote":"1. de aangifte van sociale zekerheid werd vastgesteld of rechtgezet in toepassing van artikel 22 van de wet van 27 juni 1969"},{"id":"e8","sourceId":"social-security-principles-act-1981","passageId":"p-b2cfedfe4385b85aac5c462e","quote":"2. de onmiddellijke aangifte van tewerkstelling gebeurde voor"},{"id":"e9","sourceId":"social-security-principles-act-1981","passageId":"p-b2cfedfe4385b85aac5c462e","quote":"die geen onderdanen zijn van de Europese Economische Ruimte, die geen titularis zijn van een geldige verblijfsvergunning of van een arbeidsvergunning"},{"id":"e10","sourceId":"social-security-principles-act-1981","passageId":"p-b2cfedfe4385b85aac5c462e","quote":"werknemers tewerkstellen onder voorwaarden die strijdig zijn met de menselijke waardigheid"},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"5. de werkgever doet of laat arbeid verrichten door een werknemer waarvoor geen verschuldigde bijdragen werden betaald aan de Rijksdienst voor Sociale Zekerheid;"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"het voorwerp zijn van een verbod om persoonlijk of door een tussenpersoon enig koopmansbedrijf uit te oefenen"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"personen tellen aan wie het uitoefenen van dergelijke functies verboden is"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"personen tellen die bij minstens twee faillissementen, vereffeningen of gelijkaardige operaties betrokken werden met schulden ten aanzien van een inningorganisme van de sociale zekerheidsbijdragen."},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"<W 2005-07-11/30, art. 19, 064; Inwerkingtreding : 01-07-2005>"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-35f772e8f248f90b23f82edb","quote":"(1)<W 2015-07-20/13, art. 4, 058; Inwerkingtreding : 01-09-2015"}],"actor":{"text":"An employer (or receiver) that does not send the art. 21 declaration in time or sends an incomplete or incorrect one.","evidenceIds":["e1"]},"action":{"text":"Owes the collecting body a fee whose amount and conditions are set by royal decree (art. 54ter of the royal decree of 28 November 1969; see relationships).","evidenceIds":["e1"]},"conditions":[{"text":"The King sets the conditions under which the collecting body may waive or reduce the fee, provided the employer (or receiver) is not in one of the situations described in art. 38, § 3octies, first paragraph, of the Act of 29 June 1981 (art. 29, second paragraph). Those situations (§ 3octies, in force since 1 July 2005) are: 1. the social security declaration was drawn up or corrected under art. 22 of the Act of 27 June 1969 (or similar provisions); 2. the immediate employment declaration (Dimona) for one or more workers was not made in accordance with the royal decree of 5 November 2002; 3. employing workers who are not EEA nationals and hold no valid residence or work permit; 4. employing workers under conditions contrary to human dignity; 5. having work done by a worker for whom the contributions due were not paid to RSZ; 6. being under a ban on carrying on any trade under royal decree no. 22 of 24 October 1934; 7. for a legal person, counting among its directors, managers or persons empowered to bind it persons banned from such functions; 8. for a legal person, counting among them persons involved in at least two bankruptcies, liquidations or similar operations with debts to a social security collection body. The waiver and reduction conditions are set in art. 55 of the royal decree of 28 November 1969 (see relationships).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"An appeal against a decision on waiver or reduction must be lodged within three months of notification, on pain of forfeiture.","evidenceIds":["e2"]}],"timing":[{"text":"The future-law version extends the fee to the declarations of arts. 21/1 and 21/2, with entry into force recorded as 1 January 2028 (Act of 30 May 2026, art. 117).","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees are not part of this source. The fee amounts (art. 54ter) and the waiver and reduction conditions (art. 55) of the royal decree of 28 November 1969 are recorded in lk-09cb3e22-78db-480e-9f33-f036186dc344 and lk-125e7a3c-5b54-40f5-9177-6df828745f37.","LR5 improvement 2026-12-11: added the King's power to set the conditions for waiving or reducing the fee and its exclusion for the situations of art. 38, § 3octies, first paragraph, of the Act of 29 June 1981 (art. 29, second paragraph); art. 38, § 3octies is archived (see the next line).","LR5 improvement 2026-12-11 (re-review): the earlier statement that art. 38, § 3octies, of the Act of 29 June 1981 is not archived was wrong; its eight situations are now listed in the condition from social-security-principles-act-1981 (p-b2cfedfe4385b85aac5c462e, p-bd5f5165c1b500f2e87a06f7). Added DEPENDS_ON relationships to the art. 54ter (amounts) and art. 55 (waiver and reduction) royal-decree propositions."],"relationships":[{"type":"DEPENDS_ON","target":"lk-09cb3e22-78db-480e-9f33-f036186dc344","evidenceIds":["e1"],"note":"Art. 29, first paragraph, leaves the amount and conditions of the fee to royal decree ('waarvan het bedrag en de voorwaarden inzake toepassing bij koninklijk besluit worden vastgesteld'); art. 54ter of the royal decree of 28 November 1969 (target) sets the flat-rate indemnities for late, incomplete or incorrect declarations."},{"type":"DEPENDS_ON","target":"lk-125e7a3c-5b54-40f5-9177-6df828745f37","evidenceIds":["e5"],"note":"Art. 29, second paragraph, leaves the waiver or reduction conditions to the King; art. 55 of the royal decree of 28 November 1969 (target) lets RSZ waive or reduce the art. 54ter indemnities."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-09-01","evidenceIds":["e16","e1"],"note":"Latest amendment of the version of art. 29 of the Act of 27 June 1969 in force now (Justel marker 1). The conditions of the paragraph 3octies quoted of the Act of 29 June 1981 apply since 1 July 2005 (e15)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text prints a future version from 1 January 2028 that extends the fee to the declarations of arts. 21/1 and 21/2 (e4); the rule stated here continues in it."},"verifiedOn":"2026-12-24"}}
```

## lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5

- inputSha256: `c67abe84cf9d5137e04c47ddef72db1d07898654964270a15c47f8e0ccdcd769`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (cited), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (context), royal-decree-2007-12-27-gazette/p-599b4848b7d9479eb122ba17 (cited), royal-decree-2007-12-27-gazette/p-aae736c5d95667989f3d3104 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5","kind":"reference","title":"Report to the King on the royal decree of 27 December 2007: the existing duty of subcontractors to notify the main contractor in writing is maintained","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"- L’obligation de déclaration écrite des sous-traitants à l’entrepreneur - De schriftelijke meldingsplicht van de onderaannemers aan de\nprincipal telle qu’actuellement prévue légalement est maintenue. hoofdaannemer zoals die nu wettelijk is bepaald, wordt behouden."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008>"}],"actor":{"text":"A subcontractor who in turn uses another subcontractor.","evidenceIds":["e1"]},"action":{"text":"According to the report the written duty of notice of subcontractors to the main contractor, as laid down by law, is maintained. The law itself requires the subcontractor to inform the contractor in writing beforehand and to give all correct information needed to inform the National Social Security Office (Act of 27 June 1969, art. 30bis, § 7, second paragraph).","evidenceIds":["e2","e1"]},"timing":[{"text":"The report dates from the publication on 31 December 2007. The text of art. 30bis, § 7, is quoted from the consolidation updated to 2 July 2026; the wording in force in 2007 was not read and stays UNKNOWN.","evidenceIds":["e1"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The report to the King explains the decree and lays down no rule. Where it differs from the articles, the articles of the decree applied.","The binding source of this duty is the Act, not the report. Later amendments of art. 30bis, § 7, after 2 July 2026 were not checked.","Split on 23 December 2026 from lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb; this record states only the written notice of subcontractors to the main contractor.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb","evidenceIds":["e2"],"note":"Atomic successor: the written notice of subcontractors to the main contractor."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e1","e3"],"note":"Start of art. 30bis of the Act of 27 June 1969 as replaced by the Programme Act of 27 April 2007, art. 55. The quoted second paragraph of § 7 carries no later amendment marker in the archived consolidation. This dates the duty in the Act; the report to the King, published on 31 December 2007, only explains it and lays down no rule. The report says that the duty existed before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### scriptural-wage-payment-royal-decree-1986-03-05 p-08d687e7c48e9bba1e238134 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 2.Bij betaling van het loon op één van de in artikel 1 vermelde uitbetalingswijzen, wordt het loon geacht aan de werknemer uitbetaald te zijn :
1° [2 ...]2;
2° de dag waarop de bankrekening of de postcheckrekening van de werknemer gecrediteerd is;
3° de derde werkdag volgend op de datum die op de circulaire check is vermeld wanneer hij per post aan de werknemer wordt gezonden;
4° de eerste werkdag volgend op de datum waarop de circulaire check aan de werknemer is overhandigd;
[15° de dag waarop de postchequerekening van de Deposito- en Consignatiekas gecrediteerd is, wanneer het een betaling betreft ten aanzien van een werknemer zoals bedoeld in artikel 5, § 4/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2013-04-23/06, art. 1, 002; Inwerkingtreding : 04-03-2013>
(2)<KB 2026-11-19/02, art. 11, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-27861bf59b3c5ef04e7b34d0 (cited by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 3.§ 1. Wanneer het loon van de werknemer of het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, het voorwerp zijn van een overdracht of een beslag, betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check.
§ 2. In geval van overdracht van of in geval van beslag op het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :
1) in geval van overdracht, hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;
2) in geval van beslag, een afschrift van de aanzegging van het beslag.
----------
(1)<KB 2026-11-19/02, art. 12, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-3e17c64507281680d494abe5 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 februari 1986.
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 5.<W 1985-06-27/32, art. 1, 003> § 1. [2 Het loon wordt in giraal geld betaald. Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector.]2
[3 De Koning bepaalt de procedure en de nadere regels voor de vaststelling en de bekendmaking van een akkoord of een gebruik inzake de uitbetaling van het loon van hand tot hand in de sector.]3
(Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen.) <W 1992-06-26/30, art. 110, 007; Inwerkingtreding : 10-07-1992>
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
[1 § 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1
De post- of banktaks mag niet worden afgetrokken van het loon.
§ 5. Bij uitbetaling in giraal geld stelt de Koning de toegelaten uitbetalingswijzen vast alsmede het ogenblik vanaf wanneer het loon geacht wordt te zijn uitbetaald aan de werknemer.
§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald. <W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>
Na het advies van de Nationale Arbeidsraad te hebben ingewonnen, stelt de Koning de procedure vast waarmee de werkgever van de overdracht van of het beslag op de rekening van de werknemer in kennis wordt gesteld.
----------
(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>
(3)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2015>
(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>
```

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 6. § 1. Een gedeelte van het loon mag in natura worden uitbetaald, wanneer deze wijze van betaling gebruikelijk of wenselijk is wegens de aard van de betrokken bedrijfstak of het betrokken beroep.
Dit gedeelte wordt schriftelijk geschat en ter kennis van de werknemer gebracht bij zijn indienstneming.
Het mag een vijfde van het totale bruto-loon niet overschrijden.
Het mag twee vijfde niet overschrijden, wanneer de werkgever een huis of een appartement ter beschikking van de werknemer stelt.
Het mag de helft niet overschrijden wanneer het de volgende werknemers betreft, die volledig bij de werkgever gehuisvest en gevoed worden:
1° het huispersoneel;
2° de huisbewaarders;
3° de leerlingen of de stagiairs.
§ 2. Als loon in natura mogen alleen worden verstrekt:
1° huisvesting;
2° gas, elektriciteit, water, verwarming en brandstof;
3° het genot van een grond;
4° voedsel gebruikt op de plaats waar de arbeid wordt verricht;
5° gereedschap, dienst- of werkkleding en het onderhoud ervan, voor zover de werkgever krachtens een wets- of reglementsbepaling niet verplicht is die te verstrekken of te onderhouden:
6° het voor de arbeid nodige materieel of materiaal dat ten laste van de werknemer is overeenkomstig zijn dienstbetrekking of het gebruik.
Het loon in natura mag geen sterke drank en geen voor de gezondheid van de werknemer en zijn gezin schadelijke produkten omvatten.
§ 3. Bij de betaling in natura mag de werkgever geen winst nastreven.
De voordelen genoemd in § 2, 2°, 5° en 6°, moeten worden geraamd tegen de kostprijs, die in geen geval meer dan de normale handelswaarde mag bedragen.
De waarde van de voeding alsook van de huisvesting behalve die waarvan sprake in § 1, vierde lid, moet forfaitair worden geraamd op de bedragen, bepaald voor de berekening van de bijdragen voor de sociale zekerheid. In dat geval is de levering van elektriciteit, verwarming en water begrepen in de forfaitaire raming.
Behalve voor de in het vorige lid bedoelde voeding en huisvesting, is het bewijs dat het bepaalde in deze paragraaf in acht is genomen, ten laste van de werkgever.
```

### social-documents-royal-decree-1980 p-2daae62c908d993830b406c7 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0, lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 10bis. (Opgeheven) <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003>
Onderafdeling 2. <Ingevoegd bij KB 2003-02-25/31, art. 5; Inwerkingtreding : 01-01-2003> - Het speciaal personeelsregister.
```

### social-documents-royal-decree-1980 p-8ec18c7969b3c96608f8d7e6 (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0, lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 11. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> § 1. De werkgever bedoeld in artikel 3, § 1, die de werknemers op meerdere plaatsen tewerkstelt houdt een speciaal personeelsregister bij.
De werkgever bedoeld in artikel 3, § 2, die de werknemers op meerdere plaatsen tewerkstelt houdt een speciaal personeelsregister bij.
Worden vrijgesteld van de verplichting een speciaal personeelsregister bij te houden :
1° de werkgever die zijn werknemers gewoonlijk minder dan vijf achtereenvolgende arbeidsdagen op éénzelfde plaats tewerkstelt;
2° de werkgever die zijn werknemers tewerkstelt aan werken opgesomd in artikel 1 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken;
3° de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid, voor zijn uitzendkrachten.
§ 2. De werkgever schrijft in het speciaal personeelsregister volgende vermeldingen in :
1° voor de werkgever en vóór elke andere vermelding:
a) het nummer waaronder de werkgever is ingeschreven bij de instelling, die belast is met de inning van de sociale zekerheidsbijdragen. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn identificatienummer van de sociale zekerheid, bedoeld in artikel 1, 4°, van het voormeld koninklijk besluit van 18 december 1996, of, bij het ontbreken daarvan, zijn naam, voornaam en hoofdverblijfplaats. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere identificatiewijzen die worden bepaald door de instelling;
b) de plaats van het werk;
2° voor iedere werknemer:
a) het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van het voormeld koninklijk besluit van 18 december 1996, uiterlijk op het tijdstip van de tewerkstelling van de werknemer; zo dit nummer niet voorhanden is, de gegevens opgesomd in artikel 5, 2°, b en c ;
b) de aanvangsdatum van de tewerkstelling, uiterlijk op het tijdstip van de tewerkstelling van de werknemer;
c) de datum van de beëindiging van de overeenkomst, binnen zeven kalenderdagen na de dag van de beëindiging van de overeenkomst.
Het speciaal personeelsregister moet bijgehouden worden op een papieren of elektronische drager voorzover de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit op elk ogenblik er inzage kunnen van nemen op de plaats van het werk.
```

### social-documents-royal-decree-1980 p-768a1d2a66f7d93d15ba96b3 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0, lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 12. (Opgeheven) <KB 2003-02-25/31, art. 6, 009; Inwerkingtreding : 01-01-2003>
AFDELING 2. - INDIVIDUELE REKENING.
```

### construction-works-act-1960 p-1cf998ca07adf6d29e91b4d9 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Tekst
```

### construction-works-act-1960 p-429078831b051d27fa3e9ae8 (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :
1° De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;
2° De funderingswerken, daaronder begrepen heipalen, paalplanken en werken tot versteviging van de grond door alle stelsels;
3° De werken aan wegen, fietspaden, voeging van bestrating en aanlegging van verkeerssignalen;
4° De metsel- en betonwerken, daaronder begrepen het metselen van ketels, nijverheidsovens en ander dergelijke werken, het aanleggen van riolen en bouwen van fabrieksschoorstenen en het plaatsen van geprefabriceerde elementen;
5° De slopings- en effeningswerken;
6° De werken voor het bestrijken met asfalt en aardpek;
7° De tegel- en mozaïekvloering en alle andere werken voor muur- en grondbedekking, hout uitgezonderd;
8° Het stukadoors- en pleisterwerk;
9° Het voegwerk;
10° Het stuc- en staffwerk;
11° De thermische en acoustische isoleringswerken;
12° De werken voor het bedekken van gebouwen;
13° De timmerwerken, uitgezonderd het monteren van metalen gebinten;
14° De glazenmakerij, het plaatsen van spiegels en van gebrande glasramen;
15° Het schilder-, decoratie- en behangerswerk;
16° De marmerbewerking, voor zover zij niet ressorteert onder het Nationaal Paritair Comité van de groefbedrijven en voor zover het geen bewerkingen in groeven en fabrieken geldt;
17° De werken voor het aanleggen van verwarming, verluchting en luchtverversing;
18° De werken voor sanitaire inrichtingen, de inrichtingen voor waterzuivering inbegrepen;
19° De werken voor het plaatsen van stellingen;
```

### construction-works-act-1960 p-2c69dabf6c1f15420fa59e66 (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
(20° De werken voor het aanleggen, inplanten en onderhouden van wegbermen, speel- en sportpleinen, vliegpleinen, parken en tuinen;) <KBN5 23-10-1978, art. 19.>
21° De werken voor het aanleggen van allerlei ondergrondse leidingen en inzonderheid van watervoorziening, elektrische kabels, enz.;
22° Het plaatsen van alle houten voorwerpen;
23° De werken voor het houwen van steen, uitgenomen die welke onder de bevoegdheid van het Nationaal Paritair Comité van de groefbedrijven vallen;
24° De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.) <KBN5 23-10-1978, art. 20.>
```

### construction-works-act-1960 p-4a521767c701965a47644925 (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Art. 2. Op voorstel of na advies van de Centrale Raad voor het bedrijfsleven van het Nationaal Paritair Comité van het bouwbedrijf en van de Bedrijfsraad van het bouwbedrijf, kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken die onder de bevoegdheid van het Nationaal Paritair Comité van het bouwbedrijf vallen.
Het besluit moet met redenen omkleed zijn, wanneer van die voorstellen of adviezen afgeweken wordt.
De geraadpleegde organismen beschikken over een termijn van twee maanden om hun advies uit te brengen. Na het verstrijken van die termijn, is het advies niet meer vereist.
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-676237caa4f6d0aa10833fab (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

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
Dossiernummer : 1960040601
Naar boven
Naar boven
```

### construction-works-act-1960 p-65c89598b89d2464a4f3e90a (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Titel
1960040602
6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Publicatie: 7 mei 1960
Nummer: 1960040602
bladzijde: 3394
Dossiernummer: 1960-04-06/01
Inwerkingtreding : 17 mei 1960
Erratum :Publicatie van 25 mei 1960, nummer 1960040603, ERRATUM
4 gearchiveerde versies
3 uitvoeringbesluiten
```

### construction-works-act-1960 p-fee80bd5b667f5d08508ac73 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Inhoudstafel
```

### pc124-working-day-limits-royal-decree-2002 p-a62b6b2f84bd6e310145b4c0 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Art. 2. Onze Minister van Werkgelegenheid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 januari 2002.
ALBERT
Van Koningswege :
De Minister van Werkgelegenheid,
Mevr. L. ONKELINX
BIJLAGE.
Art. N. Collectieve arbeidsovereenkomst van 18 september 1997, gesloten in het Paritair Comité voor het bouwbedrijf, tot verlenging van de grenzen van het begin en het einde van de arbeidsdag in de bouwsector (Overeenkomst geregistreerd op 29 januari 1998 onder het nummer 46986/CO/124).
(Voor de CAO, zie %%1997-09-18/50%%).
```

### pc124-working-day-limits-royal-decree-2002 p-a2fc8cd3ec8425c0d83c9a21 (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 6 april 1960 betreffende de uitvoering van bouwwerken; inzonderheid artikel 4;
Gelet op de arbeidswet van 16 maart 1971;
Gelet op de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen;
Gelet op de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987, gesloten in de Nationale Arbeidsraad, betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, algemeen verbindend verklaard bij koninklijk besluit van 18 juni 1987;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf,
Op de voordracht van Onze Minister van Werkgelegenheid,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-day-limits-royal-decree-2002 p-3295485b8e66d28a2ce270d5 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2002/01/17/2002012029/justel Link kopiëren
Beeld van de officiële publicatie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-working-day-limits-cao-1997-gazette p-b38543342d8c65924e6eb849 (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2002012029
Publicatie van 29 maart 2002
2002012029
```

### pc124-working-day-limits-cao-1997-gazette p-e01f2c84a0eebddc60b63564 (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
MINISTERIE VAN TEWERKSTELLING en ARBEID
17 JANUARI 2002. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 18 september 1997, gesloten in het Paritair Comité voor het bouwbedrijf, tot verlenging van de grenzen van het begin en het einde van de arbeidsdag in de bouwsector (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 6 april 1960 betreffende de uitvoering van bouwwerken; inzonderheid artikel 4;
Gelet op de arbeidswet van 16 maart 1971;
Gelet op de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen;
Gelet op de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987, gesloten in de Nationale Arbeidsraad, betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, algemeen verbindend verklaard bij koninklijk besluit van 18 juni 1987;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf,
Op de voordracht van Onze Minister van Werkgelegenheid,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-day-limits-cao-1997-gazette p-331d3ea11772de7d56c75a0b (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 18 september 1997, gesloten in het Paritair Comité voor het bouwbedrijf, tot verlenging van de grenzen van het begin en het einde van de arbeidsdag in de bouwsector.
```

### construction-works-royal-decree-1960-05-30 p-178c283f548861d2fc1c0616 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Art. 5. Onze Minister van Arbeid is belast met de uitvoering van dit besluit.
```

### construction-works-royal-decree-1960-05-30 p-a8ec6fa2ded1b9f9630fcd8f (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Aanhef
Gelet op de wet van 6 april 1960, betreffende de uitvoering van bouwwerken, inzonderheid op de artikelen 3, 5 en 6;
.....
Op de voordracht van Onze Minister van Arbeid,
.....
```

### construction-works-royal-decree-1960-05-30 p-0b8d738afd672004d74faf9d (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Wijziging(en)
Wet van 18-05-2026 gepubliceerd op 01-06-2026
Gewijzigd artikel :1bis
```

### pc124-working-day-limits-royal-decree-2002 p-d338714c0ddc637255cc1753 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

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
Dossiernummer : 2002011767
Naar boven
Naar boven
```

### pc124-working-day-limits-royal-decree-2002 p-0c09ed3cc4216dc70ef6d7d4 (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Titel
2002012029
17 JANUARI 2002. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 18 september 1997, gesloten in het Paritair Comité voor het bouwbedrijf, tot verlenging van de grenzen van het begin en het einde van de arbeidsdag in de bouwsector.
Bron: Tewerkstelling en Arbeid
Publicatie: 29 maart 2002
Nummer: 2002012029
bladzijde: 13252
Dossiernummer: 2002-01-17/67
Inwerkingtreding : 8 april 2002
```

### pc124-working-day-limits-royal-decree-2002 p-7ab1a4089066698b124aa1e9 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0)

```text
Inhoudstafel
```

### social-documents-royal-decree-1980 p-388e6db5c1e7c363f5c8f432 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0, lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder:
1° het bijhouden: het inschrijven van de vermeldingen in de sociale documenten en het opbergen ervan buiten de periode van het bewaren bedoeld in 2°; de betekenis van eventueel gebruikte afkortingen en codes wordt op het document aangegeven.
2° het bewaren: het opbergen van de sociale documenten tijdens de periode die een aanvang neemt:
a. wat (het algemeen personeelsregister en het speciaal personeelsregister) betreft: vanaf de datum van de inschrijving van de laatste verplichte vermelding; <KB 2003-02-25/31, art. 2, 009; Inwerkingtreding : 01-01-2003>
b. wat de individuele rekening betreft: vanaf het verstrijken van de periode van het bijhouden van dit document;
(c) wat de overeenkomst voor tewerkstelling van studenten betreft : vanaf de dag die volgt op die van het einde van de uitvoering van de overeenkomst;) <KB 1991-06-24/30, art. 2, 003; Inwerkingtreding : 1991-06-29>
[1 d) voor de overeenkomst over de mobiliteitsvergoeding : vanaf de dag die volgt op die van het einde van de uitvoering van de overeenkomst over de mobiliteitsvergoeding;]1
[1 e) voor de overeenkomst over het mobiliteitsbudget: vanaf de dag die volgt op die van het einde van de uitvoering van de overeenkomst over het mobiliteitsbudget.]1
----------
(1)<KB 2019-07-17/01, art. 2, 011; Inwerkingtreding : 08-08-2019>
```

### social-documents-royal-decree-1980 p-340cfeac7f1cf70fba35bcbd (cited by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0, lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 3. <KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003> § 1. De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten krachtens het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moet enkel een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 2. De werkgever die geen onmiddellijke aangifte van tewerkstelling moet verrichten krachtens voornoemd koninklijk besluit van 5 november 2002 moet, voor alle werknemers die uitgesloten worden uit het toepassingsgebied van hetzelfde besluit, één enkel algemeen personeelsregister bedoeld in onderafdeling 1 van hoofdstuk II en eveneens een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 3. De werkgever moet per jaar voor iedere werknemer een individuele rekening bijhouden.
```

### social-documents-royal-decree-1980 p-8631a1a65a67b0d5fd88dff9 (context by lk-738f8d47-b135-4a65-ba46-42fbef72f6c0, lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 3bis. <Ingevoegd bij KB 2001-10-01/32, art. 1; Inwerkingtreding : 01-10-2001> De werkgever bedoeld in artikel 1, § 1, van het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2, §§ 1, 1bis en 1ter, van dat besluit heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de nadere regelen bepaald in datzelfde besluit.
De werkgever bedoeld in artikel 1 van het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2, § 1, van dat besluit heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de nadere regelen bepaald in datzelfde besluit.
HOOFDSTUK II. - HET BIJHOUDEN VAN DE SOCIALE DOCUMENTEN.
Afdeling 1. <KB 2003-02-25/31, art. 4, 009; Inwerkingtreding : 01-01-2003> - Het algemeen personeelsregister en het speciaal personeelsregister.
Onderafdeling 1. <Ingevoegd bij KB 2003-02-25/31, art. 5; Inwerkingtreding : 01-01-2003> - Het algemeen personeelsregister.
```

### social-documents-royal-decree-5-1978 p-1701321579b8bfee4dbd8c17 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 3. Dit besluit is niet van toepassing op de aan een statuut onderworpen werknemers die zijn tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten en de gemeenten.
De Koning kan, na advies van de Nationale Arbeidsraad, hetzij eenvoudigweg, hetzij met inachtneming van bepaalde regels, sommige categorieën van personen waarvoor dit besluit geldt aan de toepassing van het geheel of een gedeelte ervan onttrekken.
Hoofdstuk II- Sociale documenten.
```

### social-documents-royal-decree-5-1978 p-b766be45c2b4e56bcf23d7ee (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 4. § 1. De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:
1. (het algemeen personeelsregister en het speciaal personeelsregister;) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>soneelsregister;
2. de individuele rekening (, hetzij in papieren vorm, hetzij in elektronische vorm " ingevoegd na " rekening). <W 2007-06-03/81, art. 23, 014; Inwerkingtreding : 02-08-2007>
(§ 1bis. De Koning kan de werkgevers, die de gegevens zoals door Hem bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moeten mededelen aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden.) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>
(§ 2. Wordt bovendien beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het aanwezigheidsregister dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een in Ministerraad overlegd besluit.
De Koning bepaalt eveneens bij een in Ministerraad overlegd besluit welke personen ertoe gehouden zijn een aanwezigheidsregister bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <W 1999-03-26/30, art. 79, 008; Inwerkingtreding : 01-01-1999>
§ 3. (Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het register voor werktijdregeling dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
De Koning bepaalt eveneens bij een besluit vastgesteld na overleg in de Ministerraad welke personen ertoe gehouden zijn een register voor werktijdregeling bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <Hersteld bij W 2007-03-01/37, art. 77, 013; Inwerkingtreding : 24-03-2007>
(§ 4. De Koning bepaalt de sociale documenten die moeten worden bijgehouden in het kader van de tewerkstelling van werknemers die verbonden zijn door een PWA-arbeidsovereenkomst alsook de persoon die deze documenten zal moeten bijhouden.) <W 1999-04-07/32, art. 26, 009; Inwerkingtreding : 01-01-2000>
```

### social-documents-royal-decree-5-1978 p-cb6a4bd79e910ba3b9198a62 (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 5. De Koning bepaalt de inhoud van de sociale documenten, hun vorm, het tijdstip waarop zij moeten worden opgemaakt en aangevuld, het tijdperk gedurende hetwelk zij dienen te worden bewaard, de plaats waar zij moeten worden opgeborgen en bewaard en elke andere modaliteit voor het bijhouden van deze documenten.
Hij bepaalt ook de documenten waarvan een afschrift aan de werknemers dient te worden bezorgd, de gezette tijden waarop en de termijnen waarbinnen dat afschrift moet worden bezorgd.
```

### social-documents-royal-decree-5-1978 p-dd17952e04340ed04357a556 (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab, lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6. Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
(Dit geschrift moet worden opgesteld overeenkomstig de artikelen 123 en 124 van voornoemde wet van 3 juli 1978.) <W 2003-01-24/33, art. 3, 011; Inwerkingtreding : 01-01-2003>
```

### social-documents-royal-decree-5-1978 p-2721b2268f7c34ea0c131f7d (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab, lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6bis.<L 2002-08-02/45, art. 110, 010; Inwerkingtreding : 29-08-2002> Worden eveneens beschouwd als sociale documenten waarvan het bijhouden voorgeschreven is door dit besluit :
a) het geschrift bedoeld in artikel 119.4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en opgesteld overeenkomstig de bepalingen van artikel 119.4;
b) het geschrift dat de (beroepsinleverings-overeenkomst) vaststelt bedoeld in artikel 105 van de wet van... en opgesteld overeenkomstig artikel 106 van dezelfde wet. <Erratum, zie B.St. 04.10.2002, p. 45091>
(c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4.)
[1 d) de overeenkomst bedoeld in artikel 7 van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding;]1
[2 e) de overeenkomst bedoeld in artikel 7 van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget.]2 <W 2006-12-27/30, art. 182, 012; Inwerkingtreding : 01-01-2007>
----------
(1)<W 2018-03-30/32, art. 16, 017; Inwerkingtreding : 01-01-2018>
(2)<W 2019-03-17/05, art. 16, 019; Inwerkingtreding : 01-03-2019>
Hoofdstuk IIbis. <Ingevoegd bij W 2002-03-05/30, art. 9; Inwerkingtreding : 01-04-2002> Bijzondere reglementering voor werkgevers die in België werknemers [1 detacheren]1.
----------
(1)<W 2020-06-12/05, art. 12, 020; Inwerkingtreding : 30-07-2020>
```

### social-documents-royal-decree-5-1978 p-8e68d695bc29f708a419597f (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab, lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6ter.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgisch grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van dit artikel tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.]1
----------
(1)<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>
```

### attendance-register-royal-decree-1994-06-17 p-5403bf92584c83ca6c9cf84d (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 16. Onze Minister van Tewerkstelling en Arbeid en Onze Minister van Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 juni 1994.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
De Minister van Sociale Zaken,
Mevr. M. DE GALAN
Bijlagen.
Art. N1. Bijlage 1. Aanwezigheidsregister. - (Schutblad).
<Bijlage niet opgenomen om technische redenen. Zie B.St. 25/06/1994, p. 17270>
Art. N2. Bijlage 2. Aanwezigheidsregister. - (Binnenblad).
<Bijlage niet opgenomen om technische redenen. Zie B.St. 25/06/1994, p. 17271>
Art. N3. Bijlage 3. Individueel aanwezigheidsboekje. - (Schutblad).
<Bijlage niet opgenomen om technische redenen. Zie B.St. 25/06/1994, p. 17272>
Art. N4. Bijlage 4. Individueel aanwezigheidsboekje. - (Binnenblad).
<Bijlage niet opgenomen om technische redenen. Zie B.St. 25/06/1994, p. 17273>
```

### attendance-register-royal-decree-1994-06-17 p-9d65c8e787b0f079b1eb346d (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het koninklijk besluit nr. 5 van 23 oktober 1978, betreffende het bijhouden van sociale documenten, inzonderheid op de artikelen 4, § 2, en 5;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, gewijzigd bij de wet van 4 juli 1989;
Gelet op de hoogdringendheid;
Overwegende dat de strijd tegen het zwartwerk belangrijk is en dat het om die reden onontbeerlijk is dat het bijhouden van een aanwezigheidsregister wordt opgelegd vanaf 1 juli 1994 voor de ondernemingen die onder het Paritair Comité voor het tuinbouwbedrijf ressorteren;
Overwegende dat het van belang is aan de werkgevers een redelijke termijn te laten om hun toe te laten alle nuttige maatregelen te nemen met het oog op de toepassing van dit besluit;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid en van Onze Minister van Sociale Zaken,
Hebben Wij besloten en besluiten Wij :
```

### attendance-register-royal-decree-1994-06-17 p-942f632877a9707e65ac6446 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Wijziging(en)
Koninklijk Besluit van 14-02-2001 gepubliceerd op 07-03-2001
Gewijzigd artikel :11
Koninklijk Besluit van 18-05-1998 gepubliceerd op 04-06-1998
Gewijzigde artikelen :
13; 14
Koninklijk Besluit van 17-07-1997 gepubliceerd op 30-08-1997
Gewijzigd artikel :13
Koninklijk Besluit van 17-07-1996 gepubliceerd op 10-08-1996
Gewijzigde artikelen :
9; 11-14; 14BIS
Koninklijk Besluit van 19-01-1995 gepubliceerd op 11-02-1995
Gewijzigd artikel :13
```

### attendance-register-royal-decree-1994-06-17 p-f2de119f01bb711163968fc3 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen.
```

### attendance-register-royal-decree-1994-06-17 p-654f9b3e6a3a0026546fc33d (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Artikel 1. De werkgever moet een aanwezigheidsregister bijhouden overeenkomstig de bepalingen van dit besluit.
```

### attendance-register-royal-decree-1994-06-17 p-77220fe918b34446d0e94e89 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 2. Voor de toepassing van dit besluit wordt verstaan onder :
1° aanwezigheidsregister : het document dat overeenstemt met het model opgenomen in de bijlage bij dit besluit;
2° het bijhouden : het inschrijven van de vermeldingen in het aanwezigheidsregister en het opbergen hiervan buiten de periode van het bewaren bedoeld in 3°;
3° het bewaren : het opbergen van het aanwezigheidsregister tijdens de in artikel 9 bepaalde periode.
```

### attendance-register-royal-decree-1994-06-17 p-35007805349a4f5305501076 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 14bis. <ingevoegd bij KB 1996-07-17/30, art. 2, Inwerkingtreding : 01-09-1996> Het aanwezigheidsregister bedoeld in dit hoofdstuk, kan aangewend worden als een geschikt register bedoeld in artikel 165 van de Programmawet van 22 december 1989, voor zover de werkgever, in afwijking van artikel 12, tweede lid, voor de deeltijdse werknemers de tijdstippen van begin en einde van de rusttijden inschrijft.
HOOFDSTUK III. - Slotbepalingen.
```

### attendance-register-royal-decree-1994-06-17 p-6fc41a9168dc14fd0401e571 (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 15. Dit besluit treedt in werking op 1 juli 1994 voor de ondernemingen die onder het Paritair Comité voor het tuinbouwbedrijf ressorteren.
Voor de andere bedrijfstakken of categorieën van ondernemingen zal de datum van inwerkingtreding door Ons worden bepaald.
```

### attendance-register-royal-decree-1994-06-17 p-d078d7c829a9310731d57052 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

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
Dossiernummer : 1994061731
Naar boven
Naar boven
```

### attendance-register-royal-decree-1994-06-17 p-f0a15e222acb903a90c75d03 (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Titel
1994012463
17 JUNI 1994. - Koninklijk besluit betreffende het bijhouden van een aanwezigheidsregister. (NOTA : Raadpleging van vroegere versies vanaf 25-06-1994 en tekstbijwerking tot 07-03-2001)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 25 juni 1994
Nummer: 1994012463
bladzijde: 17267
Dossiernummer: 1994-06-17/31
Inwerkingtreding : 1 juli 1994
5 gearchiveerde versies
20 uitvoeringbesluiten
```

### attendance-register-royal-decree-1994-06-17 p-9df45a1f9217d7667eb4471e (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen.
```

### mobility-greening-act-2021-11-25 p-018485cf419ac2523ea4167c (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 6.In artikel 223 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 27 juni 2021, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een bepaling onder 6°, luidende:
"6° de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen, aangekocht, geleased of gehuurd vanaf 1 januari 2026, tenzij het een voertuig betreft dat geen CO2 uitstoot.";
2° het eerste lid wordt aangevuld met een bepaling onder 7°, luidende:
"7° een bedrag gelijk aan 5 pct. van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten en die zijn aangekocht, geleased of gehuurd in 2027.";
3° het eerste lid, 7°, dat door de bepaling onder 2° is ingevoegd, wordt vervangen als volgt:
"7° een bedrag gelijk aan het hieronder bedoelde percentage van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten:
- 5 pct. indien het een in 2027 aangekocht, geleased of gehuurd voertuig betreft;
- 10 pct. indien het een in 2028 aangekocht, geleased of gehuurd voertuig betreft.";
4° het eerste lid, 7°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 17,5 pct. indien het een in 2029 aangekocht, geleased of gehuurd voertuig betreft.";
5° het eerste lid, 7°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 25 pct. indien het een in 2030 aangekocht, geleased of gehuurd voertuig betreft.";
6° het eerste lid, 7°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 32,5 pct. indien het een vanaf 1 januari 2031 aangekocht, geleased of gehuurd voertuig betreft.";
7° [1 het artikel wordt aangevuld met een lid, luidende:
"Wanneer het in het eerste lid, 6°, bedoelde voertuig ter beschikking wordt gesteld voor het persoonlijk gebruik door een derde, omvatten de in het eerste lid, 6°, bedoelde kosten niet het bedrag dat overeenstemt met het voordeel van alle aard dat op naam van die derde wordt belast en de eigen bijdrage van die derde voor het persoonlijk gebruik van dat voertuig;]1
[1 8° in het vijfde lid, dat door de bepaling onder 7° is ingevoegd, worden de woorden "eerste lid, 6° " telkens vervangen door de woorden "eerste lid, 6° en 7° ".]1
----------
(1)<W 2022-07-05/03, art. 45, 003; Inwerkingtreding : 25-07-2022>
```

### mobility-greening-act-2021-11-25 p-de5a66fa3c69a475fe8e2525 (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 7. In artikel 225, tweede lid, 5°, van hetzelfde Wetboek, vervangen bij de wet van 28 december 2011 en laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof, worden de volgende wijzigingen aangebracht:
1° de woorden "en op de in artikel 223, eerste lid, 4° en 5°, bedoelde bedragen" worden vervangen door de woorden ", op de in artikel 223, eerste lid, 4° en 5°, bedoelde bedragen en op de in artikel 223, eerste lid, 6°, bedoelde kosten";
2° de woorden "artikel 223, eerste lid, 4° en 5° " worden vervangen door de woorden "artikel 223, eerste lid, 4°, 5° en 7° ".
```

### mobility-greening-act-2021-11-25 p-e55712f5b967297c1dacfa0d (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 8.In artikel 234, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 27 juni 2021, worden de volgende wijzingen aangebracht:
1° het eerste lid wordt aangevuld met een bepaling onder 1°, luidende:
"8° op de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen, aangekocht, geleased of gehuurd vanaf 1 januari 2026, tenzij het een voertuig betreft dat geen CO2 uitstoot.";
2° het eerste lid wordt aangevuld met een bepaling onder 9°, luidende:
"9° op een bedrag gelijk aan 5 pct. van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten en die zijn aangekocht, geleased of gehuurd in 2027.";
3° het eerste lid, 9°, dat door de bepaling onder 2° is ingevoegd, wordt vervangen als volgt:
"9° op een bedrag gelijk aan het hieronder bedoelde percentage van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten:
- 5 pct. indien het een in 2027 aangekocht, geleased of gehuurd voertuig betreft;
- 10 pct. indien het een in 2028 aangekocht, geleased of gehuurd voertuig betreft.";
4° het eerste lid, 9°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 17,5 pct. indien het een in 2029 aangekocht, geleased of gehuurd voertuig betreft.";
5° het eerste lid, 9°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 25 pct. indien het een in 2030 aangekocht, geleased of gehuurd voertuig betreft.";
6° het eerste lid, 9°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 32,5 pct. indien het een vanaf 1 januari 2031 aangekocht, geleased of gehuurd voertuig betreft.";
7° [1 het artikel wordt aangevuld met een lid, luidende:
"Wanneer het in het eerste lid, 8°, bedoelde voertuig ter beschikking wordt gesteld voor het persoonlijk gebruik door een derde, omvatten de in het eerste lid, 8°, bedoelde kosten niet het bedrag dat overeenstemt met het voordeel van alle aard dat op naam van die derde wordt belast en de eigen bijdrage van die derde voor het persoonlijk gebruik van dat voertuig;]1
[1 8° in het derde lid, dat door de bepaling onder 7° is ingevoegd, worden de woorden "eerste lid, 8° " telkens vervangen door de woorden "eerste lid, 8° en 9° ".]1
----------
(1)<W 2022-07-05/03, art. 46, 003; Inwerkingtreding : 25-07-2022>
```

### programme-act-2006-12-27 p-aba640a41a729a653285cbbf (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 181. De Koning kan de bepalingen van artikelen 177, 179 en 180 wijzigen, aanvullen en opheffen.
Afdeling 3. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten.
```

### programme-act-2006-12-27 p-b7e6698841eecec6d50484ab (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 182. Artikel 6bis van het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, ingevoegd bij de wet van 6 december 1996 en vervangen bij de wet van 2 augustus 2002, wordt aangevuld als volgt :
" c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4. "
Afdeling 4. - Wijziging van het koninklijk besluit van 17 januari 2000 tot uitvoering van artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus onder de vorm van een vermindering van de persoonlijke bijdragen van sociale zekerheid aan werknemers met lage lonen en aan sommige werknemers die het slachtoffer waren van een herstructurering.
```

### programme-act-2006-12-27 p-c308957dbae2eae3979e2ff3 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 183. In artikel 1 van het koninklijk besluit van 17 januari 2000 tot uitvoering van artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus onder de vorm van een vermindering van de persoonlijke bijdragen van sociale zekerheid aan werknemers met lage lonen en aan sommige werknemers die het slachtoffer waren van een herstructurering laatste gewijzigd bij koninklijk besluit van 10 oktober 2005 worden volgende wijzigingen aangebracht :
1� in � 1, 2�, eerste lid, wordt een vierde streepje toegevoegd, luidend als volgt :
" - Het enkel vertrekvakantiegeld zoals bedoeld in artikel 23bis, � 1, 3�, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers. ";
2� in � 1, 2�, wordt tussen de tweede en derde alinea, een nieuw lid ingevoegd, luidend als volgt :
" De factor W wordt verhoogd met het gedeelte van het vakantiegeld dat overeenstemt met het normale loon voor de vakantiedagen bedoeld bij dit artikel en dat vervroegd werd uitbetaald door de vroegere werkgever. ";
3� � 4 wordt aangevuld met volgende alinea :
" In geval van overschrijding van de verschuldigde bijdragen door de vermindering bedoeld onder � 2, 2�, mag het bedrag van de overschrijding door deze vermindering worden afgetrokken van de verschuldigde bijdragen van de volgende maand, voor zover deze zich in hetzelfde kwartaal bevindt. De overdracht naar de volgende maand is enkel mogelijk indien het niet volledig kunnen toepassen van de vermindering bedoeld onder � 2, 2�, een gevolg is van het in mindering brengen van het gedeelte van het vakantiegeld dat overeenstemt met het normale loon van de vakantiedagen en dat vervroegd werd uitbetaald door de vroegere werkgever. ".
Afdeling 5. - Wijziging van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen.
```

### temporary-work-act-1987-recopy-2026-12 p-a623cfed67fe2aa4855f623c (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987-recopy-2026-12 p-ba20600c9b24bbc92ae04aa0 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705; excerpt; retrieve the complete passage with source.passages)

```text
[... 1991 characters before]
onische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomité van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1° " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2° " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onde
[... 805 characters after]
```

### temporary-work-act-1987-recopy-2026-12 p-e0b391030540aa808bfc3c8d (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### social-documents-royal-decree-5-1978 p-b04323817756abfdd55d3f4b (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007> De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit.
[1 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-c99ccdd889dd94338146e3a0 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6quinquies.[1 De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen en het bijhouden van de individuele rekening bedoeld in artikel 4, § 1, van dit besluit voor zover zij, gedurende de periode van tewerkstelling bedoeld in artikel 6ter, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 4, § 1, bedoelde individuele rekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
De werkgevers bedoeld in het eerste lid kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
De documenten bedoeld in het eerste lid, 1° en 2°, kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 20, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 21, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-d7a296d10f012ecd0391c386 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6sexies.[1 § 1. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van één jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies, eerste lid, 1° en 2°, op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek.
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 4, § 1, bedoelde individuele rekening op te stellen en bij te houden.]1
[2 § 3. Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-ba0f2772ec9c9232b3a3ee76 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-4eba4fa6ee3364e37106d347 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6octies. [1 De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>
Hoofdstuk III. _ Toezicht.
```

### social-documents-royal-decree-5-1978 p-509c0bca5ea367f578f531a9 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 7. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 7, 015; Inwerkingtreding : 01-07-2011>
```

### social-penal-code-2010 p-9fbbfac2e3d19a669c82167e (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
§ 1. Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in
overtreding met de wet van 8 april 1965 tot instelling van de arbeidsreglementen, de betrokken werknemers niet
in kennis heeft gesteld van de tijdelijke wijziging aan de bepalingen van het reglement betreffende de aanvang en
het einde van de gewone arbeidsdag en betreffende de rusttijden, door middel van een gedagtekend en
ondertekend bericht dat de datum van inwerkingtreding vermeldt van de wijziging van het regime waarop het
betrekking heeft, via aanplakking in de lokalen van de onderneming ten minste vierentwintig uur op voorhand en
op een zichtbare en toegankelijke plaats.
```

### social-penal-code-2010 p-bcb6faac0c1685fa6c54b2fb (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
§ 2. Met een sanctie van niveau 2 wordt bestraft, de werkgever die toepassing maakt van artikel 20bis van de
arbeidswet van 16 maart 1971, zijn aangestelde of zijn lasthebber die, in overtreding met de wet van 8 april 1965
tot instelling van de arbeidsreglementen :
1° de vervanging van de normale uurregeling door één van de andere uurregelingen opgenomen in het
arbeidsreglement, niet ter kennis heeft gebracht van de betrokken werknemers door een gedagtekend en
ondertekend bericht dat de datum van inwerkingtreding van de aangeduide uurregeling vermeldt, alsmede de
periode tijdens welke ze van toepassing is, via aanplakking in de lokalen van de onderneming ten minste zeven
dagen op voorhand op een zichtbare en toegankelijke plaats;
2° het in 1° bedoelde bericht niet heeft aangeplakt zolang de alternatieve uurregeling van toepassing blijft;
3° het in 1° bedoelde bericht niet heeft bewaard tot zes maanden na het einde van de periode gedurende welke
de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
```

### social-penal-code-2010 p-3131339ad727fd1b9b81e856 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 203.Bekendmaking van het arbeidsreglement
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, in overtreding
met de wet van 8 april 1965 tot instelling van de arbeidsreglementen :
1° het bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, niet heeft
aangeplakt op een zichtbare en toegankelijke plaats;
2° het bericht met opgave van de plaats waar de teksten waarnaar het arbeidsreglement verwijst, kunnen
worden geraadpleegd, niet heeft aangeplakt op een zichtbare en toegankelijke plaats;
[1 2°/1 geen afschrift van het arbeidsreglement aan iedere werknemer geeft;]1
3° het definitieve arbeidsreglement en de wijzigingen eraan niet heeft bijgehouden op een makkelijk toegankelijke
plaats, zodat iedere werknemer er op elk ogenblik en zonder tussenpersoon inzage van kan nemen;
4° de teksten waarnaar het arbeidsreglement verwijst, niet heeft bijgehouden op een gemakkelijk toegankelijke
plaats zodat iedere werknemer er inzage van kan nemen;
Pagina 116 van 130 Copyright Belgisch S taatsblad 10-09-2026
5° niet op iedere plaats waar hij werknemers tewerkstelt, een afschrift van het arbeidsreglement heeft
bijgehouden volgens de door de Koning bepaalde nadere regels;
6° niet binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan een afschrift
daarvan heeft overgezonden aan de door de Koning aangewezen ambtenaar.
[1 Voor de in het eerste lid, 2°/1, bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal
betrokken werknemers.]1
----------
```

### social-penal-code-2010 p-e4c41570ac6046f041091d11 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4, lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 202. Bijzondere procedures
```

### work-rules-act-1965 p-0397a79e945492870dc25f2a (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.) <W 2000-08-12/62, art. 200, 013; Inwerkingtreding : 10-09-2000>
(q) [3 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijnen waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]3
r) [4 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]4
[2 s) de elementen bedoeld in artikel 32noniesdecies van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]2
(t) de informatie rond het bestaan van een uitgangscontrole in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende de diefstalpreventie en de uitgangscontroles van werknemers bij het verlaten van de onderneming of de werkplaats, en de aanwijzing van de bewakingsonderneming(en) of de interne bewakingsdienst(en) die met die controle belast zijn.) <W 2006-12-27/32, art. 203, 017; Inwerkingtreding : 07-01-2007>
(u) de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie.) <W 2007-06-03/81, art. 25, 020; Inwerkingtreding : 02-08-2007>
[1 v) de door de werkgever, in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende het voeren van een preventief alcohol en drugbeleid in de onderneming, vastgestelde uitgangspunten en doelstellingen van het alcohol- en drugbeleid in de onderneming en de beleids- of intentieverklaring voor het beleid;]1
[5 3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.]5
----------
(1)<W 2009-05-06/03, art. 59, 021; Inwerkingtreding : 29-05-2009>
(2)<W 2014-02-28/21, art. 33, 024; Inwerkingtreding : 01-09-2014>
(3)<W 2022-10-07/09, art. 16, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 17, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>
```

### work-rules-act-1965 p-83fbcc521b5b16f817cf2bb6 (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 14bis. <W 1985-01-22/30, art. 87, 003> Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht.
Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is.
Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
HOOFDSTUK III. _ Bekendmaking van het arbeidsreglement.
```

### work-rules-act-1965 p-7fd53ed5abc9ae7491e10405 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 15. Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.
(Het bericht met opgave van de plaats waar de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst kunnen worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt. <W 1985-01-22/30, art. 88, 003>
Iedere werknemer moet, op elk ogenblik en zonder tussenpersoon, inzage kunnen nemen van het definitieve reglement en de wijzigingen er aan, in een gemakkelijk toegankelijke plaats. De werkgever geeft hem bovendien een afschrift ervan (en, indien de werknemer een student is in de zin van artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laat de werkgever hem een ontvangstbewijs ondertekenen.). <W 1995-03-21/32, art. 5, 009; Inwerkingtreding : 01-05-1995>
(De werknemers tewerkgesteld in een overheidsdienst moeten op een gemakkelijk toegankelijke plaats inzage kunnen hebben van de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
(De werkgever houdt eveneens op iedere plaats waar hij werknemers tewerkstelt een afschrift van het arbeidsreglement bij. De Koning kan de nadere regelen voor het naleven van deze verplichting bepalen.
Bovendien zendt de werkgever binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan, een afschrift daarvan aan de ambtenaar door de Koning aangewezen krachtens artikel 21.) (Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comité, wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis, § 1, van de Arbeidswet van 16 maart 1971 of bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen.) <W 1992-06-26/30, art. 109, 006; Inwerkingtreding : 10-07-1992> <W 1996-07-26/32, art. 41, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK IIIbis. - (Bijzondere regeling voor de overheidsdiensten waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel van toepassing is.) <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003>
```

### work-rules-act-1965 p-32bab221b13f5525e0fd6f06 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 13. Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever.
Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen.
Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers.
```

### work-rules-act-1965 p-14934ed1853f7af5150a274c (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 14.De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:
1° wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling.
De werkgever die gebruik maakt van de bij 1° hierboven bedoelde afwijking, moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft.
2° in geval van wijziging in de reglementsbepalingen betreffende:
a) de organisatie van de geneeskundige, farmaceutische en verplegingsdienst waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
b) de naam en het adres van de kas voor gezinsbijslag waarbij de werkgever is aangesloten;
c) de naam en het adres van de verlofkas waarbij de werkgever is aangesloten;
d) de naam en het adres van de verzekeringsmaatschappij of van de gemeenschappelijke kas waarbij de werkgever is aangesloten voor de schadeloosstelling van arbeidsongevallen;
e) het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers;
f) de naam van het hoofd van de dienst voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
g) de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
h) de namen van de leden van de ondernemingsraad;
i) de namen van de leden van de syndicale afvaardiging;
j) de naam van de geneesheer (geneesheren), belast met de geneeskundige, farmaceutische en verplegingsdienst, waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
k) de naam en het adres van de met de farmaceutische dienst belaste apothekers en van het ziekenhuis of van de kliniek waar de door een arbeidsongeval getroffene zich zal moeten laten verzorgen wanneer zijn toestand het vereist;
l) de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
m) de plaats waar de volgens hetzelfde reglement vereiste verbandkist zich bevindt;
n) de organisatie van de bij datzelfde reglement voorgeschreven medische diensten en vaccinaties;
o) de dagen ter vervanging van de feestdagen;
```

### work-rules-act-1965 p-ab9259e574e50e6d29c546af (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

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
Dossiernummer : 1965040801
Naar boven
Naar boven
```

### work-rules-act-1965 p-3544c67f2f558086927ae262 (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Titel
1965040816
8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen. (NOTA : Raadpleging van vroegere versies vanaf 01-09-1981 en tekstbijwerking tot 01-06-2026)
Publicatie: 5 mei 1965
Nummer: 1965040816
bladzijde: 5064
Dossiernummer: 1965-04-08/01
Inwerkingtreding : 1 juni 1965
31 gearchiveerde versies
33 uitvoeringbesluiten
```

### work-rules-act-1965 p-b870cd2065df1fdddc351c1c (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door 
[... 1826 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### social-penal-code-2010 p-bfd51b3244a2340e25fa920d (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
§ 1. Met een sanctie [4 van niveau 1]4 wordt bestraft, de werkgever [4 ...]4 die in overtreding met de wet van 8
april 1965 tot instelling van de arbeidsreglementen volgende bepalingen in het arbeidsreglement niet heeft
opgenomen :
1° de vermeldingen die worden opgelegd door de voormelde wet van 8 april 1965 betreffende de aanvang en
het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige
onderbreking van de arbeid [5 f betreffende het kader van de gewone arbeidstijd bestaande uit de dagen van de
week waarop arbeidsprestaties kunnen worden vastgesteld, het dagelijks tijdvak waarbinnen arbeidsprestaties
kunnen worden vastgesteld, de minimale en maximale dagelijkse arbeidsduur, en de normale en de maximale
wekelijkse arbeidsduur]5;
[3 1°/1 de vermeldingen die worden opgelegd door de voormelde wet van 8 april 1965 voor de deeltijdse
werknemers tewerkgesteld in het kader van een variabel werkrooster in de zin van artikel 11bis, derde lid, van de
wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]3
2° de plaats waar de persoon te bereiken is die aangewezen is om de eerste hulp te verlenen, overeenkomstig
het Algemeen Reglement voor de Arbeidsbescherming;
3° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
4° de coördinaten van de preventieadviseur [1 die gespecialiseerd is in de psychosociale aspecten van het
werk]1 [4 of de dienst voor preventie en bescherming op het werk waarvoor deze adviseur zijn opdrachten
uitoefent]4 en, in voorkomend geval, deze van de vertrouwenspersoon;
5° de toepasselijke procedures bij melding van feiten van geweld, pesterijen of ongewenst seksueel gedrag op
het werk.
```

### social-penal-code-2010 p-bb8d0a8245be14c27905fe4f (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
§ 2. Met een sanctie van niveau 1 wordt bestraft, de werkgever die, in overtreding met de wet van 8 april1965
tot instelling van de arbeidsreglementen, heeft nagelaten onderstaande elementen in het arbeidsreglement op te
nemen :
1° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;
[4 1°/1 De door de voormelde wet van 8 april 1965 opgelegde vermeldingen in verband met de wijze, het tijdstip
en de plaats van betaling van het loon;]4
2° [3 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de
werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijn waarbinnen tegen
ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze
punten regelen;]3
3° de duur van de jaarlijkse vakantie evenals de nadere regels voor toekenning van deze vakantie of de
verwijzing naar de wettelijke bepalingen terzake;
4° de data van de feestdagen;
5° de data van de jaarlijkse collectieve vakantie;
6° de namen van de leden van de ondernemingsraad;
Pagina 115 van 130 Copyright Belgisch S taatsblad 10-09-2026
7° de namen van de leden van het comité voor preventie en bescherming op het werk;
8° de namen van de leden van de vakbondsafvaardiging;
9° de namen van de geneesheren, aangewezen buiten degenen die behoren tot een medische, farmaceutische
of verplegingsdienst, en tot wie het slachtoffer van een arbeidsongeval zich kan wenden wanneer die zijn
```

### social-penal-code-2010 p-bf8dce8d3ca3b65ff3993dc3 (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
verblijfplaats heeft buiten de streek waar de medische, farmaceutische en verplegingsdienst of de als vast
erkende geneesheer gevestigd is;
10° het adres van de inspectiediensten waar de ambtenaren en beambten, belast met het toezicht op de
toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers,
kunnen worden bereikt;
11° [3 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de
onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve
arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair
orgaan waarin deze zijn gesloten;]3
12° [2 de identiteit van de persoon die verantwoordelijk is, met toepassing van de wettelijke bepalingen
betreffende het gebruik van de elektronische handtekening voor het sluiten van arbeidsovereenkomsten en het
elektronisch versturen en opslaan van bepaalde documenten in het kader van de individuele arbeidsrelatie, voor
de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en voor de
opslag van de elektronisch verstuurde documenten in het kader van de individuele arbeidsrelatie tussen
werkgever en werknemer, evenals voor het waarborgen van de toegang van de werknemer tot deze
elektronisch opgeslagen documenten, ook na de beëindiging van de arbeidsrelatie;]2
[3 13° het door de werkgever geboden recht op opleiding of de verwijzing naar de wettelijke of reglementaire
bepalingen of collectieve arbeidsovereenkomsten die dit recht regelen;
14° de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt.]3
[4 § 3. Met een sanctie van niveau 1 wordt bestraft de werkgever die, in geval van een glijdend uurrooster
```

### social-penal-code-2010 p-d09310e450ba4290581a0568 (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
voorzien in artikel 20ter van de arbeidswet van 16 maart 1971, de vermeldingen die opgelegd worden door de
wet van 8 april 1965 tot instelling van de arbeidsreglementen, niet heeft opgenomen in het arbeidsreglement.]4
----------
(1)<W 2016-02-29/09, art. 65, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2018-01-15/02, art. 23, 026; Inwerkingtreding : onbepaald>
(3)<W 2022-10-07/09, art. 44, 056; Inwerkingtreding : 10-11-2022>
(4)<W 2024-05-15/19, art. 107, 068; Inwerkingtreding : 01-07-2024>
(5)<W 2026-05-18/09, art. 12, 074; Inwerkingtreding : 01-06-2026>
```

### social-penal-code-2010 p-45b78460adf13790589b5532 (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 201. Vermeldingen in het arbeidsreglement
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c5a0e00693e5bd052c361646 (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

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
Dossiernummer : 2026051809
Naar boven
Naar boven
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-abe38a8be61fbd4d86700f45 (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Titel
2026201466
18 MEI 2026. - Wet houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 juni 2026
Nummer: 2026201466
bladzijde: 29768
Dossiernummer: 2026-05-18/09
Inwerkingtreding : 11 juni 2026
Deze tekst heeft de volgende teksten gewijzigd:
1971031602 2015205102 2010A09589
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-6491765f99fa656867a79d08 (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-0bdfc74aed8a9ef8bb04e6e2 (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 11. In artikel 157, eerste lid, van hetzelfde Wetboek, wordt de bepaling onder 1° opgeheven.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-67d14e3c31b3838ca624d8df (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 12. In artikel 201, § 1, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 15 mei 2024, wordt de bepaling onder 1° aangevuld met de woorden "of betreffende het kader van de gewone arbeidstijd bestaande uit de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld, het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld, de minimale en maximale dagelijkse arbeidsduur, en de normale en de maximale wekelijkse arbeidsduur".
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-22000d71dc37426c25c9a543 (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 13. Dit hoofdstuk treedt in werking op 1 juni 2026.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-9a37c3ad6bc7fee83cbf3104 (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 56 1333/ (2025/2026): 001: Wetsontwerp. 002: Amendementen. 003: Verslag van de eerste lezing. 004: Artikelen aangenomen in eerste lezing. 005: Amendementen. 006: Verslag van de tweede lezing. 007: Tekst aangenomen in tweede lezing. 008: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd Integraal verslag: 29 en 30 april 2026
```

### various-labour-provisions-act-2018-01-15 p-1553893e052bafe2ceb0a38a (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 22. In artikel 28 van het Sociaal Strafwetboek, gewijzigd bij de wetten van 15 februari 2012 en 29 februari 2016, worden de volgende wijzigingen aangebracht :
1° een paragraaf 1/1 wordt ingevoegd, luidende :
" § 1/1. Wanneer de in paragraaf 1 bedoelde informatiedragers zich niet op de arbeidsplaatsen of op andere plaatsen die aan hun toezicht zijn onderworpen, bevinden en deze informatiedragers vanuit deze plaatsen niet toegankelijk zijn via een informaticasysteem of via elk ander elektronisch apparaat, dient de werkgever, zijn aangestelde of zijn lasthebber de nodige maatregelen te treffen om aan de sociaal inspecteurs op hun vraag toegang te verschaffen tot deze informatiedragers.";
2° in paragraaf 2 worden de woorden "of tot de in paragraaf 1/1 bedoelde informatiedragers die vanuit deze plaatsen niet toegankelijk zijn via een informaticasysteem of via elk ander elektronisch apparaat" ingevoegd na de woorden "elektronisch apparaat".
```

### various-labour-provisions-act-2018-01-15 p-5ef6258063525e675a39eb8c (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 23. In artikel 201, § 2, van het Sociaal Strafwetboek wordt de bepaling onder 12° vervangen als volgt :
"12° de identiteit van de persoon die verantwoordelijk is, met toepassing van de wettelijke bepalingen betreffende het gebruik van de elektronische handtekening voor het sluiten van arbeidsovereenkomsten en het elektronisch versturen en opslaan van bepaalde documenten in het kader van de individuele arbeidsrelatie, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en voor de opslag van de elektronisch verstuurde documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer, evenals voor het waarborgen van de toegang van de werknemer tot deze elektronisch opgeslagen documenten, ook na de beëindiging van de arbeidsrelatie.".
Afdeling 5. - Inwerkingtreding
```

### various-labour-provisions-act-2018-01-15 p-92b8b930523e52df4f1b5468 (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 24. Dit hoofdstuk treedt in werking op dezelfde datum als die bepaald door de Koning voor de inwerkingtreding van artikel XII.25, § 5, derde lid, van het Wetboek van economisch recht.
HOOFDSTUK 6. -Vervanging van een arbeidsongeschikte werknemer die geleidelijk het werk herneemt
```

### various-labour-provisions-act-2018-01-15 p-210297ba3d8d164ce2471116 (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 25. Artikel 11ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 22 januari 1985 en gewijzigd bij de wet van 20 juli 1991, wordt aangevuld met een paragraaf 3, luidende :
" § 3. De bepalingen van paragraaf 1 kunnen eveneens worden toegepast wanneer een werknemer wordt in dienst genomen om een arbeidsongeschikte werknemer, die met toepassing van artikel 31/1 van deze wet tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert, te vervangen voor de arbeidsuren uit zijn normale arbeidsregeling waarop die arbeidsongeschikte werknemer geen arbeidsprestaties levert.".
HOOFDSTUK 7. -Wijzigingen van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### economic-law-code-2013 p-a6bb4307c7c4ecf0a7782f2d (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. XII.24. [1 Deze titel voert de verordening 910/2014 uit.
� 2. Deze titel legt bepaalde regels vast ter aanvulling van verordening 910/2014 in verband met het juridisch kader voor diensten van elektronische handtekening, elektronisch zegel, elektronische archivering, elektronische aangetekende zending en elektronische tijdstempel, verleend door een vertrouwensdienstverlener die in Belgi� gevestigd is, of voor een elektronische archiveringsdienst die voor eigen rekening door een openbare instantie of een natuurlijke persoon of rechtspersoon die in Belgi� gevestigd is, wordt uitgebaat.
De bepalingen van deze titel gelden onverminderd de bepalingen van de archiefwet van 24 juni 1955.
� 3. Bij toepassing van artikel 2, paragraaf 2, van verordening 910/2014 worden alle componenten die gebruikt worden voor elektronische handtekeningen, elektronische aangetekende zendingen, elektronische tijdstempel en elektronische archivering, die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State, geco�rdineerd op 12 januari 1973, in uitvoering van de opdrachten die hen zijn toevertrouwd door of krachtens een wet, uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen.
Echter, de artikelen 25, paragraaf 1, 41, paragraaf 1, en 43, paragraaf 1, van verordening 910/2014, zijn van toepassing op de componenten gebruikt voor elektronische handtekeningen, elektronische aangetekende zendingen en elektronische tijdstempel, als bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 5, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 2. [1 Algemene principes]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 6, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-b49010060ccb2e281a2222a5 (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. XII.25.[1 � 1. Behoudens andersluidende wettelijke bepalingen kan niemand verplicht worden rechtshandelingen te stellen via elektronische weg.
� 2. De begrippen die in deze titel voorkomen en die niet in artikel I.18. worden vermeld, worden begrepen in de zin van de definities van artikel 3 van verordening 910/2014.
� 3. Onverminderd de artikelen [3 8.19]3 en volgende van het Burgerlijk Wetboek en de wettelijke en reglementaire bepalingen betreffende de vertegenwoordiging van rechtspersonen, wordt een gekwalificeerd elektronisch zegel, aangewend in het kader van juridische akten die enkel door of tussen fysieke en/of rechtspersonen plaatsvinden die in Belgi� zijn gedomicilieerd of gevestigd, gelijkgesteld met de handgeschreven handtekening van de natuurlijke persoon die de rechtspersoon die het zegel heeft aangemaakt, vertegenwoordigt.
� 4. Het rechtsgevolg van een elektronisch archief en de toelaatbaarheid ervan in juridische procedures als bewijsmiddel mag niet worden ontkend op grond van het enkele feit dat het archief elektronisch is of niet aan de eisen voor een gekwalificeerde elektronische archiveringsdienst voldoet.
� 5. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een verplichting tot het bewaren van gegevens of documenten wordt opgelegd, aan deze verplichting geacht te zijn voldaan door gebruik te maken van een gekwalificeerde elektronische archiveringsdienst.
Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen worden de elektronische gegevens die door middel van een gekwalificeerde elektronische archiveringsdienst worden bewaard, geacht zo te zijn bewaard dat ze gevrijwaard worden tegen elke wijziging, behoudens wijzigingen betreffende de drager of het elektronische formaat ervan.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een verplichting tot het bewaren van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde elektronische archiveringsdienst, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 6. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt een digitaal afschrift, gemaakt van een document op papieren drager, geacht een getrouw en duurzaam afschrift te zijn wanneer het gerealiseerd en bewaard wordt door middel van een gekwalificeerde elektronische archiveringsdienst. In dat geval is de vernietiging van het papieren origineel toegelaten, onder voorbehoud van de toepassing van de wettelijke en reglementaire bepalingen betreffende de bewaring en verwijdering van archieven van de openbare sector, in het bijzonder van artikel 5 van de archiefwet van 24 juni 1955.
� 7. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een aangetekende zending wordt opgelegd, geacht aan deze verplichting te zijn voldaan door gebruik te maken van een dienst van gekwalificeerde elektronische aangetekende zending.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een aangetekende zending wordt opgelegd, gebruik gemaakt van een gekwalificeerde dienst van elektronische aangetekende zending, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 8. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een verplichting tot datering van gegevens of documenten wordt opgelegd, geacht aan deze verplichting te zijn voldaan door gebruik te maken van een gekwalificeerde dienst van elektronische tijdstempel.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een verplichting tot datering van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde dienst van elektronische tijdstempel, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 9. Een vertrouwensdienstverlener kan op geen enkel moment rechtstreeks of onrechtstreeks laten verstaan dat hij een gekwalificeerde vertrouwensdienst verleent als hij zich niet houdt aan de bepalingen van verordening 910/2014, de bepalingen van deze titel en deze van zijn bijlagen, met betrekking tot deze diensten.
� 10. Onder voorbehoud van de toepassing van artikel [3 8.22]3 van het Burgerlijk Wetboek mag een verlener van een dienst van gekwalificeerde of niet gekwalificeerde elektronische tijdstempel op geen enkel moment, rechtstreeks of onrechtstreeks, laten verstaan dat zijn dienst een vaste dagtekening verleent.
� 11. De elektronische handtekening van de certificaathouder kan worden gematerialiseerd in een equivalent dat voldoet aan de eisen van artikel 26 van verordening 910/2014.
� 12. Het elektronische zegel van de certificaathouder kan worden gematerialiseerd in een equivalent dat voldoet aan de eisen van artikel 36 van verordening 910/2014.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 7, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2016-07-21/40, art. 7, 037; Inwerkingtreding : onbepaald (KB 2016-09-14/06, art. 1)>
(3)<W 2019-04-13/28, art. 38, 090; Inwerkingtreding : 01-11-2020>
```

### economic-law-code-2013 p-de7349e7f22560d539a160b3 (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. XII.26. [1 Onverminderd andere wettelijke of reglementaire bepalingen is de vertrouwensdienstverlener die het certificaat van elektronische handtekening heeft afgegeven ertoe gehouden, wanneer de houder van het certificaat een pseudoniem gebruikt, de gegevens betreffende de identiteit van de titularis waarover hij beschikt en die nodig zijn voor het opsporen en vaststellen van inbreuken, mee te delen aan de bevoegde administratieve of gerechtelijke overheden, wanneer zij daarom verzoeken.
Een in Belgi� gevestigde houder van het gekwalificeerde certificaat voor elektronisch zegel stelt de noodzakelijke maatregelen in werking om de naam, de hoedanigheid en de volmachten van de natuurlijke persoon die de rechtspersoon vertegenwoordigt en die praktisch gebruik maakt van het gekwalificeerde elektronische zegel, te kunnen weergeven zodanig dat telkens dat zegel gebruikt wordt, de titularis en, desgevallend, de bevoegde administratieve of gerechtelijke overheden die in het kader van het opsporen en vaststellen van inbreuken optreden, de identiteit en de vertegenwoordigingsvolmachten van de natuurlijke persoon kunnen vaststellen.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 8, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 3. - [1 Eisen voor elektronische archiveringsdiensten]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 9, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 6.(§ 1.) Het arbeidsreglement moet vermelden: <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
1° [8 hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur.]8
Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven.
[1 Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster, in de zin van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden vermeld :
a) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
b) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur; wanneer ook de deeltijdse arbeidsregeling variabel is, wordt bovendien de minimale en maximale wekelijkse arbeidsduur vermeld;
d) de wijze waarop en de termijn waarbinnen de deeltijdse werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters. Dit bericht bepaalt de individuele werkroosters en moet schriftelijk worden vastgesteld en gedateerd door de werkgever, zijn lasthebbers of aangestelden; het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers. De termijn van [5 zeven werkdagen]5 kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan [5 drie werkdagen]5.]1
(In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van :
a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd; <W 1994-12-21/31, art. 80, 008; Inwerkingtreding : 02-01-1995>
b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;
c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid.) <W 1985-01-22/30, art. 86, 003>
Wat de ondergrondse werken in de mijnen, graverijen en groeven betreft, wordt de vermelding van de aanvang en van de gewone arbeidsdag vervangen door de vermelding van de uren waarop het afdalen en het opstijgen van elke ploeg een aanvang respectievelijk een einde neemt.
Met betrekking tot de werknemers die in de lokalen van de onderneming slechts aanwezig zijn om er grondstoffen en alle andere voorwerpen of documenten betreffende hun arbeid te nemen of om er de opbrengst van hun arbeid of enig ander document dienaangaande te brengen wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;
(Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst die niet onder de toepassing valt van Hoofdstuk III, afdelingen 1 en 2, van de arbeidswet van 16 maart 1971 : de in voorkomend geval geldende variabele uurroosters met vermelding van de vastgestelde grenzen in dit verband en met verwijzing naar de betrokken teksten.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
2° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;
```

### work-rules-act-1965 p-b02ac756b6b83d0db22bbfa4 (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
3° de wijze, het tijdstip en de plaats van betaling van het loon;
4° a) [2 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijn waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]2
b) de dringende redenen die de verbreking van de overeenkomst door de ene of de andere partij zonder opzegging rechtvaardigen, onder voorbehoud van de beoordelingsbevoegdheid van de rechtbanken;) <W 2000-08-12/62, art. 197, 013; Inwerkingtreding : 10-09-2000>
5° de rechten en plichten van het toezichthoudend personeel;
6° de straffen, het bedrag en de bestemming van de geldboeten en de tekortkomingen die zij bestraffen;
7° het beroep dat openstaat voor de werknemers die een klacht in te dienen of een opmerking te maken hebben in verband met de hun betekende straffen of die deze laatste betwisten;
8° de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
9° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
10° (a) de duur van de jaarlijkse vakantie evenals de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake;
b) de data van de jaarlijkse collectieve vakantie;) <W 2000-08-12/62, art. 198, 013; Inwerkingtreding : 10-09-2000>
[6 c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;"]6
11° de namen van de leden van de ondernemingsraad;
12° de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
13° de namen van de leden van de syndicale afvaardiging;
14° de namen van de geneesheren, aangewezen buiten degenen die behoren tot een medische, farmaceutische of verplegingsdienst, tot wie de door een arbeidsongeval getroffene zich kan wenden, wanneer deze zijn verblijfplaats heeft buiten de streek waar de medische, farmaceutische en verplegingsdienst of de als vast erkende dokter gevestigd is;
15° het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers.
(16° [3 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]3
(17° de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie;) <W 2007-06-03/81, art. 24, 020; Inwerkingtreding : 02-08-2007>
[4 18° het door de werkgever geboden recht op opleiding of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die dit regelen;
19° de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt;]4
```

### work-rules-act-1965 p-48a6757a7bf9ea857c74271e (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
[7 20° de procedure voor het onderhouden van contact met arbeidsongeschikte werknemers bedoeld in artikel I.4-71/2 van de codex over het welzijn op het werk.]7
(§ 2. Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst kan, voor de toepassing van § 1, in voorkomend geval verwezen worden naar de teksten die van toepassing zijn.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2017-03-05/03, art. 56, 025; Inwerkingtreding : 01-10-2017>
(2)<W 2022-10-07/09, art. 13, 028; Inwerkingtreding : 10-11-2022>
(3)<W 2022-10-07/09, art. 14, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 15, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2022-10-03/06, art. 2, 029; Inwerkingtreding : 20-11-2022>
(6)<W 2023-07-17/08, art. 3, 030; Inwerkingtreding : 01-01-2024>
(7)<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>
(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>
```

### various-labour-provisions-act-2018-01-15 p-9a029ace051d70c3c019f13d (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 19. In artikel 16 van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, gewijzigd bij de wet van 21 juli 2016, wordt paragraaf 3 vervangen als volgt :
" § 3. - Documenten die in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer elektronisch worden verstuurd, worden opgeslagen bij een verlener van een elektronische archiveringsdienst of, bij ontstentenis hiervan, bij de werkgever die voor eigen rekening zulk een dienst uitbaat. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd.
Na afloop van deze periode van vijf jaar maakt de verlener van de elektronische archiveringsdienst of, bij ontstentenis hiervan, de werkgever die een dergelijke dienst voor eigen rekening uitbaat, die documenten in een leesbare en gebruiksklare vorm over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17° en 18°, van het Wetboek van economisch recht.
De verlener van een elektronische archiveringsdienst of, bij ontstentenis hiervan, de werkgever die een dergelijke dienst voor eigen rekening uitbaat, dient te voldoen aan de voorwaarden inzake het verlenen van diensten van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.".
Afdeling 3. - Informatie aan de werknemers over de persoon die verantwoordelijk is voor de elektronische archivering
```

### various-labour-provisions-act-2018-01-15 p-4255500b644771ffd650879f (cited by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 20. In artikel 6, § 1, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt de bepaling onder 17° vervangen als volgt :
"17° de identiteit van de persoon die verantwoordelijk is, met toepassing van de wettelijke bepalingen betreffende het gebruik van de elektronische handtekening voor het sluiten van arbeidsovereenkomsten en het elektronisch versturen en opslaan van bepaalde documenten in het kader van de individuele arbeidsrelatie, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en voor de opslag van de elektronisch verstuurde documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer, evenals voor het waarborgen van de toegang van de werknemer tot deze elektronisch opgeslagen documenten, ook na de beëindiging van de arbeidsrelatie.".
```

### various-labour-provisions-act-2018-01-15 p-c51cc8784af1cfa7271db4f7 (context by lk-f9f373e8-83ab-4e9a-8d0a-ae7d76eb6d33)

```text
Art. 21. In artikel 14 van dezelfde wet, laatstelijk gewijzigd bij de wet van 28 februari 2014, wordt de bepaling onder u) vervangen als volgt :
"u) de identiteit van de persoon die verantwoordelijk is, met toepassing van de wettelijke bepalingen betreffende het gebruik van de elektronische handtekening voor het sluiten van arbeidsovereenkomsten en het elektronisch versturen en opslaan van bepaalde documenten in het kader van de individuele arbeidsrelatie, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en voor de opslag van de elektronisch verstuurde documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer, evenals voor het waarborgen van de toegang van de werknemer tot deze elektronisch opgeslagen documenten, ook na de beëindiging van de arbeidsrelatie.".
Afdeling 4. - Wijzigingen van het Sociaal Strafwetboek
```

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-2b09051b-99e8-4eef-9626-773bec983aac, lk-5dc70d0b-7a98-4442-bf97-f7b7f9cc8784, lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 12.[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (cited by lk-2b09051b-99e8-4eef-9626-773bec983aac, lk-5dc70d0b-7a98-4442-bf97-f7b7f9cc8784, lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 12 TOEKOMSTIG RECHT.
[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken [3 , waarvan hij de verwerkingsverantwoordelijke is,]3 ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
[3 § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.]3
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
(3)<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>
```

### social-security-act-1969 p-810194da1ba63880aac46468 (context by lk-2b09051b-99e8-4eef-9626-773bec983aac, lk-5dc70d0b-7a98-4442-bf97-f7b7f9cc8784)

```text
Art. 13. De Rijksdienst voor maatschappelijke zekerheid mag een mechanografische dienst oprichten en die ter beschikking stellen van de instellingen bedoeld bij artikel 19. Hij kan zich eveneens verenigen met genoemde instellingen met het oog op de oprichting ervan. De werkingskosten van deze dienst worden onder die verschillende instellingen verdeeld.
Deze Rijksdienst kan eveneens de uitvoering van mechanografische werkzaamheden aan een private instelling toevertrouwen, op voorwaarde dat hij bij deze instelling over een permanent vertegenwoordiger beschikt, die met het regelmatig toezicht op deze voor zijn rekening uitgevoerde werkzaamheden wordt belast. Het Beheerscomité van de Rijksdienst duidt die permanente vertegenwoordiger aan onder de leidende ambtenaren van die dienst en met de goedkeuring van de Minister die de sociale voorzorg in zijn bevoegdheid heeft. (...) <W 1996-04-29/32, art. 133, 011; Inwerkingtreding : 01-01-1999>
HOOFDSTUK III. - BIJDRAGEN VOOR SOCIALE ZEKERHEID.
Afdeling 1. - Berekening van de bijdragen.
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-2b09051b-99e8-4eef-9626-773bec983aac, lk-5dc70d0b-7a98-4442-bf97-f7b7f9cc8784)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-2b09051b-99e8-4eef-9626-773bec983aac, lk-5dc70d0b-7a98-4442-bf97-f7b7f9cc8784)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-2b09051b-99e8-4eef-9626-773bec983aac, lk-5dc70d0b-7a98-4442-bf97-f7b7f9cc8784)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5, lk-78ea0afe-fcec-4587-8031-63462a9dc683; excerpt; retrieve the complete passage with source.passages)

```text
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het
[... 3974 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5, lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5, lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5)

```text
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
[16 § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5)

```text
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-2cb6eaeb3ed75a7ea7fd01ac (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0)

```text
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald >
(15)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>
```

### royal-decree-2007-12-27 p-50922e6c6af405d324353960 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Art. 28.
<Opgeheven bij W 2022-02-28/04, art. 22, 011; Inwerkingtreding : 12-11-2020>
```

### royal-decree-2007-12-27 p-6f180d02a8a4d740c76cd78a (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Art. 29.De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en
de onderaannemers vrijstellen van betaling van de sommen die krachtens [1 de artikelen 30bis, § 8, en 30ter, §
8,]1 van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast, wanneer zij aantonen dat zij in de
onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van
verantwoorde overmacht.
De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten
name van de overtreders en voor zover geen enkele inbreuk op de wetgeving inzake sociale zekerheid of inzake
werkloosheid of op de sociale wetgeving werd vastgesteld die verband houdt met de werken die niet
overeenkomstig [1 de artikelen 30bis, § 7, en 30ter, § 7,]1 van de genoemde wet werden gemeld.
De krachtens [1 de artikelen 30bis, § 8, en 30ter, § 8, ]1 van die wet toegepaste som kan tot 50 pct. worden
verminderd wanneer de niet-naleving van de verplichting van de aannemer of diegene die met hem wordt
gelijkgesteld en de onderaannemer die een beroep heeft gedaan op een andere onderaannemer als uitzonderlijk
kan worden beschouwd en voor zover ze de verplichtingen naleven die zijn voorgeschreven door de wet van 27
juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de verplichtingen voorgeschreven door het koninklijk
besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van
```

### royal-decree-2007-12-27 p-f9d1a16d1e12ded46b5395e2 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
----------
(1)<KB 2013-07-17/22, art. 8, 005; Inwerkingtreding : 01-09-2013>
HOOFDSTUK V. - Melding van werken aan de Rijksdienst voor Sociale Zekerheid.
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5, lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### royal-decree-2007-12-27-gazette p-4c965ae89185548123f35deb (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Art. 28. L’Office national de Sécurité sociale peut accorder dispense Art. 28. De Rijksdienst voor Sociale Zekerheid kan gehele vrijstel-
totale de la majoration, qui vient s’ajouter à la retenue encore à verser, ling verlenen van de bijslag die komt bovenop de alsnog te betalen
prévue par l’article 30bis, § 5, de la loi du 27 juin 1969 précitée, lorsque inhouding, bepaald in artikel 30bis, § 5, van vermelde wet van
l’entrepreneur ou les sous-traitants ne sont pas débiteurs de cotisations 27 juni 1969, wanneer de aannemer en de onderaannemers geen
de sécurité sociale. schuldenaar zijn van bijdragen voor sociale zekerheid.
Dispense de 50 p.c. de ladite majoration peut être accordée lorsque le Vrijstelling van 50 pct. van deze opslag kan worden verleend
non-paiement est la conséquence de circonstances exceptionnelles. wanneer de niet-betaling het gevolg is van uitzonderlijke omstandig-
heden.
```

### royal-decree-2007-12-27-gazette p-7092b0b16fc1422e3b900667 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Art. 29. L’Office national de Sécurité sociale peut exonérer l’entre- Art. 29. De Rijksdienst voor Sociale Zekerheid kan de aannemer of
preneur ou celui qui y est assimilé et les sous-traitants du paiement des diegene die met hem wordt gelijkgesteld en de onderaannemers
sommes appliquées en vertu de l’article 30bis, § 8, de la loi du vrijstellen van betaling van de sommen die krachtens artikel 30bis, § 8,
27 juin 1969 précitée à l’article 1er, lorsqu’ils établissent qu’ils ont été van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast,
dans l’impossibilité de remplir leurs obligations dans les délais en wanneer zij aantonen dat zij in de onmogelijkheid verkeerden hun
raison d’un cas de force majeure dûment justifié. verplichtingen binnen een redelijke termijn na te komen ingevolge een
geval van verantwoorde overmacht.
L’exonération peut également être accordée lorsqu’il s’agit d’une De vrijstelling kan ook worden toegekend wanneer het gaat om een
première infraction à cette disposition dans le chef du contrevenant et eerste overtreding op die bepalingen ten name van de overtreders en
pour autant qu’en rapport avec les travaux non renseignés conformé- voor zover geen enkele inbreuk op de wetgeving inzake sociale
ment au prescrit de l’article 30bis, § 7, de la loi précitée, aucune zekerheid of inzake werkloosheid of op de sociale wetgeving werd
infraction à la législation de la sécurité sociale ou du chômage ou à la vastgesteld die verband houdt met de werken die niet overeenkomstig
législation sociale n’a été constatée. artikel 30bis, § 7, van de genoemde wet werden gemeld.
La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut De krachtens artikel 30bis, § 8, van die wet toegepaste som kan tot
être diminuée de 50 p.c. lorsque le non-respect de l’obligation de 50 pct. worden verminderd wanneer de niet-naleving van de verplich-
l’entrepreneur ou celui qui y est assimilé et du sous-traitant qui a fait ting van de aannemer of diegene die met hem wordt gelijkgesteld en de
appel à un autre sous-traitant peut être considéré comme exceptionnel onderaannemer die een beroep heeft gedaan op een andere onderaan-
et qu’ils se sont conformés aux obligations prescrites par la loi du nemer als uitzonderlijk kan worden beschouwd en voor zover ze de
27 juin 1969 et ses arrêtés d’exécution, ainsi qu’aux obligations verplichtingen naleven die zijn voorgeschreven door de wet van
prescrites par l’arrêté royal du 5 novembre 2002 instaurant une 27 juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de
```

### royal-decree-2007-12-27-gazette p-022b0220d004bc4ce915502a (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
déclaration immédiate de l’emploi, en application de l’article 38 de la verplichtingen voorgeschreven door het koninklijk besluit van 5 novem-
loi du 26 juillet 1996 portant modernisation de la sécurité sociale et ber 2002 tot invoering van een onmiddellijke aangifte van tewerkstel-
assurant la viabilité des régimes légaux des pensions. ling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot
modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
CHAPITRE V. — Communication de travaux HOOFDSTUK V. — Melding van werken
à l’Office national de Sécurité sociale aan de Rijksdienst voor Sociale Zekerheid
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0)

```text
§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en
de eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn
beëindigd, het materiaal en de werknemers van de betrokken aannemer(s) zich niet langer gerechtvaardigd op
de werf bevinden en de werf is opgekuist.
Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de
onderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de
aannemer een aanvang te nemen.
Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid
van de bedoelde onderaannemer op de werf niet langer gerechtvaardigd is omdat de bestelde werken zijn
beëindigd omdat de bestelde werken zijn beëindigd, het materiaal en de werknemers van de betrokken
aannemer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf is opgekuist.
----------
(1)<KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>
```

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0)

```text
Art. 31.Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een
onderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde
waarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1. [1 Artikel 30bis, § 7 is ook niet van
toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde
werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00
EUR.]1
----------
(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>
Pagina 7 van 9 Copyright Belgisch S taatsblad 18-02-2026
HOOFDSTUK VI. - Overgangsbepalingen.
```

### royal-decree-2007-12-27 p-51f7cd8e1176127c7ea6cd78 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0)

```text
Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de aannemers de aanvragen tot registratie
rechtstreeks bij de bevoegde registratiecommissie of bij de centrale registratiecommissie indienen tot en met de
laatste dag van het trimester binnen hetwelk het in die bepaling vermelde centraal informaticaplatform
operationeel is geworden.
```

### rsz-catena-chain-declaration-faq p-b6db50a680cb8d09b84670a7 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Wat aangeven?
Moet ik schoonmaakwerkzaamheden van onroerende goederen (die onder de programmawet van 26/12/2022 vallen) aangeven?
De schoonmaakwerkzaamheden die onder de programmawet van 26/12/2022 vallen, zijn werken in onroerende staat. Het doel van deze activiteiten is het reinigen van een onroerend goed voor rekening van derden en ze moeten worden aangegeven volgens dezelfde drempelbedragen die gelden voor onroerende werken, art. 30bis van de wet van 27/06/1969 (€30.000 zonder onderaannemer, €5.000 met één onderaannemer, altijd met meer dan één onderaannemer).
Het genereren van een aangifte van werken is standaard technisch mogelijk, ongeacht het bedrag van het contract.
Moet het einde van een bepaald werk gemeld worden en hoe?
Een werkmelding waarvan de opgegeven einddatum bereikt is krijgt automatisch de status “afgesloten”. Als de werken op die datum effectief beëindigd zijn, moet de aangever geen actie ondernemen. Als dat niet het geval is, moet de einddatum aangepast worden door de werkmelding te wijzigen via de onlinedienst Aangifte van werken. De aannemer heeft hiervoor een gebruikersnaam en een paswoord nodig. Indien hij nog geen login ontvangen heeft, kan hij schriftelijk, via e-mail of via fax een wijziging van zijn werkmelding vragen aan de diensten 30bis van de RSZ.
Faxnummer sectie: 025093801
E-mailadres sectie: ad2-sectie30bis@onssrszlss.fgov.be
Moet de begin- en einddatum van de tussenkomst van onderaannemers gemeld worden?
Het aangeven van de begin- en einddatum van de tussenkomst van onderaannemers is voorlopig facultatief. Als men deze data toch meldt, geeft men de begindatum van de eerste tussenkomst aan en de einddatum van de laatste tussenkomst (in opdracht van dezelfde aannemer of onderaannemer). In geval van veranderingen inzake tussenkomst kan men de einddatum steeds wijzigen (indien men over een gebruikersnaam en een paswoord beschikt).
Moet het poetsen van werfketen gemeld worden?
Het hangt ervan af of deze werfketen onroerend zijn of niet. Indien het gaat om verplaatsbare lokalen, dan is het poetsen ervan geen werk in onroerende staat. Gaat het om lokalen die niet zonder schade aan te brengen kunnen verwijderd worden, dan gaat het om het schoonmaken van onroerende goederen en moet dit wel gemeld worden.
Moeten landmeters, veiligheidscoördinatoren, studiebureaus en andere dienstverrichters gemeld worden als onderaannemer?
Neen.
Enkel onderaannemers die werken in onroerende staat uitvoeren, moeten in toepassing van artikel 30 bis van de wet van 27 juni 1969 gemeld worden aan de RSZ.
Ondernemingen die enkel diensten verstrekken, vallen niet onder de meldingsplicht in het kader van artikel 30bis.
Gaat het om werken op een tijdelijke of mobiele bouwplaats? Meld dan in de rubriek ‘Bouwdirecties’ de gegevens van:
de bouwdirectie verantwoordelijk voor het ontwerp, en
de bouwdirectie verantwoordelijk voor de controle op de uitvoering.
Wanneer de werken op een tijdelijke of mobiele bouwplaats door meer dan één aannemer uitgevoerd worden, is de aanstelling van een veiligheids- en gezondheidscoördinator ontwerp en/of verwezenlijking verplicht. Meld in dat geval ook de gegevens van deze coördinatoren in de rubriek ‘Bouwdirecties’.
```

### rsz-catena-chain-declaration-faq p-d82cab9b44277444b636d4dc (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Moeten werken in opdracht van een natuurlijke persoon voor privédoeleinden gemeld worden?
Ja. Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren. De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969, d.w.z. hij moet geen inhoudingen toepassen t.a.v. zijn aannemer.
Moeten werken uitgevoerd in opdracht van een Belgische onderneming zonder ondernemingsnummer aangegeven worden?
Ja. Werken in opdracht van een Belgische onderneming zonder Belgisch ondernemingsnummer moeten ook aangegeven worden door de aannemer. Deze aannemer moet de gegevens van de onderneming manueel invoeren.
Moeten onderaannemers zonder personeel gemeld worden?
Ja. Als de onderaannemer werken uitvoert die onder het toepassingsgebied vallen, dan maakt het niet uit of hij al dan niet personeel tewerkstelt dat onderworpen is aan de sociale zekerheid.
```

### rsz-catena-chain-declaration-faq p-1955a1c739da6f80118266e8 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Tijdelijke oplossing voor (tijdelijke) maatschappen
Waarom bieden we een tijdelijke oplossing voor (tijdelijke) maatschappen aan?
Na een aantal technische aanpassingen aan de onlinedienst ‘Check in at work’ werd onze aandacht gevestigd op de moeilijkheden waarmee (tijdelijke) maatschappen sindsdien kampen.
Om hieraan tegemoet te komen stellen wij een tijdelijke oplossing voor die de impact van deze wijzigingen verzacht tot 1 april 2027.
Voor werken in onroerende staat en de levering van stortklaar beton zal er namelijk vanaf 1 april 2027 gebruikgemaakt worden van de onlinediensten ‘Catena’ voor de ketenaangifte en ‘Check in and out at work’ voor aanwezigheidsregistratie. Deze tijdelijke oplossing zal dan niet langer nodig zijn.
Wat houdt de tijdelijke oplossing voor (tijdelijke) maatschappen precies in?
In de onlinedienst ‘Aangifte van werken’ kan de (tijdelijke) maatschap op de aangifte vervangen worden door een andere onderneming die deel uitmaakt van de (tijdelijke) maatschap. Deze wijziging moet aangevraagd worden bij de directie Financiële Analyse en Contractanten (FINACO) van de Rijksdienst voor Sociale Zekerheid (RSZ) via e-mail naar finaco@onssrszlss.fgov.be.
Hierbij moet duidelijk de volgende informatie worden meegegeven:
het aangiftenummer waarvoor de wijziging dient te gebeuren,
het ondernemingsnummer van de (tijdelijke) maatschap dat vervangen moet worden, en
het ondernemingsnummer waardoor de tijdelijke maatschap wordt vervangen.
Gelieve meerdere wijzigingen zoveel mogelijk te bundelen en samen, in één aanvraag, door te geven in een overzichtelijke lijst om de administratieve opvolging te vereenvoudigen.
De RSZ zal manueel enkel de wijzigingen doorvoeren die werden aangevraagd. Op deze manier geven ondernemingen zelf de toestemming, met instemming van alle maten die tot de (tijdelijke) maatschap behoren, om de wijziging door te voeren en bepalen zij zelf aan welke maat de toegang verleend wordt. Bovendien kunnen ondernemingen altijd zelf beslissen welke werkmethode ze gebruiken.
Het uitvoeren van de wijziging op de aangifte zal steeds worden vergezeld van een opmerking die verwijst naar deze tijdelijke oplossing. Na het uitvoeren van de aangevraagde wijzigingen zal de aanvrager steeds een bevestiging via e-mail ontvangen.
Alle aangevraagde wijzigingen worden door de directie FINACO bijgehouden, zodat ze vanaf 1 april 2027 weer ongedaan gemaakt kunnen worden in Catena.
Wat zijn de gevolgen van deze tijdelijke oplossing?
Bij de vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ behoudt de (tijdelijke) maatschap de eigen juridische verplichtingen en verantwoordelijkheden. De vervangende onderneming zal deze niet overnemen. Deze vervanging is namelijk enkel technisch van aard. Ze heeft als doel om een onderneming die deel uitmaakt van een (tijdelijke) maatschap, eenvoudiger toegang te geven tot de geregistreerde gegevens in ‘Check in at work’ van die (tijdelijke) maatschap, totdat er kan overgeschakeld worden naar een duurzame oplossing in de nieuwe onlinediensten.
De vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ heeft als gevolg dat (indien van toepassing) nieuwe aanwezigheidsregistraties op het ondernemingsnummer van de (tijdelijke) maatschap die werd vervangen, anomalieën genereren. Het blijft echter van belang om de aanwezigheidsregistraties correct uit te voeren.
Wat zijn de verschillende mogelijkheden?
De (tijdelijke) maatschap vervangen door de technische aangever
```

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-5dc70d0b-7a98-4442-bf97-f7b7f9cc8784, lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-78ea0afe-fcec-4587-8031-63462a9dc683, lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-424d09a327f43f5b968f6e03 (context by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857, lk-bda29778-fa3e-451d-9818-d1842019ef25)

```text
Art. 29bis.
<Opgeheven bij W 2015-07-20/13, art. 5, 058; Inwerkingtreding : 01-09-2015>
```

### social-security-act-1969 p-847566d99cea4f6023123711 (cited by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857)

```text
Art. 30.<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel 28, § 1bis, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857, lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### programme-act-2026-05-30-justel p-795f3f2fbb20e59b5fbb2de6 (context by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857)

```text
Art. 117. In artikel 29, eerste lid, van dezelfde wet, vervangen bij de wet van 27 december 2005 en gewijzigd bij de wet van 22 december 2008, worden de woorden "bij artikel 21" vervangen door de woorden "bij de artikelen 21, 21/1 en 21/2".
```

### programme-act-2026-05-30-justel p-fbb5d733abbba787d77ae308 (cited by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857)

```text
Art. 118. In artikel 30, eerste lid, van dezelfde wet, vervangen bij de wet van 25 januari 1999 en gewijzigd bij de wet van 20 juli 2015, worden de woorden "artikel 28, § 1bis" vervangen door de woorden "artikel 28, § 2".
```

### programme-act-2026-05-30-justel p-9f7f7193a9507192b582267c (cited by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857)

```text
Art. 119. Dit hoofdstuk treedt in werking op 1 januari 2027, met uitzondering van:
1° artikel 116 dat in werking treedt op de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad;
2° artikel 117 dat in werking treedt op 1 januari 2028.
HOOFDSTUK 6. - Forfaitaire bijdragevermindering voor vaste werknemers met een voltijdse arbeidsovereenkomst in de horeca
```

### programme-act-2026-05-30-justel p-548f459bf74b4fb541929638 (context by lk-89fd86ba-7db0-45dc-901f-e6a6d189e857)

```text
Art. 120. In titel IV, hoofdstuk 7, afdeling 3, van de programmawet (I) van 24 december 2002 wordt onderafdeling 9, die het artikel 353bis/8 bevat, ingevoegd bij de wet van 11 november 2013, opgeheven.
```

### social-security-act-1969 p-ce48f8bf9c2ce0e0b4b8a437 (context by lk-bda29778-fa3e-451d-9818-d1842019ef25)

```text
Art. 28.<W 2005-12-27/30, art. 82, 026; Inwerkingtreding : 09-01-2006> § 1. De werkgever die de bijdragen niet binnen de door de Koning vastgestelde termijnen stort, is aan de inningorganisme van de socialezekerheidsbijdragen een bijdrageopslag en (een verwijlinterest van 7 pct. verschuldigd, waarvan de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld). <W 2008-06-08/30, art. 43, 1°, 035; Inwerkingtreding : 01-01-2009>
De bijdrageopslag mag evenwel niet meer bedragen dan 10 pct. van de verschuldigde bijdragen (...). <W 2008-06-08/30, art. 43, 2°, 035; Inwerkingtreding : 01-01-2009>
§ 2 De werkgever die de voorschotten van bijdragen niet binnen de door de Koning vastgestelde termijn stort, is aan de inningorganisme van de socialezekerheidsbijdragen een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
§ 3. De Koning bepaalt ook de voorwaarden waaronder de inningorganisme van de socialezekerheidsbijdragen de werkgever vrijstelling of vermindering mag verlenen van de vaste vergoeding, de bijdrageopslag en de verwijlinteresten, voor zover de werkgever zich niet in een van de in artikel 38, § 3octies, eerste lid, van de voornoemde wet van 29 juni 1981 beschreven situaties bevindt.
[1 Het beroep tegen deze beslissing van het inningsorganisme van de socialezekerheidsbijdragen inzake vrijstelling of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 3, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-35f772e8f248f90b23f82edb (cited by lk-bda29778-fa3e-451d-9818-d1842019ef25)

```text
Art. 29.<W 2005-12-27/30, art. 82, 026; Inwerkingtreding : 09-01-2006> De werkgever (of de curator) die de aangifte, beoogd bij artikel 21, niet binnen de reglementaire termijnen doet geworden, of die een onvolledige of onjuiste verklaring laat geworden is aan de inningorganisme van de socialezekerheidsbijdragen een vergoeding verschuldigd waarvan het bedrag en de voorwaarden inzake toepassing bij koninklijk besluit worden vastgesteld. <W 2008-12-22/32, art. 93, 1°, 038; Inwerkingtreding : 01-01-2009>
De Koning bepaalt ook de voorwaarden waaronder de inningorganisme van de socialezekerheidsbijdragen aan de werkgever (of de curator) de kwijtschelding of de vermindering van de vergoeding beoogd in het eerste lid kan toekennen, voor zover de werkgever (of de curator) zich niet in een van de in artikel 38, § 3octies, eerste lid, van de voornoemde wet van 29 juni 1981 beschreven situaties bevindt. <W 2008-12-22/32, art. 93, 2° 038; Inwerkingtreding : 01-01-2009>
[1 Het beroep tegen deze beslissing inzake kwijtschelding of vermindering van het inningsorganisme van de socialezekerheidsbijdragen dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 4, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-2b237185ca00571803517f4a (cited by lk-bda29778-fa3e-451d-9818-d1842019ef25)

```text
Art. 29 TOEKOMSTIG RECHT.
<W 2005-12-27/30, art. 82, 026; Inwerkingtreding : 09-01-2006> De werkgever (of de curator) die de aangifte, beoogd [2 bij de artikelen 21, 21/1 en 21/2]2, niet binnen de reglementaire termijnen doet geworden, of die een onvolledige of onjuiste verklaring laat geworden is aan de inningorganisme van de socialezekerheidsbijdragen een vergoeding verschuldigd waarvan het bedrag en de voorwaarden inzake toepassing bij koninklijk besluit worden vastgesteld. <W 2008-12-22/32, art. 93, 1°, 038; Inwerkingtreding : 01-01-2009>
De Koning bepaalt ook de voorwaarden waaronder de inningorganisme van de socialezekerheidsbijdragen aan de werkgever (of de curator) de kwijtschelding of de vermindering van de vergoeding beoogd in het eerste lid kan toekennen, voor zover de werkgever (of de curator) zich niet in een van de in artikel 38, § 3octies, eerste lid, van de voornoemde wet van 29 juni 1981 beschreven situaties bevindt. <W 2008-12-22/32, art. 93, 2° 038; Inwerkingtreding : 01-01-2009>
[1 Het beroep tegen deze beslissing inzake kwijtschelding of vermindering van het inningsorganisme van de socialezekerheidsbijdragen dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 4, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 117, 094; Inwerkingtreding : 01-01-2028>
```

### social-security-principles-act-1981 p-f958dd1f1786a35799f0cf2f (context by lk-bda29778-fa3e-451d-9818-d1842019ef25)

```text
Voor de som S = D0 + D1 + D2 + D3 is de verschuldigde kwartaalbijdrage gelijk aan D0 x Y, waarbij :
D0 = het aantal dagen tijdelijke werkloosheid zoals omschreven in het eerste lid, per handarbeider of leerling opgenomen in de kwartaalaangifte van het kwartaal T;
D1 = het aantal dagen tijdelijke werkloosheid zoals omschreven in het eerste lid, per handarbeider of leerling opgenomen in de kwartaalaangifte van het kwartaal T-1;
D2 = het aantal dagen tijdelijke werkloosheid zoals omschreven in het eerste lid, per handarbeider of leerling opgenomen in de kwartaalaangifte van het kwartaal T-2;
D3 = het aantal dagen tijdelijke werkloosheid zoals omschreven in het eerste lid, per handarbeider of leerling opgenomen in de kwartaalaangifte van het kwartaal T-3;
Y = 0, als S kleiner of gelijk is aan 110;
Y = 20, als S groter is dan 110 en kleiner of gelijk aan 130;
Y = 40, als S groter is dan 130 en kleiner of gelijk aan 150;
Y = 60, als S groter is dan 150 en kleiner of gelijk aan 170;
Y = 80, als S groter is dan 170 en kleiner of gelijk aan 200;
Y = 100, als S groter is dan 200.]33
[19 De Koning kan na de evaluatie bedoeld in het laatste lid, bij een besluit vastgesteld ne overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de parameters bedoeld in het zesde lid wijzigen. De besluiten genomen krachtens dit lid moeten bevestigd worden ten laatste twaalf maanden na hun publicatie.]19
[17 In afwijking van het [19 zesde]19 lid wordt het bedrag van de bijdrage voor de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, vastgesteld volgens volgende formule :]17
(A - B) maal F
waarbij
A = het totaal aantal dagen tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische redenen die door de werkgever voor elke handarbeider of leerling onderworpen aan de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971 die hij heeft tewerkgesteld in de loop van het voorgaande kalenderjaar werd aangegeven;
B = een aantal dagen tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische redenen die niet in aanmerking worden genomen voor het berekenen van de bijdrage; dit aantal wordt bepaald door de Koning;
F = een forfaitair bedrag, bepaald door de Koning.
Het bedrag van de bijdrage wordt elk jaar door de RSZ berekend en aan de werkgever medegedeeld, op basis van de gegevens met betrekking tot het voorgaande kalenderjaar die door de werkgever werden medegedeeld in toepassing van artikel 21 van voormelde wet van 27 juni 1969.
In geval van laattijdige ontvangst van één of meer aangiften gebeurt de berekening na de ontvangst van de laatste.
```

### social-security-principles-act-1981 p-b2cfedfe4385b85aac5c462e (cited by lk-bda29778-fa3e-451d-9818-d1842019ef25; excerpt; retrieve the complete passage with source.passages)

```text
[... 3405 characters before]
tgekeerde bedrag.
Deze bijdrage wordt door de werkgever of de vennootschap in de zin van artikel 2, 1°, van dezelfde wet betaald, binnen dezelfde termijnen en onder dezelfde voorwaarden als de sociale zekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdrage wordt gestort aan de R.S.Z.-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van de algemene regeling van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale Zekerheid, zijn van toepassing.] <W 2004-12-27/30, art. 3, 063; Inwerkingtreding : 01-01-2005>
(§ 3octies.
Om aanspraak te kunnen maken op het voordeel van de totale of gedeeltelijke vrijstelling van sociale zekerheidsbijdragen bedoeld in §§ 3 en 3bis, van de totale of gedeeltelijke vrijstelling van storting van ingehouden bijdragen, van een vermindering van sociale zekerheidsbijdragen, bedoeld in §§ 2, 3 en 3bis, alsook van een stelsel van forfaitaire bijdragen bepaald door of krachtens deze wet, mag de werkgever zich niet in één van volgende situaties bevinden :
1. de aangifte van sociale zekerheid werd vastgesteld of rechtgezet in toepassing van artikel 22 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders of gelijkaardige bepalingen toepasbaar door de Rijksdienst voor Sociale Zekerheid van de provinciale en plaatselijke overheidsdiensten;
2. de onmiddellijke aangifte van tewerkstelling gebeurde voor één of meer werknemers niet conform de bepalingen van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels;
3. één of meerdere werknemers tewerkstellen die geen onderdanen zijn van de Europese Economische Ruimte, die geen titularis zijn van een geldige verblijfsvergunning of van een arbeidsvergunning, in overtreding met de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers;
4. één of meer werknemers tewerkstellen onder voorwaarden die strijdig zijn met de menselijke waardigheid en aldus een overtreding begaan op het gebied van de mensenhandel, bedoeld bij artikel 77bis van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;
```

### social-security-principles-act-1981 p-bd5f5165c1b500f2e87a06f7 (cited by lk-bda29778-fa3e-451d-9818-d1842019ef25; excerpt; retrieve the complete passage with source.passages)

```text
5. de werkgever doet of laat arbeid verrichten door een werknemer waarvoor geen verschuldigde bijdragen werden betaald aan de Rijksdienst voor Sociale Zekerheid;
6. het voorwerp zijn van een verbod om persoonlijk of door een tussenpersoon enig koopmansbedrijf uit te oefenen, krachtens het koninklijk besluit nr. 22 van 24 oktober 1934 betreffende het rechterlijk verbod aan bepaalde veroordeelden en gefailleerden om bepaalde ambten, beroepen of werkzaamheden uit te oefenen;
7. indien het om een rechtspersoon gaat, onder de bestuurders, zaakvoerders of personen die bevoegd zijn om de vennootschap te verbinden, personen tellen aan wie het uitoefenen van dergelijke functies verboden is krachtens het in 6 genoemd koninklijk besluit nr. 22 van 24 oktober 1934;
8. indien het om een rechtspersoon gaat, onder de bestuurders, zaakvoerders of personen die bevoegd zijn om de vennootschap te verbinden, personen tellen die bij minstens twee faillissementen, vereffeningen of gelijkaardige operaties betrokken werden met schulden ten aanzien van een inningorganisme van de sociale zekerheidsbijdragen.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de periode voor dewelke de werkgever die zich in één van de situaties beschreven in het eerste lid bevindt, het voordeel van de totale of gedeeltelijke vrijstelling van sociale zekerheidsbijdragen bepaald door of krachtens deze wet, van de totale of gedeeltelijke vrijstelling van storting van ingehouden bijdragen, van een vermindering van sociale zekerheidsbijdragen krachtens deze wet alsook krachtens de programmawet (I) van 24 december 2002 alsook van een stelsel van forfaitaire bijdragen bepaald door of krachtens deze wet, verliest.
De Koning kan in dit besluit bepalen dat het verlies van het voordeel bedoeld in het eerste lid van toepassing is voor het trimester tijdens welk één van de situaties bedoeld in het eerste lid zich voordeed alsook voor de 4 trimesters die volgen.
De Koning kan in dit besluit ook bepalen dat het verlies van het voordeel bedoeld in het eerste lid zal worden toegepast voor het trimester tijdens welk één van de situaties bedoeld in het eerste lid zich voordeed, alsook voor de 8 trimesters die volgen wanneer één van deze situaties wordt vastgesteld bij dezelfde werkgever in de 24 maanden die volgen op de eerste situatie die aanleiding gaf tot toepassing van het verlies van het voordeel bedoeld in het eerste lid.
Bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, kan de Koning bepalen dat de werkgever, om aanspraak te maken op het voordeel bedoeld in het eerste lid, zich niet mag bevinden in de situatie dat hij, zonder verantwoording, zijn verplichtingen niet nakomt inzake de betaling van sociale zekerheidsbijdragen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, na advies van de Nationale Arbeidsraad, nadere regels tot uitvoering van dit artikel bepalen.
De bepalingen van deze paragraaf zijn niet van toepassing op de werkbonus geregeld bij de wet van 20 december 1999 tot toekenning van een werkbonus onder de vorm van een vermindering van de persoonlijke bijdragen van sociale zekerheid aan werknemers met lage lonen en aan sommige werknemers die het slachtoffer waren van een herstructurering noch op de vermindering bepaald bij artikel 35 van deze wet.) <W 2005-07-11/30, art. 19, 064; Inwerkingtreding : 01-07-2005>
(§ 3novies.
[18 De werkgever is een bijzondere bijdrage van 33 % verschuldigd op het bedrag van de niet-recurrente resultaatsgebonden voordelen die worden toegekend met toepassing van hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en van Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I), en dit ten belope van een plafond van [25 3.169 euro]25 per kalenderjaar, per werknemer bij elke werkgever die hem in dienst heeft.
Een solidariteitsbijdrage van 13,07 % is eveneens verschuldigd door de werknemer op het in het eerste lid bedoelde bedrag, en dit ten belope van hetzelfde plafond van [25 3.169 euro]25 per kalenderjaar, per werknemer bij elke werkgever die hem in dienst heeft.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, genomen op unaniem en eensluidend advies van de Nationale Arbeidsraad, het in de vorige leden bedoelde bedrag van [25 3.169 euro]25 aanpassen.
Het bedrag van [25 3.169 euro]25 is gekoppeld aan de gezondheidsindex van de maand november 2012. Vanaf 1 januari 2013 wordt dit bedrag jaarlijks op 1 januari aangepast volgens de volgende formule : het basisbedrag wordt vermenigvuldigd met de gezondheidsindex van de maand november van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn, en gede
[... 1489 characters after]
```

### social-security-principles-act-1981 p-b4a20e703a42984a6a269f31 (context by lk-bda29778-fa3e-451d-9818-d1842019ef25)

```text
Onder de verkeersboete, bedoeld in het eerste lid, wordt verstaan :
1° verkeersboetes voortvloeiend uit een zware verkeersovertreding (overtredingen van de derde en vierde graad) en verkeersboetes van minimaal 150 euro voortvloeiend uit een snelheidsovertreding;
2° verkeersboetes voortvloeiend uit een lichte verkeersovertreding (overtredingen van de eerste en tweede graad) en verkeersboetes van minder dan 150 euro voortvloeiend uit een snelheidsovertreding. Een bedrag van 150 euro op jaarbasis wordt in dit geval vrijgesteld van de solidariteitsbijdrage.
Op verkeersboetes voortvloeiend uit de toestand van het rijdend materiaal en de conformiteit van de lading is de solidariteitsbijdrage niet verschuldigd.
De bijdrage wordt door de werkgever betaald aan de instelling belast met de inning van de sociale zekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdrage wordt overgemaakt aan de RSZ-globaal beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering, zijn van toepassing.) <W 2008-12-22/33, art. 219, 081; Inwerkingtreding : 01-01-2009>
[15 § 3undecies.
Een specifieke werkgeversbijdrage van 0,02 pct. is verschuldigd door de werkgevers die onder de toepassing vallen van de arbeidsongevallenwet van 10 april 1971. De opbrengst van deze bijdrage wordt overgemaakt aan de RSZ-globaal beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De Rijksdienst voor sociale zekerheid is belast met de berekening, de inning en de invordering van deze bijdrage.
Deze bijdrage is gelijkgesteld aan een socialezekerheidsbijdrage, inzonderheid wat betreft de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafsancties, het toezicht, de aanwijzing van de bevoegde rechter in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instelling belast met de inning en de invordering van de bijdragen]15
[19 § 3duodecies.
[35 A. Voor iedere betrokken werknemer is de inrichter bedoeld in artikel 3, § 1, 5°, van de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake sociale zekerheid in het vierde kwartaal van elk bijdragejaar een bijzondere bijdrage verschuldigd onder de volgende voorwaarden en binnen de volgende grenzen.
Een bijzondere bijdrage is verschuldigd voor een bepaalde werknemer wanneer, voor deze werknemer, het verschil tussen de als volgt vastgestelde bedragen X en Y positief is.
X stemt overeen met de som van de volgende bedragen :
1° de bedragen toegewezen aan de rekening(en) betreffende de opbouw van een aanvullend rust- of overlevingspensioen van de werknemer tijdens het jaar dat voorafgaat aan het bijdragejaar, desgevallend verhoogd tot de bedragen gewaarborgd bij toepassing van artikel 24 van de voornoemde wet van 28 april 2003, op de tijdstippen bepaald bij dit artikel 24.
Met aanvullend rust- of overlevingspensioen wordt enkel bedoeld datgene waarvan de uitvoering toevertrouwd is aan een pensioeninstelling met uitzondering van datgene dat door provisies op de passiefzijde van de balans van de onderneming of door een bedrijfsleidersverzekering gefinancierd wordt.
Bij gebrek aan een rekening betreffende de opbouw van een aanvullend rust- of overlevingspensioen voor bedoelde werknemer wordt het bedrag van de verandering van de verworven reserves betreffende het aanvullend rust- of overlevingspensioen in aanmerking genomen. Het bedrag van deze verandering stemt overeen met het verschil, wanneer dit positief is, tussen de verworven reserves berekend op 1 januari van het bijdragejaar en de verworven reserves berekend op 1 januari van het jaar dat voorafgaat aan het bijdragejaar, behalve indien het pensioenreglement of de pensioenovereenkomst in een andere datum voorzien voor de herberekening van de prestaties, in welk geval de hiervoor vermelde verworven reserves berekend worden respectievelijk op de meest dichtbijzijnde herberekeningsdatum tijdens het jaar dat voorafgaat aan het bijdragejaar en tijdens het jaar dat voorafgaat aan dit jaar.
Als de verworven reserves niet kunnen worden berekend op de bij het vorige lid bepaalde tijdstippen omwille van een gebeurtenis die in de loop van de opbouw van het aanvullend rust- of overlevingspensioen van de werknemer plaatsvond, dan moeten ze als volgt berekend worden :
a) de verworven reserves die normaal berekend moeten worden op 1 januari van het jaar dat voorafgaat aan het bijdragejaar, moeten berekend worden op het eerste tijdstip waarop ze kunnen worden berekend, dat volgt op 1 januari van het jaar dat voorafgaat aan het bijdragejaar (n-1) of dat volgt op de datum van herberekening van het jaar dat voorafgaat aan het jaar n-1, indien de datum van herberekening niet 1 januari is;
```

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (context by lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5; excerpt; retrieve the complete passage with source.passages)

```text
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de
[... 556 more characters]
```

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (context by lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5)

```text
dettes fiscales durant un an, le temps de finaliser la banque de données schulden gedurende een jaar is opgeschort, zijnde de tijd die nodig is
nécessaire à l’appréciation de l’existence ou non d’une dette fiscale. om de gegevensbank die noodzakelijk is om het al dan niet bestaan van
een fiscale schuld te beoordelen, op punt te stellen.
6. Déclarations de travaux sur le chantier. 6. Werkmeldingen op de Werf.
- Champ d’application - Toepassingsgebied
- Les déclarations de travaux telles que nous les connaissons - De werfmeldingen zoals we nu kennen blijven bestaan en zullen
actuellement sont maintenues et seront élargies à tous les travaux worden uitgebreid naar alle werken in onroerende staat en onroerend
immobiliers et immobilisés par destination à partir du 1er juin 2009. door bestemming vanaf 1 juni 2009.
- Les déclarations se feront par voie électronique à partir du - De meldingen zullen gebeuren via elektronische weg vanaf
1er juin 2009. 1 juni 2009.
- L’obligation de déclaration repose toujours sur l’entrepreneur - De meldingsplicht rust steeds op de hoofdaannemer.
principal.
- Le particulier (pour les besoins de sa propre habitation privée) ne se - Aan de particulier (ten behoeve van zijn eigen private woning)
voit pas imposer d’obligation de déclaration ou de coresponsabilité. La wordt geen meldingsplicht of medeaansprakelijkheid opgelegd. De
déclaration doit toutefois naturellement se faire par l’entrepreneur melding dient uiteraard wel te gebeuren door de hoofdaannemer.
principal.
- Les déclarations doivent seulement se faire pour les chantiers à - Meldingen dienen slechts te gebeuren voor werven vanaf een totaal
partir d’un montant total de la facture de 25.000 EUR. factuurbedrag van 25.000 EUR.
- Qui doit effectuer la déclaration ? - Wie dient de melding te verrichten ?
- L’obligation de déclaration repose uniquement sur l’entrepreneur - De meldingsplicht berust uitsluitend op de hoofdaannemer en niet
```

### royal-decree-2007-12-27-gazette p-599b4848b7d9479eb122ba17 (cited by lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5)

```text
principal et non sur le commanditaire. L’entrepreneur principal doit op de opdrachtgever. De hoofdaannemer moet op de hoogte zijn wie er
être au courant de qui travaille sur le chantier (tous les sous-traitants). allemaal werkt op de werf (onderaannemers).
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66275
- L’obligation de déclaration écrite des sous-traitants à l’entrepreneur - De schriftelijke meldingsplicht van de onderaannemers aan de
principal telle qu’actuellement prévue légalement est maintenue. hoofdaannemer zoals die nu wettelijk is bepaald, wordt behouden.
- Que faut-il déclarer ? - Wat moet worden gemeld ?
- Nature des travaux. - Aard van de werkzaamheden.
- Lieu(x) des travaux. - Plaats(en) van de werken.
- La durée des travaux : début et fin supposés du chantier ainsi que - De duur van de werken : vermoedelijke begin en einddatum van de
les dates de début et de fin d’intervention des différentes entreprises sur werf en de begin- en einddatum van de tussenkomst van de verschil-
le chantier. Ces notions sont définies dans l’arrêté. lende ondernemingen op de werf. Die begrippen worden in het besluit
bepaald.
- Le montant des travaux. - Het bedrag van de werken.
7. L’avis du Conseil d’Etat 7. Het advies van de Raad van State
La majorité des remarques émises par le Conseil d’Etat ont été De meeste opmerkingen van de Raad van State zijn gevolgd, met
rencontrées, à l’exception de : uitzondering van :
1° la remarque en ce qui concerne la notion ″infraction grave″. Il est 1° de opmerking in verband met het begrip ″op ernstige wijze in
très difficile de résumer cette notion en quelques règles simples. Déjà overtreding zijn″. Dit begrip is heel moeilijk in enkele eenvoudige
en 1978, lorsque la réglementation a été instaurée, les administrations regels samen te vatten. De betrokken administraties hebben reeds
concernées ont rédigé une liste avec les infractions graves. La législa- in 1978, toen de regeling is ingevoerd, een niet beperkende lijst gemaakt
```

### royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104 (context by lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5)

```text
tion évoluant tout le temps, cela est aussi valable pour cette liste. En van ernstige overtredingen. Aangezien de wetgeving steeds evolueert,
outre, le groupe d’impulsion doit garantir l’uniformité des décisions, ce is dit ook het geval voor die lijst. Bovendien moet de stuurgroep toezien
qui implique qu’il doit vérifier à ce que toutes les conditions soient op de eenvormigheid van de beslissingen, wat inhoudt dat ze moet
contrôlées de la même façon. Etant donné que ce point n’a pas posé nagaan of alle voorwaarden op dezelfde wijze worden gecontroleerd.
beaucoup de critiques et que reprendre une longue liste n’augmentera Aangezien dit punt tot nog toe geen problemen heeft gegeven en
pas la lisibilité des textes, il est jugé que l’avis ne doit pas être suivi sur aangezien een lange lijst opnemen de leesbaarheid van de teksten niet
ce point. zal bevorderen, wordt geoordeeld dat het advies op dit punt niet moet
worden gevolgd;
2° la remarque concernant la publication des avis du groupe 2° de opmerking betreffende de bekendmaking van de adviezen van
d’impulsion n’est pas pertinente. Ces avis doivent être portés à la de stuurgroep is niet pertinent. Deze adviezen moet aan alle belang-
connaissance de toute personne qui est intéressée. Donc, il faut prévoir stellenden kenbaar worden gemaakt. Derhalve moet een procedure
une procédure. Dans une phase transitoire, le système actuel est worden vastgelegd. In een overgangsfase wordt het huidige systeem
maintenu ce qui implique une publication au Moniteur belge comme la behouden dat erop neerkomt dat de bekendmaking via het Belgisch
publication des décisions coulées en force de chose jugée. Une erreur de Staatsblad gebeurt zoals de bekendmaking van in kracht van gewijsde
traduction dans le texte francophone de l’article 34 qui était peut-être à gegane uitspraken. Een vertaalfout in de Franstalige tekst van artikel 34
l’origine de la remarque, est corrigée; die misschien aan de oorsprong lag van de opmerking, werd verbeterd;
3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de 3° de opmerking dat er, door de opschorting van de verplichting tot
l’obligation de retenue et de la responsabilité solidaire, de fixer des inhouding en van de hoofdelijke aansprakelijkheid, geen reden is om
mesures d’exécution pour ces règles. Etant donné que l’arrêté forme un voor die regels de nodige uitvoeringsbepalingen vast te leggen.
tout qui essaie de régler tous les aspects d’exécution et que l’abrogation Aangezien dit besluit een volledig geheel vormt dat alle aspecten van
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-bf8ce04c-8404-4908-8409-78eaef6dc3f5)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

