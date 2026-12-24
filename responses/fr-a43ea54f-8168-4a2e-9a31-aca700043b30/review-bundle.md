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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 }
]
```

## lk-01eeb078-a384-4b05-b058-91b4961e1e67

- inputSha256: `ba3982a2e43f3163a6be2f93985688c816a18190f682977dc3be9bc2357600ea`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-92b5dde5909ff784005bffa3 (context), social-documents-royal-decree-1980/p-670670a69781edcec1166dbd (cited), social-documents-royal-decree-1980/p-e6c71dcfecf21bcea532604b (context), social-documents-royal-decree-1980/p-12fba3909b890de5037ffdae (context), social-documents-royal-decree-1980/p-0a08747f84ee8789f06bf1d8 (cited), social-documents-royal-decree-1980/p-763ba46b02f559ebb9566c2c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01eeb078-a384-4b05-b058-91b4961e1e67","kind":"deadline","title":"Royal decree of 8 August 1980, article 21: copies of the individual account for the worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"De werkgever moet aan de werknemer een afschrift bezorgen van de individuele rekening met de vermeldingen bedoeld in de artikelen 14 en 15, binnen twee maanden na het begin van de tewerkstelling."},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"moet door de werkgever binnen de maand nadat de wijziging in kwestie van kracht wordt, schriftelijk aan de werknemer worden medegedeeld."},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"1 maart van het volgend jaar aan de werknemer een afschrift bezorgen van de individuele rekening van het afgelopen jaar en van de tabel bedoeld in artikel 19"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"moet de werkgever aan de werknemer een afschrift van de individuele rekening voor het lopende jaar bezorgen binnen twee maanden na het eind van het kwartaal waarin de overeenkomst be"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"moet aan deze laatste een afschrift van de rekening betreffende die betaling bezorgen binnen de twee daarop volgende maanden."},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"In de uitzendbureaus zijn de werkgevers vrijgesteld, voor het personeel dat ze tewerkstellen in de hoedanigheid van uitzendkracht, van de verplichtingen bedoeld in de vorige leden."},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-0a08747f84ee8789f06bf1d8","quote":"de functie die hij hoofdzakelijk uitoefent bij de werkgever"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-0a08747f84ee8789f06bf1d8","quote":"de plaats van het werk; indien het werk niet op een vaste plaats of hoofdzakelijk op een vaste plaats verricht wordt, de vermelding dat de werknemer zijn arbeid op verschillende plaatsen verricht;"},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"Iedere wijziging van de in artikel 15, 11"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"<KB 2003-06-26/43, art. 2, 010 ; Inwerkingtreding : 25-10-2002>"},{"id":"e11","sourceId":"social-documents-royal-decree-1980","passageId":"p-0a08747f84ee8789f06bf1d8","quote":"<KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>"}],"actor":{"text":"The employer keeping individual accounts.","evidenceIds":["e1"]},"action":{"text":"Gives the worker copies of the individual account at set moments.","evidenceIds":["e1"]},"exceptions":[{"text":"Employers in temporary work agencies are exempted, for the personnel they employ as temporary agency workers, from the obligations of the preceding paragraphs (the copy within two months after the start of employment and the written notice of changes).","evidenceIds":["e6"]}],"timing":[{"text":"A copy with the data of articles 14 and 15 (such as the main function and the place of work, or that work is done at different places) within two months after employment starts.","evidenceIds":["e1","e7","e8"]},{"text":"A change to the data of article 15, 11° or 15° (the main function and related description of the work; the place of work) is communicated in writing within the month after it takes effect.","evidenceIds":["e9","e2","e7","e8"]},{"text":"A copy of the previous year's account and of the article 19 table before 1 March of the following year (the word before the date is garbled in the extraction and reads as \"vóór\", before).","evidenceIds":["e3"]},{"text":"When the contract ends, a copy for the current year within two months after the end of the quarter in which it ends.","evidenceIds":["e4"]},{"text":"For a later payment, a copy of the account for that payment within the two following months.","evidenceIds":["e5"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-670670a69781edcec1166dbd). Context passages outside the package: p-0a08747f84ee8789f06bf1d8.","The word before \"1 maart\" is extracted as replacement characters. The archived HTML is ISO-8859-1 and holds the bytes F3 F3 there, which read \"vóór\" (before); checked against the saved bytes on 9 December 2026.","Flie relevance: if a Flie table serves as the article 19 table, the worker would need a copy before 1 March; Flie's personal data export may help but is not established as sufficient.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-10-25","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 21, Art. 15. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4859c3bd-3733-499e-996c-dfd98eca403a

- inputSha256: `4cef74250f4451f9c02a372fdd6cd2fbf3d6a3f1c17b43538868dc6530b8af89`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-814109ab2cb39ad9359d9a40 (cited), social-documents-royal-decree-1980/p-eec69824dbb5009ec0310eab (cited), social-documents-royal-decree-1980/p-6ca1a3c2c354e1c67e6105f7 (context), social-documents-royal-decree-1980/p-eb14a224bdfdc42fabdc7e7f (context), social-documents-royal-decree-1980/p-388e6db5c1e7c363f5c8f432 (cited), social-documents-royal-decree-1980/p-340cfeac7f1cf70fba35bcbd (context), social-documents-royal-decree-1980/p-91d1346a07506f5295355532 (cited), social-documents-royal-decree-1980/p-a2db66a570625262d77d5569 (cited), social-documents-royal-decree-1980/p-7186d866681dd6cff7799eac (context), social-documents-royal-decree-1980/p-c6bd5646771da688815732d0 (context), social-documents-royal-decree-1980/p-8bd00c99e7c3224928aa26aa (cited), social-documents-royal-decree-1980/p-c0bdcd2d89b2875967968ffe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4859c3bd-3733-499e-996c-dfd98eca403a","kind":"obligation","title":"Royal decree of 8 August 1980, articles 22 to 25: keeping social documents for five years and where","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-eec69824dbb5009ec0310eab","quote":"De werkgever bewaart gedurende vijf jaar (het algemeen personeelsregister en het speciaal personeelsregister), de speciale personeelsregisters, de individuele rekeningen en de bijlagen ervan"},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-388e6db5c1e7c363f5c8f432","quote":"b. wat de individuele rekening betreft: vanaf het verstrijken van de periode van het bijhouden van dit document;"},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-a2db66a570625262d77d5569","quote":"bewaart de sociale documenten in zijn woonplaats of op de maatschappelijke zetel indien deze in Belgi"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-a2db66a570625262d77d5569","quote":"Art. 23. De werkgever die in Belgi"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-a2db66a570625262d77d5569","quote":"moet hij deze documenten bewaren in de in Belgi"},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-91d1346a07506f5295355532","quote":"De werkgever mag de individuele rekeningen eveneens bewaren op de zetel van het erkende sociaal secretariaat van werkgevers waarbij hij aangesloten is."},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-a2db66a570625262d77d5569","quote":"In dat geval brengt de werkgever dit vooraf bij een ter post aangetekende brief ter kennis van de in artikel 22, derde lid bedoelde ambtenaar."},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-814109ab2cb39ad9359d9a40","quote":"De werkgever mag de sociale documenten in elke reproductievorm bewaren, op voorwaarde dat ze goed leesbaar zijn en dat de gebruikte reproductievorm een doelmatig toezicht toelaat."},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-91d1346a07506f5295355532","quote":"Art. 22. De werkgever bewaart de sociale documenten:"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-91d1346a07506f5295355532","quote":"ofwel op het adres waaronder hij in Belgi"},{"id":"e11","sourceId":"social-documents-royal-decree-1980","passageId":"p-91d1346a07506f5295355532","quote":"ofwel in zijn woonplaats of op de maatschappelijke zetel indien deze in Belgi"},{"id":"e12","sourceId":"social-documents-royal-decree-1980","passageId":"p-91d1346a07506f5295355532","quote":"brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de inspectie van de sociale wetten"},{"id":"e13","sourceId":"social-documents-royal-decree-1980","passageId":"p-388e6db5c1e7c363f5c8f432","quote":"vanaf de datum van de inschrijving van de laatste verplichte vermelding;"},{"id":"e14","sourceId":"social-documents-royal-decree-1980","passageId":"p-388e6db5c1e7c363f5c8f432","quote":"wat de overeenkomst voor tewerkstelling van studenten betreft : vanaf de dag die volgt op die van het einde van de uitvoering van de overeenkomst;"},{"id":"e15","sourceId":"social-documents-royal-decree-1980","passageId":"p-388e6db5c1e7c363f5c8f432","quote":"d) voor de overeenkomst over de mobiliteitsvergoeding : vanaf de dag die volgt op die van het einde van de uitvoering van de overeenkomst over de mobiliteitsvergoeding;"},{"id":"e16","sourceId":"social-documents-royal-decree-1980","passageId":"p-388e6db5c1e7c363f5c8f432","quote":"e) voor de overeenkomst over het mobiliteitsbudget: vanaf de dag die volgt op die van het einde van de uitvoering van de overeenkomst over het mobiliteitsbudget."},{"id":"e17","sourceId":"social-documents-royal-decree-1980","passageId":"p-eec69824dbb5009ec0310eab","quote":"<KB 2019-07-17/01, art. 6, 011; Inwerkingtreding : 08-08-2019>"},{"id":"e18","sourceId":"social-documents-royal-decree-1980","passageId":"p-388e6db5c1e7c363f5c8f432","quote":"<KB 2019-07-17/01, art. 2, 011; Inwerkingtreding : 08-08-2019>"},{"id":"e19","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"}],"actor":{"text":"The employer keeping social documents.","evidenceIds":["e1"]},"action":{"text":"Retains for five years the personnel registers, the individual accounts and their annexes, and the agreements further listed in article 25 (not quoted in full).","evidenceIds":["e1"]},"conditions":[{"text":"Article 22: the documents are kept either at the address under which the employer is registered in Belgium with a social-security collecting institution, or at its domicile or registered office if in Belgium, failing which at the Belgian domicile of a natural person who keeps them as the employer's agent or appointee.","evidenceIds":["e9","e10","e11"]},{"text":"Individual accounts may also be kept at the seat of the approved social secretariat the employer is affiliated to; keeping documents at the domicile, registered office or agent's domicile, or at the social secretariat, requires prior notice by registered letter to the district head inspector of the social laws inspectorate.","evidenceIds":["e6","e12"]},{"text":"Article 23: an employer that no longer employs workers in Belgium keeps the documents at its domicile or registered office if in Belgium; if it has none, at the Belgian domicile of a natural person acting as its agent or appointee, with prior notice by registered letter to the official of article 22, third paragraph.","evidenceIds":["e4","e3","e5","e7"]},{"text":"Documents may be kept in any form of reproduction if legible and allowing effective supervision.","evidenceIds":["e8"]}],"timing":[{"text":"For the individual account, the retention period runs from the end of the period during which it is kept.","evidenceIds":["e2"]},{"text":"For the general and special personnel registers, it runs from the date of the last mandatory entry.","evidenceIds":["e13"]},{"text":"For the student employment agreement, the mobility allowance agreement and the mobility budget agreement, it runs from the day after the end of the performance of the agreement (article 2, 2°, c to e). Article 2 names no starting point for the annexes to the individual account, the home-work agreements or the professional immersion agreements that article 25 also lists.","evidenceIds":["e14","e15","e16"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-a2db66a570625262d77d5569). Context passages outside the package: p-388e6db5c1e7c363f5c8f432, p-814109ab2cb39ad9359d9a40, p-91d1346a07506f5295355532, p-eec69824dbb5009ec0310eab.","9 December 2026 follow-up: the start of the retention period for the other documents is now reproduced from article 2, 2°, c to e. Quotes stop before replacement characters; articles 22 and 23 were read in full in the extracted text.","Flie relevance: if Flie data serve as annexes such as the article 19 table, a five-year retention may apply, which interacts with Flie's retention and erasure settings (REG privacy entry). Not established.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-08-08","evidenceIds":["e17","e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 25, Art. 2, Art. 23, Art. 22, Art. 24. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5

- inputSha256: `ff5ed210f5a3df561111465a1d55286612ad2544eb492778571f201ff3198817`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-388e6db5c1e7c363f5c8f432 (context), social-documents-royal-decree-1980/p-340cfeac7f1cf70fba35bcbd (cited), social-documents-royal-decree-1980/p-8631a1a65a67b0d5fd88dff9 (context), social-documents-royal-decree-1980/p-0a08747f84ee8789f06bf1d8 (context), social-documents-royal-decree-1980/p-763ba46b02f559ebb9566c2c (cited), social-documents-royal-decree-1980/p-8180cfd4cdae47961609e242 (cited), social-documents-royal-decree-1980/p-c9d26a45a0105674989d6ad4 (context), social-documents-royal-decree-1980/p-c6bd5646771da688815732d0 (context), social-documents-royal-decree-1980/p-8bd00c99e7c3224928aa26aa (cited), social-documents-royal-decree-1980/p-c0bdcd2d89b2875967968ffe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5","kind":"obligation","title":"Royal decree of 8 August 1980, articles 3 and 16: content of the individual account","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever moet per jaar voor iedere werknemer een individuele rekening bijhouden."},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"Art. 16. De individuele rekening vermeldt betreffende de sommen betaald of verschuldigd aan de werknemer:"},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal dagen waarop werkelijk arbeid verricht werd;"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die als arbeidsdagen beschouwd of met arbeidsdagen gelijkgesteld worden"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"en de reden van de inactiviteit;"},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal normale arbeidsuren, namelijk deze waarvoor geen verhoging van het loon verschuldigd is krachtens artikel 29 van de arbeidswet van 16 maart 1971;"},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal uren waarvoor een verhoging van het loon wordt betaald, ingedeeld volgens de toegepaste verhogingspercentages;"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-8180cfd4cdae47961609e242","quote":"de reden en het bedrag van elke betaling die de werkgever aan de werknemer heeft gedaan, hetzij ingevolge zijn dienstbetrekking, zoals de vergoeding voor reis- of verblijfskosten"},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-8180cfd4cdae47961609e242","quote":"het aantal dagen van inactiviteit bedoeld in"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-8180cfd4cdae47961609e242","quote":"Onder kwartaal, wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in"},{"id":"e11","sourceId":"social-documents-royal-decree-1980","passageId":"p-8180cfd4cdae47961609e242","quote":"het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;"},{"id":"e12","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"},{"id":"e13","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"<KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003>"},{"id":"e14","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"}],"actor":{"text":"Every employer within the scope of the decree, for each worker.","evidenceIds":["e1"]},"action":{"text":"Keeps an individual account per year that records, for sums paid or due to the worker, among other things the number of days actually worked, the days of normal activity not worked but treated as or assimilated to work days with the reason for the inactivity, the normal hours and the hours paid with a wage increase by increase percentage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The account also records, per payment period, the reason and amount of each payment, such as travel or subsistence allowances; per quarter (as defined in the article), among other things the days of inactivity by reason; and yearly totals such as the amounts on which social-security contributions are calculated.","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"The decree states entry into force on 1 January 1981.","evidenceIds":["e12"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-340cfeac7f1cf70fba35bcbd, p-763ba46b02f559ebb9566c2c, p-8180cfd4cdae47961609e242, p-8bd00c99e7c3224928aa26aa).","Article 16 lists more items than summarised here; read the whole article. Exemptions in article 19 are a separate proposition.","Flie relevance: Flie time records (days worked, absence reasons, overtime hours) are inputs to the individual account usually produced by a social secretariat; Flie does not produce the individual account.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 16. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3

- inputSha256: `1c4eae8246be58fb8f98cb82c807f9c3ea1e72086ca9e3d24cc6dc59166a4800`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-388e6db5c1e7c363f5c8f432 (context), social-documents-royal-decree-1980/p-340cfeac7f1cf70fba35bcbd (cited), social-documents-royal-decree-1980/p-8631a1a65a67b0d5fd88dff9 (cited), social-documents-royal-decree-1980/p-71e7d33f2123164fba734355 (context), social-documents-royal-decree-5-1978/p-1701321579b8bfee4dbd8c17 (context), social-documents-royal-decree-5-1978/p-b766be45c2b4e56bcf23d7ee (cited), social-documents-royal-decree-5-1978/p-cb6a4bd79e910ba3b9198a62 (context), dimona-royal-decree-2002/p-c9add839c3a5e69398edb453 (context), dimona-royal-decree-2002/p-383c723c1867d3d705485d7c (cited), dimona-royal-decree-2002/p-600810abf268859626c60a7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3","kind":"exception","title":"Royal decree of 8 August 1980, articles 3 and 3bis: Dimona replaces the general personnel register","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten krachtens het koninklijk besluit van 5 november 2002"},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"moet enkel een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II."},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever die geen onmiddellijke aangifte van tewerkstelling moet verrichten"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"algemeen personeelsregister bedoeld in onderafdeling 1 van hoofdstuk II en eveneens een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II."},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"Inwerkingtreding : 01-01-2003"},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-8631a1a65a67b0d5fd88dff9","quote":"wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2"},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-8631a1a65a67b0d5fd88dff9","quote":"Inwerkingtreding : 01-10-2001"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden."},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"moet, voor alle werknemers die uitgesloten worden uit het toepassingsgebied van hetzelfde besluit,"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-8631a1a65a67b0d5fd88dff9","quote":"van het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling"},{"id":"e11","sourceId":"dimona-royal-decree-2002","passageId":"p-383c723c1867d3d705485d7c","quote":"Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven."},{"id":"e12","sourceId":"dimona-royal-decree-2002","passageId":"p-383c723c1867d3d705485d7c","quote":"Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven."},{"id":"e13","sourceId":"dimona-royal-decree-2002","passageId":"p-383c723c1867d3d705485d7c","quote":"Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003"},{"id":"e14","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"<KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003>"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"<W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>"},{"id":"e16","sourceId":"dimona-royal-decree-2002","passageId":"p-383c723c1867d3d705485d7c","quote":"<Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003>"},{"id":"e17","sourceId":"social-documents-royal-decree-1980","passageId":"p-8631a1a65a67b0d5fd88dff9","quote":"<Ingevoegd bij KB 2001-10-01/32, art. 1; Inwerkingtreding : 01-10-2001>"}],"actor":{"text":"An employer that must make the immediate declaration of employment (Dimona) under the royal decree of 5 November 2002.","evidenceIds":["e1"]},"action":{"text":"Keeps only a special personnel register, in the cases set out in subsection 2 of chapter II (so no general personnel register).","evidenceIds":["e2"]},"conditions":[{"text":"An employer that does not have to make the immediate declaration keeps, for all workers excluded from the scope of that decree, one general personnel register and, in the cases of subsection 2, also a special personnel register.","evidenceIds":["e3","e9","e4"]},{"text":"Article 4 § 1bis of royal decree No. 5 empowers the King to exempt employers that communicate the prescribed data to the social-security collecting institution from keeping a general personnel register for the workers whose data are communicated.","evidenceIds":["e8"]},{"text":"Article 3bis (inserted in 2001) still refers to the earlier royal decrees of 22 February 1998 and 24 September 1998 on the immediate declaration: the employer covered by them is exempted from the personnel register on condition that it communicated the data listed in article 2 of that decree to the collecting institution. Both decrees were repealed by article 12quater of the Dimona royal decree of 5 November 2002 (inserted by the Act of 24 December 2002, in force 1 January 2003), so article 3bis now points to repealed decrees and the exemption for Dimona employers rests on article 3, § 1.","evidenceIds":["e6","e10","e11","e12","e13"]}],"timing":[{"text":"The Justel amendment notes give entry into force on 1 January 2003 for the article 3 wording and 1 October 2001 for article 3bis.","evidenceIds":["e5","e7"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49, rq-b0c18e728742a4cc86f09533901e19bb (p-340cfeac7f1cf70fba35bcbd, p-8631a1a65a67b0d5fd88dff9, p-b766be45c2b4e56bcf23d7ee).","9 December 2026, archived texts: Justel's current pages of both decrees show no amendment after the text updates of the saved copies (see the source lines). Entry-into-force dates are still taken from Justel amendment notes and were not checked in the Gazette.","Flie relevance: Flie does not replace Dimona; a construction employer that makes Dimona declarations is not by this article required to keep a general personnel register in Flie.","9 December 2026 follow-up: the status of the two 1998 decrees named in article 3bis was settled from the saved Dimona royal decree of 5 November 2002 (dimona-royal-decree-2002, art. 12quater): both are repealed from 1 January 2003, the date on which the present article 3 took effect. Article 3bis itself has not been repealed in the consolidated text.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 4, Art. 12quater, Art. 3bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-77887598-62cb-4873-8ea4-a2f37c22e55c

- inputSha256: `52c1ef05093af0dd3535a8fa84319df32d16886f6360f1c397d0b4fa02247649`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-388e6db5c1e7c363f5c8f432 (context), social-documents-royal-decree-1980/p-340cfeac7f1cf70fba35bcbd (cited), social-documents-royal-decree-1980/p-8631a1a65a67b0d5fd88dff9 (context), social-documents-royal-decree-1980/p-71e7d33f2123164fba734355 (context), social-documents-royal-decree-1980/p-89404adfc4f17cb6be82128e (cited), social-documents-royal-decree-1980/p-4443cdaacd3e6936ddcfae5a (cited), social-documents-royal-decree-1980/p-047494e5bd5135ed1e27d7a4 (cited), social-documents-royal-decree-1980/p-2208dc3ff4f4eb6206dc9337 (cited), social-documents-royal-decree-1980/p-e17196f95e0223ebe5e8f9a1 (cited), social-documents-royal-decree-1980/p-2daae62c908d993830b406c7 (context), social-documents-royal-decree-1980/p-d87e140e171d874ffdbaab6a (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-77887598-62cb-4873-8ea4-a2f37c22e55c","kind":"obligation","title":"Royal decree of 8 August 1980, articles 3, § 2 and 5 to 10: the general personnel register","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever die geen onmiddellijke aangifte van tewerkstelling moet verrichten"},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-89404adfc4f17cb6be82128e","quote":"Het algemeen personeelsregister vermeldt :"},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-89404adfc4f17cb6be82128e","quote":"de aanvangsdatum van de tewerkstelling;"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-89404adfc4f17cb6be82128e","quote":"j) de datum van de be"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-4443cdaacd3e6936ddcfae5a","quote":"moeten in het algemeen personeelsregister niet worden ingeschreven indien de werkgever voor al zijn werknemers individuele identificatiefiches bijhoudt en hij :"},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-e17196f95e0223ebe5e8f9a1","quote":"moeten de werkgevers het algemeen personeelsregister op een gemakkelijk toegankelijke plaats bijhouden zodat de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit op elk ogenblik er inzage kunnen van nemen."},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-d87e140e171d874ffdbaab6a","quote":"ofwel aan werken opgesomd in artikel 1 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mag het algemeen personeelsregister evenwel bijhouden, ofwel:"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-d87e140e171d874ffdbaab6a","quote":"houdt op die plaats het algemeen personeelsregister bij."},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-d87e140e171d874ffdbaab6a","quote":"brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de Inspectie van de sociale wetten"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"voor alle werknemers die uitgesloten worden uit het toepassingsgebied van hetzelfde besluit"},{"id":"e11","sourceId":"social-documents-royal-decree-1980","passageId":"p-047494e5bd5135ed1e27d7a4","quote":"elke andere vermelding, de vermeldingen van artikel 5, 1"},{"id":"e12","sourceId":"social-documents-royal-decree-1980","passageId":"p-047494e5bd5135ed1e27d7a4","quote":"uiterlijk op het tijdstip van de tewerkstelling van de werknemer de vermeldingen van artikel 5, 2"},{"id":"e13","sourceId":"social-documents-royal-decree-1980","passageId":"p-047494e5bd5135ed1e27d7a4","quote":"binnen zeven kalenderdagen na de dag van de be"},{"id":"e14","sourceId":"social-documents-royal-decree-1980","passageId":"p-2208dc3ff4f4eb6206dc9337","quote":"De werkgever die op meerdere plaatsen werknemers tewerkstelt, houdt het algemeen personeelsregister bij, ofwel :"},{"id":"e15","sourceId":"social-documents-royal-decree-1980","passageId":"p-2208dc3ff4f4eb6206dc9337","quote":"der plaatsen van het werk;"},{"id":"e16","sourceId":"social-documents-royal-decree-1980","passageId":"p-2208dc3ff4f4eb6206dc9337","quote":"brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de Inspectie van de sociale wetten"},{"id":"e17","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"<KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003>"},{"id":"e18","sourceId":"social-documents-royal-decree-1980","passageId":"p-89404adfc4f17cb6be82128e","quote":"<KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"An employer that does not have to make the immediate declaration of employment.","evidenceIds":["e1"]},"action":{"text":"Keeps, for all its workers excluded from the scope of the Dimona decree of 5 November 2002, one general personnel register listing, among other things, the start date and the end date of employment, at an easily accessible place where supervising officials can inspect it at any time.","evidenceIds":["e10","e2","e3","e4","e6"]},"conditions":[{"text":"Article 8: an employer employing its workers at one place keeps the general personnel register at that place; an employer employing its workers usually fewer than five consecutive working days at one place, or on works listed in article 1 of the Act of 6 April 1960 on construction works, may instead keep it at its registered social-security address in Belgium or at its domicile or registered office in Belgium (failing which at an agent's or appointee's Belgian domicile), after prior notice by registered letter to the district head inspector of the social laws inspectorate.","evidenceIds":["e8","e7","e9"]},{"text":"Article 9: an employer employing workers at several places keeps the general personnel register at its registered social-security address in Belgium, at one of the places of work, or at its domicile or registered office in Belgium (failing which at the Belgian domicile of a natural person keeping it as its agent or appointee); keeping it at one of the places of work or at a domicile or registered office requires prior notice by registered letter to the district head inspector of the social laws inspectorate.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"Certain data need not be entered if the employer keeps individual identification sheets for all workers and meets the further conditions of article 6.","evidenceIds":["e5"]}],"timing":[{"text":"Article 7: the employer entries of article 5, 1° are made before any other entry; the worker entries of article 5, 2°, a to i at the latest when the worker starts work; and the end date of article 5, 2°, j within seven calendar days after the day the contract ends.","evidenceIds":["e11","e12","e13"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-340cfeac7f1cf70fba35bcbd, p-4443cdaacd3e6936ddcfae5a, p-89404adfc4f17cb6be82128e, p-e17196f95e0223ebe5e8f9a1). Context passages outside the package: p-d87e140e171d874ffdbaab6a.","Mostly relevant to employers outside Dimona; see the article 3 proposition. The full list of entries in article 5 was not reproduced.","Flie relevance: limited, because Dimona employers keep no general register.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: on two MINOR reviews, the action now limits the register to the workers excluded from the Dimona decree (art. 3, § 2), a timing claim records the entry deadlines of art. 7, and a condition records the art. 9 places for an employer with several places of work; the title names the articles now read. Quotes avoid the replacement characters of the extraction."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e17","e18"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 5, Art. 6, Art. 10, Art. 8, Art. 7, Art. 9. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7a70ee11-dfd9-484f-9035-9d54d5ab9773

- inputSha256: `07bc13069111c8b33c58bbd9965ef980b05044660f94ba776813e2c8c6394ed8`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-1054aae2b4bd744528831223 (context), social-penal-code-2010/p-3b8f344c111a64a9a6ecb2cf (cited), social-penal-code-2010/p-8e81f81115e09f3881c22896 (cited), social-penal-code-2010/p-57b0d4d4157162c0c3cbbb24 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a70ee11-dfd9-484f-9035-9d54d5ab9773","kind":"obligation","title":"Social Penal Code, article 171/6: mandatory training free of charge and during working time","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-3b8f344c111a64a9a6ecb2cf","quote":"§ 1. Wordt bestraft met een sanctie van niveau 3, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-3b8f344c111a64a9a6ecb2cf","quote":"Europese Unie, aan zijn werknemer niet kosteloos de opleidingen aanbiedt wanneer die noodzakelijk zijn voor de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-3b8f344c111a64a9a6ecb2cf","quote":"werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-3b8f344c111a64a9a6ecb2cf","quote":"door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-3b8f344c111a64a9a6ecb2cf","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-8e81f81115e09f3881c22896","quote":"§ 2. Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-8e81f81115e09f3881c22896","quote":"1° buiten de werkuren de opleidingen verstrekt die noodzakelijk zijn voor de werknemer om het werk waarvoor"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-8e81f81115e09f3881c22896","quote":"1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, zonder dat hij aantoont dat het"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-8e81f81115e09f3881c22896","quote":"organiseren ervan tijdens de werkuren onmogelijk is;"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-8e81f81115e09f3881c22896","quote":"collectieve arbeidsovereenkomsten en de paritaire comités, niet in aanmerking neemt als arbeidsduur."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-8e81f81115e09f3881c22896","quote":"(1)<Ingevoegd bij W 2022-10-07/09, art. 37, 056; Inwerkingtreding : 10-11-2022>"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-8e81f81115e09f3881c22896","quote":"Voor de in de het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-8e81f81115e09f3881c22896","quote":"<Ingevoegd bij W 2022-10-07/09, art. 37, 056; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 3 sanction for not offering free of charge training that the worker needs to do the job and that the employer must provide under law or a collective agreement (with reference to EU law).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"A level 2 sanction applies for providing such training outside working hours without showing it was impossible during working hours, or for not counting it as working time.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"Inserted by the Act of 7 October 2022, in force 10 November 2022.","evidenceIds":["e11"]}],"quantities":[{"text":"For the infringements of § 1 and of § 2 alike, the fine is multiplied by the number of workers concerned.","evidenceIds":["e5","e12"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-3b8f344c111a64a9a6ecb2cf, p-8e81f81115e09f3881c22896).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: if a company records mandatory safety training in Flie, the time spent should be recordable as working time; the company decides which training is mandatory.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 171/6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-da21432f-bb3d-45d2-b8de-f4257d203351

- inputSha256: `4bb323aa3866f0211f224989b0cefcecae65835ada544c102e8b862df8ebbe65`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-810194da1ba63880aac46468 (context), social-security-act-1969/p-8376d1754d4c32ad1275def3 (cited), social-security-act-1969/p-f9f25d3289a96e8c88a923d4 (context), social-security-principles-act-1981/p-b2cfedfe4385b85aac5c462e (context), social-security-principles-act-1981/p-bd5f5165c1b500f2e87a06f7 (cited), social-security-principles-act-1981/p-b4a20e703a42984a6a269f31 (context), social-security-principles-act-1981/p-72683a7678a26b353292b6ef (context), social-security-principles-act-1981/p-55fc8a3e786fbe58d706d3a7 (cited), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da21432f-bb3d-45d2-b8de-f4257d203351","kind":"definition","title":"Social security contributions are calculated on wages as defined by the Wage Protection Act, with listed exclusions (art. 14)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"De bijdragen voor sociale zekerheid worden berekend op grond van het loon van de werknemer."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij in Ministerraad overlegd besluit, verruimen of beperken."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"wordt uitgesloten uit het loonbegrip.]5"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"zijn uitgesloten uit het loonbegrip ten belope van het bedrag bepaald in artikel 38,"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3,"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"de netto-vergoedingen voor de overuren in de horecasector"},{"id":"e9","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"De werkgever is een bijzondere bijdrage van 33 % verschuldigd op het bedrag van de niet-recurrente resultaatsgebonden voordelen"},{"id":"e10","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"en dit ten belope van een plafond van [25 3.169 euro]25 per kalenderjaar, per werknemer bij elke werkgever die hem in dienst heeft."},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"Een solidariteitsbijdrage van 13,07 % is eveneens verschuldigd door de werknemer op het in het eerste lid bedoelde bedrag"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"is gekoppeld aan de gezondheidsindex van de maand november 2012. Vanaf 1 januari 2013 wordt dit bedrag jaarlijks op 1 januari aangepast volgens de volgende formule"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"Het aldus berekende bedrag wordt op de hogere euro afgerond."},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-55fc8a3e786fbe58d706d3a7","quote":"(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>"},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-55fc8a3e786fbe58d706d3a7","quote":"(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"<W 2019-03-17/05, art. 19, 073; Inwerkingtreding : 01-03-2019>"},{"id":"e17","sourceId":"social-security-principles-act-1981","passageId":"p-55fc8a3e786fbe58d706d3a7","quote":"<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>"}],"actor":{"text":"Employers liable for social security contributions on their employees.","evidenceIds":["e1"]},"action":{"text":"Calculate contributions on the employee's wage, the wage concept being that of art. 2 of the Act of 12 April 1965, which the King may widen or narrow.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Mobility allowance under the Act of 30 March 2018 (§ 3ter) and the balance of the mobility budget under the Act of 17 March 2019 (§ 3quater) are excluded from the wage concept.","evidenceIds":["e3","e4"]},{"text":"§ 3: the non-recurring result-related benefits of chapter II of the Act of 21 December 2007 (interprofessional agreement 2007-2008; the CBA 90 bonus) and the equivalent scheme for autonomous public companies of the Act of 24 July 2008 are excluded from the wage concept up to the amount set in art. 38, § 3novies, of the Act of 29 June 1981. That paragraph sets a ceiling of EUR 3,169 per calendar year, per worker, with each employer that employs the worker (amount as amended with effect from 1 January 2016), linked to the health index of November 2012 and adjusted every 1 January from 2013 by multiplying the base amount by the health index of November of the previous year and dividing by that of November 2012, rounded up to the next euro. Up to the same ceiling the employer owes a special contribution of 33 pct. and the worker a solidarity contribution of 13.07 pct. on these benefits. The indexed amount applying in a given year is not archived and stays unknown; the annotation on the § 3novies text also carries a repeal date of 31 December 2012 whose scope was not resolved here.","evidenceIds":["e5","e6","e9","e10","e11","e12","e13","e14","e15"]},{"text":"§ 3bis: the flexi-wage, the flexi holiday pay and the net pay for overtime in the hospitality sector under the Act of 16 November 2015 are excluded from the wage concept.","evidenceIds":["e7","e8"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The 'mobiliteitsvergoeding' of the Act of 30 March 2018 (cash for car) is not the PC 124 travel/mobility allowance; the sector mobility allowance is treated in art. 19, § 2, 4°, of the royal decree of 28 November 1969 (lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f).","The implementing royal decrees are not part of this source. The King's widening and narrowing of the wage concept (§ 2) is in art. 19 of the royal decree of 28 November 1969, recorded in separate propositions, for example lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657 (holiday pay), lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f (travel reimbursements and sector mobility allowance) and lk-efcbca33-67b6-4dd6-be8c-bef67414e55c (gifts).","LR5 improvement 2026-12-11: the § 3 (non-recurring result-related benefits, up to the art. 38, § 3novies amount; see the next line) and § 3bis (flexi-wage, flexi holiday pay, net hospitality overtime pay) exclusions of the cited passage are now recorded instead of being called not analysed; the mobility exclusions were split into their own entry unchanged in substance.","LR5 improvement 2026-12-11 (re-review): the earlier statement that the art. 38, § 3novies, amount is not archived was wrong; the base ceiling, its indexation formula and the 33 pct. and 13.07 pct. contributions are now recorded from social-security-principles-act-1981 (p-bd5f5165c1b500f2e87a06f7, annotations in p-55fc8a3e786fbe58d706d3a7). Only the indexed amount for a given year stays unknown. Annotation 18 on the § 3novies text reads 'Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012' while annotation 25 changes the amount from 1 January 2016; the scope of that repeal note was not resolved here. Pointers to the art. 19 royal-decree propositions were added to the limitations; no relationship was added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-03-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 14, Art. 38. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f19c68bc-a7bb-4e08-b13a-3dd5fd746acc

- inputSha256: `a5589afcc1d13e06f2cd923c424632e21d0f89c17087f1a94abf63e3ab245001`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-810194da1ba63880aac46468 (context), social-security-act-1969/p-8376d1754d4c32ad1275def3 (cited), social-security-act-1969/p-f9f25d3289a96e8c88a923d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f19c68bc-a7bb-4e08-b13a-3dd5fd746acc","kind":"obligation","title":"Employer must prove the reality of costs it bears when contested, otherwise RSZ may issue an additional declaration (art. 14, § 4)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"<W 2009-12-23/04, art. 64, 039; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"When the reality of costs borne by the employer is contested, proves them with supporting documents or, failing that, other means allowed by common law except the oath.","evidenceIds":["e1"]},"conditions":[{"text":"Without conclusive evidence from the employer, RSZ may, on a proposal of the inspection services after hearing the employer, make an additional declaration ex officio.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Relevant to expense reimbursements recorded in Flie; which reimbursements count as employer costs rather than wages was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 14. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bd81063a-f1d4-4e7d-9f43-bb2df75afc68

- inputSha256: `da612240067ae8b73e6dff0fb2bbdf2adf346a8b4e24069b1eb365d4017687c6`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-671e9215b59ab1a41035326c (context), social-security-act-1969/p-130787ec50606974ba1ea198 (cited), social-security-act-1969/p-b0f8b548ac55bd3d30918ff5 (context), rsz-royal-decree-1969/p-a23de48b22f3a18cfcd429b6 (context), rsz-royal-decree-1969/p-0189465e4133c72be59aba2c (cited), rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd81063a-f1d4-4e7d-9f43-bb2df75afc68","kind":"obligation","title":"Employer that stops employing insured staff for at least a calendar quarter must notify RSZ (art. 21bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-130787ec50606974ba1ea198","quote":"De werkgever die deze hoedanigheid verliest doordat hij ophoudt, gedurende ten minste een burgerlijk kwartaal, verzekeringsplichtig personeel tewerk te stellen moet, binnen de door de Koning vastgestelde termijn, de Rijksdienst voor sociale zekerheid daarvan in kennis stellen."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"uiterlijk de laatste dag van de maand volgend op het volledig kalenderkwartaal tijdens hetwelk hij geen onderworpen personeel heeft tewerkgesteld."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"<KB 2000-07-20/47, art. 1, 093; Inwerkingtreding : 01-10-2000>"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-0189465e4133c72be59aba2c","quote":"<KB 2000-07-20/47, art. 1, 093; Inwerkingtreding : 01-10-2000>"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-130787ec50606974ba1ea198","quote":"<Ingevoegd bij W 1999-01-25/32, art. 63; Inwerkingtreding : 16-02-1999>"}],"actor":{"text":"An employer that ceases to employ staff subject to social security for at least one calendar quarter.","evidenceIds":["e1"]},"action":{"text":"Notifies RSZ that it has lost its employer status.","evidenceIds":["e1"]},"timing":[{"text":"Within the term set by the King.","evidenceIds":["e1"]},{"text":"Royal decree of 28 November 1969, art. 33, last paragraph of § 2 (inserted by the royal decree of 20 July 2000, in force 1 October 2000 according to the Justel footnote): the employer informs RSZ under article 21bis of the Act at the latest on the last day of the month following the complete calendar quarter during which it employed no staff subject to social security.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source; apart from art. 33 of the royal decree of 28 November 1969 (see the 2026-12-12 improvement), they were not verified here.","LR5 improvement 2026-12-12: added the term set by the King from the archived royal decree of 28 November 1969 (rsz-royal-decree-1969, art. 33, p-0189465e4133c72be59aba2c): at the latest on the last day of the month following the complete calendar quarter without staff subject to social security. The form and channel of the notification were not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2000-10-01","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 33, Art. 21bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-33c9a0cc-fc6f-4abf-8b9c-419fcadb458a

- inputSha256: `a3b924813d743753e2ad5a29675162ec45a1fca55e583eb8bf65f6021d528e10`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-130787ec50606974ba1ea198 (context), social-security-act-1969/p-b0f8b548ac55bd3d30918ff5 (cited), social-security-act-1969/p-0d97cb2941bb2f5199c4cefb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33c9a0cc-fc6f-4abf-8b9c-419fcadb458a","kind":"financial","title":"RSZ assesses contributions ex officio when the declaration is missing, incomplete or wrong (art. 22)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-b0f8b548ac55bd3d30918ff5","quote":"Wanneer geen dan wel een onvolledige of onjuiste (driemaandelijkse) aangifte is gedaan, bepaalt de Rijksdienst voor maatschappelijke zekerheid ambtshalve het bedrag van de verschuldigde bijdragen"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-b0f8b548ac55bd3d30918ff5","quote":"Van het bedrag van de aldus vastgestelde schuldvordering wordt de werkgever (of de curator) bij aangetekende brief kennis gegeven."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-b0f8b548ac55bd3d30918ff5","quote":"op kosten van de nalatig werkgever of zijn mandataris, (of op kosten van de nalatige curator) de vereiste aangifte ambtshalve laten opmaken door de ambtenaren bedoeld in artikel 31."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-b0f8b548ac55bd3d30918ff5","quote":"<W 2008-12-22/32, art. 92, 3°, 038; Inwerkingtreding : 01-01-2009>"}],"actor":{"text":"RSZ, regarding an employer (or receiver) whose quarterly declaration is missing, incomplete or incorrect.","evidenceIds":["e1"]},"action":{"text":"Determines the contributions due ex officio from available data or information the employer must provide, and notifies the claim by registered letter.","evidenceIds":["e1","e2"]},"conditions":[{"text":"RSZ may also have the declaration or corrections drawn up ex officio at the expense of the negligent employer or its mandatary.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 22. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f7cb73bd-ec84-418a-a547-8644c449450b

- inputSha256: `b940fe3c8b67eaf310cb206ad0a954c79084ef3cea9959f7b7d925e5b35270ce`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-35f4577aaa34a59e285a205a (context), social-security-act-1969/p-e1d9374d5a02c4b78b0c6158 (cited), social-security-act-1969/p-9552b0ce95cba5d65e815e13 (context), social-security-act-1969/p-e096c8a52d5fcff323f2512e (context), social-security-act-1969/p-3c5c5833047c2bd64037e613 (cited), social-security-act-1969/p-26ab3a3846c44105ffb6ac15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7cb73bd-ec84-418a-a547-8644c449450b","kind":"prohibition","title":"Employer may not recover from the employee contributions it failed to withhold in time, and must make good the employee's loss (art. 26)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-e1d9374d5a02c4b78b0c6158","quote":"De werkgever mag op de werknemer niet de werknemersbijdrage verhalen, waarvan hij de inhoudingen te gepasten tijde zou nagelaten hebben te verrichten."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-e1d9374d5a02c4b78b0c6158","quote":"De werkgever is verplicht het nadeel te herstellen dat de werknemer heeft geleden ingevolge de nalatigheid of de vertraging bij de overdracht van de bijdragen."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-3c5c5833047c2bd64037e613","quote":"Inwerkingtreding : 1 januari 1970"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"May not recover from the employee an employee contribution it failed to withhold at the proper time.","evidenceIds":["e1"]},"conditions":[{"text":"The employer must repair the loss the employee suffers through negligence or delay in transferring contributions.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1970-01-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b

- inputSha256: `172ff5e21fb413c3bcda49b9ca170547246ec03664f142ce2209eae549de1af9`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-cec8c37407e9febb72c504eb (context), social-security-act-1969/p-ce48f8bf9c2ce0e0b4b8a437 (cited), social-security-act-1969/p-35f772e8f248f90b23f82edb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b","kind":"financial","title":"Late payment of contributions: surcharge up to 10% and 7% late-payment interest; fixed fee for late advances (art. 28)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"De werkgever die de bijdragen niet binnen de door de Koning vastgestelde termijnen stort, is aan de inningorganisme van de socialezekerheidsbijdragen een bijdrageopslag en (een verwijlinterest van 7 pct. verschuldigd"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"De bijdrageopslag mag evenwel niet meer bedragen dan 10 pct. van de verschuldigde bijdragen"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"De werkgever die de voorschotten van bijdragen niet binnen de door de Koning vastgestelde termijn stort, is aan de inningorganisme van de socialezekerheidsbijdragen een vaste vergoeding verschuldigd"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"<W 2015-07-20/13, art. 3, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>"}],"actor":{"text":"An employer that does not pay contributions or advances within the terms set by the King.","evidenceIds":["e1","e3"]},"action":{"text":"Owes the collecting body a contribution surcharge and late-payment interest; for late advances, a fixed fee.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The King sets conditions for exemption or reduction; an appeal against a decision on exemption or reduction must be lodged within three months of notification, on pain of forfeiture.","evidenceIds":["e4"]}],"quantities":[{"text":"Late-payment interest of 7%; surcharge capped at 10% of the contributions due.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-09-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 28. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-309c8e54-e915-4a12-980f-9b952e00bf34

- inputSha256: `f6bb571d669f23e5ecac98e8a252a21fa69d488cb4f3bbed2f22c7caf319abe1`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (context), social-security-act-1969/p-6b2cc2930a5bc682b64a5828 (cited), social-security-act-1969/p-81c700faff01c9b309822f48 (cited), social-security-act-1969/p-b93fb53b5a53c168e799bf4d (cited), social-security-act-1969/p-8c9f78a1be2ed37592eeb856 (cited), social-security-act-1969/p-be8ae4754fdba27d0e122e9f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-309c8e54-e915-4a12-980f-9b952e00bf34","kind":"obligation","title":"Art. 30ter: joint liability for social debts in activities designated by the King, capped at the price excl. VAT","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-6b2cc2930a5bc682b64a5828","quote":"activiteiten : de werken of diensten bepaald door de Koning na eenparig advies van de bevoegde paritaire comit"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-6b2cc2930a5bc682b64a5828","quote":"vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-6b2cc2930a5bc682b64a5828","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-6b2cc2930a5bc682b64a5828","quote":"wordt beperkt tot 65 pct. wanneer de"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"zullen de aannemer bedoeld in "},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"die onder de bevoegdheid valt van het paritair comit"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"- die niet meer dan 900,00 EUR verschuldigd is als bijdrage aan dit Fonds.]5"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de activiteiten aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in "},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-81c700faff01c9b309822f48","quote":"de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"vermelde activiteiten uitsluitend voor priv"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-6b2cc2930a5bc682b64a5828","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer."},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-6b2cc2930a5bc682b64a5828","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-8c9f78a1be2ed37592eeb856","quote":"<W 2019-04-13/09, art. 126, 075; Inwerkingtreding : 01-01-2020>"}],"actor":{"text":"A principal or contractor engaging, for activities designated by the King under art. 30ter, a contractor or subcontractor with social debts at contract conclusion.","evidenceIds":["e1","e2"]},"action":{"text":"Is jointly liable for the co-contractor's social debts; when a subcontractor does not pay, the § 7 contractor and every intervening subcontractor are liable in cascade.","evidenceIds":["e2","e5","e6"]},"conditions":[{"text":"'Activities' are works or services set by the King after unanimous advice of the competent joint committees (or the National Labour Council).","evidenceIds":["e1"]},{"text":"Not a debtor towards RSZ: all declarations sent up to the penultimate quarter and no more than EUR 2,500 owed; towards the fund, for a PC 317 (security services) employer, wage data available and no more than EUR 900 owed.","evidenceIds":["e7","e8","e9"]},{"text":"The liability also covers social debts of the (sub)contractor arising during performance of the contract, and the social debts of partners of a temporary or silent partnership or maatschap acting as (sub)contractor (§ 2).","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"Where the § 4 withholding and payment to RSZ were made correctly at each payment of part or all of the price to a (sub)contractor that had social debts at the moment of payment, the § 2 joint liability does not apply (§ 4, fourth paragraph).","evidenceIds":["e10","e11"]},{"text":"The article does not apply to a natural-person principal having the designated activities carried out exclusively for private purposes (§ 10).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Capped at the total price of the activities excluding VAT; 65% where the tax joint liability is also applied.","evidenceIds":["e3","e4"]},{"text":"Where the withholding was not made correctly at each payment, the amounts actually paid to RSZ are deducted from the amount for which the principal or contractor is held liable (§ 4, fifth paragraph).","evidenceIds":["e12"]},{"text":"The amounts claimed under the § 2 joint liability, together with the surcharges, may not exceed the debt of the co-contractor for which the liability is invoked (§ 5, third paragraph).","evidenceIds":["e13"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30ter applies only to activities designated by royal decree (the royal decree of 27 December 2007 is archived as royal-decree-2007-12-27 and was read on 9 December 2026, see the follow-up below; later decrees were not read); whether any Flie company's activity falls under it was not assessed.","Follow-up 2026-12-09: the royal decree of 27 December 2007 is archived as `royal-decree-2007-12-27` (consolidated) and was read now. In its current text the activities designated for art. 30ter are those of the security and/or surveillance services sector as described for joint committee 317 (art. 1) and, in the meat sector, listed stages of cutting, meat preparation and slaughter in establishments that need an approval of the food safety agency (arts. 2 and 3); arts. 4 to 18 were repealed in 2012. Construction is not among them: construction works fall under art. 30bis. Consistent with the claims; claims unchanged.","LR5 improvement 2026-12-11: added from the archived art. 30ter the discharge by correct withholding at each payment (§ 4, fourth paragraph), the deduction of amounts paid (§ 4, fifth paragraph), the cap of claims and surcharges at the co-contractor's debt (§ 5, third paragraph), the private-purpose natural-person principal exclusion (§ 10) and the § 2 extensions to debts arising during performance and to partners' debts.","LR5 improvement 2026-12-11 (review of package lp-2a177f1639de13600f6ed5fb): art. 30ter attaches to whoever engages a contractor for the designated activities (§ 1, 2°; § 2), not to the principal's own sector. A construction company is therefore a principal under art. 30ter when it engages a contractor for the activities and services of the security and/or surveillance services sector, as described in the royal decree setting up the joint committee for those services (PC 317), to which art. 1 of the royal decree of 27 December 2007 refers, for example site guarding; its construction works themselves fall under art. 30bis."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e18"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 30ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d51aaf86-8ee3-4e4d-b162-8b300497703b

- inputSha256: `a95da6914b1ef072e015e7f542ab04fa6f0c4ee6b3cb4c9c349a83ba441cfd1c`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-81c700faff01c9b309822f48 (context), social-security-act-1969/p-b93fb53b5a53c168e799bf4d (cited), social-security-act-1969/p-8c9f78a1be2ed37592eeb856 (cited), social-security-act-1969/p-be8ae4754fdba27d0e122e9f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d51aaf86-8ee3-4e4d-b162-8b300497703b","kind":"obligation","title":"Art. 30ter: prior notification of designated activities and 5% of undeclared activities (§§ 7-11)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"In de sectoren en voor de activiteiten bepaald door de Koning moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, alvorens de activiteiten aan te vatten"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de activiteiten te ramen"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de activiteiten, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"beperken tot de activiteiten waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"of een procedure van gerechtelijke reorganisatie.]1"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"rust de verplichting tot melding op de met de opdrachtgever gelijkgestelde aannemer."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"De onderaannemer die zich niet schikt naar de bepalingen van"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de activiteiten, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"Indien tijdens de uitvoering van de activiteiten andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-b93fb53b5a53c168e799bf4d","quote":"De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-8c9f78a1be2ed37592eeb856","quote":"<W 2015-07-20/13, art. 8, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>"}],"actor":{"text":"The contractor engaged by the principal, in sectors and for activities determined by the King under art. 30ter; where the King has assimilated a contractor to the principal under § 1, 2°, the notification duty rests on that assimilated contractor; each subcontractor that calls on another subcontractor.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Before starting the activities, the contractor provides RSZ with the information needed to assess them and to identify the principal and subcontractors, and notifies RSZ beforehand of other subcontractors that intervene later; each subcontractor that calls on another subcontractor first informs the contractor in writing and gives it the information needed to inform RSZ.","evidenceIds":["e1","e2","e8","e11"]},"conditions":[{"text":"The King may limit the duty to activities above an amount without a subcontractor.","evidenceIds":["e4"]},{"text":"The article continues to apply in bankruptcy or any other concurrence of creditors, assignment, garnishment, pledge, payment in kind, the direct claim of art. 1798 of the Civil Code, or judicial reorganisation (§ 11).","evidenceIds":["e6"]},{"text":"The King may set conditions under which the § 8 sum is reduced or waived; an appeal against a reduction or waiver decision must be lodged within three months of its notification, on pain of forfeiture.","evidenceIds":["e12","e13"]}],"exceptions":[{"text":"Not applicable to a natural-person principal having the activities carried out exclusively for private purposes (§ 10).","evidenceIds":["e5"]}],"quantities":[{"text":"Contractor (or person assimilated to it) that fails the § 7, first paragraph duty: 5% of the total amount of the undeclared activities excluding VAT, reduced by what the subcontractor actually paid under the second paragraph.","evidenceIds":["e3","e14"]},{"text":"Subcontractor that fails the § 7, second paragraph duty: 5% of the total amount, excluding VAT, of the activities it entrusted to its subcontractor or subcontractors.","evidenceIds":["e9","e10"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30ter applies only to activities designated by royal decree (the royal decree of 27 December 2007 is archived as royal-decree-2007-12-27 and was read on 9 December 2026, see the follow-up below; later decrees were not read); whether any Flie company's activity falls under it was not assessed.","Follow-up 2026-12-09: the royal decree of 27 December 2007 is archived as `royal-decree-2007-12-27` (consolidated) and was read now. In its current text the activities designated for art. 30ter are those of the security and/or surveillance services sector as described for joint committee 317 (art. 1) and, in the meat sector, listed stages of cutting, meat preparation and slaughter in establishments that need an approval of the food safety agency (arts. 2 and 3); arts. 4 to 18 were repealed in 2012. Construction is not among them: construction works fall under art. 30bis. Art. 30 applies the electronic declaration also to the art. 30ter, § 7, information; the amount limits of art. 31 concern art. 30bis, § 7, only, so the decree sets no amount limit for art. 30ter, § 7. Consistent with the claims; claims unchanged.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): added, from § 7 to § 9 of art. 30ter, the assimilated contractor's notification duty, the subcontractor's prior written notice and its own 5% sum, the reduction of the contractor's sum by what the subcontractor paid, the § 9 reduction or waiver with its three-month appeal, and moved the § 11 continuation rule from exceptions to conditions. The meat-sector assimilation in art. 3 of the royal decree of 27 December 2007 is described in the follow-up above and was not re-read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-09-01","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 30ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-55ed41b9-a90e-404b-9378-1ea1d08558bc

- inputSha256: `db9abb365c7719114f3004fa5ef91d0e2de4b1ad010022d11f250c4252a2a2df`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-6c816e6e03bfd0cbc77e6285 (context), social-security-act-1969/p-87941414d92e87c6b83f357d (cited), social-security-act-1969/p-ab360744cde6dabfbacd7038 (cited), social-security-act-1969/p-924ca065a71c2eff464a7f86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55ed41b9-a90e-404b-9378-1ea1d08558bc","kind":"obligation","title":"RSZ recovers contributions and 30bis/30ter sums by enforcement order after a final formal notice with a one-month period (art. 40)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-87941414d92e87c6b83f357d","quote":"Alvorens over te gaan tot gerechtelijke invordering of invordering via dwangbevel, verzendt de Rijksdienst voor Sociale Zekerheid aan de schuldenaar een laatste ingebrekestelling met een boekhoudkundige verantwoording"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-87941414d92e87c6b83f357d","quote":"binnen de maand te rekenen vanaf de datum van kennisgeving van de ingebrekestelling, kan overgaan tot de invordering van deze bedragen door middel van een dwangbevel."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-87941414d92e87c6b83f357d","quote":"de forfaitaire vergoedingen met inbegrip van de bijslagen en sommen als bedoeld in de artikelen 30bis en 30ter kunnen [3 , indien zij niet het voorwerp uitmaken van betwisting,]3 worden ingevorderd door middel van dwangbevel"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-87941414d92e87c6b83f357d","quote":"binnen een termijn van "},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-87941414d92e87c6b83f357d","quote":"n maand te rekenen vanaf de betekening van het dwangbevel]3"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-ab360744cde6dabfbacd7038","quote":"De concessiehouder mag deze niet langer bewaren dan de termijn noodzakelijk om de invorderingsprocedure tot een einde te brengen"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-ab360744cde6dabfbacd7038","quote":"<W 2019-05-26/09, art. 8, 074; Inwerkingtreding : 17-06-2019>"}],"actor":{"text":"RSZ, recovering amounts owed to it, including surcharges and sums under arts. 30bis and 30ter.","evidenceIds":["e3"]},"action":{"text":"May recover uncontested amounts by enforcement order (dwangbevel) once the special roll is declared enforceable, after sending a final formal notice with an accounting justification.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The notice must state that, unless the debtor contests or obtains instalments within the month, recovery by enforcement order may follow.","evidenceIds":["e2"]}],"timing":[{"text":"Opposition to the enforcement order before the labour court must be lodged within one month of service.","evidenceIds":["e4","e5"]},{"text":"A concession holder used for recovery may keep debtors' personal data only as long as needed to complete the recovery procedure.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The Constitutional Court partly annulled an earlier version (judgment 49/2019); the consolidated text was not checked against later case law.","Enforcement procedure only; no Flie behaviour follows from it beyond keeping records of withholding payments."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-17","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 40. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9bc00a81-9444-4d89-bdc6-5d33159fc45b

- inputSha256: `154106ab9c38696b527d96014c8a3500b27f573fbe1f679ef0b86895e33ee8a3`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-548fef620c4b5292c4208408 (context), social-security-act-1969/p-f1486ab62c6bdf8d735ea882 (cited), social-security-act-1969/p-4f04ea002f640e3448bd1e1f (cited), social-security-act-1969/p-40d40c34e33f304d33806044 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bc00a81-9444-4d89-bdc6-5d33159fc45b","kind":"deadline","title":"RSZ claims against employers and art. 30bis/30ter persons are time-barred after three years, ten in case of fraud (art. 42)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-f1486ab62c6bdf8d735ea882","quote":"op de werkgevers die onder deze wet vallen en de personen bedoeld bij [2 artikelen 30bis en 30ter]2 verjaren na drie jaar vanaf de dag van de opeisbaarheid van de bedoelde schuldvorderingen."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-f1486ab62c6bdf8d735ea882","quote":"In afwijking van deze regel wordt de verjaringstermijn verlengd tot [9 tien]9 jaar indien de schuldvorderingen van voormelde Rijksdienst het gevolg zijn van ambtshalve regularisaties na de vaststelling, bij de werkgever, van bedrieglijke handelingen of valse of opzettelijk onvolledige aangiften."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-f1486ab62c6bdf8d735ea882","quote":"De vorderingen ingesteld tegen de Rijksdienst voor sociale zekerheid tot terugvordering van niet-verschuldigde bijdragen verjaren na drie jaar, vanaf de dag van de betaling.)"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-f1486ab62c6bdf8d735ea882","quote":"door een aangetekende brief van de Rijksdienst voor sociale zekerheid aan de werkgever of aan de personen bedoeld [7 in de artikelen 30bis en 30ter]7 en door een aangetekende brief van de werkgever of de personen bedoeld [7 in de artikelen 30bis en 30ter]7 aan de genoemde Rijksdienst;]1"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-4f04ea002f640e3448bd1e1f","quote":"(9)<W 2022-12-26/01, art. 51, 088; Inwerkingtreding : 01-01-2023>"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-4f04ea002f640e3448bd1e1f","quote":"<W 2022-12-26/01, art. 51, 088; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"RSZ, for claims against employers and against persons liable under arts. 30bis and 30ter.","evidenceIds":["e1"]},"action":{"text":"Its claims become time-barred.","evidenceIds":["e1"]},"conditions":[{"text":"Prescription is interrupted, among other ways, by a registered letter from RSZ to the employer or art. 30bis/30ter person, or from them to RSZ, and by service of an enforcement order.","evidenceIds":["e4"]}],"timing":[{"text":"Three years from the day the claim becomes due; ten years where the claim results from ex officio regularisation after fraud or false or deliberately incomplete declarations found at the employer. The ten-year term applies since 1 January 2023 (Act of 26 December 2022, art. 51, footnote 9 of the archived consolidation).","evidenceIds":["e1","e2","e5"]},{"text":"Claims against RSZ for refund of undue contributions are time-barred three years after payment.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The ten-year term replaced an earlier, shorter term from 1 January 2023 (per the archived footnote; the consolidation does not show the earlier figure, which an initial review took to be seven years). Whether claims that arose earlier fall under the earlier term was not checked: no transitional rule was read. The refund-claim rule (three years from payment, another claimant and starting point) shares this record by choice and could be split. The ten-year term concerns employer fraud, not the persons of arts. 30bis and 30ter generally. Interruption also occurs in the ways of the Civil Code (arts. 2244 ff.) and by criminal proceedings; 'among other ways' covers this.","Useful as one input for how long Flie keeps evidence of withholding checks and payments; it does not itself set a retention period for Flie."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 42. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1e726090-8493-47b8-870d-a33168998cd6

- inputSha256: `691a7f9eb79e99854b1eab0bf3550dbd488a6d7cbb3259cfbf87cbc499d52ac0`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-0125dda8517bef7f5eef1e8c (context), social-security-act-1969/p-7a7969b3388c3f41a8071180 (cited), social-security-act-1969/p-c83819a373acc29f363b15a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e726090-8493-47b8-870d-a33168998cd6","kind":"prohibition","title":"Voluntary extra benefits may not distinguish between employees of the same category; regulation with staff representatives above 20 employees (art. 45)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"Ieder werkgever die aan zijn personeel vrijwillig bijkomstige, buiten het bestek van deze wet vallende voordelen toekent, mag generlei onderscheid maken tussen de tot een zelfde categorie behorende werknemers van zijn onderneming."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"In de ondernemingen die meer dan twintig werknemers in dienst hebben, moeten deze voordelen verleend worden volgens een reglement dat is opgesteld met medewerking van vertegenwoordigers van het personeel"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"Dit artikel is niet van toepassing op de aanvullende pensioenen"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"Dit artikel is niet van toepassing op de mobiliteitsvergoeding toegekend overeenkomstig de bepalingen van de wet van 30 maart 2018"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"Dit artikel is niet van toepassing op het mobiliteitsbudget"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"<W 2019-03-17/05, art. 20, 073; Inwerkingtreding : 01-03-2019>"}],"actor":{"text":"Every employer granting its staff voluntary additional benefits outside the scope of the Act.","evidenceIds":["e1"]},"action":{"text":"May make no distinction between employees of the same category in its undertaking.","evidenceIds":["e1"]},"conditions":[{"text":"In undertakings with more than twenty employees, the benefits must be granted under a regulation drawn up with staff representatives designated by royal-decree procedure.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not applicable to supplementary pensions (Act of 28 April 2003), the mobility allowance (Act of 30 March 2018) or the mobility budget (2019 Act).","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"More than twenty employees triggers the regulation requirement.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","What counts as a 'category' of employees and the royal decree on designating representatives were not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-03-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 45. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e

- inputSha256: `3e620fda3c7f1c260931f8ef71c4e1a41cc94143b7185c2447c0b71373d10a01`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987/p-7a9fc93e6cefcc431efdb4f3 (context), temporary-work-act-1987/p-ba96bb98f8443433652f15a9 (cited), temporary-work-act-1987/p-0ba87e970b395ec11e450e76 (context), temporary-work-act-1987/p-62420e9099e0ecae7918c12e (context), temporary-work-act-1987/p-ffc08a41b12d86683d6c14e1 (cited), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context), temporary-work-act-1987/p-83b6f4c0b6525891177bdedb (context), temporary-work-act-1987/p-39a3c8128c903413f00bfe78 (cited), temporary-work-act-1987/p-e68014e152d7be0b110948e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e","kind":"obligation","title":"Temporary Work Act art. 10: an agency worker's wage may not be lower than what the user would pay a permanent worker hired under the same conditions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-ba96bb98f8443433652f15a9","quote":"Het loon van de uitzendkracht mag niet lager zijn dan datgene waarop hij recht zou hebben gehad, indien hij onder dezelfde voorwaarden als vast werknemer door de gebruiker was in dienst genomen."},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-ba96bb98f8443433652f15a9","quote":"Van het eerste lid kan worden afgeweken, indien gelijkwaardige voordelen worden toegekend door een collectieve arbeidsovereenkomst gesloten in het paritair comit"},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-ba96bb98f8443433652f15a9","quote":"voor de uitzendarbeid en algemeen verbindend verklaard door de Koning."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"het loon van de vaste werknemer met dezelfde kwalificatie in de onderneming van de gebruiker;"},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-ffc08a41b12d86683d6c14e1","quote":"bevat ten minste de volgende vermeldingen"},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-39a3c8128c903413f00bfe78","quote":"Inwerkingtreding : 30 augustus 1987"}],"actor":{"text":"Temporary work agency paying an agency worker placed with a user.","evidenceIds":["e1"]},"action":{"text":"Pays at least the wage the worker would have received if hired by the user as a permanent worker under the same conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Related particular, not a condition of art. 10: the written contract between the agency and the user must state at least, among other particulars, the wage of a permanent worker with the same qualification in the user's undertaking (art. 17 § 1, 8°).","evidenceIds":["e5","e4"]}],"exceptions":[{"text":"Deviation is allowed if a generally binding collective agreement of the Joint Committee for temporary agency work grants equivalent benefits.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-ba96bb98f8443433652f15a9). Context passage: p-ffc08a41b12d86683d6c14e1 (art. 17).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","9 December 2026, archived texts: the Joint Committee 322 agreement of 10 December 2001 on agency work in the construction sector (60752/CO/322, source pc322-construction-agency-work-cao-2001-12-10) is archived as a scan without a text layer; it has no machine-readable passages, so it cannot be quoted as evidence and was read by eye. As read, it applies to agencies recognised to operate within Joint Committee 124 and their agency workers, obliges the agency to register with the construction Fund for Existence Security, to file a quarterly declaration there for weather and loyalty stamps and for the contributions to that Fund and to the vocational training fund, and to make a yearly activity report for the construction joint committee; it runs from 1 January 2002 for an indefinite period. It sets no wage. The source register (docs/legal-sources.md and docs/texts-to-download.md) notes that the FOD WASO agreement search (a register, not law) lists no Joint Committee 322 agreement in force on agency workers' pay at construction users. So for a PC 124 user the reference wage of art. 10 would be the PC 124 category wage with the sector's stamps; this reading and the Constructiv rules were not checked against a quotable text.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-08-30","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 10, Art. 17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f3611271-e3ab-4645-acf0-5525a8475811

- inputSha256: `139a04cb40edfbf896b481469af8e624c1343e3d1e3f9695f85b65e490f8407f`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987/p-5a3291174f1be0719739b8c2 (context), temporary-work-act-1987/p-62420e9099e0ecae7918c12e (cited), temporary-work-act-1987/p-ffc08a41b12d86683d6c14e1 (context), temporary-work-act-1987/p-83b6f4c0b6525891177bdedb (context), temporary-work-act-1987/p-39a3c8128c903413f00bfe78 (cited), temporary-work-act-1987/p-e68014e152d7be0b110948e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3611271-e3ab-4645-acf0-5525a8475811","kind":"prohibition","title":"Temporary Work Act art. 16: contract clauses forbidding an agency worker to be hired by the user are deemed not to exist","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-62420e9099e0ecae7918c12e","quote":"De contractuele bedingen waarbij het de uitzendkracht verboden is zich bij een gebruiker te verbinden, worden als niet bestaande beschouwd."},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-39a3c8128c903413f00bfe78","quote":"Inwerkingtreding : 30 augustus 1987"}],"actor":{"text":"Temporary work agency, agency worker and user.","evidenceIds":["e1"]},"action":{"text":"Any contractual clause forbidding the agency worker to commit himself to a user is deemed not to exist.","evidenceIds":["e1"]},"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-62420e9099e0ecae7918c12e).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Whether the clause covers placement fees agreed between agency and user was not analysed.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-08-30","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-24b4292e-4f85-4b5e-89da-835d975f72b3

- inputSha256: `cc21c71aa926b9c15101f9aa2dfc4110a1962af7528616275589f05995e4405a`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-91e9bf31cc57b11dc916253f (context), unemployment-royal-decree-1991/p-63946a8761b69b1cc3cc2b5f (cited), unemployment-royal-decree-1991/p-775a8d45dbace6e2f4505741 (cited), unemployment-royal-decree-1991/p-068d0287c953ad99114285d2 (context), unemployment-royal-decree-1991/p-0b9ae8025705010d443c2273 (context), unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (cited), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (context), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (cited), special-act-institutional-reform-1980-08-08/p-ea40487da96632fac0ac0c86 (context), unemployment-royal-decree-1991/p-57d9ed6000c604059b6d5265 (cited), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), special-act-institutional-reform-1980-08-08/p-b3248eb598da08206257e4ba (context), special-act-institutional-reform-1980-08-08/p-9ed12691025f1ef4842e925e (cited), special-act-institutional-reform-1980-08-08/p-b3f1fe098bf4bb0cefced2dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24b4292e-4f85-4b5e-89da-835d975f72b3","kind":"obligation","title":"Unemployment royal decree art. 152quater: an employer hiring a worker with activation allowances deducts the allowance from the net wage, completes a monthly form and reports work accidents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"Dit artikel betreft de uitbetaling van de activeringsuitkeringen"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"moet via de uitbetalingsinstelling bij het werkloosheidsbureau ingediend worden binnen een termijn van vier maanden volgend op de maand waarin de tewerkstelling een aanvang neemt."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"Het recht wordt evenwel toegekend vanaf de aanvang van de tewerkstelling, indien de werkgever aantoont dat de arbeidsovereenkomst of een bijlage ervan melding maakt van het feit dat een activeringsuitkering in mindering zal worden gebracht van het nettoloon"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"Het resultaat wordt evenwel begrensd tot het theoretische maandbedrag en tot het nettoloon waarop de werknemer voor de betreffende maand recht heeft."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"De betaling van de uitkeringen gebeurt op grond van een maandelijks door de werkgever in te vullen formulier, bevattende de vereiste loon- en arbeidstijdgegevens"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"bevat eveneens de volgende verbintenissen van de werkgever :"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"de werkgever brengt de activeringsuitkering in mindering van het door hem te betalen nettoloon voor de beschouwde maand;"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"mag de werkgever voor de periode die voorafgaat aan de maand waarin de laattijdige ontvangst gesitueerd is, de activeringsuitkering niet in mindering brengen van het door hem te betalen nettoloon."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"de werkgever stelt het werkloosheidsbureau in kennis van een arbeidsongeval dat de werknemer overkomt"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"(1)<Ingevoegd bij KB 2015-07-17/06, art. 11, 242; Inwerkingtreding : 01-08-2015>"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"het \"bewijs van aanvang van een tewerkstelling met activeringsuitkeringen\", bij de aanvang van de tewerkstelling;"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"het \"activeringsvergoedingsbewijs\", na het verstrijken van elke kalendermaand."},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"hij verricht, in geval van terugbetaling door de arbeidsongevallenverzekeraar, aan de Rijksdienst een betaling van een bedrag gelijk aan het resultaat van de formule :"},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"A X B X C/D, waarbij :"},{"id":"e15","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"in geval van werkhervatting, met het behoud van een uitkering die door de werkgever in mindering wordt gebracht van het loon."},{"id":"e16","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"De federale instellingen bevoegd voor werkloosheidsuitkeringen of bevoegd voor"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"De betaling kan gebeuren voor de duur van de ononderbroken tewerkstelling op grond van"},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"mededeling door de bevoegde gewestinstelling van de stopzetting van het voordeel;"},{"id":"e19","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"de aanwezigheid van een vergoedbaarheidsbeletsel voorzien in de regelgeving van het bevoegde gewest;"},{"id":"e20","sourceId":"unemployment-royal-decree-1991","passageId":"p-63946a8761b69b1cc3cc2b5f","quote":"het bereiken van de wettelijke pensioenleeftijd overeenkomstig artikel 64 of het aanspraak kunnen maken op een volledig pensioen overeenkomstig artikel 65."},{"id":"e21","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"worden de voordelen die werden toegekend voor een tewerkstelling, opnieuw toegekend voor een nieuwe niet-aansluitende tewerkstelling van dezelfde werknemer bij dezelfde werkgever."},{"id":"e22","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"moet de werkgever niet opnieuw het formulier bedoeld in artikel 137,"},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"wordt niet opnieuw een dossier ingediend in toepassing van artikel 133,"},{"id":"e24","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"abstractie gemaakt van onderbrekingen in de tewerkstelling."},{"id":"e25","sourceId":"unemployment-royal-decree-1991","passageId":"p-775a8d45dbace6e2f4505741","quote":"<Ingevoegd bij KB 2015-07-17/06, art. 11, 242; Inwerkingtreding : 01-08-2015>"},{"id":"e26","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"<KB 2015-07-17/06, art. 9, 242; Inwerkingtreding : 01-08-2015>"},{"id":"e27","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-9ed12691025f1ef4842e925e","quote":"<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>"}],"actor":{"text":"An employer employing a worker who receives regional activation allowances.","evidenceIds":["e1","e6"]},"action":{"text":"Gives the start-of-employment certificate with its commitments, deducts the activation allowance from the net wage it pays each month, completes the monthly activation-allowance form with wage and working-time data, informs the unemployment office of any work accident of the worker and, when the work-accident insurer reimburses, pays the RVA an amount set by a formula.","evidenceIds":["e5","e6","e7","e9","e11","e12","e13"]},"conditions":[{"text":"The monthly allowance is the theoretical monthly amount times the hours with wage due divided by 4 x S, capped at the theoretical amount and the net wage.","evidenceIds":["e4"]},{"text":"Competence: the special act of 8 August 1980, art. 6, § 1, IX, 7°, b), places with the regions the activation of benefits granted by unemployment insurance on resumption of work, with a benefit kept that the employer deducts from the wage, and makes the federal institutions competent for unemployment benefits the only administrative and technical operators. So the regions decide whether and for whom an activation allowance exists, while the payment mechanics of art. 152quater run through the federal institutions.","evidenceIds":["e15","e16"]},{"text":"Payment can run for the uninterrupted employment, under one or more contracts, within the period for which the activation allowance can be received, except when the competent regional body notifies that the benefit stops, when a bar to indemnification under the competent region's rules applies, or when the worker reaches the statutory pension age (art. 64) or can claim a full pension (art. 65) (§ 5, second paragraph).","evidenceIds":["e17","e18","e19","e20"]}],"exceptions":[{"text":"Where the competent region's rules provide for it and within their limits, the benefits granted for one employment are granted again for a new, non-consecutive employment of the same worker with the same employer; the employer then need not issue the start-of-employment form (art. 137, § 1, first paragraph, 4°) again, no new dossier is filed, and interruptions in the employment are disregarded for § 5, second paragraph (§ 8).","evidenceIds":["e21","e22","e23","e24"]}],"timing":[{"text":"The worker's dossier must reach the unemployment office within four months after the month employment started; if late, the allowance may not be deducted for months before the month of late receipt, unless the contract or an annex states the deduction and it was applied from the first wage payment. Article inserted with effect from 1 August 2015.","evidenceIds":["e2","e3","e8","e10"]}],"quantities":[{"text":"Payment to the RVA after reimbursement by the work-accident insurer: 0.9 x the allowance paid for the month x the taxable wage for the period of incapacity in that month / the taxable wage for that month.","evidenceIds":["e13","e14"]}],"limitations":["Research package rq-eff9f501739e61b854c2803154f18e31 and rq-8d05abf8ee7a4bed7ca57548ffd43381; passages cited: p-03f9c371ff57b0670446cdde, p-63946a8761b69b1cc3cc2b5f, p-775a8d45dbace6e2f4505741.","9 December 2026, archived texts: the special act of 8 August 1980 (special-act-institutional-reform-1980-08-08) is saved and its art. 6, § 1, IX, 7°, b) was read and added. Which regional schemes (Flanders, Wallonia, Brussels, German-speaking Community) still grant an activation allowance, and to whom, is not in a saved text and was not checked. Article inserted with effect from 1 August 2015.","For Flie: hours with wage due per month (the numerator) come from approved time records; Flie computes no allowance.","Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (legislation; Justel text updated to 14 October 2026). The passages have no recorded versionId. Later amendments, ministerial implementing rules, regional variants and the authentic Belgian Official Gazette wording were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-11: added the § 5 limits on the period of payment (regional notice that the benefit stops, a regional bar to indemnification, pension age or full pension) and the § 8 exception for a re-granted, non-consecutive employment with the same employer, both from the archived text of art. 152quater. Whether any region's rules currently provide for re-granting under § 8 is not in a saved text and is unknown.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-08-01","evidenceIds":["e25","e26","e27"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 152quater, Art. 137, Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-documents-royal-decree-1980 p-92b5dde5909ff784005bffa3 (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 20. § 1. Voor de werknemers die op een door hen gekozen plaats grondstoffen of gedeeltelijk afgewerkte produkten bewerken die één of meerdere handelaars hun hebben toevertrouwd en die alleen werken of gewoonlijk ten hoogste vier werknemers tewerkstellen moet de werkgever de gegevens opgesomd in artikel 16, § 1, 5, a tot e en 6° op de individuele rekening niet inschrijven.
Op het ogenblik dat hij een werkbestelling bij de werknemer doet, moet hij evenwel op de individuele rekening de volgende vermeldingen inschrijven:
1° de datum waarop de grondstoffen of produkten aan de werknemer bezorgd zijn;
2° de hoeveelheid en de aard van de stukken;
3° de prijs overeengekomen per eenheid;
4° de vergoeding overeengekomen voor de goederen die de werknemer moet leveren;
5° de vergoeding overeengekomen voor het gebruik van de werkplaats, van het materieel, of om gelijk welke andere reden.
De werkgever overhandigt bij elke werkbestelling aan de werknemer een afschrift van de in het tweede lid opgesomde vermeldingen.
Op het ogenblik dat hem de afgewerkte stukken bezorgd worden vermeldt de werkgever de datum ervan in de individuele rekening.
§ 2. De werkgever die werknemers tewerkstelt bedoeld in § 1, moet de vermeldingen van het tweede en vierde lid van dezelfde paragraaf niet in de individuele rekening inschrijven, indien hij ze op een afzonderlijke document inschrijft en op voorwaarde dat hij:
1° in het document inschrijft, benevens de vermeldingen opgesomd in § 1, tweede lid en vierde lid:
a. zijn naam, voornaam en woonplaats of de maatschappelijke naam en zetel en, in voorkomend geval, de benaming waaronder hij zich tot het publiek richt;
b. de naam, voornaam en woonplaats van de werknemer;
2° een afschrift van dit document aan de werknemer overhandigt op het ogenblik van elke werkbestelling;
3° het document samen met de individuele rekening bewaart;
4° het document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit.
```

### social-documents-royal-decree-1980 p-670670a69781edcec1166dbd (cited by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 21.(§ 1. De werkgever moet aan de werknemer een afschrift bezorgen van de individuele rekening met de vermeldingen bedoeld in de artikelen 14 en 15, binnen twee maanden na het begin van de tewerkstelling.
Iedere wijziging van de in artikel 15, 11° of 15°, bedoelde gegevens moet door de werkgever binnen de maand nadat de wijziging in kwestie van kracht wordt, schriftelijk aan de werknemer worden medegedeeld.) <KB 2001-10-02/30, art. 2, 007; Inwerkingtreding : 01-01-2002>
(In de uitzendbureaus zijn de werkgevers vrijgesteld, voor het personeel dat ze tewerkstellen in de hoedanigheid van uitzendkracht, van de verplichtingen bedoeld in de vorige leden.) <KB 2003-06-26/43, art. 2, 010 ; Inwerkingtreding : 25-10-2002>
(§ 2.) De werkgever moet vóór 1 maart van het volgend jaar aan de werknemer een afschrift bezorgen van de individuele rekening van het afgelopen jaar en van de tabel bedoeld in artikel 19, § 1, 3°. <KB 2001-10-02/30, art. 2, 007; Inwerkingtreding : 01-01-2002>
Wanneer de overeenkomst in de loop van een jaar wordt beëindigd, moet de werkgever aan de werknemer een afschrift van de individuele rekening voor het lopende jaar bezorgen binnen twee maanden na het eind van het kwartaal waarin de overeenkomst beëindigd is.
De werkgever die enig loon of enig ander bedrag na de beëindiging van de overeenkomst aan de werknemer uitbetaalt, moet aan deze laatste een afschrift van de rekening betreffende die betaling bezorgen binnen de twee daarop volgende maanden.
(Afdeling 3. - De overeenkomst voor tewerkstelling van studenten.) <ingevoegd bij KB 1991-06-24/30, art. 3, Inwerkingtreding : 1991-06-29>
```

### social-documents-royal-decree-1980 p-e6c71dcfecf21bcea532604b (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 21bis. <ingevoegd bij KB 1991-06-24/30, art. 3, 003; Inwerkingtreding : 1991-06-29> De werkgever houdt de overeenkomst voor tewerkstelling van studenten van de studenten die hij tewerkstelt bij op de plaats waar de student is tewerkgesteld.
Afdeling 4. <Ingevoegd bij KB 2002-11-29/36, art. 2; Inwerkingtreding : 01-09-2002> - De overeenkomst voor tewerkstelling van huisarbeiders.
```

### social-documents-royal-decree-1980 p-12fba3909b890de5037ffdae (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 14. De individuele rekening vermeldt voor de werkgever:
1° de naam, voornaam en woonplaats of de maatschappelijke naam en zetel en, in voorkomend geval, de benaming waaronder de werkgever zich tot het publiek richt;
2° het nummer waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
3° het nummer van inschrijving bij de Rijksdienst voor jaarlijkse vakantie of bij een bijzonder vakantiefonds en de benaming ervan;
4° de benaming van de verzekeringsinstelling waarbij de werkgever tegen arbeidsongevallen verzekerd is, en het nummer van de verzekeringspolis;
5° het nummer van inschrijving bij een kinderbijslagfonds en de benaming ervan;
6° de benaming van het erkend sociaal secretariaat van werkgevers waarbij de werkgever eventueel aangesloten is, en het nummer van aansluiting;
7° de benaming van het bevoegde paritair comité en, eventueel, van het bevoegde paritair subcomité.
```

### social-documents-royal-decree-1980 p-0a08747f84ee8789f06bf1d8 (cited by lk-01eeb078-a384-4b05-b058-91b4961e1e67, lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 15. (§ 1.) De individuele rekening vermeldt voor de werknemer: <KB 2003-06-26/43, art. 1, 010 ; Inwerkingtreding : 25-10-2002>
1° de naam en voornaam;
2° de geboortedatum;
3° het geslacht;
4° de woonplaats;
5° de burgerlijke staat;
6° het aantal personen die fiscaal ten laste zijn;
7° het nummer van de individuele pensioenrekening bij de Algemene Spaar- en Lijfrentekas (voor de individuele rekeningen die worden opgesteld voor de prestaties van het jaar 2003 en van de daaropvolgende jaren, wordt dit nummer vervangen door het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van het voormeld koninklijk besluit van 18 december 1996;) <KB 2003-02-25/31, art. 7, 009; Inwerkingtreding : 01-01-2003>
8° het nummer van inschrijving in het personeelsregister;
9° de juridische aard van de overeenkomst;
10° het nummer van de leerovereenkomst erkend door de Minister bevoegd voor de voortdurende vorming van de middenstand, of van de leerovereenkomst gesloten onder toezicht van het Paritair Comité voor de diamantnijverheid en -handel;
11° (de functie die hij hoofdzakelijk uitoefent bij de werkgever, evenals de titel, rang, hoedanigheid of categorie van de arbeid van de werknemer, of de beknopte kenmerken of omschrijving van de arbeid;) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
12° de beroepskwalificatie die hem door de werkgever wordt toegekend, overeenkomstig de beschikkingen van de collectieve arbeidsovereenkomsten tot vaststelling van de arbeids- en loonsvoorwaarden, of overeenkomstig de bepalingen van de besluiten waarbij forfaitaire lonen worden bepaald voor de toepassing van de wetgeving op de sociale zekerheid;
13° de aanvangsdatum van de tewerkstelling;
14° de datum van de beëindiging van de overeenkomst.
(15° de plaats van het werk; indien het werk niet op een vaste plaats of hoofdzakelijk op een vaste plaats verricht wordt, de vermelding dat de werknemer zijn arbeid op verschillende plaatsen verricht;) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
(16° het aanvangsbedrag, de overige bestanddelen en de periodiciteit van de betalingen van het loon waarop de werknemer recht heeft.) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
(§ 2. In de uitzendbureaus zijn de werkgevers vrijgesteld, voor het personeel dat ze tewerkstellen in de hoedanigheid van uitzendkracht, van de verplichting tot het vermelden van de gegevens opgesomd in § 1, 11° en 15°.) <KB 2003-06-26/43, art. 1, 010 ; Inwerkingtreding : 25-10-2002>
```

### social-documents-royal-decree-1980 p-763ba46b02f559ebb9566c2c (cited by lk-01eeb078-a384-4b05-b058-91b4961e1e67, lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 16. De individuele rekening vermeldt betreffende de sommen betaald of verschuldigd aan de werknemer:
§ 1. per uitbetalingsperiode:
1° de uitbetalingsperiode;
2° het aantal dagen waarop werkelijk arbeid verricht werd;
3° het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die als arbeidsdagen beschouwd of met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;
4° het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die niet als arbeidsdagen beschouwd noch met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;
5° de loonbestanddelen:
a. het bedrag van het basisloon, ongeacht de toegepaste meeteenheid, zoals: uur, dag, week, maand, stuk, prestatie;
b. de toegepaste meeteenheid van het loon en het aantal eenheden;
c. het aantal normale arbeidsuren, namelijk deze waarvoor geen verhoging van het loon verschuldigd is krachtens artikel 29 van de arbeidswet van 16 maart 1971;
d. het aantal arbeidsuren per dag, indien dit aantal nodig is om de verhoging van het loon te berekenen verschuldigd krachtens artikel 29 van de arbeidswet van 16 maart 1971;
e. het aantal uren waarvoor een verhoging van het loon wordt betaald, ingedeeld volgens de toegepaste verhogingspercentages;
(ebis. het aantal uren waarvoor de betaling van het gewone loon uitgesteld wordt krachtens artikel 9bis,§1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.) <KB 1984-01-20/35,art. 1,1°, 002>
f. voor de andere loonbestanddelen, met inbegrip van onder meer voordelen, vergoedingen en premies die als tegenprestaties voor verrichte arbeid verschuldigd zijn: alle elementen die nodig zijn om elk van deze loonbestanddelen te berekenen. Deze bestanddelen moeten vermeld worden ongeacht de reden waarom ze verschuldigd zijn, zoals kort verzuim, feestdagen, gewaarborgd week- en maandloon, jaarlijkse vakantie, of als vergoeding wegens beëindiging van de overeenkomst, dertiende maand, eindejaarspremie, voordelen ter aanvulling van de uitkeringen voor sociale zekerheid en van de vergoedingen inzake arbeidsongevallen en beroepsziekten ,(de sommen betaald op basis van artikel 9bis,§1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers) <KB 1984-01-20/35, art. 1, 2°, 002>;
g. de opsomming van de voordelen in natura die als loon verstrekt worden, alsmede het bedrag waarop ze geraamd worden;
h. de forfaitaire lonen of de dagelijkse minimumlonen die voor de berekening van de bijdragen voor sociale zekerheid in aanmerking genomen zijn;
6° de verschillende sommen die worden verkregen uit elk van de loonbestanddelen of bedragen bedoeld in 5°, met vermelding van de aard ervan;
7° de volgende gegevens voor de berekening van het bedrag van het loon en van elk ander bedrag dat aan de werknemer verschuldigd is:
a. het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
b. het totaal van de forfaitaire lonen of van de minimumlonen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
```

### social-documents-royal-decree-1980 p-814109ab2cb39ad9359d9a40 (cited by lk-4859c3bd-3733-499e-996c-dfd98eca403a)

```text
Art. 24. De werkgever mag de sociale documenten in elke reproductievorm bewaren, op voorwaarde dat ze goed leesbaar zijn en dat de gebruikte reproductievorm een doelmatig toezicht toelaat.
```

### social-documents-royal-decree-1980 p-eec69824dbb5009ec0310eab (cited by lk-4859c3bd-3733-499e-996c-dfd98eca403a)

```text
Art. 25.<KB 2002-11-29/36, art. 3, 008; Inwerkingtreding : 01-09-2002> De werkgever bewaart gedurende vijf jaar (het algemeen personeelsregister en het speciaal personeelsregister), de speciale personeelsregisters, de individuele rekeningen en de bijlagen ervan, de overeenkomsten voor tewerkstelling van studenten, de overeenkomsten voor tewerkstelling van huisarbeiders [1 , de overeenkomst over de mobiliteitsvergoeding met toepassing van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, de overeenkomst over het mobiliteitsbudget met toepassing van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget]1 en de beroepsinlevingsovereenkomsten. <KB 2003-02-25/31, art. 8, 009; Inwerkingtreding : 01-01-2003>
----------
(1)<KB 2019-07-17/01, art. 6, 011; Inwerkingtreding : 08-08-2019>
HOOFDSTUK IV. - ALGEMENE EN SLOTBEPALINGEN.
```

### social-documents-royal-decree-1980 p-6ca1a3c2c354e1c67e6105f7 (context by lk-4859c3bd-3733-499e-996c-dfd98eca403a)

```text
Art. 26. De sociale documenten voorgeschreven door de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953, worden bewaard overeenkomstig de bepalingen van dit besluit.
```

### social-documents-royal-decree-1980 p-eb14a224bdfdc42fabdc7e7f (context by lk-4859c3bd-3733-499e-996c-dfd98eca403a)

```text
Art. 1.De sociale documenten waarvan het bijhouden en bewaren door dit besluit worden geregeld zijn:
(1° het algemeen personeelsregister en het speciaal personeelsregister;) <KB 2003-02-25/31, art. 1, 009; Inwerkingtreding : 01-01-2003>
2° de individuele rekening;
(3° het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, hierna overeenkomst voor tewerkstelling van studenten genoemd;) <KB 1991-06-24/30, art. 1, 003; Inwerkingtreding : 1991-06-29>
(4° het geschrift bedoeld in artikel 119.4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, hierna overeenkomst voor tewerkstelling van huisarbeiders genoemd;
5° het geschrift bedoeld in artikel 105 van de programmawet van 2 augustus 2002, hierna beroepsinlevingsovereenkomst genoemd;) <KB 2002-11-29/36, art. 1, 008; Inwerkingtreding : 01-09-2002>
[1 6° de overeenkomst bedoeld in artikel 7 van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding;]1
[1 7° de overeenkomst bedoeld in artikel 7 van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget.]1
----------
(1)<KB 2019-07-17/01, art. 1, 011; Inwerkingtreding : 08-08-2019>
```

### social-documents-royal-decree-1980 p-388e6db5c1e7c363f5c8f432 (cited by lk-4859c3bd-3733-499e-996c-dfd98eca403a, lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5, lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3, lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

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

### social-documents-royal-decree-1980 p-340cfeac7f1cf70fba35bcbd (cited by lk-4859c3bd-3733-499e-996c-dfd98eca403a, lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5, lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3, lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 3. <KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003> § 1. De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten krachtens het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moet enkel een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 2. De werkgever die geen onmiddellijke aangifte van tewerkstelling moet verrichten krachtens voornoemd koninklijk besluit van 5 november 2002 moet, voor alle werknemers die uitgesloten worden uit het toepassingsgebied van hetzelfde besluit, één enkel algemeen personeelsregister bedoeld in onderafdeling 1 van hoofdstuk II en eveneens een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 3. De werkgever moet per jaar voor iedere werknemer een individuele rekening bijhouden.
```

### social-documents-royal-decree-1980 p-91d1346a07506f5295355532 (cited by lk-4859c3bd-3733-499e-996c-dfd98eca403a)

```text
Art. 22. De werkgever bewaart de sociale documenten:
1° ofwel op het adres waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
2° ofwel in zijn woonplaats of op de maatschappelijke zetel indien deze in België gevestigd zijn; bij gebreke hiervan, in de in België gelegen woonplaats van een natuurlijk persoon die, als lasthebber of aangestelde van de werkgever, deze documenten bewaart.
De werkgever mag de individuele rekeningen eveneens bewaren op de zetel van het erkende sociaal secretariaat van werkgevers waarbij hij aangesloten is.
De werkgever die deze documenten zal bewaren of zal doen bewaren op een plaats bedoeld in het eerste lid, 2° of in het tweede lid, brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de inspectie van de sociale wetten van het Ministerie van Tewerkstelling en Arbeid in wiens district deze documenten zullen bewaard worden.
```

### social-documents-royal-decree-1980 p-a2db66a570625262d77d5569 (cited by lk-4859c3bd-3733-499e-996c-dfd98eca403a)

```text
Art. 23. De werkgever die in België geen werknemers meer tewerkstelt, bewaart de sociale documenten in zijn woonplaats of op de maatschappelijke zetel indien deze in België gevestigd zijn.
Indien de in het eerste lid bedoelde werkgever geen woonplaats of maatschappelijke zetel in België heeft, of er geen meer heeft, moet hij deze documenten bewaren in de in België gelegen woonplaats van een natuurlijk persoon die, als lasthebber of aangestelde van de werkgever, deze documenten bewaart. In dat geval brengt de werkgever dit vooraf bij een ter post aangetekende brief ter kennis van de in artikel 22, derde lid bedoelde ambtenaar.
```

### social-documents-royal-decree-1980 p-7186d866681dd6cff7799eac (context by lk-4859c3bd-3733-499e-996c-dfd98eca403a)

```text
Art. 21sexies. [1 De werkgever houdt de overeenkomst over de mobiliteitsvergoeding of de overeenkomst over het mobiliteitsbudget van de werknemer waarmee hij een dergelijke overeenkomst gesloten heeft, bij op de plaats waar deze werknemer tewerkgesteld is.]1
----------
(1)<Ingevoegd bij KB 2019-07-17/01, art. 5, 011; Inwerkingtreding : 08-08-2019>
HOOFDSTUK III. - HET BEWAREN VAN DE SOCIALE DOCUMENTEN.
```

### social-documents-royal-decree-1980 p-c6bd5646771da688815732d0 (context by lk-4859c3bd-3733-499e-996c-dfd98eca403a, lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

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
Dossiernummer : 1980080803
Naar boven
Naar boven
```

### social-documents-royal-decree-1980 p-8bd00c99e7c3224928aa26aa (cited by lk-4859c3bd-3733-499e-996c-dfd98eca403a, lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Titel
1980080803
8 AUGUSTUS 1980. - Koninklijk besluit betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 11-02-1984 en tekstbijwerking tot 29-07-2019)
Publicatie: 27 augustus 1980
Nummer: 1980080803
bladzijde: 9863
Dossiernummer: 1980-08-08/03
Inwerkingtreding : 1 januari 1981
Erratum :Publicatie van 10 juni 1981, nummer 1981000890, bladzijde 7447
Erratum: Publicatie van 10 juni 1981, nummer 1981000922, bladzijde 7698, ERRATA
10 gearchiveerde versies
7 uitvoeringbesluiten
```

### social-documents-royal-decree-1980 p-c0bdcd2d89b2875967968ffe (context by lk-4859c3bd-3733-499e-996c-dfd98eca403a, lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Inhoudstafel
HOOFDSTUK I. - INLEIDENDE BEPALINGEN.
```

### social-documents-royal-decree-1980 p-8631a1a65a67b0d5fd88dff9 (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5, lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3, lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 3bis. <Ingevoegd bij KB 2001-10-01/32, art. 1; Inwerkingtreding : 01-10-2001> De werkgever bedoeld in artikel 1, § 1, van het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2, §§ 1, 1bis en 1ter, van dat besluit heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de nadere regelen bepaald in datzelfde besluit.
De werkgever bedoeld in artikel 1 van het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2, § 1, van dat besluit heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de nadere regelen bepaald in datzelfde besluit.
HOOFDSTUK II. - HET BIJHOUDEN VAN DE SOCIALE DOCUMENTEN.
Afdeling 1. <KB 2003-02-25/31, art. 4, 009; Inwerkingtreding : 01-01-2003> - Het algemeen personeelsregister en het speciaal personeelsregister.
Onderafdeling 1. <Ingevoegd bij KB 2003-02-25/31, art. 5; Inwerkingtreding : 01-01-2003> - Het algemeen personeelsregister.
```

### social-documents-royal-decree-1980 p-8180cfd4cdae47961609e242 (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
c. de begrensde bedragen voor de berekening van de bijdragen voor sociale zekerheid;
d. het bedrag van de werknemersbijdrage voor sociale zekerheid;
e. de belastbare bedragen waarop geen bijdragen voor sociale zekerheid moeten berekend worden;
f. het belastbaar bedrag;
g. het bedrag van de bedrijfsvoorheffing;
h. het bedrag van het loon en van elke andere som, na aftrek van de bijdrage voor sociale zekerheid en van de bedrijfsvoorheffing;
i. het bedrag van de raming van de voordelen in natura;
j. de afzonderlijke bedragen van de beslagleggingen, overdrachten en van de andere in mindering gebrachte sommen, alsmede de reden ervan;
k. het bedrag in geld dat aan de werknemer moet betaald worden;
8° de reden en het bedrag van elke betaling die de werkgever aan de werknemer heeft gedaan, hetzij ingevolge zijn dienstbetrekking, zoals de vergoeding voor reis- of verblijfskosten of het sociaal abonnement, hetzij buiten elke wettelijke of contractuele verplichting om, zoals de gratificaties, zelfs indien deze ter gelegenheid van zekere gebeurtenissen verleend werden.
§ 2. per kwartaal:
1° het aantal dagen waarop werkelijk arbeid verricht werd;
2° het aantal dagen van inactiviteit bedoeld in § 1, 3° en 4°, ingedeeld volgens de redenen van de inactiviteit;
3° het totaal van de bedragen en eventueel van de forfaitaire lonen of van de minimumlonen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
4° de begrensde bedragen voor de berekening van de bijdragen voor sociale zekerheid;
5° het bedrag van de werknemersbijdrage voor sociale zekerheid.
Onder kwartaal, wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in éénzelfde kalenderkwartaal is gelegen. Wanneer de laatste dag van deze periode onmiddellijk wordt gevolgd door één of meer normale rustdagen wordt de rustdag die geen zondag is, mede in aanmerking genomen.
§ 3. jaarlijks:
1° het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
2° de begrensde bedragen voor de berekening van de bijdragen van sociale zekerheid;
```

### social-documents-royal-decree-1980 p-c9d26a45a0105674989d6ad4 (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
3° het bedrag van de werknemersbijdragen voor sociale zekerheid;
4° het belastbaar bedrag van het loon en van de andere sommen;
5° het bedrag van de bedrijfsvoorheffing.
```

### social-documents-royal-decree-1980 p-71e7d33f2123164fba734355 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3, lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 4. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> § 1. Iedere werknemer bedoeld in artikel 3, § 2, krijgt in het algemeen personeelsregister een nummer toegewezen volgens een doorlopende nummering, en de chronologische orde van zijn tewerkstelling.
§ 2. Het algemeen personeelsregister is samengesteld uit ingebonden bladen; de bladzijden zijn doorlopend genummerd.
Het mag uit één blad bestaan, indien de werkgever minder dan vijf werknemers in dienst heeft.
Het mag uit meerdere delen bestaan, indien de vermeldingen wegens plaatsgebrek niet meer in het vorige deel kunnen ingeschreven worden. De nummering toegewezen aan de werknemers en de nummering van de bladzijden lopen door van het ene deel naar het volgende.
§ 3. Het algemeen personeelsregister mag door een nieuw register vervangen worden, op voorwaarde dat de vermeldingen betreffende de werknemers die op dat ogenblik nog in dienst zijn in het nieuw register overgeschreven worden. Voor ieder van deze werknemers wordt het nummer dat hun toegewezen is, in het nieuw register gevolgd door het nummer dat zij in het vervangen register hadden.
```

### social-documents-royal-decree-5-1978 p-1701321579b8bfee4dbd8c17 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 3. Dit besluit is niet van toepassing op de aan een statuut onderworpen werknemers die zijn tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten en de gemeenten.
De Koning kan, na advies van de Nationale Arbeidsraad, hetzij eenvoudigweg, hetzij met inachtneming van bepaalde regels, sommige categorieën van personen waarvoor dit besluit geldt aan de toepassing van het geheel of een gedeelte ervan onttrekken.
Hoofdstuk II- Sociale documenten.
```

### social-documents-royal-decree-5-1978 p-b766be45c2b4e56bcf23d7ee (cited by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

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

### social-documents-royal-decree-5-1978 p-cb6a4bd79e910ba3b9198a62 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 5. De Koning bepaalt de inhoud van de sociale documenten, hun vorm, het tijdstip waarop zij moeten worden opgemaakt en aangevuld, het tijdperk gedurende hetwelk zij dienen te worden bewaard, de plaats waar zij moeten worden opgeborgen en bewaard en elke andere modaliteit voor het bijhouden van deze documenten.
Hij bepaalt ook de documenten waarvan een afschrift aan de werknemers dient te worden bezorgd, de gezette tijden waarop en de termijnen waarbinnen dat afschrift moet worden bezorgd.
```

### dimona-royal-decree-2002 p-c9add839c3a5e69398edb453 (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 12ter. <Ingevoegd bij W 2002-12-24/31, art. 206; Inwerkingtreding : 01-01-2003> De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het toepassingsgebied wijzigen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in de artikelen 4 tot en met 9 bedoelde gegevens wijzigen en bepalen dat bijkomende gegevens in de aangifte moeten worden opgenomen.
```

### dimona-royal-decree-2002 p-383c723c1867d3d705485d7c (cited by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002 p-600810abf268859626c60a7f (context by lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3)

```text
Art. 13. Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, � 1, 3� en 4�, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005). <W 2004-06-23/47, art. 2, 004 ; Inwerkingtreding : 01-01-2004>
```

### social-documents-royal-decree-1980 p-89404adfc4f17cb6be82128e (cited by lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 5. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> Het algemeen personeelsregister vermeldt :
1° voor de werkgever : de naam, voornaam en woonplaats of maatschappelijke naam en de maatschappelijke zetel en, in voorkomend geval, de benaming waaronder de werkgever zich tot het publiek richt.
2° voor iedere werknemer :
a) het nummer van inschrijving;
b) de naam en voornaam;
c) de geboorteplaats en -datum;
d) het geslacht;
e) de woonplaats;
f) de nationaliteit;
g) de aard en het nummer van het identiteitsbewijs;
h) het nummer van de individuele pensioenrekening bij de Algemene Spaar- en Lijfrentekas; voor de werknemers die ingeschreven worden in het algemeen personeelsregister vanaf 1 januari 2003, wordt dit nummer vervangen door het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van het koninklijk besluit van 18 december 1996 houdende maatregelen met het oog op de invoering van een sociale identiteitskaart ten behoeve van alle sociaal verzekerden, met toepassing van de artikelen 38, 40, 41 en 49 van de wet van 26 juli 1996 houdende de modernisering van de sociale zekerheid en tot vrijwaring van de wettelijke pensioenstelsels;
i) de aanvangsdatum van de tewerkstelling;
j) de datum van de beëindiging van de overeenkomst.
```

### social-documents-royal-decree-1980 p-4443cdaacd3e6936ddcfae5a (cited by lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 6. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> De vermeldingen van artikel 5, 2°, d, e, f, g en h, moeten in het algemeen personeelsregister niet worden ingeschreven indien de werkgever voor al zijn werknemers individuele identificatiefiches bijhoudt en hij :
1° op deze fiches alle vermeldingen opgesomd in artikel 5 inschrijft;
2° deze fiches samen met het algemeen personeelsregister bijhoudt en bewaart overeenkomstig de bepalingen die van toepassing zijn voor het bijhouden en het bewaren van het algemeen personeelsregister;
3° deze fiches ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit.
```

### social-documents-royal-decree-1980 p-047494e5bd5135ed1e27d7a4 (cited by lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 7. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> De vermeldingen worden door de werkgever in het algemeen personeelsregister ingeschreven :
1° vóór elke andere vermelding, de vermeldingen van artikel 5, 1°;
2° uiterlijk op het tijdstip van de tewerkstelling van de werknemer de vermeldingen van artikel 5, 2°, a tot i ;
3° binnen zeven kalenderdagen na de dag van de beëindiging van de overeenkomst, de vermeldingen van artikel 5, 2°, j.
```

### social-documents-royal-decree-1980 p-2208dc3ff4f4eb6206dc9337 (cited by lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 9. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> De werkgever die op meerdere plaatsen werknemers tewerkstelt, houdt het algemeen personeelsregister bij, ofwel :
1° op het adres waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
2° op één der plaatsen van het werk;
3° in zijn woonplaats of op de maatschappelijke zetel indien deze in België gevestigd zijn; bij gebreke hiervan, in de in België gelegen woonplaats van een natuurlijke persoon, die, als lasthebber of aangestelde van de werkgever, het algemeen personeelsregister bijhoudt.
De werkgever die het algemeen personeelsregister op één van de in het eerste lid, 2° of 3°, bedoelde plaatsen zal, of zal doen bijhouden, brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de Inspectie van de sociale wetten van de Federale Overheidsdienst, Werkgelegenheid, Arbeid en Sociaal Overleg in wiens district het register zal bijgehouden worden.
```

### social-documents-royal-decree-1980 p-e17196f95e0223ebe5e8f9a1 (cited by lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 10. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> Onverminderd de bepalingen van de artikelen 8 en 9, moeten de werkgevers het algemeen personeelsregister op een gemakkelijk toegankelijke plaats bijhouden zodat de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit op elk ogenblik er inzage kunnen van nemen.
```

### social-documents-royal-decree-1980 p-2daae62c908d993830b406c7 (context by lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 10bis. (Opgeheven) <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003>
Onderafdeling 2. <Ingevoegd bij KB 2003-02-25/31, art. 5; Inwerkingtreding : 01-01-2003> - Het speciaal personeelsregister.
```

### social-documents-royal-decree-1980 p-d87e140e171d874ffdbaab6a (cited by lk-77887598-62cb-4873-8ea4-a2f37c22e55c)

```text
Art. 8. <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003> De werkgever die zijn werknemers op één plaats tewerkstelt houdt op die plaats het algemeen personeelsregister bij.
De werkgever die zijn werknemers tewerkstelt, ofwel gewoonlijk minder dan vijf achtereenvolgende arbeidsdagen op éénzelfde plaats, ofwel aan werken opgesomd in artikel 1 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mag het algemeen personeelsregister evenwel bijhouden, ofwel:
1° op het adres waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
2° in zijn woonplaats of op de maatschappelijke zetel indien deze in België gevestigd zijn; bij gebreke hiervan, in de in België gelegen woonplaats van een natuurlijk persoon die, als lasthebber of aangestelde van de werkgever, het algemeen personeelsregister bijhoudt.
De werkgever die het algemeen personeelsregister op één van de in het tweede lid bedoelde plaatsen zal, of zal doen bijhouden, brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de Inspectie van de sociale wetten van de Federale Overheidsdienst, Werkgelegenheid, Arbeid en Sociaal Overleg in wiens district het register zal bijgehouden worden.
```

### social-penal-code-2010 p-1054aae2b4bd744528831223 (context by lk-7a70ee11-dfd9-484f-9035-9d54d5ab9773)

```text
Art. 171/6. [1 De kosteloze verplichte opleidingen
```

### social-penal-code-2010 p-3b8f344c111a64a9a6ecb2cf (cited by lk-7a70ee11-dfd9-484f-9035-9d54d5ab9773)

```text
§ 1. Wordt bestraft met een sanctie van niveau 3, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees
Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de
Europese Unie, aan zijn werknemer niet kosteloos de opleidingen aanbiedt wanneer die noodzakelijk zijn voor de
werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt
door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten
overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire
comités.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-8e81f81115e09f3881c22896 (cited by lk-7a70ee11-dfd9-484f-9035-9d54d5ab9773)

```text
§ 2. Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees
Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de
Europese Unie:
1° buiten de werkuren de opleidingen verstrekt die noodzakelijk zijn voor de werknemer om het werk waarvoor
hij is aangeworven, uit te voeren, en die moeten worden verstrekt door de werkgever in toepassing van een
wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december
1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, zonder dat hij aantoont dat het
organiseren ervan tijdens de werkuren onmogelijk is;
2° de opleidingsuren die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te
voeren, en die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een
collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de
collectieve arbeidsovereenkomsten en de paritaire comités, niet in aanmerking neemt als arbeidsduur.
Pagina 91 van 130 Copyright Belgisch S taatsblad 10-09-2026
Voor de in de het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.]1
----------
(1)<Ingevoegd bij W 2022-10-07/09, art. 37, 056; Inwerkingtreding : 10-11-2022>
Afdeling 3. - Overmaken door de werkgever van documenten die de werknemers toelaten hun recht te doen
gelden op de vergoedingen in geval van sluiting van ondernemingen
```

### social-penal-code-2010 p-57b0d4d4157162c0c3cbbb24 (context by lk-7a70ee11-dfd9-484f-9035-9d54d5ab9773)

```text
Art. 172. Het overmaken door de werkgever van documenten die de werknemers toelaten hun recht te doen
gelden op de vergoedingen in geval van sluiting van ondernemingen
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber, de vereffenaar,
de commissaris inzake opschorting, of de curator, de werkgever die een overname van actief heeft verricht, zijn
aangestelde of zijn lasthebber die, met inbreuk op de wet van 26 juni 2002 betreffende de sluiting van de
ondernemingen en op zijn uitvoeringsbesluiten, het Fonds tot vergoeding van de in geval van sluiting van
ondernemingen ontslagen werknemers niet de door de Koning bepaalde inlichtingen verstrekt en de juistheid
ervan bevestigt, ze dagtekent en ze ondertekent.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
Afdeling 4. - Educatief verlof
Afdeling 4. - (VLAAMS GEWEST)
<Opgeheven bij DVR 2015-04-24/05, art. 42, 014; Inwerkingtreding : 01-05-2015>
```

### social-security-act-1969 p-810194da1ba63880aac46468 (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351, lk-f19c68bc-a7bb-4e08-b13a-3dd5fd746acc)

```text
Art. 13. De Rijksdienst voor maatschappelijke zekerheid mag een mechanografische dienst oprichten en die ter beschikking stellen van de instellingen bedoeld bij artikel 19. Hij kan zich eveneens verenigen met genoemde instellingen met het oog op de oprichting ervan. De werkingskosten van deze dienst worden onder die verschillende instellingen verdeeld.
Deze Rijksdienst kan eveneens de uitvoering van mechanografische werkzaamheden aan een private instelling toevertrouwen, op voorwaarde dat hij bij deze instelling over een permanent vertegenwoordiger beschikt, die met het regelmatig toezicht op deze voor zijn rekening uitgevoerde werkzaamheden wordt belast. Het Beheerscomité van de Rijksdienst duidt die permanente vertegenwoordiger aan onder de leidende ambtenaren van die dienst en met de goedkeuring van de Minister die de sociale voorzorg in zijn bevoegdheid heeft. (...) <W 1996-04-29/32, art. 133, 011; Inwerkingtreding : 01-01-1999>
HOOFDSTUK III. - BIJDRAGEN VOOR SOCIALE ZEKERHEID.
Afdeling 1. - Berekening van de bijdragen.
```

### social-security-act-1969 p-8376d1754d4c32ad1275def3 (cited by lk-da21432f-bb3d-45d2-b8de-f4257d203351, lk-f19c68bc-a7bb-4e08-b13a-3dd5fd746acc)

```text
Art. 14.§ 1. De bijdragen voor sociale zekerheid worden berekend op grond van het loon van de werknemer.
§ 2. Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij in Ministerraad overlegd besluit, verruimen of beperken.
§ 3. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het bedrag bepaald in artikel 38, § 3novies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.) <W 2008-07-24/35, art. 166, 037; Inwerkingtreding : 01-01-2008>
[2 § 3bis. Het flexiloon als bedoeld in [3 artikel 3, 2°]3, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]2
[4 § 3ter. De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 § 3quater. Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 § 4. Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover zij beschikt.]1
----------
(1)<W 2009-12-23/04, art. 64, 039; Inwerkingtreding : 01-01-2010>
(2)<W 2015-11-16/05, art. 14, 059; Inwerkingtreding : 01-12-2015>
(3)<W 2015-12-26/03, art. 94, 060; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 19, 069; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 19, 073; Inwerkingtreding : 01-03-2019>
```

### social-security-act-1969 p-f9f25d3289a96e8c88a923d4 (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351, lk-f19c68bc-a7bb-4e08-b13a-3dd5fd746acc)

```text
Art. 15. (De bijdragen worden berekend naargelang van het onderscheid bepaald bij artikel 17 op het geheel of een gedeelte van het loon. In het laatste geval zijn de grenzen tot waar het loon wordt in aanmerking genomen vastgesteld op (16 375 F, 27 075 F en 34 500 F) per maand. Deze bedragen evenals de grenzen die voortvloeien uit de toepassing van de in artikel 17 bedoelde herwaarderingscoëfficiënten kunnen, naargelang van de economische noodwendigheden en na advies van de Nationale Arbeidsraad, door de Koning bij een in Ministerraad overlegd besluit worden gewijzigd.) <W 24-12-1974, art. 1> <W 08-08-1980, art. 124, § 1>
De Koning kan andere grenzen bepalen, wanneer het loon slaat op een arbeidsperiode die niet met de maand samenvalt, zonder dat echter de verschuldigde bijdragen op een bedrag mogen slaan dat per kalenderjaar de som overschrijdt van de maandloongrenzen van dit jaar.
```

### social-security-principles-act-1981 p-b2cfedfe4385b85aac5c462e (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351; excerpt; retrieve the complete passage with source.passages)

```text
[19 Op voorstel van het paritair comité voor het bouwbedrijf kan de Koning, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de berekeningswijze van de bijdrage bepaald in het zesde lid van toepassing verklaren op de werkgevers die ressorteren onder het voornoemde paritair comité.]19
De bijdrage is verschuldigd samen met en binnen dezelfde termijnen als de bijdragen voor sociale zekerheid die, op grond van voormelde wet van 27 juni 1969, betrekking hebben op het kwartaal waarbinnen het bedrag werd medegedeeld.
Wijzigingen aan de aangiften mogen geen vermindering van het verschuldigde bedrag met zich meebrengen. [19 De Rijksdienst voor Sociale Zekerheid (RSZ) is belast met de overdracht van de opbrengst ervan aan de Rijksdienst voor jaarlijkse vakantie.]19] <W 2004-07-09/30, art. 286, 061; Inwerkingtreding : 01-01-2005>
[19 De Minister van Werk kan eventueel, na advies van de adviescommissie bedoeld in artikel 18, § 1, van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag, over een erkenning als onderneming in moeilijkheden beslissen om, in het kader van een erkenning bedoeld in artikel 14 van ditzelfde besluit van 3 mei 2007, [33 de kwartaalbijdrage beoogd in het vijfde lid of de jaarlijkse bijdrage beoogd in het achtste lid, te halveren in het jaar van de erkenning waarin het kwartaal van de verschuldigde bijdrage zich situeert en eventueel in het er op volgende jaar]33. De algemene directie Collectieve Arbeidsbetrekkingen deelt de beslissingen onmiddellijk mee aan de Rijksdienst voor Sociale Zekerheid en om de drie maanden aan de Nationale Arbeidsraad.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad aangenomen op voorstel of na advies van het bevoegde paritair comité, een tijdelijke vrijstelling [33 van de kwartaalbijdrage, beoogd in het vijfde lid, of van de jaarlijkse bijdrage, beoogd in het achtste lid, voorzien voor]33 één of meerdere sectoren die zich in een economische risicosituatie bevinden. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening, wat dient verstaan te worden onder "economische risicosituatie", de procedure voor de toekenning van de vrijstelling tijdelijke afwijking en de controle erop.
De algemene directie Collectieve Arbeidsbetrekkingen deelt de beslissingen onmiddellijk mee aan de Rijksdienst voor Sociale Zekerheid en om de drie maanden aan de Nationale Arbeidsraad.
De Koning kan in geval van uitzonderlijke economische omstandigheden, bij een besluit vastgesteld na overleg in de Ministerraad aangenomen op voorstel of na advies van de Nationale Arbeidsraad, in een tijdelijke afwijking voorzien die algemeen geldt.
[33 ...]33 ]19
[§ 3septies.
[39 Een solidariteitsbijdrage wordt vastgesteld ten laste van de toegetreden werknemer in de zin van artikel 2, 19°, van de wet van 22 mei 2001 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers. Zij is verschuldigd op de uitkering in speciën van de identieke winstpremie in de zin van artikel 2, 7/2°, en op de uitkering in speciën van de gecategoriseerde winstpremie in de zin van artikel 2, 7/3°, van dezelfde wet.]39
De bijdragevoet wordt vastgesteld op 13,07 % van het uitgekeerde bedrag.
Deze bijdrage wordt door de werkgever of de vennootschap in de zin van artikel 2, 1°, van dezelfde wet betaald, binnen dezelfde termijnen en onder dezelfde voorwaarden als de sociale zekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdrage wordt gestort aan de R.S.Z.-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van de algemene regeling van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale Zekerheid, zijn van toepassing.] <W 2004-12-27/30, art. 3, 063; Inwerkingtreding : 01-01-2005>
(§ 3octies.
Om aanspraak te kunnen maken op het voordeel van de totale of gedeeltelijke vrijstelling van sociale zekerheidsbijdragen bedoeld in §§ 3 en 3bis, van de totale of gedeeltelijke vrijstelling van storting van ingehouden bijdragen, van een vermindering van sociale zekerheidsbijdragen, bedoeld in §§ 2, 3 en 3bis, alsook van een stelsel van forfaitaire bijdragen bepaald door of krachtens deze wet, mag de werkgever zich niet in één van volgende situaties bevinden :
1. de aangifte van sociale zekerheid werd vastgesteld of rechtgezet in toepassing van artikel 22 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders of gelijkaardige bepalingen toepasbaar door de Rijksdienst voor Sociale Zekerheid van de provinciale en plaatselijke overheidsdiensten;
2. de onmiddellijke aangifte van tewerkstelling gebeurde voor één of meer werknemers niet conform de bepalingen van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels;
3. één of meerdere werknemers tewerkstellen die geen onderdanen zijn van de Europese Economische Ruimte, die geen titularis zijn van een geldige verblijfsvergunning of van een arbeidsvergunning, in overtreding met de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers;
4. één of meer werknemers t
[... 312 more characters]
```

### social-security-principles-act-1981 p-bd5f5165c1b500f2e87a06f7 (cited by lk-da21432f-bb3d-45d2-b8de-f4257d203351; excerpt; retrieve the complete passage with source.passages)

```text
[... 1989 characters before]
esters die volgen.
De Koning kan in dit besluit ook bepalen dat het verlies van het voordeel bedoeld in het eerste lid zal worden toegepast voor het trimester tijdens welk één van de situaties bedoeld in het eerste lid zich voordeed, alsook voor de 8 trimesters die volgen wanneer één van deze situaties wordt vastgesteld bij dezelfde werkgever in de 24 maanden die volgen op de eerste situatie die aanleiding gaf tot toepassing van het verlies van het voordeel bedoeld in het eerste lid.
Bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, kan de Koning bepalen dat de werkgever, om aanspraak te maken op het voordeel bedoeld in het eerste lid, zich niet mag bevinden in de situatie dat hij, zonder verantwoording, zijn verplichtingen niet nakomt inzake de betaling van sociale zekerheidsbijdragen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, na advies van de Nationale Arbeidsraad, nadere regels tot uitvoering van dit artikel bepalen.
De bepalingen van deze paragraaf zijn niet van toepassing op de werkbonus geregeld bij de wet van 20 december 1999 tot toekenning van een werkbonus onder de vorm van een vermindering van de persoonlijke bijdragen van sociale zekerheid aan werknemers met lage lonen en aan sommige werknemers die het slachtoffer waren van een herstructurering noch op de vermindering bepaald bij artikel 35 van deze wet.) <W 2005-07-11/30, art. 19, 064; Inwerkingtreding : 01-07-2005>
(§ 3novies.
[18 De werkgever is een bijzondere bijdrage van 33 % verschuldigd op het bedrag van de niet-recurrente resultaatsgebonden voordelen die worden toegekend met toepassing van hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en van Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I), en dit ten belope van een plafond van [25 3.169 euro]25 per kalenderjaar, per werknemer bij elke werkgever die hem in dienst heeft.
Een solidariteitsbijdrage van 13,07 % is eveneens verschuldigd door de werknemer op het in het eerste lid bedoelde bedrag, en dit ten belope van hetzelfde plafond van [25 3.169 euro]25 per kalenderjaar, per werknemer bij elke werkgever die hem in dienst heeft.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, genomen op unaniem en eensluidend advies van de Nationale Arbeidsraad, het in de vorige leden bedoelde bedrag van [25 3.169 euro]25 aanpassen.
Het bedrag van [25 3.169 euro]25 is gekoppeld aan de gezondheidsindex van de maand november 2012. Vanaf 1 januari 2013 wordt dit bedrag jaarlijks op 1 januari aangepast volgens de volgende formule : het basisbedrag wordt vermenigvuldigd met de gezondheidsindex van de maand november van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn, en gedeeld door de gezondheidsindex van de maand november 2012. Het aldus berekende bedrag wordt op de hogere euro afgerond.
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]18
(§ 3decies.
[1 De werkgever is een solidariteitsbijdrage van 33 % verschuldigd op alle sommen die hij in plaats van zijn werknemer betaalt of aan zijn werknemer terugbetaalt, als betaling van een verkeersboete, een minnelijke schikking of een onmiddellijke inning met betrekking tot een verkeersboete, opgelopen door de werknemer tijdens de uitoefening van zijn arbeidsovereenkomst.]1
```

### social-security-principles-act-1981 p-b4a20e703a42984a6a269f31 (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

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

### social-security-principles-act-1981 p-72683a7678a26b353292b6ef (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. ]62
[48 § 3unvicies. De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de coronapremie bedoeld in artikel 19quinquies, § 4, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, toegekend vanaf 1 augustus 2021.
[55 De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de koopkrachtpremie bedoeld in artikel 19quinquies, § 5, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]55
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verant-woording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]48
(§ 4. De Koning kan bij een in Ministerraad overlegd besluit dat ten vroegste uitwerking heeft met ingang van 1 april 1984, de bijdragen en de bijdragevoeten bedoeld in artikel 2 van de besluitwet van 10 januari 1945 betreffende de maatschappelijke zekerheid van de mijnwerkers en ermee gelijkgestelden, en het artikel 3 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke zekerheid der zeelieden ter koopvaardij, wijzigen.) <KBN287 1984-03-31/39, art. 4, 002>
(NOTA: bij arrest nr.152/2019 van 24-10-2019 (B.St. 14-11-2019, p.105647), heeft het Grondwettelijk Hof artikel 38, § 3septdecies, tweede en derde lid, zoals aangevuld bij artikel 66 van de programmawet van 25 december 2017, in zoverre de vrijstellingen van de bijdrage die erin worden beoogd, niet van toepassing zijn op de werknemers die in een mechanisme van volledige vrijstelling van prestaties zijn gestapt met toepassing van een individuele of collectieve arbeidsovereenkomst die tussen 28 september 2017 en 29 december 2017 is gesloten.
----------
(1)<W 2009-06-17/01, art. 55, 084; Inwerkingtreding : 01-01-2009>
(10)<W 2013-12-26/08, art. 95, 101; Inwerkingtreding : 01-01-2014>
(11)<W 2013-12-26/08, art. 105, 101; Inwerkingtreding : 01-01-2014>
(12)<W 2009-12-30/01, art. 89, 086; Inwerkingtreding : 10-01-2010>
(13)<W 2014-04-24/44, art. 2, 104; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-55fc8a3e786fbe58d706d3a7 (cited by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
(14)<W 2014-05-15/35, art. 73, 105; Inwerkingtreding : 01-01-2014>
(15)<W 2009-12-23/04, art. 105, 087; Inwerkingtreding : 01-01-2010>
(16)<W 2011-04-14/06, art. 93, 091; Inwerkingtreding : 06-05-2011>
(17)<W 2011-12-28/01, art. 78, 092; Inwerkingtreding : 01-01-2012>
(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>
(19)<W 2012-06-22/02, art. 24, 095; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2016>
(20)<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>
(21)<W 2012-12-27/06, art. 64, 096; Inwerkingtreding : 01-01-2012>
(22)<W 2014-04-25/77, art. 53, 106; Inwerkingtreding : 01-01-2015>
(23)<W 2014-04-25/77, art. 54, 106; Inwerkingtreding : 01-01-2015>
(24)<W 2014-04-25/77, art. 57, 106; Inwerkingtreding : 01-01-2015>
(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>
(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>
(27)<W 2015-07-20/13, art. 13, 112; Inwerkingtreding : 01-09-2015>
(28)<W 2015-07-20/13, art. 14, 112; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 15>
(29)<W 2015-07-20/13, art. 16, 112; Inwerkingtreding : 01-09-2015>
(30)<W 2015-11-16/05, art. 16, 113; Inwerkingtreding : 01-12-2015>
(31)<W 2015-12-26/04, art. 17, 114; Inwerkingtreding : 01-04-2016>
(32)<W 2012-12-27/06, art. 66, 096; Inwerkingtreding : 01-01-2017>
(33)<W 2016-05-16/01, art. 26, 117; Inwerkingtreding : 01-04-2016>
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### social-security-act-1969 p-671e9215b59ab1a41035326c (context by lk-bd81063a-f1d4-4e7d-9f43-bb2df75afc68)

```text
Art. 21/3. [1 Het aggregeren, op het niveau van de natuurlijke persoon, van loon- en prestatiegegevens verkregen van de werkgever die nodig zijn voor de toepassing van de sociale zekerheid geschiedt door de Rijksdienst van Sociale Zekerheid.
Het aggregeren van gegevens, op het niveau van de natuurlijke persoon, met andere dan in het eerste lid bedoelde gegevens die nodig zijn voor de toepassing van de sociale zekerheid geschiedt gezamenlijk door de openbare instellingen van sociale zekerheid die overeenkomstig de functionele opdeling bedoeld in artikel 9 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid met de opslag van de betrokken gegevens zijn belast.]1
----------
(1)<Ingevoegd bij W 2026-05-30/01, art. 116, 094; Inwerkingtreding : 11-06-2026>
```

### social-security-act-1969 p-130787ec50606974ba1ea198 (cited by lk-bd81063a-f1d4-4e7d-9f43-bb2df75afc68, lk-33c9a0cc-fc6f-4abf-8b9c-419fcadb458a)

```text
Art. 21bis. <Ingevoegd bij W 1999-01-25/32, art. 63; Inwerkingtreding : 16-02-1999> De werkgever die deze hoedanigheid verliest doordat hij ophoudt, gedurende ten minste een burgerlijk kwartaal, verzekeringsplichtig personeel tewerk te stellen moet, binnen de door de Koning vastgestelde termijn, de Rijksdienst voor sociale zekerheid daarvan in kennis stellen.
```

### social-security-act-1969 p-b0f8b548ac55bd3d30918ff5 (cited by lk-bd81063a-f1d4-4e7d-9f43-bb2df75afc68, lk-33c9a0cc-fc6f-4abf-8b9c-419fcadb458a)

```text
Art. 22.Wanneer geen dan wel een onvolledige of onjuiste (driemaandelijkse) aangifte is gedaan, bepaalt de Rijksdienst voor maatschappelijke zekerheid ambtshalve het bedrag van de verschuldigde bijdragen aan de hand van alle reeds voorhanden gegevens, of na alle daartoe nuttig geachte inlichtingen te hebben ingewonnen bij de werkgever, (of de curator) die verplicht is ze te verstrekken. <W 2008-12-22/32, art. 70 en 92, 1°, 038; Inwerkingtreding : 01-01-2009>
[3 In geval van een veroordeling op basis van artikel 107/1/1 van het Sociaal Strafwetboek wordt het bedrag overeenstemmend met het ontnomen voordeel bedoeld in voormeld artikel 107/1/1 geïnd overeenkomstig de bepalingen van deze wet.]3
Van het bedrag van de aldus vastgestelde schuldvordering wordt de werkgever (of de curator) bij aangetekende brief kennis gegeven. <W 2008-12-22/32, art. 70, 2°, 038; Inwerkingtreding : 01-01-2009>
(De Rijksdienst mag ook, op kosten van de nalatig werkgever of zijn mandataris, (of op kosten van de nalatige curator) de vereiste aangifte ambtshalve laten opmaken door de ambtenaren bedoeld in artikel 31. <W 2008-12-22/32, art. 92, 3°, 038; Inwerkingtreding : 01-01-2009>
De Rijksdienst mag eveneens, op kosten van de nalatige werkgever of zijn mandataris, (of op kosten van de nalatige curator) de rechtzettingen van onjuiste of onvolledige verklaringen ambtshalve laten opmaken door de ambtenaren bedoeld in artikel 31 of door de binnendienst van de Rijksdienst. <W 2008-12-22/32, art. 92, 4°, 038; Inwerkingtreding : 01-01-2009>
De Koning kan de voorafgaande procedure bepalen die de Rijksdienst moet volgen voordat de sanctie bepaald in het derde en het vierde lid toegepast wordt. Hij bepaalt eveneens de berekeningswijze van de kosten bedoeld in de vorige leden.) <W 2004-12-27/30, art. 4, 024; Inwerkingtreding : 01-01-2005>
(De kosten voor het opmaken van de aangifte ten laste van de curator vormen een boedelschuld.) <W 2008-12-22/32, art. 92, 5°, 038; Inwerkingtreding : 01-01-2009>
[2 ...]2
----------
(1)<W 2016-07-10/03, art. 19, 062; Inwerkingtreding : 01-01-2017>
(2)<W 2022-02-28/04, art. 24, 081; Inwerkingtreding : 01-01-2022>
(3)<W 2026-05-30/01, art. 135, 094; Inwerkingtreding : 01-07-2026>
```

### rsz-royal-decree-1969 p-a23de48b22f3a18cfcd429b6 (context by lk-bd81063a-f1d4-4e7d-9f43-bb2df75afc68)

```text
Art. 32bis.<KB 2007-04-30/42, art. 9, 135; Inwerkingtreding : 01-04-2007> § 1. [2 Op de eerste dag van elk kwartaal worden de forfaitaire daglonen, waarop de socialezekerheidsbijdragen worden berekend, [6 die van toepassing zijn in het Paritair Comité voor het hotelbedrijf,]6 aangepast aan de evolutie van het gewaarborgd gemiddeld minimum maandinkomen in de zin van artikel 3 van de collectieve arbeidsovereenkomst nr. 43 gesloten op 2 mei 1988 in de Nationale Arbeidsraad houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen, algemeen verbindend verklaard bij koninklijk besluit van 29 juli 1988.]2
[2 Wanneer een verhoging van het gewaarborgd gemiddeld minimum maandinkomen in de loop van een kwartaal wordt vastgesteld, worden de forfaitaire daglonen aangepast met ingang van de eerste dag van het kwartaal dat volgt op deze verhoging; indien de verhoging van het gewaarborgd gemiddeld minimum maandinkomen samenvalt met het begin van een kwartaal, worden de forfaitaire daglonen aangepast met ingang van dat kwartaal.]2
[6 Op 1 januari van elk jaar worden de forfaitaire daglonen waarop de socialezekerheidsbijdragen worden berekend, die van toepassing zijn in het Paritair Comité voor de landbouw en in het Paritair Comité voor het tuinbouwbedrijf, geïndexeerd. De toe te passen indexeringscoëfficiënt is gelijk aan de afgevlakte gezondheidsindex van november van het jaar N-1/afgevlakte gezondheidsindex november van het jaar N-2. De coëfficiënt bestaat uit 4 decimalen en wordt afgerond naar het hogere cijfer indien het vijfde decimaal gelijk is aan of groter dan 5. De berekening gebeurt steeds op basis van de meest recente forfaitaire daglonen.
Indien tijdens een kwartaal een absolute verhoging van het gewaarborgd gemiddeld minimum maandinkomen onafhankelijk van de indexevolutie wordt vastgesteld, worden de forfaitaire daglonen aangepast met ingang van de eerste dag van het kwartaal volgend op deze verhoging. Valt deze verhoging van het gewaarborgd gemiddeld minimum maandinkomen samen met het begin van een kwartaal, dan worden de forfaitaire daglonen aangepast met ingang van datzelfde kwartaal.]6
[7 § 1/1. Voor de toepassing van artikel 31bis vormen de forfaitaire daglonen die van toepassing zijn op 1 juli 2023 de basis voor de indexering.]7
§ 2. [2 Op 1 januari van alle oneven jaren vergelijkt de minister bevoegd voor Sociale Zaken de evolutie van de forfaitaire daglonen, zoals aangepast overeenkomstig de bepaling van § 1, met de evolutie van de conventionele lonen van toepassing in de sector waartoe de werkgever behoort en past hij de forfaitaire daglonen aan, rekening houdend met de evolutie van deze conventionele lonen, evenwel zonder dat de forfaitaire daglonen kunnen dalen. De aanpassing wordt gedaan bij [7 ministerieel]7 besluit dat een tabel bevat met de forfaitaire daglonen per functie en per leeftijdscategorie. De aldus herberekende en kenbaar gemaakte forfaits gelden vanaf de eerste dag van het kwartaal dat volgt op de publicatie in het Belgisch Staatsblad.
[5 De forfaitaire daglonen die van toepassing zijn op 1 juli 2023, gelden als basis voor de vergelijking en aanpassing bedoeld in het eerste lid.]5]2
[5 ...]5
§ 3. [6 ...]6
----------
(1)<KB 2016-07-15/03, art. 5, 184; Inwerkingtreding : 01-01-2017>
(2)<KB 2018-03-18/08, art. 5, 199; Inwerkingtreding : 01-01-2018>
(3)<KB 2023-11-08/03, art. 3, 242; Inwerkingtreding : 01-07-2023>
(4)<KB 2023-12-17/13, art. 3, 244; Inwerkingtreding : 01-01-2024>
(5)<KB 2026-04-14/05, art. 3,e,f, 259; Inwerkingtreding : 01-01-2024>
(6)<KB 2026-04-14/05, art. 3,a,b,g, 259; Inwerkingtreding : 01-01-2026>
(7)<KB 2026-04-14/05, art. 3, 259; Inwerkingtreding : 02-05-2026>
HOOFDSTUK III. - Aangifte en betaling van de bijdragen.
Afdeling 1. - Algemene regeling.
```

### rsz-royal-decree-1969 p-0189465e4133c72be59aba2c (cited by lk-bd81063a-f1d4-4e7d-9f43-bb2df75afc68)

```text
Art. 33.(§ 1. De Rijksdienst voor sociale zekerheid kent aan iedere bijdrageplichtige werkgever een inschrijvingsnummer toe dat hem wordt meegedeeld binnen acht dagen volgend op de verzending van de ter post aangetekende aanvraag.) <KB 1990-03-12/32, art. 2, 030; Inwerkingtreding : 01-04-1990>
(§ 2.) De werkgever bezorgt het in artikel 21 van de wet bedoelde aangifteformulier aan de Rijksdienst voor maatschappelijke zekerheid uiterlijk de laatste dag van de maand na elk kalenderkwartaal, waarop de aangifte betrekking heeft. <KB 1990-03-12/32, art. 2, 030; Inwerkingtreding : 01-04-1990>
De erkende sociale secretariaten van werkgevers beschikken over een termijn van [1 veertien]1 werkdagen te rekenen van het verstrijken van de in het eerste lid bepaalde termijn om de Rijksdienst voor maatschappelijke zekerheid de aangiften van hun aangeslotenen te doen geworden. ([2 De Federale Overheidsdienst Beleid en Ondersteuning]2 beschikt over eenzelfde termijn van [1 veertien]1 werkdagen om de Rijksdienst voor maatschappelijke zekerheid de aangifte betreffende het door zijn bemiddeling betaalde overheidspersoneel, te doen geworden.) <KB 5-02-1979, art. 1>
De werkgever moet (vijf jaar) lang een afschrift van zijn aangiften bewaren. <KB 1996-12-20/31, art. 2, 067; Inwerkingtreding : 01-07-1996>
(De werkgever moet de Rijksdienst voor sociale zekerheid inlichten overeenkomstig artikel 21bis van de wet uiterlijk de laatste dag van de maand volgend op het volledig kalenderkwartaal tijdens hetwelk hij geen onderworpen personeel heeft tewerkgesteld.) <KB 2000-07-20/47, art. 1, 093; Inwerkingtreding : 01-10-2000>
----------
(1)<KB 2012-07-02/01, art. 1, 156; Inwerkingtreding : 01-06-2012>
(2)<KB 2026-04-14/05, art. 4, 259; Inwerkingtreding : 02-05-2026>
```

### rsz-royal-decree-1969 p-b92b94c3677ea3007097cfe9 (context by lk-bd81063a-f1d4-4e7d-9f43-bb2df75afc68)

```text
Art. 34.Het bedrag van de bijdragen is door de werkgever aan de Rijksdienst voor maatschappelijke zekerheid verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december.
[1 [4 De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal.]4 Voor het eerste, tweede en derde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde verschuldigde voorschot gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. Voor het vierde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde te betalen voorschot gelijk aan respectievelijk, 30, 35 en 15 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. [3 [4 Als de bedoelde werkgever geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of de werkgever geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of de betrokken werkgever geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4,]4 is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand. Deze som van 450 euro]3 is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels moeten worden meegedeeld. Wanneer het bedrag van de percentages berekend ten aanzien van de verschuldigde bijdrage van het overeenstemmende kwartaal van het vorige kalenderjaar, het bedrag van de percentages van de vermoedelijke bijdragen van het lopende kwartaal overschrijdt, kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen, onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is.]1
(Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken de bedragen van [1 [5 4.000,00]5 euro]1 en [3 450 euro]3, bedoeld bij het vorige lid, aanpassen. De nieuwe, aldus vastgestelde bedragen, worden in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.) [5 Het bedrag van de voorschotten bedoeld in de voorgaande leden wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]5 <KB 1994-07-25/39, art. 1, 056; Inwerkingtreding : 01-10-1994>
(Vierde lid opgeheven) <KB 2005-10-14/39, art. 1, 125; Inwerkingtreding : 01-10-2005>
(lid opgeheven) <KB 1993-01-25/31, art. 1, 048; Inwerkingtreding : 01-01-1993>
De bijdragen die voor het verstreken kwartaal verschuldigd zijn, alsook het saldo van die bijdragen, wanneer het een bij het tweede lid beoogde werkgever betreft, dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald [7 , of, als de werkgever een provinciaal of plaatselijk bestuur is, voor wie de betaling van het saldo via automatische inning wordt geregeld, uiterlijk de laatste dag van de tweede maand na dit kwartaal]7.
De erkende sociale secretariaten van werkgevers beschikken over een termijn van zes werkdagen, te rekenen van het verstrijken van de bij het tweede lid beoogde termijnen, en van [2 veertien]2 werkdagen, te rekenen van het verstrijken van [1 de bij het vierde lid beoogde termijnen, om de Rijksdienst]1 voor maatschappelijke zekerheid de bijdragen te doen geworden die zij binnen die termijnen van hun aangeslotenen hebben bekomen.
[6 De erkende sociale secretariaten beschikken over een termijn tot 24 april 2020 om de bijdragen die zij van hun aangeslotenen hebben ontvangen voor het derde voorschot voor het eerste kwartaal 2020 van hun aangeslotenen hebben ontvangen, aan de Rijksdienst voor Sociale Zekerheid door te storten.]6
----------
(1)<KB 2010-01-22/02, art. 1, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-07-02/01, art. 2, 156; Inwerkingtreding : 01-06-2012>
(3)<KB 2013-03-20/06, art. 1, 158; Inwerkingtreding : 01-04-2013>
(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>
(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>
(6)<KB 2020-04-09/09, art. 1, 209; Inwerkingtreding : 20-03-2020>
(7)<KB 2022-01-26/02, art. 1, 226; Inwerkingtreding : 01-01-2022>
```

### social-security-act-1969 p-0d97cb2941bb2f5199c4cefb (context by lk-33c9a0cc-fc6f-4abf-8b9c-419fcadb458a)

```text
Art. 22bis. <W 04-08-1978, art. 60> Als geen gegevens bekend zijn over de lonen, zal voornoemde Rijksdienst zich baseren op de voor elke bedrijfstak of categorie van werknemers bij collectieve arbeidsovereenkomst vastgestelde minimumlonen.
(Wanneer het onmogelijk is het bedrag van de door de werkgever verschuldigde bijdragen hetzij in zijn totaliteit hetzij individueel per werknemer, vast te stellen, wordt dit bedrag globaal bepaald door de Rijksdienst voor sociale zekerheid op basis van alle inlichtingen ingewonnen door de ambtenaren en beambten belast met het toezicht op de uitvoering van deze wet en haar uitvoeringsbesluiten, zelfs wanneer de identiteit of het juist aantal van de tewerkgestelde werknemers niet gekend is.
Het bedrag van de aldus vastgestelde schuldvordering wordt aan de werkgever met een aangetekende brief ter kennis gebracht.
De Koning bepaalt de bestemming van de sommen die globaal geïnd worden.) <W 1989-07-06/30, art. 19, 003; Inwerkingtreding : 01-04-1990>
```

### social-security-act-1969 p-35f4577aaa34a59e285a205a (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 25. Bij ontstentenis van een schriftelijk gedane toerekening, op het ogenblik van de betaling, door de schuldenaar van verschillende schulden, wordt de betaling op de oudste schuld toegerekend. De werkgever mag in geen geval zijn betaling voor een bepaalde regeling bestemmen.
```

### social-security-act-1969 p-e1d9374d5a02c4b78b0c6158 (cited by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 26. De werkgever mag op de werknemer niet de werknemersbijdrage verhalen, waarvan hij de inhoudingen te gepasten tijde zou nagelaten hebben te verrichten.
De werkgever is verplicht het nadeel te herstellen dat de werknemer heeft geleden ingevolge de nalatigheid of de vertraging bij de overdracht van de bijdragen.
```

### social-security-act-1969 p-9552b0ce95cba5d65e815e13 (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 27.[1 § 1. Erkende sociale secretariaten zijn sociale dienstverrichters zoals vermeld in art. 31ter, § 2, 1° van de wet van 29 juni 1981 betreffende de algemene beginselen van de sociale zekerheid der werknemers die krachtens hun erkenning de sociale bijdragen van hun aangesloten werkgevers innen met het oog op doorstorting aan de instellingen belast met de inning van de sociale zekerheidsbijdragen.
§ 2. De Koning stelt de voorwaarden vast waaronder sociale secretariaten van werkgevers door de Minister bevoegd voor de Sociale Zaken kunnen worden erkend ten einde in hoedanigheid van mandataris van hun aangeslotenen, de door deze wet bepaalde formaliteiten te vervullen. Hij bepaalt hun rechten en verplichtingen.
De Koning kan, aan de categorieën werkgevers die Hij bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, een financiële tussenkomst toekennen in de aansluitingskosten bij een erkend sociaal secretariaat, waarvan Hij het bedrag, de voorwaarden en de nadere regelen van de toekenning bepaalt.
De bedrijfsrevisoren van de sociale secretariaten brengen bij de Minister bevoegd voor de Sociale Zaken en bij de Rijksdienst voor Sociale Zekerheid binnen zestig dagen na de statutaire goedkeuring van het jaarverslag, schriftelijk verslag uit over de uitvoering van hun opdracht, inzonderheid met betrekking tot het boekhoudkundig plan door de Koning bepaald.
Het gebruik van de benaming " sociaal secretariaat " is uitsluitend voorbehouden aan de mandatarissen die overeenkomstig de door de Koning vastgestelde bepalingen als sociaal secretariaat erkend zijn.
De erkenning geeft aan het sociaal secretariaat het exclusieve recht om de door de aangesloten werkgevers verschuldigde bijdragen uitsluitend op girale wijze te innen en door te storten aan de Rijksdienst voor Sociale Zekerheid.
Bij gebreke aan deze specifieke erkenning is het een sociale dienstverrichter, zoals bedoeld in artikel 31ter, § 2, 1°, van voornoemde wet van 29 juni 1981 verboden tot de inning van bijdragen over te gaan.
§ 3. De erkenning als sociaal secretariaat kan worden ingetrokken door de Minister bevoegd voor de Sociale Zaken, op grond van een [3 ...]3 verslag van de [3 ...]3 Inspectie van de Rijksdienst voor Sociale Zekerheid en na advies van het Beheerscomité van de voormelde Rijksdienst dat de verantwoordelijken van het sociaal secretariaat hoort. Laatstgenoemden kunnen hun middelen ook schriftelijk uiteenzetten.
De beslissing tot intrekking kan onder meer gebaseerd worden op volgende elementen :
1° het feit dat het sociaal secretariaat, wetens en willens, de sociale wetgeving overtreedt of helpt te overtreden;
2° de vaststelling dat het aantal van de aangesloten werkgevers of van de door hen tewerkgestelde werknemers gedurende een ononderbroken periode van vier kwartalen lager is dan de door de Koning in de erkenningsvoorwaarden vastgestelde minima;
3° een manifest en blijvend gebrek aan kwaliteit, dat blijkt uit de resultaten van de kwaliteitsbarometer, zoals bepaald in artikel 27bis.
Het verslag van de in het eerste lid beoogde [3 inspectiedienst]3 bevat onder meer een gemotiveerd advies van de vermelde [3 dienst]3 betreffende de intrekking van de erkenning.]1
[4 ...]4
----------
(1)<W 2009-12-30/01, art. 51, 040; Inwerkingtreding : 01-01-2010>
(2)<W 2016-07-10/03, art. 20, 062; Inwerkingtreding : 01-01-2017>
(3)<W 2017-09-30/01, art. 14, 066; Inwerkingtreding : 01-07-2017>
(4)<W 2022-02-28/04, art. 25, 081; Inwerkingtreding : 01-01-2022>
```

### social-security-act-1969 p-e096c8a52d5fcff323f2512e (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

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
Dossiernummer : 1969062704
Naar boven
Naar boven
```

### social-security-act-1969 p-3c5c5833047c2bd64037e613 (cited by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Titel
1969062710
27 JUNI 1969. - Wet tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (NOTA : art. 30bis gewijzigd met ingang op een onbepaalde datum bij W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 02-07-2026)
Publicatie: 25 juli 1969
Nummer: 1969062710
bladzijde: 7258
Dossiernummer: 1969-06-27/04
Inwerkingtreding : 1 januari 1970
93 gearchiveerde versies
287 uitvoeringbesluiten
```

### social-security-act-1969 p-26ab3a3846c44105ffb6ac15 (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Inhoudstafel
HOOFDSTUK I. - [1 Definities en toepassingsgebied]1
```

### social-security-act-1969 p-cec8c37407e9febb72c504eb (context by lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b)

```text
Art. 27bis. [1 De Koning kan, na advies van het Beheerscomité van de voormelde Rijksdienst, bij een besluit vastgesteld na overleg in de Ministerraad, een kwaliteitsbarometer uitwerken voor de erkende sociale secretariaten. Deze is een middel om de kwaliteit te verbeteren van de behandeling van de gegevens en de gegevensuitwisseling met de instellingen van sociale zekerheid, nodig voor een goed beheer van de sociale zekerheid en moet de erkende sociale secretariaten in de mogelijkheid stellen om op een objectieve manier hun eigen prestaties te evalueren in de verschillende domeinen die het voorwerp uitmaken van de deelcontroles van de kwaliteitsbarometer en moet hen toestaan deze te verbeteren voor zover nodig.
Met als doel de correcte werking van de sociale secretariaten te objectiveren, is de barometer opgebouwd uit de volgende soorten deelcontroles :
- stilzwijgerscontroles
- technische controles
- financiële controles
- systeemcontroles op prioritaire anomalieën in de DmfA
- systeemcontroles op niet-prioritaire anomalieën in de DmfA
- crosscontroles.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de concrete inhoud van de deelcontroles bepalen. De technische uitwerking van de controles wordt gedefinieerd door de instellingen die bevoegd zijn voor de inning van de bijdragen.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, een procedure volgens dewelke de resultaten worden medegedeeld aan het sociaal secretariaat en het Beheerscomité van de voornoemde Rijksdienst en bepaalt de gevolgen die hieraan moeten worden gegeven.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de barometer ook geheel of ten dele toepassen op de sociale dienstverrichters, zoals bedoeld in artikel 31ter, § 2, 1°, van de voornoemde wet van 29 juni 1981, met uitzondering van de deelcontrole 3° financiële controles.]1
----------
(1)<Ingevoegd bij W 2009-12-30/01, art. 52, 040; Inwerkingtreding : 20-02-2017 (KB 2017-02-02/12, art. 10)>
Afdeling 2. - Burgerlijke sancties.
```

### social-security-act-1969 p-ce48f8bf9c2ce0e0b4b8a437 (cited by lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b)

```text
Art. 28.<W 2005-12-27/30, art. 82, 026; Inwerkingtreding : 09-01-2006> § 1. De werkgever die de bijdragen niet binnen de door de Koning vastgestelde termijnen stort, is aan de inningorganisme van de socialezekerheidsbijdragen een bijdrageopslag en (een verwijlinterest van 7 pct. verschuldigd, waarvan de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld). <W 2008-06-08/30, art. 43, 1°, 035; Inwerkingtreding : 01-01-2009>
De bijdrageopslag mag evenwel niet meer bedragen dan 10 pct. van de verschuldigde bijdragen (...). <W 2008-06-08/30, art. 43, 2°, 035; Inwerkingtreding : 01-01-2009>
§ 2 De werkgever die de voorschotten van bijdragen niet binnen de door de Koning vastgestelde termijn stort, is aan de inningorganisme van de socialezekerheidsbijdragen een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
§ 3. De Koning bepaalt ook de voorwaarden waaronder de inningorganisme van de socialezekerheidsbijdragen de werkgever vrijstelling of vermindering mag verlenen van de vaste vergoeding, de bijdrageopslag en de verwijlinteresten, voor zover de werkgever zich niet in een van de in artikel 38, § 3octies, eerste lid, van de voornoemde wet van 29 juni 1981 beschreven situaties bevindt.
[1 Het beroep tegen deze beslissing van het inningsorganisme van de socialezekerheidsbijdragen inzake vrijstelling of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 3, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-35f772e8f248f90b23f82edb (context by lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b)

```text
Art. 29.<W 2005-12-27/30, art. 82, 026; Inwerkingtreding : 09-01-2006> De werkgever (of de curator) die de aangifte, beoogd bij artikel 21, niet binnen de reglementaire termijnen doet geworden, of die een onvolledige of onjuiste verklaring laat geworden is aan de inningorganisme van de socialezekerheidsbijdragen een vergoeding verschuldigd waarvan het bedrag en de voorwaarden inzake toepassing bij koninklijk besluit worden vastgesteld. <W 2008-12-22/32, art. 93, 1°, 038; Inwerkingtreding : 01-01-2009>
De Koning bepaalt ook de voorwaarden waaronder de inningorganisme van de socialezekerheidsbijdragen aan de werkgever (of de curator) de kwijtschelding of de vermindering van de vergoeding beoogd in het eerste lid kan toekennen, voor zover de werkgever (of de curator) zich niet in een van de in artikel 38, § 3octies, eerste lid, van de voornoemde wet van 29 juni 1981 beschreven situaties bevindt. <W 2008-12-22/32, art. 93, 2° 038; Inwerkingtreding : 01-01-2009>
[1 Het beroep tegen deze beslissing inzake kwijtschelding of vermindering van het inningsorganisme van de socialezekerheidsbijdragen dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 4, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-2cb6eaeb3ed75a7ea7fd01ac (context by lk-309c8e54-e915-4a12-980f-9b952e00bf34)

```text
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald >
(15)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>
```

### social-security-act-1969 p-6b2cc2930a5bc682b64a5828 (cited by lk-309c8e54-e915-4a12-980f-9b952e00bf34)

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

### social-security-act-1969 p-81c700faff01c9b309822f48 (cited by lk-309c8e54-e915-4a12-980f-9b952e00bf34, lk-d51aaf86-8ee3-4e4d-b162-8b300497703b)

```text
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [2 na de verzending van een aangetekende ingebrekestelling ]2 te vereffenen.
[5 § 3/1. Voor de toepassing van paragraaf 2, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle vereiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
Voor de toepassing van diezelfde bepaling wordt niet beschouwd als schuldenaar ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die onder de bevoegdheid valt van het paritair comité voor de bewakings- en/of toezichtsdiensten (PC 317), ongeacht of hij al dan niet door de minister van Binnenlandse Zaken gemachtigd is om op te treden;
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds, doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd;
- die niet meer dan 900,00 EUR verschuldigd is als bijdrage aan dit Fonds.]5
§ 4. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de activiteiten aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de in artikel 12 van deze wet bedoelde databanken, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sancties, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regels volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van zowel de bijdragen als de gerechtskosten, de bijdrageopslagen, de vaste vergoedingen en de verwijlintresten.
```

### social-security-act-1969 p-b93fb53b5a53c168e799bf4d (cited by lk-309c8e54-e915-4a12-980f-9b952e00bf34, lk-d51aaf86-8ee3-4e4d-b162-8b300497703b)

```text
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. De opdrachtgever die de storting bedoeld in § 4, eerste lid, niet verricht heeft, is bovenop de betaling van het te storten bedrag, aan de voornoemde Rijksdienst een bijslag verschuldigd gelijk aan het te betalen bedrag.
De aannemer die de storting bedoeld in § 4, tweede lid, niet verricht heeft, is bovenop de betaling van het te storten bedrag, aan de voornoemde Rijksdienst een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
[7 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]7
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. In de sectoren en voor de activiteiten bepaald door de Koning moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, alvorens de activiteiten aan te vatten, volgens de door de Koning bepaalde modaliteiten aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de activiteiten te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de activiteiten andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. [4 Wanneer de Koning gebruik heeft gemaakt van de delegatie als bedoeld in § 1, 2°, rust de verplichting tot melding op de met de opdrachtgever gelijkgestelde aannemer.]4
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde dienst van de Federale Overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de activiteiten, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de activiteiten, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 9. De Koning kan de toepassing van de §§ 7 en 8 beperken tot de activiteiten waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijgesteld. [3 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]3
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde activiteiten uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering of een procedure van gerechtelijke reorganisatie.]1
```

### social-security-act-1969 p-8c9f78a1be2ed37592eeb856 (cited by lk-309c8e54-e915-4a12-980f-9b952e00bf34, lk-d51aaf86-8ee3-4e4d-b162-8b300497703b)

```text
----------
(1)<Hersteld bij W 2012-03-29/08, art. 62, 044; Inwerkingtreding : 16-04-2012>
(2)<W 2012-12-27/06, art. 39, 046; Inwerkingtreding : 10-01-2013>
(3)<W 2015-07-20/13, art. 8, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(4)<W 2015-11-16/05, art. 39, 059; Inwerkingtreding : 01-07-2015>
(5)<W 2018-12-21/49, art. 46, 072; Inwerkingtreding : 01-04-2019>
(6)<W 2019-04-13/09, art. 126, 075; Inwerkingtreding : 01-01-2020>
(7)<W 2022-02-28/04, art. 21, 081; Inwerkingtreding : 12-11-2020>
```

### social-security-act-1969 p-be8ae4754fdba27d0e122e9f (context by lk-309c8e54-e915-4a12-980f-9b952e00bf34, lk-d51aaf86-8ee3-4e4d-b162-8b300497703b)

```text
Art. 30quater. <W 1990-12-29/30, art. 14, 006; Inwerkingtreding : onbepaald > § 1. Onverminderd de verplichtingen die door deze wet worden opgelegd aan elke werkgever, is de persoon die, met het oog op het ontsnappen aan de sociale zekerheidswetgeving voor werknemers, in de hoedanigheid van werkend vennoot van een coöperatieve vennootschap ten onrechte is toegetreden tot het sociaal statuut der zelfstandigen ingericht door het koninklijk besluit nr. 38 van 27 juli 1967, hoofdelijk aansprakelijk voor de betaling van het werknemersaandeel in de sociale-zekerheidsbijdragen, verhoogd met de bijdrageopslagen en de intresten die betrekking hebben op de door hem uitgeoefende activiteiten vanaf de toetreding tot het voormeld sociaal statuut voor zelfstandigen.
§ 2. De Koning kan bepaalde categorieën van personen uitsluiten uit het toepassingsgebied van § 1.
§ 3. De Koning bepaalt de datum van inwerkingtreding van deze bepaling.
```

### social-security-act-1969 p-6c816e6e03bfd0cbc77e6285 (context by lk-55ed41b9-a90e-404b-9378-1ea1d08558bc)

```text
Art. 39.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 21°, 041; Inwerkingtreding : 01-07-2011>
Afdeling 5. - Invordering.
```

### social-security-act-1969 p-87941414d92e87c6b83f357d (cited by lk-55ed41b9-a90e-404b-9378-1ea1d08558bc; excerpt; retrieve the complete passage with source.passages)

```text
Art. 40.[1 § 1. De Rijksdienst voor Sociale Zekerheid gaat over tot invordering bij wijze van dwangbevel van de aan hem verschuldigde bedragen, onverminderd zijn recht om voor de rechter te dagvaarden.
[3 Alvorens over te gaan tot gerechtelijke invordering of invordering via dwangbevel, verzendt de Rijksdienst voor Sociale Zekerheid aan de schuldenaar een laatste ingebrekestelling met een boekhoudkundige verantwoording van de bedragen waarop de invordering betrekking heeft, bij aangetekend schrijven of door middel van een elektronische techniek zoals bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
Deze ingebrekestelling moet, op straffe van nietigheid, vermelden dat de Rijksdienst, indien de schuldenaar niet overgaat tot betwisting van de verschuldigde bedragen en geen afbetalingstermijnen vraagt en verkrijgt, per aangetekende zending, binnen de maand te rekenen vanaf de datum van kennisgeving van de ingebrekestelling, kan overgaan tot de invordering van deze bedragen door middel van een dwangbevel.
De ingebrekestelling moet de mogelijkheden vermelden waarover de schuldenaar beschikt om de schuldvordering te betwisten alsook de nadere regels voor de betwisting. De ingebrekestelling moet eveneens de mogelijkheid vermelden om afbetalingstermijnen te vragen.
Het toestaan van afbetalingstermijnen door de Rijksdienst voor Sociale Zekerheid schorst de uitvaardiging van een eventueel dwangbevel alsook de invordering via gerechtelijke weg, en dit in zoverre de toegekende afbetalingstermijnen strikt worden nageleefd.]3
§ 2. De bijdragen, bijdrageopslagen, verwijlintresten, de forfaitaire vergoedingen met inbegrip van de bijslagen en sommen als bedoeld in de artikelen 30bis en 30ter kunnen [3 , indien zij niet het voorwerp uitmaken van betwisting,]3 worden ingevorderd door middel van dwangbevel vanaf het ogenblik dat het bijzonder kohier waarin zij zijn opgenomen uitvoerbaar is verklaard.
Een uitvoerbaar verklaard kohier geldt als uitvoerbare titel met het oog op de invordering.
De kohieren worden uitvoerbaar verklaard door de administrateur-generaal, de adjunct-administrateur-generaal of een personeelslid waaraan deze bevoegdheid werd gedelegeerd door het Beheerscomité.
§ 3. Het dwangbevel van de Rijksdienst voor Sociale Zekerheid wordt uitgevaardigd door de administrateur-generaal, de adjunct-administrateur-generaal of een personeelslid waaraan deze bevoegdheid werd gedelegeerd door het Beheerscomité.
§ 4. Het dwangbevel wordt aan de schuldenaar bij gerechtsdeurwaardersexploot betekend. De betekening bevat een bevel om te betalen binnen de 24 uren op straffe van tenuitvoerlegging door beslag, alsook een boekhoudkundige verantwoording van de gevorderde bedragen en een afschrift van de uitvoerbaarverklaring.
§ 5. De schuldenaar kan tegen het dwangbevel verzet aantekenen voor de arbeidsrechtbank van zijn woonplaats of zijn maatschappelijke zetel.
Het verzet is, op straffe van nietigheid, met redenen omkleed; het dient gedaan te worden [3 hetzij door middel van een dagvaarding aan de Rijksdienst voor Sociale Zekerheid bij deurwaardersexploot betekend, hetzij door middel van een verzoekschrift op tegenspraak, en dit binnen een termijn van één maand te rekenen vanaf de betekening van het dwangbevel]3. De bepalingen van hoofdstuk VIII, eerste deel, van het Gerechtelijk Wetboek zijn van toepassing op deze termijn, met inbegrip van de verlengingen bepaald bij artikel 50, tweede lid, en artikel 55 van dit Wetboek.
De uitoefening van verzet tegen het dwangbevel schorst de tenuitvoerlegging van het dwangbevel, alsook de verjaring van de schuldvorderingen opgenomen in het dwangbevel, tot de uitspraak over de gegrondheid ervan is geveld. De reeds eerder gelegde beslagen behouden hun bewarend karakter.
§ 6. De Rijksdienst voor Sociale Zekerheid mag bewarend beslag laten leggen en het dwangbevel uitvoeren met gebruikmaking van de middelen tot tenuitvoerlegging bepaald bij deel V van het Gerechtelijk Wetboek.
De gedeeltelijke betalingen gedaan ingevolge de betekening van een dwangbevel verhinderen de voortzetting van de vervolgingen niet.
§ 7. De betekeningskosten van het dwangbevel evenals de kosten van tenuitvoerlegging of van bewarende maatregelen zijn ten laste van de schuldenaar.
Zij worden bepaald volgens de regels in acht te nemen voor de akten van de gerechtsdeurwaarders in burgerlijke zaken en handelszaken.
§ 8. De administratieve en gerechtelijke invordering van de bijdragen, bijdrageopslagen, verwijlintresten, gerechtskosten, de forfaitaire vergoedingen met inbegrip van de bijslagen en sommen als bedoeld in de artikelen 30bis en 30ter, is een opdracht van openbare dienst die door de Rijksdienst voor Sociale Zekerheid kan worden gedelegeerd aan een concessiehouder. Deze o
[... 1581 characters after]
```

### social-security-act-1969 p-ab360744cde6dabfbacd7038 (cited by lk-55ed41b9-a90e-404b-9378-1ea1d08558bc)

```text
- naam, voornamen, rijksregisternummer, geboortedatum, geboorteplaats, geslacht, burgerlijke stand, huwelijksvermogensstel, beroep, samenstelling van het gezin, contactgegevens (e-mail, telefoon,...), woonplaats en verblijfplaats, bankrekeningnummer van de schuldenaar of van een derde-beslagene, van een revindicant, van een erfgenaam of een mede-eigenaar, mede-beslaglegger, lasthebber, vennoot;
- de uitvoerbare titels verkregen door de RSZ;
- de gerechtsdeurwaardersakten;
- de roerende of onroerende, lichamelijke of onlichamelijke beslagbare goederen beschreven door de gerechtsdeurwaarder;
- de gegevens die opgenomen moeten zijn in de gerechtsdeurwaardersakten zoals bepaald in het Gerechtelijk Wetboek;
- het bedrag en de aard van de sociale schulden;
- de gegevens uitgewisseld om de uitvoering van de uitvoerbare titels te verzekeren;
- het uittreksel van het bestand van beslagberichten;
- de staat van de gerechtelijke procedures betreffende de lopende beslagen.
De betreffende gegevens worden behandeld met inachtneming van de beginselen als bedoeld [2 in de regelgeving inzake de verwerking van persoonsgegevens]2.
De Rijksdienst voor Sociale Zekerheid is de verantwoordelijke voor de verwerking van deze persoonlijke gegevens. Hij is bevoegd om deze persoonlijke gegevens mede te delen aan de concessiehouder en aan de gerechtsdeurwaarders, met het oog op de behandeling ervan met respect voor de wettelijke doelstellingen bepaald in het derde lid.
De concessiehouder mag deze niet langer bewaren dan de termijn noodzakelijk om de invorderingsprocedure tot een einde te brengen, met name tot de betaling van de schuld of de verklaring van niet-invorderbaarheid en de beëindiging van de tussenkomst van de gerechtsdeurwaarder in de betreffende procedure.]1
(NOTA : bij arrest nr.49/2019 van 04-04-2019 (B.St. 10-05-2019, p. 45369), heeft het Grondwettelijk Hof vernietigd : artikel 40, § 5, tweede lid, van dezelfde wet van 27 juni 1969, zoals het werd vervangen bij artikel 4 van de voormelde wet van 1 december 2016, in zoverre het niet toelaat dat het verzet tegen een dwangbevel wordt gedaan door middel van een verzoekschrift op tegenspraak en in zoverre het bepaalt dat dat verzet moet worden gedaan binnen vijftien dagen te rekenen vanaf de betekening van het dwangbevel;)
----------
(1)<W 2016-12-01/22, art. 4, 065; Inwerkingtreding : 01-01-2017>(NOTA : bij arrest nr.49/2019 van 04-04-2019 (B.St. 10-05-2019, p. 45369), heeft het Grondwettelijk Hof dit artikel vernietigd, zoals het werd vervangen bij artikel 4 van de wet van 1 december 2016 « tot wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en tot opheffing van hoofdstuk III, afdeling 3, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wat betreft de invordering door middel van dwangbevel door de Rijksdienst voor Sociale Zekerheid en tot wijziging van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid », in zoverre het niet voorziet in een procedure die voorafgaat aan het verlenen van een dwangbevel en die de in B.20.2 opgesomde waarborgen bevat;)
(2)<W 2018-12-21/49, art. 52, 072; Inwerkingtreding : 01-10-2018>
(3)<W 2019-05-26/09, art. 8, 074; Inwerkingtreding : 17-06-2019>
```

### social-security-act-1969 p-924ca065a71c2eff464a7f86 (context by lk-55ed41b9-a90e-404b-9378-1ea1d08558bc)

```text
Art. 40bis. <Ingevoegd bij W 2005-07-03/46, art. 43; Inwerkingtreding : onbepaald > De Rijksdienst kan aan zijn schuldenaars op minnelijke wijze afbetalingstermijnen toestaan, volgens de voorwaarden en modaliteiten vastgelegd door de Koning na het advies van de Beheerscomité, vooraleer tot een dagvaarding voor de rechter over te gaan of door middel van een dwangbevel tewerk te gaan.
```

### social-security-act-1969 p-548fef620c4b5292c4208408 (context by lk-9bc00a81-9444-4d89-bdc6-5d33159fc45b)

```text
1° dat alle op naam van de overledene en alle op naam van deze erfgenaam, legataris of begunstigde van een contractuele erfstelling bestaande schulden waarvan bij toepassing van paragraaf 5 in voorkomend geval kennis werd gegeven, werden betaald;
2° dat de tegoeden kunnen worden vrijgegeven aan de erfgenaam, de legataris of de begunstigde van een contractuele erfstelling na de betaling, door middel van de door de schuldenaar vastgehouden fondsen, van zijn schulden waarvan werd kennisgegeven.
De in het eerste lid bedoelde aansprakelijkheid is beperkt tot de waarde van de tegoeden die zijn vrijgegeven aan de schuldenaars die zijn vermeld in de kennisgeving waarvan sprake is in paragraaf 5.
§ 8. De informatie in het bericht en de kennisgeving is dezelfde, ongeacht of ze worden medegedeeld door middel van een procedure waarbij informaticatechnieken worden gebruikt of door elk ander middel voor verzending met vaste dagtekening en waardoor ze kunnen worden ondertekend.
§ 9. Wanneer het wordt verzonden met elk ander middel dat een vaste dagtekening verleent aan de verzending ervan en dat toelaat het te ondertekenen, moet het bericht worden opgemaakt overeenkomstig het model vastgesteld door de Minister van Sociale Zaken of zijn afgevaardigde.
§ 10. Wanneer het in paragraaf 1 bedoeld bericht niet wordt medegedeeld door middel van een procedure waarbij informaticatechnieken worden gebruikt, mag de kennisgeving naar aanleiding van dit bericht en bedoeld in paragraaf 5 niet door middel van deze procedure worden verzonden, maar uitsluitend door elk ander middel voor verzending met vaste dagtekening en waardoor ze kan worden ondertekend.
§ 11. Wanneer een ander middel wordt gebruikt, is het bericht of de kennisgeving verzonden met dit ander middel doorslaggevend ten opzichte van de eventuele verzending van hetzelfde bericht of dezelfde kennisgeving door middel van een procedure waarbij informaticatechnieken worden gebruikt, wanneer de datum van de informaticaverzending verschilt ten opzichte van de datum van de verzending door elk ander middel.
§ 12. De oorsprong en de integriteit van de inhoud van de in paragrafen 1 en 5 bedoelde berichten en kennisgevingen dienen, in geval van verzending door middel van een procedure waarbij informaticatechnieken worden gebruikt, verzekerd te worden door aangepaste beveiligingstechnieken.
§ 13. Opdat de in paragraaf 5 bedoelde kennisgeving geldig zou zijn wanneer ze wordt verzonden door middel van een procedure waarbij informaticatechnieken worden gebruikt, moet ze een electronische handtekening dragen, die met één der technieken wordt aangebracht dewelke vermeld worden in het artikel 41quater, § 12, van deze wet.
Ongeacht de toegepaste techniek, wordt er gegarandeerd dat enkel de gerechtigde personen toegang hebben tot de middelen waarmee de handtekening wordt gecreëerd.
De gevolgde procedures moeten bovendien toelaten dat de natuurlijke persoon die verantwoordelijk is voor de verzending correct kan worden geïdentificeerd en dat het tijdstip van de verzending correct kan worden vastgesteld.
Deze gegevens moeten gedurende een periode van 10 jaar door de afzender worden bewaard en in geval van betwisting binnen een redelijke termijn worden voorgelegd.
§ 14. De paragrafen 1 tot en met 13 zijn van toepassing op elke persoon of dienst die bevoegd is om een in artikel [3 4.59, § 4, derde lid,]3 van het Burgerlijk Wetboek [3 bedoelde akte of]3 attest van erfopvolging op te maken.]1
----------
(1)<Ingevoegd bij W 2012-06-22/02, art. 35, 045; Inwerkingtreding : 01-07-2012>
(2)<W 2022-01-19/18, art. 45, 085; Inwerkingtreding : 01-07-2022>
(3)<W 2022-07-30/03, art. 61, 086; Inwerkingtreding : 01-11-2022>
Afdeling 7. - Verjaring.
```

### social-security-act-1969 p-f1486ab62c6bdf8d735ea882 (cited by lk-9bc00a81-9444-4d89-bdc6-5d33159fc45b)

```text
Art. 42.(De schuldvorderingen van de Rijksdienst voor sociale zekerheid op de werkgevers die onder deze wet vallen en de personen bedoeld bij [2 artikelen 30bis en 30ter]2 verjaren na drie jaar vanaf de dag van de opeisbaarheid van de bedoelde schuldvorderingen. In afwijking van deze regel wordt de verjaringstermijn verlengd tot [9 tien]9 jaar indien de schuldvorderingen van voormelde Rijksdienst het gevolg zijn van ambtshalve regularisaties na de vaststelling, bij de werkgever, van bedrieglijke handelingen of valse of opzettelijk onvolledige aangiften.
De vorderingen ingesteld tegen de Rijksdienst voor sociale zekerheid tot terugvordering van niet-verschuldigde bijdragen verjaren na drie jaar, vanaf de dag van de betaling.) <W 2008-12-22/32, art. 74, 1°, 038; Inwerkingtreding : 01-01-2009>
(De vorderingen van de inningsinstellingen van de socialezekerheidsbijdragen ten laste van de werkgevers die werknemers tewerkstellen [3 betaald]3 door [8 de Federale Overheidsdienst Beleid en Ondersteuning, voor wat betreft haar opdrachten bepaald in artikel 2, eerste lid, 10°, van het koninklijk besluit van 22 februari 2017 houdende de oprichting van de Federale Overheidsdienst Beleid en Ondersteuning]8 [3 of door P&O Shared Service Center, ingesteld bij het koninklijk besluit van 25 april 2014 houdende de oprichting van het directoraat-generaal P&O Shared Service Center bij de Federale Overheidsdienst Personeel en Organisatie]3, verjaren na 7 jaar.) <W 2005-12-27/30, art. 93, 1°, 026; Inwerkingtreding : 09-01-2006>
(In geval van bedrieglijke onderwerping aan de sociale zekerheid voor werknemers, beschikt de voormelde Rijksdienst over een termijn van [9 tien]9 jaar vanaf de eerste dag van het trimester dat volgt op het trimester waarin de inbreuk zich heeft voorgedaan, om over te gaan tot de annulering van deze bedrieglijke onderwerpingen of tot de ambtshalve onderwerping bij de werkelijke werkgever. Overeenkomstig het tweede lid geldt de eventuele terugbetaling van bijdragen voor een periode van maximum drie jaar.) <W 2008-12-22/32, art. 74, 2°, 038; Inwerkingtreding : 01-01-2009>
(De door een werknemer ingestelde vordering tegen de Rijksdienst voor Sociale Zekerheid voor de erkenning van zijn subjectief recht ten opzichte van voormelde Rijksdienst moet, op straffe van verval, ingediend worden binnen de drie maanden na de kennisgeving door voormelde Rijksdienst van de beslissing inzake onderwerping of weigering van onderwerping. De bijdragen gekoppeld aan de erkenning van dit subjectief recht moeten worden aangegeven en betaald uiterlijk op de laatste dag van de maand volgend op het kwartaal tijdens hetwelk deze bijdragen verschuldigd zijn indien ze betrekking hebben op een komende periode, of binnen de maand die volgt op die tijdens dewelke het subjectief recht van de werknemer erkend werd bij een in kracht van gewijsde getreden beslissing, indien ze betrekking hebben op een volledig of gedeeltelijk afgelopen periode.) <L 2008-06-08/30, art. 32, 035; Inwerkingtreding : 01-07-2008>
[6 De schuldvorderingen van de Rijksdienst voor Sociale Zekerheid met betrekking tot de onrechtmatig uitgekeerde tegemoetkomingen bedoeld in artikel 8/2 verjaren na vijf jaar te rekenen vanaf de dag van de betaling. De tegen de Rijksdienst ingestelde vorderingen tot betaling van bovenvermelde verschuldigde tegemoetkomingen verjaren na vijf jaar te rekenen vanaf de dag dat zij opeisbaar zijn.]6
(De verjaring van de vorderingen, bedoeld in het (eerste tot derde lid), worden gestuit : <W 2005-12-27/30, art. 93, 3°, 026; Inwerkingtreding : 09-01-2006>
1° op de wijze bepaald in de artikelen 2244 en volgende van het Burgerlijk Wetboek;
2° [1 door een aangetekende brief van de Rijksdienst voor sociale zekerheid aan de werkgever of aan de personen bedoeld [7 in de artikelen 30bis en 30ter]7 en door een aangetekende brief van de werkgever of de personen bedoeld [7 in de artikelen 30bis en 30ter]7 aan de genoemde Rijksdienst;]1
3° door de betekening van het in artikel 40 bedoelde dwangbevel.) <W 1999-01-25/32, art. 36, 016; Inwerkingtreding : 16-02-1999>
[2 4° door de instelling of de uitoefening van de strafvordering, alsook door daden van onderzoek of daden van vervolging.]2
----------
(1)<W 2009-12-30/01, art. 56, 040; Inwerkingtreding : 10-01-2010>
(2)<W 2012-03-29/08, art. 83, 044; Inwerkingtreding : 06-04-2012>
(3)<W 2015-07-20/13, art. 10, 058; Inwerkingtreding : onbepaald ; treedt in werking op de dag van inwerkingtreding van het koninklijk besluit van 25 april 2014 houdende de oprichting van het directoraat-generaal P&O Shared Service Center bij de Federale Overheidsdienst Personeel en Organisatie.>
(4)<W 2016-05-16/01, art. 8, 061; Inwerkingtreding : 01-01-2016>
(5)<W 2016-07-10/03, art. 22, 062; Inwerkingtreding : 01-01-2017>
(6)<W 2016-12-25/48, art. 9, 063; Inwerkingtreding : 01-01-2016>
(7)<W 2016-12-25/48, art. 9, 063; Inwerkingtreding : 01-01-2017>
(8)<W 2017-09-30/01, art. 39, 066; Inwerkingtreding : 01-03-2017>
```

### social-security-act-1969 p-4f04ea002f640e3448bd1e1f (cited by lk-9bc00a81-9444-4d89-bdc6-5d33159fc45b)

```text
(9)<W 2022-12-26/01, art. 51, 088; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. - ALGEMENE BEPALINGEN.
```

### social-security-act-1969 p-40d40c34e33f304d33806044 (context by lk-9bc00a81-9444-4d89-bdc6-5d33159fc45b)

```text
Art. 43. Wanneer loon door tussenkomst van een derde aan een werknemer wordt betaald, kan de Koning in afwijking van de artikelen 15 en 23, §§ 1 en 2, een bijzondere regeling uitvaardigen. Hij kan eveneens die derde als werkgever beschouwen voor de inning en de invordering van de verschuldigde bijdragen.
HOOFDSTUK Vbis. - [1 Diverse budgettaire bepalingen]1
----------
(1)<Ingevoegd bij W 2016-07-10/03, art. 23, 062; Inwerkingtreding : 01-01-2017>
Afdeling 1. - [1 Algemene opdrachten]1
----------
(1)<Ingevoegd bij W 2016-07-10/03, art. 24, 062; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-0125dda8517bef7f5eef1e8c (context by lk-1e726090-8493-47b8-870d-a33168998cd6)

```text
Art. 44. § 1. De uitkeringen welke geheel of gedeeltelijk geleverd worden met behulp van de door de Rijksdienst voor maatschappelijke zekerheid [2 ...]2 verstrekte middelen zijn onderworpen aan volgende bepalingen: <KB 1989-10-11/32, art. 1, 004; Inwerkingtreding : 01-01-1986>
1° welke ook de huwelijksvoorwaarden zijn van de gehuwde werkneemster, zal zij beschikken over de uitkeringen, zoals over haar loon, in overeenstemming met wat bepaald is bij de wetten betreffende de arbeidsovereenkomsten;
2° de aan een minderjarige werknemer verschuldigde uitkeringen kunnen hem geldig worden overgemaakt, tenzij er verzet bestaat vanwege de vader, de moeder of de voogd;
3° ingeval de echtgenoot zich er over beklaagt dat de gerechtigde uitkeringen verkwist, kan de [1 familierechtbank]1 beslissen dat ze aan de klager worden uitgekeerd;
4° zo de gerechtigde de overlevende echtgenoot is of uit de echt of van tafel en bed gescheiden is, kan de [1 familierechtbank]1, op vordering van een derde, besluiten dat de ten voordele der kinderen bepaalde uitkeringen zullen gestort worden aan de fysische of rechtspersoon aan wie de bewaring van de kinderen toevertrouwd is.
§ 2. Tot de dag waarop artikel 1410 van het Gerechtelijk Wetboek in voege treedt, zijn die uitkeringen niet vatbaar voor overdracht of beslag, behalve zo de uitbetalingsinstelling het bedrag der ten onrechte gedane betalingen terugvordert.
§ 3. De bepalingen van dit artikel gelden niet voor de uitkeringen waarin voorzien wordt bij de wetten betreffende de regelingen als bedoeld in 2°, 3°, 5° van artikel 5 die onder de bepalingen van deze wetten vallen.
----------
(1)<W 2013-07-30/23, art. 265, 054; Inwerkingtreding : 01-09-2014>
(2)<W 2016-07-10/03, art. 29, 062; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-7a7969b3388c3f41a8071180 (cited by lk-1e726090-8493-47b8-870d-a33168998cd6)

```text
Art. 45.Ieder werkgever die aan zijn personeel vrijwillig bijkomstige, buiten het bestek van deze wet vallende voordelen toekent, mag generlei onderscheid maken tussen de tot een zelfde categorie behorende werknemers van zijn onderneming.
In de ondernemingen die meer dan twintig werknemers in dienst hebben, moeten deze voordelen verleend worden volgens een reglement dat is opgesteld met medewerking van vertegenwoordigers van het personeel, die volgens een bij koninklijk besluit vastgestelde procedure worden aangewezen.
[1 Dit artikel is niet van toepassing op de aanvullende pensioenen bedoeld in artikel 3, § 1, 1°, van de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige voordelen inzake sociale zekerheid.]1
[2 Dit artikel is niet van toepassing op de mobiliteitsvergoeding toegekend overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding.]2
[3 Dit artikel is niet van toepassing op het mobiliteitsbudget dat wordt toegekend overeenkomstig de bepalingen van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget.]3
----------
(1)<W 2014-05-05/01, art. 23, 053; Inwerkingtreding : 19-05-2014>
(2)<W 2018-03-30/32, art. 20, 069; Inwerkingtreding : 01-01-2018>
(3)<W 2019-03-17/05, art. 20, 073; Inwerkingtreding : 01-03-2019>
```

### social-security-act-1969 p-c83819a373acc29f363b15a8 (context by lk-1e726090-8493-47b8-870d-a33168998cd6)

```text
Art. 46. De Rijksdienst voor maatschappelijke zekerheid, [1 ...]1, het Rijksinstituut voor ziekte- en invaliditeitsverzekering en de Rijksdienst voor arbeidsvoorziening, worden met de Staat gelijkgesteld voor de toepassing van de wetten op de rechtstreekse belastingen. Zij zijn vrij van alle belastingen of taxes ten bate van de provincies en van de gemeenten. <W 1989-12-22/31, art. 8, 005; Inwerkingtreding : 01-01-1990>
----------
(1)<W 2016-07-10/03, art. 30, 062; Inwerkingtreding : 01-01-2017>
```

### temporary-work-act-1987 p-7a9fc93e6cefcc431efdb4f3 (context by lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e)

```text
Art. 9bis. [1 Indien de arbeidsovereenkomst voor uitzendarbeid wordt aangegaan voor de reden bedoeld in artikel 1, � 1bis, deelt de gebruiker aan het uitzendbureau het aantal uitzendkrachten mee, berekend overeenkomstig een in de Nationale Arbeidsraad afgesloten en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, die voorheen reeds te zijner beschikking werden gesteld met het oog op de invulling van de betrokken vacante betrekking. Deze informatie wordt door het uitzendbureau opgenomen in de arbeidsovereenkomst voor uitzendarbeid.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 4, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987 p-ba96bb98f8443433652f15a9 (cited by lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e)

```text
Art. 10. Het loon van de uitzendkracht mag niet lager zijn dan datgene waarop hij recht zou hebben gehad, indien hij onder dezelfde voorwaarden als vast werknemer door de gebruiker was in dienst genomen.
Van het eerste lid kan worden afgeweken, indien gelijkwaardige voordelen worden toegekend door een collectieve arbeidsovereenkomst gesloten in het paritair comit� voor de uitzendarbeid en algemeen verbindend verklaard door de Koning.
```

### temporary-work-act-1987 p-0ba87e970b395ec11e450e76 (context by lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e)

```text
Art. 10bis. [1 Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt, heeft hij, onder dezelfde voorwaarden als de vaste werknemers van die gebruiker, recht op toegang tot de bedrijfsvoorzieningen of diensten die in de onderneming van de gebruiker aanwezig zijn, zoals kantines, kinderopvang- en vervoerfaciliteiten, tenzij het verschil in behandeling om objectieve redenen gerechtvaardigd is.]1
----------
(1)<Ingevoegd bij W 2012-07-09/04, art. 3, 016; Inwerkingtreding : 05-08-2012>
```

### temporary-work-act-1987 p-62420e9099e0ecae7918c12e (cited by lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e, lk-f3611271-e3ab-4645-acf0-5525a8475811)

```text
Art. 16. De contractuele bedingen waarbij het de uitzendkracht verboden is zich bij een gebruiker te verbinden, worden als niet bestaande beschouwd.
Afdeling 2. - Overeenkomst gesloten tussen het uitzendbureau en de gebruiker.
```

### temporary-work-act-1987 p-ffc08a41b12d86683d6c14e1 (cited by lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e, lk-f3611271-e3ab-4645-acf0-5525a8475811)

```text
Art. 17. � 1. De overeenkomst gesloten tussen het uitzendbureau en de gebruiker wordt schriftelijk vastgesteld binnen zeven werkdagen te rekenen vanaf het tijdstip waarop de tewerkstelling van de uitzendkracht een aanvang neemt en bevat ten minste de volgende vermeldingen :
1� zo de erkenning voorgeschreven is, het erkenningsnummer van het uitzendbureau;
2� het inschrijvingsnummer van het uitzendbureau bij de Rijksdienst voor Sociale Zekerheid;
3� de benaming van het paritair comit� of eventueel van het paritair subcomit� waaronder de gebruiker ressorteert;
4� de reden van de tewerkstelling van de uitzendkracht;
5� de plaats en de duur van de tewerkstelling;
6� de arbeidstijdregeling in de onderneming van de gebruiker;
7� de beroepskwalificatie van de uitzendkracht;
8� het loon van de vaste werknemer met dezelfde kwalificatie in de onderneming van de gebruiker;
9� de wijze van betaling van het loon.
(10� de specifieke kenmerken van de in te nemen arbeidsplaats.) <W 1994-03-30/31, art. 76, 004; Inwerkingtreding : 01-05-1994>
� 2. De uitzendkracht moet ten laatste binnen twee werkdagen te rekenen vanaf het tijdstip waarop zijn tewerkstelling een aanvang nam een geschreven mededeling ontvangen met de in � 1 bedoelde vermeldingen.
Indien de overeenkomst, gesloten tussen het uitzendbureau en de gebruiker, wijzigingen bevat ten aanzien van die vermeldingen, dan moet de uitzendkracht uiterlijk binnen zeven werkdagen te rekenen vanaf het tijdstip waarop zijn tewerkstelling een aanvang nam, een afschrift ontvangen van dat deel van de overeenkomst tussen het uitzendbureau en de gebruiker waarin de in � 1 bedoelde vermeldingen zijn opgenomen.
In het onder het tweede lid bedoelde geval geniet de uitzendkracht de gunstigste bepalingen.
```

### temporary-work-act-1987 p-ec9736e0e062a0560d9ca04b (context by lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e)

```text
Art. 18.[1 Wanneer de uitzendkracht vanuit een ander land ter beschikking wordt gesteld aan een gebruiker gevestigd in Belgi�, informeert de gebruiker het uitzendkantoor, via geschrift op papier of op elektronische wijze, van de arbeids-, en tewerkstellingsvoorwaarden die van toepassing zijn in zijn onderneming en die betrekking hebben op de arbeidstijd, overwerk, pauze, rusttijden, nachtarbeid, vakantie, feestdagen, loon, bescherming van zwangere vrouwen en moeders tijdens de lactatie, bescherming van kinderen en jongeren, gelijke behandeling van mannen en vrouwen en alle maatregelen ter bestrijding van discriminatie op grond van geslacht, ras of etnische afstamming, godsdienst of overtuiging, handicap, leeftijd of seksuele geaardheid.]1
----------
(1)<W 2020-06-12/05, art. 13, 030; Inwerkingtreding : 30-07-2020>
Afdeling 3. - Verplichtingen van de gebruiker.
```

### temporary-work-act-1987 p-83b6f4c0b6525891177bdedb (context by lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e, lk-f3611271-e3ab-4645-acf0-5525a8475811)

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
Dossiernummer : 1987072431
Naar boven
Naar boven
```

### temporary-work-act-1987 p-39a3c8128c903413f00bfe78 (cited by lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e, lk-f3611271-e3ab-4645-acf0-5525a8475811)

```text
Titel
1987012597
24 JULI 1987. - Wet betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 20 augustus 1987
Nummer: 1987012597
bladzijde: 12405
Dossiernummer: 1987-07-24/31
Inwerkingtreding : 30 augustus 1987
Deze tekst wijzigt de volgende tekst:
1971063001
34 gearchiveerde versies
51 uitvoeringbesluiten
```

### temporary-work-act-1987 p-e68014e152d7be0b110948e8 (context by lk-07d042c8-9ab0-43dc-ba51-e224fb7afa8e, lk-f3611271-e3ab-4645-acf0-5525a8475811)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987 p-5a3291174f1be0719739b8c2 (context by lk-f3611271-e3ab-4645-acf0-5525a8475811)

```text
Art. 15. Is de overeenkomst aangegaan om een vaste werknemer te vervangen voor een niet bepaalde tijd, dan is het uitzendbureau dat de overeenkomst v��r het einde van de vervanging en zonder dringende reden eenzijdig be�indigt, gehouden aan de uitzendkracht een vergoeding te betalen gelijk aan het brutoloon voor drie maanden.
De uitzendkracht kan evenwel, met inachtneming van een opzeggingstermijn van zeven dagen, een einde maken aan de overeenkomst indien hij een dienstbetrekking heeft aangegaan.
De in het eerste lid bedoelde vergoeding is niet verschuldigd, ingeval de dienstverbintenis door toedoen van de gebruiker niet wordt nagekomen tot het einde van de vervanging, wanneer het uitzendbureau voor een periode van drie maanden aan de uitzendkracht een vervangingswerk verschaft, dat hem een zelfde loon en gelijkwaardige arbeidsvoorwaarden waarborgt.
```

### unemployment-royal-decree-1991 p-91e9bf31cc57b11dc916253f (context by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
Art. 152ter. [1 De specifieke bepalingen inzake de controle op de passieve beschikbaarheid zoals bedoeld in artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen zijn opgenomen in de artikelen 51, § 2, 53, §§ 2 en 3, 53bis, § 4, 56, § 2, 58 en 98ter.]1
----------
(1)<Ingevoegd bij KB 2015-07-17/06, art. 11, 242; Inwerkingtreding : 01-08-2015>
```

### unemployment-royal-decree-1991 p-63946a8761b69b1cc3cc2b5f (cited by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
Art. 152quater. [1 § 1. Dit artikel betreft de uitbetaling van de activeringsuitkeringen bedoeld in artikel 6, § 1, IX, 7°, b), van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
§ 2. Het dossier bedoeld in artikel 133, § 1, 10°, moet via de uitbetalingsinstelling bij het werkloosheidsbureau ingediend worden binnen een termijn van vier maanden volgend op de maand waarin de tewerkstelling een aanvang neemt.
De stukken die als uitkeringsaanvraag gelden, welke stukken het dossier inzonderheid moet bevatten om volledig te zijn en de wijze waarop en de termijnen waarbinnen de stukken door de werkloze aan de uitbetalingsinstelling, en door deze aan het werkloosheidsbureau worden bezorgd, wordt voor het overige geregeld overeenkomstig de bepalingen genomen krachtens artikel 138, eerste lid, 4°.
In geval van laattijdige ontvangst van het volledige dossier wordt het recht op uitkeringen toegekend vanaf de datum bepaald krachtens artikel 147, derde lid.
Het recht wordt evenwel toegekend vanaf de aanvang van de tewerkstelling, indien de werkgever aantoont dat de arbeidsovereenkomst of een bijlage ervan melding maakt van het feit dat een activeringsuitkering in mindering zal worden gebracht van het nettoloon, en dat deze uitkering vanaf de eerste betaling van het loon ook effectief in mindering werd gebracht.
§ 3. Indien de regelgeving van het bevoegde gewest dit vereist, moet het dossier vergezeld zijn van een beslissing van de bevoegde gewestinstelling waaruit blijkt dat voor de betreffende tewerkstelling een recht op activeringsuitkeringen werd toegekend, behalve indien deze beslissing rechtstreeks door de gewestinstelling aan de Rijksdienst wordt meegedeeld.
§ 4. Het bedrag van de activeringsuitkering voor de betreffende maand wordt bekomen door toepassing van de volgende formule :
Het theoretische maandbedrag dat geldt overeenkomstig de toepasselijke regelgeving wordt vermenigvuldigd met een breuk waarvan :
1° de teller gelijk is aan het aantal uren waarvoor loon verschuldigd is tijdens de periode gedekt door die arbeidsovereenkomst gelegen in deze beschouwde kalendermaand;
2° de noemer gelijk aan 4 maal de factor S bedoeld in artikel 99, 2°.
Het resultaat wordt evenwel begrensd tot het theoretische maandbedrag en tot het nettoloon waarop de werknemer voor de betreffende maand recht heeft.
§ 5. De betaling van de uitkeringen gebeurt op grond van een maandelijks door de werkgever in te vullen formulier, bevattende de vereiste loon- en arbeidstijdgegevens, bedoeld in artikel 137, § 1, eerste lid, 5°.
De betaling kan gebeuren voor de duur van de ononderbroken tewerkstelling op grond van één of meerdere arbeidsovereenkomsten, gelegen in de periode waarvoor de activeringsuitkering kan worden genoten, behoudens :
1° mededeling door de bevoegde gewestinstelling van de stopzetting van het voordeel;
2° de aanwezigheid van een vergoedbaarheidsbeletsel voorzien in de regelgeving van het bevoegde gewest;
3° het bereiken van de wettelijke pensioenleeftijd overeenkomstig artikel 64 of het aanspraak kunnen maken op een volledig pensioen overeenkomstig artikel 65.
De betaling van de uitkeringen wordt geregeld door de artikelen van Hoofdstuk VII - Betaling van de uitkering en Hoofdstuk VIII - Indiening en verificatie van de betalingen.
§ 6. Voor de toepassing van de bepalingen in dit besluit waarbij rekening wordt gehouden met de bezoldiging van een werknemer, worden de activeringsuitkering geacht integraal deel uit te maken van de bezoldiging.
§ 7. Het document bedoeld in artikel 137, § 1, eerste lid, 4°, bevat eveneens de volgende verbintenissen van de werkgever :
1° de werkgever brengt de activeringsuitkering in mindering van het door hem te betalen nettoloon voor de beschouwde maand;
```

### unemployment-royal-decree-1991 p-775a8d45dbace6e2f4505741 (cited by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
2° in geval de activeringsuitkering, ingevolge een laattijdige ontvangst van het volledig dossier door de Rijksdienst, niet wordt toegekend vanaf de aanvang van de tewerkstelling, mag de werkgever voor de periode die voorafgaat aan de maand waarin de laattijdige ontvangst gesitueerd is, de activeringsuitkering niet in mindering brengen van het door hem te betalen nettoloon. Deze bepaling geldt evenwel niet indien de werkgever aantoont dat de arbeidsovereenkomst of een bijlage ervan melding maakt van het feit dat een activeringsuitkering in mindering wordt gebracht van het nettoloon, en dat deze uitkering vanaf de eerste betaling van het loon ook effectief in mindering werd gebracht;
3° de werkgever stelt het werkloosheidsbureau in kennis van een arbeidsongeval dat de werknemer overkomt en hij verricht, in geval van terugbetaling door de arbeidsongevallenverzekeraar, aan de Rijksdienst een betaling van een bedrag gelijk aan het resultaat van de formule :
A X B X C/D, waarbij :
Agelijk is aan 0,9;
B gelijk is aan de uitkering betaald voor de beschouwde maand;
C gelijk is aan het belastbaar bedrag van het loon voor de periode van arbeidsongeschiktheid in de beschouwde maand;
D gelijk is aan het belastbaar bedrag van het loon voor de beschouwde maand.
§ 8. Indien de regelgeving van het bevoegde gewest dit voorziet, en binnen de in deze regelgeving voorziene grenzen, worden de voordelen die werden toegekend voor een tewerkstelling, opnieuw toegekend voor een nieuwe niet-aansluitende tewerkstelling van dezelfde werknemer bij dezelfde werkgever.
In dat geval
1° moet de werkgever niet opnieuw het formulier bedoeld in artikel 137, § 1, eerste lid, 4°, afleveren;
2° wordt niet opnieuw een dossier ingediend in toepassing van artikel 133, § 1, 10°;
3° wordt, voor de toepassing van § 5, tweede lid, abstractie gemaakt van onderbrekingen in de tewerkstelling.]1
----------
(1)<Ingevoegd bij KB 2015-07-17/06, art. 11, 242; Inwerkingtreding : 01-08-2015>
```

### unemployment-royal-decree-1991 p-068d0287c953ad99114285d2 (context by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
Art. 152quinquies. [1 § 1. De beslissingen omtrent het behoud van uitkeringen en de beslissingen omtrent de vrijstelling van beschikbaarheid voor de arbeidsmarkt in geval van studies, beroepsopleiding en stage, worden in toepassing van artikel 6, § 1, IX, 6°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen genomen door de personen die door de bevoegde gewestelijke overheden hiertoe zijn aangesteld.
De in het eerste lid bedoelde beslissingen en de overeenkomsten voor beroepsopleiding maken in voorkomend geval melding van het feit dat de studies, beroepsopleiding of stage overeenkomstig artikel 35nonies, § 2, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten beschouwd kunnen worden als voorbereidend op een knelpuntberoep.
§ 2. De Rijksdienst maakt de aanvragen om behoud van uitkeringen en om vrijstelling van beschikbaarheid voor de arbeidsmarkt in geval van studies en stage, die hij zou ontvangen, over aan de bevoegde gewestinstelling, behalve indien de gewestinstelling toegang heeft tot de betreffende gegevensbank van de Rijksdienst die toelaat de aanvragen te raadplegen.
§ 3. De door de bevoegde gewestinstelling toegekende vrijstelling van beschikbaarheid voor de arbeidsmarkt houdt een vrijstelling in van de toepassing van de artikelen 51, § 1, tweede lid, 3° tot 6°, 56, 58 en 74, § 3, alsmede van de procedure betreffende de controle van het actief zoekgedrag naar werk als uitkeringsgerechtigd volledig werkloze.
De beslissing omtrent de vrijstelling van beschikbaarheid voor de arbeidsmarkt, heeft eveneens betrekking op de toepassing van artikel 66, in geval de studies, de opleiding of de stage in het buitenland wordt gevolgd.
De vrijstelling belet niet dat de in het eerste lid vermelde artikelen toegepast kunnen worden, indien deze toepassing steunt op feiten die zich voordeden vóór de aanvangsdatum van de vrijstelling.
§ 4. De bevoegde gewestinstelling kan aan de Rijksdienst op algemene wijze meedelen welke studies, beroepsopleiding en stages gevolgd kunnen worden met behoud van uitkeringen doch zonder vrijstelling van beschikbaarheid voor de arbeidsmarkt, zonder dat een individuele beslissing wordt genomen.
De bevoegde gewestinstelling kan aan de Rijksdienst op algemene wijze meedelen dat het afsluiten van een overeenkomst voor beroepsopleiding in de zin van artikel 27, 6°, van rechtswege beschouwd wordt als een beslissing betreffende het behoud van uitkeringen en, in voorkomend geval, betreffende vrijstelling van beschikbaarheid voor de arbeidsmarkt.
§ 5. De Rijksdienst vermeldt de beslissingen die door de bevoegde gewestinstelling werden genomen en aan de Rijksdienst werden meegedeeld, de aangiften bedoeld in § 4, eerste lid, en de overeenkomsten voor beroepsopleiding bedoeld in § 4, tweede lid, overeenkomstig artikel 146 op de uitkeringskaart.
§ 6. Voor zover de bevoegde gewestinstelling dit voorschrijft, moet de volledig werkloze die een vrijstelling geniet maandelijks een getuigschrift van aanwezigheid toevoegen bij zijn controlekaart, behalve voor de maanden tijdens dewelke geen lessen worden georganiseerd omwille van de vakantie.
De werkloze is niet vergoedbaar op de dagen waarop hij volgens het getuigschrift ongewettigd afwezig is.
Het model van het getuigschrift wordt in gemeen overleg tussen de Rijksdienst en de bevoegde gewestinstelling vastgelegd.]1
----------
(1)<Ingevoegd bij KB 2015-07-17/06, art. 11, 242; Inwerkingtreding : 01-08-2015>
```

### unemployment-royal-decree-1991 p-0b9ae8025705010d443c2273 (context by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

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

### unemployment-royal-decree-1991 p-03f9c371ff57b0670446cdde (cited by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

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

### unemployment-royal-decree-1991 p-fa5594792b199fce636e992f (context by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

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

### special-act-institutional-reform-1980-08-08 p-752970ddee3515a20a7e4605 (context by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
[12 ...]12
[12 ...]12
[12 ...]12
[12 2°/1 de tewerkstelling van personen die het recht op maatschappelijke integratie of het recht op financiële maatschappelijke hulp genieten;]12
3° [12 3° de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen en de vrijstellingen van beroepskaarten verbonden aan de specifieke verblijfssituatie van de betrokken personen.
De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de federale overheid gemachtigde ambtenaren.]12
[12 4° de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid. De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de gewesten gemachtigde ambtenaren;
5° de beslissings- en uitvoeringsbevoegdheid om de actieve en passieve beschikbaarheid van de werklozen te controleren en het opleggen van sancties dienaangaande.
De federale overheid blijft bevoegd voor het normatief kader voor de regelgeving inzake passende betrekking, actief zoekgedrag, administratieve controle en sancties, en voor de materiële uitvoering van de sancties, en dit zonder afbreuk te doen aan de gewestelijke bevoegdheid bedoeld in 6°.
Het gewest kan de uitoefening van zijn bevoegdheid inzake de controle op de actieve beschikbaarheid delegeren aan de federale overheid tegen betaling. In dat geval sluiten de gewestregering en de federale overheid voorafgaandelijk een overeenkomst om de kost van deze dienst te bepalen;
6° het bepalen van de voorwaarden waaronder vrijstellingen van beschikbaarheid voor de arbeidsmarkt voor uitkeringsgerechtigde werklozen met behoud van de uitkeringen in geval van studiehervatting, het volgen van een beroepsopleiding of een stage kunnen worden toegekend en de beslissing om deze vrijstelling al dan niet toe te kennen.
Voor het bepalen van de soort rechthebbende werkzoekende die voor de in eerste lid bedoelde vrijstelling in aanmerking komt, is het eensluidend advies van de Ministerraad vereist.
De gewesten kennen een financiële tegemoetkoming toe aan de federale overheid voor de in het eerste lid bedoelde vrijstellingen wanneer het percentage van vrijgestelde dagen in de loop van één jaar omwille van beroepsopleiding, studiehervatting of stage in verhouding tot het totaal aantal vergoede dagen werkloosheid van hetzelfde jaar, 12 % overschrijdt in dit gewest. De vrijstellingen voor beroepsopleidingen die voorbereiden op een knelpuntberoep en de vrijstellingen toegekend in het kader van een activiteitencoöperatie worden niet in aanmerking genomen in dit mechanisme;
7° het doelgroepenbeleid :
a) de verminderingen van de werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid is niet bevoegd om vermindering van werkgeversbijdragen in te voeren die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid blijft echter bevoegd voor de structurele verminderingen van werkgeversbijdragen voor de sociale zekerheid, voor de verminderingen van werknemersbijdragen alsook voor de vermindering van werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werkgever of in functie van de activiteitensector.
Evenwel zijn de gewesten bevoegd voor :
- de verminderingen voor de bagger- en sleepvaartsector en voor de koopvaardij, met uitzondering van de vermindering van werknemersbijdragen voor de sociale zekerheid voor de bagger- en sleepvaartsector;
- de verminderingen voor de sector van de sociale economie;
```

### special-act-institutional-reform-1980-08-08 p-118839aca43a2b1cecc96324 (cited by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
- de verminderingen voor onthaalouders;
- de verminderingen voor huispersoneel;
- de verminderingen voor kunstenaars.
De federale instellingen bevoegd voor de socialezekerheidsbijdragen, zijn de enige administratieve en technische operatoren.
b) de activering van de uitkeringen toegekend door de werkloosheidsverzekering of van de financiële maatschappelijke bijstand, in geval van werkhervatting, met het behoud van een uitkering die door de werkgever in mindering wordt gebracht van het loon.
De federale instellingen bevoegd voor werkloosheidsuitkeringen of bevoegd voor financiële maatschappelijke bijstand, zijn de enige administratieve en technische operatoren.
c) de toekenning van premies aan uitkeringsgerechtigde werklozen die het werk hervatten of die een beroepsopleiding hebben gevolgd;
d) de toekenning van premies aan de werkgevers en de leerlingen in het kader van stelsels van alternerend leren;
8° de bevordering van de buurtdiensten en -banen;
9° de toekenning van toelagen die tot doel hebben de bevordering van de arbeidsmogelijkheden van de oudere werknemers, de kwaliteit van de arbeidsvoorwaarden van de oudere werknemers en de organisatie van de arbeid van oudere werknemers;
10° het stelsel waarbij werknemers het recht hebben om op het werk afwezig te zijn met behoud van hun loon voor het volgen van erkende opleidingen;
11° de plaatselijke werkgelegenheidsagentschappen (PWA).
Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort. Indien het aantal personen dat in het PWA-systeem is tewerkgesteld gemiddeld over het jaar hoger is dan 7 291 gerechtigden wat betreft het Vlaamse Gewest en 7 466 gerechtigden wat betreft het Waalse Gewest, dan is het betrokken gewest een responsabiliseringsbijdrage verschuldigd overeenkomstig artikel 35nonies, § 3, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de gemeenschappen en gewesten;
12° in de aangelegenheid van de outplacement, de terugbetaling van de outplacementkosten aan de werkgevers, het opleggen van sancties aan de werkgevers bij gebrek aan outplacement en het opleggen van andere vereisten dan deze die het voorwerp uitmaken van de collectieve arbeidsovereenkomst nr. 51 van 10 februari 1992 betreffende outplacement, gesloten in de schoot van de Nationale Arbeidsraad, en bindend verklaard bij het koninklijk besluit van 10 april 1992 en de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002 betreffende outplacement voor werknemers van vijfenveertig jaar en ouder die worden ontslagen, bindend verklaard bij het koninklijk besluit van 20 september 2002, zoals gewijzigd bij de collectieve arbeidsovereenkomst nr. 82bis, gesloten in de schoot van de Nationale Arbeidsraad op 17 juli 2007 en bindend verklaard bij het koninklijk besluit van 3 oktober 2007;
13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten.]12
X. (Wat de openbare werken en het vervoer betreft :
1° de wegen en hun aanhorigheden;
2° de waterwegen en hun aanhorigheden;
(2°bis het juridisch stelsel van de land- en waterwegenis, welke ook de beheerder ervan zij, met uitzondering van de spoorwegen beheerd door de Nationale Maatschappij der Belgische Spoorwegen.) <W 1993-07-16/30, art. 2, § 9, 006; Inwerkingtreding : 1993-07-30>
3° de havens en hun aanhorigheden;
```

### special-act-institutional-reform-1980-08-08 p-ea40487da96632fac0ac0c86 (context by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
4° de zeewering;
5° de dijken;
6° de veerdiensten;
7° de uitrusting en de uitbating van de luchthavens en de openbare vliegvelden, met uitzondering van de luchthaven Brussel-Nationaal;
8° het gemeenschappelijk stads- en streekvervoer, met inbegrip van de bijzondere vormen van geregeld vervoer(, het taxivervoer en het verhuren van auto's met chauffeur;) <W 1993-07-16/30, art. 2, § 10, 006; Inwerkingtreding : 1993-07-30>
9° de loodsdiensten en de bebakeningsdiensten van en naar de havens, evenals de reddings- en sleepdiensten op zee.
[13 10° de regels van politie over het verkeer op waterwegen, met uitsluiting van de regelgeving inzake het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking, het vervoer van radioactieve stoffen en het vervoer van ontplofbare stoffen;
11° de regels met betrekking tot de bemanningsvoorschriften inzake de binnenvaart en de regels inzake de veiligheid van binnenschepen en binnenschepen die ook voor niet-internationale reizen op zee worden gebruikt;
12° de minimale technische veiligheidsnormen inzake het bouwen en onderhouden van wegen en hun aanhorigheden, en van waterwegen en hun aanhorigheden;
13° de reglementering inzake het vervoer van gevaarlijke goederen en uitzonderlijk vervoer over de weg, met uitsluiting van de regelgeving inzake nucleair vervoer, het vervoer van explosieven en het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking;
14° onder de voorwaarde van het afsluiten van een samenwerkingsakkoord overeenkomstig artikel 92bis, § 4nonies, en voor een periode die beperkt is tot de duur ervan, de bijkomende financiering voor investeringen in de aanleg, aanpassing of modernisering van de spoorlijnen, alsook van de bijkomende uitrusting op de onbewaakte stopplaatsen, om hun zichtbaarheid en intermodaliteit met openbaar vervoer, actieve vervoerswijzen, taxi's en autodelen te verbeteren voor zover deze verder gaan dan de investeringen die voorzien zijn in een meerjareninvesteringsplan dat effectief in voldoende financiering door de federale overheid voorziet teneinde een aantrekkelijk en performant aanbod voor het spoorvervoer dat goed aansluit op de andere vervoermiddelen te verzekeren op het gehele grondgebied, en in een door het bovengenoemde samenwerkingsakkoord vastgelegde evenredigheid ten opzichte van de federale financiering.]13
De bevoegdheden bedoeld in 2°, 3°, 4° en 9°, houden het recht in om in de territoriale wateren en op het continentaal plat de werken en aktiviteiten uit te voeren, met inbegrip van het baggeren, die noodzakelijk zijn voor de uitoefening van deze bevoegdheden.) <W 1988-08-08/30, art. 4, § 11, 002; Inwerkingtreding : 1989-01-01>
[14 XI. Het dierenwelzijn.]14
[15 XII. Wat het verkeersveiligheidsbeleid betreft :
1° het bepalen van de snelheidsbeperkingen op de openbare wegen, met uitzondering van de autosnelwegen zoals gedefinieerd in artikel 1, j), van het verdrag inzake het wegverkeer, gedaan te Wenen op 8 november 1968;
2° de regelgeving inzake het plaatsen en de technische eisen, evenals de controle op de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen;
3° de regelgeving inzake maximaal toegelaten massa en massa's over de assen van de voertuigen die gebruik maken van de openbare wegen, evenals de ladingzekering en de afmetingen en de signalisatie van de lading;
4° het toezicht op de naleving van de technische federale voorschriften voor voertuigen met het oog op hun inverkeerstelling en de technische keuring van voertuigen die op de weg rijden in toepassing van de federale normen, met dien verstande dat de natuurlijke en rechtspersonen gevestigd in een gewest vrij zijn om hun voertuig te laten controleren in een centrum voor technische keuring dat in een ander gewest is gelegen;
5° de homologatie van radars en andere instrumenten die gelinkt zijn met de gewestelijke bevoegdheden;
6° de reglementering inzake de scholing en examens betreffende de kennis en de vaardigheid die nodig zijn voor het besturen van voertuigen van elke categorie, met inbegrip van de organisatie en erkenningsvoorwaarden van rijscholen en examencentra en met inbegrip van het toezicht op de rijgeschiktheid van de bestuurders en de kandidaat-bestuurders die lijden aan een vermindering van hun functionele vaardigheden, met uitzondering van de federale bevoegdheid inzake het bepalen van de kennis en de vaardigheden die nodig zijn voor het besturen van voertuigen, met dien verstande dat de inwoners van een gewest vrij zijn om een rijschool te kiezen die, of examen af te leggen in een centrum dat in een ander gewest is gelegen en met dien verstande dat een in een bepaald gewest erkende rijschool eveneens in de andere gewesten werkzaam mag zijn;
```

### unemployment-royal-decree-1991 p-57d9ed6000c604059b6d5265 (cited by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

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

### unemployment-royal-decree-1991 p-6cd4076fd47c97fcff5be809 (context by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
Art. 138. De Minister bepaalt na advies van het beheerscomité:
1° de stukken die als uitkeringsaanvraag gelden;
2° welke stukken het dossier inzonderheid moet bevatten om volledig te zijn;
3° wat moet worden verstaan onder een onderbreking van het genot van de uitkeringen bedoeld in artikel 133, § 1, 2°;
4° de wijze waarop en de termijnen waarbinnen de stukken bedoeld in de artikelen 133 tot 135 door de werkloze aan de uitbetalingsinstelling, en door deze aan het werkloosheidsbureau worden bezorgd.
Het beheerscomité bepaalt (...) de inhoud en het model van de stukken bedoeld in de artikelen 133 tot 137. <KB 2003-03-12/42, art. 17, 126; Inwerkingtreding : 01-01-2003>
(Voor de toepassing van artikel 11bis van het Handvest worden de procedure en de termijnen bepaald krachtens het eerste lid, 1°, 2° en 4°, in samenlezing met de artikelen 145 en 167, §§ 3 en 4, en met de bepalingen opgenomen in of uitgevaardigd krachtens artikel 147 van onderhavig besluit, geacht minstens gelijkwaardige waarborgen te bieden voor de werkloze. De voormelde procedure en termijnen treden dus in de plaats van deze vermeld in de artikelen 10 en 11 van het Handvest.) <KB 1999-04-30/33, art. 1, 080; Inwerkingtreding : 01-01-1997>
```

### special-act-institutional-reform-1980-08-08 p-b3248eb598da08206257e4ba (context by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
3° de samenwerking tussen de spoorwegen, enerzijds, en de maatschappijen voor stads- en streekvervoer, anderzijds, met het oog op de coördinatie en de bevordering van het openbaar vervoer;) <W 1988-08-08/30, art. 4, § 15, 002; Inwerkingtreding : 1989-01-01
4° [18 de wijziging van de opdrachten bedoeld in artikel 5, § 1, III, tweede lid;]18
(5° de maatregelen die een weerslag hebben op het landbouwbeleid.) <W 1993-07-16/30, art. 2, § 12, 006; Inwerkingtreding : 1993-07-30>
[18 6° het vaststellen van de regels van politie over het verkeer op waterwegen.]18
§ 4. (De (Regeringen) worden betrokken bij : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° (het ontwerpen van de federale regelingen inzake produktnormen [19 ...]19 , bedoeld in § 1, II, tweede lid, 1° [19 ...]19 .) <W 1993-07-16/30, art. 2, § 13, 006; Inwerkingtreding : 1994-05-07>
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
3° het ontwerpen van de regels van de algemene politie [19 met uitzondering van de regels van politie over het verkeer op waterwegen bedoeld in § 1, X, 10°,]19 en de reglementering op het verkeer en vervoer, alsook van de technische voorschriften inzake verkeers- en vervoermiddelen;
[19 Indien, wat de opstelling van de politieregels voor het wegverkeer betreft, in het kader van deze betrokkenheid een ongunstig advies wordt uitgebracht door een van de betrokken regeringen, organiseert de bevoegde federale overheid een interministeriële conferentie alvorens een beslissing te nemen. Bij gebrek aan een akkoord, neemt de federale Ministerraad de uiteindelijke beslissing.
Elke gewestregering kan wijzigingen aan de politieregels voor het wegverkeer voorstellen. De bevoegde federale overheid legt die ter overleg voor aan de regeringen van de drie gewesten. In geval van een consensus over die wijzigingen, neemt de Koning ze aan of dient Hij ze in de Kamer van volksvertegenwoordigers.]19
4° het ontwerpen van de regels betreffende de organisatie en de uitwerking van de veiligheid van het luchtverkeer op de regionale luchthavens en de openbare vliegvelden;
5° de uitwerking van [19 de studies over de perspectieven van energiebevoorrading]19 bedoeld in artikel 6, § 1, VII, tweede lid.) <W 1988-08-08/30, art. 4, § 16, 002; Inwerkingtreding : 1989-01-01>
(6° het ontwerpen van de federale algemene bepalingen bedoeld in artikel 9, § 1, tweede lid, van de wet van 31 december 1963 betreffende de civiele bescherming;
7° het ontwerpen van federale algemene bepalingen bedoeld in artikel 189 van de nieuwe gemeentewet.) <W 1993-07-16/30, art. 2, § 13, b), 006; Inwerkingtreding : 1993-07-30>
[19 8° het ontwerpen van de regels betreffende de organisatie en de werking van het nationaal crisiscentrum.]19
[20 § 4bis. De federale overheid wordt betrokken bij het sluiten van het samenwerkingsakkoord bedoeld in artikel 92bis, § 2, i).]20
§ 5. (De federale overheid en de betrokken Gewestregeringen bepalen in overleg de wijze waarop het beleid inzake in-, uit-, en doorvoer van afvalstoffen kan worden gecoördineerd.) <W 1993-07-16/30, art. 2, § 14, 006; Inwerkingtreding : 1993-07-30>
[21 § 5bis. Alvorens de toestemming kan worden gegeven voor een handelsvestiging, bedoeld in artikel 6, § 1, VI, eerste lid, 6°, met een netto-handelsoppervlakte van meer dan 20 000 m2 gelegen op een afstand van minder dan twintig kilometer van een ander gewest of van verschillende andere gewesten, geeft de regering van het gewest op het grondgebied waar de handelsvestiging gelegen is, kennis van het ontwerp van handelsvestiging aan de regering van elk betrokken gewest.
Indien de regering van een betrokken gewest hierom verzoekt, wordt er tussen de betrokken regeringen overleg gepleegd.]21
§ 6. De (Regeringen) geven inlichtingen : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
```

### special-act-institutional-reform-1980-08-08 p-9ed12691025f1ef4842e925e (cited by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
1° Aan de Minister tot wiens bevoegdheid de energie behoort, over het beheer van de verenigingen van gemeenten voor gas- en electriciteitsvoorziening;
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
[22 § 6bis. In de aangelegenheden die tot de bevoegdheid van de federale overheid behoren, vereisen de individuele erkenning of de erkenning van rechtswege van één of meer plaatsen als toeristisch of gelijkaardig centrum, en de wijziging van de desbetreffende normering, het eensluidend advies van het betrokken gewest of de betrokken gewesten.]22
§ 7. De (Regeringen) bedoeld in de § 2 tot 6 zijn de (Regeringen) bepaald in deze wet alsmede de overheid die bevoegd is voor het andere grondgebied dan dat van het Vlaamse Gewest of het Waalse Gewest.
§ 8. (Indien een voorstel van wet, decreet of ordonnantie een materie betreft, bedoeld in de §§ 2, 2bis, 3, 3bis, 4, 5, en in artikel 11, tweede lid, vindt het overleg, de betrokkenheid of de adviesverlening van de federale overheid en de betrokken Gemeenschaps- of Gewestregeringen plaats volgens de regelen bepaald in het reglement van de Wetgevende Kamer of (het Parlement) waarbij het voorstel van wet, decreet of ordonnantie wordt ingediend.) <W 1993-07-16/30, art. 2, § 15, 006; Inwerkingtreding : 1993-07-30> <W 2006-03-27/33, art. 2, B, 032; Inwerkingtreding : 21-04-2006>
----------
(1)<W 2010-02-21/01, art. 2, 037; Inwerkingtreding : 08-03-2010>
(2)<W 2012-07-19/27, art. 5, 042; Inwerkingtreding : 14-10-2012>
(3)<W 2012-07-19/27, art. 6, 042; Inwerkingtreding : 14-10-2012>
(4)<W 2014-01-06/54, art. 14, 046; Inwerkingtreding : 01-07-2014>
(5)<W 2014-01-06/54, art. 15, 046; Inwerkingtreding : 01-07-2014>
(6)<W 2014-01-06/54, art. 16, 046; Inwerkingtreding : 01-07-2014>
(7)<W 2014-01-06/54, art. 17, 046; Inwerkingtreding : 01-07-2014>
(8)<W 2014-01-06/54, art. 18, 046; Inwerkingtreding : 01-07-2014>
(9)<W 2014-01-06/54, art. 19, 046; Inwerkingtreding : 01-07-2014>
(10)<W 2014-01-06/54, art. 20, 046; Inwerkingtreding : 01-07-2014>
(11)<W 2014-01-06/54, art. 21, 046; Inwerkingtreding : 01-07-2014>
(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>
(13)<W 2014-01-06/54, art. 23, 046; Inwerkingtreding : 01-07-2014>
(14)<W 2014-01-06/54, art. 24, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-b3f1fe098bf4bb0cefced2dc (context by lk-24b4292e-4f85-4b5e-89da-835d975f72b3)

```text
(15)<W 2014-01-06/54, art. 25, 046; Inwerkingtreding : 01-07-2014>
(16)<W 2014-01-06/54, art. 26, 046; Inwerkingtreding : 01-07-2014>
(17)<W 2014-01-06/54, art. 27, 046; Inwerkingtreding : 01-07-2014>
(18)<W 2014-01-06/54, art. 28, 046; Inwerkingtreding : 01-07-2014>
(19)<W 2014-01-06/54, art. 29, 046; Inwerkingtreding : 01-07-2014>
(20)<W 2014-01-06/54, art. 30, 046; Inwerkingtreding : 01-07-2014>
(21)<W 2014-01-06/54, art. 31, 046; Inwerkingtreding : 01-07-2014>
(22)<W 2014-01-06/54, art. 32, 046; Inwerkingtreding : 01-07-2014>
(23)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
(24)<W 2018-07-30/32, art. 2, 050; Inwerkingtreding : 06-09-2018>
```

