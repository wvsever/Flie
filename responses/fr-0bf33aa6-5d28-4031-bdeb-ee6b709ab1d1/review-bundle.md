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
  "seconds": 14.0,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 }
]
```

## lk-3da11ad6-dc39-4658-b2ad-f63f2694ecea

- inputSha256: `8ee85b1413ccd960855ff627758c526b14426d0e6a1e712bdf606f77b5a2f3dd`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-f5b9ab4d7905dbbf07589a99 (context), cao-deposit-notice-2026-04-23/p-381c41edc64ed3cd76ab24f3 (cited), cao-deposit-notice-2026-04-23/p-cfb9283fe27c0edaee97b797 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3da11ad6-dc39-4658-b2ad-f63f2694ecea","kind":"reference","title":"Deposit notice (2026) identifies PC 100 agreement 198810 on RSZ collection of the employer contribution to the manual workers' training fund, a fixed-term agreement valid from 1 April 2026 to 31 December 2027","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-381c41edc64ed3cd76ab24f3","quote":"AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN\nCollectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.\n- onderwerp : Inning van de werkgeversbijdrage aan het fonds van bestaanszekerheid genaamd fonds voor de vorming van de arbeiders door de RSZ\n- uitvoering van overeenkomst nummer 106897 van 20/10/2011\n- geldigheidsduur : van 01/04/2026 tot 31/12/2027\n- registratienummer : 198810/CO/1000000."},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-381c41edc64ed3cd76ab24f3","quote":"- geldigheidsduur : van 01/04/2026 tot 31/12/2027\n- registratienummer : 198810/CO/1000000."}],"actor":{"text":"PC 100 auxiliary joint committee for manual workers.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 198810 of 3 March 2026 on collection by the RSZ of the employer contribution to the subsistence-security fund for manual workers' training, implementing 106897.","evidenceIds":["e1"]},"timing":[{"text":"Valid 1 April 2026 to 31 December 2027.","evidenceIds":["e1"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Contribution rate not in the notice; applies only to PC 100 employers. Petroleum committee entries in the passage are outside scope.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2"],"note":"Validity stated in the deposit notice for agreement 198810. The text of the agreement is not archived and general binding force was not checked."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e2"],"note":"Exclusive. The deposit notice gives 31 December 2027 as the last day."},"verifiedOn":"2026-12-24"}}
```

## lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a

- inputSha256: `79d5a6b48a216e0bc67378b06c958de2e25ecf51cad917aa44832c9c42bb8b51`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-c0a67699300c93bd898a795a (context), royal-decree-2007-12-27-gazette/p-2c6ae17513b97de301ebca88 (cited), royal-decree-2007-12-27-gazette/p-ab08b8238093c1ca0ddcfa2e (cited), royal-decree-2007-12-27-gazette/p-4c8144a57832b6f4f4aac1f2 (context), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (context), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a","kind":"amendment","title":"Historical (1 January 2009 to 31 August 2012): contractor registration and radiation were published on the Crossroads Bank for Enterprises website, radiation effective against third parties the next day (Act of 27 December 2007, art. 3; art. 30bis, § 2, of the Act of 27 June 1969, since repealed)","actor":{"text":"Federal legislator (Act of 27 December 2007, article 3); contractor registration commissions and the Crossroads Bank for Enterprises (KBO/BCE).","evidenceIds":["e1","e2"]},"action":{"text":"Replaced article 30bis, § 2, paragraphs 10 and 11 (§ 2 was repealed from 1 September 2012). Until then registration and radiation decisions (without reasons for radiation) were published by adding or removing the registered-contractor status on the Crossroads Bank for Enterprises website; the operative part of final appeal rulings was also published in the Moniteur belge.","evidenceIds":["e1","e2","e3","e6","e7","e8"]},"exceptions":[{"text":"Radiation took effect towards third parties only from the day after its publication on the Crossroads Bank for Enterprises website, without prejudice to paragraph 4.","evidenceIds":["e4"]}],"timing":[{"text":"Article 3 entered into force on 1 January 2009. Art. 30bis, § 2, was repealed by art. 19 of the Act of 7 November 2011, in force on 1 September 2012 (royal decree of 3 August 2012, art. 2).","evidenceIds":["e5","e9","e6","e7","e8"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Contractor registration (enregistrement / registratie) was abolished from 1 September 2012; do not build a registration check on this record. This proposition describes the text as first published only.","Later amendments to article 30bis: see the cross-check below.","Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-2c6ae17513b97de301ebca88","quote":"27 avril 2007, les alinéas 10 et 11 sont remplacés par les dispositions"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-2c6ae17513b97de301ebca88","quote":"ou le retrait de la qualité d’entrepreneur enregistré sur le site internet de"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-2c6ae17513b97de301ebca88","quote":"Le dispositif des décisions relatives au recours visé à l’alinéa 5, qui"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-2c6ae17513b97de301ebca88","quote":"qu’à partir du lendemain de leur publication sur le site Internet de la"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-ab08b8238093c1ca0ddcfa2e","quote":"werking op 31 december 2008. Artikel 3 treedt in werking op"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"§ 2. [4 ...]4"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>"},{"id":"e8","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Art. 2. Treden in werking op 1 september 2012 :\n1° de artikelen 17, b), 18, 19 en 20 van de wet van 7 november 2011 houdende fiscale en diverse bepalingen;"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-ab08b8238093c1ca0ddcfa2e","quote":"1er janvier 2009. 1 januari 2009."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e5","e9"],"note":"Art. 4 of the Act of 27 December 2007: art. 3 enters into force on 1 January 2009."},"applicationUntil":{"status":"KNOWN","value":"2012-09-01","evidenceIds":["e6","e7","e8"],"note":"Exclusive. Art. 30bis, § 2, was repealed by art. 19 of the Act of 7 November 2011, in force on 1 September 2012. Changes to § 2 between 2009 and that date are not visible in the archived text."},"repeal":{"status":"KNOWN","value":"2012-09-01","evidenceIds":["e6","e7","e8"],"note":"Repeal of art. 30bis, § 2."},"verifiedOn":"2026-12-24"}}
```

## lk-3c96b801-afdb-44a2-b792-8c48a0704b56

- inputSha256: `5324288209eb330de8bda2441c8176d0161cee6de363a793f03e8878c433f378`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), pc124-working-time-cao-binding-2010-06-13/p-23b8e09ba284f61f6ec9d16d (context), pc124-working-time-cao-binding-2010-06-13/p-322805a475836fc11b80d51f (cited), pc124-working-time-cao-binding-2010-06-13/p-737de68523fec37119a5d17e (context), pc124-working-time-cao-binding-2010-06-13/p-2031ebc62fea449af640983d (cited), pc124-working-time-cao-binding-2010-06-13/p-a835917f8a3f460e8d2d99c9 (context), pc124-risk-groups-cao-binding-2024-01-25/p-510004ed0c6a21c0c2078ca1 (context), pc124-risk-groups-cao-binding-2024-01-25/p-2cf3df1988690493e70ca831 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-f7141e923b414266cf421027 (context), pc124-risk-groups-cao-binding-2024-01-25/p-d103fa7eb0fd0dfe3eb40964 (cited), pc124-risk-groups-cao-binding-2024-01-25/p-cb0fa1ec871c6f0fa68e8ce7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-a82e3ae114d5c87239a4e63e (context), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-d9d5d35cce2d9385c77b69ec (cited), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-2b97260c142e946090724ad6 (context), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-4c9372cc4ca22bdb8ec441a3 (cited), pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23/p-18d2c7d78f865b65be92e071 (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c96b801-afdb-44a2-b792-8c48a0704b56","kind":"deadline","title":"Generally binding collective agreement: the binding royal decree takes effect from the agreement's entry into force, but never more than one year before its publication, and ends with a fixed-term agreement (Act of 5 December 1968 arts. 31-33), with four worked examples from PC 124, each with its own period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"de bekendmaking ervan terugwerken."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"De overeenkomst is bindend voor :"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e10","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-322805a475836fc11b80d51f","quote":"Deze overeenkomst treedt in werking op 1 oktober 2009."},{"id":"e11","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-2031ebc62fea449af640983d","quote":"Inhoudstafel van 20 augustus 2010"},{"id":"e12","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-2cf3df1988690493e70ca831","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2024."},{"id":"e13","sourceId":"pc124-risk-groups-cao-binding-2024-01-25","passageId":"p-d103fa7eb0fd0dfe3eb40964","quote":"Inhoudstafel van 13 februari 2024"},{"id":"e14","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e15","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e16","sourceId":"pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23","passageId":"p-d9d5d35cce2d9385c77b69ec","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e17","sourceId":"pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23","passageId":"p-4c9372cc4ca22bdb8ec441a3","quote":"Inhoudstafel van 16 februari 2026"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"All employers and workers who belong to the remit of the joint body and fall within the scope set by the agreement that a royal decree has declared generally binding (art. 31).","evidenceIds":["e1"]},"action":{"text":"Are bound by the generally binding agreement; the royal decree that declares it generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication (art. 32).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Without or before the decree, the agreement binds the organisations that concluded it and the employers who are members of those organisations or concluded it themselves, from the date of its entry into force (art. 19, 1), with no one-year limit.","evidenceIds":["e6","e7"]},{"text":"Without or before the decree, the clauses of an agreement concluded in a joint body that concern individual relations between employer and worker bind the other employers and workers in the remit unless the individual employment contract contains a written clause contrary to the agreement, from fifteen days after the publication referred to in art. 25, first paragraph (art. 26). See proposition lk-ce39ac78-7502-4dae-aad1-46bd6cbd6f33.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Effective date of general binding effect = the later of (a) the agreement's entry into force and (b) one year before the publication of the binding decree (art. 32). This formula is a reading of the two sentences of art. 32.","evidenceIds":["e2","e3","e4"]},{"text":"A decree binding a fixed-term agreement ceases to have effect when that term expires (art. 33, first paragraph).","evidenceIds":["e5"]},{"text":"Worked example 1 (agreement without an end date of its own): the royal decree of 13 June 2010 binding 96322/CO/124 (working time, art. 54): agreement in force 1 October 2009, decree published 20 August 2010, so it is generally binding from 1 October 2009 (less than one year back).","evidenceIds":["e2","e10","e11"]},{"text":"Worked example 2 (past; the term stated in the agreement ended on 31 December 2024): the royal decree of 25 January 2024 binding the risk-groups agreement 181718/CO/124: agreement in force 1 January 2023, decree published 13 February 2024, so the one-year limit applies and the agreement was generally binding from 13 February 2023, not from 1 January 2023.","evidenceIds":["e2","e3","e4","e12","e13"]},{"text":"Worked example 3 (past; ended on 31 December 2025): the royal decree of 11 January 2026 binding the extension agreement of 3 July 2025 (194542/CO/124): agreement in force 1 January 2025, decree published 23 January 2026, so the one-year limit applies and the extension was generally binding from 23 January 2025, not from 1 January 2025 (its arts. 3, 4, 6 and 13 enter into force later in 2025 and are not affected).","evidenceIds":["e2","e3","e4","e14","e15","e5"]},{"text":"Worked example 4 (ends on 31 December 2026): the royal decree of 23 January 2026 binding the extension agreement of 25 September 2025 (195667/CO/124): agreement in force 1 January 2026, decree published 16 February 2026, so generally binding from 1 January 2026 up to and including 31 December 2026; under art. 33 the decree then ceases to have effect.","evidenceIds":["e2","e5","e16","e17"]}],"quantities":[{"text":"Retroactive effect of a binding decree: at most one year before its publication.","evidenceIds":["e3","e4"]}],"limitations":["Source is the Justel consolidation of the Act of 5 December 1968 on collective labour agreements and joint committees (source collective-agreements-act-1968), a reading aid, not the Gazette text. Arts. 31, 32 and 33 carry no amendment marker in the archived copy; the copy was not compared with live Justel for later amendments (research date 8 December 2026). The archived HTML is extracted with damaged characters for accented letters, so the words 'één jaar vóór' between the two quoted fragments of art. 32 second sentence are not quoted; they were read in the archived file itself.","The four worked examples are arithmetic on dates quoted from the archived Gazette pages: the agreement's own entry-into-force article in the annex and the date of the Gazette table of contents. None of the four decrees has an effect clause of its own (each has only art. 1 declaring the agreement generally binding and an article on execution). The day count of the one-year limit is taken as publication date minus one year; no archived authority (court ruling, FPS Employment or RSZ guidance) confirms whether the earliest day is 13 or 14 February 2023 (23 or 24 January 2025 for the extension of 3 July 2025).","Terms: 181718/CO/124 was later extended, for 2025 by 194542/CO/124 and for 2026 by 195667/CO/124 (see lk-56491fea-1aad-4d88-b659-589244004378). Effect of the limit for 181718/CO/124: from 1 January to 12 February 2023 the agreement was not generally binding; it bound the signatory organisations and their members (art. 19) and, for clauses on individual employment relations, other employers unless a written individual clause departed from them (art. 26). The same holds for 194542/CO/124 from 1 to 22 January 2025. The Gazette notices of deposit (art. 25) that start the art. 26 effect are not archived for these agreements. Whether a premium that Constructiv, a fund and not the employer, pays for a contract concluded in such a period is affected at all, or is secured by another route (the fund's statutes or the legislation on funds for subsistence security), was not researched.","Art. 31 limits the binding effect to the scope set in the agreement; art. 33 second paragraph (repeal of the decree when an agreement is terminated) and the procedure of arts. 28 to 30 are not covered here. The binding decrees of the other PC 124 agreements were not recalculated.","Research proposition, not validated, not legal advice and no executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e18"],"note":"Entry into force of the Act of 5 December 1968. Arts. 19, 31, 32 and 33 and the quoted parts of art. 26 carry no amendment marker in the archived consolidation. This is the period of the general rule; each worked example has its own period, stated in timing."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the general rule in the archived text; the copy was not compared with later amendments. The worked examples end on the dates stated in timing."},"verifiedOn":"2026-12-24"}}
```

## lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25

- inputSha256: `5f99205f845778873e4c6d0a88671b8e821011bf2f9934bb83bc2d9e677e8808`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-5c7da4698e3c59503d881598 (context), chamber-doc-53-3053-001/p-156a10709b02580b7d1343db (cited), chamber-doc-53-3053-001/p-880fa6b9c1ae2de04db9e81a (cited), chamber-doc-53-3053-001/p-a72d7e58f5a2a9e5943d3cd7 (context), chamber-doc-53-3053-001/p-c5418dee14aac38f4d65cd35 (context), chamber-doc-53-3053-001/p-8e580e6cb367a2b33e83e626 (cited), chamber-doc-53-3053-001/p-35dfe962cfa1a8c88eefe2a7 (cited), chamber-doc-53-3053-001/p-ffe67ff15019b27bb822600e (cited), chamber-doc-53-3053-001/p-ecf85fbe1fe8a02254dc1ed7 (context), presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (context), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (cited), presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (context), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-0a8f45901d2b6dd94223209b (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25","kind":"obligation","title":"Welfare Act art. 31ter, § 2: data that presence registration on construction sites must contain from 1 April 2014 to 31 December 2026; from 1 January 2027 items 5° and 6° are replaced and item 7° is added","actor":{"text":"The registration system or the alternative registration method (art. 31ter, § 2, of the Welfare Act of 4 August 1996, inserted by the Act of 8 December 2013).","evidenceIds":["e1","e4","e11"]},"action":{"text":"Until 31 December 2026 the registration contains: (1) identification data of the natural person; (2) the address or a geographic description of the site location, as the case may be; (3) the capacity in which the person works on the site; (4) the employer's identification data if the person is an employee; (5) for a self-employed person, identification of the natural or legal person on whose order the work is performed; (6) the moment of registration.","evidenceIds":["e1","e2","e3","e4","e5","e7","e8","e11","e12"]},"conditions":[{"text":"The memorandum to the bill (preparatory work, not law) explains that a geographic description is needed where no address exists, e.g. road works or trenching for cables or sewers.","evidenceIds":["e6"]}],"timing":[{"text":"In force from 1 April 2014 (Act of 8 December 2013, art. 16, 2°).","evidenceIds":["e13"]},{"text":"From 1 January 2027 item 5° becomes the enterprise number of the undertaking of the self-employed person or helper, or of the undertaking helped; item 6° becomes the time of each arrival and each departure; item 7°, the identification number of the declaration of works, is added. Items 1° to 4° do not change (Programme Act of 30 May 2026, art. 124).","evidenceIds":["e14","e15","e16","e17","e18","e19"]},{"text":"The memorandum to the bill (preparatory work, not law) states that the moment of registration comprises the date and the hour of presence on the site.","evidenceIds":["e9","e10"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence e1 to e10 is the bill and explanatory memorandum of 8 October 2013 (Chamber DOC 53 3053/001), which is preparatory work, not law. The adopted Act of 8 December 2013 has the same data list and is now quoted in the claims.","Flie note: the registration is known as Checkinatwork (CIAW). The sites and persons covered are not stated here; see lk-c7ee434a-4a0a-4f0a-8112-71b2ab623fb8, which also names the separate regime for cleaning activities. The items 5° to 7° that apply from 1 January 2027 are in lk-57eb9e5f-8aba-4471-a767-051a1448963e.","Cross-check 2026-12-08: welfare-act-1996 art. 31ter § 2 (passage p-fee3bfac3d569f2235fc79c7, Justel text updated to 1 June 2026) lists seven items; from 1 January 2027 (Programme Act of 30 May 2026, art. 124) 5° is the enterprise number of the self-employed person or helper, 6° the time of each arrival and each departure, and 7° the declaration-of-works identification number. royal-decree-2014-02-11 arts. 7 and 8 (passages p-05589211e3b61fe065fc616f, p-d09c68cacab759c5260617ca) set the communicated keys and derived data, the registration time being the RSZ timestamp. Official Checkinatwork technical documentation is not archived. Current force not certified.","Cross-check 2026-12-08: the Justel copy checkinatwork-amendment-royal-decree-2026-09-16 (art. 2, passage p-c603c4996ac6e7824e269587; art. 4, passage p-f546d0b63c25d6d5a5e07ee9; art. 8, passage p-58a882a36626cf89fd8e3060; Justel gives entry into force on 1 January 2027) has the same wording as the Gazette copy royal-decree-2026-09-16 (passages p-6300bf80eed500424e7432b0 to p-234af3c95525b1b18e73b4d0). From 1 January 2027 it deletes anticipatory registration from royal-decree-2014-02-11 art. 4, repeals art. 10 (advance registration for up to 31 calendar days, cancellable until the end of the day), the last sentence of art. 7, 4° (days of actual presence for an advance registration) and art. 11, 5°, limits art. 9 to immediate registration, and replaces art. 8, 6° by one registration time: the moment the sent data are recorded in the database, timestamped by the RSZ on receipt. The archived royal-decree-2014-02-11 lists this decree among its amendments (passage p-5c8b0733cd9f1733d8c4d5b7, articles 1, 4 and 7 to 11) but its text, updated to 19 December 2022, still shows the pre-2027 wording (e.g. art. 10, passage p-0b0c73c734c4188d398d4119). Current force not certified.","Cross-check 2026-12-08 (round I; advisory opinion and guidance, not law): nar-advice-2465-attendance-registration (passages p-0cd5d89b427aa9ac3351b9ae and p-8945046442ec80d69e8d90cc) describes the draft as replacing art. 31ter § 2, first paragraph, 6° by 'the time of the registration of each arrival at and each departure from the site', the wording adopted in Programme Act 2026 art. 124. The Council stresses geolocation for safety and control and asks for solutions where sites are close together (passages p-d037e9c12335499c2a8986ae, p-ff8c879ceb6c69353102cf94); the RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells smartphone users to switch geolocation on. No archived law text lists geolocation among the registered data. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-156a10709b02580b7d1343db","quote":"2° selon le cas, l’adresse ou la description géogra-"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-156a10709b02580b7d1343db","quote":"4° les données d ’identification de l ’employeur,"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-156a10709b02580b7d1343db","quote":"5° quand la personne physique est un indépendant,"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-880fa6b9c1ae2de04db9e81a","quote":"6° le moment de l’enregistrement."},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-8e580e6cb367a2b33e83e626","quote":"1° les données d ’identification de la personne"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-35dfe962cfa1a8c88eefe2a7","quote":"description précise du lieu où les travaux sont effectués;"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-35dfe962cfa1a8c88eefe2a7","quote":"est présente sur le chantier est un travailleur ou un"},{"id":"e8","sourceId":"chamber-doc-53-3053-001","passageId":"p-ffe67ff15019b27bb822600e","quote":"il est important de savoir pour qui cet indépendant inter-"},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-ffe67ff15019b27bb822600e","quote":"6° le moment de l’enregistrement comporte la date"},{"id":"e10","sourceId":"chamber-doc-53-3053-001","passageId":"p-ffe67ff15019b27bb822600e","quote":"et l’heure de la présence sur le chantier."},{"id":"e11","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :\n1° de identificatiegegevens van de natuurlijke persoon;\n2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;\n3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;\n4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;"},{"id":"e12","sourceId":"presence-registration-act-2013-12-08","passageId":"p-cedfae87ff560ee519290f06","quote":"5° wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;\n6° het tijdstip van de registratie."},{"id":"e13","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e18","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e19","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e13"],"note":"Act of 8 December 2013, art. 16, 2°: arts. 6 to 14, including art. 8 that inserts art. 31ter, are in force from 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e14","e15","e16","e17","e18","e19"],"note":"Exclusive, for the data list as stated: items 5° and 6° are replaced and 7° is added from 1 January 2027, the date set by the royal decree of 16 September 2026, art. 8. Items 1° to 4° continue unchanged. RSZ guidance (not law) gives 1 April 2027 for the new registration obligation."},"verifiedOn":"2026-12-24"}}
```

## lk-da1ed738-1dc5-438b-9676-17b76ec29844

- inputSha256: `a7a8d98cc6bbe6840920161a777030f3e23bc010152a86a11ab092dc2264bc98`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-3c3ca82d92f8af14f8291021 (context), chamber-55-3697-016/p-136e34c3cd8291d12a62817d (cited), chamber-55-3697-016/p-609d1ce284838627f9fd2f6b (cited), chamber-55-3697-016/p-7944ae471592b59c2b5d3553 (context), chamber-55-3697-016/p-2358ca7b1e1de9085fe004d0 (context), chamber-55-3697-016/p-9dac1c6ab9031ebf540c3b16 (cited), chamber-55-3697-016/p-059090954e39b48ec5ed646a (cited), chamber-55-3697-016/p-bd4844c9e4edad93d06c6c83 (context), chamber-55-3697-016/p-225e815ec5d8f770bb3a2564 (context), chamber-55-3697-016/p-5082c6731aa72a61a5334151 (cited), chamber-55-3697-016/p-004840144c13de2c4bedc28a (cited), chamber-55-3697-016/p-1a20cdb9e0c92f55c534680d (context), programme-act-2023-12-22/p-c36b15760155872610608b05 (context), programme-act-2023-12-22/p-05416488b34689daa62ab3c4 (cited), programme-act-2023-12-22/p-d260aad90dabe426d8b8aaa5 (cited), programme-act-2023-12-22/p-9154f1ffffa8fa4dca85ce1d (context), programme-act-2023-12-22/p-3fe3dd764b8f832609699053 (context), programme-act-2023-12-22/p-80f36cd2ea2f1237dc3aaffc (cited), programme-act-2023-12-22/p-16aab71845c2bb6471a5eab9 (cited), programme-act-2023-12-22/p-4fa31a2eeb171420f8845766 (context), flexi-job-amendment-act-2026-06-28/p-6d63e52d6e4c10e7e1cdb7e3 (context), flexi-job-amendment-act-2026-06-28/p-c6f5a0242ba0c52a62d3e73c (cited), flexi-job-amendment-act-2026-06-28/p-15ae8ac41759c97e83b5db08 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da1ed738-1dc5-438b-9676-17b76ec29844","kind":"reference","title":"Past rule, 1 January 2024 to 30 June 2026: sectors outside the flexi-job list could be let in or kept out by royal decree at the unanimous request of the joint committee, filed with RSZ by 30 September (Act of 16 November 2015, art. 2, as amended by the Programme Act of 22 December 2023, art. 182); since 1 July 2026 flexi-jobs are open to all sectors unless excluded","actor":{"text":"Until 30 June 2026: social partners of a joint committee or subcommittee under the Act of 5 December 1968 whose sector was not among the listed flexi-job sectors 1° to 14° or in paragraph 2.","evidenceIds":["e1","e11"]},"action":{"text":"Until 30 June 2026 they could agree to allow flexi-job employment wholly or partly, or to exclude it again wholly or partly. This was done by royal decree deliberated in the Council of Ministers on the unanimous request of the competent joint committee or subcommittee, provided the social partners had concluded a collective agreement on it at that level; the request had to be filed with RSZ/ONSS against acknowledgement of receipt.","evidenceIds":["e1","e2","e3","e4","e11","e12","e13"]},"conditions":[{"text":"The sector had to be delimited by data that RSZ/ONSS can verify, such as the joint committee, the NACE main activity, or the competence of a Fund for Subsistence Security with contributions collected under article 7 of the Act of 7 January 1958.","evidenceIds":["e6","e7","e14"]}],"exceptions":[{"text":"For the year 2024 only: total or partial authorisation or exclusion of sectors was possible on a quarterly basis (Programme Act of 22 December 2023, art. 193).","evidenceIds":["e9","e16"]}],"timing":[{"text":"Request filed by 30 September at the latest, for inclusion in the next royal decree entering into force on 1 January of the following year; authorisations and exclusions entered into force on 1 January of the next calendar year.","evidenceIds":["e4","e5","e8","e13","e15"]},{"text":"In force from 1 January 2024 (Programme Act of 22 December 2023, art. 194).","evidenceIds":["e10","e17"]},{"text":"Replaced from 1 July 2026 by the Act of 28 June 2026 (arts. 5 and 17): the flexi-job chapter applies to all employers and workers under the Act of 27 June 1969 unless excluded, and the social partners can agree to exclude flexi-jobs wholly or partly or to allow them again.","evidenceIds":["e18","e19","e20","e21"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence e1 to e10 is DOC 55 3697/016, the draft Programme Act text (2023-2024 session), i.e. preparatory works, not the act itself; the claims now also quote the adopted text. The adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 182, g) and h) (p-05416488b34689daa62ab3c4, p-d260aad90dabe426d8b8aaa5) match the bill (unanimous request, CAO, filing with RSZ by 30 September, RSZ-verifiable delimitation, 1 January entry into force), art. 193 (p-80f36cd2ea2f1237dc3aaffc) keeps the quarterly rule for 2024 and art. 194 (p-16aab71845c2bb6471a5eab9) the 1 January 2024 entry into force; Justel notes that Constitutional Court judgments 8/2025 and 66/2025 partly annulled art. 194 for flexi-job contracts concluded before publication, as regards arts. 183, 2° and 3°, and 184. Current force not certified.","Cross-check 2026-12-08: the Act of 16 November 2015 is archived as flexi-job-act-2015-11-16 (Justel, text updated to 2 July 2026). Its art. 2, as replaced by the Act of 28 June 2026 (art. 5, in force 1 July 2026 under art. 17; that act is now archived as flexi-job-amendment-act-2026-06-28, p-c6f5a0242ba0c52a62d3e73c, p-0b37c0551110c6976e84df86), applies the flexi-job chapter to all employers and workers subject to the Act of 27 June 1969 unless wholly or partly excluded by royal decree (p-c1e140d997c865da3fc9c4f9). The royal decree of 30 August 2026, in force 1 July 2026, excludes PC 323 domestic workers, PC 320 (in part), PC 144, PC 145 (in part) and PC 143 (in part) (flexi-job-scope-royal-decree-2026-08-30 arts. 1 and 3, p-00a79072881f01be5483358c, p-06c0cf11838503d22d364829), and the royal decree of 29 November 2026 adds PC 121 except pensioners from 1 January 2027 (flexi-job-scope-amendment-royal-decree-2026-11-29 arts. 1 and 2, p-1bd715d5b2304011c02794fe, p-392a583df0eace765e5fdd96). PC 124 is not excluded, so on these archived texts construction falls within the flexi-job scope from 1 July 2026; before that date PC 124 was not among the listed sectors found (Programme Act 2023 art. 182, p-4edbb2d1c613539a59787eae, p-c36b15760155872610608b05). PC 124 agreements of 19 March 2026 and 2 July 2026 on meal vouchers already exclude flexi-job workers (cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6, cao-deposit-notice-2026-08-17 p-d7775e56fefc91e4569c3343); the PC 124 agreements of 16 July 2026 and 15 October 2026 on flexi-jobs partly exclude flexi-job work on construction sites (see the PC 124 cross-check below), but no royal decree including that exclusion was found: the royal decree of 29 November 2026 adds only PC 121. A later exclusion would take effect only by royal decree (art. 2, §§ 2, 5 and 8). Current force not certified. Do not enable flexi-job handling for construction workers on the basis of this proposition alone; the art. 4 conditions and the employer's payroll provider decide each case.","Contradiction: (later amendment) flexi-job-act-2015-11-16 art. 2 as replaced by the Act of 28 June 2026 (in force 1 July 2026, p-c1e140d997c865da3fc9c4f9) no longer has a list of authorised sectors: the chapter applies to all employers and workers under the Act of 27 June 1969, and the social partners of a joint committee may agree to exclude flexi-job work wholly or partly or to readmit it (§ 2). The procedure the claims describe remains: deliberated royal decree on the unanimous request of the joint committee with a CAO, request filed with RSZ by 30 September (§ 5), RSZ-verifiable delimitation and entry into force on 1 January of the next year (§ 8). The actor of this record (joint committees not among the listed sectors 1° to 14°) therefore belongs to the text until 30 June 2026; the royal decree of 30 August 2026, published 9 September 2026, takes effect on 1 July 2026 rather than on 1 January, and its preamble cites art. 15 of the Act of 28 June 2026 (p-77375caa3b277d8ddd9d3de6), which is now archived: flexi-job-amendment-act-2026-06-28 art. 15 (p-d8bf1fc0357583b71a5cc000) let the King, until 31 August 2026 and by way of derogation from art. 2, §§ 2 to 6, turn partial authorisations of the royal decree of 18 April 2024 into partial exclusions and keep its exclusions, and art. 14 (p-6c98ee97b849e4e100b44a4d) allows exclusion or authorisation on a quarterly basis for 2026; art. 11 (p-967d14de05f1eb335f367c4d) repeals the royal decree of 18 April 2024.","Cross-check 2026-12-08: PC 124 collective agreement of 15 October 2026 on flexi-jobs (pc124-cao-2026-10-15-flexi-jobs; deposited 15 October 2026, registered 5 November 2026 as no. 202768/CO/124; it replaces the agreement of 16 July 2026, no. 201194/CO/124, art. 9, p-e94e3231a2fd2049aec1685c) covers PC 124 employers, their manual workers and agency workers placed with them (art. 1, p-e14c380063eee24b2bc23893). It excludes flexi-job employment as a manual worker for works relating to the realisation of the construction on a temporary or mobile construction site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training; all other activities remain open to flexi-job contracts under the Act of 16 November 2015 (art. 3, p-6f96d149865dec9f0607a729, p-7298866a6eadbe7abb337dc1, p-fd31282f00801ccb013ac038). By way of exception, persons on a statutory or early retirement pension may be hired under a flexi-job contract for that site work if they meet the basic safety training conditions of art. 50bis (art. 4, p-8b0f6ed37977fcfbed76c1f2, p-d4e3db47c08c1d863046aa36, p-9e5fd1d257cf07c94ef1355c); the replaced July agreement instead required pensioners with at least five years of site experience in the last ten years as manual worker or self-employed (pc124-cao-2026-07-16-flexi-jobs art. 4, p-46efad7be354ad0785ae2117). Flexi-job workers get no sector meal vouchers (art. 5, p-7fba6b603f381e55e7e74f7c) and no sector subsistence-fund contributions or benefits, including loyalty and bad-weather stamps (art. 6, p-aa28c3572e19e38f7dad0588, p-81adee40570179287ab541c3); a union delegation must be informed of flexi-job use (art. 7, p-b8fbfff853629a0e54116226). The agreement runs from 1 July 2026 to 30 June 2027, and its exclusions lapse if no new agreement follows (art. 8, p-43803c41e23c3814476710f5, p-f1240f4a203a0decb3b246ad). The parties intend the exclusion to be taken into a royal decree under art. 2 of the 2015 Act and otherwise want the agreement made generally binding so that the labour inspectorate can enforce it (art. 2, p-2e2a59ea9e9e8f7313ec3eae, p-b58bca995ffbbcec12fc3f6e); neither such a royal decree nor a decree making the agreement generally binding was found in the archive. Whether the agreement binds employers outside the signatory organisations is not established. Current force not certified.","Cross-check 2026-12-08 (guidance, not law): fod-waso-flexi-job-contract (p-d52ffc4380a7d16e6c8ff861, p-a23911c037ba3c8ee0e6a138) and rsz-dmfa-flexi-scope (RSZ DmfA instructions 2026/4, p-bf42e845795e588c17b7dfc4, p-360445ae29d66f378a6bf956) confirm that from 1 July 2026 the flexi-job scheme is in principle open to the whole private and public sector, with general function exclusions for artistic functions and employment under the Act of 3 May 2024 (p-def10e3e03c60e253fc4498f). The RSZ list of whole or partial sector opt-outs names only PC 323, PC 320 (in part), PC 144, PC 145 (in part) and PC 143 (in part) (p-370723642dec6a3e1d4aba54); it does not name PC 124 and does not yet show the PC 121 exclusion from 1 January 2027, which is consistent with the archived royal decrees. Liantis (liantis-flexi-job-sector-exclusions, 2 October 2026, p-deb2cae32b43a721a85a259f) states that an exclusion agreed only in a sector CAO and not taken into the royal decree cannot be checked by RSZ, which will accept the flexi-job declaration, that the employer must in principle still observe the CAO, and that it is open whether the labour inspectorate would sanction an employer for breaching it; this leaves the binding effect of the PC 124 agreement of 15 October 2026 open, as stated above. The RSZ instructions also state that seniority and experience conditions in the sector cannot serve as criteria for a partial opt-out (p-b89e5a0d356db49b73c46d42), which bears on the five-years-of-site-experience condition of the replaced July 2026 PC 124 agreement; whether the October agreement's basic-safety-training condition is an RSZ-verifiable criterion is not established. Current force not certified. Re-checked 2026-12-08 against the re-captured Liantis page (p-deb2cae32b43a721a85a259f; the earlier passage ID no longer exists): the statements cited here still appear there.","Contradiction: liantis-flexi-job-sector-exclusions (guidance, 2 October 2026, p-deb2cae32b43a721a85a259f) describes the royal decree with new exclusions as applying 'vanaf 1 oktober 2026' and expected it to restrict PC 121 to pensioners, while the same page says exclusions take effect each year on 1 January; the archived royal decree of 29 November 2026 adds the PC 121 exclusion (except pensioners) from 1 January 2027 (flexi-job-scope-amendment-royal-decree-2026-11-29 arts. 1 and 2, p-1bd715d5b2304011c02794fe, p-392a583df0eace765e5fdd96). The royal decree governs; the Liantis date is not relied on. Re-checked 2026-12-08 against the re-captured page (p-deb2cae32b43a721a85a259f): 'vanaf 1 oktober 2026', the expected PC 121 restriction to pensioners and the yearly 1 January rule still appear there.","Cross-check 2026-12-08 (guidance, not law): rsz-dmfa-flexi-scope (p-db705241c5996aa45b0ad458) confirms the private-sector procedure: a request for exclusion or readmission must reach RSZ by 30 September, against acknowledgement of receipt, to be taken into the next royal decree, in force on 1 January of the following year; until 31 August 2026 a royal decree could turn partial authorisations into partial exclusions and keep existing exclusions; companies must address requests to their sector. The scope must be delimited by RSZ-verifiable criteria (joint committee or subcommittee, employer category, NACE code of the main activity, other criteria agreed with RSZ), and seniority or experience conditions, exceptional increases in work and recruitment difficulties are not admissible as partial opt-out exceptions (p-b89e5a0d356db49b73c46d42). A cap on flexi-job volume as a percentage of total working volume is available only to the welfare and health sector, including childcare (p-b89e5a0d356db49b73c46d42, p-911fa25ed8f1c1f0e3be4805). This matches flexi-job-act-2015-11-16 art. 2, §§ 5 and 8, and flexi-job-amendment-act-2026-06-28 art. 15 as described above. Current force not certified.","Cross-check 2026-12-08 (press releases, not law): news-pc121-flexi-exclusion-2026-10-02 (Council of Ministers, 2 October 2026, p-606a6ec3218f468a22a59a90) reports approval of a draft royal decree amending the royal decree of 30 August 2026 to exclude PC 121 (cleaning) from the flexi-job scope except for pensioners, at the request of PC 121 with a collective agreement, and names no other sector; this matches the published royal decree of 29 November 2026 (flexi-job-scope-amendment-royal-decree-2026-11-29) and gives no sign of a PC 124 exclusion. news-flexi-job-scope-2026-06-22 (Council of Ministers of 20 June 2026, p-f85f7a146ad51b701c895a7e, p-cab3707f2a4dbc3f0b087ef7) describes the draft that became the royal decree of 30 August 2026 as using the delegation, until 31 August 2026, to turn partial authorisations into partial exclusions and keep exclusions for the sectors that wished to keep their regime, with the other sectors of the former royal decree falling wholly within the scope; that matches flexi-job-amendment-act-2026-06-28 art. 15 as described above. The release names the former decree once as 'koninklijk besluit van 18 april 2026' and once as '18 april van 2024'; the act (art. 11) repeals the royal decree of 18 April 2024, so the 2026 date is taken as an error in the release. Both releases describe drafts submitted to the Council of State; the published royal decrees govern. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1526-flexi-jobs-act-2026 records the government bill on various flexi-job provisions as Chamber document 56K1526/001, filed 8 May 2026 under the art. 74 unicameral procedure (p-278dc5ace3cc1fd22fd571e4), urgency granted 13 May 2026 and adopted in plenary on 18 June 2026 (p-368910e35beffac6bab3f6af; adopted text 56K1526/009, p-307e6574642d962e9335739c), with the law dated 28 June 2026 and published in the Belgian Official Gazette of 2 July 2026, no. 144 (p-278dc5ace3cc1fd22fd571e4). This matches the archived Justel header of flexi-job-amendment-act-2026-06-28 (publication 2 July 2026, entry into force 1 July 2026, p-340eec42def611541c272f09). Current force not certified.","Cross-check 2026-12-09 (bill, committee reports and committee texts, not law; chamber-doc-56-1526-001-flexi-job-bill p-ed5aac4e523984cf21cfcf3f, p-d99833dcbb75025addd61029, p-a718d279b8f77ee535fd24bd; -003-flexi-job-report p-2af97736de32192b53971fae; -004-flexi-job-text-adopted p-d0d1b159fcc3347b7b683f91; -006-flexi-job-second-report p-a0746aaeafc03939e2577b16; -007-flexi-job-text-adopted p-0d0c07ede4097ab910a2c378): the government bill of 7 May 2026 already has the 17 articles and the article numbers of the Act of 28 June 2026. Amendments 1 to 4 were rejected, the text adopted in second reading is declared identical to the articles adopted in first reading (DOC 56 1526/004), and the Dutch text of 004 matches flexi-job-amendment-act-2026-06-28; the bill differs only editorially (e.g. '150 procent' for '150 %'). No bill reading differs in substance from the Act, and commencement is 1 July 2026 in bill art. 17, 004 art. 17 and Act art. 17 (p-0b37c0551110c6976e84df86). Only the preliminary draft annexed to the bill differs: it has arts. 1 to 15 with an art. 7/1 and a start date of 1 April 2026, so article numbers in the Council of State opinion are draft numbers (draft 7/1 = Act art. 8; draft 8 to 14 = Act arts. 9 to 15; draft 15 = Act arts. 16 and 17). Documents 56K1526/008 (amendment after report) and /009 (text adopted in plenary) are not archived; the published Act, not these Chamber documents, is the law. Current force not certified.","Cross-check 2026-12-09 (explanatory memorandum, Council of State opinion and committee reports, not law; chamber-doc-56-1526-001-flexi-job-bill p-c584dc9aaef3e48f1ac56a36, p-8bec07fbb74864c294ec48be, p-c0da2e9fab0f3cfdaaf96843; -003-flexi-job-report p-f6c72f086157f3c0955118e9, p-5d4d503818f6fe857cb9f32f): the memorandum reads art. 14 of the Act of 28 June 2026 (quarterly basis for 2026) as the yearly procedure with a request to RSZ by 30 June 2026 for a royal decree in force on 1 October 2026. This narrows the Liantis contradiction above: 'vanaf 1 oktober 2026' is the date the memorandum expected for a quarterly decree in 2026, not an error against the yearly 1 January rule. It does not settle the law: art. 14 itself (p-6c98ee97b849e4e100b44a4d) names neither 30 June nor 1 October, the Council of State's advice to state the derogation in the text was not followed, and the published royal decree of 29 November 2026 excludes PC 121 from 1 January 2027. The memorandum also reads 'het volgende kalenderjaar' in art. 2, § 8, 2° as the year following the request. The PC 124 agreements of 16 July and 15 October 2026 are both later than 30 June 2026; whether a PC 124 request reached RSZ by 30 September 2026 is not shown by any archived text, and unsettled. The Chamber documents do not mention construction or PC 124: the minister lists as confirmed opt-outs only PC 320, PC 323, Flemish childcare and agriculture and horticulture, and states that required diplomas, attestations or certificates and other norms keep applying to flexi-job workers. That statement of intent bears on the basic safety training of art. 50bis of the royal decree of 25 January 2001 but is no legal rule on PC 124. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law, and the French Justel text): chamber-doc-56-1526-008-flexi-job-plenary-amendment holds plenary amendments nos. 5 to 13 (e.g. no. 5 on art. 7, passage p-2c66aab763b6653acfce34c7), and chamber-doc-56-1526-009-flexi-job-text-plenary (passage p-0e1ad64bc585d4ec8cc1dd22) states that the text adopted by the plenary on 18 June 2026 'is dezelfde als de artikelen aangenomen in eerste lezing door de commissie (DOC 56 1526/004)', so none of those amendments changed the adopted text (an inference: 009 does not mention the amendments). This confirms by the Chamber's own statement what the first 2026-12-09 line above inferred from the Dutch text of 004 matching the Act, and replaces that line's statement that documents 56K1526/008 and /009 are not archived: both are now archived. The French text of the Act (flexi-job-amendment-act-2026-06-28-fr) has the same art. 9 ('électronique', passage p-210a60781a586bdcc912e095), art. 14 ('sur la base trimestrielle', passage p-d273d0aadd11f816970ce730) and art. 17 (in force on 1 July 2026, passage p-4a7a012a6f054270c79469b0). Current force not certified.","The text of art. 2 between 1 January 2024 and 30 June 2026 is archived only through the amending Programme Act of 2023. The Act of 28 June 2026 names an amendment by an Act of 14 January 2026 that is not archived; whether it touched the procedure stated here is unknown."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-136e34c3cd8291d12a62817d","quote":"par la loi du 5 décembre 1968, à l’exception de celles"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-136e34c3cd8291d12a62817d","quote":"bij in Ministerraad overlegd koninklijk besluit op unanieme"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-136e34c3cd8291d12a62817d","quote":"collectieve arbeidsovereenkomst hebben afgesloten op"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-609d1ce284838627f9fd2f6b","quote":"op 30 september aan de Rijksdienst voor sociale zeker-"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-609d1ce284838627f9fd2f6b","quote":"entre en vigueur le 1er janvier de l’année suivante.”;"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-9dac1c6ab9031ebf540c3b16","quote":"des données vérifiables par l’Office national de sécurité"},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-9dac1c6ab9031ebf540c3b16","quote":"een Fonds voor Bestaanszekerheid bevoegd is en waar-"},{"id":"e8","sourceId":"chamber-55-3697-016","passageId":"p-059090954e39b48ec5ed646a","quote":"op 1 januari van het volgende kalenderjaar;"},{"id":"e9","sourceId":"chamber-55-3697-016","passageId":"p-5082c6731aa72a61a5334151","quote":"partielle des secteurs est possible sur base trimestrielle."},{"id":"e10","sourceId":"chamber-55-3697-016","passageId":"p-004840144c13de2c4bedc28a","quote":"Ce chapitre entre en vigueur le 1er janvier 2024."},{"id":"e11","sourceId":"programme-act-2023-12-22","passageId":"p-05416488b34689daa62ab3c4","quote":"Voor wat betreft de bedrijfstakken die ressorteren onder de wet van 5 december 1968, met uitzondering van deze onder de bepalingen onder 1° tot en met 14° of paragraaf 2, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk toe te laten of opnieuw uit te sluiten of gedeeltelijk uit te sluiten."},{"id":"e12","sourceId":"programme-act-2023-12-22","passageId":"p-05416488b34689daa62ab3c4","quote":"De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité."},{"id":"e13","sourceId":"programme-act-2023-12-22","passageId":"p-05416488b34689daa62ab3c4","quote":"De vraag tot een toelating of uitsluiting moet uiterlijk op 30 september aan de Rijksdienst voor sociale zekerheid tegen ontvangstbevestiging overgemaakt worden om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt."},{"id":"e14","sourceId":"programme-act-2023-12-22","passageId":"p-d260aad90dabe426d8b8aaa5","quote":"1° de afbakening van de bedrijfstakken gebeurt op basis van door de Rijksdienst voor sociale zekerheid controleerbare gegevens, zoals:\na) het paritair comité of subcomité;\nb) de hoofdactiviteiten die beantwoorden aan de omschrijving van NACE codes;\nc) de ondernemingen van een bedrijfstak waarvoor een Fonds voor Bestaanszekerheid bevoegd is en waarvoor de Rijksdienst voor sociale zekerheid een bijdrage int op basis van artikel 7 van de wet van 7 januari 1958"},{"id":"e15","sourceId":"programme-act-2023-12-22","passageId":"p-d260aad90dabe426d8b8aaa5","quote":"een koninklijk besluit bepaalt de datum van inwerkingtreding van de toelating of uitsluiting telkens op 1 januari van het volgende kalenderjaar;"},{"id":"e16","sourceId":"programme-act-2023-12-22","passageId":"p-80f36cd2ea2f1237dc3aaffc","quote":"Voor het jaar 2024 is een gehele of gedeeltelijke toelating (of uitsluiting) van sectoren mogelijk op kwartaalbasis."},{"id":"e17","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"Dit hoofdstuk treedt in werking op 1 januari 2024."},{"id":"e18","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"Artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, vervangen bij de wet van 25 december 2017 en laatstelijk gewijzigd bij de wet van 14 januari 2026, wordt vervangen als volgt:"},{"id":"e19","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969"},{"id":"e20","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten."},{"id":"e21","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Deze wet treedt in werking op 1 juli 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e17"],"note":"Programme Act of 22 December 2023, art. 194: the flexi-job chapter is in force from 1 January 2024. The partial annulment of art. 194 by the Constitutional Court concerns art. 183, 2° and 3°, and art. 184, not this procedure."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e18","e21"],"note":"Exclusive. The Act of 28 June 2026, arts. 5 and 17, replaces art. 2 of the Act of 16 November 2015 from 1 July 2026. A similar procedure to exclude or readmit flexi-jobs exists in the new art. 2."},"transitional":[{"text":"For the year 2024 authorisation or exclusion was possible on a quarterly basis (Programme Act of 22 December 2023, art. 193).","evidenceIds":["e16"]}],"verifiedOn":"2026-12-24"}}
```

## lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf

- inputSha256: `98700dced63acaa5f87a2ecd1f74d2902f870ecd69abfeaf9b52e63f8ecf24af`
- dependencyDigests: `{}`
- passages: pc124-rest-days-cao-binding-2026-03-05/p-2ce1eef9587b705d2cb86c02 (cited), pc124-rest-days-cao-binding-2026-03-05/p-ca6ad86ad4b9023c526ab096 (cited), pc124-rest-days-cao-binding-2026-03-05/p-46f9a1f20e8aa686bf6380fc (cited), pc124-rest-days-cao-binding-2026-03-05/p-0920d4583f58b258014450e4 (cited), pc124-rest-days-cao-binding-2026-03-05/p-abddc378476a2135ce324f22 (cited), pc124-rest-days-cao-binding-2026-03-05/p-36804b13844d9867194b24b0 (context), pc124-rest-days-cao-binding-2026-03-05/p-035ec41ab0312403a353a835 (cited), pc124-rest-days-cao-binding-2026-03-05/p-1a719c7fa7b86700863a2363 (cited), pc124-rest-days-cao-binding-2026-03-05/p-c6c7fdb63a753135a21b9d90 (context), pc124-rest-days-cao-binding-2026-03-05/p-dd4a6679fe7e0795e1d0a49a (cited), pc124-rest-days-cao-binding-2026-03-05/p-f9c76f696e1c979aa01c24ce (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-rest-days-cao-binding-2026-03-05/p-19f2f7ead8f9f0179d7e85e1 (context), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-b10d7b922e4e22a2a1200b1c (cited), collective-agreements-act-1968/p-9fcc032c697a727b762ac196 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf","kind":"reference","title":"Royal decree of 5 March 2026 (Official Gazette 17 March 2026) declares generally binding the PC 124 agreement of 28 October 2025 on the 2026 collective rest days: regime A 7-8 April and 28-31 December 2026, regime B 29-30 April and 28-31 December 2026, Brussels by company choice; binding from 1 January to 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-ca6ad86ad4b9023c526ab096","quote":"5 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 28 oktober 2025"},{"id":"e2","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-2ce1eef9587b705d2cb86c02","quote":"Publicatie van 17 maart 2026"},{"id":"e3","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-ca6ad86ad4b9023c526ab096","quote":"inzonderheid op artikel 28;"},{"id":"e4","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-46f9a1f20e8aa686bf6380fc","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 28 oktober 2025"},{"id":"e5","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-0920d4583f58b258014450e4","quote":"(Overeenkomst geregistreerd op 17 november 2025 onder het nummer 196413/CO/124)"},{"id":"e6","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-abddc378476a2135ce324f22","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comit"},{"id":"e7","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-abddc378476a2135ce324f22","quote":"eveneens van toepassing op de uitzendkrachten"},{"id":"e8","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"Regime A :\n- Dinsdag 7 april 2026;\n- Woensdag 8 april 2026;\n- Maandag 28 december 2026;\n- Dinsdag 29 december 2026;\n- Woensdag 30 december 2026;\n- Donderdag 31 december 2026."},{"id":"e9","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"Regime B :\n- Woensdag 29 april 2026;\n- Donderdag 30 april 2026;\n- Maandag 28 december 2026;\n- Dinsdag 29 december 2026;\n- Woensdag 30 december 2026;\n- Donderdag 31 december 2026."},{"id":"e10","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"gelegen in het Vlaamse Gewest en in de gemeenten die behoren tot de Duitstalige Gemeenschap"},{"id":"e11","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"gelegen in het Waalse Gewest (met uitzondering van de gemeenten die behoren tot de Duitstalige Gemeenschap)"},{"id":"e12","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"gelegen in het Brusselse Hoofdstedelijk Gewest, van de ondernemingen bedoeld in artikel 1, wordt het toepasselijke regime (A of B) bepaald op ondernemingsvlak"},{"id":"e13","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-dd4a6679fe7e0795e1d0a49a","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e17","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-1a719c7fa7b86700863a2363","quote":"kan op ondernemingsvlak gekozen worden voor de toepassing van het andere regime"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-b10d7b922e4e22a2a1200b1c","quote":"kan door de Koning algemeen verbindend worden verklaard op verzoek van het orgaan"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e20","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-ca6ad86ad4b9023c526ab096","quote":"Gelet op het verzoek van het Paritair Comit"}],"actor":{"text":"The King, by royal decree of 5 March 2026 taken under art. 28 of the Act of 5 December 1968 on collective agreements, at the request of Joint Committee 124.","evidenceIds":["e1","e3","e18","e20"]},"action":{"text":"Declares generally binding the PC 124 collective agreement of 28 October 2025 (registered 17 November 2025, number 196413/CO/124), reproduced as an annex, which amends the agreement of 10 February 2022 on working-time reduction for the 2026 rest days. A generally binding agreement binds all employers and workers within the joint committee's remit, in so far as they fall within the scope set by the agreement (art. 31 of the Act).","evidenceIds":["e1","e4","e5","e14","e19"]},"conditions":[{"text":"The agreement applies to employers of undertakings under Joint Committee 124 and the manual workers they employ, and also to agency workers employed in those undertakings and the agency that supplies them. Whether the supplying agency itself falls within the remit of Joint Committee 124 and so is bound under art. 31 of the Act is not decided here: art. 31 binds employers and workers within the joint body's remit only in so far as they fall within the scope set by the agreement.","evidenceIds":["e6","e7","e19"]},{"text":"Regime A applies to workers employed in establishment units in the Flemish Region and in the municipalities of the German-speaking Community; regime B to those in the Walloon Region (excluding those municipalities); for establishment units in the Brussels-Capital Region the regime (A or B) is set at company level. A company may opt for the other regime under the new art. 2/1 (see lk-05eeba3d-7f20-4ad9-8703-a5d491127a00 and, for Brussels, lk-5c39045c-33e8-425e-9bf5-6930d5531c70).","evidenceIds":["e10","e11","e12","e17"]}],"timing":[{"text":"Published in the Official Gazette of 17 March 2026 (numac 2026200374).","evidenceIds":["e2"]},{"text":"The agreement is concluded for a fixed term, in force 1 January 2026 and ending 31 December 2026. Under art. 32 of the 1968 Act a binding royal decree takes effect from the date the agreement enters into force, so the binding effect runs from 1 January 2026 (agent's application of art. 32; the decree has no own entry-into-force clause); under art. 33 the decree stops having effect when the fixed term expires.","evidenceIds":["e13","e15","e16"]}],"quantities":[{"text":"Regime A rest days 2026: Tuesday 7 April, Wednesday 8 April, Monday 28, Tuesday 29, Wednesday 30 and Thursday 31 December 2026.","evidenceIds":["e8"]},{"text":"Regime B rest days 2026: Wednesday 29 April, Thursday 30 April and Monday 28, Tuesday 29, Wednesday 30 and Thursday 31 December 2026.","evidenceIds":["e9"]}],"limitations":["Source: the Official Gazette publication of the binding royal decree as archived from the Gazette's website (numac 2026200374), including the annex text of the agreement. Legislation for the decree; the annexed agreement remains a sectoral collective agreement. The dates in the annex agree with the deposited copy cited in lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6; the regime-choice and Brussels articles (arts. 4 and 5 of the agreement, new arts. 2/1 and 2/2) and the Constructiv modalities (art. 6) are covered there and in lk-05eeba3d and lk-5c39045c, and are not repeated here.","Accented letters are damaged in the archived HTML (for example 'Comit' followed by a replacement character); quotes stop before them.","The six statutory rest days for 2026 under royal decree no. 213 are set separately by the royal decree of 19 December 2025 (Friday 2 January, Friday 15 May and Monday 21 to Thursday 24 December 2026; see lk-84e79a18-becc-44f6-898b-3fd67e750169) and need no binding step. A 2026 PC 124 calendar therefore holds both sets (12 days); this total is an inference. 7 and 8 April 2026 were statutory days under the original art. 5 of the royal decree of 18 May 2022 and are regime A agreement days here; no overlap remains after the 19 December 2025 decree. Documentation only.","Open point, not analysed: the agreement fixes the deadlines for a company's regime choice on 1 and 15 December 2025, before the agreement took effect (1 January 2026) and before the binding decree was published (17 March 2026). Whether those deadlines bound employers not affiliated to a signatory organisation before publication needs a legal judgement; for Flie the regime is an administrator setting in any case, never guessed.","2027 and 2028: the PC 124 agreement of 2 July 2026 (pc124-cao-2026-07-02-rest-days) is not shown to be generally binding; no binding royal decree is archived (see lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426). The statutory 2027-2028 days are in the royal decree of 4 October 2026 (lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57).","Arts. 28, 31, 32 and 33 of the Act of 5 December 1968 were read in the archived Justel copy (collective-agreements-act-1968); later amendments to those articles were not checked against live Justel.","For Flie: candidate sector-calendar entries for 2026 per establishment-unit region, with the Brussels regime and any opt-out recorded by the administrator. The dates are past for planning purposes (research date 9 December 2026) except 28 to 31 December 2026.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e13","e15"],"note":"The agreement is in force from 1 January 2026; under art. 32 of the 1968 Act the binding decree takes effect from the same date (published 17 March 2026, so within one year)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e13","e16"],"note":"Exclusive. The agreement ends on 31 December 2026 and under art. 33 of the 1968 Act the binding decree ends with it."},"verifiedOn":"2026-12-24"}}
```

## lk-01ccaee2-8800-4514-92e7-5422b6920a2f

- inputSha256: `877d0b9c0dbb1869802b61659b6844847e566fc527c6c45dfea3c2ceff8705bf`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-f3e8ae7df257f2ee2106c41a (context), royal-decree-2007-12-27-gazette/p-9d2b77695488d488f2cfb44a (cited), royal-decree-2007-12-27-gazette/p-f0966ae5a35d1dd467b49575 (cited), royal-decree-2007-12-27-gazette/p-85bfd24048374c8d682b2f56 (context), royal-decree-2007-12-27-gazette/p-519e4e20a2e6315a9192637c (context), royal-decree-2007-12-27-gazette/p-1c7f16d32d3806bef7ad35ec (cited), royal-decree-2007-12-27-gazette/p-bfdb6a02625dc0f8e2a21399 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01ccaee2-8800-4514-92e7-5422b6920a2f","kind":"reference","title":"Historical explanation of 2007 (report to the King, not a rule): the royal decree of 27 December 2007 replaced the royal decree of 26 December 1998 to align withholding and joint liability with CJEU judgment C-433/04; the contractor registration it describes ended on 31 August 2012","actor":{"text":"Ministers proposing the royal decree of 27 December 2007 (report to the King and preamble).","evidenceIds":["e1"]},"action":{"text":"Stated in 2007 that the decree replaced the royal decree of 26 December 1998 because, after the CJEU judgment of 9 November 2006 (C-433/04), withholding and (fiscal) joint liability could no longer be automatic, preventive and general, while the government did not intend to abolish these anti-fraud measures for construction.","evidenceIds":["e1","e2","e3","e4","e7","e8"]},"timing":[{"text":"The decree entered into force on 1 January 2008. Its arts. 1 to 18, with the rules on contractor registration, were repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2). There is no contractor registration under these articles any more.","evidenceIds":["e12","e9","e10","e11"]}],"quantities":[{"text":"Past, until 31 August 2012: registration became voluntary and a single registration covered all works on immovable property instead of the former 28 partial categories.","evidenceIds":["e5","e6","e9","e10","e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.","Contractor registration (enregistrement / registratie) was abolished from 1 September 2012; do not build a registration check on this record. This proposition describes the text as first published only.","The report summarises the programme law of 27 April 2007; that law and the judgment were not read in this package.","Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived.","Cross-check 2026-12-08: the operative texts are archived as royal-decree-2007-12-27 (consolidated), social-security-act-1969 (art. 30bis) and, for the tax side from 1 January 2020, recovery-code-art-53 to recovery-code-art-59 and income-tax-code-art-393. Arts. 400 to 408 CIR/WIB 1992 are not archived (income-tax-code-1992 holds only the title and list of amending acts); fod-withholding-summary footnotes label arts. 402 to 404 WIB 92 as former ('oud'). royal-decree-2007-12-27 art. 42 (p-a6ed944058d8be9e80fc7d9b) repeals the royal decree of 26 December 1998. The programme law of 27 April 2007 is not archived; social-security-act-1969 records art. 30bis as replaced by it (art. 55, in force 01.01.2008, p-e912ae67d2080c9e4ec2ce1c)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-9d2b77695488d488f2cfb44a","quote":"a pour objectif de remplacer l’arrêté royal du"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-9d2b77695488d488f2cfb44a","quote":"En effet, suite à l’arrêt de la Cour de justice des Communautés"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-9d2b77695488d488f2cfb44a","quote":"que le prélèvement et la responsabilité solidaire (fiscale) ne pouvaient"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f0966ae5a35d1dd467b49575","quote":"- automatique, - automatisch,"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f0966ae5a35d1dd467b49575","quote":"- L’enregistrement est volontaire."},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f0966ae5a35d1dd467b49575","quote":"travaux en état immobilier (et non plus les 28 catégories partielles)."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c7f16d32d3806bef7ad35ec","quote":"(réf. : C-433/04);"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c7f16d32d3806bef7ad35ec","quote":"Qu’il n’est pas dans les intentions du gouvernement de supprimer"},{"id":"e9","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007"},{"id":"e10","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Art. 2. Treden in werking op 1 september 2012 :"},{"id":"e11","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."},{"id":"e12","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à"}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"A report to the King explains a decree and has no period of application of its own. The decree it explains entered into force on 1 January 2008 (art. 43)."},"applicationUntil":{"status":"UNKNOWN","note":"No single end date. The registration rules that the report describes ended on 1 September 2012 (exclusive; royal decree of 3 August 2012, arts. 1 and 2). The withholding and joint liability that it also mentions continue in later, amended texts."},"verifiedOn":"2026-12-24"}}
```

## lk-1c2f746c-6179-489c-ad7e-5c066a231edd

- inputSha256: `f33e632fcec3bb50172841a17cb1f17ede3da51b027a4d45d05bc361abd1a304`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-2130576541cb7e05585bb59a (context), royal-decree-2014-02-11/p-0aafb2282a5138a52bd43987 (cited), royal-decree-2014-02-11/p-30da703a363dee6b2ef88c77 (context), nar-advice-2465-attendance-registration/p-1422dd4959fab051851e46f3 (context), nar-advice-2465-attendance-registration/p-0cd5d89b427aa9ac3351b9ae (cited), nar-advice-2465-attendance-registration/p-8945046442ec80d69e8d90cc (context), nar-advice-2465-attendance-registration/p-1f4a58d40d77313b6530b667 (context), nar-advice-2465-attendance-registration/p-b9aa19ddf939783e8d85abfa (cited), nar-advice-2465-attendance-registration/p-9a3725d80fd54c835bfa2c88 (context), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), royal-decree-2014-02-11/p-9fb7cf3eb66de4358913f285 (cited), royal-decree-2014-02-11/p-9342c090af67c0d91705f7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c2f746c-6179-489c-ad7e-5c066a231edd","kind":"reference","title":"Report to the King on the royal decree of 11 February 2014 (explanation, not a rule), presence registration until 31 December 2026: on-site system or another automatic method allowing remote or advance registration (art. 31ter of the Welfare Act); advance registration is abolished from 1 January 2027; RSZ as processor","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-0aafb2282a5138a52bd43987","quote":"Artikel 31ter van de wet bepaalt hoe de registratie moet gebeuren, ofwel op de bouwplaats door middel van een elektronisch aanwezigheidsregistratiesysteem"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-0aafb2282a5138a52bd43987","quote":"ofwel via een andere automatische registratiewijze die met name een registratie op afstand of een voorafgaande registratie mogelijk maakt."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-0aafb2282a5138a52bd43987","quote":"Gezien de Rijksdienst voor Sociale Zekerheid, de verwerker van de aanwezigheidsgegevens, een instelling van sociale zekerheid is"},{"id":"e4","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-0cd5d89b427aa9ac3351b9ae","quote":"nisch aanwezigheidsregistratiesysteem, hetzij door middel van een andere automa-"},{"id":"e5","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-b9aa19ddf939783e8d85abfa","quote":"door de mogelijkheid van een anticipatieve registratie van de aanwezigheid uit de"},{"id":"e6","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft."},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-e13d5c7e2ad47ec29a7c9659","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-4ee23068a98e01805696b683","quote":"Art. 5. In artikel 9 van hetzelfde besluit worden de woorden \"hetzij onmiddellijk hetzij anticipatief\" vervangen door het woord \"onmiddellijk\"."},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"2° dit besluit."},{"id":"e12","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"4° paragraaf 3 wordt opgeheven."},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1°"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e16","sourceId":"royal-decree-2014-02-11","passageId":"p-9fb7cf3eb66de4358913f285","quote":"dit besluit treden in werking op 1 april 2014."}],"actor":{"text":"Report to the King accompanying the decree.","evidenceIds":["e1"]},"action":{"text":"Explains the rules as they apply from 1 April 2014 until 31 December 2026: art. 31ter allows registration either on site through an electronic system or through another automatic method allowing remote or advance registration. It also describes RSZ as processor of the presence data with a security adviser.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Change from 1 January 2027 (legislation): the royal decree of 16 September 2026 repeals art. 10 on advance registration and leaves only 'immediately' in art. 9 on the other registration method; the Programme Act of 30 May 2026 (art. 127, 4°) repeals § 3 of art. 31sexies of the Welfare Act. Art. 31ter, § 1, 2°, on another automatic method with equivalent guarantees, itself stays in the text.","evidenceIds":["e7","e8","e10","e12","e11","e13","e14"]},{"text":"Later preparatory text and guidance (not law): the National Labour Council (advice 2.465, 21 October 2025) describes art. 31ter as allowing registration on site or by another automatic method that allows prior registration, and records that the draft decree removes anticipatory registration; FOD WASO's Beswic article (guidance) says advance or remote registration by employers is abolished. The amending royal decree of 16 September 2026 (legislation) repeals art. 10 from 1 January 2027; RSZ guidance announces the new regime for 1 April 2027.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. That consolidation does not contain the royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (registration at each arrival and departure from 1 January 2027); their effect on advance registration is stated in the timing. Verify the version in force for each date.","Non-normative text: report to the King or Council of State advice on the draft decree, published with the Justel text. It explains or comments on the decree and creates no obligation by itself.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","RSZ's date of 1 April 2027 is guidance; the date in the law is 1 January 2027 (owner decision D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e15","e16"],"note":"Start of the rules that the report explains: art. 31ter of the Welfare Act and the royal decree of 11 February 2014. The report itself is an explanation without a period of application."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7","e8","e10","e11"],"note":"Exclusive. From 1 January 2027 the royal decree of 16 September 2026 abolishes advance registration, so the explanation no longer describes the rules. RSZ guidance names 1 April 2027 for the new service; that is not law. The remark on RSZ as processor is not touched by this change."},"verifiedOn":"2026-12-24"}}
```

## lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9

- inputSha256: `b61a92adf53a9c9ac727b073680a7fdc8d6d0ab008c7b7e78d99c7597ea4dfbb`
- dependencyDigests: `{}`
- passages: royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (context), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), royal-decree-38-1967/p-c60dc189dfb88b64912cfc3d (context), royal-decree-38-1967/p-c52c3e95f94f083526d91b76 (cited), royal-decree-38-1967/p-1840598dd2c9adf71bd16672 (context), rsvz-withholding/p-3affbc604c201fc2c9a6870d (context), rsvz-withholding/p-fc4f6ce8d1e9452c02bf26cd (cited), rsvz-withholding/p-afb09957dc88331aaa99ce81 (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9","kind":"threshold","title":"Royal Decree No. 38 art. 15/1: indexed de minimis threshold for social debts and power to raise it","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast;"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot\nmaximaal 5.000 euro."},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-c52c3e95f94f083526d91b76","quote":"zijn gebonden aan het indexcijfer der consumptieprijzen 142,75. Met\nhet oog op het innen der bijdragen voor een bepaald jaar, worden zij vermenigvuldigd met een breuk, die in het\nbegin van elk jaar door de Koning wordt vastgesteld. De noemer van deze breuk is 142,75;"},{"id":"e9","sourceId":"rsvz-withholding","passageId":"p-fc4f6ce8d1e9452c02bf26cd","quote":"De invoering van de inhoudingsplicht zal gefaseerd verlopen in functie van het bedrag van de samengevoegde sociale schuld, te beginnen met de grootste samengevoegde sociale schulden."},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"The RSVZ when establishing whether a contractor or subcontractor has social debts.","evidenceIds":["e1"]},"action":{"text":"Disregards social debts whose total does not exceed the threshold; the King may raise the amount by decree deliberated in the Council of Ministers.","evidenceIds":["e1","e2"]},"timing":[{"text":"Art. 15/1 is in force from 1 July 2024.","evidenceIds":["e10"]},{"text":"The amount is adjusted on 1 January of each year by the art. 14 § 1 index.","evidenceIds":["e1"]},{"text":"RSVZ guidance (not law) says the withholding will be introduced in phases by size of the aggregate social debt, largest debts first.","evidenceIds":["e9"]}],"quantities":[{"text":"Base amount 558.55 euro, linked to the consumer price index of art. 14 § 1 (index 142.75); debts whose sum does not exceed it are not social debts. The indexed amount differs per calendar year.","evidenceIds":["e1","e3"]},{"text":"May be raised to at most 5,000 euro.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text (amendments published up to 1 June 2026) and the Justel copies of the Programme Act of 30 May 2026 and the royal decree of 25 November 2025 only; verify the authentic Belgisch Staatsblad publications and any amendment or implementing decree published after 1 June 2026 before relying on them.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule.","The amount for one year is not stated in this record because it changes each 1 January. The fraction for contributions due for 2026 is in lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c; the RSVZ guidance figure for reference year 2026 (EUR 2,647.00, passage p-fc4f6ce8d1e9452c02bf26cd of rsvz-withholding) must not be used for 2027. The royal decree with the fraction for 2027 is not archived. Indexation checked 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026) links the amount to 'het indexcijfer bedoeld in artikel 14, § 1' and adjusts it on 1 January each year. Art. 14 § 1 ties the amounts it names to consumer price index 142.75 and multiplies them, for each contribution year, by a fraction the King sets with denominator 142.75; rsvz-index-royal-decree-2025-11-25 art. 1, 2° (in force 1 January 2026, art. 2) sets that fraction for 2026 at 676,50/142,75. Neither art. 15/1 nor art. 17bis spells out a formula or a rounding rule for their own amounts, so the method is not confirmed by the text. As a consistency check only: applying the 2026 art. 14 § 1 fraction gives 558.55 x 676.50/142.75 = 2,646.9988 (EUR 2,647.00 rounded to the cent) and 2,232.14 x 676.50/142.75 = 10,578.2326 (EUR 10,578.23), exactly the RSVZ guidance figures. The differences are therefore explained by yearly indexation, not by a royal decree raising the threshold. The art. 11 § 3 fraction 676,50/630,85 in art. 1, 1° of the same decree concerns provisional contributions on income and is not the index these articles name.","No royal decree using the power to raise the amount (to at most EUR 5,000) is archived, and the consolidation to 1 June 2026 still reads 558,55; a decree published later was not checked. The Programme Act of 30 May 2026 (art. 142) amends only §§ 4 to 6 and leaves this threshold unchanged.","The phased introduction by debt size is stated only in RSVZ guidance; no archived legal text provides it. The text setting the 30 October 2026 start and any phasing (registry rsvz-withholding-start-2026-10-30) is still EXISTENCE_UNCONFIRMED; the Justel notes date art. 15/1 from 1 July 2024 and the replaced § 4 from 11 June 2026. Product dates must stay configurable. Flie must not hard-code either figure or compute a debtor status itself.","The phasing statement (RSVZ guidance, e9) is a separate guidance claim about the roll-out, not about the amount; it is kept here only because no other record carries it (the phase-in record lk-e93bd9f2-6752-4fd0-bff9-e8e309675362 does not state phasing by debt size). The same threshold, indexation and power to raise it are also stated in lk-06568953-81fa-433e-a50f-d0e96f0af424 (from the enacted act) and as a condition in lk-581d76b9-3466-41bc-acbe-1a7546151bda; this record is the one on the consolidated text, and no canonical threshold record has been chosen."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e10"],"note":"Entry into force of art. 15/1, inserted by the Act of 22 December 2023. The only later amendment shown by Justel (11 June 2026) concerns §§ 4 to 6, not this threshold."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule on the threshold and its yearly indexation has no end date. Each indexed amount holds for one calendar year only."},"verifiedOn":"2026-12-24"}}
```

## lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16

- inputSha256: `31d75eddc1cde771a92c6a8b3d7491849cc12cabb26b2470c29dff8789c93ffb`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e2eec1abb943ba98d0b5dc51 (cited), fps-employment-posting-sheet-pc124-en/p-978a8636a5bbd65fa3ba785a (cited), fps-employment-posting-sheet-pc124-en/p-c4d553fb5bbca9df40fa5cb1 (cited), fps-employment-posting-sheet-pc124-en/p-251ed14753465ac73626eff0 (context), fps-employment-posting-sheet-pc124-en/p-fa9b2c03d4f202f9baf36b5f (context), fps-employment-posting-sheet-pc124-fr/p-35fa68168764e509ddb298c8 (context), fps-employment-posting-sheet-pc124-fr/p-46edb5fdbc618119ecec5899 (cited), fps-employment-posting-sheet-pc124-fr/p-060602cb8fcad148b6500333 (context), fps-employment-posting-sheet-pc124-fr/p-a51072880fcf1d19696f7960 (context), fps-employment-posting-sheet-pc124-fr/p-ac99cfdccdfe9ea8d0499e3b (cited), fps-employment-posting-sheet-pc124-fr/p-b34c658e79da1f0b87cb66b1 (context), pc124-minimum-wages-2026/p-725db387d7dcc078637b1cec (context), pc124-minimum-wages-2026/p-f05d945692af1c368dbca72d (cited), pc124-minimum-wages-2026/p-535ece6e007827b015d42115 (context), pc124-minimum-wages-2026/p-3a1bd92628469743c83d640c (context), pc124-minimum-wages-2026/p-0d2ec75b4d72e165804491af (cited), pc124-minimum-wages-2026/p-df83450e35479e764bf6ae6f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16","kind":"financial","title":"PC 124 petrochemical sites in operation: indexed hourly supplement (base EUR 0.466 at 1 October 2001; indexed amount EUR 0.8060 from 1 October 2026 until the next indexation), only for time worked there","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-978a8636a5bbd65fa3ba785a","quote":"Art. 2. For work within the confines of petrochemical installations in operation, an indexed wage"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-978a8636a5bbd65fa3ba785a","quote":"supplement shall be paid. This wage supplement is fixed per 1 October 2001 at 0.466 EUR per hour."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"Art. 3. This additional salary is only granted for the time spent on work performed on the places"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e2eec1abb943ba98d0b5dc51","quote":"indexed wage supplement 0.8060 EUR ( 10/ 2026)"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-46edb5fdbc618119ecec5899","quote":"supplément de salaire indexé 0,8060 EUR (10/2026)"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ac99cfdccdfe9ea8d0499e3b","quote":"Art. 4. Cette CCT entre en vigueur le 1er avril 1990 et est conclue pour une durée indéterminée."},{"id":"e7","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Inwerkingtreding 01/10/2026"},{"id":"e8","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"Indexatie met 0,834833% in 10/2026."},{"id":"e9","sourceId":"pc124-minimum-wages-2026","passageId":"p-0d2ec75b4d72e165804491af","quote":"Loontoeslag voor gepresteerde uren binnen de omheining van petrochemische bedrijven (per uur) 0,806"}],"actor":{"text":"Employer of PC 124 manual workers working within the confines of petrochemical installations in operation.","evidenceIds":["e1"]},"action":{"text":"Must pay an indexed hourly wage supplement, only for the time spent working at those places.","evidenceIds":["e1","e3"]},"timing":[{"text":"CLA of 10 May 1990 (25432), amended by CLA of 25 October 2001, in effect from 1 April 1990.","evidenceIds":["e6"]}],"quantities":[{"text":"Base amount: EUR 0.466 per hour, fixed at 1 October 2001 and indexed since.","evidenceIds":["e2"]},{"text":"Indexed amount from 1 October 2026: EUR 0.8060 per hour. It holds only until the next indexation; the archived texts give no end date for it.","evidenceIds":["e4","e5","e7","e8","e9"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-46edb5fdbc618119ecec5899, p-e2eec1abb943ba98d0b5dc51.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The amount of EUR 0.8060 holds from 1 October 2026 and changes with the index. PC 124 minimum wages are adapted each quarter (pc124-wage-scales-cao-binding-2015-04-10 art. 5, passage p-5872aa79f2686d24bb20b939), and the FPS wage page of 10/2026 names this supplement with that indexation, so a new amount is possible from 1 January 2027; no archived text states that amount or date for the supplement. In undertakings whose pay periods do not start on the first day of the month, wage changes due to the index start with the next pay period (same page, passage p-f05d945692af1c368dbca72d).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-10-01","evidenceIds":["e2"],"note":"Start of the base amount of EUR 0.466 (agreement of 25 October 2001). The supplement itself exists since 1 April 1990. The indexed amount of EUR 0.8060 has its own start, 1 October 2026: see quantities."},"applicationUntil":{"status":"OPEN_ENDED","note":"The agreement is concluded for an indefinite period. The indexed amount of EUR 0.8060 is not open-ended: check it at each indexation."},"verifiedOn":"2026-12-24"}}
```

## lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6

- inputSha256: `c2d47465bdd4a1ccf2d73b6c120fc735cd724908bf2b4405d435f13d110175ca`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-7d400e28cd846aa34c2305f2 (context), chamber-doc-53-3053-001/p-b7572f537ea41a4a3ef9f995 (cited), chamber-doc-53-3053-001/p-2624dbdeef7e7f6b5b70c25d (cited), chamber-doc-53-3053-001/p-89da4db7a0f16d4de349b084 (context), chamber-doc-53-3053-001/p-167fcf30754e7be16126880c (context), chamber-doc-53-3053-001/p-aa8f6e21ec2c4a1534a3052f (cited), chamber-doc-53-3053-001/p-25aeb60f50ddd24fa46afff4 (context), chamber-doc-53-3053-001/p-288761481dea5a42ace13bdb (context), chamber-doc-53-3053-001/p-1c2191cd7f824baff8e07e48 (cited), chamber-doc-53-3053-001/p-523d48ea031aefb9daa79f4f (context), chamber-doc-53-3053-001/p-1a5e3ba4d8413c9ec7228e8e (cited), chamber-doc-53-3053-001/p-e626b9242284e2b317d1823b (cited), chamber-doc-53-3053-001/p-5d358aa374746869ddce0486 (context), chamber-doc-53-3053-001/p-3d95cb4517bc33386d9d5e22 (context), chamber-doc-53-3053-001/p-ebd362fb1cd8f44a34dc4e57 (cited), chamber-doc-53-3053-001/p-8a50088125dbae02b75e66ef (context), chamber-doc-53-3053-001/p-6f9d2040dcd2634bf5589203 (context), chamber-doc-53-3053-001/p-98409e6a1e3e24cd923e09ca (cited), chamber-doc-53-3053-001/p-6be2b8f492ffc34a249d78f5 (cited), chamber-doc-53-3053-001/p-2e6439f2b8b9abc5be29cc9a (context), chamber-doc-53-3053-001/p-6738961770472e1ba698b869 (context), chamber-doc-53-3053-001/p-35a48c8d266ef13e653ab1cc (cited), chamber-doc-53-3053-001/p-b4d7af14796e85cf4f061236 (context), chamber-doc-53-3053-001/p-85330ec90ba1a647764d614d (context), chamber-doc-53-3053-001/p-9cd8685ab303c5014178e295 (cited), chamber-doc-53-3053-001/p-72a43bd6128175722151b9e0 (context), chamber-doc-53-3053-001/p-5703dec74153ecb52059d5ae (context), chamber-doc-53-3053-001/p-432568414b0f1b3517f4fc76 (cited), chamber-doc-53-3053-001/p-edf91a6ad4f71ce05af26898 (context), chamber-doc-53-3053-001/p-5f11ff6af5f09a1cdc21e01a (context), chamber-doc-53-3053-001/p-17b596c56bad6a0a06909ef8 (cited), chamber-doc-53-3053-001/p-ab2ccc55f79bef536cbb667c (context), chamber-doc-53-3053-001/p-799cac4ddeaca6968140a77f (context), chamber-doc-53-3053-001/p-68540b305e1ed5ccdc4907be (cited), chamber-doc-53-3053-001/p-1b4860ec83b64236d8c7490c (context), presence-registration-act-2013-12-08/p-aa38bac53d8adf9100f616be (cited), presence-registration-act-2013-12-08/p-8254dc035bf2edfce7a8f664 (cited), presence-registration-act-2013-12-08/p-5088f7dcb76c8a611d22881e (cited), presence-registration-act-2013-12-08/p-e8d82cbc435dc4ab2fbb61d1 (cited), presence-registration-act-2013-12-08/p-f59ee867333ff716d23150f1 (context), presence-registration-act-2013-12-08/p-a136d7fea7a45ddb4588105c (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context), social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (cited), social-security-act-1969/p-6b2cc2930a5bc682b64a5828 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), welfare-act-1996/p-3ab1e924d89b64a881e5081a (context), welfare-act-1996/p-d3b004e1ab151490adc1c667 (cited), welfare-act-1996/p-6df9a80ffa65e9559281e9fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6","kind":"amendment","title":"From 1 January 2014: one prior declaration of works combining the social-security and well-being declarations (art. 6ter Welfare Act, inserted by the Act of 8 December 2013), with the aims stated in the bill and memorandum","actor":{"text":"Contractors subject to the article 30bis declaration and persons assimilated to them.","evidenceIds":["e4","e8"]},"action":{"text":"Art. 6ter of the Welfare Act makes the works meant in article 30bis of the Act of 27 June 1969 subject to a prior declaration with the authority the King designates, made in accordance with article 30bis and its implementing decrees, and lets the King also determine the cases in which the declaration is required for the safety and health of workers. The Act of 8 December 2013 also repealed art. 21, 2° of the Welfare Act (the separate prior notice of site opening) and art. 23, 3° (the King's power to set the cases in which that notice is required and its content).","evidenceIds":["e10","e11","e15","e16","e17","e18","e19","e20","e21","e22","e23"]},"conditions":[{"text":"The summary and memorandum state the aim is a single prior declaration made through the IT application provided by the NSSO (ONSS/RSZ), to which the well-being inspection has access.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},{"text":"The bill and the Act of 8 December 2013 also replaced the definition of 'works' in article 30bis § 1, 1°: (a) the immovable works of article 20 § 2 of VAT Royal Decree no. 1 and (b), for §§ 7 to 9, other works requiring a prior declaration for workers' safety and health under the Welfare Act. Part (a) had this wording only from 1 January 2014 to 31 March 2019; from 1 April 2019 it also covers the delivery of ready-mixed concrete and excludes listed agricultural and forestry activities. The current definition is in lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5.","evidenceIds":["e8","e9","e12","e13","e14","e24","e25","e26","e27"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The French and Dutch quotes from chamber-doc-53-3053-001 come from the bill and explanatory memorandum of 8 October 2013, which are preparatory documents, not law. The adopted Act of 8 December 2013 (presence-registration-act-2013-12-08, arts. 3 to 5) has the same rule and is quoted next to them. The erratum of 4 April 2014 to that Act is not archived separately.","Evidence e12 is the avant-projet, e13-e16 the annex coordinated texts; they confirm the same change but are not authoritative. The current article 30bis and the Welfare Act must be consulted for the current declaration-of-works rules.","Cross-check 2026-12-08: welfare-act-1996 art. 6ter (passage p-d3b004e1ab151490adc1c667, in force 1 January 2014) and social-security-act-1969 art. 30bis § 1, 1°, b) (passage p-a964831a4a1f524fc32f8353, Justel text updated to 2 July 2026) contain the adopted wording; royal-decree-2007-12-27 art. 30 § 1 (passage p-9e18ba031018c4a426eeaef5) requires the electronic declaration in the RSZ form, after which RSZ gives an identification number. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-catena-chain-declaration-faq (passage p-85f26ca7ca897d3fea272a0f) says the declaration must be made before the works start and, for works on a temporary or mobile construction site or asbestos removal, at least 15 calendar days before; passage p-b6db50a680cb8d09b84670a7 says that for temporary or mobile sites the design and control directorates, and where more than one contractor works the safety and health coordinators, are reported under 'Bouwdirecties'. The 15-day period matches royal-decree-2001-01-25 art. 46 for the prior notice, not the consolidated art. 30bis § 7 of social-security-act-1969, which shows no fifteen-day period (passage p-d256381376ae461ceb970f84). Current force not certified.","Unsettled (2026-12-08): the single declaration is the bill's stated aim. The archived royal-decree-2001-01-25 (consolidated to amendments published by 14 April 2023) still words a separate prior notice before the opening of the site by the execution directorate (art. 45, passage p-b8ea87726c4f20cd0f5d49b5) to the official supervising safety at work, at least fifteen calendar days before the works (art. 46, passage p-ebbae33986fe27251a586b60). No archived text states that the art. 30bis declaration discharges that notice; whether one declaration discharges both is not settled by the archived texts."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-b7572f537ea41a4a3ef9f995","quote":"Le projet de loi déposé a deux objectifs."},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-b7572f537ea41a4a3ef9f995","quote":"et d’harmoniser les différentes déclarations qui doivent"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-2624dbdeef7e7f6b5b70c25d","quote":"Ces déclarations seront dorénavant faites via"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-aa8f6e21ec2c4a1534a3052f","quote":"déclaration préalable à effectuer par les entrepreneurs"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-1c2191cd7f824baff8e07e48","quote":"navant seront appelés déclarations — sont intégrés"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-1a5e3ba4d8413c9ec7228e8e","quote":"aura accès à cette application, de sorte qu’elle pourra"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-e626b9242284e2b317d1823b","quote":"le 3°. Vu que la déclaration des travaux sur chantiers"},{"id":"e8","sourceId":"chamber-doc-53-3053-001","passageId":"p-ebd362fb1cd8f44a34dc4e57","quote":"a) les activités visées à l’article 20, § 2, de l’arrêté"},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-ebd362fb1cd8f44a34dc4e57","quote":"b) en outre pour l’application des §§ 7 à 9, les autres"},{"id":"e10","sourceId":"chamber-doc-53-3053-001","passageId":"p-98409e6a1e3e24cd923e09ca","quote":"leurs font l’objet d’une déclaration préalable auprès de"},{"id":"e11","sourceId":"chamber-doc-53-3053-001","passageId":"p-6be2b8f492ffc34a249d78f5","quote":"À l’article 21 de la même loi, le 2° est abrogé."},{"id":"e12","sourceId":"chamber-doc-53-3053-001","passageId":"p-35a48c8d266ef13e653ab1cc","quote":"1° dans le paragraphe 1er, le 1°, est remplacé par ce qui suit:"},{"id":"e13","sourceId":"chamber-doc-53-3053-001","passageId":"p-9cd8685ab303c5014178e295","quote":"b) en outre pour l’application des §§ 7 à 9, les"},{"id":"e14","sourceId":"chamber-doc-53-3053-001","passageId":"p-432568414b0f1b3517f4fc76","quote":"b) voor de toepassing van de §§ 7 tot 9, bovendien,"},{"id":"e15","sourceId":"chamber-doc-53-3053-001","passageId":"p-17b596c56bad6a0a06909ef8","quote":"3° les cas dans lesquels l’avis préalable visé à l’article"},{"id":"e16","sourceId":"chamber-doc-53-3053-001","passageId":"p-68540b305e1ed5ccdc4907be","quote":"3° in welke gevallen de voorafgaande kennisgeving"},{"id":"e17","sourceId":"chamber-doc-53-3053-001","passageId":"p-98409e6a1e3e24cd923e09ca","quote":"Cette déclaration se fait conformément aux disposi"},{"id":"e18","sourceId":"chamber-doc-53-3053-001","passageId":"p-98409e6a1e3e24cd923e09ca","quote":"Le Roi peut également déterminer les cas dans les-"},{"id":"e19","sourceId":"presence-registration-act-2013-12-08","passageId":"p-8254dc035bf2edfce7a8f664","quote":"vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid."},{"id":"e20","sourceId":"presence-registration-act-2013-12-08","passageId":"p-8254dc035bf2edfce7a8f664","quote":"Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan."},{"id":"e21","sourceId":"presence-registration-act-2013-12-08","passageId":"p-8254dc035bf2edfce7a8f664","quote":"De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is."},{"id":"e22","sourceId":"presence-registration-act-2013-12-08","passageId":"p-5088f7dcb76c8a611d22881e","quote":"In artikel 21 van dezelfde wet wordt de bepaling onder 2° opgeheven."},{"id":"e23","sourceId":"presence-registration-act-2013-12-08","passageId":"p-e8d82cbc435dc4ab2fbb61d1","quote":"In artikel 23 van dezelfde wet wordt de bepaling onder 3°, gewijzigd bij de wet van 9 maart 2005, opgeheven."},{"id":"e24","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"a) de werkzaamheden die zijn vermeld in artikel 20"},{"id":"e25","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975"},{"id":"e26","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"met uitzondering van de volgende werkzaamheden :"},{"id":"e27","sourceId":"social-security-act-1969","passageId":"p-2cb6eaeb3ed75a7ea7fd01ac","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e28","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 2 tot 5 treden in werking op 1 januari 2014;"},{"id":"e29","sourceId":"welfare-act-1996","passageId":"p-d3b004e1ab151490adc1c667","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 3, 026; Inwerkingtreding : 01-01-2014>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e28","e29"],"note":"Art. 16, 1° of the Act of 8 December 2013: arts. 2 to 5 in force on 1 January 2014; the consolidated art. 6ter shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The repeals of arts. 21, 2° and 23, 3° took effect once, on 1 January 2014."},"verifiedOn":"2026-12-24"}}
```

## lk-68bff9be-2200-4e42-b2a7-06fc1e98d246

- inputSha256: `6677c347ea8f2a602f0663f93f02f5562d57fd052d80bd911fcd1c2156e8bd5d`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-1c6c73c43d48822e1b529a03 (context), fps-employment-posting-sheet-pc124-fr/p-939bf664c53bf7f4c8b39508 (cited), fps-employment-posting-sheet-pc124-fr/p-f7f2451942dedfa47cc7a946 (context), pc124-cao-2026-07-02-rest-days/p-050ea9750804db43f089030d (context), pc124-cao-2026-07-02-rest-days/p-765ef5c26c137eee7503429b (cited), pc124-cao-2026-07-02-rest-days/p-16b28aaf460b2aeeee17c393 (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited), pc124-rest-days-royal-decree-2026-10-04/p-827331443ac378eeec1ae4e7 (context), pc124-rest-days-royal-decree-2026-10-04/p-145d096e0144318fa6bec905 (cited), pc124-rest-days-royal-decree-2026-10-04/p-d8c2dd6136c5b4474ae5be2d (cited), pc124-rest-days-royal-decree-2026-10-04/p-9bb84bbb7e549e934f60179a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68bff9be-2200-4e42-b2a7-06fc1e98d246","kind":"threshold","title":"PC 124 posting sheet (FR): working time of 38 hours a week on an annual basis, through rest days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-939bf664c53bf7f4c8b39508","quote":"Durée du travail hebdomadaire sur base annuelle : 38 h."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-939bf664c53bf7f4c8b39508","quote":"* CCT du 22 décembre 2005 (78.810) AR 24/09/2006 - MB 15/12/2006"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-939bf664c53bf7f4c8b39508","quote":"Cette CCT entre en vigueur le 1er janvier 2006 pour une durée indéterminée."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-939bf664c53bf7f4c8b39508","quote":"* CCT du 10 février 2022 (172.954) AR 08/01/2023- MB 30/03/2023, modifiée par la CCT du 28 octobre 2025"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-939bf664c53bf7f4c8b39508","quote":"Cette CCT entre en vigueur le 1er janvier 2023 et prend fin le 31 décembre 2026"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-939bf664c53bf7f4c8b39508","quote":"*Arrêté royal du 18 mai 2022 fixant les jours de repos accordés aux ouvriers occupés par les employeurs"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-939bf664c53bf7f4c8b39508","quote":"4.2 10 Jours fériés légaux"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-765ef5c26c137eee7503429b","quote":"rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028."},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."},{"id":"e10","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-145d096e0144318fa6bec905","quote":"hebben in 2027 recht op zes rustdagen"},{"id":"e11","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-d8c2dd6136c5b4474ae5be2d","quote":"hebben in 2028 recht op zes rustdagen"}],"actor":{"text":"PC 124 employers of manual workers (sheet section 4.1, durée du travail).","evidenceIds":["e1"]},"action":{"text":"Weekly working time is 38 hours on an annual basis.","evidenceIds":["e1"]},"conditions":[{"text":"Sources named by the sheet: agreement of 22 December 2005 (78.810, binding by royal decree of 24 September 2006); until 31 December 2026 the rest-days agreement of 10 February 2022 (172.954, binding by royal decree of 8 January 2023, amended by agreement 196413 of 28 October 2025) and the royal decree of 18 May 2022 on rest days as working-time reduction.","evidenceIds":["e2","e4","e5","e6"]},{"text":"From 1 January 2027 the rest days are based on other texts, which the sheet does not name: the agreement of 2 July 2026 (200903/CO/124; six days in each of 2027 and 2028) and the royal decree of 4 October 2026 (six days in each of 2027 and 2028). See lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426 and lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57.","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"78.810 from 1 January 2006 for an indefinite period; 172.954 from 1 January 2023 to 31 December 2026; its successor 200903/CO/124 is in force from 1 November 2026 to 31 December 2028, for the rest days of 2027 and 2028.","evidenceIds":["e3","e5","e8","e9"]}],"quantities":[{"text":"38 hours a week on an annual basis; ten legal public holidays (section 4.2).","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","The sheet (13 October 2026) lists 172.954 ending 31 December 2026 and not yet its successor. That the 38 hours continue in 2027 and 2028 is an inference from the same number of rest days; no archived PC 124 text for those years states the figure. The agreement of 2 July 2026 is not shown to be generally binding: no binding royal decree is archived. The sheet says that binding force was requested for agreement 196413; it was given by royal decree of 5 March 2026 (lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf). For 2026 the statutory rest days were changed by the royal decree of 19 December 2025 (lk-84e79a18-becc-44f6-898b-3fd67e750169). The 38-hour figure results from 40 hours a week plus rest days; how the annual average is computed is not in this passage.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5"],"note":"Start of the oldest rest-days agreement the sheet still names as a basis (172.954). The 38 hours may have applied earlier on other agreements."},"applicationUntil":{"status":"OPEN_ENDED","note":"The sheet gives no end date for the 38 hours. Its rest-days basis 172.954 ends on 31 December 2026; for 2027 and 2028 the agreement of 2 July 2026 and the royal decree of 4 October 2026 again give six rest days each."},"verifiedOn":"2026-12-24"}}
```

## lk-5654ec6f-922a-4032-b790-9da26377e845

- inputSha256: `6a976a67a58f8a7124beb8cd1d7a0974e9a2c8ab2f9eeb01e7a60a8f4bb3d55e`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-ebd362fb1cd8f44a34dc4e57 (context), chamber-doc-53-3053-001/p-8a50088125dbae02b75e66ef (cited), chamber-doc-53-3053-001/p-065fbcaee2f2b924d1cd7453 (context), chamber-doc-53-3053-001/p-aa8f6e21ec2c4a1534a3052f (context), chamber-doc-53-3053-001/p-25aeb60f50ddd24fa46afff4 (cited), chamber-doc-53-3053-001/p-bb962a39b21e1779f50d1ad1 (cited), chamber-doc-53-3053-001/p-6bee544de8e7c9f546bf7bac (cited), chamber-doc-53-3053-001/p-288761481dea5a42ace13bdb (context), chamber-doc-53-3053-001/p-35a48c8d266ef13e653ab1cc (context), chamber-doc-53-3053-001/p-b4d7af14796e85cf4f061236 (cited), chamber-doc-53-3053-001/p-d729e93dd7714a42844520fe (context), chamber-doc-53-3053-001/p-2f8f03a2be305ce6318ae767 (context), chamber-doc-53-3053-001/p-fa45bc888d690c3544b6d9a8 (cited), chamber-doc-53-3053-001/p-51f87849a6b8bfed755d8674 (context), chamber-doc-53-3053-001/p-2f1a6b72d9902b3b0a5294fa (cited), chamber-doc-53-3053-001/p-6a9f5a248ae3763f398aac1d (context), presence-registration-act-2013-12-08/p-a136d7fea7a45ddb4588105c (context), presence-registration-act-2013-12-08/p-aa38bac53d8adf9100f616be (cited), presence-registration-act-2013-12-08/p-8254dc035bf2edfce7a8f664 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), subcontracting-act-2024-05-15/p-1ec08be3b2bb02b0975b313d (cited), subcontracting-act-2024-05-15/p-e2f4b3dadc2c68ad4b4723c7 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5654ec6f-922a-4032-b790-9da26377e845","kind":"definition","title":"Historical (1 January 2014 to 31 March 2022): who was assimilated to the contractor for the declaration of works of article 30bis § 7, as proposed in the 2013 bill and adopted in the Act of 8 December 2013","actor":{"text":"Persons assimilated to the contractor for article 30bis § 7 of the Act of 27 June 1969.","evidenceIds":["e1","e2","e3"]},"action":{"text":"From 1 January 2014 to 31 March 2022 the text assimilated to the contractor (a) any contractor who was its own client, building or having built for its own account in order to sell the property in whole or in part, (b) any contractor, without exception, performing for its own account the works referred to in § 1, 1°, a), and (c) for welfare-act works, the person who had to make the safety and health prior declaration.","evidenceIds":["e1","e2","e3","e9","e10","e11","e12","e13","e14"]},"conditions":[{"text":"The memorandum states the change corrects the existing text, under which a private individual building to resell was assimilated, and confirms that a property developer acting as client is a contractor.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Drafting history: the pre-Council of State draft (avant-projet) used 'any professional of the real-estate sector' rather than 'any contractor' in items (a) and (b).","evidenceIds":["e8"]}],"timing":[{"text":"Ended in this form: from 1 April 2022 category (b) no longer covers public bodies without economic activity, nor certain cleaning and/or maintenance activities (Act of 15 May 2024, art. 205, with retroactive effect). Categories (a) and (c) continue unchanged. The current rule is in lk-267340fe-3146-4f8f-91cf-41c97bdad85f.","evidenceIds":["e15","e16","e17","e18"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The French and Dutch quotes from chamber-doc-53-3053-001 come from the bill and explanatory memorandum of 8 October 2013, which are preparatory documents, not law. The adopted Act of 8 December 2013 (presence-registration-act-2013-12-08, art. 2, 2°) has the same rule and is quoted next to them. The erratum of 4 April 2014 to that Act is not archived separately.","Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 7, fifth paragraph (passage p-d256381376ae461ceb970f84, Justel text updated to 2 July 2026) keeps the three assimilated categories; the Act of 15 May 2024, art. 205 (annotated in force 1 April 2022) excludes from b) public bodies without economic activity and cleaning and/or maintenance activities. That exclusion refers to cleaning 'in de zin van artikel 1, § 1, zesde lid' of the royal decree of 9 February 1971, whereas programme-act-2022-12-26 art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the cleaning activity by reference to its 'vijfde lid'; the divergence is unresolved. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-catena-chain-declaration-faq (passage p-c1c796e0317a5ad8f77d655e) says a building promoter must declare the works when assimilated to the contractor and points to an RSZ interpretation note on § 7, fifth paragraph, a), b) and c), which is not archived; passage p-ac1b0827b605bb2838b9cc1b says a (temporary) partnership declares through its designated manager, under the partnership's or the manager's enterprise number, with the partners declared as its subcontractors. Current force not certified.","Cross-check 2026-12-09 (round M): joint-committees-royal-decree-1971-02-09 art. 1, § 1 (passages p-10435762d4155c792932ce97, p-e8ae0cc866ad5ae87b0a1f9c and p-22cbb9da7165a6ebeec5af82, Justel consolidated text) has now been read for the 'vijfde lid' and 'zesde lid' references. The text does not number its paragraphs, and the cleaning committee entry itself runs over several paragraphs. § 1 opens with an introductory sentence (inserted by a later amendment) and then lists the committees; counting each committee entry as one paragraph, the cleaning committee is the fifth, after the quarrying, iron, non-ferrous metals and ceramics committees, which fits the Justel note that the royal decree of 10 February 2010 repeals 'lid 6' (the committee for 'gewoon pottengoed in potaarde', listed directly after the cleaning entry) and the '[Lid 7 opgeheven]' placeholder after it. Counting the introductory sentence as a paragraph would make the cleaning entry the sixth. Both references therefore appear to point at the same and only cleaning committee entry of § 1, but which counting each legislator used is not stated in the archived texts; the divergence about the paragraph number noted above stays open for a human reviewer. Current force not certified.","Cross-check 2026-12-09 (precision): in the round M line above, 'inserted by a later amendment' is not shown by the text; the opening sentence of § 1 is only bracketed as changed by the royal decree of 22 November 2022, art. 1, in force 1 January 2023 (Justel annotation 10 of joint-committees-royal-decree-1971-02-09, passage p-10435762d4155c792932ce97), and both referring provisions are later than that date, so it does not explain the difference. The Justel note in passage p-e8ae0cc866ad5ae87b0a1f9c also says § 1 was amended by a royal decree of 20 September 2009 'waarvan Justel geen kennis heeft', so the consolidated order of paragraphs is not certain. The paragraph number stays open for a human reviewer with the Gazette texts. Current force not certified.","The works meant in § 1, 1°, a) were themselves redefined from 1 April 2019 (ready-mixed concrete added, agricultural and forestry activities excluded); that definition is in lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, not here."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-8a50088125dbae02b75e66ef","quote":"a) tout entrepreneur qui est son propre commettant"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-8a50088125dbae02b75e66ef","quote":"b) tout entrepreneur qui effectue pour son propre"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-8a50088125dbae02b75e66ef","quote":"c) pour les travaux visés au § 1er, 1°, b) la personne qui"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-25aeb60f50ddd24fa46afff4","quote":"La seconde modification vise tout d’abord à apporter"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-bb962a39b21e1779f50d1ad1","quote":"texte le particulier qui fait construire pour revendre est"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-bb962a39b21e1779f50d1ad1","quote":"et confirme donc qu’il a la qualité d’entrepreneur."},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-6bee544de8e7c9f546bf7bac","quote":"Elle vise enfin à assimiler à l’entrepreneur chargé de"},{"id":"e8","sourceId":"chamber-doc-53-3053-001","passageId":"p-b4d7af14796e85cf4f061236","quote":"a) tout professionnel du secteur immobilier qui effectue"},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-fa45bc888d690c3544b6d9a8","quote":"a) tout entrepreneur qui est son propre commet-"},{"id":"e10","sourceId":"chamber-doc-53-3053-001","passageId":"p-2f1a6b72d9902b3b0a5294fa","quote":"a) ieder aannemer die zijn eigen opdrachtgever"},{"id":"e11","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"\"Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :"},{"id":"e12","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"a) iedere aannemer die zijn eigen opdrachtgever is"},{"id":"e13","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"bedoelde werken voor eigen rekening uitvoert;"},{"id":"e14","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"c) voor de werken bedoeld in"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>"},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ec08be3b2bb02b0975b313d","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 april 2022."},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"met uitzondering van de activiteiten van reiniging en/of onderhoud"},{"id":"e19","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 2 tot 5 treden in werking op 1 januari 2014;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e19"],"note":"Art. 16, 1° of the Act of 8 December 2013: arts. 2 to 5, including art. 2, 2° that replaces art. 30bis § 7, fifth paragraph, in force on 1 January 2014."},"applicationUntil":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e15","e16","e17","e18"],"note":"Exclusive: the last day is 31 March 2022, for category (b) without exceptions. The amending Act dates from 15 May 2024 and works back to 1 April 2022. Categories (a) and (c) continue in the current text."},"verifiedOn":"2026-12-24"}}
```

## lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de

- inputSha256: `e10e30c651a375f51842feee2fa01485dcfb5125e497ac4bee71555a60fcb3b5`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-f37005a40ee49da6d4d16514 (context), chamber-55-3697-016/p-6efea747075135ce631cdd56 (cited), chamber-55-3697-016/p-05128d434c4b56545bff9048 (cited), chamber-55-3697-016/p-7d91a0aaa46810d50b33aed0 (context), programme-act-2023-12-22/p-1fdf486a8dadd09c61a49bb4 (context), programme-act-2023-12-22/p-b15d870a67471abbabd980bf (cited), programme-act-2023-12-22/p-c7c5be139b0d47cb40ba3fc4 (cited), programme-act-2023-12-22/p-d97c3d6c20d33364dec067cd (context), programme-act-2026/p-1dcaaffc59b1487d2d673a1d (context), programme-act-2026/p-b4c9390335fe96c8c31e82a7 (cited), programme-act-2026/p-0c0236ca621fba1a471d84b1 (context), programme-act-2026/p-5d557811a17c9fe49501c949 (cited), programme-act-2026/p-b485fbe809305ad90009620b (cited), programme-act-2026/p-cee52ea1793b1cc34be5cfd7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de","kind":"threshold","title":"Reduction repealed on 1 July 2026, kept only for schemes introduced before that date: 28-hour minimum for the target-group reduction for collective working-time reduction (Programme Act (I) of 24 December 2002, art. 350, third paragraph)","actor":{"text":"Employer claiming the target-group reduction for collective working-time reduction under art. 350 of the Programme Act (I) of 24 December 2002, for the workers concerned. Since 1 July 2026: only an employer whose scheme was introduced before that date.","evidenceIds":["e1","e5","e9"]},"action":{"text":"Until 30 June 2026 the reduction applied only insofar as the workers' normal average weekly working time was at least 28 hours. From 1 July 2026 arts. 348 to 353 are repealed and no reduction is possible for a scheme introduced from that date.","evidenceIds":["e1","e2","e5","e7","e8","e9"]},"conditions":[{"text":"Normal average weekly working time of at least 28 hours.","evidenceIds":["e2","e5"]}],"timing":[{"text":"The 28-hour condition is in force from 1 January 2024 and applies to working-time reductions introduced from 1 November 2023.","evidenceIds":["e3","e4","e6"]},{"text":"Repealed from 1 July 2026. Employers with a scheme introduced before 1 July 2026 may keep applying the reduction, as it stood on 30 June 2026, for the remaining duration.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"28 hours per week minimum normal average working time.","evidenceIds":["e2","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence e1 to e4 is parliamentary document DOC 55 3697/016 (draft Programme Act, text adopted by the committees, 18 December 2023): preparatory work, not law; the claims now also quote the adopted text. The adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 90 (p-b15d870a67471abbabd980bf) adds the 28-hour condition to art. 350, third paragraph, with the bill's wording, and art. 91 (p-c7c5be139b0d47cb40ba3fc4) sets entry into force on 1 January 2024 for reductions introduced from 1 November 2023. Current force not certified.","The Programme Act (I) of 24 December 2002 (art. 350 and the rest of the reduction) is not archived (no archived source found by search for 'artikel 350').","Social security contribution reductions are calculated in payroll/DmfA by the employer or its social secretariat; Flie would at most display working-time data, not compute the reduction.","Later repeal: programme-act-2026 art. 111 (p-b4c9390335fe96c8c31e82a7) repeals subsection 6 (arts. 348 to 353) of the Programme Act (I) of 24 December 2002 from 1 July 2026 (art. 114, p-b485fbe809305ad90009620b); art. 113 (p-5d557811a17c9fe49501c949) keeps the reduction for schemes introduced before 1 July 2026. RSZ DmfA instructions 2026/4 (rsz-target-group-reductions, p-eb52083881c35f2ba1668323, not law) describe the same stop with a transition. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-6efea747075135ce631cdd56","quote":"L’article 350, alinéa 3, de la loi-programme(I) du"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-6efea747075135ce631cdd56","quote":"du travail soit d’au moins 28 heures.”."},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-05128d434c4b56545bff9048","quote":"Le présent chapitre entre en vigueur le 1er janvier"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-05128d434c4b56545bff9048","quote":"introduites à partir du 1er novembre 2023."},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-b15d870a67471abbabd980bf","quote":"Artikel 350, derde lid, van de programmawet(I) van 24 december 2002 wordt aangevuld met de woorden \"en voor zover hun normale, gemiddelde wekelijkse arbeidsduur minimaal 28 uur bedraagt.\""},{"id":"e6","sourceId":"programme-act-2023-12-22","passageId":"p-c7c5be139b0d47cb40ba3fc4","quote":"Dit hoofdstuk treedt in werking op 1 januari 2024 en geldt voor de arbeidsduurverminderingen ingevoerd vanaf 1 november 2023."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-b4c9390335fe96c8c31e82a7","quote":"Art. 111. In titel IV, hoofdstuk 7, afdeling 3, van de programmawet (I) van 24 december 2002 wordt onderafdeling 6, die de artikelen 348 tot 353 bevat, gewijzigd bij de wet van 22 december 2023, opgeheven."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-b485fbe809305ad90009620b","quote":"Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-5d557811a17c9fe49501c949","quote":"Voor stelsels van arbeidsduurvermindering en/of vierdagenweek die ingevoerd worden voorafgaand aan 1 juli 2026, behouden werkgevers de mogelijkheid de doelgroepvermindering collectieve arbeidsduurvermindering en vierdagenweek, bedoeld in onderafdeling 6 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 en in titel III, hoofdstuk VI, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, zoals deze golden op 30 juni 2026, voor de resterende looptijd toe te passen."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Programme Act of 22 December 2023, art. 91: in force 1 January 2024, for working-time reductions introduced from 1 November 2023."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e7","e8","e9"],"note":"Exclusive. Programme Act of 30 May 2026, arts. 111 and 114: arts. 348 to 353 are repealed from 1 July 2026. Art. 113 keeps the reduction for schemes introduced before that date."},"repeal":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e7","e8"],"note":"Repealed by art. 111 of the Programme Act of 30 May 2026, in force 1 July 2026 (art. 114)."},"transitional":[{"text":"For schemes of working-time reduction or a four-day week introduced before 1 July 2026, employers may keep applying the reduction as it stood on 30 June 2026 for the remaining duration (Programme Act of 30 May 2026, art. 113).","evidenceIds":["e9"]}],"verifiedOn":"2026-12-24"}}
```

## lk-5de874c9-0586-4b20-b126-c6261cc74b9c

- inputSha256: `976ec3f2a60e7b05dc90e4f6371b392a9d36823beed9a9724c1895e87948860e`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-702ac9a3a3577e0095d41114 (context), chamber-doc-53-3053-001/p-1c72b01a35c280c10ba8e305 (cited), chamber-doc-53-3053-001/p-7b6e36923be69ce5e564b658 (context), chamber-doc-53-3053-001/p-4fb2e807714e17dcae9aaa37 (context), chamber-doc-53-3053-001/p-7c7e34e7df671e871663b579 (cited), chamber-doc-53-3053-001/p-a737d603da2feb68ec895ec6 (cited), chamber-doc-53-3053-001/p-50979f4bb1bd747bfff41914 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (context), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (cited), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5de874c9-0586-4b20-b126-c6261cc74b9c","kind":"obligation","title":"Until 31 December 2026: contractors and subcontractors must ensure correct presence registration, and registration before entering the site (art. 31quinquies Welfare Act as proposed in the 2013 bill and adopted in the Act of 8 December 2013; in force from 1 April 2014)","actor":{"text":"Every contractor and every subcontractor (art. 31quinquies of the Welfare Act).","evidenceIds":["e1","e4"]},"action":{"text":"Until 31 December 2026, each contractor and subcontractor must ensure that the data relating to its own undertaking are actually and correctly registered and sent to the database, and a contractor or subcontractor that uses a subcontractor must take measures so that this counterparty does the same.","evidenceIds":["e1","e2","e4","e5","e8","e9"]},"timing":[{"text":"Until 31 December 2026: each contractor and subcontractor ensures that every person entering the site on its behalf is registered before entering.","evidenceIds":["e3","e6","e7","e10"]},{"text":"From 1 January 2027 (art. 126 of the Programme Act of 30 May 2026) the data must be transmitted immediately, and each contractor and subcontractor must enable each person to register before entering or leaving the site. That rule is in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe.","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The French and Dutch quotes from chamber-doc-53-3053-001 come from the bill and explanatory memorandum of 8 October 2013, which are preparatory documents, not law. The adopted Act of 8 December 2013 (presence-registration-act-2013-12-08, art. 10) has the same rule and is quoted next to them. The erratum of 4 April 2014 to that Act is not archived separately.","Flie note: this presence registration is known as Checkinatwork (CIAW). The site threshold and the data to register are not stated here; see lk-35dba91e-200a-4627-ae4d-00bff61477f4 for the threshold.","Cross-check 2026-12-08: royal-decree-2014-02-11 art. 12 (passage p-824bdc24b496b64eb80dec5e) requires contractors engaging a subcontractor to point out contractually its duty to register and transmit the data. welfare-act-1996 art. 31quinquies (passage p-d8919dc1c0c81555db9cadb4) is amended from 1 January 2027 (Programme Act of 30 May 2026, art. 126): data must be transmitted immediately, and each contractor must enable every person to register before entering or leaving the site. Current force not certified.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-f4204a25ab33f47b40264dd8) tells employers, contractors and undertakings with a contract with a client to make a registration system available to the subcontractors they engage, or agree by mutual consent that the contractor and any subcontractors apply an alternative registration method; to ensure that the data for their undertaking are actually and correctly registered and sent to the database; to give their workers a registration means compatible with the registration device at the workplace; and to inform their staff of the procedure. Passage p-1a5c618601d342f94901b74c adds that self-employed persons who engage subcontractors are bound by the same rules as employers. This restates the chain, transmission and compatible-means duties of welfare-act-1996 arts. 31quater to 31sexies and settles nothing beyond them. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-1c72b01a35c280c10ba8e305","quote":"“Art. 31quinquies. Tout entrepreneur et tout sous-"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-1c72b01a35c280c10ba8e305","quote":"sous-traitant prend des mesures afin que son cocon-"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-1c72b01a35c280c10ba8e305","quote":"chaque personne soit enregistrée avant de pénétrer,"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-7c7e34e7df671e871663b579","quote":"1° ils doivent veiller que les données qui ont trait à"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-7c7e34e7df671e871663b579","quote":"de personnes non enregistrées sur le chantier et qu’en"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-a737d603da2feb68ec895ec6","quote":"pour leur compte sur le chantier soient enregistrées"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-a737d603da2feb68ec895ec6","quote":"avant d’accéder au chantier."},{"id":"e8","sourceId":"presence-registration-act-2013-12-08","passageId":"p-4f62e14a21f716067c3ed15c","quote":"daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank."},{"id":"e9","sourceId":"presence-registration-act-2013-12-08","passageId":"p-4f62e14a21f716067c3ed15c","quote":"Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank."},{"id":"e10","sourceId":"presence-registration-act-2013-12-08","passageId":"p-4f62e14a21f716067c3ed15c","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden."},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"in het eerste lid worden de woorden \"onmiddellijk worden\" ingevoegd"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"2° het derde lid wordt vervangen als volgt:"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e14","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e15","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e18","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e18"],"note":"Art. 16, 2° of the Act of 8 December 2013: arts. 6 to 14, including art. 10 that inserts art. 31quinquies, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"],"note":"Exclusive: the last day is 31 December 2026. From 1 January 2027 the data must be sent immediately and the third paragraph becomes a duty to enable each person to register before entering or leaving. The duty of the second paragraph (measures towards the counterparty) continues unchanged. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."},"verifiedOn":"2026-12-24"}}
```

## lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b

- inputSha256: `e5605a763714b4ad7b50af03c5588001480bac2815578e41d622329dee535cea`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-1c72b01a35c280c10ba8e305 (context), chamber-doc-53-3053-001/p-7b6e36923be69ce5e564b658 (cited), chamber-doc-53-3053-001/p-952b56f6c6975de8ab80b15a (context), chamber-doc-53-3053-001/p-7204870ac59734d036634a3a (context), chamber-doc-53-3053-001/p-217734d849b8355f07c6f763 (cited), chamber-doc-53-3053-001/p-88f86a7a1f2b5bfa4c56bf72 (context), chamber-doc-53-3053-001/p-a737d603da2feb68ec895ec6 (context), chamber-doc-53-3053-001/p-50979f4bb1bd747bfff41914 (cited), chamber-doc-53-3053-001/p-6c74bc426594fc00257ceb62 (context), chamber-doc-53-3053-001/p-e0feaf5ee280b23672ece7f2 (context), chamber-doc-53-3053-001/p-fabb9ea35eb692d7109edf93 (cited), chamber-doc-53-3053-001/p-c020a246d0b245b7d3fba42c (context), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (cited), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b","kind":"obligation","title":"Until 31 December 2026: each person in scope must register presence immediately and daily at the site, with an exception for registration elsewhere (art. 31sexies §§ 1 and 3 Welfare Act as proposed in the 2013 bill and adopted in the Act of 8 December 2013; in force from 1 April 2014)","actor":{"text":"Each person within art. 31bis § 1, first paragraph, who presents at a temporary or mobile site (art. 31sexies § 1).","evidenceIds":["e1","e3"]},"action":{"text":"Until 31 December 2026, must register his or her presence on the site.","evidenceIds":["e1","e2","e3","e4","e7"]},"exceptions":[{"text":"Until 31 December 2026: if registration takes place somewhere other than the site, the on-site rule in § 1 does not apply; the persons responsible for registration means must ensure registration actually happens with the same guarantees, and the Minister of Employment checks this.","evidenceIds":["e5","e6","e8","e9"]}],"timing":[{"text":"Immediately and daily, until 31 December 2026.","evidenceIds":["e1","e2","e3","e7"]},{"text":"From 1 January 2027 (art. 127 of the Programme Act of 30 May 2026) presence must be registered immediately at each arrival and departure, and the exception for registration elsewhere is repealed. That rule is in lk-47f4364c-db3f-4846-b262-8988321a843c.","evidenceIds":["e10","e11","e12","e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The French and Dutch quotes from chamber-doc-53-3053-001 come from the bill and explanatory memorandum of 8 October 2013, which are preparatory documents, not law. The adopted Act of 8 December 2013 (presence-registration-act-2013-12-08, art. 11) has the same rule and is quoted next to them. The erratum of 4 April 2014 to that Act is not archived separately.","Flie note: this presence registration is known as Checkinatwork (CIAW). The site threshold and the data to register are not stated here; see lk-35dba91e-200a-4627-ae4d-00bff61477f4 for the threshold.","For Flie, 'immediately and daily' is a statement about official presence registration, not internal time records; check the current wording and timing rules of Checkinatwork before designing any reminder or block.","Contradiction (from 1 January 2027): the archived consolidated welfare-act-1996 art. 31sexies § 1 (passage p-8e9bd7ac6be1801242e271d9, Justel text updated to 1 June 2026) shows 'en dagelijks' deleted by the Programme Act of 30 May 2026, art. 127, annotated in force 1 January 2027; programme-act-2026 art. 127 also adds 'bij elke aankomst en vertrek' (registration at each arrival and departure), which the archived Justel consolidation does not display, while the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) does. royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) puts that chapter in force on 1 January 2027. 'Daily' registration is therefore not the wording of the archived consolidated text from that date. Current force not certified.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round I; advisory opinion, not law): nar-advice-2465-attendance-registration (passage p-8945046442ec80d69e8d90cc) reports the minister's representative explaining that IN and OUT registration must be in real time and that the measure is a presence-registration system, 'in no case' a working-time registration system. This supports keeping official attendance separate from Flie's internal time records; it is not law.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-0641e6d451465f0caf204963 and p-1bf8629313e90e92cfb2937d) and rsz-ciao-who (passage p-1a5c618601d342f94901b74c) say that under 'Check in and out at work' workers, self-employed persons, agency workers, job students and trainees register their own presence immediately and on site, that registration cannot be made in advance, and that for works in immovable property an IN is registered on arrival and an OUT on leaving the workplace, without registering rest breaks, from 1 April 2027. Apart from the date this matches Programme Act 2026 art. 127 and royal-decree-2026-09-16 as summarised above. Contradiction: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Current force not certified.","Contradiction (from the commencement of Programme Act 2026 art. 127): programme-act-2026 art. 127, 4° (passage p-28c919c227d4b4a905e3c395) reads 'paragraaf 3 wordt opgeheven', repealing art. 31sexies § 3; the archived consolidated welfare-act-1996 art. 31sexies (passage p-8e9bd7ac6be1801242e271d9, Justel text updated to 1 June 2026) shows § 3 as '[3 ...]3', annotated W 2026-05-30/01, art. 127, in force 1 January 2027. The off-site registration exception stated here (the bill's proposed art. 31sexies § 3, adopted in 2013) is therefore not in the archived consolidated text from that date; the line above on 'daily' does not cover it. social-penal-code-2010 art. 132, first paragraph, 9° to 11° (passage p-b1d77c0e52bdc7abce03cc72) still refers to art. 31sexies § 3. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-7b6e36923be69ce5e564b658","quote":"temporaire ou mobile est tenue d’enregistrer immédia-"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-7b6e36923be69ce5e564b658","quote":"tement et quotidiennement sa présence sur le chantier."},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-217734d849b8355f07c6f763","quote":"médiatement et quotidiennement sa présence sur"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-50979f4bb1bd747bfff41914","quote":"immédiatement être enregistrée. Pour ce faire, elles"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-fabb9ea35eb692d7109edf93","quote":"le chantier, la disposition du § 1er ne s’applique pas."},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-fabb9ea35eb692d7109edf93","quote":"Le ministre de l’Emploi contrôle si l’enregistrement"},{"id":"e7","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren."},{"id":"e8","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is"},{"id":"e9","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;"},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven."},{"id":"e13","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e14","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e17","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e17"],"note":"Art. 16, 2° of the Act of 8 December 2013: arts. 6 to 14, including art. 11 that inserts art. 31sexies, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"],"note":"Exclusive: the last day is 31 December 2026. From 1 January 2027 registration is due immediately at each arrival and departure and the off-site exception is repealed. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."},"verifiedOn":"2026-12-24"}}
```

## lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4

- inputSha256: `77c5fbf458a5405a064656cc4da6a330f1fd1c7263288a999b4486a7742ce0e6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b9c4db29fbf26b73d8432dc2 (context), flemish-vlarem-ii-1995/p-a9cfcd2b9dbb68fb6ec57196 (cited), flemish-vlarem-ii-1995/p-6d8a44666367ee5cf66ec5cf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4","kind":"obligation","title":"VLAREM II art. 6.8.3.1: installation, maintenance, repair and decommissioning of electrical switchgear containing fluorinated greenhouse gases, and recovery of those gases, may only be done by a technician recognised for electrical switchgear under VLAREL art. 6, 2°, g); a person enrolled in training may work under the supervision of such a technician, who bears full responsibility, for at most one year","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° terugwinning van gefluoreerde broeikasgassen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"ART 6.8.3.1. (vanaf 2016-09-05)"}],"actor":{"text":"Anyone working on electrical switchgear containing fluorinated greenhouse gases (for example SF6 switchgear).","evidenceIds":["e1"]},"action":{"text":"Have installation, maintenance, repair, decommissioning and gas recovery done only by a recognised switchgear technician.","evidenceIds":["e1"]},"exceptions":[{"text":"A person enrolled in training for the certificate, working under the supervision of a recognised technician who bears full responsibility, for at most one year from enrolment.","evidenceIds":["e2"]},{"text":"Manufacturing and repair at the manufacturer's sites.","evidenceIds":["e3"]}],"timing":[{"text":"Until 1 July 2017 the rule did not apply to the installation, maintenance, repair and decommissioning of any electrical switchgear containing fluorinated greenhouse gases, nor to the recovery of those gases from switchgear other than high-voltage switches (historical).","evidenceIds":["e4"]}],"limitations":["The example of SF6 is an interpretation; the passage says only 'gefluoreerde broeikasgassen'. Regulation (EU) 2024/573 and later VLAREL changes were not checked.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-07-01","evidenceIds":["e4","e5"],"note":"First day on which the whole rule applies. The archived version of art. 6.8.3.1 starts on 5 September 2016, but its last paragraph excluded most work until 1 July 2017. From 5 September 2016 the rule covered only the recovery of gases from high-voltage switches."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### cao-deposit-notice-2026-04-23 p-f5b9ab4d7905dbbf07589a99 (context by lk-3da11ad6-dc39-4658-b2ad-f63f2694ecea)

```text
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 198805/CO/2110000.
PARITAIR COMITE VOOR DE PETROLEUMNIJVERHEID EN -HANDEL
Collectieve arbeidsovereenkomst gesloten op 09/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- toepassingsgebied :
- Bedienden
- onderwerp : Medisch stelsel van werkloosheid met bedrijfstoeslag
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 198806/CO/2110000.
PARITAIR COMITE VOOR DE PETROLEUMNIJVERHEID EN -HANDEL
Collectieve arbeidsovereenkomst gesloten op 09/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- toepassingsgebied :
- Arbeiders
- onderwerp : Medisch stelsel van werkloosheid met bedrijfstoeslag
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 198807/CO/2110000.
PARITAIR COMITE VOOR DE PETROLEUMNIJVERHEID EN -HANDEL
Collectieve arbeidsovereenkomst gesloten op 09/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- toepassingsgebied :
- Bedienden
```

### cao-deposit-notice-2026-04-23 p-381c41edc64ed3cd76ab24f3 (cited by lk-3da11ad6-dc39-4658-b2ad-f63f2694ecea)

```text
- onderwerp : Medisch stelsel van werkloosheid met bedrijfstoeslag
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 198808/CO/2110000.
PARITAIR COMITE VOOR DE PETROLEUMNIJVERHEID EN -HANDEL
Collectieve arbeidsovereenkomst gesloten op 09/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- niet van toepassing op :
- Werknemers wiens arbeidsovereenkomst een einde nam voor 1 april 2026
- onderwerp : Invoering maaltijdcheques
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 198809/CO/2110000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- onderwerp : Inning van de werkgeversbijdrage aan het fonds van bestaanszekerheid genaamd fonds voor de vorming van de arbeiders door de RSZ
- uitvoering van overeenkomst nummer 106897 van 20/10/2011
- geldigheidsduur : van 01/04/2026 tot 31/12/2027
- registratienummer : 198810/CO/1000000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- onderwerp : Gebruik van de responsabiliseringsbijdrage werkgevers inzake invaliditeit
- geldigheidsduur : m.i.v. 03/03/2026, voor onbepaalde duur
```

### cao-deposit-notice-2026-04-23 p-cfb9283fe27c0edaee97b797 (context by lk-3da11ad6-dc39-4658-b2ad-f63f2694ecea)

```text
- registratienummer : 198811/CO/1000000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- onderwerp : Suppletieve regeling van loonindexering voor het jaar 2026
- geldigheidsduur : van 01/01/2026 tot 01/01/2027
- registratienummer : 198812/CO/1000000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- onderwerp : kort verzuim
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 198813/CO/1000000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- onderwerp : Fietsvergoeding
- vervanging van overeenkomst nummer 183934 van 24/10/2023
- geldigheidsduur : m.i.v. 01/10/2026, voor onbepaalde duur
- registratienummer : 198814/CO/1000000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 23/03/2026.
- onderwerp : Tussenkomst door de werkgever in de kosten voor het treinvervoer
```

### royal-decree-2007-12-27-gazette p-c0a67699300c93bd898a795a (context by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a)

```text
Art. 2. A l’article 30bis, § 2, de la loi du 27 juin 1969 révisant Art. 2. In artikel 30bis, § 2, van de wet van 27 juni 1969 tot herziening
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des van de besluitwet van 28 december 1944 betreffende de maatschappe-
travailleurs, inséré par la loi du 4 août 1978 et remplacé par la loi du lijke zekerheid der arbeiders, ingevoegd bij de wet van 4 augustus 1978
27 avril 2007, les alinéas 10 à 12 sont remplacés par les dispositions en vervangen bij de wet van 27 april 2007, worden de leden 10 tot en
suivantes : met 12 vervangen als volgt :
« Les décisions d’enregistrement et les décisions de radiation, à « De beslissingen tot registratie en de beslissingen tot schrapping,
l’exclusion de la motivation de ces dernières, et le dispositif des met uitzondering van de motivering van deze laatsten, en het
décisions relatives au recours visé a l’alinéa 6, qui sont passées en force beschikkend gedeelte van de in kracht van gewijsde gegane uitspraken
de chose jugée, sont publiées au Moniteur belge. La publication de over het in het zesde lid bedoelde verhaal worden in het Belgisch
l’enregistrement comme entrepreneur mentionne les catégories de Staatsblad gepubliceerd. De publicatie van de registratie als aannemer
travaux accordées et si l’entrepreneur a ou non la qualité d’employeur. vermeldt de toegekende categorieën van werken en of de aannemer al
dan niet de hoedanigheid van werkgever heeft.
Sans préjudice de l’alinéa 5, les décisions de radiation de l’enregis- Onverminderd het vijfde lid hebben de beslissingen tot schrapping
trement comme entrepreneur ne sortent leurs effets vis-à-vis de tiers van de registratie als aannemer tegenover derden slechts uitwerking
qu’à partir du dixième jour du premier mois suivant la publication de met ingang van de tiende dag van de eerste maand volgend op de
ces décisions au Moniteur belge. » bekendmaking van die beslissingen in het Belgisch Staatsblad. »
```

### royal-decree-2007-12-27-gazette p-2c6ae17513b97de301ebca88 (cited by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a)

```text
Art. 3. A l’article 30bis, § 2, de la loi du 27 juin 1969 révisant Art. 3. In artikel 30bis, § 2, van de wet van 27 juni 1969 tot herziening
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des van de besluitwet van 28 december 1944 betreffende de maatschappe-
travailleurs, inséré par la loi du 4 août 1978 et remplacé par la loi du lijke zekerheid der arbeiders, ingevoegd bij de wet van 4 augustus 1978
27 avril 2007, les alinéas 10 et 11 sont remplacés par les dispositions en vervangen bij de wet van 27 april 2007, worden de leden 10 en 11
suivantes : vervangen als volgt :
« Les décisions d’enregistrement et les décisions de radiation, à « De beslissingen tot registratie en de beslissingen tot schrapping van
l’exclusion de la motivation de ces dernières, sont publiées par l’ajout de registratie, met uitzondering van de motivering van deze laatste,
ou le retrait de la qualité d’entrepreneur enregistré sur le site internet de worden bekendgemaakt door de invoeging of de schrapping van de
la Banque-carrefour des Entreprises. hoedanigheid van geregistreerd aannemer op de website van de
Kruispuntbank van Ondernemingen.
Le dispositif des décisions relatives au recours visé à l’alinéa 5, qui Het beschikkend gedeelte van de in kracht van gewijsde gegane
sont coulées en force de chose jugée, est en outre publié au Moniteur uitspraken over het in het vijfde lid bedoelde verhaal wordt bovendien
belge. in het Belgisch Staatsblad bekendgemaakt.
Sans préjudice de l’alinéa 4, les décisions de radiation de l’enregis- Onverminderd het vierde lid hebben de beslissingen tot schrapping
trement comme entrepreneur ne sortent leurs effets vis-à-vis de tiers van de registratie als aannemer tegenover derden slechts uitwerking
qu’à partir du lendemain de leur publication sur le site Internet de la met ingang van de dag volgend op hun bekendmaking op de website
Banque-Carrefour des Entreprises. » van de Kruispuntbank van Ondernemingen. »
```

### royal-decree-2007-12-27-gazette p-ab08b8238093c1ca0ddcfa2e (cited by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a)

```text
Art. 4. L’article 2 entre en vigueur le 1er janvier 2008 et cessera d’être Art. 4. Artikel 2 treedt in werking op 1 januari 2008 en treedt buiten
en vigueur le 31 décembre 2008. L’article 3 entre en vigueur le werking op 31 december 2008. Artikel 3 treedt in werking op
1er janvier 2009. 1 januari 2009.
Promulguons la présente loi, ordonnons qu’elle soit revêtue de sceau Kondigen deze wet af, bevelen dat zij met ’s Lands zegel zal worden
de l’Etat et publiée par le Moniteur belge. bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Le Ministre des Finances De Minister van Financiën,
D. REYNDERS D. REYNDERS
Le Ministre de la Justice, De Minister van Justitie,
J. VANDEURZEN J. VANDEURZEN
Scellé du sceau de l’Etat : Met ’s Lands zegel gezegeld :
Le Ministre de la Justice, De Minister van Justitie,
J. VANDEURZEN J. VANDEURZEN
66268 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Note Nota
(1) Documents législatifs : (1) Wetgevingsstukken :
```

### royal-decree-2007-12-27-gazette p-4c8144a57832b6f4f4aac1f2 (context by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a)

```text
Chambre des représentants : Kamer van volksvertegenwoordigers :
52-596/1 : Proposition de loi. 52-596/1 : Wetsvoorstel.
52-596/2 : Texte adopté. 52-596/2 : Tekst aangenomen.
Compte rendu intégral : 19 décembre 2007. Integraal verslag : 19 december 2007.
Sénat : Senaat :
4-488/1 : Projet évoqué par le Senat. Décision de ne pas amender. 4-488/1 : Ontwerp geëvoceerd door de Senaat. Beslissing om niet te
amenderen.
*
SERVICE PUBLIC FEDERAL AFFAIRES SOCIALES FEDERALE OVERHEIDSDIENST SOCIALE ZAKEN
ET DE LA SANTE PUBLIQUE EN VOLKSGEZONDHEID
ET SERVICE PUBLIC FEDERAL JUSTICE EN FEDERALE OVERHEIDSDIENST JUSTITIE
F. 2007 — 4944 [C − 2007/23606] N. 2007 — 4944 [C − 2007/23606]
21 DECEMBRE 2007. — Loi modifiant la loi du 15 mai 2007 relative à 21 DECEMBER 2007. — Wet tot wijziging van de wet van 15 mei 2007
l’indemnisation des dommages résultant de soins de santé en ce betreffende de vergoeding van schade als gevolg van gezondheids-
qui concerne la date d’entrée en vigueur (1) zorg wat betreft de datum van inwerkingtreding (1)
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Les Chambres ont adopté et Nous sanctionnons ce qui suit : De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a, lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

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

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a)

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

### social-security-act-1969 p-07a31f6a647d23be01194a45 (context by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a, lk-5654ec6f-922a-4032-b790-9da26377e845; excerpt; retrieve the complete passage with source.passages)

```text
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
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventue
[... 418 more characters]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a, lk-5654ec6f-922a-4032-b790-9da26377e845)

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

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a, lk-5654ec6f-922a-4032-b790-9da26377e845)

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

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a, lk-5654ec6f-922a-4032-b790-9da26377e845)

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

### withholding-registration-royal-decree-2012-08-03 p-b1d1808fd998b4f680cf0380 (cited by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a, lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven.
```

### withholding-registration-royal-decree-2012-08-03 p-c367fdfbff202daaca6c5b6c (cited by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a, lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
Art. 2. Treden in werking op 1 september 2012 :
1° de artikelen 17, b), 18, 19 en 20 van de wet van 7 november 2011 houdende fiscale en diverse bepalingen;
2° dit besluit.
```

### withholding-registration-royal-decree-2012-08-03 p-b6889dbf5302aa332e107e09 (context by lk-05976d4a-d82e-4fa0-b3f1-6109f75a474a, lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
Art. 3. Onze Minister bevoegd voor Financiën, Onze Minister bevoegd voor Sociale Zaken en Onze Minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 3 augustus 2012.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
S. VANACKERE
De Vice-Eerste Minister en Minister van Sociale Zaken en Volksgezondheid,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56, lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56, lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56, lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56, lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56, lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56, lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### pc124-working-time-cao-binding-2010-06-13 p-23b8e09ba284f61f6ec9d16d (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 3. Artikel 54 van de voormelde collectieve arbeidsovereenkomst van 22 december 2005 wordt door volgende bepaling vervangen :
"Art. 54. In akkoord met de arbeider en mits machtiging van het Paritair Comité voor het bouwbedrijf, mag er afgeweken worden van de verplichte rust op zaterdag voor de arbeider die die dag ten dienste staat van het cliënteel in de ondernemingen voor de handel in bouwmaterialen.
De aanvraag tot machtiging moet worden ingediend bij de voorzitter van het Paritair Comité voor het bouwbedrijf door toedoen van een werkgeversorganisatie die deze collectieve arbeidsovereenkomst heeft ondertekend of door de betrokken onderneming rechtstreeks bij middel van een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld heeft recht op een inhaalrust waarvan de duur gelijk is aan de op zaterdag gepresteerde uren. De inhaalrust van gelijke duur wordt toegekend hetzij op een vaste dag in de loop van de volgende week, hetzij, per schijf van 8 uur, in volle dagen op een maandag.".
```

### pc124-working-time-cao-binding-2010-06-13 p-322805a475836fc11b80d51f (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 13 juni 2010.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### pc124-working-time-cao-binding-2010-06-13 p-737de68523fec37119a5d17e (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2010-08-20&lg_txt=n&numac_search=2010202987 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 20 augustus 2010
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

### pc124-working-time-cao-binding-2010-06-13 p-2031ebc62fea449af640983d (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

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
Inhoudstafel van 20 augustus 2010
Numac : 2010202987
2010202987
```

### pc124-working-time-cao-binding-2010-06-13 p-a835917f8a3f460e8d2d99c9 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
13 JUNI 2010. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 8 oktober 2009, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-risk-groups-cao-binding-2024-01-25 p-510004ed0c6a21c0c2078ca1 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
§ 4. Met naleving van de percentages die zijn vastgesteld in de paragrafen 2 en 3 kan het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepalen welke doelgroepen bedoeld bij de artikelen 1 en 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) voorrang moeten krijgen.
```

### pc124-risk-groups-cao-binding-2024-01-25 p-2cf3df1988690493e70ca831 (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 34. Deze overeenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2024.
Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van hoofdstuk V.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 januari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-risk-groups-cao-binding-2024-01-25 p-f7141e923b414266cf421027 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-02-13&lg_txt=n&numac_search=2024200058 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 13 februari 2024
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

### pc124-risk-groups-cao-binding-2024-01-25 p-d103fa7eb0fd0dfe3eb40964 (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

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
Inhoudstafel van 13 februari 2024
Numac : 2024200058
2024200058
```

### pc124-risk-groups-cao-binding-2024-01-25 p-cb0fa1ec871c6f0fa68e8ce7 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 JANUARI 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-a55451a476d8bf4a01688b77 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 13. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), wordt artikel 24, 1ste lid vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2025.".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-ad492a1848842f83193deeff (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 14. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 3 en 4 in werking op 1 oktober 2025 en houden op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 6 en 13 in werking op 1 juli 2025 en houden op van kracht te zijn op 31 december 2025.
Gezien om te worden gevoegd bij het koninklijk besluit van 11 januari 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-2d9531bf87846732f48f85de (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-01-23&lg_txt=n&numac_search=2025202474 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2026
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

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-45832e2b742ea7f37a7887e7 (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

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
Inhoudstafel van 23 januari 2026
Numac : 2025202474
2025202474
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-fa62c8147e946f7cb029fb13 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
11 JANUARI 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 3 juli 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-a82e3ae114d5c87239a4e63e (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 3. Artikel 34, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen, zoals gewijzigd door de voormelde collectieve arbeidsovereenkomst van 3 juli 2025, wordt vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-d9d5d35cce2d9385c77b69ec (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 januari 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-2b97260c142e946090724ad6 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-02-16&lg_txt=n&numac_search=2025203531 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 16 februari 2026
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

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-4c9372cc4ca22bdb8ec441a3 (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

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
Inhoudstafel van 16 februari 2026
Numac : 2025203531
2025203531
```

### pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23 p-18d2c7d78f865b65be92e071 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 JANUARI 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 25 september 2025, gesloten in het Paritair Comité voor het bouwbedrijf, tot verlenging van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-3c96b801-afdb-44a2-b792-8c48a0704b56)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### chamber-doc-53-3053-001 p-5c7da4698e3c59503d881598 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
minimum. ten minste moet beantwoorden.
Le système d’enregistrement, visé à l’alinéa 1er, 1°, Het registratiesysteem, bedoeld in het eerste lid, 1°,
comprend: omvat:
1° une base de données: la banque de données infor- 1° een gegevensbank: de gegevensbank beheerd
matique gérée par l’autorité qui rassemble des données door de overheid die bepaalde gegevens verzamelt
déterminées en vue du contrôle et de l’exploitation de met het oog op de controle en de exploitatie van deze
ces données; gegevens;
2° un appareil d’enregistrement: l’appareil dans 2° een registratieapparaat: het apparaat waarin de ge-
lequel les données peuvent être enregistrées et qui gevens kunnen geregistreerd worden en dat toelaat om
permet d’envoyer ces données à la base de données deze gegevens door te zenden naar de gegevensbank
ou un système qui permet d’enregistrer les données of een systeem dat toelaat om de voormelde gegevens
précitées et de les envoyer à la base de données; te registreren en door te zenden naar de gegevensbank;
3° un moyen d’enregistrement: le moyen que chaque 3° een registratiemiddel: het middel dat elke na-
personne physique doit utiliser pour prouver son identité tuurlijke persoon moet gebruiken om zijn identiteit te
lors de l’enregistrement. bewijzen bij de registratie.
```

### chamber-doc-53-3053-001 p-156a10709b02580b7d1343db (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
§ 2. Le système d’enregistrement, visé au § 1er, alinéa § 2. Het registratiesysteem bedoeld in § 1, eerste lid,
1 , 1° et la méthode d’enregistrement, visée au § 1er,
er
1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°,
alinéa 1er, 2°, reprend les données suivantes: geeft de volgende gegevens weer:
1° les données d ’identification de la personne 1° de identificatiegegevens van de natuurlijke
physique; persoon;
2° selon le cas, l’adresse ou la description géogra- 2° al naargelang het geval, het adres of de geogra-
phique de l’emplacement du chantier temporaire ou fische omschrijving van de ligging van de tijdelijke of
mobile; mobiele bouwplaats;
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 35
3° la qualité avec laquelle une personne physique 3° de hoedanigheid waarin een natuurlijke persoon
effectue des prestations sur le chantier temporaire ou prestaties verricht op de tijdelijke of mobiele bouwplaats;
mobile;
4° les données d ’identification de l ’employeur, 4° de identificatiegegevens van de werkgever, wan-
lorsque la personne physique est un travailleur; neer de natuurlijke persoon een werknemer is;
5° quand la personne physique est un indépendant, 5° wanneer de natuurlijke persoon een zelfstandige
les données d’identification de la personne physique ou is, de identificatiegegevens van de natuurlijke of rechts-
morale sur commande de laquelle un travail est exécuté; persoon in wiens opdracht een werk wordt uitgevoerd;
```

### chamber-doc-53-3053-001 p-880fa6b9c1ae2de04db9e81a (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
6° le moment de l’enregistrement. 6° het tijdstip van de registratie.
Les données visées dans le présent article sont De gegevens bedoeld in dit artikel zijn sociale gege-
des données sociales à caractère personnel comme vens van persoonlijke aard zoals bedoeld in artikel 2,
visées à l’article 2, alinéa 1er, 6°, de la loi du 15 jan- eerste lid, 6°, van de wet van 15 januari 1990 houdende
vier 1990 relative à l’institution et à l’organisation d’une oprichting en organisatie van een Kruispuntbank van de
Banque-carrefour de la sécurité sociale. sociale zekerheid.
Les données sont envoyées à une base de données De gegevens worden doorgestuurd naar een gege-
qui est tenue par l’autorité publique qui est désignée vensbank die bijgehouden wordt door de door de Koning
par le Roi. aangeduide overheid.
Le Ser vice public fédéral Emploi, Travail et De Federale Overheidsdienst Werkgelegenheid,
Concertation sociale est le responsable du traite- Arbeid en Sociaal Overleg is de verantwoordelijke voor
ment des données visé à l’article 1er, § 4, de la loi du de verwerking van de gegevens zoals bedoeld in artikel
8 décembre 1992 relative à la protection de la vie pri- 1, § 4, van de wet van 8 december 1992 tot bescherming
vée à l’égard des traitements de données à caractère van de persoonlijke levenssfeer ten opzichte van de
personnel. verwerking van persoonsgegevens.
Le système d’enregistrement garantit que les don- Het registratiesysteem waarborgt dat de gegevens
nées ne peuvent plus être modifiées imperceptiblement niet meer onmerkbaar gewijzigd kunnen worden na het
après leur envoi et que leur intégrité est maintenue. doorsturen ervan en dat hun integriteit gehandhaafd
wordt.
```

### chamber-doc-53-3053-001 p-a72d7e58f5a2a9e5943d3cd7 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
§ 3. Après avis de la Commission de la protection de § 3. Na advies van de Commissie voor de bescher-
la vie privée, le Roi détermine, par arrêté délibéré en ming van de persoonlijke levenssfeer, bepaalt de
Conseil des ministres, les conditions et les modalités Koning, bij een besluit vastgesteld na overleg in de
auxquelles doit répondre le système d’enregistrement Ministerraad, de voorwaarden en de nadere regels
et notamment: waaraan het registratiesysteem moet beantwoorden en
bepaalt Hij inzonderheid:
1° les caractéristiques du système; 1° de eigenschappen van het systeem;
2° les modalités relatives à la tenue à jour du système; 2° de regels betreffende het bijhouden van het
systeem;
3° les renseignements relatifs aux données à re- 3° de inlichtingen die het systeem moet bevatten
prendre que le système doit comprendre; betreffende de weer te geven gegevens;
4° les modalités de l’envoi des données, en particulier 4° de nadere regels voor het doorsturen van de ge-
le moment précis de l’envoi; gevens, inzonderheid het tijdstip van doorsturen;
5° les différents moyens d’enregistrement et leurs 5° de verschillende registratiemiddelen en hun
spécifications techniques qui sont autorisés pour technische specificaties die toegelaten zijn om zich te
s’enregistrer; registreren;
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
36 DOC 53 3053/001
6° les données qu’on ne doit pas enregistrer si elles 6° welke gegevens niet moeten geregistreerd worden
sont déjà disponibles ailleurs de manière électronique indien ze reeds op elektronische wijze elders beschik-
```

### chamber-doc-53-3053-001 p-c5418dee14aac38f4d65cd35 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
chantier seront effectivement enregistrées. Les garan- zich aanbieden op de bouwplaats ook daadwerkelijk
ties que doit présenter cette méthode d’enregistrement geregistreerd worden. De waarborgen waaraan deze
pour être assimilée au système d’enregistrement prévu registratiewijze moet beantwoorden om gelijkgesteld te
par le présent projet de loi, seront fixées par arrêté royal worden met het registratiesysteem zoals voorzien in dit
délibéré en Conseil des ministres. wetsontwerp worden vastgesteld bij een in Ministerraad
overlegd koninklijk besluit.
À cet égard on pense entre autres à l’extension des Hierbij wordt ondermeer gedacht aan de uitbreiding
bases de données existantes au sein de la sécurité van bestaande databases binnen de sociale zekerheid
sociale comportant des données relatives aux travail- met werknemersgegevens (bv. uitbreiding van de data-
leurs (p.ex. l’extension de la base de données compor- bank werkmeldingen met gegevens uit Dimona).
tant les notifications de chantier avec les données en
provenance de Dimona).
L’objectif en est de ne rendre l’enregistrement des Het is de bedoeling om de registratie van werknemers
travailleurs effectif qu’au moment où les deux possibi- pas effectief verplicht te maken als beide mogelijkheden
lités seront opérationnelles. operationeel zijn.
Le système d’enregistrement visé à l’article 31ter, Het registratiesysteem bedoeld in artikel 31ter,
```

### chamber-doc-53-3053-001 p-8e580e6cb367a2b33e83e626 (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
§ 1er, alinéa 1er, 1° est composé d’une base de don- § 1, eerste lid, 1° bestaat uit een gegevensbank, een
née, d’un appareil d’enregistrement et d’un moyen registratieapparaat en een registratiemiddel. In de
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 15
d’enregistrement. Les données relatives à l’enregis- gegevensbank worden de gegevens betreffende de
trement de présence sont reprises dans la base de registratie van de aanwezigheid op de bouwplaats
données. Cela permettra de disposer d’une base de ingevoerd. Hierdoor krijgt men een databank die een
données qui contient un aperçu clair de toutes les pré- duidelijk overzicht bevat van alle aanwezigheden op
sences sur le chantier. L’appareil d’enregistrement est de bouwplaats. Het registratieapparaat is een toestel
un appareil dans lequel les données sont enregistrées waarin de gegevens worden geregistreerd en doorge-
et qui permet de les envoyer à la base de données. zonden naar de gegevensbank. Men zou het kunnen
On peut le comparer avec une pointeuse. Le moyen vergelijken met een soort prikklok. Het registratiemiddel
d’enregistrement est un moyen qui permet d’introduire is een middel waardoor men zijn aanwezigheid meldt
les données dans l’appareil d’enregistrement. On peut, en de gegevens invoert in het registratieapparaat. Men
par exemple, penser à un badge. kan hier bijvoorbeeld denken aan een badge.
Le système d’enregistrement ou, selon le cas, la Het registratiesysteem of, al naargelang het geval, de
méthode d’enregistrement alternative contient les don- alternatieve registratiewijze dient de volgende gegevens
nées suivantes: te bevatten:
1° les données d ’identification de la personne 1° de identificatiegegevens van de natuurlijke per-
physique: il s’agit ici de toutes les données qui per- soon: het gaat daarbij om alle gegevens die het mogelijk
```

### chamber-doc-53-3053-001 p-35dfe962cfa1a8c88eefe2a7 (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
mettent d’identifier la personne physique présente sur maken om de natuurlijke persoon die aanwezig is op de
le chantier; arbeidsplaats te identificeren.
2° selon le cas, l’adresse ou la description géogra- 2° al naargelang het geval, het adres of de geografi-
phique du chantier temporaire ou mobile: quand une sche omschrijving van de ligging van de tijdelijke of mo-
construction est érigée ou quand des travaux sont biele bouwplaats: wanneer een gebouw wordt opgericht
effectués dans un bâtiment existant, une adresse sera of wanneer in een bestaand gebouw werken worden
(la plupart du temps déjà) disponible. Cependant, en uitgevoerd, zal er voor dit gebouw (meestal reeds) een
cas de travaux routiers ou de travaux de terrassement adres voorhanden zijn. Wanneer het evenwel gaat om
pour la pose de câbles d’électricité ou de conduites wegwerkzaamheden of om grondwerken voor het aan-
d ’égouts, les travaux s’étendent sur une certaine leggen van elektriciteitskabels of rioleringen strekken de
zone, pour laquelle il n’est pas possible d’indiquer une werkzaamheden zich uit over een bepaald gebied en is
adresse. Dans ce cas, il est nécessaire de donner une het niet mogelijk een adres op te geven. In die gevallen
description précise du lieu où les travaux sont effectués; is het noodzakelijk een nauwkeurige omschrijving te
geven van de plaats waar de werken worden uitgevoerd;
3° la qualité selon laquelle une personne physique 3° de hoedanigheid waarin een natuurlijke persoon
effectue des prestations sur le chantier temporaire ou prestaties verricht op de tijdelijke of mobiele bouw-
mobile: il s’agit ici de mentionner si la personne qui plaats: het gaat hier om de aanduiding of de persoon
est présente sur le chantier est un travailleur ou un die aanwezig is op de bouwplaats een werknemer is of
indépendant; een zelfstandige;
4° lorsque la personne physique est un travailleur, il 4° wanneer de natuurlijke persoon een werknemer
```

### chamber-doc-53-3053-001 p-ffe67ff15019b27bb822600e (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
est important d’identifier son employeur de sorte que is, is het van belang om zijn werkgever te identificeren
les données d’identification de l’employeur soient éga- zodat ook de identificatiegegevens van de werkgever
lement reprises dans le système; in het systeem moeten worden opgenomen;
5° lorsque la personne physique est un indépendant, 5° wanneer de natuurlijke persoon een zelfstandige
il est important de savoir pour qui cet indépendant inter- is, is het van belang te weten voor wie deze zelfstandige
vient. Cela peut être tant un des entrepreneurs que le optreedt. Dit kan zowel één van de aannemers zijn als de
maître d’ouvrage. Il est ainsi important de connaître les opdrachtgever zelf. Het is dan ook van belang de iden-
données d’identification de la personne physique ou tificatiegegevens van de natuurlijke of rechtspersoon in
morale pour le compte de laquelle un travail est effectué; wiens opdracht een werk wordt uitgevoerd te kennen;
6° le moment de l’enregistrement comporte la date 6° het tijdstip van de registratie omvat datum en uur
et l’heure de la présence sur le chantier. van de aanwezigheid op de bouwplaats.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
16 DOC 53 3053/001
Ces données sont donc enregistrées dans une Deze gegevens worden dus opgeslagen in een ge-
base de données. Il s’agit en l’occurrence de données gevensbank. Het gaat hier om sociale gegevens van
sociales à caractère personnel, comme visées à l’article persoonlijke aard, zoals bedoeld in artikel 2, eerste lid,
2, alinéa 1er, 6° de la loi du 15 janvier 1990 relative à 6° van de wet van 15 januari 1990 houdende oprichting
l’institution et à l’organisation d’une Banque-carrefour en organisatie van een kruispuntbank van de sociale
de la sécurité sociale. Cette base de données est tenue zekerheid. Deze databank wordt, wat het technisch
pour ce qui est des aspects techniques, par une instance aspect betreft, bijgehouden door een bij Koninklijk be-
```

### chamber-doc-53-3053-001 p-ecf85fbe1fe8a02254dc1ed7 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
publique désignée par arrêté royal. Cela doit permettre sluit aangeduide overheid. Dit moet toelaten dat deze
que ces données puissent être exploitées au maximum. gegevens maximaal kunnen geëxploiteerd worden. Het
Il peut s’agir ici de bases de données existantes qui kan daarbij gaan om bestaande gegevensbanken die
sont adaptées ainsi que d’institutions existantes qui worden aangepast evenals om bestaande instellingen
exploiteront ces bases de données. Le SPF Emploi, die deze gegevensbanken zullen exploiteren. De verant-
Travail et Concertation sociale est cependant totalement woordelijkheid voor de verwerking ligt evenwel volledig
responsable du traitement, et doit par conséquent veil- bij de FOD Werkgelegenheid, Arbeid en Sociaal overleg
ler à ce que la législation relative au respect de la vie die er dan ook voor dient te zorgen dat de wetgeving
privée à l’égard du traitement des données à caractère met betrekking tot de persoonlijke levenssfeer ten op-
personnel soit respectée. zichte van de verwerking van persoonsgegevens wordt
nageleefd.
Le système d’enregistrement doit permettre que Het registratiesysteem moet toelaten dat de opge-
les données enregistrées puissent être tracées. Par slagen gegevens kunnen getraceerd worden. Er moet
conséquent, il convient de veiller à ce que l’on puisse derhalve voor gezorgd worden dat men de herkomst van
en tout temps retrouver l’origine de ces données. Ces die gegevens te allen tijden kan achterhalen. Tevens
données ne peuvent pas non plus être falsifiées. Dès mogen de gegevens niet vervalst kunnen worden. Er
lors, une série de précautions de sécurité doivent être dienen derhalve een aantal veiligheidsvoorzieningen
intégrées dans le système. ingebouwd te worden in het systeem.
Les conditions et les modalités auxquelles doit De voorwaarden en de nadere regels waaraan het
répondre le système d’enregistrement seront également registratiesysteem moet beantwoorden, zullen eveneens
```

### presence-registration-act-2013-12-08 p-88bbdde0e3f3c112b0180cd2 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
Art. 7. In hoofdstuk V, afdeling 4, van dezelfde wet, ingevoegd bij artikel 6, wordt een artikel 31bis ingevoegd, luidende :
" Art. 31bis. § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.".
```

### presence-registration-act-2013-12-08 p-cedfae87ff560ee519290f06 (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
Art. 8. In dezelfde afdeling 4, wordt een artikel 31ter ingevoegd, luidende :
"Art. 31ter. § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;
6° het tijdstip van de registratie.
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de verantwoordelijke voor de verwerking van de gegevens als bedoeld in artikel 1, § 4, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### presence-registration-act-2013-12-08 p-2d48060660ea96eb7bf9df23 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25)

```text
§ 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-5de874c9-0586-4b20-b126-c6261cc74b9c)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 31quater.[1 § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. [3 De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.]3
[3 ...]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, de maatregelen bedoeld in deze paragraaf nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 9, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 7, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-0f7f8acd-f12d-4440-b129-834dd5e1dc25, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### chamber-55-3697-016 p-3c3ca82d92f8af14f8291021 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
et électroménagers (NACE 77.293); huishoudelijke benodigdheden (NACE 77.293);
n) location et location-bail de tentes (NACE 77.392); n) verhuur en lease van tenten (NACE 77.392);
o) location et location-bail d’autres machines, équi- o) verhuur en lease van andere machines en werk-
pements et biens matériels (NACE 77.399). tuigen en andere materiële goederen (NACE 77.399).
Seules les activités liées au code NACE visés à l’ali- Enkel de functies die verbonden zijn aan een NACE-
néa précédent et dont les fonctions sont directement code zoals bedoeld in het vorige lid en die rechtsreeks
liées à l’organisation d’un évènement sont éligibles verband houden met de organisatie van een evenement
aux flexi-jobs.”; zelf komen in aanmerking voor flexi-jobs.”;
f) dans l’actuel dernier alinéa, les mots “compléter f) in het huidige laatste lid worden de woorden “het
l’alinéa précédent par” sont remplacés par les mots vorig lid aanvullen met” vervangen door de woorden “de
“remplacer le 24° par une référence à”; bepaling onder 24° vervangen door een verwijzing naar”;
g) le paragraphe 1er, tel qu’inséré par le a), est com- g) paragraaf 1, zoals ingevoegd bij de bepaling onder
plété par cinq alinéas rédigés comme suit: a), wordt aangevuld met vijf leden, luidende:
“Le présent chapitre s’applique également aux em- “Dit hoofdstuk is eveneens van toepassing op private
ployeurs publics ou privés et aux travailleurs qu’ils of publieke werkgevers en de werknemers die zij tewerk-
emploient en tant que maîtres-nageurs dans des pis- stellen in functie van redder in publiek toegankelijke
cines et des étangs de natation accessibles au public zwembaden en zwemvijvers of op het strand, en alleen
ou sur la plage, et uniquement aux salariés titulaires voor werknemers die een diploma van redder hebben.
d’un certificat de maître-nageur sauveteur.
En ce qui concerne les branches d’activité visées Voor wat betreft de bedrijfstakken onder de bepalingen
```

### chamber-55-3697-016 p-136e34c3cd8291d12a62817d (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
aux 14/1° à 24° inclus, les partenaires sociaux peuvent onder 14/1° tot en met 24° kunnen de sociale partners
convenir d’exclureen tout ou en partie l’emploi via flexi- overeenkomen om in zijn geheel of gedeeltelijk flexi-job
jobs, et, après cette décision, de les autoriser à nouveau tewerkstelling uit te sluiten en ze, na deze beslissing,
en tout ou en partie. opnieuw in zijn geheel of gedeeltelijk toe te laten.
En ce qui concerne les branches d’activité couvertes Voor wat betreft de bedrijfstakken die ressorteren
par la loi du 5 décembre 1968, à l’exception de celles onder de wet van 5 december 1968, met uitzondering
visées aux 1° à 14° ou au paragraphe 2, les partenaires van deze onder de bepalingen onder 1° tot en met 14° of
sociaux peuvent convenir en tout ou en partie d’autori- paragraaf 2, kunnen de sociale partners overeenkomen
ser, d’exclure ou exclure en partie l’emploi via flexi-job. om flexi-job tewerkstelling geheel of gedeeltelijk toe te
laten of opnieuw uit te sluiten of gedeeltelijk uit te sluiten.
L’autorisation ou l’exclusion totale ou partielle se fait De gehele of gedeeltelijke uitsluiting of toelating gebeurt
par arrêté royal, délibéré en Conseil de ministres, à la bij in Ministerraad overlegd koninklijk besluit op unanieme
demande unanime de la commission ou sous-commission vraag van het bevoegde paritair comité of subcomité
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 123
paritaire compétente et à condition que les partenaires en op voorwaarde dat de sociale partners hierover een
sociaux aient conclu une convention collective de travail collectieve arbeidsovereenkomst hebben afgesloten op
à ce sujet au niveau de la commission ou sous-com- het niveau van het paritair comité of subcomité.
mission paritaire.
La demande d’autorisation ou d’exclusion doit être De vraag tot een toelating of uitsluiting moet uiterlijk
```

### chamber-55-3697-016 p-609d1ce284838627f9fd2f6b (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
déposée à l’Office national de sécurité sociale au plus op 30 september aan de Rijksdienst voor sociale zeker-
tard le 30 septembre contre accusé de réception pour heid tegen ontvangstbevestiging overgemaakt worden
ensuite être reprise dans le prochain arrêté royal qui om te kunnen worden opgenomen in het eerstvolgende
entre en vigueur le 1er janvier de l’année suivante.”; koninklijk besluit dat op 1 januari van het daaropvol-
gende jaar in werking treedt.”;
h) l’article est complété par les paragraphes 2, 3 et 4, h) het artikel wordt aangevuld met de paragrafen 2,
rédigés comme suit: 3 en 4, luidende:
“§ 2. L’application de ce chapitre peut également être “§ 2. De toepassing van dit hoofdstuk kan tevens
autorisée ou exclue pour: worden toegelaten of uitgesloten voor:
1° travailleurs et aux employeurs qui ressortissent de 1° werknemers en werkgevers die ressorteren onder
la commission paritaire pour le secteur flamand de l’aide het paritair comité voor de Vlaamse welzijns- en gezond-
sociale et des soins de santé (CP 331) dont l’activité heidssector (PC 331) met als hoofdactiviteit kinderopvang
principale est la garde d’enfant (NACE 88.91) ou, en (NACE 88.91), of voor wat de werkgevers betreft die niet
ce qui concerne les employeurs ne relevant pas de la onder dezelfde wet van 5 december 1968 ressorteren,
même loi du 5 décembre 1968, dont l’activité principale als hoofdactiviteit kinderopvang hebben (NACE 88.91);
est la garde d’enfant (NACE 88.91);
2° l’enseignement officiel et les membres du per- 2° het officieel onderwijs en het gesubsidieerd per-
sonnel subventionné occupés par les établissements soneel van het door de gemeenschap gesubsidieerd
d’enseignement libre subventionnés par la communauté; vrij onderwijs;
3° les travailleurs et les employeurs du secteur du 3° de werknemers en de werkgevers uit de sport-
```

### chamber-55-3697-016 p-7944ae471592b59c2b5d3553 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
sport et de la culture, pour autant que les employeurs en cultuursector, voor zover de werkgevers niet onder
ne relèvent pas de la même loi du 5 décembre 1968 et dezelfde wet van 5 december 1968 ressorteren en hun
leur activité principale corresponde à la description d’un hoofdactiviteit beantwoordt aan de omschrijving van
des codes NACE sous la catégorie 93.1 ou 90. één van de NACE-codes onder categorie 93.1 of 90.
L’autorisation ou l’exclusion totale ou partielle des De gehele of gedeeltelijke toelating of uitsluiting naar
branches d’activités se fait par arrêté royal, délibéré en de in het vorig lid genoemde bedrijfstakken gebeurt bij
Conseil de ministres, à la demande de l’entité fédérée. een in Ministerraad overlegd koninklijk besluit op vraag
La demande n’est prise en considération par le gouver- van de gefedereerde entiteit. De vraag wordt enkel in
nement fédéral qu’à la condition que: overweging genomen door de federale overheid op
voorwaarde dat:
1° la demande a été concertée au préalable au sein 1° de vraag voorafgaandelijk werd overlegd in het
du Comité de concertation; Overlegcomité;
2° la demande ne concerne que la partie du secteur 2° de vraag enkel betrekking heeft op dit deel van de
sur laquelle l’entité fédérée démontre qu’il s’agit de bedrijfstak waarover de gefedereerde entiteit aantoont
services exécutés par ou au nom du gouvernement dat het gaat om diensten die door of namens de over-
dans le cadre de sa mission publique (services d’intérêt heid worden uitgevoerd in het kader van haar publieke
général), ou en ce qui concerne la garde d’enfants, les taak (diensten algemeen belang) of wat kinderopvang
établissements et les services agréés et/ou subvention- betreft, de inrichtingen en diensten die door de Vlaamse
nés par la Communauté flamande ou la Commission Gemeenschap of de Vlaamse Gemeenschapscommissie
communautaire flamande. worden erkend en/of gesubsidieerd.
```

### chamber-55-3697-016 p-2358ca7b1e1de9085fe004d0 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
§ 3. Sont exclues dans tous les cas les fonctions § 3. In alle gevallen worden de volgende functies
suivantes: uitgesloten:
1° des fonctions artistiques, artistiques-techniques 1° de artistieke, artistiek-technische en artistiek-
et de soutien artistique qui comprennent des activités ondersteunende functies die activiteiten omvatten zoals
telles que déterminées par la loi du 16 décembre 2022 bepaald door de wet van 16 december 2022 tot oprichting
portant création de la Commission du travail des arts et van de Kunstwerkcommissie en tot verbetering van de
améliorant la protection sociale des travailleurs des arts; sociale bescherming van kunstwerkers;
2° des fonctions qui comprennent des tâches entrant 2° functies die taken omvatten behorend tot het ma-
dans le champ d’application matériel de la loi coordonnée teriële toepassingsgebied van de gecoördineerde wet
du 10 mai 2015 relative à l’exercice des professions des van 10 mei 2015 betreffende de uitoefening van de
soins de santé. gezondheidszorgberoepen.
```

### chamber-55-3697-016 p-9dac1c6ab9031ebf540c3b16 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
§ 4. L’autorisation ou l’exclusion totale ou partielle de § 4. Het geheel of gedeeltelijk toelaten of uitsluiten
branches d’activité doit répondre aux conditions suivantes: van bedrijfstakken voldoet steeds aan de volgende
voorwaarden:
1° la délimitation des branches d’activités s’appuie sur 1° de afbakening van de bedrijfstakken gebeurt op
des données vérifiables par l’Office national de sécurité basis van door de Rijksdienst voor sociale zekerheid
sociale, telles que: controleerbare gegevens, zoals:
a) la commission paritaire ou la sous-commission a) het paritair comité of subcomité;
paritaire;
b) l’activité principale qui correspond à la description b) de hoofdactiviteiten die beantwoorden aan de
des codes NACE; omschrijving van NACE codes;
c) les entreprises d’une branche d’activité pour les- c) de ondernemingen van een bedrijfstak waarvoor
quelles un Fonds de sécurité d’existence est compétent een Fonds voor Bestaanszekerheid bevoegd is en waar-
et pour lesquelles l’Office national de sécurité sociale voor de Rijksdienst voor sociale zekerheid een bijdrage
perçoit une cotisation sur base de l’article 7 de la loi int op basis van artikel 7 van de wet van 7 januari 1958
du 7 janvier 1958 concernant les Fonds de sécurité betreffende de Fondsen voor bestaanszekerheid;
d’existence;
d) d’autres critères convenus d’un commun accord d) andere criteria die in onderling akkoord afgespro-
avec l’Office national de sécurité sociale; ken worden met de Rijksdienst voor sociale zekerheid;
2° un arrêté royal fixe la date d’entrée en vigueur de 2° een koninklijk besluit bepaalt de datum van in-
l’exclusion ou de l’autorisation. Les modifications corres- werkingtreding van de toelating of uitsluiting telkens
```

### chamber-55-3697-016 p-059090954e39b48ec5ed646a (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
pondantes seront incluses dans l’arrêté royal et entreront op 1 januari van het volgende kalenderjaar;
en vigueur le 1er janvier de l’année civile suivante;
3° un arrêté royal regroupe plusieurs autorisations et 3° het koninklijk besluit groepeert alle toelatingen en
exclusions qui entrent en vigueur l’année civile suivante.”. uitsluitingen die het volgende kalenderjaar in werking
treden.”.
```

### chamber-55-3697-016 p-bd4844c9e4edad93d06c6c83 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 183 (ancien art. 180) Art. 183 (vroeger art. 180)
À l’article 4, § 1er, de la même loi, modifié en dernier In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd
lieu par la loi du 1er avril 2022, les modifications suivantes door de wet van 1 april 2022, worden de volgende wij-
sont apportées: zigingen aangebracht:
1° le a) est remplacé par ce qui suit: 1° de bepaling onder a) wordt vervangen als volgt:
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 125
“a) n’est pas employé auparavant ou en plus dans le “a) niet voorafgaandelijk, noch bijkomend is tewerk-
cadre d’un autre contrat de travail ou une affectation sta- gesteld onder een andere arbeidsovereenkomst of
tutaire avec l’employeur pour lequel il exerce le flexi-job;”; statutaire aanstelling bij de werkgever bij wie hij de
flexi-job uitoefent;”;
2° il est complété par le e), rédigé comme suit: 2° er wordt aangevuld met de bepaling onder e),
luidende:
“e) n’est pas employé par une entreprise affiliée, “e) niet is tewerkgesteld bij een onderneming die
au sens de l’article 1.20 du Code des sociétés et des verbonden is, zoals gedefinieerd in artikel 1.20 van het
associations, à l’entreprise avec laquelle il a un contrat Wetboek van Vennootschappen en Verenigingen, aan
de travail pour un emploi d’au moins 4/5e d’un temps de onderneming waarbij men een arbeidsovereenkomst
plein d’une personne de référence du secteur.”; heeft voor een tewerkstelling van minimaal 4/5e van een
voltijdse job van een referentiepersoon van de sector.”;
3° Le paragraphe 1er est complété par un alinéa rédigé 3° Paragraaf 1 wordt aangevuld met één lid, luidende:
```

### chamber-55-3697-016 p-225e815ec5d8f770bb3a2564 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
§ 2. En outre, une évaluation de cette extension a lieu § 2. Daarnaast gebeurt twee jaar na de inwerkingtre-
deux ans après son entrée en vigueur afin de vérifier s’il ding van deze uitbreiding een evaluatie om na te gaan
est fait un usage abusif des flexi-jobs dans le secteur of er oneigenlijk gebruik gemaakt wordt van flexi-jobs
événementiel. in de eventsector.
Section 7 Afdeling 7
Disposition transitoire Overgangsbepaling
```

### chamber-55-3697-016 p-5082c6731aa72a61a5334151 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 193 (ancien art. 190) Art. 193 (vroeger art. 190)
En 2024, une autorisation (ou exclusion) totale ou Voor het jaar 2024 is een gehele of gedeeltelijke toela-
partielle des secteurs est possible sur base trimestrielle. ting (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Section 8 Afdeling 8
Entrée en vigueur Inwerkingtreding
```

### chamber-55-3697-016 p-004840144c13de2c4bedc28a (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 194 (ancien art. 191) Art. 194 (vroeger art. 191)
Ce chapitre entre en vigueur le 1er janvier 2024. Dit hoofdstuk treedt in werking op 1 januari 2024.
TITRE 11 TITEL 11
Justice Justitie
CHAPITRE UNIQUE ENIG HOOFDSTUK
Modification de la loi du 3 avril 1953 Wijziging van de wet van 3 april 1953
d’organisation judiciaire betreffende de rechterlijke inrichting
```

### chamber-55-3697-016 p-1a20cdb9e0c92f55c534680d (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 195 (ancien art. 192) Art. 195 (vroeger art. 192)
Dans le tableau “III. Tribunaux de première instance” In de tabel “III. Rechtbanken van eerste aanleg” ge-
annexé à la loi du 3 avril 1953 d’organisation judiciaire, voegd bij de wet van 3 april 1953 betreffende de rech-
remplacé par la loi du 1er décembre 2013 et modifié par terlijke inrichting, vervangen bij de wet van 1 december
les lois des 6 janvier 2014, 25 avril 2014 et 1er juillet 2016, 2013 en gewijzigd bij de wetten van 6 januari 2014,
les modifications suivantes sont apportées à la colonne 25 april 2014 en 1 juli 2016, worden in de kolom met
intitulée “Cadre parquet Substituts”: als opschrift “Kader Parket Substituten” de volgende
wijzigingen aangebracht:
1° le chiffre “21” en regard de “Bruxelles néerlando- 1° het cijfer “21” dat voorkomt tegenover “Brussel
phone” est remplacé par le chiffre “22”; Nederlandstalig” wordt vervangen door het cijfer “22”;
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 131
2° le chiffre “98” en regard de “Bruxelles francophone” 2° het cijfer “98” dat voorkomt tegenover “Brussel
est remplacé par le chiffre “102”. Franstalig” wordt vervangen door het cijfer “102”.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
132 DOC 55 3697/016
ANNEXES AU PROJET DE LOI
Annexe I – Modification de l’Annexe VII, Titre 1, Chapitre 9 de la loi du 20 juillet 2006
relative à la création et au fonctionnement de l'Agence fédérale des médicaments et des
produits de santé
```

### programme-act-2023-12-22 p-c36b15760155872610608b05 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
18° onder het paritair comité voor de landbouw (PC 144);
19° onder het paritair comité voor het tuinbouwbedrijf (PC 145);
20° onder het aanvullend paritair comité voor bedienden (PC 200) met als hoofdactiviteit autorijscholen zoals omschreven in NACE-code 85.531;
21° onder het paritair comité voor het beheer van gebouwen, vastgoedmakelaars en dienstboden (PC 323);
22° onder het paritair subcomité voor de verhuizing (PSC 140.05);
23° onder het paritair subcomité voor de autobussen en de autocars (PSC 140.01);
24° onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, en wiens hoofdactiviteit in de evenementensector bestaat uit één van de volgende activiteiten:
a) de beoefening van uitvoerende kunsten, waaronder wordt verstaan de beoefening van uitvoerende kunsten door zelfstandig werkende artiesten (NACE 90.011) alsook de beoefening van uitvoerende kunsten door artistieke ensembles (NACE 90.012);
b) het ontwerp en bouw van podia (NACE 90.022);
c) de gespecialiseerde beeld-, verlichtings- en geluidstechnieken (NACE 90.023);
d) ondersteunende activiteiten voor de uitvoerende kunsten (NACE 90.029);
e) de beoefening van scheppende kunsten (NACE 90.031);
f) ondersteunende activiteiten voor scheppende kunsten (NACE 90.032);
g) de exploitatie van schouwburgen, theaters, concertzalen, music-halls, cabarets en andere accomodaties voor podiumkunst (NACE 90.041);
h) de exploitatie van geluidsopnamestudio's voor rekening van derden (NACE 90.041);
i) het beheer en exploitatie van culturele centra en multifunctionele zalen ten behoeve van culturele evenementen (NACE 90.042);
j) de organisatie van congressen en beurzen (NACE 82.300);
k) de organisatie van sportevenementen (NACE 93.199);
l) verhuur en lease van televisietoestellen en andere audio- en videoapparatuur (NACE 77.292);
m) verhuur en lease van vaat- en glaswerk, keuken- en tafelgerei, elektrische huishoudapparaten en andere huishoudelijke benodigdheden (NACE 77.293);
```

### programme-act-2023-12-22 p-05416488b34689daa62ab3c4 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
n) verhuur en lease van tenten (NACE 77.392);
o) verhuur en lease van andere machines en werktuigen en andere materiële goederen (NACE 77.399).
Enkel de functies die verbonden zijn aan een NACE-code zoals bedoeld in het vorige lid en die rechtsreeks verband houden met de organisatie van een evenement zelf komen in aanmerking voor flexi-jobs.";
f) in het huidige laatste lid worden de woorden "het vorig lid aanvullen met" vervangen door de woorden "de bepaling onder 24° vervangen door een verwijzing naar";
g) paragraaf 1, zoals ingevoegd bij de bepaling onder a), wordt aangevuld met vijf leden, luidende:
"Dit hoofdstuk is eveneens van toepassing op private of publieke werkgevers en de werknemers die zij tewerkstellen in functie van redder in publiek toegankelijke zwembaden en zwemvijvers of op het strand, en alleen voor werknemers die een diploma van redder hebben.
Voor wat betreft de bedrijfstakken onder de bepalingen onder 14/1° tot en met 24° kunnen de sociale partners overeenkomen om in zijn geheel of gedeeltelijk flexi-job tewerkstelling uit te sluiten en ze, na deze beslissing, opnieuw in zijn geheel of gedeeltelijk toe te laten.
Voor wat betreft de bedrijfstakken die ressorteren onder de wet van 5 december 1968, met uitzondering van deze onder de bepalingen onder 1° tot en met 14° of paragraaf 2, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk toe te laten of opnieuw uit te sluiten of gedeeltelijk uit te sluiten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
De vraag tot een toelating of uitsluiting moet uiterlijk op 30 september aan de Rijksdienst voor sociale zekerheid tegen ontvangstbevestiging overgemaakt worden om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt.";
h) het artikel wordt aangevuld met de paragrafen 2, 3 en 4, luidende:
" § 2. De toepassing van dit hoofdstuk kan tevens worden toegelaten of uitgesloten voor:
1° werknemers en werkgevers die ressorteren onder het paritair comité voor de Vlaamse welzijns- en gezondheidssector (PC 331) met als hoofdactiviteit kinderopvang (NACE 88.91), of voor wat de werkgevers betreft die niet onder dezelfde wet van 5 december 1968 ressorteren, als hoofdactiviteit kinderopvang hebben (NACE 88.91);
2° het officieel onderwijs en het gesubsidieerd personeel van het door de gemeenschap gesubsidieerd vrij onderwijs;
3° de werknemers en de werkgevers uit de sport- en cultuursector, voor zover de werkgevers niet onder dezelfde wet van 5 december 1968 ressorteren en hun hoofdactiviteit beantwoordt aan de omschrijving van één van de NACE-codes onder categorie 93.1 of 90.
De gehele of gedeeltelijke toelating of uitsluiting naar de in het vorig lid genoemde bedrijfstakken gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van de gefedereerde entiteit. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat:
1° de vraag voorafgaandelijk werd overlegd in het Overlegcomité;
2° de vraag enkel betrekking heeft op dit deel van de bedrijfstak waarover de gefedereerde entiteit aantoont dat het gaat om diensten die door of namens de overheid worden uitgevoerd in het kader van haar publieke taak (diensten algemeen belang) of wat kinderopvang betreft, de inrichtingen en diensten die door de Vlaamse Gemeenschap of de Vlaamse Gemeenschapscommissie worden erkend en/of gesubsidieerd.
§ 3. In alle gevallen worden de volgende functies uitgesloten:
1° de artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald door de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers;
```

### programme-act-2023-12-22 p-d260aad90dabe426d8b8aaa5 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
2° functies die taken omvatten behorend tot het materiële toepassingsgebied van de gecoördineerde wet van 10 mei 2015 betreffende de uitoefening van de gezondheidszorgberoepen.
§ 4. Het geheel of gedeeltelijk toelaten of uitsluiten van bedrijfstakken voldoet steeds aan de volgende voorwaarden:
1° de afbakening van de bedrijfstakken gebeurt op basis van door de Rijksdienst voor sociale zekerheid controleerbare gegevens, zoals:
a) het paritair comité of subcomité;
b) de hoofdactiviteiten die beantwoorden aan de omschrijving van NACE codes;
c) de ondernemingen van een bedrijfstak waarvoor een Fonds voor Bestaanszekerheid bevoegd is en waarvoor de Rijksdienst voor sociale zekerheid een bijdrage int op basis van artikel 7 van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
d) andere criteria die in onderling akkoord afgesproken worden met de Rijksdienst voor sociale zekerheid;
2° een koninklijk besluit bepaalt de datum van inwerkingtreding van de toelating of uitsluiting telkens op 1 januari van het volgende kalenderjaar;
3° het koninklijk besluit groepeert alle toelatingen en uitsluitingen die het volgende kalenderjaar in werking treden.".
```

### programme-act-2023-12-22 p-9154f1ffffa8fa4dca85ce1d (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 183. In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd door de wet van 1 april 2022, worden de volgende wijzigingen aangebracht:
1° de bepaling onder a) wordt vervangen als volgt:
"a) niet voorafgaandelijk, noch bijkomend is tewerkgesteld onder een andere arbeidsovereenkomst of statutaire aanstelling bij de werkgever bij wie hij de flexi-job uitoefent;";
2° er wordt aangevuld met de bepaling onder e), luidende:
"e) niet is tewerkgesteld bij een onderneming die verbonden is, zoals gedefinieerd in artikel 1.20 van het Wetboek van Vennootschappen en Verenigingen, aan de onderneming waarbij men een arbeidsovereenkomst heeft voor een tewerkstelling van minimaal 4/5e van een voltijdse job van een referentiepersoon van de sector.";
3° paragraaf 1 wordt aangevuld met één lid, luidende:
"Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1.".
```

### programme-act-2023-12-22 p-3fe3dd764b8f832609699053 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 192.
<Opgeheven bij W 2026-06-28/03, art. 12, 005; Inwerkingtreding : 01-07-2026>
Afdeling 7. - Overgangsbepaling
```

### programme-act-2023-12-22 p-80f36cd2ea2f1237dc3aaffc (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 193. Voor het jaar 2024 is een gehele of gedeeltelijke toelating (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Afdeling 8. - Inwerkingtreding
```

### programme-act-2023-12-22 p-16aab71845c2bb6471a5eab9 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 194.Dit hoofdstuk treedt in werking op 1 januari 2024.
(NOTA : bij arrest nr. 8/2025 van 30 januari 2025 (<AGH 2025-01-30/17, art. M; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad;
- verwerpt het beroep voor het overige.
(NOTA : bij arrest nr. 66/2025 van 24 april 2025 (<AGH 2025-04-24/04, art. 1; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat artikel 183, 3°, van die wet van toepassing is op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad)
TITEL 11. - Justitie
ENIG HOOFDSTUK. - Wijziging van de wet van 3 april 1953 betreffende de rechterlijke inrichting
```

### programme-act-2023-12-22 p-4fa31a2eeb171420f8845766 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 195. In de tabel "III. Rechtbanken van eerste aanleg" gevoegd bij de wet van 3 april 1953 betreffende de rechterlijke inrichting, vervangen bij de wet van 1 december 2013 en gewijzigd bij de wetten van 6 januari 2014, 25 april 2014 en 1 juli 2016, worden in de kolom met als opschrift "Kader Parket Substituten" de volgende wijzigingen aangebracht:
1° het cijfer "21" dat voorkomt tegenover "Brussel Nederlandstalig" wordt vervangen door het cijfer "22";
2° het cijfer "98" dat voorkomt tegenover "Brussel Franstalig" wordt vervangen door het cijfer "102".
(Beeld niet opgenomen om technische redenen, zie B.St. van 29-12-2023, p. 124044)
```

### flexi-job-amendment-act-2026-06-28 p-6d63e52d6e4c10e7e1cdb7e3 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 4. Artikel 38, § 5/1, van hetzelfde Wetboek, ingevoegd bij de programmawet van 22 december 2023, wordt vervangen als volgt:
"De in paragraaf 1, eerste lid, 29°, bedoelde vrijstelling is niet van toepassing op de bezoldigingen voor prestaties door werknemers die bij toepassing van artikel 2, §§ 2 tot 8, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken uitgesloten zijn van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling en niet opnieuw toegelaten zijn."
HOOFDSTUK 4. - Wijzigingen van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### flexi-job-amendment-act-2026-06-28 p-c6f5a0242ba0c52a62d3e73c (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844; excerpt; retrieve the complete passage with source.passages)

```text
Art. 5. Artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, vervangen bij de wet van 25 december 2017 en laatstelijk gewijzigd bij de wet van 14 januari 2026, wordt vervangen als volgt:
"Art. 2. § 1. Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van artikel 1ter, behoudens gehele of gedeeltelijke uitsluiting zoals bepaald in dit artikel.
§ 2. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die ressorteren onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
§ 3. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 1 en § 3, 1°, van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, kunnen de bevoegde ministers van de federale of gefedereerde entiteiten vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van de bevoegde ministers van de federale of gefedereerde entiteiten. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat de vraag voorafgaandelijk werd onderhandeld in het onderhandelingscomité, dat opgericht werd in uitvoering van Titel III van het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of, voor het geval van de autonome overheidsbedrijven
[... 3817 characters after]
```

### flexi-job-amendment-act-2026-06-28 p-15ae8ac41759c97e83b5db08 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 6. In artikel 4, van dezelfde wet, laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
a) In de Franse tekst van paragraaf 1, eerste lid, worden de woorden "travailleur salarié" telkens vervangen door het woord "travailleur";
b) Paragraaf 1, eerste lid, a), wordt aangevuld met de volgende zin:
"Deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer.";
c) In paragraaf 1 wordt tussen het eerste en het tweede lid, een lid ingevoegd, luidende:
"De bepaling voorzien in het eerste lid, e), is evenwel niet van toepassing indien de werknemer die tewerkgesteld is bij een verbonden onderneming reeds een reguliere voltijdse tewerkstelling heeft bij die verbonden onderneming of bij één of meer andere, al dan niet verbonden ondernemingen.";
d) In paragraaf 3, worden de woorden "T-2" vervangen door het woord "T".
```

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-da1ed738-1dc5-438b-9676-17b76ec29844)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### pc124-rest-days-cao-binding-2026-03-05 p-2ce1eef9587b705d2cb86c02 (cited by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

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
Numac : 2026200374
Publicatie van 17 maart 2026
2026200374
```

### pc124-rest-days-cao-binding-2026-03-05 p-ca6ad86ad4b9023c526ab096 (cited by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
5 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 28 oktober 2025, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (rustdagen 2026) (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-cao-binding-2026-03-05 p-46f9a1f20e8aa686bf6380fc (cited by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 28 oktober 2025, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (rustdagen 2026).
```

### pc124-rest-days-cao-binding-2026-03-05 p-0920d4583f58b258014450e4 (cited by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 5 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 28 oktober 2025
Wijziging van de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (rustdagen 2026) (Overeenkomst geregistreerd op 17 november 2025 onder het nummer 196413/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-rest-days-cao-binding-2026-03-05 p-abddc378476a2135ce324f22 (cited by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
```

### pc124-rest-days-cao-binding-2026-03-05 p-36804b13844d9867194b24b0 (context by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (registratienummer : 172954/CO/124) te wijzigen wat betreft de rustdagen voor 2026.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-rest-days-cao-binding-2026-03-05 p-035ec41ab0312403a353a835 (cited by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 3. Artikel 2, laatste lid van de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering, wordt vervangen door de volgende bepaling :
"Voor 2026 :
Regime A :
- Dinsdag 7 april 2026;
- Woensdag 8 april 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
Regime B :
- Woensdag 29 april 2026;
- Donderdag 30 april 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
Het regime A is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Vlaamse Gewest en in de gemeenten die behoren tot de Duitstalige Gemeenschap, van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst.
Het regime B is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Waalse Gewest (met uitzondering van de gemeenten die behoren tot de Duitstalige Gemeenschap), van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst.
Voor de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Brusselse Hoofdstedelijk Gewest, van de ondernemingen bedoeld in artikel 1, wordt het toepasselijke regime (A of B) bepaald op ondernemingsvlak overeenkomstig artikel 2/2 van deze collectieve overeenkomst.".
```

### pc124-rest-days-cao-binding-2026-03-05 p-1a719c7fa7b86700863a2363 (cited by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 4. In de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 wordt een artikel 2/1 ingevoegd dat als volgt luidt :
"Art. 2/1. Wanneer voor de rustdagen voor 2026 regime A of B van toepassing is volgens artikel 2 van deze collectieve arbeidsovereenkomst, kan op ondernemingsvlak gekozen worden voor de toepassing van het andere regime mits toepassing van de volgende modaliteiten :
- Indien er een syndicale afvaardiging aanwezig is in de onderneming, wordt dit samen in een schriftelijk akkoord met de syndicale afvaardiging beslist tegen 1 december 2025;
- Is er geen syndicale afvaardiging, dan moet de werkgever, indien hij het andere regime wenst toe te passen, daartoe een beslissing nemen vóór 1 december 2025 en een bericht met deze beslissing aanplakken in de lokalen van de onderneming vóór 15 december 2025;
- De werkgever stelt Constructiv in kennis van het akkoord of de beslissing om het andere regime toe te passen, volgens de modaliteiten bepaald door het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv;
- Bij gebrek aan akkoord of beslissing om het andere regime toe te passen tegen de voormelde data, is het regime zoals bepaald in artikel 2 van deze collectieve arbeidsovereenkomst van toepassing.".
```

### pc124-rest-days-cao-binding-2026-03-05 p-c6c7fdb63a753135a21b9d90 (context by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 6. In artikel 5 van de voormelde collectieve arbeidsovereenkomst van 10 februari 2022, wordt een § 5 toegevoegd die als volgt luidt :
" § 5. Voor de toekenning van de vergoeding van de rustdagen in 2026 die verschillend zijn in het regime A en B bepaalt het beheerscomité, bedoeld in artikel 21 van de statuten van Constructiv, de toepassingsmodaliteiten voor de bijzondere gevallen, zoals bij wijziging van werkgever, en voor de uitzendkrachten.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-rest-days-cao-binding-2026-03-05 p-dd4a6679fe7e0795e1d0a49a (cited by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 7. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 5 maart 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-rest-days-cao-binding-2026-03-05 p-f9c76f696e1c979aa01c24ce (context by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-03-17&lg_txt=N&numac_search=2026200374 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 17 maart 2026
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

### pc124-rest-days-cao-binding-2026-03-05 p-19f2f7ead8f9f0179d7e85e1 (context by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 5. In de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 wordt een artikel 2/2 ingevoegd dat als volgt luidt :
"Art. 2/2. Wanneer voor de rustdagen voor 2026 het toepasselijke regime op ondernemingsvlak moet bepaald worden, gebeurt dit mits toepassing van de volgende modaliteiten :
- Indien er een syndicale afvaardiging aanwezig is in de onderneming, wordt dit samen in een schriftelijk akkoord met de syndicale afvaardiging beslist tegen 1 december 2025;
- Is er geen syndicale afvaardiging of bij gebrek aan akkoord met de syndicale afvaardiging, beslist de werkgever vóór 15 december 2025 en een bericht met deze beslissing wordt in de lokalen van de onderneming aangeplakt vóór de voormelde datum;
- De werkgever stelt Constructiv in kennis van het akkoord of de beslissing, volgens de modaliteiten bepaald door het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.".
```

### collective-agreements-act-1968 p-b10d7b922e4e22a2a1200b1c (cited by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 28. De in een paritair orgaan gesloten overeenkomst kan door de Koning algemeen verbindend worden verklaard op verzoek van het orgaan of van een daarin vertegenwoordigde organisatie.
```

### collective-agreements-act-1968 p-9fcc032c697a727b762ac196 (context by lk-b3476447-3ee5-414e-889f-2e1d11ea7fcf)

```text
Art. 29. Indien de Minister van oordeel is de algemeen verbindend verklaring niet aan de Koning te kunnen voorstellen, brengt hij de redenen daarvan ter kennis van het betrokken paritair orgaan.
```

### royal-decree-2007-12-27-gazette p-f3e8ae7df257f2ee2106c41a (context by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
Art. 3. Notre Vice-Premier Ministre et Ministre des Finances est Art. 3. Onze Vice-Eerste Minister en Minister van Financiën is belast
chargé de l’exécution du présent arrêté. met de uitvoering van dit besluit.
Donné à Bruxelles, le 20 décembre 2007. Gegeven te Brussel, 20 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
66272 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL SECURITE SOCIALE, SERVICE FEDERALE OVERHEIDSDIENST SOCIALE ZEKERHEID, FEDE-
PUBLIC FEDERAL FINANCES, SERVICE PUBLIC FEDERAL RALE OVERHEIDSDIENST FINANCIEN, FEDERALE OVER-
E M P L O I , TR A V A I L E T C O N C E R T A T I O N S O C I A L E HEIDSDIENST WERKGELEGENHEID, ARBEID EN SOCIAAL
ET SERVICE PUBLIC FEDERAL ECONOMIE, P.M.E., CLASSES OVERLEG EN FEDERALE OVERHEIDSDIENST ECONOMIE,
MOYENNES ET ENERGIE K.M.O., MIDDENSTAND EN ENERGIE
F. 2007 — 4948 [C − 2007/03609] N. 2007 — 4948 [C − 2007/03609]
27 DECEMBRE 2007. — Arrêté royal portant exécution des 27 DECEMBER 2007. — Koninklijk besluit tot uitvoering van de
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi inkomstenbelastingen 1992 en van artikel 30bis van de wet van
du 28 décembre 1944 concernant la sécurité sociale des travailleurs 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders
RAPPORT AU ROI VERSLAG AAN DE KONING
```

### royal-decree-2007-12-27-gazette p-9d2b77695488d488f2cfb44a (cited by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
Sire, Sire,
Le projet d’arrêté royal que nous avons l’honneur de soumettre à la Het ontwerp van koninklijk besluit dat wij ter ondertekening aan
signature de Votre Majesté a pour objectif de remplacer l’arrêté royal du Uwe Majesteit voorleggen heeft tot doel het koninklijk besluit van
26 décembre 1998 portant exécution des articles 400, 401, 403, 404 et 406 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du en 406 van het Wetboek van de inkomstenbelastingen 1992 en van
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la artikel 30bis van de wet van 27 juni 1969 tot herziening van de
sécurité sociale des travailleurs. besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders, te vervangen.
En effet, suite à l’arrêt de la Cour de justice des Communautés Ten gevolge van het arrest van het Hof van Justitie van Europese
européennes du 9 novembre 2006 les articles 400, 401, 403, 404 et 406 du Gemeenschappen van 9 november 2006 hebben de artikelen 400, 401,
Code des impôts sur les revenus 1992 et l’article 30bis de la loi du 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la van artikel 30bis van de wet van 27 juni 1969 tot herziening van de
sécurité sociale des travailleurs, ont subis d’importantes modifications besluitwet van 28 december 1944 betreffende de maatschappelijke
via la loi-programme du 27 avril 2007. zekerheid der arbeiders, belangrijke wijzigingen ondergaan via de
programmawet van 27 april 2007.
Le Gouvernement a soumis l’arrêt précité du 9 novembre 2006 aux De Regering heeft het voormeld arrest van 9 november 2006
partenaires sociaux réunis au sein de la Commission paritaire de la voorgelegd aan de sociale partners verenigd in het paritaire comité van
construction. de Bouw.
L’arrêt du 9 novembre 2006 de la Cour européenne de Justice stipulait Het arrest van het Europees Hof van Justitie van 9 november 2006
que le prélèvement et la responsabilité solidaire (fiscale) ne pouvaient stelde dat de inhouding en hoofdelijke aansprakelijkheid (fiscaal) niet
```

### royal-decree-2007-12-27-gazette p-f0966ae5a35d1dd467b49575 (cited by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
plus avoir de caractère : meer :
- automatique, - automatisch,
- préventif - preventief
- et général. - en algemeen mogen zijn.
En outre, il faut viser à une simplification et à une procédure Er dient ook te worden gestreefd naar een vereenvoudiging en een
d’enregistrement plus rapide et plus efficace. snellere en efficiëntere procedure van registratie.
Toute l’information doit être disponible par le biais d’une plate-forme Alle informatie moet beschikbaar zijn via een informaticaplatform
informatique avec des liens directs vers les bases de données nécessai- met rechtstreekse links naar de nodige gegevensbestanden.
res.
1. Principes de la Procédure d’enregistrement 1. Principes van de Registratieprocedure
- L’enregistrement est volontaire. - De registratie is vrijwillig
- L’enregistrement est d’application à tous les travaux en état - De registratie wordt van toepassing op alle werken in onroerende
immobilier et immobiliers par destination. La réglementation men- staat en onroerend door bestemming. In de reglementering wordt een
tionne une définition de cet élargissement (arrêté T.V.A. en ajoutant definitie van deze verruiming vermeld (BTW-besluit met toevoeging
d’autres activités). Il y a un enregistrement unique pour tous les van andere activiteiten). Er wordt één registratie verricht voor alle
travaux en état immobilier (et non plus les 28 catégories partielles). werken in onroerende staat (niet langer de 28 deelcategorieën).
- A termes la demande est simplifiée par une collecte unique des - Op termijn wordt de aanvraag vereenvoudigd door een unieke
données via un guichet d’entreprise. Ce guichet d’entreprise devra être gegevensinzameling via een ondernemingsloket. Dit ondernemingslo-
équipé d’une plate-forme informatique reliée à toutes les commissions ket dient uitgerust te zijn met een informaticaplatform dat in verbin-
d’enregistrement provinciales et à la commission d’enregistrement ding staat met alle provinciale registratiecommissies en de centrale
```

### royal-decree-2007-12-27-gazette p-85bfd24048374c8d682b2f56 (context by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
centrale pour que l’information puisse être consultée dans tous les sens. registratiecommissie zodat de informatie consulteerbaar is in alle
En ce qui concerne les entreprises étrangères, une ’déclaration’ est faite richtingen. Voor buitenlandse ondernemingen gebeurt via het onder-
via le guichet d’entreprise, conformément à la jurisprudence de la Cour nemingsloket een melding’ in overeenstemming met de rechtspraak
de justice. L’implication de la BCE et des guichets d’entreprise devant van het Hof van Justitie. De betrokkenheid van KBO en de onderne-
être évaluée en concertation avec les administrations compétentes. mingsloketten moet voor de uitwerking worden afgetoetst in samen-
spraak met de bevoegde administraties.
- Il est prévu, dans un premier temps, de continuer comme - Er wordt in een eerste fase bepaald om verder te gaan zoals nu het
actuellement. Les entreprises introduiront elles mêmes leur dossier geval is. De ondernemingen zullen hun dossiers zelf indienen bij de
auprès de la Commission compétente. Les guichets d’entreprises bevoegde commissie. De ondernemingsloketten zullen slechts tussen-
n’interviendront que lorsque la Banque-Carrefour des Entreprises komen wanneer de Kruispuntbank van Ondernemingen klaar zal zijn
sera prête et que les moyens informatiques nécessaires auront été en de noodzakelijke informaticamiddelen zullen zijn uitgewerkt, hetzij
développés, soit à partir 1er janvier 2009. vanaf 1 januari 2009.
2. Traitement de la demande d’enregistrement. 2. Behandeling van de aanvraag voor registratie.
Il s’agit ici, Sire, de vous exposer brièvement la procédure telle qu’elle Hierna wordt de procedure zoals ze zal bestaan wanneer alle
existera lorsque tous les moyens informatiques nécessaires auront été noodzakelijke informaticamiddelen zullen zijn uitgewerkt, voor U, Sire,
développés. in het kort uiteengezet.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66273
- La demande est envoyée (par voie électronique) via le guichet - De aanvraag wordt via het ondernemersloket (OL) (unieke
d’entreprise (GE) (collecte de données unique) à la commission gegevensinzameling) op (elektronische) wijze doorgestuurd naar de
d’enregistrement provinciale compétente (CEP) ou, pour les demandes bevoegde provinciale registratiecommissie (PRC) of, voor aanvragen
```

### royal-decree-2007-12-27-gazette p-519e4e20a2e6315a9192637c (context by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
prise commerciale ou artisanale, et la rémunération des guichets Ondernemingen als handels- of ambachtsonderneming, en de vergoe-
d’entreprises agréés, modifié par les arrêtés des 5 juin et 21 septem- ding van de erkende ondernemingsloketten, gewijzigd bij de besluiten
bre 2004 et 22 décembre 2005; van 5 juni en 21 september 2004 en 22 december 2005,
Vu l’arrêté royal du 19 juin 2003 portant sur les modalités d’accès à la Gelet op het Koninklijk besluit van 19 juni 2003 houdende de nadere
Banque-carrefour des entreprises; regelen voor de toegang tot de Kruispuntbank van Ondernemingen;
Vu les avis de l’Inspecteur des Finances, donnés les 9 mai et Gelet op de adviezen van de Inspecteur van Financiën gegeven op
22 novembre 2007; 9 mei en 22 november 2007;
Vu l’accord de Notre Ministre du Budget donné le 23 novembre 2007; Gelet op de akkoordbevinding van Onze Minister van Begroting van
23 november 2007;
Vu l’avis du Comité de gestion de l’Office national de Sécurité sociale, Gelet op het advies van het Beheerscomité van de Rijksdienst voor
donné le 27 avril 2007; Sociale Zekerheid, gegeven op 27 april 2007;
Vu l’avis du Conseil national du travail, donné le 17 juillet 2007; Gelet op het advies van de Nationale Arbeidsraad, gegeven op
17 juli 2007;
Vu l’avis 43.899/2 du Conseil d’Etat, donné le 12 décembre 2007, Gelet op advies 43.899/2 van de Raad van State, gegeven op
en application de l’article 84, § 1er, alinéa 1er, 2°, des lois coordonnées 12 december 2007, met toepassing van artikel 84, § 1, eerste lid, 2°, van
sur le Conseil d’Etat; de gecoördineerde wetten op de Raad van State;
Vu l’urgence motivée par la nécessité de faire entrer en vigueur à la Gelet op het verzoek om spoedbehandeling gemotiveerd door het feit
date prévue, soit le 1er janvier 2008, les nouvelles mesures d’exécution dat de nieuwe maatregelen tot uitvoering van artikelen 400 tot 408 van
des articles 400 à 408 du CIR/92 et 30bis de l’arrêté royal du het WIB/92 en 30bis van het koninklijk besluit van 28 november 1969
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant tot uitvoering van de wet van 27 juni 1969 tot herziening van de
```

### royal-decree-2007-12-27-gazette p-1c7f16d32d3806bef7ad35ec (cited by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des besluitwet van 28 december 1944 betreffende de maatschappelijke
travailleurs tels que modifiés par la loi-programme du 27 avril 2007 afin zekerheid der arbeiders zoals gewijzigd bij de programmawet van
de mettre lesdites dispositions en conformité avec l’arrêt rendu le 27 april 2007 op de voorziene datum, namelijk 1 januari 2008, in
9 novembre 2006 par la Cour de justice des Communautés européennes werking moeten treden om voormelde bepalingen in overeenstemming
(réf. : C-433/04); te brengen met het arrest dat het Hof van Justitie van de Europese
Gemeenschappen op 9 november 2006 heeft gewezen (ref. : C-433/04);
Qu’à défaut de mesures d’exécution nouvelles les articles 400 à 408 Dat, bij gebrek aan nieuwe uitvoeringsmaatregelen, artikelen 400
du CIR/92 et 30bis de l’arrêté royal précité du 28 novembre 1969 ne tot 408 van het WIB/92 en 30bis van voormeld koninklijk besluit van
seraient plus opérants, certaines mesures contenues dans l’arrêté 28 november 1969 niet meer uitvoerbaar zouden zijn aangezien het Hof
d’exécution du 26 décembre 1998 ayant été sanctionnées par la Cour de van Justitie bepaalde maatregelen in het uitvoeringsbesluit van 26 decem-
justice; ber 1998 heeft veroordeeld;
Qu’il n’est pas dans les intentions du gouvernement de supprimer Dat de regering niet de bedoeling heeft deze maatregelen tot
purement et simplement ces mesures visant à lutter contre la fraude bestrijding van fraude in de bouwsector zomaar in te trekken;
dans le secteur de la construction;
Que, tenant compte de la condamnation intervenue le 9 novem- Dat, rekening houdende met de veroordeling op 9 november 2006 en
bre 2006 et des délais nécessaires aux différentes administrations pour met de voor de verschillende administraties nodige termijnen om te
pouvoir disposer des applications informatiques permettant d’appli- kunnen beschikken over informatica-applicaties waarbij de reglemen-
quer la réglementation sans contrevenir à nouveau aux articles 49 CE tering kan worden toegepast zonder nieuwe overtreding van artike-
et 50 CE la loi-programme en préparation prévoit de, temporairement, len 49 EG en 50 EG, voorziet de programmawet in voorbereiding in de
suspendre les mesures fiscales obligeant les commettants et entrepre- tijdelijke opschorting van de fiscale maatregelen waarbij de opdracht-
```

### royal-decree-2007-12-27-gazette p-bfdb6a02625dc0f8e2a21399 (context by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
neurs à effectuer des retenues sur factures à défaut de quoi leur gevers en aannemers verplicht zijn inhoudingen op facturen te doen,
responsabilité solidaire peut être mise en cause. Les textes en question zonder dewelke ze hoofdelijk aansprakelijk kunnen worden gesteld.
ne seront applicables que lorsque le SPF Finances sera dans la capacité Bedoelde teksten zullen slechts van toepassing zijn wanneer de FOD
de faire la publicité des dettes de ses débiteurs dans le respect de la loi Financiën de schulden van zijn schuldenaars zal kunnen bekendmaken
du 8 décembre 1992 relative à la protection de la vie privée à l’égard des mits naleving van de wet van 8 december 1992 tot bescherming van de
traitements de données à caractère personnel. Cette suspension n’entrant persoonlijke levenssfeer ten opzichte van de verwerking van persoons-
pas dans les mesures transitoires que le Roi peut prendre en application gegevens. Deze opschorting maakt geen deel uit van de overgangs-
de l’article 146 de la loi-programme du 27 avril 2007; maatregelen die de Koning bij toepassing van artikel 146 van de
programmawet van 27 april 2007 kan nemen;
Sur la proposition de Notre Vice-Premier Ministre et Ministre des Op de voordracht van Onze Vice-Eerste Minister en Minister van
Finances, de Notre Ministre de l’Economie et des Indépendants, de Financiën, Onze Minister van Economie en Zelfstandigen, Onze
Notre Ministre des Affaires sociales et de Notre Ministre de l’Emploi, Minister van Sociale Zaken en Onze Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
CHAPITRE I . — Champ d’application HOOFDSTUK I. — Werkingssfeer
er
```

### withholding-registration-royal-decree-2012-08-03 p-c04ea9a9b142e80d51723b61 (context by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
Tekst
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-01ccaee2-8800-4514-92e7-5422b6920a2f)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### royal-decree-2014-02-11 p-2130576541cb7e05585bb59a (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het ontwerp van koninklijk besluit dat wij ter ondertekening aan Uwe Majesteit voorleggen strekt ertoe uitvoering te geven aan sommige bepalingen van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, met betrekking tot de registratie van de aanwezigheden op bouwplaatsen.
```

### royal-decree-2014-02-11 p-0aafb2282a5138a52bd43987 (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Artikel 31ter van de wet bepaalt hoe de registratie moet gebeuren, ofwel op de bouwplaats door middel van een elektronisch aanwezigheidsregistratiesysteem, ofwel via een andere automatische registratiewijze die met name een registratie op afstand of een voorafgaande registratie mogelijk maakt.
Het bepaalt wat moet worden verstaan onder elektronisch aanwezigheidsregistratiesysteem en omschrijft de gegevens die in de gegevensbank moeten worden opgenomen.
U wordt gemachtigd de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden, vast te stellen, met name :
De kenmerken van het registratiesysteem die worden bepaald in artikel 1 tot 3 van dit besluit.
Wat de in artikel 1 bedoelde veiligheidsstandaarden betreft, wijst de Commissie voor de bescherming van de persoonlijke levenssfeer ter zake op door haar uitgebrachte "referentiemaatregelen voor de beveiliging van elke verwerking van persoonsgegevens". Zij wijst eveneens op de "minimale beveiligingsnormen", vastgelegd door het Algemeen Coördinatiecomité van de Kruispuntbank voor de Sociale Zekerheid en goedgekeurd door het Sectoraal comité van de Sociale Zekerheid en van de Gezondheid. Deze minimale beveiligingsnormen zijn in casu eveneens van toepassing, aangezien het hier sociale gegevens van persoonlijke aard betreft zoals bedoeld in artikel 2, eerste lid, 6°, van de KSZ-wet (zie artikel 31ter, § 2, tweede lid welzijnswet).
Gezien de Rijksdienst voor Sociale Zekerheid, de verwerker van de aanwezigheidsgegevens, een instelling van sociale zekerheid is, is in haar schoot trouwens een veiligheidsconsulent werkzaam die instaat voor de veiligheid van de persoonsgegevens die door de Rijksdienst worden verwerkt of uitgewisseld en wiens identiteit bekend is bij de Kruispuntbank van de Sociale Zekerheid en het Sectoraal Comité van de Sociale Zekerheid en van de Gezondheid (artikel 24 KSZ-wet).
De nadere regels voor het bijhouden van het systeem die worden bepaald in artikel 4 tot 6 van dit besluit.
Om te antwoorden op de vraag van de privacycommissie in punt 36 van haar advies van 2 oktober 2013, is de termijn van 7 jaar, de verjaringstermijn waarnaar artikel 42, vierde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, verwijst, namelijk de ingeval van fraude toepasselijke termijn.
De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk. Die inlichtingen worden omschreven in artikel 7 van dit besluit.
Hetzelfde artikel 31ter van de wet van 4 augustus 1996 verzoekt U de gelijkwaardige waarborgen vast te stellen waaraan de registratie buiten de bouwplaats ten minste moet beantwoorden. Die waarborgen worden bepaald in artikel 9 tot 11 van dit besluit.
```

### royal-decree-2014-02-11 p-30da703a363dee6b2ef88c77 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Artikel 31quinquies machtigt U ook tot het bepalen van de maatregelen die elke aannemer of onderaannemer die een beroep doet op een onderaannemer moet nemen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert et ze naar de gegevensbank doorstuurt. Dit is het voorwerp van artikel 12 tot 14 van dit besluit.
```

### nar-advice-2465-attendance-registration p-1422dd4959fab051851e46f3 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij
de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012
tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of
mobiele bouwplaatsen.
De twee ter advies voorgelegde ontwerpteksten willen uitvoering geven aan het fe-
deraal regeerakkoord 2025-2029, dat voorziet in de invoering van een verplichte re-
gistratie bij het verlaten van de bouwplaats, om sociale dumping tegen te gaan en de
veiligheid op bouwplaatsen te verhogen.
Er is ook en soortgelijke maatregel van kracht voor de schoonmaak- en verhuissec-
tor.
2 Standpunt van de Raad
De Nationale Arbeidsraad heeft het voorontwerp van wet en het ontwerp van konink-
lijk besluit die hem ter advies zijn voorgelegd, met bijzondere aandacht bestudeerd.
Tijdens zijn werkzaamheden kon hij rekenen op de medewerking van de vertegen-
woordigers van de beleidscel van de minister belast met Sociale Fraudebestrijding
en van de RSZ, die hij wenst te bedanken.
2.1 Beschrijving van de maatregel
2.1.1 Invoering van een registratieplicht bij het verlaten van de bouwplaats in de Welzijns-
wet
De Raad stelt vast dat afdeling 4 van hoofdstuk V – Bijzondere bepalingen betref-
```

### nar-advice-2465-attendance-registration p-0cd5d89b427aa9ac3351b9ae (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
fende tijdelijke of mobiele bouwplaatsen van de wet van 4 augustus 1996 betreffende
het welzijn van de werknemers bij de uitvoering van hun werk (hierna: "wet van 4
augustus 1996") gewijd is aan het aanwezigheidsregistratiesysteem.
In concreto bepaalt artikel 31ter van de wet van 4 augustus 1996 dat de aanwezig-
heidsregistratie moet gebeuren hetzij op de bouwplaats door middel van een elektro-
nisch aanwezigheidsregistratiesysteem, hetzij door middel van een andere automa-
tische registratiewijze die met name een voorafgaande registratie mogelijk maakt.
Advies nr. 2.465 2
De Raad stelt vast dat het systeem voor aanwezigheidsregistratie op tijdelijke of mo-
biele bouwplaatsen (check-IN), dat sinds 2014 van toepassing is, verloopt via een
onlinedienst met de naam "Checkinatwork".
Hij wijst er hierbij op dat de geplande hervorming tot doel heeft dat systeem uit te
breiden tot de verplichte registratie bij het verlaten van de bouwplaats (check-OUT)
en stelt vast dat het voorontwerp van wet de artikelen 31ter tot 31septies van de wet
van 4 augustus 1996 aanpast om een verplichte registratie bij het verlaten van een
tijdelijke of mobiele bouwplaats in het aanwezigheidsregistratiesysteem op te nemen.
De Raad stelt in dit verband vast dat artikel x van het voorontwerp van wet artikel
31ter, § 2, van de wet van 4 augustus 1996, dat betrekking heeft op de gegevens die
in het registratiesysteem moeten worden opgenomen, aanpast. Hij merkt op dat arti-
kel 31ter, § 2, eerste lid, 6°, dat betrekking heeft op het tijdstip van de registratie,
```

### nar-advice-2465-attendance-registration p-8945046442ec80d69e8d90cc (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
wordt vervangen door "het tijdstip van de registratie van elke aankomst op de tijdelijke
of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats".
Hij merkt ook op dat artikel x+3 van het voorontwerp van wet artikel 31sexies, § 1,
van diezelfde wet aanpast, dat voorziet in de verplichting voor elke persoon die zich
aanbiedt op een tijdelijke of mobiele bouwplaats, om onmiddellijk zijn aanwezigheid
op de bouwplaats te registreren. Met de hervorming zou de registratieplicht moeten
worden nageleefd bij elke aankomst op en bij elk vertrek van de bouwplaats.
De Raad maakt bovendien uit de toelichtingen van de vertegenwoordiger van de mi-
nister belast met Sociale Fraudebestrijding op dat de aanwezigheidsregistratie in
realtime moet gebeuren, zowel bij de check-IN als bij de check-OUT.
Uit die toelichtingen blijkt ook dat de nieuwe maatregel een aanwezigheidsregistra-
tiesysteem is, en in geen geval een arbeidstijdregistratiesysteem.
Verder werd gepreciseerd dat de maatregel geen wijzigingen aanbrengt aan het toe-
passingsgebied van de aanwezigheidsregistratie. Hij wijzigt evenmin de voor het re-
gistratiesysteem vereiste drempel van 500.000 euro exclusief btw voor werken in on-
roerende staat.
Volgens de hierboven vermelde toelichtingen zou de nieuwe maatregel bovendien
technologisch neutraal moeten zijn en tot een administratieve vereenvoudiging moe-
ten leiden.
De Raad werd er ook op gewezen dat de nieuwe regel het mogelijk zou moeten ma-
```

### nar-advice-2465-attendance-registration p-1f4a58d40d77313b6530b667 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
ken een verband te leggen met de 183-dagenregel, volgens welke beroepsinkomsten
worden belast in het land van verblijf van de betrokken werknemer, op voorwaarde
dat hij minder dan 183 dagen in het land van tewerkstelling verblijft.
Advies nr. 2.465 3
Hij merkt bovendien op dat de hervorming uiterlijk op 1 januari 2027 in werking treedt.
2.1.2 Afschaffing van de voorafgaande registratie
De Raad stelt vast dat de aanwezigheidsregistratie ook kan gebeuren door middel
van een voorafgaande registratie.
```

### nar-advice-2465-attendance-registration p-b9aa19ddf939783e8d85abfa (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Artikel 4 van het koninklijk besluit van 11 februari 20141 bepaalt immers het volgende:
"De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die
op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaats-
vindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4
augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitge-
maakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in
die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats be-
treedt."
De Raad stelt in dit verband vast dat artikel 1 van het ter advies voorgelegde ontwerp
van koninklijk besluit artikel 4 van het koninklijk besluit van 11 februari 2014 aanpast
door de mogelijkheid van een anticipatieve registratie van de aanwezigheid uit de
regelgeving te schrappen.
```

### nar-advice-2465-attendance-registration p-9a3725d80fd54c835bfa2c88 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Artikel 4 van het ontwerp van koninklijk besluit schrapt die mogelijkheid ook uit arti-
kel 9 van het koninklijk besluit van 11 februari 2014. Artikel 10 van het koninklijk be-
sluit van 11 februari 2014, dat betrekking heeft op het begrip "anticipatieve registra-
tie", wordt opgeheven door artikel 5 van het ontwerp van koninklijk besluit.
De Raad merkt ook op dat de inwerkingtreding van het ontwerp van koninklijk besluit
uiterlijk op 1 januari 2027 is vastgesteld.
2.1.3 Wijziging van het Sociaal Strafwetboek
De Raad stelt vast dat niet-naleving van de registratieplicht op tijdelijke of mobiele
bouwplaatsen kan worden bestraft met een sanctie zoals bedoeld in artikel 132/1 van
het Sociaal Strafwetboek.
1 Koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3,
eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de
wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie
van aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Advies nr. 2.465 4
```

### beswic-check-out-at-work-2026-10-09 p-2dba88609328825894a05e79 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Van Check In at Work naar Check Out at Work
De wettelijke basis van de verplichte aanwezigheidsregistratie werd gelegd door de wet van 8 december 2013, die de bepalingen inzake elektronische aanwezigheidsregistratie invoegde in de welzijnswet van 4 augustus 1996. De praktische modaliteiten werden vervolgens vastgelegd in het Koninklijk besluit van 11 februari 2014 tot uitvoering van de betrokken artikelen van de welzijnswet. Hierdoor werd de elektronische registratie verplicht voor personen die werkzaamheden uitvoeren op bepaalde tijdelijke of mobiele bouwplaatsen.
Van 1 april 2014 tot en met 29 februari 2016 was dit verplicht vanaf een totale werfwaarde van 800.000 euro. Vanaf 1 maart 2016 werd dit verlaagd naar 500.000 euro.
```

### beswic-check-out-at-work-2026-10-09 p-b278fda4a3de262f73aafe01 (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Programmawet van 30 mei 2026 en uitvoeringsbesluit
Met de Programmawet van 30 mei 2026 heeft de federale wetgever het systeem grondig hervormd. Titel 6, hoofdstuk 1, artikelen 124 tot 131 van deze wet voeren een verplichte IN- én OUT-registratie in voor werken in onroerende staat. Hierdoor wordt niet alleen geregistreerd wanneer iemand een werf betreedt, maar ook wanneer die persoon de werf verlaat. Met deze artikelen worden de welzijnswet en het Sociaal Strafwetboek aangepast.
Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats. De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft. Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is.
De nieuwe wettelijke bepalingen werden verder uitgewerkt in het Koninklijk besluit van 16 september 2026. Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie. Het besluit zorgt er onder meer voor dat de terminologie van de regelgeving wordt afgestemd op de wijzigingen uit de Programmawet en operationaliseert de nieuwe verplichting tot registratie bij het verlaten van de bouwplaats.
De maatregel past binnen het bredere federale beleid inzake de bestrijding van sociale fraude en moet tegelijk bijdragen tot een betere kennis van wie zich op elk moment op een bouwplaats bevindt, wat ook vanuit het oogpunt van veiligheid en noodsituaties een belangrijke meerwaarde biedt.
```

### beswic-check-out-at-work-2026-10-09 p-04779ecbd71dc9f6868c6033 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Meer informatie
Meer uitleg over de applicatie is beschikbaar op de portaalsite van de Federale Overheidsdienst Sociale Zekerheid:
voor de burger:
Checkinatwork (werken in onroerende staat),
Check In and Out at Work (schoonmaak);
voor de werkgever:
checkinatwork,
Check In and Out at Work.
Het advies van de Nationale Arbeidsraad (NAR) hierover kwam aan bod in volgend artikel: Bouwsector: adviezen rond asbest (HRPBW) en de aanwezigheidsregistratie voor werken in onroerende staat (NAR).
Op 2 juni 2026 gaf de Hoge Raad voor Preventie en Bescherming op het Werk (HRPBW) volgend advies: Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen (PDF, 223 KB).
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e13d5c7e2ad47ec29a7c9659 (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Checkinatwork
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd, lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### royal-decree-2014-02-11 p-9fb7cf3eb66de4358913f285 (cited by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 18. Afdeling 4 van hoofdstuk 2 van Titel V van de programmawet van 23 december 2009 en dit besluit treden in werking op 1 april 2014.
De artikelen 11 en 12 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaats treden in werking op 1 oktober 2014.
```

### royal-decree-2014-02-11 p-9342c090af67c0d91705f7d1 (context by lk-1c2f746c-6179-489c-ad7e-5c066a231edd)

```text
Art. 19. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (context by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### royal-decree-38-1967 p-c60dc189dfb88b64912cfc3d (context by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
Art. 13quater.
<Opgeheven bij W 2013-11-22/07, art. 8, 062; Inwerkingtreding : 01-01-2015>
(D. Gemeenschappelijke bepalingen.) <ingevoegd bij W 2007-12-21/32, art. 9; Inwerkingtreding : 01-01-2008>
```

### royal-decree-38-1967 p-c52c3e95f94f083526d91b76 (cited by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
Art. 14.§ 1. (De inkomstenbedragen (vermeld [1 in de artikelen 11, 12, 13 en 13bis]1) [2 en het bedrag van
25,01 euro vermeld in artikel 12, § 1bis]2 zijn gebonden aan het indexcijfer der consumptieprijzen 142,75. Met
het oog op het innen der bijdragen voor een bepaald jaar, worden zij vermenigvuldigd met een breuk, die in het
begin van elk jaar door de Koning wordt vastgesteld. De noemer van deze breuk is 142,75; de teller geeft het
gemiddelde aan van de vermoede indexcijfers der consumptieprijzen (basis 1971 = 100) voor het betrokken
jaar.) <W 1994-03-30/31, art. 117, 025; Inwerkingtreding : 01-01-1994> <W 2007-12-21/32, art. 10, 050;
Inwerkingtreding : 01-01-2008>
```

### royal-decree-38-1967 p-1840598dd2c9adf71bd16672 (context by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
§ 2. [1 ...]1.
```

### rsvz-withholding p-3affbc604c201fc2c9a6870d (context by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
Om welke activiteiten gaat het?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt in de bouw- en schoonmaaksector ("werken in onroerende staat"). Wegens praktische redenen werd een niet-exhaustieve lijst met 28 activiteiten opgesteld die onder het toepassingsgebied van het artikel 30bis, §1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) vallen.
Het gaat om dezelfde activiteiten als deze die onder het toepassingsgebied van de inschrijvingsverplichting voor werkende vennoten en helpers bij de Kruispuntbank van Ondernemingen vallen.
Bekijk de lijst met de activiteiten die onder het toepassingsgebied vallen
```

### rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd (cited by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
Wat verstaat men onder sociale schulden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen?
De volgende bedragen worden beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De opeisbare sociale bijdragen als zelfstandige (in hoofdsom en de aanhorigheden) alsook de administratieve geldboeten wegens niet-naleving van de inschrijvingsverplichting van de werkende vennoten en helpers in de KBO en de niet-naleving van de inhoudingsplicht. De administratieve geldboeten voor laattijdige en fictieve aansluiting en de eventueel gemaakte kosten zullen worden opgenomen in een latere fase.
De bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke (rechtspersonen zijn samen met hun vennoten of mandatarissen hoofdelijk gehouden tot de betaling van de bijdragen en administratieve geldboeten die laatstgenoemden verschuldigd zijn; dit geldt ook voor de zelfstandige, met betrekking tot de door zijn helper verschuldigde bijdragen en administratieve geldboeten).
De jaarlijkse forfaitaire bijdrage evenals de aanhorigheden die de vennootschap verschuldigd is.
Volgende bedragen worden niet beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De bedragen bedoeld hierboven voor zover de som van deze bedragen niet meer bedraagt dan een jaarlijks geïndexeerde drempelwaarde (vastgelegd op 2.647,00 euro voor het referentiejaar 2026). De invoering van de inhoudingsplicht zal gefaseerd verlopen in functie van het bedrag van de samengevoegde sociale schuld, te beginnen met de grootste samengevoegde sociale schulden.
De bedragen bedoeld hierboven waarvan de betalingstermijn nog niet vervallen is.
De bedragen bedoeld hierboven die het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het socialeverzekeringsfonds of bij de gerechtsdeurwaarder.
Opgelet! De sociale schulden blijven in principe verschuldigd en opeisbaar door je socialeverzekeringsfonds als hun vervaldag overschreden is, zelfs al zouden deze schulden niet in rekening gebracht worden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen.
```

### rsvz-withholding p-afb09957dc88331aaa99ce81 (context by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
Ik ben opdrachtgever
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### fps-employment-posting-sheet-pc124-en p-e2eec1abb943ba98d0b5dc51 (cited by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 2. Is amended by CLA 59961
indexed wage supplement 0.8060 EUR ( 10/ 2026)
2.2.9.1 Working conditions
```

### fps-employment-posting-sheet-pc124-en p-978a8636a5bbd65fa3ba785a (cited by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 2. For work within the confines of petrochemical installations in operation, an indexed wage
supplement shall be paid. This wage supplement is fixed per 1 October 2001 at 0.466 EUR per hour.
```

### fps-employment-posting-sheet-pc124-en p-c4d553fb5bbca9df40fa5cb1 (cited by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 3. This additional salary is only granted for the time spent on work performed on the places
concerned.
2.2.9.2 Entry into force
Art.4. This CLA comes into effect on 1 April 1990 and is concluded for an indefinite period.
3 Reimbursement of Travel, Board and Lodging
expenses
As from 30 July 2020, the allowances will have to be paid to posted workers only under the conditions
mentioned in Article 5, paragraph 1, subparagraph 2, of the Act of 5 March 2002 concerning the
working, remuneration and employment conditions in case of posting of workers in Belgium and the
monitoring thereof. In other words, they will only have to be paid when the posted workers have to
move to or from their usual workplace in Belgium, or when they are temporarily sent by their employer
from that workplace to another workplace).
On the other hand, they may not apply to travel between the country of origin and the workplace in
Belgium.
3.1 Boarding and housing costs
CLA of 12 June 2014 (123026) (R.D.21/04/2015 - B.O.G. 08/05/2015)
indexed housing allowance: EURO 16.95 (10/2026)
indexed boarding reimbursement: EURO 35.48 (10/ 2026)
3.1.1 Boarding and housing
```

### fps-employment-posting-sheet-pc124-en p-251ed14753465ac73626eff0 (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 4. When the blue collar worker is employed on a building site that is far away from his place of
residence and returning home daily is impossible, the employer shall provide him proper boarding and
housing.
```

### fps-employment-posting-sheet-pc124-en p-fa9b2c03d4f202f9baf36b5f (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 11. A meal allowance of EUROS 6,00 is paid each time the working time combined with the
availability time exceeds 9 hours, rest periods not included.
An additional meal allowance of EUROS 3,25 shall be paid, if the working time combined with the
availability time exceeds 11 hours.
2.2.8.5 Final dispositions
Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period
JC 124 22
Latest modification: 13/10/2026
2.2.9 Supplement for work within the confines of petrochemical companies in
operation
CLA of 10 May 1990 (25432) (R.D.04/12/1990 – B.OG.29/01/1991)
amended by the CLA of 25 October 2001 (59961) (R.D.22/03/2006 - B.O.G.25/04/2006)
```

### fps-employment-posting-sheet-pc124-fr p-35fa68168764e509ddb298c8 (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 11. Une indemnité de repas d'un montant de 6,00 EUR est accordée lorsque le temps de travail
cumulé au temps de disponibilité dépasse 9 heures par jour, non compris les temps de repos.
Une indemnité complémentaire de repas d'un montant de 3,25 EUR est accordée lorsque le temps de
travail cumulé au temps de disponibilité dépasse 11 heures par jour
2.2.8.4.1 Dispositions finales
```

### fps-employment-posting-sheet-pc124-fr p-46edb5fdbc618119ecec5899 (cited by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 17. La présente convention est conclue pour une durée indéterminée. Elle entre en vigueur le 1er
juillet 2006.
2.2.9 Supplément de salaire pour des travaux dans l'enceinte des entreprises
pétrochimiques en activité
CCT du 10 mai 1990 (25432) (A.R. 04/12/1990 – M.B. 29/01/1991)
modifiée par la CCT du 25 octobre 2001 (59961) (A.R.22/03/2006 - M.B. 25/04/2006)
art.2 est modifié par la CCT 59961
supplément de salaire indexé 0,8060 EUR (10/2026)
2.2.9.1 Conditions de travail
```

### fps-employment-posting-sheet-pc124-fr p-060602cb8fcad148b6500333 (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 2. Pour des travaux dans l'enceinte des entreprises pétrochimiques en activité, un supplément de
salaire indexé est octroyé. Au 1er octobre 2001, ce supplément de salaire est fixé à 0,466 EUR de
l'heure.
```

### fps-employment-posting-sheet-pc124-fr p-a51072880fcf1d19696f7960 (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 3. Ce supplément de salaire n’est octroyé que pour le temps consacré aux travaux exécutés sur
les lieux concernés.
2.2.9.2 Entrée en vigueur
```

### fps-employment-posting-sheet-pc124-fr p-ac99cfdccdfe9ea8d0499e3b (cited by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 4. Cette CCT entre en vigueur le 1er avril 1990 et est conclue pour une durée indéterminée.
3 Remboursement des dépenses de Voyage, de
Logement et de Nourriture
A partir du 30 juillet 2020, les indemnités devront être payées aux travailleurs détachés uniquement
dans les conditions mentionnées par l’article 5, paragraphe 1 er, alinéa 2, de la loi du 5 mars 2002
concernant les conditions de travail, de rémunération et d’emploi en cas de détachement de
travailleurs en Belgique et le respect de celles-ci. Autrement dit, elles ne devront être payées
que lorsque les travailleurs détachés doivent se déplacer vers ou depuis leur lieu de travail habituel en
CP 124 24
Dernière adaptation: 13/10/2026
Belgique, ou lorsqu’ils sont temporairement envoyés par leur employeur de ce lieu de travail vers un
autre lieu de travail).
Elles ne pourront par contre pas s’appliquer aux déplacements effectués entre le pays d’origine et le
lieu de travail en Belgique.
3.1 Nourriture et logement
CCT du 12 juin 2014 (123026) (A.R. 21/04/2015 - M.B. 08/05/2015)
Indemnité de logement indexée : 16,95 EUR (10/2026)
Indemnité de nourriture indexée: 35,48 EUR (10/2026)
3.1.1 Logement et nourriture
```

### fps-employment-posting-sheet-pc124-fr p-b34c658e79da1f0b87cb66b1 (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il
ne peut rentrer journellement chez lui, l'employeur est tenu de lui fournir un logis et une nourriture
convenables
```

### pc124-minimum-wages-2026 p-725db387d7dcc078637b1cec (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
NL
FR
Andere informatie en diensten van de overheid: www.belgium.be
Databank minimumlonen
Info
Bevoegdheidsgebied
CAO Zoeken
Detachering
Contact
```

### pc124-minimum-wages-2026 p-f05d945692af1c368dbca72d (cited by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Paritair Comité 1240000: BOUWBEDRIJF
afdrukken
Inwerkingtreding 01/10/2026 Toon historiek Paritair Comité.
( Laatst bewerkt: 08/10/2026 )
Indexatie met 0,834833% in 10/2026.
In geval van indexatie in toepassing van de sectorale CAO’s worden enkel de minimumlonen geïndexeerd.
Afschaffing specifiek studentenbarema op 1/2024. Het minimumloon voor studenten wordt vastgesteld op basis van het uurloon van cat.I. De indexatie van de loontoeslag voor gepresteerde uren binnen de sector van de petrochemische bedrijven, van de huisvestings- en voedingskostenvergoeding.
Voor de ondernemingen waar de betalingsperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onderstaande minimumlonen gelden voor arbeiders tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. Voor arbeiders onderworpen aan de deeltijdse leerplicht gelden andere bepalingen.
De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld (met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken), en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld.
```

### pc124-minimum-wages-2026 p-535ece6e007827b015d42115 (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
Inhoudstafel
1. LONEN : MEERDERJARIGEN
2. LONEN : JONGEREN ONDERWORPEN AAN DE DEELTIJDSE LEERPLICHT
4. LONEN : PREMIES
5. LONEN : VERGOEDINGEN KOST EN HUISVESTING
6. LONEN : Studenten
```

### pc124-minimum-wages-2026 p-3a1bd92628469743c83d640c (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
2. LONEN : JONGEREN ONDERWORPEN AAN DE DEELTIJDSE LEERPLICHT
De lonen zijn een % van cat. I.
Leeftijd
15 54% 10,123
15,5 59% 11,061
16 64% 11,998
16,5 74% 13,873
17 84% 15,747
17,5 94% 17,622
18 100% 18,747
↑ Top
```

### pc124-minimum-wages-2026 p-0d2ec75b4d72e165804491af (cited by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
4. LONEN : PREMIES
Categorie
Loontoeslag voor gepresteerde uren binnen de omheining van petrochemische bedrijven (per uur) 0,806
↑ Top
```

### pc124-minimum-wages-2026 p-df83450e35479e764bf6ae6f (context by lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16)

```text
5. LONEN : VERGOEDINGEN KOST EN HUISVESTING
Categorie
Huisvestingsvergoeding (per dag) 16,9503
Kostvergoeding (per dag) 35,4838
↑ Top
```

### chamber-doc-53-3053-001 p-7d400e28cd846aa34c2305f2 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
VB : Vlaams Belang
cdH : centre démocrate Humaniste
FDF : Fédéralistes Démocrates Francophones
LDD : Lijst Dedecker
MLD : Mouvement pour la Liberté et la Démocratie
INDEP-ONAFH : Indépendant-Onafhankelijk
Abréviations dans la numérotation des publications: Afkortingen bij de nummering van de publicaties:
e
DOC 53 0000/000: Document parlementaire de la 53 législature, suivi DOC 53 0000/000: Parlementair document van de 53e zittingsperiode +
du n° de base et du n° consécutif basisnummer en volgnummer
QRVA: Questions et Réponses écrites QRVA: Schriftelijke Vragen en Antwoorden
CRIV: Version Provisoire du Compte Rendu intégral (cou- CRIV: Voorlopige versie van het Integraal Verslag (groene
verture verte) kaft)
CRABV: Compte Rendu Analytique (couverture bleue) CRABV: Beknopt Verslag (blauwe kaft)
CRIV: Compte Rendu Intégral, avec, à gauche, le compte CRIV: Integraal Verslag, met links het deﬁnitieve integraal verslag
rendu intégral et, à droite, le compte rendu analy- en rechts het vertaald beknopt verslag van de toespraken
tique traduit des interventions (avec les annexes) (met de bijlagen)
(PLEN: couverture blanche; COM: couverture sau- (PLEN: witte kaft; COM: zalmkleurige kaft)
mon)
PLEN: Séance plénière PLEN: Plenum
```

### chamber-doc-53-3053-001 p-b7572f537ea41a4a3ef9f995 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
COM: Réunion de commission COM: Commissievergadering
MOT: Motions déposées en conclusion d’interpellations MOT: Moties tot besluit van interpellaties (beigekleurig
(papier beige) papier)
Publications ofﬁcielles éditées par la Chambre des représentants Ofﬁciële publicaties, uitgegeven door de Kamer van volksvertegenwoordigers
Commandes: Bestellingen:
Place de la Nation 2 Natieplein 2
1008 Bruxelles 1008 Brussel
Tél. : 02/ 549 81 60 Tel. : 02/ 549 81 60
Fax : 02/549 82 74 Fax : 02/549 82 74
www.lachambre.be www.dekamer.be
courriel : publications@lachambre.be e-mail : publicaties@dekamer.be
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 3
RÉSUMÉ SAMENVATTING
Le projet de loi déposé a deux objectifs. Het voorliggend wetsont werp heef t t wee
doelstellingen.
1. Le présent projet de loi a pour objectif de simplifi er 1. Dit ontwerp van wet heeft tot doel de verschil-
et d’harmoniser les différentes déclarations qui doivent lende aangiftes die in toepassing van verschillende
être effectuées en vertu de différentes législations wetgevingen (sociale zekerheid, BTW en welzijn op
(sécurité sociale, TVA et bien-être au travail), auprès het werk), bij verschillende instanties (RSZ, Algemene
```

### chamber-doc-53-3053-001 p-2624dbdeef7e7f6b5b70c25d (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
d’instances différentes (l’ONSS, la Direction générale Directie Toezicht welzijn op het werk van de FOD
Contrôle du bien-être au travail du SPF Emploi, Travail Werkgelegenheid, Arbeid en Sociaal overleg, …) moe-
et Concertation sociale, …). ten gebeuren te harmoniseren en te vereenvoudigen.
Ces déclarations seront dorénavant faites via Deze aangiftes zullen voortaan gebeuren via de
l’application informatique qui est mise à disposition informatica-applicatie die wordt ter beschikking ge-
par l’ONSS. steld door de RSZ.
À cet effet, un certain nombre de modifi cations sont Hiertoe worden een aantal wijzigingen aange-
apportées dans plusieurs lois. bracht in meerdere wetten.
Une adaptation de l ’article 30bis, § 1er de la Een aanpassing van artikel 30bis, § 1 van de wet
loi du 27 juin 1969 révisant l’arrêté-loi du 28 dé- van 27 juni 1969 tot herziening van de besluitwet van
cembre 1944 concernant la sécurité sociale des tra- 28 december 1944 betreffende de maatschappelijke
vailleurs permet de réunir sous un même dénominateur zekerheid der arbeiders, maakt het mogelijk de ver-
les différents cas requérant une déclaration. D’une schillende gevallen waarin een aangifte moet gebeu-
part, il s’agit des travaux mentionnés à l’article 20, § 2, ren onder één noemer te brengen. Enerzijds gaat het
de l’arrêté royal n° 1 du 29 décembre 1992 relatif aux om de werken die zijn vermeld in artikel 20, § 2, van
mesures tendant à assurer le paiement de la taxe sur het koninklijk besluit nr. 1 van 29 december 1992 met
la valeur ajoutée, qui comprennent également tous les betrekking tot de regeling voor de voldoening van de
travaux qui, en application de la loi du 4 août 1996 sur belasting over de toegevoegde waarde, die ook alle
le bien-être des travailleurs, sont considérés comme werken omvatten die in toepassing van de welzijnswet
des chantiers temporaires ou mobiles. D’autres part, werknemers van 4 augustus 1996 worden beschouwd
```

### chamber-doc-53-3053-001 p-89da4db7a0f16d4de349b084 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
il s’agit également de certains autres travaux, tels que als tijdelijke of mobiele bouwplaatsen. Anderzijds
la manipulation d’agents biologiques, qui doivent être gaat het ook om een aantal andere werken, zoals
déclarés en vue de la protection de la sécurité et de werken met biologische agentia, die moeten aange-
la santé des travailleurs. geven worden met het oog op de bescherming van
de veiligheid en de gezondheid van de werknemers.
Les dispositions de la loi du 4 août 1996 sur le bien- De bepalingen van de welzijnswet werknemers van
être des travailleurs y sont alignées en regroupant 4 augustus 1996 worden hierop afgestemd, door alle
toutes les déclarations dans un seul chapitre et en aangiftes in één hoofdstuk samen te brengen en te
renvoyant à l’article 30bis précité. verwijzen naar het voormelde artikel 30bis.
Des mesures d’exécution devront être prises par Er zullen uitvoeringsmaatregelen moeten worden
arrêté royal. genomen bij koninklijk besluit.
2. Ce projet a, de plus, pour objectif d’introduire un 2. Dit ontwerp heeft bovendien tot doel een elek-
système électronique d’enregistrement de personnes tronisch systeem voor de registratie van personen die
qui sont présentes sur les chantiers temporaires aanwezig zijn op tijdelijke of mobiele bouwplaatsen
ou mobiles. in te voeren.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
4 DOC 53 3053/001
Un pareil système d’enregistrement électronique Een dergelijk systeem van elektronische registratie
des présences a déjà été inséré par la loi du 27 dé- van aanwezigheden werd eerder reeds ingevoerd
cembre 2012 établissant l’enregistrement électro- door de wet van 27 december 2012 tot invoering van
```

### chamber-doc-53-3053-001 p-167fcf30754e7be16126880c (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
indépendants, employeurs qui effectuent eux-mêmes zijn op een bouwplaats (werknemers, zelfstandigen,
des travaux avec leurs travailleurs) et des obligations werkgevers die zelf werken uitvoeren samen met hun
et responsabilités spécifiques des différents acteurs werknemers) en met de specifieke verplichtingen en
qui sont impliqués dans les travaux sur un chantier verantwoordelijkheden van de verschillende actoren
temporaire ou mobile (notamment le maître d’ouvrage, die betrokken zijn bij de werken op een tijdelijke of
le maître d’œuvre chargé de l’exécution, l’architecte…). mobiele bouwplaats (met name de opdrachtgever, de
Enfin, le concept de chantier est également de telle bouwdirectie belast met de uitvoering, de architect…).
nature que les travaux visés dépassent le ressort de la Tenslotte is ook het concept bouwplaats van die aard
commission paritaire n° 124. dat de geviseerde werken het ressort van het paritair
comité nr. 124 overschrijden.
Tant du point de vue de la directive 92/57/CEE du Zowel vanuit het oogpunt van de richtlijn 92/57/EEG
24 juin 1992 que sur la base de l’avis du Conseil national van 24 juni 1992 als op basis van het advies van de
du travail, il est par conséquent souhaitable d’insérer Nationale Arbeidsraad is het derhalve wenselijk de wet-
les dispositions légales concernant l’enregistrement telijke bepalingen inzake aanwezigheidsregistratie op te
de présence dans une nouvelle section à insérer dans nemen in een nieuwe afdeling die opgenomen wordt in
le chapitre V de la loi sur le bien-être des travailleurs. hoofdstuk V van de welzijnswet werknemers.
COMMENTAIRE DES ARTICLES COMMENTAAR BIJ DE ARTIKELEN
```

### chamber-doc-53-3053-001 p-aa8f6e21ec2c4a1534a3052f (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
Article 2 Artikel 2
Cette disposition apporte différentes modifications à Deze bepaling brengt verschillende wijzigingen aan in
l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi artikel 30bis van de wet van 27 juni 1969 tot herziening
du 28 décembre 1944 concernant la sécurité sociale des van de besluitwet van 28 december 1944 betreffende
travailleurs dans l’objectif de n’avoir plus qu’une seule de maatschappelijke zekerheid der arbeiders. Ze heeft
déclaration préalable à effectuer par les entrepreneurs tot doel er voor te zorgen dat de aannemers slechts één
dès lors qu’ils effectuent soit des travaux immobiliers enkele voorafgaande aangifte moeten indienen wanneer
au sens de l’arrêté TVA, ce qui couvre notamment zij, hetzij werken in onroerende staat uitvoeren in de zin
les travaux devant faire actuellement l’objet d’une van het BTW-besluit, wat inzonderheid de werken omvat
déclaration préalable à l’administration du Contrôle die thans het voorwerp uitmaken van een voorafgaande
du Bien-être du SPF Emploi, Travail et Concertation kennisgeving bij de administratie Toezicht Welzijn op het
sociale en application de l’article 45 de l’arrêté royal werk van de FOD Werkgelegenheid, Arbeid en Sociaal
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
10 DOC 53 3053/001
du 25 janvier 2001 concernant les chantiers tempo- overleg in toepassing van artikel 45 van het koninklijk
raires ou mobiles, soit des travaux qui doivent faire besluit van 25 januari 2001 betreffende de tijdelijke of
l’objet d’une déclaration préalable en vue de protéger mobiele bouwplaatsen, hetzij werken uitvoeren waar-
la sécurité et la santé des travailleurs en vertu de la loi voor een voorafgaande aangifte moet gebeuren met
du 4 août 1996 sur le bien-être des travailleurs. het oog op de bescherming van de veiligheid en de
gezondheid van de werknemers in toepassing van de
```

### chamber-doc-53-3053-001 p-25aeb60f50ddd24fa46afff4 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
welzijnswet werknemers van 4 augustus 1996.
La première modification porte donc sur la défini- De eerste wijziging heeft dus betrekking op de de-
tion de travaux servant notamment à définir le champ finitie van de werken die inzonderheid in aanmerking
d’application de la déclaration à faire en application du worden genomen om het toepassingsgebied te bepalen
paragraphe 7 de l’article 30bis précité. van de aangifte die in toepassing van paragraaf 7 van
het voormelde artikel 30bis moet gebeuren.
La seconde modification vise tout d’abord à apporter De tweede wijziging heeft in eerste instantie tot doel
une correction à l’article 30bis, § 7 actuel qui assimile een verbetering aan te brengen aan het huidige artikel
à l’entrepreneur “(…)toute personne qui effectue ou fait 30bis,§ 7 dat “(…)elke persoon die de in § 1, 1°, bedoelde
effectuer pour son propre compte des travaux visés au werken zelf uitvoert of laat uitvoeren voor eigen rekening
```

### chamber-doc-53-3053-001 p-288761481dea5a42ace13bdb (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
de la sous-traitance et une seconde dès lors qu’il y a gedaan wordt op onderaanneming en een tweede omdat
recours à un et un seul sous-traitant. L’expérience a en er slechts op één enkele onderaannemer een beroep
effet démontré que de nombreux travaux d’un très petit gedaan wordt. Uit de ervaring blijkt immers dat een
montant (parfoismoins de 150 euros) faisaient l’objet groot aantal werken met een zeer laag bedrag (soms
d’une déclaration au motif qu’il y avait intervention minder dan 150 euro) werden aangegeven omdat er
d’un sous-traitant. Il en allait ainsi d’un chauffagiste een interventie was van een onderaannemer. Dit was
employant quatre ouvriers et qui,ne pouvant répondre bijvoorbeeld het geval voor een verwarmingsinstallateur
à toute la demande avec son propre personnel, devait die vier werknemers in dienst had en die, omdat hij met
parfois faire appel à un sous-traitant indépendant afin de zijn eigen personeel niet aan alle vragen kon beantwoor-
réaliser des entretiens de chaudière à l’arrivée de l’hiver. den, soms een beroep moest doen op een zelfstandige
onderaannemer, opdat hij het onderhoud van de ketels
bij het begin van de winter zou kunnen uitvoeren.
L’alinéa 3 prévoit que les limites en questions ne Het derde lid bepaalt dat deze grensbedragen niet
seront pas applicables aux travaux devant faire l’objet van toepassing zijn op werken waarvoor in toepas-
d’une déclaration préalable en vue de protéger la sécu- sing van de voormelde wet van 4 augustus 1996 een
rité et la santé des travailleurs en vertu de la loi précitée voorafgaande aangifte vereist is, met het oog op de
du 4 août 1996. bescherming van de veiligheid en de gezondheid van
de werknemers.
```

### chamber-doc-53-3053-001 p-1c2191cd7f824baff8e07e48 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Article 3 Artikel 3
Cette disposition insère un nouvel article dans le Deze bepaling voert, in hoofdstuk IIbis van de wet van
chapitre IIbis de la loi du 4 août 1996 relative au bien- 4 augustus 1996 betreffende het welzijn van de werkne-
être des travailleurs lors de l’exécution de leur travail. mers bij de uitvoering van hun werk, een nieuw artikel
Elle a pour but de simplifier et d’harmoniser les avis in. Zij heeft tot doel de voorafgaande kennisgevingen
préalables qui en application de la loi bien-être doivent die in toepassing van de welzijnswet moeten gebeuren
être communiqués à la direction générale du contrôle bij de algemene directie toezicht welzijn op het werk te
du bien-être au travail. À cet effet, ces avis — qui doré- vereenvoudigen en te harmoniseren. Hiertoe worden
navant seront appelés déclarations — sont intégrés deze kennisgevingen — die voortaan aangifte wordt
dans l’article 30 bis de la loi du 27 juin 1969 révisant genoemd — geïntegreerd in artikel 30bis van de wet
l’arrêté-loi du 28 décembre 1944 concernant la sécurité van 27 juni 1969 tot herziening van de besluitwet van
sociale des travailleurs. 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders.
Ces déclarations concernent d’une part la notifica- Deze aangiftes hebben enerzijds betrekking op
tion des activités de chantier temporaire ou mobile qui de kennisgeving die voor de opening van de bouw-
doit être communiquée préalablement à l’ouverture du plaats moet gebeuren van de werkzaamheden op
chantier et d’autre part les notifications qui, en vue de tijdelijke of mobiele bouwplaatsen en anderzijds op
la sécurité et de la santé des travailleurs, doivent être de kennisgevingen die met het oog op de veiligheid
communiquées en application de la loi bien-être des tra- en gezondheid van de werknemers moet gebeuren
vailleurs du 4 août 1996. Le premier type de déclaration in toepassing van de welzijnswet werknemers van
```

### chamber-doc-53-3053-001 p-523d48ea031aefb9daa79f4f (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
est explicitement réglé à l’article 45 de l’arrêté royal du 4 augustus 1996. Het eerste type van aangifte wordt
25 janvier 2001 concernant les chantiers temporaires uitdrukkelijk geregeld in artikel 45 van het koninklijk
ou mobiles. Cela concerne d’une part les [chantiers besluit van 25 januari 2001 betreffende de tijdelijke of
avec] travaux dangereux dont la durée totale excède mobiele bouwplaatsen. Het gaat enerzijds om (werven
cinq jours de travail et d’autre part les travaux sur un met) gevaarlijke werken waarvan de totale duur vijf
chantier dont l’importance des travaux est telle que werkdagen overschrijdt en anderzijds om werken op
soit, la durée présumée des activités excède trente een bouwplaats waarvan de omvang van die aard is dat
jours ouvrables et où, à un ou plusieurs moments, hetzij, de vermoedelijke duur van de werkzaamheden
plus de vingt travailleurs sont occupés simultanément, langer is dan dertig werkdagen en waar op één of meer-
soit le volume présumé des travaux est supérieur à dere ogenblikken meer dan twintig werknemers aan het
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
12 DOC 53 3053/001
500 hommes-jour. Le deuxième type de déclaration werk zijn, hetzij dat het vermoedelijk werkvolume groter
est réglé dans plusieurs arrêtés d’exécution de la loi is dan 500 mandagen. Het tweede type van aangifte
bien-être-travailleurs: cela concerne par exemple la wordt geregeld in meerdere uitvoeringsbesluiten van
déclaration des travaux de plongée visées dans l’arrêté de welzijnswet-werknemers: het gaat bijvoorbeeld om
royal du 23 décembre 2003 relatif à la protection des de aangifte van duikwerkzaamheden bedoeld in het
travailleurs contre les risques liés aux travaux en milieu koninklijk besluit van 23 december 2003 betreffende
hyperbare et, la déclaration préalable des activités en de bescherming van de werknemers tegen de risico’s
zone contrôlée d’un exploitant chez qui des travailleurs bij werkzaamheden in een hyperbare omgeving, de
```

### chamber-doc-53-3053-001 p-1a5e3ba4d8413c9ec7228e8e (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
d’une entreprise extérieure sont expossés aux radiations aangifte van activiteiten in een gecontroleerde zone
ionisantes (arrêté royal du 25 avril 1997), l’utilisation de van een exploitant waarbij werknemers van een externe
certains agents chimiques tels que l’acide cyanhy- onderneming worden blootgesteld aan ioniserende stra-
drique et l’amiante (arrêtés royaux des 11 mars 2002 et lingen (koninklijk besluit van 25 april 1997), het gebruik
16 mars 2006) ainsi que l’utilisation de certains agents van bepaalde chemische stoffen zoals waterstofcyanide
biologiques (arrêté royal du 4 août 1996). en asbest (koninklijke besluiten van 11 maart 2002 en
16 maart 2006) en het gebruik van bepaalde biologische
agentia (koninklijk besluit van 4 augustus 1996)
Ces déclarations seront dorénavant faites via l’ap- Deze aangiftes zullen voortaan gebeuren via de
plication informatique qui est mise à disposition par informatica-applicatie die wordt ter beschikking gesteld
l’ONSS, dans laquelle un certain nombre d’éléments door de RSZ, waarin een aantal specifieke elementen
spécifiques concernant ces travaux peuvent être enre- betreffende deze werken kunnen worden opgenomen.
gistrés. L’inspection contrôle du bien-être au travail De inspectie toezicht welzijn op het werk zal toegang
aura accès à cette application, de sorte qu’elle pourra hebben tot deze applicatie, zodat ze de gegevens die
consulter les données qui sont importantes pour elle. voor haar belangrijk zijn kan raadplegen.
Par la mise à disposition d’une seule application aux Door één enkele applicatie ter beschikking te stellen
entrepreneurs qui ont une obligation de déclaration van de aannemers die een plicht tot aangifte hebben
ainsi qu’aux personnes y assimilées, comme le maître evenals van de daarmee gelijkgestelde personen, zoals
d’oeuvre chargé de l’exécution ou l’employeur, la décla- de bouwdirectie belast met de uitvoering of de werk-
ration de ces travaux est considérablement simplifiée. gever, wordt de aangifte van deze werken aanzienlijk
```

### chamber-doc-53-3053-001 p-e626b9242284e2b317d1823b (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
vereenvoudigd.
Articles 4 et 5 Artikelen 4 en 5
Aux articles 21 et 23 de la même loi du 4 août 1996 re- In de artikelen 21 en 23 van dezelfde wet van 4 au-
lative au bien-être des travailleurs lors de l’exécution gustus 1996 betreffende het welzijn van de werknemers
de leur travail sont supprimées respectivement le 2° et bij de uitvoering van hun werk, worden respectievelijk
le 3°. Vu que la déclaration des travaux sur chantiers het 2° en 3° opgeheven. Aangezien de aangifte van wer-
temporaires ou mobiles devra dorénavant (voir ci-des- ken op tijdelijke of mobiele bouwplaatsen voortaan (zie
sus à l’article 3) se faire conformément aux dispositions boven artikel 3) gebeurt overeenkomstig de bepalingen
de l’article 30bis, § 7, de la loi du 27 juin 1969 révisant van artikel 30bis, § 7, van de wet van 27 juni 1969 tot
l’arrêté-loi du 28 décembre 1944 concernant la sécurité herziening van de besluitwet van 28 december 1944 be-
sociale des travailleurs et de ses arrêtés d’exécution, treffende de maatschappelijke zekerheid der arbeiders
une habilitation au Roi ne doit plus être prévue dans une en de uitvoeringsbesluiten ervan, dient er niet voorzien
disposition séparée de la loi du 4 août 1996. te worden in een aparte uitvoeringsbevoegdheid voor
de Koning in de wet van 4 augustus 1996.
```

### chamber-doc-53-3053-001 p-5d358aa374746869ddce0486 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Article 6 Artikel 6
Cet article insère une nouvelle section au chapitre Dit artikel voegt een nieuwe afdeling in in hoofd-
V de la loi du 4 août 1996 relative au bien-être des tra- stuk V van de wet van 4 augustus 1996 betreffende
vailleurs lors de l’exécution de leur travail. Cette section het welzijn van de werknemers bij de uitvoering
concerne l’ enregistrement de présence. van hun werk. Deze afdeling heeft betrekking op de
aanwezigheidsregistratie.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 13
```

### chamber-doc-53-3053-001 p-3d95cb4517bc33386d9d5e22 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Article 1er Artikel 1
La présente loi règle une matière visée à l’article Deze wet regelt een aangelegenheid als bedoeld in
78 de la Constitution. artikel 78 van de Grondwet.
CHAPITRE II HOOFDSTUK II
Modification de la loi du 27 juin 1969 Wijziging van de wet van 27 juni 1969
révisant l’arrêté-loi du tot herziening van de besluitwet van
28 décembre 1944 concernant 28 december 1944 betreffende de
la sécurité sociale des travailleurs maatschappelijke zekerheid der arbeiders
```

### chamber-doc-53-3053-001 p-ebd362fb1cd8f44a34dc4e57 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
Art. 2 Art. 2
À l’article 30bis de la loi du 27 juin 1969 révisant In artikel 30bis van de wet van 27 juni 1969 tot her-
l ’arrêté-loi du 28 décembre 1944 concernant la ziening van de besluitwet van 28 december 1944 betref-
sécurité sociale des travailleurs, remplacé par la loi fende de maatschappelijke zekerheid der arbeiders,
du 27 avril 2007 et modifié par les lois des 23 dé- vervangen bij de wet van 27 april 2007 en gewijzigd bij
cembre 2009 et 7 novembre 2011, les modifications de wetten van 23 december 2009 en 7 november 2011,
suivantes sont apportées: worden de volgende wijzigingen aangebracht:
1° dans le paragraphe 1er, le 1°, est remplacé par ce 1° in paragraaf 1, wordt de bepaling onder 1° vervan-
qui suit: gen als volgt:
“1° travaux: “1° werken:
a) les activités visées à l’article 20, § 2, de l’arrêté a) de werkzaamheden die zijn vermeld in artikel
royal n° 1 du 29 décembre 1992, relatif aux mesures 20, § 2, van het koninklijk besluit nr. 1 van 29 decem-
tendant à assurer le paiement de la taxe sur la valeur ber 1992 met betrekking tot de regeling voor de voldoe-
ajoutée; ning van de belasting over de toegevoegde waarde;
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 31
b) en outre pour l’application des §§ 7 à 9, les autres b) voor de toepassing van de §§ 7 tot 9, bovendien,
travaux qui doivent faire l’objet d’une déclaration pré- de andere werken die het voorwerp moeten zijn van een
alable en vue de protéger la sécurité et la santé des voorafgaande aangifte met het oog op de bescherming
travailleurs en vertu de la loi du 4 août 1996 relative van de veiligheid en de gezondheid van de werknemers
```

### chamber-doc-53-3053-001 p-8a50088125dbae02b75e66ef (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
au bien-être des travailleurs lors de l’éxécution de leur krachtens de wet van 4 augustus 1996 betreffende het
travail;” welzijn van de werknemers bij de uitvoering van hun
werk;”
2° dans le paragraphe 7, l’alinéa 5, est remplacé par 2° in paragraaf 7, wordt het vijfde lid vervangen als
ce qui suit: volgt:
“Pour l’application du présent paragraphe, est assi- “Voor de toepassing van deze paragraaf, wordt met
milé à l’entrepreneur: de aannemer gelijkgesteld:
a) tout entrepreneur qui est son propre commettant a) ieder aannemer die zijn eigen opdrachtgever is,
c’est-à-dire qui effectue ou fait effectuer pour son propre dwz. de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat
compte des travaux visés au § 1er, 1°, a), afin d’aliéner uitvoeren voor eigen rekening om daarna het onroerend
ensuite en tout ou en partie ce bien immobilier; goed geheel of gedeeltelijk te vervreemden;
b) tout entrepreneur qui effectue pour son propre b) ieder aannemer die de in § 1, 1°, a) bedoelde wer-
compte des travaux visés au § 1er, 1°, a); ken voor eigen rekening uitvoert;
c) pour les travaux visés au § 1er, 1°, b) la personne qui c) voor de werken bedoeld in § 1,1°, b) de persoon
doit faire une déclaration préalable en vue de protéger die een voorafgaande aangifte moet doen met het oog
la sécurité et la santé des travailleurs en vertu de la loi op de bescherming van de veiligheid en de gezondheid
précitée du 4 août 1996.” van de werknemers krachtens de voormelde wet van
4 augustus 1996.”
3° le paragraphe 9 est remplacé par ce qui suit: 3° paragraaf 9 wordt vervangen als volgt:
“§ 9. Le Roi peut limiter l’application des §§ 7 et 8 aux “§ 9. De Koning kan de toepassing van de §§ 7 en
```

### chamber-doc-53-3053-001 p-6f9d2040dcd2634bf5589203 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Modification de la loi du 4 août 1996 Wijziging van de wet van 4 augustus 1996
relative au bien-être des travailleurs betreffende het welzijn van de werknemers
lors de l’éxécution de leur travail bij de uitvoering van hun werk
```

### chamber-doc-53-3053-001 p-98409e6a1e3e24cd923e09ca (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 3 Art. 3
Dans le chapitre IIbis de la loi du 4 août 1996 relative In hoofdstuk IIbis van de wet van 4 augustus 1996 be-
au bien-être des travailleurs lors de l’éxécution de leur treffende het welzijn van de werknemers bij de uitvoering
travail, inséré par la loi du 27 décembre 2004, il est van hun werk, ingevoegd bij de wet 27 december 2004,
inséré un article 6ter, rédigé comme suit: wordt een artikel 6ter ingevoegd luidende:
“Art. 6ter. Les travaux visés dans l’article 30bis de “Art. 6ter. De werken bedoeld in artikel 30bis van de
la loi du 27 juin 1969 révisant l’arrêté-loi du 28 dé- wet van 27 juni 1969 tot herziening van de besluitwet
cembre 1944 concernant la sécurité sociale des travail- van 28 december 1944 betreffende de maatschappelijke
leurs font l’objet d’une déclaration préalable auprès de zekerheid der arbeiders vormen het voorwerp van een
l’autorité publique qui est désignée à cet effet par le Roi. voorafgaande aangifte bij de daartoe door de Koning
aangeduide overheid.
Cette déclaration se fait conformément aux disposi- Deze aangifte gebeurt overeenkomstig de bepalingen
tions de l’article 30bis de la loi précitée du 27 juin 1969 et van artikel 30bis van voormelde wet van 27 juni 1969 en
de ses arrêtés d’exécution. de uitvoeringsbesluiten ervan.
Le Roi peut également déterminer les cas dans les- De Koning kan eveneens bepalen in welke gevallen
quels la déclaration est exigée en vue de la sécurité et de aangifte met het oog op de veiligheid en gezondheid
de la santé des travailleurs.” van de werknemers vereist is.”
```

### chamber-doc-53-3053-001 p-6be2b8f492ffc34a249d78f5 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 4 Art. 4
À l’article 21 de la même loi, le 2° est abrogé. In artikel 21 van dezelfde wet wordt de 2° opgeheven.
```

### chamber-doc-53-3053-001 p-2e6439f2b8b9abc5be29cc9a (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 5 Art. 5
À l’article 23 de la même loi, le 3°, modifié par la loi In artikel 23 van dezelfde wet wordt de 3°, gewijzigd
du 9 mars 2005, est abrogé. bij de wet van 9 maart 2005, opgeheven.
```

### chamber-doc-53-3053-001 p-6738961770472e1ba698b869 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Article 1er Artikel 1
La présente loi règle une matière visée à l’article 78 de Deze wet regelt een aangelegenheid als bedoeld in artikel
la Constitution. 78 van de Grondwet.
CHAPITRE II HOOFDSTUK II
Modification de la loi du 27 juin 1969 révisant l’arrêté- Wijziging van de wet van 27 juni 1969 tot herziening
loi du 28 décembre 1944 concernant la sécurité sociale van de besluitwet van 28 december 1944 betreffende
des travailleurs de maatschappelijke zekerheid der arbeiders.
```

### chamber-doc-53-3053-001 p-35a48c8d266ef13e653ab1cc (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
Art. 2 Art. 2
À l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté- In artikel 30bis van de wet van 27 juni 1969 tot herzie-
loi du 28 décembre 1944 concernant la sécurité sociale des ning van de besluitwet van 28 december 1944 betreffende
travailleurs, remplacé par la loi du 27 avril 2007 et modifié de maatschappelijke zekerheid der arbeiders, vervangen
par les lois des 23 décembre 2009, 6 juin 2010, 14 avril 2011, bij de wet van 27 april 2007 en gewijzigd bij de wetten van
7 juillet 2011, 29 mars 2012 et 27 décembre 2012, les modi- 23 december 2009, 6 juni 2010, 14 april 2011, 7 juli 2011,
fications suivantes sont apportées: 29 maart 2012 en 27 december 2012, worden de volgende
wijzigingen aangebracht:
1° dans le paragraphe 1er, le 1°, est remplacé par ce qui suit: 1° in paragraaf 1, wordt de bepaling onder 1° vervangen
als volgt:
“1° Travaux: “1° werken:
a) les activités visées à l’article 20, § 2, de l’arrêté royal a) de werkzaamheden die zijn vermeld in artikel 20, § 2,
n° 1 du 29 décembre 1992, relatif aux mesures tendant à van het koninklijk besluit nr. 1 van 29 december 1992 met
assurer le paiement de la taxe sur la valeur ajoutée; betrekking tot de regeling voor de voldoening van de belasting
over de toegevoegde waarde;
b) en outre pour l’application des §§ 7 à 9 , les autres tra- b) voor de toepassing van de §§ 7 tot 9, bovendien, de
vaux qui doivent faire l’objet d’une déclaration préalable en andere werken die het voorwerp moeten zijn van een voor-
vue de protéger la sécurité et la santé des travailleurs en vertu afgaande aangifte met het oog op de bescherming van de
de la loi du 4 août 1996 relative au bien-être des travailleurs veiligheid en de gezondheid van de werknemers krachtens
lors de l’éxécution de leur travail” de wet van 4 augustus 1996 betreffende het welzijn van de
```

### chamber-doc-53-3053-001 p-b4d7af14796e85cf4f061236 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
werknemers bij de uitvoering van hun werk.”
2° dans le paragraphe 7, l’alinéa 5, est remplacé par ce 2° in paragraaf 7, wordt het vijfde lid vervangen als volgt:
qui suit:
“Pour l’application du présent paragraphe, est assimilé à “Voor de toepassing van deze paragraaf, wordt met de
l’entrepreneur: aannemer gelijkgesteld:
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
24 DOC 53 3053/001
a) tout professionnel du secteur immobilier qui effectue a) ieder die beroepshalve in de immobiliënsector de in
ou fait effectuer pour son propre compte des travaux visés § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren
au § 1er, 1°,a), afin d’aliéner ensuite en tout ou en partie ce voor eigen rekening om daarna het onroerend goed geheel
bien immobilier; of gedeeltelijk te vervreemden
b) tout professionnel du secteur immobilier qui effectue b) ieder die beroepshalve in de immobiliënsector de in
pour son propre compte des travaux visés au § 1er, 1°, a); § 1,1°, a) bedoelde werken voor eigen rekening uitvoert;
c) pour les travaux visés au § 1er, 1°, b) la personne qui c) voor de werken bedoeld in §1,1°, b) de persoon die een
doit faire une déclaration préalable en vue de protéger la voorafgaande aangifte moet doen met het oog op de bescher-
sécurité et la santé des travailleurs en vertu de la loi précitée ming van de veiligheid en de gezondheid van de werknemers
du 4 août 1996.” krachtens de voormelde wet van 4 augustus 1996.”
3° le paragraphe 9 est remplacé par ce qui suit: 3° paragraaf 9 wordt vervangen als volgt:
“§ 9. Le Roi peut limiter l’application des §§ 7 et 8 aux tra- “§ 9. De Koning kan de toepassing van de §§ 7 en 8 be-
vaux dont le montant total dépasse une limite qu’Il détermine perken tot de werken waarvan het totaal bedrag hoger is dan
```

### chamber-doc-53-3053-001 p-85330ec90ba1a647764d614d (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
§ 2. Le Roi détermine, par arrêté délibéré en Conseil § 2. De Koning bepaalt, bij een besluit vastgesteld
des ministres, la date d’entrée en vigueur des dis- na overleg in de Ministerraad, de datum van inwerking-
positions visées au chapitre II et au chapitre III de la treding van de bepalingen bedoeld in hoofdstuk II en
présente loi. hoofdstuk III van deze wet.
Donné à Bruxelles, le 3 octobre 2013 Gegeven te Brussel, 3 oktober 2013
PHILIPPE FILIP
PAR LE ROI: VAN KONINGSWEGE:
La ministre des Affaires sociales, De minister van Sociale Zaken,
Laurette ONKELINX Laurette ONKELINX
La ministre de l’Emploi, De minister van Werk,
Monica DE CONINCK Monica DE CONINCK
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 41
ANNEXE BIJLAGE
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
42 DOC 53 3053/001
TEXTE DE BASE TEXTE DE BASE ADAPTÉ AU PROJET
Loi du 27 juin 1969 révisant l’arrêté-loi du 28 Loi du 27 juin 1969 révisant l’arrêté-loi du 28
décembre 1944 concernant la sécurité sociale des décembre 1944 concernant la sécurité sociale des
travailleurs travailleurs
```

### chamber-doc-53-3053-001 p-9cd8685ab303c5014178e295 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 30bis. § 1er. Pour l’application du présent article, Art. 30bis. § 1er. Pour l’application du présent article,
il faut entendre par: il faut entendre par:
1° Travaux: les activités visées à l’article 20, § 2, 1° travaux:
de l’arrêté royal n° 1 du 29 décembre 1992, relatif aux
mesures tendant à assurer le paiement de la taxe sur a) les activités visées à l’article 20, § 2, de l’arrêté
la valeur ajoutée; royal n° 1 du 29 décembre 1992, relatif aux mesures
tendant à assurer le paiement de la taxe sur la valeur
ajoutée;
b) en outre pour l’application des §§ 7 à 9, les
autres travaux qui doivent faire l’objet d’une décla-
ration préalable en vue de protéger la sécurité et
la santé des travailleurs en vertu de la loi du 4 août
1996 relative au bien-être des travailleurs lors de
l’éxécution de leur travail;
2° commettant: quiconque donne ordre d’exécuter ou 2° commettant: quiconque donne ordre d’exécuter
de faire exécuter des travaux pour un prix; ou de faire exécuter des travaux pour un prix;
3°entrepreneur: 3°entrepreneur:
–quiconque s’engage, pour un prix, à exécuter ou à –quiconque s’engage, pour un prix, à exécuter ou à
faire exécuter des travaux pour un commettant; faire exécuter des travaux pour un commettant;
–chaque sous-traitant par rapport aux sous-traitants –chaque sous-traitant par rapport aux sous-traitants
```

### chamber-doc-53-3053-001 p-72a43bd6128175722151b9e0 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
suivants; suivants;
4° sous-traitant: quiconque s’engage, soit directement, 4° sous-traitant: quiconque s’engage, soit directe-
soit indirectement, à quelque stade que ce soit, à ment, soit indirectement, à quelque stade que ce soit,
exécuter ou à faire exécuter pour un prix, le travail ou à exécuter ou à faire exécuter pour un prix, le travail ou
une partie du travail confié à l’entrepreneur ou à mettre une partie du travail confié à l’entrepreneur ou à mettre
des travailleurs à disposition à cet effet; des travailleurs à disposition à cet effet;
[§ 2. Abrogé par la loi du 7 novembre 2011; MB [§ 2. Abrogé par la loi du 7 novembre 2011; MB
10 novembre 2011] 10 novembre 2011]
```

### chamber-doc-53-3053-001 p-5703dec74153ecb52059d5ae (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 30bis. § 1. Voor de toepassing van dit artikel Art. 30bis. § 1. Voor de toepassing van dit artikel
wordt verstaan onder: wordt verstaan onder:
1° Werken: de werkzaamheden die zijn vermeld in 1° werken:
```

### chamber-doc-53-3053-001 p-432568414b0f1b3517f4fc76 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
artikel 20, § 2, van het koninklijk besluit nr. 1 van 29
december 1992 met betrekking tot de regeling voor a) de werkzaamheden die zijn vermeld in artikel
de voldoening van de belasting over de toegevoegde 20, § 2, van het koninklijk besluit nr. 1 van 29
waarde; december 1992 met betrekking tot de regeling voor
de voldoening van de belasting over de toegevoegde
waarde;
b) voor de toepassing van de §§ 7 tot 9, bovendien,
de andere werken die het voorwerp moeten zijn
van een voorafgaande aangifte met het oog op de
bescherming van de veiligheid en de gezondheid
van de werknemers krachtens de wet van 4 augustus
1996 betreffende het welzijn van de werknemers bij
de uitvoering van hun werk;
2° opdrachtgever: eenieder die de opdracht geeft om 2° opdrachtgever: eenieder die de opdracht geeft om
tegen een prijs werken uit te voeren of te laten uitvoeren; tegen een prijs werken uit te voeren of te laten uitvoeren;
3°aannemer: 3°aannemer:
–eenieder die er zich toe verbindt om tegen een prijs –eenieder die er zich toe verbindt om tegen een prijs
voor een opdrachtgever werken uit te voeren of te laten voor een opdrachtgever werken uit te voeren of te laten
uitvoeren; uitvoeren;
–iedere onderaannemer ten overstaan van de na hem –iedere onderaannemer ten overstaan van de na hem
```

### chamber-doc-53-3053-001 p-edf91a6ad4f71ce05af26898 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
komende onderaannemers; komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, 4° onderaannemer: eenieder die er zich toe verbindt,
hetzij rechtstreeks, hetzij onrechtstreeks, in welk hetzij rechtstreeks, hetzij onrechtstreeks, in welk
stadium ook, tegen een prijs het aan de aannemer stadium ook, tegen een prijs het aan de aannemer
toevertrouwde werk of een onderdeel ervan uit te toevertrouwde werk of een onderdeel ervan uit te
voeren of te laten uitvoeren of daartoe werknemers ter voeren of te laten uitvoeren of daartoe werknemers ter
beschikking te stellen; beschikking te stellen;
[§ 2. opgeheven bij de wet van 7 november 2011; BS [§ 2. opgeheven bij de wet van 7 november 2011; BS
10 november 2011] 10 november 2011]
```

### chamber-doc-53-3053-001 p-5f11ff6af5f09a1cdc21e01a (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
artikel 16, 2° toepassen; artikel 16, 2° toepassen;
3° de eventuele aanpassingen aan te brengen in 3° de eventuele aanpassingen aan te brengen in
het veiligheids- en gezondheidsplan bedoeld in artikel het veiligheids- en gezondheidsplan bedoeld in artikel
16, 2°, en het dossier bedoeld in artikel 18, 3° of deze 16, 2°, en het dossier bedoeld in artikel 18, 3° of deze
te laten aanbrengen naar gelang van de voortgang te laten aanbrengen naar gelang van de voortgang
van de werken en de eventueel daarin aangebrachte van de werken en de eventueel daarin aangebrachte
wijzigingen; wijzigingen;
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
62 DOC 53 3053/001
4° d’organiser entre les entrepreneurs, y compris ceux 4° d’organiser entre les entrepreneurs, y compris
qui se succèdent sur le chantier, la coopération et la ceux qui se succèdent sur le chantier, la coopération
coordination des activités en vue d’assurer la protection et la coordination des activités en vue d’assurer la pro-
des travailleurs et la prévention des accidents et des tection des travailleurs et la prévention des accidents
risques professionnels d’atteinte à la santé, ainsi que et des risques professionnels d’atteinte à la santé, ainsi
leur information mutuelle; que leur information mutuelle;
5° de coordonner la surveillance de l’application 5° de coordonner la surveillance de l’application cor-
correcte des procédures de travail; recte des procédures de travail;
6° de prendre les mesures nécessaires pour que 6° de prendre les mesures nécessaires pour que
seules les personnes autorisées puissent accéder au seules les personnes autorisées puissent accéder au
chantier. chantier.
```

### chamber-doc-53-3053-001 p-17b596c56bad6a0a06909ef8 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 23.- Le Roi détermine: Art. 23.- Le Roi détermine:
1° les conditions et les modalités d’application des 1° les conditions et les modalités d’application des
articles 20 et 21; articles 20 et 21;
2° les cas dans lesquels les obligations visées aux 2° les cas dans lesquels les obligations visées aux
articles 20 et 21 incombent au maître de l’ouvrage, articles 20 et 21 incombent au maître de l’ouvrage, ceux
ceux dans lesquels elles incombent au maître d’oeuvre dans lesquels elles incombent au maître d’oeuvre char-
chargé de l’exécution et ceux dans lesquels elles gé de l’exécution et ceux dans lesquels elles incombent
incombent au maître d’oeuvre chargé du contrôle de au maître d’oeuvre chargé du contrôle de l’exécution;
l’exécution;
3° les cas dans lesquels l’avis préalable visé à l’article
21, 2°, doit être communiqué, ainsi que le contenu de
cet avis;
4° les conditions auxquelles les coordinateurs en 4° les conditions auxquelles les coordinateurs en
matière de sécurité et de santé pendant la réalisation de matière de sécurité et de santé pendant la réalisation de
l’ouvrage doivent satisfaire pour exercer leur fonction, en l’ouvrage doivent satisfaire pour exercer leur fonction,
ce compris leur formation et les conditions et modalités en ce compris leur formation et les conditions et moda-
concernant l’organisation et l’agrément éventuel de cette lités concernant l’organisation et l’agrément éventuel
formation ainsi que leurs compétences et les moyens de cette formation ainsi que leurs compétences et les
dont ils doivent pouvoir disposer; moyens dont ils doivent pouvoir disposer;
5° les obligations plus précises concernant la 5° les obligations plus précises concernant la réali-
```

### chamber-doc-53-3053-001 p-ab2ccc55f79bef536cbb667c (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
réalisation de l’ouvrage découlant des direc-tives sation de l’ouvrage découlant des direc-tives établies
établies par l’Union européenne: par l’Union européenne:
a) du maître de l’ouvrage; a) du maître de l’ouvrage;
b) du maître d’oeuvre chargé de l’exécution; b) du maître d’oeuvre chargé de l’exécution;
c) du maître d’oeuvre chargé du contrôle de c) du maître d ’oeuvre chargé du contrôle de
l’exécution; l’exécution;
d) des sous-traitants du maître d’oeuvre chargés du d) des sous-traitants du maître d’oeuvre chargés du
contrôle de l’exécution; contrôle de l’exécution;
e) du coordinateur en matière de sécurité et de santé e) du coordinateur en matière de sécurité et de santé
pendant la réalisation de l’ouvrage; pendant la réalisation de l’ouvrage;
f) des entrepreneurs. f) des entrepreneurs.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 63
4° de samenwerking en de coördinatie te organiseren 4° de samenwerking en de coördinatie te organiseren
van de aannemers, ook van die welke elkaar op de van de aannemers, ook van die welke elkaar op de
bouwplaats opvolgen, met het oog op de bescherming bouwplaats opvolgen, met het oog op de bescherming
van de werknemers en de preventie van ongevallen en van de werknemers en de preventie van ongevallen en
van beroepsmatige gezondheidsrisico’s, alsmede de van beroepsmatige gezondheidsrisico’s, alsmede de
wederzijdse informatie; wederzijdse informatie;
5° de controle op de juiste toepassing van de 5° de controle op de juiste toepassing van de
```

### chamber-doc-53-3053-001 p-799cac4ddeaca6968140a77f (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
werkprocedures te coördineren; werkprocedures te coördineren;
6° de nodige maatregelen te treffen opdat alleen 6° de nodige maatregelen te treffen opdat alleen
bevoegde personen de bouwplaats kunnen betreden. bevoegde personen de bouwplaats kunnen betreden.
```

### chamber-doc-53-3053-001 p-68540b305e1ed5ccdc4907be (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 23.-De Koning bepaalt: Art. 23.-De Koning bepaalt:
1° de voorwaarden en de nadere regelen voor de 1° de voorwaarden en de nadere regelen voor de
toepassing van de artikelen 20 en 21; toepassing van de artikelen 20 en 21;
2° in welke gevallen de verplichtingen bedoeld in de 2° in welke gevallen de verplichtingen bedoeld in de
artikelen 20 en 21 rusten op de opdrachtgever, in welke artikelen 20 en 21 rusten op de opdrachtgever, in welke
gevallen zij rusten op de bouwdirectie belast met de gevallen zij rusten op de bouwdirectie belast met de
uitvoering van het bouwwerk en in welke gevallen ze uitvoering van het bouwwerk en in welke gevallen ze
rusten op de bouwdirectie belast met de controle op rusten op de bouwdirectie belast met de controle op
de uitvoering; de uitvoering;
3° in welke gevallen de voorafgaande kennisgeving
bedoeld in artikel 21, 2°, moet gebeuren, evenals de
inhoud ervan;
4° de voorwaarden waaraan de coördinatoren inzake 4° de voorwaarden waaraan de coördinatoren inzake
veiligheid en gezondheid tijdens de verwezenlijking veiligheid en gezondheid tijdens de verwezenlijking
van het bouwwerk moeten voldoen om hun functie van het bouwwerk moeten voldoen om hun functie
uit te oefenen, 1[met inbegrip van hun vorming en uit te oefenen, 1[met inbegrip van hun vorming en
de voorwaarden en de nadere regels betreffende de voorwaarden en de nadere regels betreffende
de organisatie en de eventuele erkenning van deze de organisatie en de eventuele erkenning van deze
vorming,]1 evenals hun bevoegdheden en de middelen vorming,]1 evenals hun bevoegdheden en de middelen
waarover zij moeten kunnen beschikken; waarover zij moeten kunnen beschikken;
```

### chamber-doc-53-3053-001 p-1b4860ec83b64236d8c7490c (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
5° de nadere verplichtingen in verband met de 5° de nadere verplichtingen in verband met de
verwezenlijking van het bouwwerk die voortvloeien uit verwezenlijking van het bouwwerk die voortvloeien uit
de richtlijnen die door de Europese Unie zijn vastgesteld de richtlijnen die door de Europese Unie zijn vastgesteld
van: van:
a) de opdrachtgever; a) de opdrachtgever;
b) de bouwdirectie belast met de uitvoering; b) de bouwdirectie belast met de uitvoering;
c) de bouwdirectie belast met de controle op de c) de bouwdirectie belast met de controle op de
uitvoering; uitvoering;
d) de onderaannemers van de bouwdirectie belast d) de onderaannemers van de bouwdirectie belast
met de controle op de uitvoering; met de controle op de uitvoering;
e) de coördinatoren inzake veiligheid en gezondheid e) de coördinatoren inzake veiligheid en gezondheid
tijdens de verwezenlijking van het bouwwerk; tijdens de verwezenlijking van het bouwwerk;
f) de aannemers. f) de aannemers.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
64 DOC 53 3053/001
Le Roi peut, lors de la détermination des conditions, Le Roi peut, lors de la détermination des conditions,
cas, obligations et modalités visés à l’ali-néa premier, cas, obligations et modalités visés à l’ali-néa premier,
faire une distinction entre les ouvrages sur base de leur faire une distinction entre les ouvrages sur base de leur
importance, leur complexité ou leur degré de risque, en importance, leur complexité ou leur degré de risque, en
vue d’obtenir un niveau de protection équivalent des vue d’obtenir un niveau de protection équivalent des
```

### presence-registration-act-2013-12-08 p-aa38bac53d8adf9100f616be (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
Art. 2. In artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 29 maart 2012, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1, wordt de bepaling onder 1° vervangen als volgt :
" 1° werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;";
2° in paragraaf 7, wordt het vijfde lid vervangen als volgt :
"Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.";
3° paragraaf 9 wordt vervangen als volgt :
" § 9. De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### presence-registration-act-2013-12-08 p-8254dc035bf2edfce7a8f664 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
Art. 3. In hoofdstuk IIbis van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet 27 december 2004, wordt een artikel 6ter ingevoegd luidende :
"Art. 6ter. De werken bedoeld in artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid.
Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan.
De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is.".
```

### presence-registration-act-2013-12-08 p-5088f7dcb76c8a611d22881e (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 4. In artikel 21 van dezelfde wet wordt de bepaling onder 2° opgeheven.
```

### presence-registration-act-2013-12-08 p-e8d82cbc435dc4ab2fbb61d1 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 5. In artikel 23 van dezelfde wet wordt de bepaling onder 3°, gewijzigd bij de wet van 9 maart 2005, opgeheven.
```

### presence-registration-act-2013-12-08 p-f59ee867333ff716d23150f1 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 6. In hoofdstuk V van dezelfde wet, laatstelijk gewijzigd bij de wet van 6 mei 2009, wordt, na artikel 31, een afdeling 4 ingevoegd, luidende :
" Afdeling 4. Aanwezigheidsregistratiesysteem ".
```

### presence-registration-act-2013-12-08 p-a136d7fea7a45ddb4588105c (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 78 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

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

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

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

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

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

### social-security-act-1969 p-2cb6eaeb3ed75a7ea7fd01ac (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald >
(15)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>
```

### social-security-act-1969 p-6b2cc2930a5bc682b64a5828 (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 30ter.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° activiteiten : de werken of diensten bepaald door de Koning na eenparig advies van de bevoegde paritaire comités of subcomités. Dit advies kan echter gegeven worden door de Nationale Arbeidsraad wanneer de activiteiten behoren tot de bevoegdheid van verschillende paritaire comités. Bij ontstentenis van bevoegd of werkend paritair comité of subcomité wordt dit advies gegeven door de Nationale Arbeidsraad. Het geraadpleegde orgaan deelt zijn advies mee binnen twee maanden nadat hem het verzoek is gedaan door de bevoegde minister. Bij ontstentenis van een eenparig advies bepaalt de Koning de werken of diensten bij een besluit vastgesteld na overleg in de Ministerraad.
2° opdrachtgever : eenieder die opdracht geeft om tegen een prijs activiteiten uit te voeren of te doen uitvoeren;
[4 De Koning kan, na eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt deze aannemer alle rechten en plichten als bedoeld in dit artikel over van de opdrachtgever.]4
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever activiteiten uit te voeren of te doen uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
[4 - wanneer de Koning gebruik heeft gemaakt van de delegatie die hem werd toevertrouwd in de bepaling onder 2°, de aannemer die gelijkgesteld werd met de opdrachtgever;]4
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs de aan de aannemer toevertrouwde activiteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databanken bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor Sociale Zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 2 en 3, is aangegeven als schuldenaar in de databanken bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [3 de sommen]3 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid in zijn hoedanigheid van werkgever. [5 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid de werkgever voor wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]5 De Koning stelt hiervan een lijst op. [3 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]3
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [6 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]6 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### welfare-act-1996 p-3ab1e924d89b64a881e5081a (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 6bis. <Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005> Elke werkgever is verplicht om voor in zijn bedrijf verrichte sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, een beroep te doen op een daartoe erkende onderneming.
Elke werkgever, die sloop- of verwijderingswerkzaamheden uitvoert waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, moet, met het oog op de bescherming van de werknemers waarop hij een beroep doet voor het uitvoeren van die werken, erkend worden.
De Koning bepaalt de voorwaarden waaronder en de nadere regels volgens welke de ondernemingen bedoeld in het eerste lid en de werkgevers bedoeld in het tweede lid kunnen erkend worden, wat de technische bekwaamheden waarover men moet beschikken betreft om de werken uit te voeren, de beschermingsmiddelen voor de werknemers, alsook hun vorming en informatie.
De Koning kan, bij besluit overlegd in Ministerraad, de in het eerste en tweede lid bedoelde verplichting uitbreiden tot die gevallen waar het niet correct uitvoeren van zeer gespecialiseerde werkzaamheden aanleiding kan geven tot een ernstig probleem voor de werknemers.
```

### welfare-act-1996 p-d3b004e1ab151490adc1c667 (cited by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 6ter. [1 De werken bedoeld in artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid.
Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan.
De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 3, 026; Inwerkingtreding : 01-01-2014>
HOOFDSTUK III. - (Bijzondere bepalingen betreffende tewerkstelling op eenzelfde arbeidsplaats of op aanpalende of naburige arbeidsplaatsen.) <W 2007-06-03/81, art. 86; Inwerkingtreding : 02-08-2007>
```

### welfare-act-1996 p-6df9a80ffa65e9559281e9fc (context by lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6)

```text
Art. 7. <W 2007-06-03/81, art. 87, 017; Inwerkingtreding : 02-08-2007> § 1. Verschillende ondernemingen of instellingen die bedrijvig zijn op eenzelfde arbeidsplaats waar werknemers werken, ongeacht of ze daar al dan niet zelf werknemers tewerkstellen, zijn ertoe gehouden :
1° samen te werken bij de uitvoering van de maatregelen met betrekking tot het welzijn van de werknemers bij de uitvoering van hun werk;
2° rekening houdend met de aard van hun werkzaamheden, hun optreden te coördineren met het oog op de bescherming tegen en de preventie van risico's voor het welzijn van de werknemers bij de uitvoering van hun werk;
3° elkaar wederzijds de nodige informatie te geven inzonderheid betreffende, naargelang het geval :
a) de risico's voor het welzijn alsmede de preventiemaatregelen en -activiteiten, voor elk type werkpost en/of elke soort functie en/of elke activiteit voor zover deze informatie relevant is voor de samenwerking of coördinatie;
b) de maatregelen welke zijn genomen voor de eerste hulp, de brandbestrijding en de evacuatie van de werknemers en de aangeduide personen die belast zijn met het in praktijk brengen van deze maatregelen.
§ 2. Verschillende ondernemingen of instellingen die bedrijvig zijn op aanpalende of naburige arbeidsplaatsen, gelegen in eenzelfde onroerend goed met gemeenschappelijke uitrustingen, toegangs-, evacuatie- of reddingsvoorzieningen, werken samen en coördineren hun optreden met betrekking tot het gebruik en desgevallend het beheer van deze uitrustingen en voorzieningen die een invloed kunnen hebben op de veiligheid en de gezondheid van de werknemers die op deze arbeidsplaatsen werken.
§ 3. De Koning kan de wijze waarop de in § 1, 3°, bedoelde informatie wordt verstrekt, bepalen.
Hij kan eveneens de nadere regels bepalen voor de in §§ 1 en 2 bedoelde samenwerking en coördinatie.
§ 4. De bepalingen van dit hoofdstuk zijn niet van toepassing wanneer de bepalingen van hoofdstuk IV of V van toepassing zijn.
HOOFDSTUK IV. - (Bijzondere bepalingen betreffende werkzaamheden uitgevoerd door ondernemingen van buitenaf of door uitzendkrachten.) <W 2004-12-27/30, art. 158, Inwerkingtreding : 01-01-2005>
Afdeling 1. (Werkzaamheden van werkgevers of zelfstandigen van buitenaf.) <W 2007-06-03/81, art. 88; Inwerkingtreding : 02-08-2007>
```

### fps-employment-posting-sheet-pc124-fr p-1c6c73c43d48822e1b529a03 (context by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
Art. 12. § 1er. Cette convention collective de travail entre en vigueur le 1er décembre 2019 et est
conclue pour une durée indéterminée.
```

### fps-employment-posting-sheet-pc124-fr p-939bf664c53bf7f4c8b39508 (cited by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
§3. Par dérogation au 1er alinéa, les dispositions des articles 1 et 10 produisent leur effets à partir du
1er janvier 2019 et sont conclues pour la même durée de validité et à la même condition qu'au §1 er.
4 Durée du travail
4.1 Durée du travail
Durée du travail hebdomadaire sur base annuelle : 38 h.
* CCT du 22 décembre 2005 (78.810) AR 24/09/2006 - MB 15/12/2006
Cette CCT entre en vigueur le 1er janvier 2006 pour une durée indéterminée.
CP 124 28
Dernière adaptation: 13/10/2026
* CCT du 10 février 2022 (172.954) AR 08/01/2023- MB 30/03/2023, modifiée par la CCT du 28 octobre 2025
(196413) (La force obligatoire de la CCT est demandée)
Cette CCT entre en vigueur le 1er janvier 2023 et prend fin le 31 décembre 2026
*Arrêté royal du 18 mai 2022 fixant les jours de repos accordés aux ouvriers occupés par les employeurs
ressortissant à la Commission paritaire de la construction à titre de réduction de la durée du travail (M.B.
13/06/2022)
4.2 10 Jours fériés légaux
(art.1 A.R. 18/04/1974) :
• Jour de l’an (1/1),
• Lundi de Pâques,
• Fête du Travail (1/5),
```

### fps-employment-posting-sheet-pc124-fr p-f7f2451942dedfa47cc7a946 (context by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
• Ascension,
• Lundi de Pentecôte,
• Fête nationale (21/7),
• Assomption (15/8),
• Toussaint (1/11),
• Armistice (11/11),
• Noël (25/12).
Décision du 10/02/2022 concernant le remplacement des jours fériés dans la période 2023-2026 (A.R.
01/04/2020- M.B. 02/05/2020)
Arrêté royal modifiant l'arrêté royal du 1er avril 2022 relative au remplacement des jours fériés dans la période
2023-2026 (A.R. 30/10/2025 -M.B. 10/11/2025)
Plus d’information sur notre site web :
https://emploi.belgique.be/fr/themes/international/detachement/conditions-de-travail-respecter-en-
cas-de-detachement-en-3
4.3 20 Jours de vacances légaux
Le nombre de jours de vacances légales auxquels le travailleur a droit est calculé annuellement en
fonction de la somme des jours de travail effectivement prestés et des jours de travail assimilés
pendant l'exercice de vacances.
Plus d’information sur notre site web :
https://emploi.belgique.be/fr/themes/international/detachement/conditions-de-travail-respecter-en-
```

### pc124-cao-2026-07-02-rest-days p-050ea9750804db43f089030d (context by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la
betreffende de arbeidsduur in de durée du travail dans les entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren, hebben de bij Construction, les ouvriers visés à l'article 1er ont
```

### pc124-cao-2026-07-02-rest-days p-765ef5c26c137eee7503429b (cited by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
artikel 1 bedoelde arbeiders recht op 6 droit à 6 jours de repos pour chaque année de la
rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028.
```

### pc124-cao-2026-07-02-rest-days p-16b28aaf460b2aeeee17c393 (context by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
Artikel 3. Voor 2027 moeten de rustdagen Article 3. Pour 2027, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 1
Regime A: RégimeA:
Dinsdag 30 maart 2027; Le mardi 30 mars 2027;
Woensdag 31 maart 2027; Le mercredi 31 mars 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027;
Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Regime B: Régime B :
Dinsdag 4 mei 2027; Le mardi 4 mai 2027 ;
Woensdag 5 mei 2027; Le mercredi 5 mai 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027 ;
- Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Het regime A is van toepassing op de arbeiders, Le régime A s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
```

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (context by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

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

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-rest-days-royal-decree-2026-10-04 p-827331443ac378eeec1ae4e7 (context by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de werklieden die ze tewerkstellen.
```

### pc124-rest-days-royal-decree-2026-10-04 p-145d096e0144318fa6bec905 (cited by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2027 recht op zes rustdagen, als volgt vastgesteld:
- 2 november 2027;
- 3 november 2027;
- 4 november 2027;
- 5 november 2027;
- 12 november 2027;
- 24 december 2027.
```

### pc124-rest-days-royal-decree-2026-10-04 p-d8c2dd6136c5b4474ae5be2d (cited by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
Art. 3. De werklieden, bedoeld in artikel 1, hebben in 2028 recht op zes rustdagen, als volgt vastgesteld:
- 4 januari 2028;
- 5 januari 2028;
- 6 januari 2028;
- 7 januari 2028;
- 26 mei 2028;
- 30 oktober 2028.
```

### pc124-rest-days-royal-decree-2026-10-04 p-9bb84bbb7e549e934f60179a (context by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246)

```text
Art. 4. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Koninklijk besluit nr. 213 van 26 september 1983,
Belgisch Staatsblad van 7 oktober 1983.
Wet van 12 augustus 2000,
Belgisch Staatsblad van 31 augustus 2000.
```

### chamber-doc-53-3053-001 p-065fbcaee2f2b924d1cd7453 (context by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
travaux dont le montant total dépasse une limite qu’Il 8 beperken tot de werken waarvan het totaal bedrag
détermine et pour lesquels il n’a pas été fait appel à un hoger is dan een door Hem te bepalen bedrag en waar-
sous-traitant. voor geen beroep is gedaan op een onderaannemer.
De même le Roi peut limiter l’application des §§ 7 et De Koning kan eveneens de toepassing van de
8 aux travaux dont le montant total dépasse une limite §§ 7 en 8 beperken tot de werken waarvan het totaal
qu’Il détermine et pour lesquels il a été fait appel à un bedrag hoger is dan een door Hem te bepalen be-
seul sous-traitant. drag en waarvoor er beroep is gedaan op één enkele
onderaannemer.
Les limitations visées aux alinéas 1er et 2 ne sont pas De beperkingen bedoeld in het eerste en tweede lid
d’application pour les travaux visés au § 1er, 1°, b), qui zijn niet van toepassing op de werken bedoeld in § 1,
doivent faire l’objet d’une déclaration préalable en vue 1°,b) die het voorwerp moeten zijn van een voorafgaande
de protéger la sécurité et la santé des travailleurs en aangifte met het oog op de bescherming van de veilig-
vertu de la loi précitée du 4 août 1996. heid en de gezondheid van de werknemers krachtens
de voormelde wet van 4 augustus 1996.
Le Roi peut déterminer sous quelles conditions De Koning kan bepalen onder welke voorwaarden
la somme due en vertu du § 8 peut être réduite ou de som die verschuldigd is ingevolge § 8 kan worden
exonérée.” verminderd of vrijgesteld.”
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
32 DOC 53 3053/001
CHAPITRE III HOOFDSTUK III
```

### chamber-doc-53-3053-001 p-bb962a39b21e1779f50d1ad1 (cited by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
§ 1er, 1°, afin d’aliéner ensuite en tout ou en partie ce bien om daarna het onroerend goed geheel of gedeeltelijk te
immobilier.”. Cela signifie que dans la version actuelle du vervreemden” gelijkstelt met de aannemer. Dit betekent
texte le particulier qui fait construire pour revendre est dat, volgens de huidige versie van de tekst, de privéper-
assimilé à un entrepreneur. L’objectif de cette mesure soon die een gebouw laat optrekken om het vervolgens
était d’assimiler à l’entrepreneur le promoteur immobi- te verkopen wordt gelijkgesteld met een aannemer. Het
lier estimant ne pas devoir faire la déclaration au motif doel van deze maatregel bestond er in de bouwpromotor
qu’il a la qualité de maître d’ouvrage et reportant cette gelijk te stellen met de aannemer, aangezien deze er
obligation sur ses sous-traitants de première ligne. La van uitging dat hij geen aangifte diende te doen omdat
clarification introduite assimile donc le promoteur immo- hij de hoedanigheid had van opdrachtgever en daardoor
bilier — maître d’ouvrage/commettant à l’entrepreneur deze verplichting overbracht op zijn onderaannemers
et confirme donc qu’il a la qualité d’entrepreneur. van de eerste lijn. De aangebrachte verduidelijking stelt
dus de bouwpromotor — opdrachtgever gelijk met een
aannemer en bevestigt dus dat hij de hoedanigheid van
aannemer heeft.
Elle vise ensuite à assimiler l’entrepreneur-com- Vervolgens beoogt zij de aannemer-opdrachtgever,
mettant à l’entrepreneur chargé de faire la déclaration gelijk te stellen met de aannemer die de aangifte van
de travaux, dès lors qu’il effectue pour lui-même les de werken moet doen, wanneer hij voor zichzelf de
travaux en question et ce pour éviter toute discussion werken uitvoert en dit om elke semantische discussie
sémantique du type peut-on se confier des travaux à uit te sluiten over de vraag of men aan zichzelf werken
soi-même et si on le peut ces travaux ont-ils un prix? kan toevertrouwen en, indien dit zo is, of deze werken
```

### chamber-doc-53-3053-001 p-6bee544de8e7c9f546bf7bac (cited by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
een prijs hebben.
Elle vise enfin à assimiler à l’entrepreneur chargé de Tenslotte worden ook de personen die in toepassing
faire la déclaration de travaux les personnes chargées van de welzijnswet werknemers van 4 augustus 1996 en
de faire des déclarations préalables en vertu de la loi du het koninklijk besluit van 25 januari 2001 betreffende de
4 août 1996 sur le bien-être des travailleurs et l’arrêté tijdelijke of mobiele bouwplaatsen een voorafgaande
royal du 25 janvier 2001 relatif aux chantiers temporaires aangifte moeten doen, gelijkgesteld met de aannemer
ou mobiles. die de aangifte van de werken moet doen.
La troisième modification procède à la réécriture du De derde wijziging betreft een herschrijving van
paragraphe 9 de l’article 30bis qui donnait compétence paragraaf 9 van artikel 30bis dat aan de Koning de
au Roi pour limiter l’application de l’obligation de décla- bevoegdheid verleende om de toepassing van de
ration des travaux et de la sanction pour non déclaration verplichting tot aangifte van de werken en de sanctie
aux travaux dont le montant total dépasse une limite wegens niet-aangifte te beperken tot de werken waar-
qu’Il détermine et pour lesquels il n’a pas été fait appel van het totaal bedrag niet hoger is dan een door Hem
à un sous-traitant. te bepalen bedrag en waarvoor geen beroep is gedaan
op een onderaannemer
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 11
Le nouveau texte permet au Roi de déterminer deux De nieuwe tekst maakt het mogelijk dat de Koning
limites: une en deçà de laquelle les travaux ne doivent twee grenzen kan vaststellen: één waarbij de werken
pas être déclarés dès lors qu’il n’y a pas recours à niet moeten worden aangegeven omdat er geen beroep
```

### chamber-doc-53-3053-001 p-d729e93dd7714a42844520fe (context by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
et pour lesquels il n’a pas été fait appel à un sous-traitant . een door Hem te bepalen bedrag en waarvoor geen beroep
is gedaan op een onderaannemer.
De même le Roi peut limiter l’application des §§ 7 et 8 aux De Koning kan eveneens de toepassing van de §§ 7 en 8
travaux dont le montant total dépasse une limite qu’Il déter- beperken tot de werken waarvan het totaal bedrag hoger is
mine et pour lesquels il a été fait appel à un seul sous-traitant. dan een door Hem te bepalen bedrag en waarvoor er beroep
is gedaan op één enkele onderaannemer.
Les limitations visées aux alinéas 1er et 2 ne sont pas De beperkingen bedoeld in het eerste en tweede lid zijn
d’application pour les travaux visés au § 1er, 1°, b), qui doivent niet van toepassing op de werken bedoeld in § 1,1°,b) die het
faire l’objet d’une déclaration préalable en vue de protéger la voorwerp moeten zijn van een voorafgaande aangifte met
sécurité et la santé des travailleurs en vertu de la loi précitée het oog op de bescherming van de veiligheid en de gezond-
du 4 août 1996”. heid van de werknemers krachtens de voormelde wet van
4 augustus 1996.”
CHAPITRE III HOOFDSTUK III
Modification de la loi du 4 août 1996 relative au bien- Wijziging van de wet van 4 augustus 1996 betreffende
être des travailleurs lors de l’éxécution de leur travail het welzijn van de werknemers bij de uitvoering van
hun werk
```

### chamber-doc-53-3053-001 p-2f8f03a2be305ce6318ae767 (context by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
définit ce que l’on entend par date de fin des travaux et définit ce que l’on entend par date de fin des travaux et
date de début et de fin d’intervention des sous-traitants. date de début et de fin d’intervention des sous-traitants.
De même, lorsque l’intervention d’un sous-traitant, De même, lorsque l’intervention d’un sous-traitant,
qui avait été déclarée à l’Office national précité, est qui avait été déclarée à l’Office national précité, est
annulée, l’entrepreneur en informe l’Office national annulée, l’entrepreneur en informe l’Office national
précité dans les quinze jours qui suivent la date de début précité dans les quinze jours qui suivent la date de début
d’intervention initialement prévue. d’intervention initialement prévue.
Pour l’application du présent paragraphe, est assimilé Pour l’application du présent paragraphe, est as-
à l’entrepreneur toute personne qui effectue ou fait similé à l’entrepreneur:
effectuer pour son propre compte des travaux visés au
```

### chamber-doc-53-3053-001 p-fa45bc888d690c3544b6d9a8 (cited by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
§ 1er, 1°, afin d’aliéner ensuite en tout ou en partie ce a) tout entrepreneur qui est son propre commet-
bien immobilier. tant c’est-à-dire qui effectue ou fait effectuer pour
son propre compte des travaux visés au § 1er, 1°,a),
afi n d’aliéner ensuite en tout ou en partie ce bien
immobilier;
b) tout entrepreneur qui effectue pour son propre
compte des travaux visés au § 1er, 1°, a);
c) pour les travaux visés au §1er, 1°, b) la personne
qui doit faire une déclaration préalable en vue de
protéger la sécurité et la santé des travailleurs en
vertu de la loi précitée du 4 août 1996.
L’Office national précité met une copie électronique L’Office national précité met une copie électronique
des déclarations reçues à la disposition du service des déclarations reçues à la disposition du service
compétent du Service public fédéral des Finances. compétent du Service public fédéral des Finances.
Ces déclarations sont mises à la disposition des Ces déclarations sont mises à la disposition des
services d’inspection visés à l’9[article 16, 1°, du Code services d’inspection visés à l’9[article 16, 1°, du Code
pénal social]9, qui le demandent. pénal social]9, qui le demandent.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 53
modaliteiten, aan voormelde Rijksdienst alle juiste modaliteiten, aan voormelde Rijksdienst alle juiste
```

### chamber-doc-53-3053-001 p-51f87849a6b8bfed755d8674 (context by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
inlichtingen verstrekken die nodig zijn om de aard inlichtingen verstrekken die nodig zijn om de aard
en de belangrijkheid van de werken te ramen en er en de belangrijkheid van de werken te ramen en er
de opdrachtgever en, in voorkomend geval, in welk de opdrachtgever en, in voorkomend geval, in welk
stadium ook, de onderaannemers van te identificeren. stadium ook, de onderaannemers van te identificeren.
Indien tijdens de uitvoering van de werken andere Indien tijdens de uitvoering van de werken andere
onderaannemers tussenkomen, moet deze aannemer onderaannemers tussenkomen, moet deze aannemer
voorafgaandelijk de voormelde Rijksdienst hiervan voorafgaandelijk de voormelde Rijksdienst hiervan
verwittigen. verwittigen.
Daartoe moet iedere onderaannemer die op zijn Daartoe moet iedere onderaannemer die op zijn
beurt een beroep doet op een andere onderaannemer, beurt een beroep doet op een andere onderaannemer,
voorafgaandelijk de aannemer daarvan schriftelijk in voorafgaandelijk de aannemer daarvan schriftelijk in
kennis stellen en hem alle juiste inlichtingen verstrekken, kennis stellen en hem alle juiste inlichtingen verstrekken,
zoals bepaald door de Koning, die nodig zijn om de zoals bepaald door de Koning, die nodig zijn om de
voormelde Rijksdienst in te lichten. voormelde Rijksdienst in te lichten.
De aannemer licht de voormelde Rijksdienst in over De aannemer licht de voormelde Rijksdienst in over
de begin- en einddatum van de werken en over de begin- de begin- en einddatum van de werken en over de begin-
en einddatum van de werken die uitgevoerd worden en einddatum van de werken die uitgevoerd worden
door de onderaannemers. De Koning bepaalt wat moet door de onderaannemers. De Koning bepaalt wat moet
worden verstaan onder einddatum van de werken en worden verstaan onder einddatum van de werken en
begin en einddatum van de werken uitgevoerd door de begin en einddatum van de werken uitgevoerd door de
```

### chamber-doc-53-3053-001 p-2f1a6b72d9902b3b0a5294fa (cited by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
onderaannemer. onderaannemer.
Op dezelfde wijze, wanneer de aan de voormelde Op dezelfde wijze, wanneer de aan de voormelde
Rijksdienst gemelde tussenkomst van een Rijksdienst gemelde tussenkomst van een
onderaannemer wordt afgezegd, licht de aannemer onderaannemer wordt afgezegd, licht de aannemer
de voormelde Rijksdienst hiervan in binnen de vijftien de voormelde Rijksdienst hiervan in binnen de vijftien
dagen na de aanvankelijk voorziene begindatum. dagen na de aanvankelijk voorziene begindatum.
Voor de toepassing van deze paragraaf, wordt met Voor de toepassing van deze paragraaf, wordt met
de aannemer gelijkgesteld, eenieder die de in § 1, 1°, de aannemer gelijkgesteld:
bedoelde werken zelf uitvoert of laat uitvoeren voor
eigen rekening om daarna het onroerend goed geheel a) ieder aannemer die zijn eigen opdrachtgever
of gedeeltelijk te vervreemden. is, dwz. de in § 1, 1°, a) bedoelde werken zelf
uitvoert of laat uitvoeren voor eigen rekening om
daarna het onroerend goed geheel of gedeeltelijk
te vervreemden
b) ieder aannemer die de in §1,1°, a) bedoelde
werken voor eigen rekening uitvoert;
c) voor de werken bedoeld in §1,1°, b) de persoon
die een voorafgaande aangifte moet doen met
het oog op de bescherming van de veiligheid en
de gezondheid van de werknemers krachtens de
```

### chamber-doc-53-3053-001 p-6a9f5a248ae3763f398aac1d (context by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
voormelde wet van 4 augustus 1996.
De voormelde Rijksdienst stelt een elektronische De voormelde Rijksdienst stelt een elektronische
kopie van de ontvangen meldingen ter beschikking van kopie van de ontvangen meldingen ter beschikking van
de bevoegde diensten van de Federale overheidsdienst de bevoegde diensten van de Federale overheidsdienst
Financiën. Financiën.
Deze meldingen worden ter beschikking gesteld van Deze meldingen worden ter beschikking gesteld van
de inspectiediensten, bedoeld in artikel 16, 1°, van het de inspectiediensten, bedoeld in artikel 16, 1°, van het
Sociaal Strafwetboek, die er om vragen. Sociaal Strafwetboek, die er om vragen.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
54 DOC 53 3053/001
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### subcontracting-act-2024-05-15 p-1ec08be3b2bb02b0975b313d (cited by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
Art. 206. Dit hoofdstuk heeft uitwerking met ingang van 1 april 2022.
HOOFDSTUK 14. - Wijziging van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### subcontracting-act-2024-05-15 p-e2f4b3dadc2c68ad4b4723c7 (context by lk-5654ec6f-922a-4032-b790-9da26377e845)

```text
Art. 207. In artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken de volgende wijzigingen aanbrengen:
1° paragraaf 2 aanvullen met een nieuw lid, luidende:
"Onder een gehele of gedeeltelijke toelating of uitsluiting naar de bedrijfstak bedoeld in het eerste lid, 1°, wordt verstaan het toelaten of uitsluiten van een gehele bedrijfstak, van een deel van een bedrijfstak of van een proportioneel deel van het totale arbeidsvolume bij een werkgever binnen de bedrijfstak.";
2° in paragraaf 4, eerste lid 1, 1°, de woorden "van de bedrijfstakken" opheffen.
```

### chamber-55-3697-016 p-f37005a40ee49da6d4d16514 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 89 Art. 89
Dans le livre 2, chapitre 1er, section 5, du Code pénal In boek 2, hoofdstuk 1, afdeling 5, van het Sociaal
social, il est inséré un article 137/5 rédigé comme suit: Strafwetboek, wordt een artikel 137/5 ingevoegd, luidende:
“Art. 137/5. L’utilisation du système de caisse “Art. 137/5. Het gebruik van het geregistreerde
enregistreuse kassasysteem
Est puni d’une sanction de niveau 3, l’employeur, son Met een sanctie van niveau 3 wordt bestraft, de werk-
préposé ou son mandataire qui n’a pas utilisé ou n’a pas gever, zijn aangestelde of zijn lasthebber die het gere-
utilisé correctement le système de caisse enregistreuse gistreerde kassasysteem zoals bedoeld in het koninklijk
visé à l’arrêté royal du 30 décembre 2009 fixant la besluit van 30 december 2009 tot het bepalen van de
définition et les conditions auxquelles doit répondre un definitie en de voorwaarden waaraan een geregistreerd
système de caisse enregistreuse dans le secteur Horeca kassasysteem in de horecasector moet voldoen, niet of
alors que les dispositions fiscales l’exigent. niet correct heeft gebruikt, terwijl de fiscale bepalingen
dit vereisen.
L’infraction est punie d’une sanction de niveau 5 Wanneer de inbreuk wetens en willens is gepleegd,
lorsqu’elle a été commise sciemment et volontairement.”. wordt ze met een sanctie van niveau 5 bestraft.”.
CHAPITRE 2 HOOFDSTUK 2
Réduction groupe-cible réduction Doelgroepvermindering collectieve
collective du temps de travail arbeidsduurvermindering
```

### chamber-55-3697-016 p-6efea747075135ce631cdd56 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 90 Art. 90
L’article 350, alinéa 3, de la loi-programme(I) du Artikel 350, derde lid, van de programmawet(I) van
24 décembre 2002, est complété par les mots “et pour 24 december 2002, wordt aangevuld met de woorden
autant que leur durée hebdomadaire moyenne normale “en voor zover hun normale, gemiddelde wekelijkse
du travail soit d’au moins 28 heures.”. arbeidsduur minimaal 28 uur bedraagt.”.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 65
```

### chamber-55-3697-016 p-05128d434c4b56545bff9048 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 91 Art. 91
Le présent chapitre entre en vigueur le 1er janvier Dit hoofdstuk treedt in werking op 1 januari 2024 en
2024 et s’applique aux réductions du temps de travail geldt voor de arbeidsduurverminderingen ingevoerd
introduites à partir du 1er novembre 2023. vanaf 1 november 2023.
CHAPITRE 3 HOOFDSTUK 3
Cotisation d’activation Activeringsbijdrage
```

### chamber-55-3697-016 p-7d91a0aaa46810d50b33aed0 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 92 Art. 92
À l’article 38, § 3septdecies, de la loi du 29 juin 1981 In artikel 38, § 3septdecies, van de wet van 29 juni
établissant les principes généraux de la sécurité sociale 1981 houdende de algemene beginselen van de sociale
des travailleurs salariés, inséré par la loi du 25 décembre zekerheid voor werknemers, ingevoegd bij de wet van
2017, et modifié en dernier lieu par la loi du 26 décembre 25 december 2017, en laatst gewijzigd bij de wet van
2022, les modifications suivantes sont apportées: 26 december 2022, worden de volgende wijzigingen
aangebracht:
a) à l’alinéa 1er, les mots “qui ne fournissent aucune a) in het eerste lid, worden de woorden “geen enkele
prestation durant un trimestre complet auprès du même prestatie leveren tijdens een volledig kwartaal bij dezelfde
employeur” sont remplacés par les mots “qui, auprès werkgever” vervangen door de woorden “bij dezelfde
du même employeur, durant un trimestre complet, ne werkgever tijdens een volledig kwartaal geen enkele
fournissent aucune prestation ou qui fournissent moins prestatie leveren of prestaties leveren die overeenkomen
que des prestations équivalentes à un tiers de la durée met minder dan een derde van de wekelijkse arbeidstijd
hebdomadaire de travail des travailleurs à temps plein van de voltijdse werknemers van dezelfde categorie in
de la même catégorie dans l’entreprise”; het bedrijf”;
b) à l’alinéa 4, les mots “de toute prestation” sont b) in het vierde lid, worden de woorden “van elke
remplacés par les mots “pour plus de 2/3 de ses pres- prestatie” vervangen door de woorden “voor meer dan
tations”, les mots “20 p.c.” sont remplacés par les mots 2/3 van zijn prestaties”, worden de woorden “20 pct.”
“50 p.c.” , les mots “15 p.c.” sont remplacés par les telkens vervangen door de woorden “50 pct.”, worden
mots “45 p.c.” et les mots “10 p.c.” sont remplacés par de woorden “15 pct.” vervangen door de woorden “45
```

### programme-act-2023-12-22 p-1fdf486a8dadd09c61a49bb4 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 89. In boek 2, hoofdstuk 1, afdeling 5, van het Sociaal Strafwetboek, wordt een artikel 137/5 ingevoegd, luidende:
"Art. 137/5. Het gebruik van het geregistreerde kassasysteem
Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die het geregistreerde kassasysteem zoals bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, niet of niet correct heeft gebruikt, terwijl de fiscale bepalingen dit vereisen.
Wanneer de inbreuk wetens en willens is gepleegd, wordt ze met een sanctie van niveau 5 bestraft.".
HOOFDSTUK 2. - Doelgroepvermindering collectieve arbeidsduurvermindering
```

### programme-act-2023-12-22 p-b15d870a67471abbabd980bf (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 90. Artikel 350, derde lid, van de programmawet(I) van 24 december 2002 wordt aangevuld met de woorden "en voor zover hun normale, gemiddelde wekelijkse arbeidsduur minimaal 28 uur bedraagt.".
```

### programme-act-2023-12-22 p-c7c5be139b0d47cb40ba3fc4 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 91. Dit hoofdstuk treedt in werking op 1 januari 2024 en geldt voor de arbeidsduurverminderingen ingevoerd vanaf 1 november 2023.
HOOFDSTUK 3. - Activeringsbijdrage
```

### programme-act-2023-12-22 p-d97c3d6c20d33364dec067cd (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 92. In artikel 38, § 3septdecies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, ingevoegd bij de wet van 25 december 2017, en laatst gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "geen enkele prestatie leveren tijdens een volledig kwartaal bij dezelfde werkgever" vervangen door de woorden "bij dezelfde werkgever tijdens een volledig kwartaal geen enkele prestatie leveren of prestaties leveren die overeenkomen met minder dan een derde van de wekelijkse arbeidstijd van de voltijdse werknemers van dezelfde categorie in het bedrijf";
b) in het vierde lid worden de woorden "van elke prestatie" vervangen door de woorden "voor meer dan 2/3 van zijn prestaties", worden de woorden "20 pct." telkens vervangen door de woorden "50 pct.", worden de woorden "15 pct." vervangen door de woorden "45 pct." en worden de woorden "10 pct." vervangen door de woorden "40 pct.";
c) in het vijfde lid worden de woorden "de verplichting had om een opleiding te volgen die georganiseerd wordt door zijn werkgever voor tenminste 15 dagen gedurende een periode van vier opeenvolgende kwartalen" vervangen door de woorden "de verplichting had om gedurende de vier eerste kwartalen een outplacementbegeleiding te volgen van 60 uur overeenkomend met de waarde van een twaalfde van de jaarlijkse bezoldiging voor het kalenderjaar voorafgaand aan de vrijstelling van prestaties en met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro, en die beantwoordt aan de kwaliteitscriteria, bepaald in artikel 11/4 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers";
d) in het achtste lid worden de woorden "de voornoemde opleiding" vervangen door de woorden "de outplacementbegeleiding of de opleiding bedoeld in de vorige leden";
e) het negende, tiende en elfde lid worden opgeheven.
```

### programme-act-2026 p-1dcaaffc59b1487d2d673a1d (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 110. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 4. - Stopzetting collectieve arbeidsduurvermindering en vierdagenweek
```

### programme-act-2026 p-b4c9390335fe96c8c31e82a7 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 111. In titel IV, hoofdstuk 7, afdeling 3, van de programmawet (I) van 24 december 2002 wordt onderafdeling 6, die de artikelen 348 tot 353 bevat, gewijzigd bij de wet van 22 december 2023, opgeheven.
```

### programme-act-2026 p-0c0236ca621fba1a471d84b1 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 112. In titel III van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen wordt hoofdstuk VI, dat de artikelen 21 tot 28 bevat, gewijzigd bij het koninklijk besluit van 21 januari 2004, opgeheven.
```

### programme-act-2026 p-5d557811a17c9fe49501c949 (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 113. Voor stelsels van arbeidsduurvermindering en/of vierdagenweek die ingevoerd worden voorafgaand aan 1 juli 2026, behouden werkgevers de mogelijkheid de doelgroepvermindering collectieve arbeidsduurvermindering en vierdagenweek, bedoeld in onderafdeling 6 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 en in titel III, hoofdstuk VI, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, zoals deze golden op 30 juni 2026, voor de resterende looptijd toe te passen.
In de in het voorgaande lid bedoelde overgangsperiode kan geen toepassing worden gemaakt van artikel 353ter van voornoemde programmawet.
```

### programme-act-2026 p-b485fbe809305ad90009620b (cited by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 114. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 5. - Wijzigingen betreffende een toekomstigbestendige digitalisering van de sociale zekerheid
```

### programme-act-2026 p-cee52ea1793b1cc34be5cfd7 (context by lk-8ba23b8a-c5e5-4365-a463-9dcbc59ae1de)

```text
Art. 115. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt een artikel 21/2 ingevoegd, luidende:
"Art. 21/2. Met ingang van 1 januari 2027 kan iedere werkgever, onverminderd de kwartaalaangifte in uitvoering van artikel 21, in ieder geval minstens maandelijks en uiterlijk de veertiende kalenderdag die volgt op de maand waarop de gegevensoverdracht betrekking heeft, de door de wet voorgeschreven loon- en prestatiegegevens die nodig zijn voor de toepassing van de sociale zekerheid overmaken aan de Rijksdienst voor Sociale Zekerheid door middel van een door deze Rijksdienst goedgekeurde elektronische techniek.
Met ingang van 1 januari 2028 wordt de in het eerste lid bedoelde gegevensoverdracht voor alle werkgevers verplicht.
De Koning kan de voorwaarden en nadere regels voor de in het eerste lid bedoelde gegevensoverdracht nader bepalen.".
```

### chamber-doc-53-3053-001 p-702ac9a3a3577e0095d41114 (context by lk-5de874c9-0586-4b20-b126-c6261cc74b9c)

```text
§ 2. Si l ’enregistrement se fait par un appareil § 2. Indien de registratie gebeurt via een registratieap-
d’enregistrement sur le chantier, les personnes visées paraat op de bouwplaats, zijn de in paragraaf 1 bedoelde
au paragraphe 1er sont responsables de la livraison, personen verantwoordelijk voor de levering, de plaatsing
de l’installation et du bon fonctionnement de l’appareil en de goede werking van het registratieapparaat op de
d’enregistrement sur le chantier temporaire ou mobile. tijdelijke of mobiele bouwplaats.
Si l’enregistrement se fait à un autre endroit, elles Indien de registratie gebeurt op een andere plaats
prennent les mesures nécessaires afin que cet enre- treffen zij de nodige maatregelen opdat deze registratie
gistrement présente les mêmes garanties que l’enre- dezelfde waarborgen biedt als de registratie die gebeurt
gistrement qui se fait sur le chantier. op de bouwplaats.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 37
Le Roi peut, après avis de la Commission de la pro- De Koning kan, na advies van de Commissie voor
tection de la vie privée, préciser les mesures visées par de bescherming van de persoonlijke levenssfeer, de
le présent paragraphe.” maatregelen bedoeld in deze paragraaf nader bepalen.”
```

### chamber-doc-53-3053-001 p-1c72b01a35c280c10ba8e305 (cited by lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 10 Art. 10
Dans la même section 4, il est inséré un article In dezelfde afdeling 4, wordt een artikel 31quinquies
31quinquies rédigé comme suit: ingevoegd, luidende:
“Art. 31quinquies. Tout entrepreneur et tout sous- “Art. 31quinquies. Elke aannemer en elke onderaan-
traitant veille à ce que les données visées à l’article nemer zorgt er voor dat de in artikel 31ter, § 2, eerste
31ter, § 2, alinéa 1er, qui se rapportent à son entreprise lid, bedoelde gegevens die betrekking hebben op zijn
soient effectivement et correctement enregistrées et onderneming, daadwerkelijk en correct worden geregis-
transmises vers la base de données. treerd en doorgestuurd naar de gegevensbank.
Tout entrepreneur ou sous-traitant qui fait appel à un Elke aannemer of onderaannemer die een beroep
sous-traitant prend des mesures afin que son cocon- doet op een onderaannemer, neemt maatregelen opdat
tractant enregistre toutes les données effectivement et zijn medecontractant alle gegevens daadwerkelijk en
correctement et les transmette vers la base de données. correct registreert en doorstuurt naar de gegevensbank.
Tout entrepreneur et tout sous-traitant veille à ce que Elke aannemer en elke onderaannemer zorgt er voor
chaque personne soit enregistrée avant de pénétrer, dat elke persoon die in zijn opdracht de tijdelijke of
pour son compte, sur le chantier temporaire ou mobile. mobiele bouwplaats zal betreden wordt geregistreerd,
vooraleer deze bouwplaats te betreden.
Le Roi peut, après avis de la Commission de la pro- De Koning kan, na advies van de Commissie voor de
tection de la vie privée, préciser les mesures visées à bescherming van de persoonlijke levenssfeer, bij een
l’alinéa 2 par arrêté délibéré en Conseil des ministres.” besluit vastgesteld na overleg in de Ministerraad, de
maatregelen bedoeld in het tweede lid nader bepalen.”
```

### chamber-doc-53-3053-001 p-7b6e36923be69ce5e564b658 (cited by lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 11 Art. 11
Dans la même section 4, il est inséré un article In dezelfde afdeling 4, wordt een artikel 31sexies
31sexies rédigé comme suit: ingevoegd, luidende:
“Art. 31sexies. § 1er. Toute personne visée à l’article “Art. 31sexies. § 1. Elke persoon bedoeld in artikel
31bis, § 1er, alinéa 1er, qui se présente sur un chantier 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke
temporaire ou mobile est tenue d’enregistrer immédia- of mobiele bouwplaats is ertoe gehouden onmiddellijk
tement et quotidiennement sa présence sur le chantier. en dagelijks zijn aanwezigheid op de bouwplaats te
registreren.
```

### chamber-doc-53-3053-001 p-4fb2e807714e17dcae9aaa37 (context by lk-5de874c9-0586-4b20-b126-c6261cc74b9c)

```text
2° la relation entre l’entrepreneur et le sous-traitant 2° de relatie tussen de aannemer en de onderaan-
auquel il fait appel; nemer waarop hij een beroep doet;
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
18 DOC 53 3053/001
3° la relation entre chaque sous-traitant et chaque 3° de relatie tussen elke onderaannemer en elke
sous-traitant suivant auquel un sous-traitant fait appel. volgende onderaannemer waarop een onderaannemer
een beroep doet.
```

### chamber-doc-53-3053-001 p-7c7e34e7df671e871663b579 (cited by lk-5de874c9-0586-4b20-b126-c6261cc74b9c)

```text
Article 10 Artikel 10
L’article 31quinquies fixe les responsabilités relatives Artikel 31quinquies bepaalt de verantwoordelijkheden
à l’enregistrement et la transmission des données vers betreffende de registratie en het doorsturen van de ge-
la base de données. D’une part, on doit veiller à ce que gevens naar de gegevensbank. Enerzijds moet er voor
l’enregistrement soit effectivement réalisé et de façon gezorgd worden dat de registratie effectief gebeurt en
correcte. On doit donc veiller à ce qu’il n’y aient pas dat ze correct verloopt. Er moet dus voor gezorgd wor-
de personnes non enregistrées sur le chantier et qu’en den dat er op de bouwplaats geen personen aanwezig
outre cet enregistrement soit réalisé de façon correcte et zijn die niet geregistreerd zijn en bovendien moet deze
mentionne les données correctes. Par ailleurs ces don- registratie op de juiste manier gebeuren en de juiste
nées doivent être transmises vers la base de données. gegevens vermelden. Tevens moeten deze gegevens
doorgestuurd worden naar de gegevensbank.
Tout entrepreneur et tout sous-traitant ont donc les Elke aannemer en elke onderaannemer hebben dan
obligations suivantes: ook de volgende verplichtingen:
1° ils doivent veiller que les données qui ont trait à 1° zij moeten er voor zorgen dat de gegevens die
leur propre entreprise soient effectivement enregistrées betrekking hebben op hun eigen onderneming daadwer-
et de façon correcte et qu’elles soient transmises vers kelijk en correct worden geregistreerd en doorgestuurd
la base de données; naar de gegevensbank;
2° ils doivent prendre des mesures afin que le cocon- 2° zij moeten maatregelen nemen opdat de mede
tractant enregistre effectivement toutes les données contractant alle gegevens daadwerkelijk en correct re-
de façon correcte et les transmettent vers la base de gistreert en doorstuurt naar de gegevensbank. Hiertoe
```

### chamber-doc-53-3053-001 p-a737d603da2feb68ec895ec6 (cited by lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
données. A cet effet des clauses spécifiques peuvent kunnen in de overeenkomsten specifieke clausules
être reprises dans les contrats. worden opgenomen.
Enfin tout entrepreneur ou sous-traitant a l’obligation Tenslotte heeft elke aannemer, respectievelijk on-
de veiller à ce que des personnes qui seront présentes deraannemer de verplichting er voor te zorgen dat
pour leur compte sur le chantier soient enregistrées personen die in zijn opdracht zullen aanwezig zijn op
avant d’accéder au chantier. de bouwplaats, geregistreerd worden, vooraleer zij de
bouwplaats betreden.
```

### chamber-doc-53-3053-001 p-50979f4bb1bd747bfff41914 (cited by lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Article 11 Artikel 11
L’article 31sexies stipule que toute personne qui Artikel 31sexies bepaalt dat elke persoon die zich
se présente sur un chantier temporaire ou mobile doit aanbiedt op een tijdelijke of mobiele bouwplaats on-
immédiatement être enregistrée. Pour ce faire, elles middellijk moet geregistreerd worden. Hiertoe moeten
doivent pouvoir disposer d’un moyen d’enregistrement zij beschikken over een met het systeem compatibel
compatible avec le système. Il est précisé dans le texte registratiemiddel. Er wordt gepreciseerd in de tekst dat
qu’il sagit des personnes visées à l’article 31bis, § 1er, het gaat om de personen bedoeld in artikel 31bis, § 1,
alinéa 1er. Il s’agit donc de toute personne qui pénètre eerste lid. Het gaat dus om alle personen die de bouw-
sur le chantier et qui y exécutera certaines tâches. plaats betreden en daar bepaalde opdrachten zullen
Cette précision est nécessaire pour éviter qu’un visiteur uitvoeren. Deze precisering is noodzakelijk om te ver-
occasionnel ou que le maître d’ouvrage (qui ne serait mijden dat een toevallige bezoeker of de opdrachtgever
pas entrepreneur pour son chantier) doive enregistrer (die geen aannemer voor zijn bouwplaats zou zijn) zijn
sa présence. aanwezigheid zou moeten registreren.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 19
L’employeur est responsable de la remise de badges De werkgever is verantwoordelijk voor de aflevering
ou d’autres moyens d’enregistrement à ses travailleurs. van de badges of andere registratiemiddelen aan zijn
Ceux-ci doivent être compatibles avec le système werknemers. Deze dienen compatibel te zijn met het op
d’enregistrement utilisé sur le chantier. de bouwplaats gebruikte registratiesysteem.
Lorsqu’il est fait appel à des indépendants, les per- Wanneer een beroep gedaan wordt op zelfstandigen
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (context by lk-5de874c9-0586-4b20-b126-c6261cc74b9c)

```text
Art. 9. In dezelfde afdeling 4, wordt een artikel 31quater ingevoegd, luidende :
"Art. 31quater. § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.
Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, de maatregelen bedoeld in deze paragraaf nader bepalen."
```

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (cited by lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (cited by lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
§ 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing.
In dat geval treffen de in § 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-5de874c9-0586-4b20-b126-c6261cc74b9c, lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### chamber-doc-53-3053-001 p-952b56f6c6975de8ab80b15a (context by lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
§ 2. L’employeur est responsable de la remise du § 2. De werkgever is verantwoordelijk voor de afle-
moyen d’enregistrement à ses travailleurs, qui est vering van het registratiemiddel aan zijn werknemers,
compatible avec l’appareil d’enregistrement utilisé sur dat compatibel is met het op de bouwplaats gebruikte
le chantier. registratieapparaat.
Le maître d’œuvre chargé de l’exécution, l’entrepre- De bouwdirectie belast met de uitvoering, de aan-
neur ou le sous-traitant qui fait appel à un indépendant nemer of de onderaannemer die een beroep doet op
est responsable de la remise du moyen d’enregistre- een zelfstandige is verantwoordelijk voor de aflevering
ment à l’indépendant, qui est compatible avec l’appareil van het registratiemiddel aan deze zelfstandige, dat
d’enregistrement utilisé sur le chantier. compatibel is met het op de bouwplaats gebruikte
registratieapparaat.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
38 DOC 53 3053/001
Le Roi détermine par arrêté délibéré en Conseil des De Koning bepaalt, na advies van de Commissie voor
ministres, après avis de la Commission de la protection de bescherming van de persoonlijke levenssfeer, bij een
de la vie privée, qui est responsable de la remise du besluit vastgesteld na overleg in de Ministerraad, voor
moyen d’enregistrement pour les autres personnes. de andere personen, wie verantwoordelijk is voor de
aflevering van het registratiemiddel.
Le Roi détermine également par arrêté délibéré en De Koning bepaalt ook, na advies van de Commissie
Conseil des ministres, après avis de la Commission de voor de bescherming van de persoonlijke levenssfeer,
la protection de la vie privée, ce qu’il faut entendre par bij een besluit vastgesteld na overleg in de Ministerraad,
```

### chamber-doc-53-3053-001 p-7204870ac59734d036634a3a (context by lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 31quinquies. Tout entrepreneur et tout sous-
traitant veille à ce que les données visées à l’article
31ter, § 2, alinéa 1er, qui se rapportent à son entre-
prise soient effectivement et correctement enregis-
trées et transmises vers la base de données.
Tout entrepreneur ou sous-traitant qui fait appel
à un sous-traitant prend des mesures afi n que son
cocontractant enregistre toutes les données effec-
tivement et correctement et les transmette vers la
base de données.
Tout entrepreneur et tout sous-traitant veille à ce
que chaque personne soit enregistrée avant de pé-
nétrer, pour son compte, sur le chantier temporaire
ou mobile.
Le Roi peut, après avis de la Commission de la
protection de la vie privée, préciser les mesures
visées à l’alinéa 2 par arrêté délibéré en Conseil
des Ministres.
```

### chamber-doc-53-3053-001 p-217734d849b8355f07c6f763 (cited by lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 31sexies. §1er. Toute personne visée à l’article
31bis, § 1er, alinéa 1er, qui se présente sur un chantier
temporaire ou mobile est tenue d’enregistrer im-
médiatement et quotidiennement sa présence sur
le chantier.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 73
het hem door de onderaannemer waarmee hij
een overeenkomst heeft gesloten ter beschikking
gestelde registratieapparaat te gebruiken en het
ter beschikking te stellen van de onderaannemers
waarop hij een beroep doet, of de registratiewijze
bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te
passen.
```

### chamber-doc-53-3053-001 p-88f86a7a1f2b5bfa4c56bf72 (context by lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
§ 2. Indien de registratie gebeurt via een
registratieapparaat op de bouwplaats, zijn de in
paragraaf 1 bedoelde personen verantwoordelijk
voor de levering, de plaatsing en de goede werking
van het registratieapparaat op de tijdelijke of mobiele
bouwplaats.
Indien de registratie gebeurt op een andere
plaats treffen zij de nodige maatregelen opdat
deze registratie dezelfde waarborgen biedt als de
registratie die gebeurt op de bouwplaats.
De Koning kan, na advies van de Commissie voor
de bescherming van de persoonlijke levenssfeer,
de maatregelen bedoeld in deze paragraaf nader
bepalen.
Art . 31quinquies . Elke aannemer en elke
onderaannemer zorgt er voor dat de in artikel 31ter,
```

### chamber-doc-53-3053-001 p-6c74bc426594fc00257ceb62 (context by lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
sonnes qui sollicitent ces indépendants doivent leur four- moeten de personen die op deze zelfstandigen een
nir des moyens d’enregistrement compatibles. Il s’agit, beroep doen hen compatibele registratiemiddelen be-
selon le cas, du maître d’œuvre chargé de l’exécution, zorgen. Het gaat hier, al naargelang het geval, om de
de l’entrepreneur ou du sous-traitant, qui a conclu un bouwdirectie belast met de uitvoering, de aannemer
contrat avec cet indépendant. of de onderaannemer die met deze zelfstandige een
overeenkomst heeft gesloten.
Lorsque d ’autres personnes que les personnes Wanneer ook andere personen dan de voormelde
mentionnées ci-dessus sont obligées d’enregistrer leur verplicht worden om hun aanwezigheid te registreren,
présence, la personne qui doit leur fournir le moyen zal de persoon die hen de registratiemiddelen moet
d’enregistrement sera désignée par arrêté royal délibéré bezorgen worden aangeduid bij in Ministerraad overlegd
en Conseil des ministres. Un même arrêté fixera les koninklijk besluit. Bij eenzelfde besluit worden de regels
règles de compatibilité avec le système. inzake de compatibiliteit met het systeem vastgesteld.
```

### chamber-doc-53-3053-001 p-e0feaf5ee280b23672ece7f2 (context by lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
cette compatibilité. wat er onder deze compatibiliteit wordt verstaan.
```

### chamber-doc-53-3053-001 p-fabb9ea35eb692d7109edf93 (cited by lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
§ 3. Si l’enregistrement se fait à un autre endroit que § 3. Indien de registratie gebeurt op een andere
le chantier, la disposition du § 1er ne s’applique pas. plaats dan de bouwplaats is de bepaling van § 1 niet
van toepassing.
Dans ce cas, les personnes visées au § 2, alinéa 1er In dat geval, treffen de in § 2, eerste tot derde lid be-
à 3, prennent les mesures nécessaires pour que l’enre- doelde personen de nodige maatregelen opdat deze re-
gistrement se fasse effectivement et qu’il présente les gistratie daadwerkelijk gebeurt en dezelfde waarborgen
mêmes garanties que l’enregistrement qui se fait sur biedt als de registratie die gebeurt op de bouwplaats.
le chantier.
Le ministre de l’Emploi contrôle si l’enregistrement De minister van Werk controleert of de registratie
présente les mêmes garanties que l’enregistrement qui dezelfde waarborgen biedt als de registratie die gebeurt
se fait sur le chantier.” op de bouwplaats.”
```

### chamber-doc-53-3053-001 p-c020a246d0b245b7d3fba42c (context by lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 12 Art. 12
Dans la même section 4, il est inséré un article 31sep- In dezelfde afdeling 4, wordt een artikel 31septies
ties, rédigé comme suit: ingevoegd, luidende:
“Art. 31septies. Sans préjudice de l’application de “Art. 31septies. Onverminderd de toepassing van
l’article 14 de la loi du 15 janvier 1990 relative à l’ins- artikel 14 van de wet van 15 januari 1990 houdende
titution et à l’organisation d’une Banque-Carrefour de oprichting en organisatie van een Kruispuntbank van
la Sécurité sociale, les inspecteurs sociaux et les ins- de sociale zekerheid mogen de sociale inspecteurs
titutions de sécurité sociale peuvent, moyennant une en de instellingen van sociale zekerheid, mits een
autorisation préalable de la section sécurité sociale du voorafgaande machtiging vanwege de afdeling sociale
comité sectoriel de la sécurité sociale et de la santé zekerheid van het sectoraal comité van de sociale ze-
visée à l’article 37 de la même loi, consulter les données kerheid en van de gezondheid bedoeld in artikel 37 van
reprises dans le système d’enregistrement, les échan- dezelfde wet, de gegevens die opgenomen zijn in het
ger entre eux et les utiliser dans le cadre de l’exercice registratiesysteem raadplegen, onderling uitwisselen en
de leurs missions attribuées en vertu de la loi. gebruiken in het kader van de uitoefening van de hun
krachtens de wet toegewezen opdrachten.
Les inspecteurs sociaux peuvent, de leur propre initia- De sociale inspecteurs mogen, op eigen initiatief
tive ou sur demande, communiquer les données visées of op verzoek, de in het eerste lid bedoelde gegevens
à l’alinéa 1er à des services d’inspection étrangers. meedelen aan buitenlandse inspectiediensten.
Le Roi détermine par arrêté délibéré en Conseil des De Koning bepaalt, na advies van de Commissie
ministres, après avis de la Commission de la protection voor de bescherming van de persoonlijke levenssfeer,
```

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (context by lk-d27f9f02-4bbc-4aff-9622-51fc2c67052b)

```text
Art. 12. In dezelfde afdeling 4 wordt een artikel 31septies ingevoegd, luidende :
"Art. 31septies. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.".
```

### flemish-vlarem-ii-1995 p-b9c4db29fbf26b73d8432dc2 (context by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 6.8.2.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-a9cfcd2b9dbb68fb6ec57196 (cited by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 6.8.3.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars.
```

### flemish-vlarem-ii-1995 p-6d8a44666367ee5cf66ec5cf (context by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 6.8.4.1. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat, mag alleen uitgevoerd worden door een erkende technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/4, 2°, van het VLAREL, op voorwaarde dat de terugwinning uitgevoerd wordt onder toezicht van een erkende technicus voor apparatuur die oplosmiddelen bevat. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

