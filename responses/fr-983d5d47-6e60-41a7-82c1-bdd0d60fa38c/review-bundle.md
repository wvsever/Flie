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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at cd757a12c77927cd5ec3dfb2e46a4a1676f87922"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at cd757a12c77927cd5ec3dfb2e46a4a1676f87922"
 }
]
```

## lk-0c201a87-3068-484f-9f62-e711e2b57bc3

- inputSha256: `11adc54ce0703130e548d9af493fa3d81a19835b8234b931f2b0e50baf29b3bd`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cba319dad494228b7a3cbef5 (context), flemish-heritage-government-decree-2014/p-798e391529c6e653609bad7b (cited), flemish-heritage-government-decree-2014/p-15d59917c630ae697df22b43 (context), flemish-enforcement-framework-decree-2023-codex/p-0da898db09cdc81e9979bea8 (context), flemish-enforcement-framework-decree-2023-codex/p-651b21429096b56b45b8d572 (cited), flemish-enforcement-framework-decree-2023-codex/p-b7a13fbea9f4d273a499f72c (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c201a87-3068-484f-9f62-e711e2b57bc3","kind":"deadline","title":"Heritage administrative restoration appeal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"4° het bevat een kopie van de bestreden beslissing."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Wanneer het beroepschrift niet voldoet aan de voorwaarden uit het derde lid, vraagt de minister met een beveiligde zending aan de beroepsindiener om het beroepschrift te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-651b21429096b56b45b8d572","versionId":"1483394","versionStart":"2023-09-08","quote":"§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren."},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798e391529c6e653609bad7b","versionId":"1538256","versionStart":"2026-02-06","quote":"Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;"}],"actor":{"text":"Offender subject to administrative public restoration or restrictive measure","evidenceIds":["e1","e2"]},"action":{"text":"May appeal to the minister within a lapse period of twenty days from notification of the decision, through the measures register or by secure delivery addressed to the minister. The appeal does not suspend the decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"On pain of inadmissibility, the notice of appeal: (1) states the appellant's first name, surname and home address, or company name and seat, and, if the appellant chooses domicile at their counsel, says so; (2) is signed by the appellant or their counsel, with a written authorisation unless the counsel is registered as an advocate or trainee advocate; (3) states the subject of the appeal and describes the arguments; and (4) contains a copy of the contested decision.","evidenceIds":["e3","e4","e12","e5","e6","e7"]},{"text":"An appellant who wants to be heard says so in the notice of appeal.","evidenceIds":["e2"]}],"exceptions":[{"text":"A copy of the contested decision is not required if the appeal is filed through the measures register.","evidenceIds":["e8"]},{"text":"A procedure to impose an administrative public restoration measure that was formally started before the Flemish Enforcement Framework Decree became applicable to the regulation concerned is handled under the procedural rules that applied then, by the bodies competent then. The appeal rules in this record are therefore not established for such a procedure. The framework decree became applicable to the enforcement chapter of the Immovable Heritage Decree through article 11.1.1, § 1, of that decree.","evidenceIds":["e10","e11"]}],"timing":[{"text":"The appeal period of twenty days from notification is a lapse period: the right to appeal ends when it has passed.","evidenceIds":["e2"]},{"text":"If the notice does not meet the conditions, the minister asks by secure delivery for it to be put right. The appellant does so through the measures register or by secure delivery within 7 days after notification of that request.","evidenceIds":["e9"]}],"limitations":["Draft reading of archived Article 12.6.2. (Codex version 1538256; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The article does not say how the days are counted. Article 7 of the Flemish Enforcement Framework Decree (p-3af1a08e60bcb42641274e22) has general rules: a term starts on the next day and runs in calendar days, a registered letter is deemed received on the third working day after posting unless the contrary is proved, and a written communication is in time if it is sent or handed over within the term. Its rules on the start and calculation of terms are written for terms set by the framework decree itself, so their use for the twenty days of article 12.6.2 is not settled by the text.","The article does not say what follows if the notice is not put right within 7 days; the conditions themselves apply on pain of inadmissibility. The minister's decision periods and the implied rejection in § 3 are not stated here.","Transition (article 105, § 2, of the framework decree): the date on which the framework decree became applicable to heritage enforcement is not verified. The archived article 11.1.1 of the Immovable Heritage Decree has publisher start 1 April 2026, while article 12.6.2 has publisher start 6 February 2026; both are publisher dates only. The earlier appeal rules are not archived: the period, form and competent body for older procedures are UNKNOWN. Negative scenario: for a restoration procedure formally started before the framework decree applied, do not use the twenty-day period of this record.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the admissibility conditions, the exception for filing through the register, the 7-day repair period and the effect of the lapse period were added from article 12.6.2, § 1.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-fr1, the transitional exception of article 105, § 2, of the framework decree, the choice of domicile at counsel and the general rules on terms of article 7 of that decree were added.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-2378e5c4-7746-4bef-8c61-ef82401d3720

- inputSha256: `f68e6b9ed365bd144e734a5d50dca77419b0e91f0ebd4198537dffcfb3839184`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e06504cb59f2890049f8783a (context), flemish-heritage-government-decree-2014/p-46721395f8e96006163e0385 (cited), flemish-heritage-government-decree-2014/p-11cbe1d587dac6ab61569ad9 (context), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context), flemish-heritage-government-decree-2014/p-4ef9199cb1359aa130dce4bf (cited), flemish-heritage-government-decree-2014/p-1688a50bc23bd59c321a8563 (context), flemish-heritage-government-decree-2014/p-004aafcaadb25446852234b0 (context), flemish-heritage-government-decree-2014/p-250dc40266384d8e4073a3c0 (cited), flemish-heritage-government-decree-2014/p-d3675e91c6db806c8684cd0f (cited), flemish-heritage-government-decree-2014/p-6460d490eaf7e9a76eaad087 (context), flemish-heritage-government-decree-2014/p-176f37940c6bc8c09f702a42 (cited), flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2378e5c4-7746-4bef-8c61-ef82401d3720","kind":"deadline","title":"Heritage enforcement training requirements (article 12.4.1): start one year after recognition of training institutions, except the heritage-knowledge module and the exempted groups","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"§9. De opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5 en 6, worden van toepassing één jaar nadat één of meer instellingen erkend zijn conform paragraaf 3 en 5."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"§2. Personen kunnen alleen worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, als ze een opleiding hebben gevolgd die al de volgende modules omvat:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-250dc40266384d8e4073a3c0","versionId":"1549970","versionStart":"2026-09-08","quote":"§5. Toezichthouders kunnen alleen worden bekleed met de hoedanigheden van officier van gerechtelijke politie of van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze een opleiding hebben gevolgd over het gebruik van de specifieke bevoegdheden die verbonden zijn aan die hoedanigheden"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d3675e91c6db806c8684cd0f","versionId":"1549970","versionStart":"2026-09-08","quote":"§6. Personeelsleden kunnen alleen als inspecteur Onroerend Erfgoed worden aangewezen als ze de opleidingen, vermeld in paragraaf 2 en 5, hebben gevolgd."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"6° de kennis van het onroerend en varend erfgoed en de relevante regelgeving."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"De opleidingsvereisten, vermeld in paragraaf 2 en 5, gelden niet voor de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013, of voor de personen die vanaf 1 april 2026 zijn aangesteld voordat die opleidingsvereisten van toepassing werden."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-176f37940c6bc8c09f702a42","versionId":"1549970","versionStart":"2026-09-08","quote":"§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar."}],"actor":{"text":"Persons to be designated as heritage supervisor or heritage inspector, or to be given the capacity of judicial police officer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Need to meet the training requirements of § 2, 1° to 5°, § 5 and § 6 only from one year after one or more institutions have been recognised under § 3 and § 5.","evidenceIds":["e1"]},"exceptions":[{"text":"The delay does not name § 2, 6°, the module on knowledge of heritage and its rules, as a requirement for supervisors.","evidenceIds":["e1","e5"]},{"text":"The training requirements of § 2 and § 5 do not apply at all to staff of the operational framework of the police services.","evidenceIds":["e6"]},{"text":"The training requirements of § 2, § 5 and § 6 do not apply at all to the persons of article 107, first and second paragraphs, of the Flemish Enforcement Framework Decree and of article 12.3.17 of the Immovable Heritage Decree, or to persons appointed from 1 April 2026 before those requirements applied.","evidenceIds":["e7"]},{"text":"By way of derogation from § 2, persons who have the necessary knowledge and qualities but have not yet followed the required training can be appointed as supervisor or heritage inspector for a non-renewable term of five years.","evidenceIds":["e8"]}],"timing":[{"text":"One year after one or more institutions have been recognised under § 3 and § 5.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 12.4.1, § 9, first paragraph (version 1549970, publisher start 2026-09-08, no end date). The publisher dates are not a verified effective period.","The ministerial decisions that recognise training institutions are not archived. Whether and when the one-year period started is UNKNOWN. The text does not say whether an institution must be recognised under both § 3 and § 5 before the period starts.","§ 6 is delayed as a whole and refers to all training of § 2 and § 5. The text does not say expressly what this means for module 6° for heritage inspectors before the delay ends. The act that changed article 12.4.1 with publisher start 8 September 2026 is not archived, so its entry-into-force clause was not checked.","The exempted groups have their own records: lk-227d8f33-9fda-433e-b630-018e72b4b855 (operational police staff) and lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b (staff already in office and early appointees, who must still attend training when summoned). The five-year appointment of § 11 is in lk-0b160003-a110-4e16-8016-00000000dccf. § 10 (p-11cbe1d587dac6ab61569ad9) lets the competent ministers treat earlier training as equivalent and exempt holders of listed diplomas; no such decision is archived.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000dcc9, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the start date of the training requirements (article 12.4.1, § 9, first paragraph). Quotations were checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-fr4, the exemptions of § 9, second and third paragraphs, and the derogation of § 11 were added as exceptions.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000dcc9","evidenceIds":["e1"],"note":"One-rule successor: the start date of the training requirements (article 12.4.1, § 9, first paragraph)."}]}
```

## lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71

- inputSha256: `6e848131d402ddd3bec79441ace70a99936ceff1716d3caad81d65b84b28df61`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8a7a49bdc140e03c56767424 (context), flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (cited), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-b5c78c37a7f6e849c665a572 (context), flemish-heritage-government-decree-2014/p-1c8418d57d659b261990bdb2 (cited), flemish-heritage-government-decree-2014/p-6edf155aba8b5f496e6a820b (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (cited), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (context), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (cited), flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (cited), flemish-heritage-government-decree-2014/p-5e6a61260ee2c3beed4d76ce (context), flemish-heritage-government-decree-2014/p-86a085268bce9be2faa47954 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71","kind":"financial","title":"Increased heritage premium of 60% for six categories of protected heritage","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"3° onderwijsgebouwen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw."},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging."},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;"},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9eab03632a41c60c0d8d7f41","versionId":"1497978","versionStart":"2025-01-01","quote":"28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert."},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;"},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;"},{"id":"e19","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6edf155aba8b5f496e6a820b","versionId":"1361427","versionStart":"2019-01-01","quote":"§ 2. In geval van overmacht en na gemotiveerd verzoek kan het agentschap afwijkingen toestaan op de termijnen vermeld in paragraaf 1, 1° en 2°."}],"actor":{"text":"Beneficiary of a heritage premium for property in one of the six listed categories","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Receives an increased heritage premium of 60% of the accepted cost estimate, excluding VAT, for the management of the property or for works or services to or in it.","evidenceIds":["e1"]},"conditions":[{"text":"The property falls in at least one of six alternative categories: (1) protected monuments intended for a recognised religion, but Roman Catholic buildings other than cathedrals only if a current church policy plan designates them for a use other than worship (valorisation, shared use, secondary use or a new use); (2) protected property owned by a municipality, autonomous municipal company, OCMW, welfare association or housing company that has a public function, unless its main use is commercial or another use that generates economic returns; a building intended for worship must also meet the conditions of category 1; (3) educational buildings, meaning property that is exempt from property tax (onroerende voorheffing) because of its educational use; (4) mills protected as a monument that are able to grind and are open to the public; (5) ZEN heritage as stated in an approved management plan, meaning protected property, heritage landscapes or independent parts of them that can have no decisive economic use or whose management generates none; (6) recognised open heritage, or heritage being developed into open heritage along the development path in the management plan.","evidenceIds":["e2","e3","e4","e5","e6","e7","e14","e15"]},{"text":"Public function in category 2 means open to the public or meant for common use, even if access is limited to one or more specific categories of persons. Zones accessible only to employees do not count.","evidenceIds":["e8"]},{"text":"For open heritage (category 6), article 11.2.11 adds conditions: heritage under development is recognised as open heritage within six years, starting on the day after the first application for an increased premium was filed; the location keeps meeting the recognition conditions for twelve years, starting on the day after that first application or, for heritage under development, from the recognition; and during those twelve years it is open at least fifty days and three hundred hours a year, unless different opening terms in the approved management plan apply (article 8.1.4, § 2, third paragraph).","evidenceIds":["e9","e16","e17","e18"]}],"exceptions":[{"text":"For a heritage premium via call, the call may set different premium percentages.","evidenceIds":["e10"]},{"text":"In case of force majeure and on a reasoned request, the agency can allow deviations from the six-year and twelve-year terms for open heritage.","evidenceIds":["e19"]}],"quantities":[{"text":"60% of the accepted cost estimate, excluding VAT.","evidenceIds":["e1"]},{"text":"Under the standard procedure, at most EUR 250,000, excluding VAT, of the accepted cost estimate counts. The minister may lower this maximum, but not below EUR 50,000, excluding VAT. Admissible applications filed before such a decision keep the earlier maximum.","evidenceIds":["e11","e12","e13"]}],"limitations":["Draft reading of archived Article 11.2.10. (Codex version 1497983; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","No ministerial decision that lowers the maximum cost estimate is archived, so the maximum now in use is UNKNOWN. The decree of 20 December 2024 behind the version of 1 January 2025, with its transitional articles, is not archived; the rule for applications filed before 2025 is UNKNOWN. The quoted article 11.2.27/2 is the version from 3 December 2026; whether earlier calls could also set different percentages was not checked.","Article 11.2.11 also provides for repayment if the open-heritage conditions are not met; that rule is not stated here. The difference in cost base between the two procedures is in lk-89c13456-a739-4959-83cc-033e6f04e107. Negative scenario: a protected town hall let mainly as a commercial venue is outside category 2. A school or training building without a property-tax exemption on the ground of its educational use is outside category 3.","Other limits are not stated here. The standard procedure has a ceiling of EUR 500,000 in accepted cost estimates over five consecutive years (article 11.2.14, lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60). Article 11.1.1 (p-23f7b6b1cba91cf89d82053b) excludes some property from all premiums, such as property owned by the Flemish government or a province, with a derogation for, among others, cathedrals and educational buildings. The tax-exemption rules for educational property were not read.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the six categories with their restrictions, the definition of public function, the possible different percentages in a call and the maximum cost estimate under the standard procedure were added. Not split: one rate with alternative categories.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-fr2, the definitions of educational building and ZEN heritage (article 2, 17° and 28°, version 1497978), the content of the open-heritage conditions (article 11.2.11, §§ 1 and 2, version 1361427) and the references to articles 11.2.14 and 11.1.1 were added."]}
```

## lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b

- inputSha256: `f2b20d05e9eb6602e65512b6b8d55b17503d2a0f19540ad979c1e337e1ff065b`
- dependencyDigests: `{"lk-2378e5c4-7746-4bef-8c61-ef82401d3720": "f68e6b9ed365bd144e734a5d50dca77419b0e91f0ebd4198537dffcfb3839184"}`
- passages: flemish-heritage-government-decree-2014/p-e06504cb59f2890049f8783a (context), flemish-heritage-government-decree-2014/p-46721395f8e96006163e0385 (cited), flemish-heritage-government-decree-2014/p-11cbe1d587dac6ab61569ad9 (context), flemish-enforcement-framework-decree-2023-codex/p-0285498894715760d7c4c60d (context), flemish-enforcement-framework-decree-2023-codex/p-d516645df2e616d08448ed08 (cited), flemish-enforcement-framework-decree-2023-codex/p-8b0209c369ef7cfc46586513 (context), flemish-heritage-decree-2013/p-a68e16dfc10b6682e503019f (context), flemish-heritage-decree-2013/p-8adbc43841ce8955c9f547bb (cited), flemish-heritage-decree-2013/p-dc1d6867b9b90ea6cfc3be94 (context), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context), flemish-heritage-government-decree-2014/p-4ef9199cb1359aa130dce4bf (cited), flemish-heritage-government-decree-2014/p-1688a50bc23bd59c321a8563 (context), flemish-heritage-government-decree-2014/p-004aafcaadb25446852234b0 (context), flemish-heritage-government-decree-2014/p-250dc40266384d8e4073a3c0 (cited), flemish-heritage-government-decree-2014/p-d3675e91c6db806c8684cd0f (cited), flemish-heritage-government-decree-2014/p-6460d490eaf7e9a76eaad087 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b","kind":"exception","title":"Heritage enforcement training requirements (article 12.4.1): exemption for staff already in office and early appointees, who must still attend training when summoned","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013, of voor de personen die vanaf 1 april 2026 zijn aangesteld voordat die opleidingsvereisten van toepassing werden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46721395f8e96006163e0385","versionId":"1549970","versionStart":"2026-09-08","quote":"Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-d516645df2e616d08448ed08","versionId":"1483396","versionStart":"2023-09-08","quote":"verkrijgen de personen die voor de van toepassingstelling van dit decreet op basis van Vlaamse regelgeving bevoegd waren om proces-verbaal of verslag van vaststelling met betrekking tot bepaalde misdrijven, inbreuken of normschendingen op te stellen, voor deze misdrijven, inbreuken of normschendingen van rechtswege de hoedanigheid van toezichthouder"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-d516645df2e616d08448ed08","versionId":"1483396","versionStart":"2023-09-08","quote":"blijven de personen die voor de van toepassingsstelling van dit decreet op basis van Vlaamse regelgeving waren aangesteld als officier van gerechtelijke politie of officier van gerechtelijke politie, hulpofficier van de procureur des Konings"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-8adbc43841ce8955c9f547bb","versionId":"1507204","versionStart":"2026-04-01","quote":"zijn aangesteld als inspecteurs Onroerend Erfgoed, behouden deze hoedanigheid zolang ze voldoen aan de voorwaarden om in die functie te worden aangesteld"},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-8adbc43841ce8955c9f547bb","versionId":"1507204","versionStart":"2026-04-01","quote":"bevoegd waren voor het geven van raadgevingen, verkrijgen van rechtswege de hoedanigheid van toezichthouder"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"§2. Personen kunnen alleen worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, als ze een opleiding hebben gevolgd die al de volgende modules omvat:"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-250dc40266384d8e4073a3c0","versionId":"1549970","versionStart":"2026-09-08","quote":"§5. Toezichthouders kunnen alleen worden bekleed met de hoedanigheden van officier van gerechtelijke politie of van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze een opleiding hebben gevolgd over het gebruik van de specifieke bevoegdheden die verbonden zijn aan die hoedanigheden"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d3675e91c6db806c8684cd0f","versionId":"1549970","versionStart":"2026-09-08","quote":"§6. Personeelsleden kunnen alleen als inspecteur Onroerend Erfgoed worden aangewezen als ze de opleidingen, vermeld in paragraaf 2 en 5, hebben gevolgd."}],"actor":{"text":"Persons under article 107, first or second paragraph, of the Flemish Enforcement Framework Decree or article 12.3.17 of the Immovable Heritage Decree, and persons appointed from 1 April 2026 before the training requirements applied","evidenceIds":["e1"]},"action":{"text":"Do not have to meet the training requirements of § 2, § 5 and § 6, but must follow the modules and training of article 12.4.1 when the Justice and Enforcement Agency or the heritage agency summons them.","evidenceIds":["e1","e2","e7","e8","e9"]},"conditions":[{"text":"The person belongs to one of these groups: (a) persons who became supervisor by law because they could already draw up official reports or reports of findings, or who kept their capacity of judicial police officer (article 107, first and second paragraphs, of the framework decree); (b) heritage inspectors already appointed, and agency staff who gave advice and became supervisor by law (article 12.3.17 of the Immovable Heritage Decree); (c) persons appointed from 1 April 2026 before the training requirements applied.","evidenceIds":["e1","e3","e4","e5","e6"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 12.4.1, § 9, third paragraph (version 1549970, publisher start 2026-09-08, no end date). The publisher dates are not a verified effective period.","Articles 107 and 12.3.17 attach their own conditions and time limits to the capacity of groups (a) and (b), such as the maximum of five years in article 107. Those are not stated here.","The exemption and the duty to attend when summoned are kept in one record because the second sentence only limits the exemption for the same persons. The general in-service training of supervisors in § 12 is a separate rule. The act that changed article 12.4.1 with publisher start 8 September 2026 is not archived, so its entry-into-force clause was not checked.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000dcc9, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the exemption for staff already in office and early appointees (article 12.4.1, § 9, third paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000dcc9","evidenceIds":["e1","e2"],"note":"One-rule successor: the exemption for staff already in office and early appointees (article 12.4.1, § 9, third paragraph)."},{"type":"DEPENDS_ON","target":"lk-2378e5c4-7746-4bef-8c61-ef82401d3720","evidenceIds":["e1"],"note":"The date on which the requirements start to apply decides who belongs to the group appointed from 1 April 2026."}]}
```

## lk-fe8546b7-f787-439d-8ec8-772d3e421692

- inputSha256: `c85df8f9abb4f9482a1bb7231627bb56be5e31280085cc25397d031375b73528`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (cited), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context), flemish-heritage-government-decree-2014/p-64f38d079e786e65f3b1e90f (context), flemish-heritage-government-decree-2014/p-820345ccf8b2d808f58f2cd6 (cited), flemish-heritage-government-decree-2014/p-efe9cf2492bb78ddb18ec208 (context), flemish-heritage-government-decree-2014/p-eaa572f600dc431a6117ed09 (context), flemish-heritage-government-decree-2014/p-af6edd337521d29cd4c80f66 (cited), flemish-heritage-government-decree-2014/p-e3910e96e815dae1d5acfb6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe8546b7-f787-439d-8ec8-772d3e421692","kind":"financial","title":"Flemish heritage premiums (Government decree Article 11.1.2, first and second paragraphs): combined public contributions are capped at 100% of the demonstrated cost, and the premium is reduced when they exceed it; two archaeology premiums have a separate cap on fixed base costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-820345ccf8b2d808f58f2cd6","versionId":"1278864","versionStart":"2016-01-01","quote":"De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan het product van de forfaitaire basiskosten en de variabelen die overeenstemmen met de aangetroffen toestand, zoals vastgesteld door de minister."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-af6edd337521d29cd4c80f66","versionId":"1368519","versionStart":"2019-04-01","quote":"De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de toepassing van de variabelen die overeenstemmen met het uitgevoerde vooronderzoek met ingreep in de bodem op de forfaitaire basiskosten, zoals vastgesteld door de minister."}],"actor":{"text":"The authority that grants and pays the premium. The article uses the passive for the reduction and names only the heritage agency, for the notice.","evidenceIds":["e2","e3"]},"action":{"text":"Works and services may also be financed with other public contributions, but all public contributions together, including any European funds, may not exceed the total demonstrated cost of the works and services carried out. If they do, the premium is reduced until they equal 100% of that cost.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The reduction applies when it appears that the combined public contributions exceed 100% of the total demonstrated cost.","evidenceIds":["e2"]}],"exceptions":[{"text":"Premium for excessive excavation costs: all public contributions together, including any European funds, may not exceed the product of the fixed base costs and the variables that match the situation found, as set by the minister (Article 11.7.5).","evidenceIds":["e4"]},{"text":"Premium for archaeological pre-investigation with ground disturbance: all public contributions together, including any European funds, may not exceed the fixed base costs with the variables that match the investigation carried out, as set by the minister (Article 11.10.5).","evidenceIds":["e5"]}],"timing":[{"text":"The agency informs the applicant of the decision to reduce the premium without delay.","evidenceIds":["e3"]}],"quantities":[{"text":"Cap: 100% of the total and demonstrated cost of the works and services carried out, European funds included.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.1.2, version 1542463 (publisher start 15 April 2026, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Staying below the cap does not make every combination lawful: the third paragraph excludes cumulation of listed benefits for the same work or service (lk-35d9dac0-a78b-4b38-964f-68ee93314674), and the fourth paragraph excludes cumulation of those benefits with a management payment (lk-145306cb-57a9-4b86-91df-048c49515639). The beneficiary's duty to disclose other contributions is in lk-aac37896-935b-47f2-91d8-ebbe6003658a.","The caps of Articles 11.7.5 (version 1278864, publisher start 2016-01-01) and 11.10.5 (version 1368519, publisher start 2019-04-01) can be lower than the demonstrated cost. The text does not settle whether the general cap of Article 11.1.2 also applies to these two premiums. The ministerial amounts and variables were not read. Article 11.11.4 (premium for archaeological investigation of human inhumation remains) uses the total demonstrated cost, like the general cap.","Negative scenario: a heritage premium and a municipal grant that together stay at or below the demonstrated cost lead to no reduction under this rule. This does not hold for the two archaeology premiums with a cap on fixed base costs.","The duty of the agency to inform the applicant without delay stays in this record because it only follows the decision to reduce the premium and has no other trigger.","LR5 improvement 2026-12-23: split from lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3); the reduction is stated as an act of the authority, not of the beneficiary.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-fr6, the separate caps of Articles 11.7.5 and 11.10.5 were added as exceptions, and the references to the cumulation bans now name the two records that replace lk-d1286179-757d-409c-9e0a-ff230dd1732e.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe","evidenceIds":["e1","e2","e3"],"note":"Cap and reduction part of the compound record; the quotations repeat its e1 and the second and third sentences of its e2."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-cba319dad494228b7a3cbef5 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister.
```

### flemish-heritage-government-decree-2014 p-798e391529c6e653609bad7b (cited by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter.
Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift.
Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;
2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;
4° het bevat een kopie van de bestreden beslissing.
Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing.
Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het tweede lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken.
Wanneer het beroepschrift niet voldoet aan de voorwaarden uit het derde lid, vraagt de minister met een beveiligde zending aan de beroepsindiener om het beroepschrift te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek.
```

### flemish-heritage-government-decree-2014 p-15d59917c630ae697df22b43 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. De minister neemt kennis van het hersteldossier via het maatregelenregister.
In geval van technische onmogelijkheid wordt de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, verzocht het hersteldossier integraal over te maken aan de minister binnen de termijn die de minister bepaalt.
```

### flemish-enforcement-framework-decree-2023-codex p-0da898db09cdc81e9979bea8 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
```

### flemish-enforcement-framework-decree-2023-codex p-651b21429096b56b45b8d572 (cited by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
```

### flemish-enforcement-framework-decree-2023-codex p-b7a13fbea9f4d273a499f72c (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-heritage-decree-2013 p-dd1e8ee285a00447388ea706 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
...
```

### flemish-heritage-decree-2013 p-19d077540184f88d01393560 (cited by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk.
In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-heritage-decree-2013 p-58ea3c205f885b4950db4dc7 (context by lk-0c201a87-3068-484f-9f62-e711e2b57bc3)

```text
§2. De uitvoering van handelingen conform de maatregelen die zijn besloten in een herstelschikking, kan nooit leiden tot het verval van het recht om voor de voormelde handelingen een premie aan te vragen volgens de normaal geldende regels.
```

### flemish-heritage-government-decree-2014 p-e06504cb59f2890049f8783a (context by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§8. Het agentschap of de instellingen die de opleiding of de modules, vermeld in paragraaf 2 en 5, hebben verstrekt, verlenen een attest als bewijs dat de opleidingen of modules zijn gevolgd.
```

### flemish-heritage-government-decree-2014 p-46721395f8e96006163e0385 (cited by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§9. De opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5 en 6, worden van toepassing één jaar nadat één of meer instellingen erkend zijn conform paragraaf 3 en 5.
De opleidingsvereisten, vermeld in paragraaf 2 en 5, gelden niet voor de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013, of voor de personen die vanaf 1 april 2026 zijn aangesteld voordat die opleidingsvereisten van toepassing werden. Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
```

### flemish-heritage-government-decree-2014 p-11cbe1d587dac6ab61569ad9 (context by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§10. De Vlaamse minister, bevoegd voor justitie en handhaving, kan opleidingen die zijn georganiseerd vóór de opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5, van toepassing waren, gelijkstellen met alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De Vlaamse minister, bevoegd voor justitie en handhaving, kan een lijst bepalen met gelijkwaardige diploma’s en getuigschriften, waarvan de houders vrijgesteld zijn van alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De minister kan in dezelfde zin als in het eerste en tweede lid beslissen, voor wat betreft de module, vermeld in paragraaf 2, 6°.
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b, lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

### flemish-heritage-government-decree-2014 p-4ef9199cb1359aa130dce4bf (cited by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§2. Personen kunnen alleen worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, als ze een opleiding hebben gevolgd die al de volgende modules omvat:
1° het proportionele gebruik van de bevoegdheden voor het toezicht en de opsporing, vermeld in de hoofdstuk 2 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° processen-verbaal en verslagen van vaststelling opstellen;
3° communicatievaardigheden en conflictbeheersing;
4° verdachten en getuigen verhoren;
5° het gebruik van de bevoegdheid om beveiligingsmaatregelen op te leggen, vermeld in hoofdstuk 5 van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
6° de kennis van het onroerend en varend erfgoed en de relevante regelgeving.
```

### flemish-heritage-government-decree-2014 p-1688a50bc23bd59c321a8563 (context by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§3. De modules, vermeld in paragraaf 2, 1° tot en met 5°, worden aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
```

### flemish-heritage-government-decree-2014 p-004aafcaadb25446852234b0 (context by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§4. De module, vermeld in paragraaf 2, 6°, wordt aangeboden door het agentschap of door instellingen die daarvoor erkend zijn door de minister, en kan aangepast worden naargelang het profiel van de toezichthouder.
```

### flemish-heritage-government-decree-2014 p-250dc40266384d8e4073a3c0 (cited by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§5. Toezichthouders kunnen alleen worden bekleed met de hoedanigheden van officier van gerechtelijke politie of van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze een opleiding hebben gevolgd over het gebruik van de specifieke bevoegdheden die verbonden zijn aan die hoedanigheden, die wordt aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
```

### flemish-heritage-government-decree-2014 p-d3675e91c6db806c8684cd0f (cited by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§6. Personeelsleden kunnen alleen als inspecteur Onroerend Erfgoed worden aangewezen als ze de opleidingen, vermeld in paragraaf 2 en 5, hebben gevolgd.
```

### flemish-heritage-government-decree-2014 p-6460d490eaf7e9a76eaad087 (context by lk-2378e5c4-7746-4bef-8c61-ef82401d3720, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§7. Met het oog op hun erkenning richten de instellingen, vermeld in paragraaf 3 tot en met 5, een aanvraag tot de bevoegde minister, waarin ze aantonen dat al de volgende erkenningsvoorwaarden zijn vervuld:
1° ze beschikken over gekwalificeerde medewerkers;
2° ze beschikken over de nodige lokalen en materiële uitrusting;
3° ze beschikken over leerplannen die een adequate invulling geven aan de leerdoelen van de modules, vermeld in paragraaf 2.
De bevoegde minister kan de erkenningsvoorwaarden, vermeld in het eerste lid, nader bepalen.
De bevoegde minister kan de erkenning van de instellingen, vermeld in paragraaf 3 tot en met 5, opheffen als de instelling in kwestie niet meer voldoet aan de erkenningsvoorwaarden, vermeld in het eerste lid. De besluiten van de bevoegde minister over de erkenning of opheffing van de erkenning van de voormelde instellingen worden bekendgemaakt op de website van het Agentschap Justitie en Handhaving of het agentschap.
Wijzigingen van leerplannen, als vermeld in het eerste lid, 3°, voor de modules, vermeld in paragraaf 2, 1° tot en met 5°, worden ter goedkeuring voorgelegd aan het Agentschap Justitie en Handhaving, en wijzigingen van de leerplannen, als vermeld in het eerste lid, 3°, voor de module, vermeld in paragraaf 2, 6°, worden ter goedkeuring voorgelegd aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-176f37940c6bc8c09f702a42 (cited by lk-2378e5c4-7746-4bef-8c61-ef82401d3720)

```text
§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar.
```

### flemish-heritage-government-decree-2014 p-4bfb23d3c2d746b86d67265e (context by lk-2378e5c4-7746-4bef-8c61-ef82401d3720)

```text
§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
```

### flemish-heritage-government-decree-2014 p-8a7a49bdc140e03c56767424 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister wijst onder de laureaten een of meerdere winnaars aan van de Onroerenderfgoedprijs. De minister bepaalt in het wedstrijdreglement het aantal winnaars.
De minister kent aan de winnaar, bovenop het bedrag vermeld in artikel 9.1.3, tweede lid, een bedrag toe van 12.500 euro.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-b5c78c37a7f6e849c665a572 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.19, eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op da dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1c8418d57d659b261990bdb2 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 1. Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:
1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;
2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;
3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;
```

### flemish-heritage-government-decree-2014 p-6edf155aba8b5f496e6a820b (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 2. In geval van overmacht en na gemotiveerd verzoek kan het agentschap afwijkingen toestaan op de termijnen vermeld in paragraaf 1, 1° en 2°.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Overeenkomstig de door de Vlaamse Regering vastgelegde oproepenkalender en thema's lanceert de minister oproepen als vermeld in artikel 11.2.27. De oproep wordt minstens bekendgemaakt op de website van het agentschap.
De oproep bevat de volgende elementen:
1° het thema, de doelstelling en de doelgroep van de oproep;
2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;
3° de verdeelwijze van het totaalbudget onder de geselecteerde projecten;
4° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijnen voor het preselectie- en premiedossier;
b) de maximale uitvoeringstermijn van het project;
c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;
d) de deelnemingsvoorwaarden, eventueel aangevuld met bijkomende voorwaarden;
e) de beoordelingscriteria, eventueel aangevuld met bijkomende criteria;
f) de dossiersamenstelling van het preselectiedossier, het premiedossier en de uitbetalingsaanvraag;
g) de selectieprocedure, de samenstelling en de nadere regels over de werking en organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het preselectiedossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° in voorkomend geval, de bijkomende documenten opgesomd in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het preselectiedossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury.
De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen. De beslissing vermeldt de eventuele aanbevelingen of opmerkingen per project. Het agentschap brengt, na mededeling door de minister aan de Vlaamse Regering, de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
...
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-5e6a61260ee2c3beed4d76ce (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister stelt de modellen van het herkenningsteken voor beschermde archeologische sites, beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde stads- en dorpsgezichten vast.
De minister bepaalt de modaliteiten voor het verplicht aanbrengen van het herkenningsteken.
```

### flemish-heritage-government-decree-2014 p-86a085268bce9be2faa47954 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 3. Als de locatie niet erkend wordt als open erfgoed binnen de termijn, vermeld in paragraaf 1, 1°, wordt het verschil tussen verhoogde en gewone premie, inclusief de al toegekende premies, verrekend bij de eindafrekening en betaalt de premienemer eventueel te veel toegekende bedragen, vermeerderd met de wettelijke intresten, terug. De wettelijke intresten beginnen te lopen vanaf de dag na het verstrijken van de termijn, vermeld in paragraaf 1, 1°.
Als de locatie minder dan twaalf jaar voldoet aan de erkenningsvoorwaarden voor open erfgoed, vermeld in paragraaf 1, 2°, wordt het verschil tussen de verhoogde en de gewone premie, verminderd met 8% voor elk jaar dat volledig verstreken is, inclusief de al toegekende premies, verrekend bij de eindafrekening. De premienemer betaalt eventueel te veel toegekende bedragen, vermeerderd met de wettelijke intresten, terug. De wettelijke intresten beginnen te lopen vanaf het moment dat de locatie niet meer voldoet aan de erkenningsvoorwaarden.
```

### flemish-enforcement-framework-decree-2023-codex p-0285498894715760d7c4c60d (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
Bestuurlijke handhavingsbeslissingen die genomen zijn met toepassing van Vlaamse regelgeving voor dit decreet erop van toepassing werd, behouden hun rechtskracht en rechtsgevolgen volgens de regels die golden op het ogenblik waarop ze zijn genomen.
De uitvoerbare beslissingen, vermeld in het eerste lid, die strekken tot het opleggen van bestuurlijke sancties, worden uitgevoerd door of onder toezicht van de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is. De uitvoerbare beslissingen, vermeld in het eerste lid, die strekken tot het opleggen van bestuurlijke herstel- of beveiligingsmaatregelen, worden uitgevoerd door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is en die van hetzelfde bestuursniveau is als het orgaan dat de beslissingen heeft genomen.
```

### flemish-enforcement-framework-decree-2023-codex p-d516645df2e616d08448ed08 (cited by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
Gedurende een termijn van maximum 5 jaar na de van toepassingstelling van dit decreet, en behoudens andersluidende bepalingen in Vlaamse regelgeving, verkrijgen de personen die voor de van toepassingstelling van dit decreet op basis van Vlaamse regelgeving bevoegd waren om proces-verbaal of verslag van vaststelling met betrekking tot bepaalde misdrijven, inbreuken of normschendingen op te stellen, voor deze misdrijven, inbreuken of normschendingen van rechtswege de hoedanigheid van toezichthouder, zolang zij voldoen aan de voorwaarden van dit decreet om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling, tot aan de opheffing ervan.
Gedurende een termijn van maximum 5 jaar na de van toepassingstelling van dit decreet, en behoudens andersluidende bepalingen in Vlaamse regelgeving, blijven de personen die voor de van toepassingsstelling van dit decreet op basis van Vlaamse regelgeving waren aangesteld als officier van gerechtelijke politie of officier van gerechtelijke politie, hulpofficier van de procureur des Konings, met betrekking tot bepaalde misdrijven, inbreuken of normschendingen op te stellen, deze hoedanigheid behouden, zolang zij voldoen aan de voorwaarden van dit decreet om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling, tot aan de opheffing ervan.
Gedurende een termijn van maximum 5 jaar na de van toepassingstelling van dit decreet, en behoudens andersluidende bepalingen in Vlaamse regelgeving, verkrijgen de personen of instanties die voor de van toepassingstelling van dit decreet op basis van Vlaamse regelgeving bevoegd waren om bestuurlijke sancties op te leggen aan rechtsonderhorigen wegens hun betrokkenheid bij bepaalde misdrijven, inbreuken of normschendingen, voor deze misdrijven, inbreuken of normschendingen, van rechtswege de hoedanigheid van beboetingsinstantie, zolang zij voldoen aan de voorwaarden van dit decreet om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling, tot aan de opheffing ervan.
Gedurende een termijn van maximum 5 jaar na de van toepassingstelling van dit decreet, en behoudens andersluidende bepalingen in Vlaamse regelgeving, verkrijgen de personen of instanties die voor de van toepassingstelling van dit decreet op basis van Vlaamse regelgeving bevoegd waren om met betrekking tot bepaalde publieke schade publieke herstelmaatregelen op te leggen of te doen opleggen, voor die publieke schade van rechtswege de hoedanigheid van herstelinstantie, zolang zij voldoen aan de voorwaarden van dit decreet om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling, tot aan de opheffing ervan.
```

### flemish-enforcement-framework-decree-2023-codex p-8b0209c369ef7cfc46586513 (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
Het kaderdecreet van 22 maart 2019 betreffende de bestuurlijke handhaving wordt opgeheven.
In afwijking van het eerste lid blijft het kaderdecreet van 22 maart 2019 betreffende de bestuurlijke handhaving, met uitzondering van hoofdstuk 14 en 16 van het voormelde decreet, nog gedurende maximaal drie jaar vanaf de datum van de inwerkingtreding van dit decreet, van kracht voor de Vlaamse regelgeving die het kaderdecreet van 22 maart 2019 betreffende de bestuurlijke handhaving al van toepassing had verklaard.
Zodra de Vlaamse regelgeving, vermeld in het tweede lid, dit decreet van toepassing heeft gesteld, of de van toepassingstelling van het kaderdecreet van 22 maart 2019 betreffende de bestuurlijke handhaving ongedaan heeft gemaakt, is het tweede lid er niet langer op van toepassing.
```

### flemish-heritage-decree-2013 p-a68e16dfc10b6682e503019f (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
...
```

### flemish-heritage-decree-2013 p-8adbc43841ce8955c9f547bb (cited by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
De personen die vóór de datum van de inwerkingtreding van artikel 90 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 zijn aangesteld als inspecteurs Onroerend Erfgoed, behouden deze hoedanigheid zolang ze voldoen aan de voorwaarden om in die functie te worden aangesteld, en dit voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
De personeelsleden van het agentschap die voor de datum van inwerkingtre-ding van artikel 90 van het decreet van [...] tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, bevoegd waren voor het geven van raadgevingen, verkrijgen van rechtswege de hoedanigheid van toezichthouder, niet zijnde agent van gerechtelij-ke politie, zolang zij voldoen aan de voorwaarden van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
```

### flemish-heritage-decree-2013 p-dc1d6867b9b90ea6cfc3be94 (context by lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b)

```text
§1. Bepaalde handelingen aan of in werelderfgoederen of onroerende goederen geheel of gedeeltelijk in de bufferzone ervan waarvoor geen omgevingsvergunning is vereist, kunnen niet worden aangevat zonder een voorafgaande toelating van het college van burgemeester en schepenen van de gemeente waar het werelderfgoed of het onroerend goed in de bufferzone ervan ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 is goedgekeurd.
Het college van burgemeester en schepenen gaat in voorkomend geval na of de aangevraagde handelingen rekening houden met de uitzonderlijke universele waarde van het werelderfgoed in kwestie.
De Vlaamse Regering bepaalt de toelatingsplichtige handelingen en de nadere regels voor het aanvragen en afleveren van de toelating.
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (context by lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-467b84663d4bffd011691638 (cited by lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten.
Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen.
Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:
1° een erfgoedpremie volgens de standaardprocedure:
2° een erfgoedpremie via oproep;
3° een onderzoekspremie;
4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;
5° een premie voor buitensporige opgravingskosten;
6° een projectsubsidie als vermeld in artikel 10.3.2;
7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;
8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;
9° een erfgoedpremie volgens de bijzondere procedure;
10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;
11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;
12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;
13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken
Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid
```

### flemish-heritage-government-decree-2014 p-64f38d079e786e65f3b1e90f (context by lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor buitensporige opgravingskosten worden toegekend.
```

### flemish-heritage-government-decree-2014 p-820345ccf8b2d808f58f2cd6 (cited by lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
De archeologische opgraving mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan het product van de forfaitaire basiskosten en de variabelen die overeenstemmen met de aangetroffen toestand, zoals vastgesteld door de minister.
```

### flemish-heritage-government-decree-2014 p-efe9cf2492bb78ddb18ec208 (context by lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
In het kader van een verplicht uit te voeren archeologische opgraving kan hoogstens één premie voor buitensporige opgravingskosten toegekend worden.
```

### flemish-heritage-government-decree-2014 p-eaa572f600dc431a6117ed09 (context by lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
De premie voor archeologisch vooronderzoek met ingreep in de bodem wordt berekend door de variabelen die overeenstemmen met het uitgevoerde vooronderzoek met ingreep in de bodem, toe te passen op de forfaitaire basiskosten, en dat bedrag te vermenigvuldigen met 80%.
De minister stelt de forfaitaire basiskosten en de variabelen vast. Voor de berekening van de premie voor archeologisch onderzoek met ingreep in de bodem zijn de forfaitaire basiskosten en de variabelen van toepassing die golden op het moment van de aanvang van het archeologisch vooronderzoek met ingreep in de bodem.
```

### flemish-heritage-government-decree-2014 p-af6edd337521d29cd4c80f66 (cited by lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
Het archeologisch vooronderzoek met ingreep in de bodem mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de toepassing van de variabelen die overeenstemmen met het uitgevoerde vooronderzoek met ingreep in de bodem op de forfaitaire basiskosten, zoals vastgesteld door de minister.
```

### flemish-heritage-government-decree-2014 p-e3910e96e815dae1d5acfb6c (context by lk-fe8546b7-f787-439d-8ec8-772d3e421692)

```text
In het kader van een verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem kan hoogstens één premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend worden.
In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch vooronderzoek met ingreep in de bodem : alle methodes van archeologisch vooronderzoek met ingreep in de bodem die de erkende archeoloog overeenkomstig de code van goede praktijk moet uitvoeren om de archeologienota en, in voorkomend geval, de nota op te maken.
```

