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
  "seconds": 10.1,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-01eeb078-a384-4b05-b058-91b4961e1e67

- inputSha256: `bf1d6a042c112b0ed565858c4b202b0ef5823a81fcbd6c5f1143862d1b60afe0`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-92b5dde5909ff784005bffa3 (context), social-documents-royal-decree-1980/p-670670a69781edcec1166dbd (cited), social-documents-royal-decree-1980/p-e6c71dcfecf21bcea532604b (context), social-documents-royal-decree-1980/p-12fba3909b890de5037ffdae (context), social-documents-royal-decree-1980/p-0a08747f84ee8789f06bf1d8 (cited), social-documents-royal-decree-1980/p-763ba46b02f559ebb9566c2c (context), work-transparency-directive-transposition-act-2022-10-07/p-487e63eac97e3561e24b007c (context), work-transparency-directive-transposition-act-2022-10-07/p-65caf04299de8efc26644828 (cited), work-transparency-directive-transposition-act-2022-10-07/p-57f9307ac04978e7235c58e3 (context), work-transparency-directive-transposition-act-2022-10-07/p-641b6b03a0f4d1931dd1774e (context), work-transparency-directive-transposition-act-2022-10-07/p-27f76bbd45ce525a88e40db6 (cited), work-transparency-directive-transposition-act-2022-10-07/p-9f47cbc86d6c5c43ba28a887 (context), work-transparency-directive-transposition-act-2022-10-07/p-51f4c5cacf85efa13a070620 (context), work-transparency-directive-transposition-act-2022-10-07/p-8962ebd4a678fda9be6a8c55 (cited), work-transparency-directive-transposition-act-2022-10-07/p-a21c27dd65474446768b1376 (context), work-transparency-directive-transposition-act-2022-10-07/p-0ce63d34d81bea3502263cf9 (context), work-transparency-directive-transposition-act-2022-10-07/p-f0c47c85993cca91ca12cc36 (cited), work-transparency-directive-transposition-act-2022-10-07/p-c6e2909bca0ed78178c0a625 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01eeb078-a384-4b05-b058-91b4961e1e67","kind":"deadline","title":"Royal decree of 8 August 1980, article 21: copies of the individual account for the worker; the Act of 7 October 2022 requires the main information, and changes to it, earlier","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"De werkgever moet aan de werknemer een afschrift bezorgen van de individuele rekening met de vermeldingen bedoeld in de artikelen 14 en 15, binnen twee maanden na het begin van de tewerkstelling."},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"moet door de werkgever binnen de maand nadat de wijziging in kwestie van kracht wordt, schriftelijk aan de werknemer worden medegedeeld."},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"1 maart van het volgend jaar aan de werknemer een afschrift bezorgen van de individuele rekening van het afgelopen jaar en van de tabel bedoeld in artikel 19"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"moet de werkgever aan de werknemer een afschrift van de individuele rekening voor het lopende jaar bezorgen binnen twee maanden na het eind van het kwartaal waarin de overeenkomst be"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"moet aan deze laatste een afschrift van de rekening betreffende die betaling bezorgen binnen de twee daarop volgende maanden."},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"In de uitzendbureaus zijn de werkgevers vrijgesteld, voor het personeel dat ze tewerkstellen in de hoedanigheid van uitzendkracht, van de verplichtingen bedoeld in de vorige leden."},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-0a08747f84ee8789f06bf1d8","quote":"de functie die hij hoofdzakelijk uitoefent bij de werkgever"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-0a08747f84ee8789f06bf1d8","quote":"de plaats van het werk; indien het werk niet op een vaste plaats of hoofdzakelijk op een vaste plaats verricht wordt, de vermelding dat de werknemer zijn arbeid op verschillende plaatsen verricht;"},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"Iedere wijziging van de in artikel 15, 11"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-670670a69781edcec1166dbd","quote":"<KB 2003-06-26/43, art. 2, 010 ; Inwerkingtreding : 25-10-2002>"},{"id":"e11","sourceId":"social-documents-royal-decree-1980","passageId":"p-0a08747f84ee8789f06bf1d8","quote":"<KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>"},{"id":"e12","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-65caf04299de8efc26644828","quote":"wordt deze informatie uiterlijk de eerste dag van tewerkstelling aan de werknemer gegeven"},{"id":"e13","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-65caf04299de8efc26644828","quote":"2° de plaats van het werk;\n3° de functie die de werknemer hoofdzakelijk uitoefent bij de werkgever"},{"id":"e14","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-27f76bbd45ce525a88e40db6","quote":"moet zo snel mogelijk door de werkgever aan de werknemer worden verstrekt in de vorm van een wijziging van het betrokken document en dit uiterlijk op de dag waarop de wijziging van kracht wordt."},{"id":"e15","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-27f76bbd45ce525a88e40db6","quote":"Het eerste lid is niet van toepassing indien de wijziging van de aspecten van de arbeidsrelatie het gevolg is van de loutere wijziging van de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten waarnaar wordt verwezen in het betrokken document."},{"id":"e16","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-8962ebd4a678fda9be6a8c55","quote":"De bepalingen van hoofdstuk 2 zijn slechts van toepassing op de arbeidsrelaties die worden aangegaan vanaf de datum van inwerkingtreding van deze wet."},{"id":"e17","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-8962ebd4a678fda9be6a8c55","quote":"wanneer de werknemer er uitdrukkelijk om verzoekt. Voor de toepassing van dit lid, vangt deze termijn aan op de dag van het verzoek van de werknemer."},{"id":"e18","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-f0c47c85993cca91ca12cc36","quote":"Inwerkingtreding : 10 november 2022"}],"actor":{"text":"The employer keeping individual accounts.","evidenceIds":["e1"]},"action":{"text":"Gives the worker copies of the individual account at set moments.","evidenceIds":["e1"]},"exceptions":[{"text":"Employers in temporary work agencies are exempted, for the personnel they employ as temporary agency workers, from the obligations of the preceding paragraphs (the copy within two months after the start of employment and the written notice of changes).","evidenceIds":["e6"]},{"text":"The terms of article 21, § 1 (two months; one month for a change) do not postpone the earlier duties of the Act of 7 October 2022 for employment relationships entered into from 10 November 2022. Article 4: the employer gives the worker, in writing or in an accessible electronic form that can be stored and printed, the information on the main aspects of the relationship, including the place of work, the main function, the start date and the pay, at the latest on the first day of employment. Article 7: every change to that information is given as soon as possible and at the latest on the day it takes effect, as a change to the document concerned, unless it results merely from a change to the laws, regulations or collective agreements to which the document refers. For relationships that already existed on 10 November 2022, that information is due only when the worker expressly asks for it, and the term then runs from the day of the request (article 47).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]}],"timing":[{"text":"A copy with the data of articles 14 and 15 (such as the main function and the place of work, or that work is done at different places) within two months after employment starts. This term concerns the copy of the account only; the information of the Act of 7 October 2022 is due on the first day of employment (see the exceptions).","evidenceIds":["e1","e7","e8","e12","e13"]},{"text":"A change to the data of article 15, 11° or 15° (the main function and related description of the work; the place of work) is communicated in writing within the month after it takes effect. Where the Act of 7 October 2022 applies, the employer cannot wait for that month: the change must reach the worker at the latest on the day it takes effect (see the exceptions).","evidenceIds":["e9","e2","e7","e8","e14"]},{"text":"A copy of the previous year's account and of the article 19 table before 1 March of the following year (the word before the date is garbled in the extraction and reads as \"vóór\", before).","evidenceIds":["e3"]},{"text":"When the contract ends, a copy for the current year within two months after the end of the quarter in which it ends.","evidenceIds":["e4"]},{"text":"For a later payment, a copy of the account for that payment within the two following months.","evidenceIds":["e5"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-670670a69781edcec1166dbd). Context passages outside the package: p-0a08747f84ee8789f06bf1d8.","The word before \"1 maart\" is extracted as replacement characters. The archived HTML is ISO-8859-1 and holds the bytes F3 F3 there, which read \"vóór\" (before); checked against the saved bytes on 9 December 2026.","Flie relevance: if a Flie table serves as the article 19 table, the worker would need a copy before 1 March; Flie's personal data export may help but is not established as sufficient.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-10-25","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 21, Art. 15. The duties of the Act of 7 October 2022 stated beside them apply from 10 November 2022. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-08fab884-fb5a-4549-81c3-2440e1767fe0

- inputSha256: `3fb69590952ebc5a33c236c8324b8b796999651aabd9fc00b85ef23922af02ad`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-50b3ddc74eb1764916032b11 (context), rsz-withholding-overview/p-0ee4bffe381d021be804e4ae (cited), rsz-withholding-overview/p-1110af1bbcfa3b670675303f (context), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08fab884-fb5a-4549-81c3-2440e1767fe0","kind":"definition","title":"Factors creating a PDOK (construction fund) social debt for invoice withholding (debts under a strictly respected payment plan are not counted)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De onderneming valt onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC 124), maar niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot en met het voorlaatste vervallen kwartaal zijn in het bezit van het PDOK; en/of"},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De onderneming is meer dan € 70,00 aan bijdragen verschuldigd in het stelsel van weerverlet- en getrouwheidszegels; en/of"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt wat betreft de betaling van een bijdrage voor weerverlet– en de getrouwheidszegels."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK)"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"A PC 124 (construction) employer (law; guidance: undertaking). RSZ guidance also lists a foreign undertaking with a foreign identification number that falls under PC 124 for weather and loyalty stamp contributions.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Is treated as having a social debt towards the Fund (PDOK) if not all gross pay data of its manual workers ('arbeiders'; guidance: 'werknemers') up to the penultimate elapsed quarter are available to PDOK, or if it owes more than EUR 70.00 in contributions for the loyalty and weather-delay stamps, subject to the payment-plan exception below (law: art. 30bis § 3, seventh paragraph, and § 3/1, second paragraph; guidance agrees). RSZ guidance lists as a third item a foreign undertaking not identified as an active employer in Belgium but with a foreign identification number and within PC 124 for the stamp contributions; no archived law text states this item.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Payment-plan exclusion (art. 12, § 3, second paragraph, of the Act of 27 June 1969, in force in its current wording since 1 January 2017): for the RSZ databases of art. 12, § 2, which tell a principal or contractor whether it must withhold on its co-contractor's invoices, debts for which the debtor obtained a payment plan from RSZ or a subsistence-security fund without court procedure or enforcement order, or by a court decision that has become final, are not taken into account to decide whether debts exist, provided the debtor proves that the instalments are strictly respected. It concerns sums owed; it does not say that it also covers missing gross pay data. See lk-9631fe56-5fad-4ded-a28e-4db3142ba139.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Gross pay data up to and including the penultimate elapsed quarter.","evidenceIds":["e1","e4","e6"]}],"quantities":[{"text":"More than EUR 70.00 owed in loyalty and weather-delay stamp contributions, not counting debts under a payment plan that meets the exception.","evidenceIds":["e2","e7","e9","e10"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: the earlier note to verify the EUR 70.00 figure and the PDOK conditions against art. 30bis § 3/1 is answered and removed: the archived law (art. 30bis § 3, seventh paragraph, and § 3/1, second paragraph, of the Act of 27 June 1969, current version) confirms both factors for a PC 124 employer and speaks of 'arbeiders', not 'werknemers'. The foreign-undertaking item is now a separate, guidance-only item.","Art. 12, § 3, states the payment-plan exclusion 'for the application of paragraph 2' (the RSZ databases); art. 30bis, § 3/1, does not repeat it. Whether it also governs a joint-liability assessment made outside the databases is not stated in the archived texts and stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5

- inputSha256: `19202e146fd6f9469a15c070169902469dc97b779d62dea63d4bebd16922d9c4`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-1980/p-388e6db5c1e7c363f5c8f432 (context), social-documents-royal-decree-1980/p-340cfeac7f1cf70fba35bcbd (cited), social-documents-royal-decree-1980/p-8631a1a65a67b0d5fd88dff9 (context), social-documents-royal-decree-1980/p-0a08747f84ee8789f06bf1d8 (context), social-documents-royal-decree-1980/p-763ba46b02f559ebb9566c2c (cited), social-documents-royal-decree-1980/p-8180cfd4cdae47961609e242 (cited), social-documents-royal-decree-1980/p-c9d26a45a0105674989d6ad4 (context), social-documents-royal-decree-1980/p-c6bd5646771da688815732d0 (context), social-documents-royal-decree-1980/p-8bd00c99e7c3224928aa26aa (cited), social-documents-royal-decree-1980/p-c0bdcd2d89b2875967968ffe (context), social-documents-royal-decree-5-1978/p-c847b606b0b0e2a774767360 (context), social-documents-royal-decree-5-1978/p-4895e13181969609dff5a391 (cited), social-documents-royal-decree-5-1978/p-99dc3c419a78aaf744b81134 (context), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (context), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (cited), social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (context), social-documents-royal-decree-5-1978/p-c99ccdd889dd94338146e3a0 (cited), social-documents-royal-decree-5-1978/p-d7a296d10f012ecd0391c386 (cited), posting-act-royal-decree-2007-04-01/p-c7e51e78cd15db92dabe4ac7 (context), posting-act-royal-decree-2007-04-01/p-c0aab8adae346513a98dcd85 (cited), posting-act-royal-decree-2007-04-01/p-eec3902923ef946b7f38556f (context), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (cited), social-documents-royal-decree-5-1978/p-4eba4fa6ee3364e37106d347 (cited), social-documents-royal-decree-5-1978/p-509c0bca5ea367f578f531a9 (context), social-documents-royal-decree-1980/p-7df673acc769cc725fb83bae (context), social-documents-royal-decree-1980/p-2ec3415978652db79d9a1eee (cited), social-documents-royal-decree-1980/p-92b5dde5909ff784005bffa3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5","kind":"obligation","title":"Royal decree of 8 August 1980, articles 3 and 16: content of the individual account","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever moet per jaar voor iedere werknemer een individuele rekening bijhouden."},{"id":"e2","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"Art. 16. De individuele rekening vermeldt betreffende de sommen betaald of verschuldigd aan de werknemer:"},{"id":"e3","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal dagen waarop werkelijk arbeid verricht werd;"},{"id":"e4","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die als arbeidsdagen beschouwd of met arbeidsdagen gelijkgesteld worden"},{"id":"e5","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"en de reden van de inactiviteit;"},{"id":"e6","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal normale arbeidsuren, namelijk deze waarvoor geen verhoging van het loon verschuldigd is krachtens artikel 29 van de arbeidswet van 16 maart 1971;"},{"id":"e7","sourceId":"social-documents-royal-decree-1980","passageId":"p-763ba46b02f559ebb9566c2c","quote":"het aantal uren waarvoor een verhoging van het loon wordt betaald, ingedeeld volgens de toegepaste verhogingspercentages;"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-8180cfd4cdae47961609e242","quote":"de reden en het bedrag van elke betaling die de werkgever aan de werknemer heeft gedaan, hetzij ingevolge zijn dienstbetrekking, zoals de vergoeding voor reis- of verblijfskosten"},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-8180cfd4cdae47961609e242","quote":"het aantal dagen van inactiviteit bedoeld in"},{"id":"e10","sourceId":"social-documents-royal-decree-1980","passageId":"p-8180cfd4cdae47961609e242","quote":"Onder kwartaal, wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in"},{"id":"e11","sourceId":"social-documents-royal-decree-1980","passageId":"p-8180cfd4cdae47961609e242","quote":"het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;"},{"id":"e12","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"},{"id":"e13","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"<KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003>"},{"id":"e14","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"a) de personen die, anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon"},{"id":"e16","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"c) de leerlingen."},{"id":"e17","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België."},{"id":"e18","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen en het bijhouden van de individuele rekening bedoeld in artikel 4, § 1, van dit besluit voor zover zij, gedurende de periode van tewerkstelling bedoeld in artikel 6ter, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :\n1° een kopie van de documenten betreffende het loon"},{"id":"e19","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten"},{"id":"e20","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"is vastgesteld op twaalf maanden."},{"id":"e21","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van één jaar, ertoe gehouden de documenten"},{"id":"e22","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel"},{"id":"e23","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden."},{"id":"e24","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit."},{"id":"e25","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"1° artikel 16, § 1, indien zij vermeld zijn in de afrekening bedoeld in artikel 15 van de wet van 12 april 1965"},{"id":"e26","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"op voorwaarde dat hij, per werknemer, een tabel bijhoudt waarin hij elke dag het aantal arbeidsuren vermeldt of de reden van afwezigheid van de werknemer;"},{"id":"e27","sourceId":"social-documents-royal-decree-1980","passageId":"p-2ec3415978652db79d9a1eee","quote":"§ 2. De werkgever kan de bepalingen van § 1 slechts inroepen indien hij een afschrift van het document bedoeld in § 1, 1° of het document bedoeld in § 1, 2°, 3° of 4° bijhoudt en bewaart samen met de individuele rekeningen"}],"actor":{"text":"Every employer within the scope of the decree, for each worker, subject to the exceptions below (employers established abroad that temporarily post workers to Belgium). Apprentices and persons who work under the authority of another person without an employment contract count as workers (royal decree No. 5 of 23 October 1978, art. 1, which excepts certain activities).","evidenceIds":["e1","e15","e16"]},"action":{"text":"Keeps an individual account per year that records, subject to the exceptions below, for sums paid or due to the worker, among other things the number of days actually worked, the days of normal activity not worked but treated as or assimilated to work days with the reason for the inactivity, the normal hours and the hours paid with a wage increase by increase percentage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The account also records, per payment period, the reason and amount of each payment, such as travel or subsistence allowances; per quarter (as defined in the article), among other things the days of inactivity by reason; and yearly totals such as the amounts on which social-security contributions are calculated.","evidenceIds":["e8","e9","e10","e11"]}],"exceptions":[{"text":"Employer established abroad that temporarily posts workers to Belgium (royal decree No. 5 of 23 October 1978, arts. 6ter to 6septies): it need not draw up and keep the individual account for twelve months (royal decree of 1 April 2007, art. 1), in so far as it gives the designated inspectors, at their request, a copy of the comparable pay documents of its own country and/or a translation of them into a national language or English. That duty to provide documents continues for one year after the posting. If it does not provide them, or once the twelve months are over, it must draw up and keep the individual account. See lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d and lk-68807b89-6824-4d1a-b598-95191d8e276a.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]},{"text":"Employers that employ drivers posted to Belgium in road-transport activities within the meaning of the Act of 5 March 2002 do not fall under that twelve-month scheme: they are exempt from the social documents, including the individual account (art. 6octies of royal decree No. 5; see lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae).","evidenceIds":["e24"]},{"text":"Data that need not be entered on the account (art. 19): the data per payment period of art. 16, § 1, if they appear in the pay statement, and the days worked, the days not worked with the reason and the hours per day, if the employer keeps a table per worker with the hours worked or the reason for absence for each day. The copy of the pay statement or the table must then be kept with the individual accounts. See lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3, also for the other cases of art. 19.","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"The decree states entry into force on 1 January 1981.","evidenceIds":["e12"]}],"limitations":["Research package rq-2fbf2b3eccea22884c50c692b1d13e49 (p-340cfeac7f1cf70fba35bcbd, p-763ba46b02f559ebb9566c2c, p-8180cfd4cdae47961609e242, p-8bd00c99e7c3224928aa26aa).","Article 16 lists more items than summarised here; read the whole article. The full conditions of the art. 19 exemptions are in lk-d9707a41-d4aa-412c-9b0f-8cbaafcf88f3. Art. 20 (workers who process materials at a place of their own choice) is not covered here.","Flie relevance: Flie time records (days worked, absence reasons, overtime hours) are inputs to the individual account usually produced by a social secretariat; Flie does not produce the individual account.","9 December 2026, archived texts: Justel's page of the royal decree of 8 August 1980 as retrieved on 9 December 2026 (social-documents-royal-decree-1980-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 29 July 2019; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of the royal decree of 8 August 1980 on keeping social documents (Gazette 27 August 1980, in force 1 January 1981, text update to 29 July 2019); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 16. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5

- inputSha256: `b8e4b50949183bd01f9ed94159f87a77ee7187c0e23111f25228abb0acf0ff9d`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (cited), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (cited), social-security-act-1969/p-b6ff24808159ae86777dbf21 (cited), social-security-act-1969/p-8899f3390ee9a107ba7d658a (cited), social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), rsz-catena-chain-declaration-faq/p-b6db50a680cb8d09b84670a7 (context), rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (cited), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5","kind":"definition","title":"Art. 30bis definitions: works, principal, contractor and subcontractor for chain liability and declaration of works","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"a) de werkzaamheden die zijn vermeld in artikel 20, "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"toegevoegde waarde en de levering van stortklaar beton"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"b) bovendien, voor de toepassing van de "},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"met uitzondering van de volgende werkzaamheden :"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"33) landschapsverzorging;]11"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-1cb965b4c927929995ec5798","quote":"Art. 30bis TOEKOMSTIG RECHT."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-b6ff24808159ae86777dbf21","quote":"opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-8899f3390ee9a107ba7d658a","quote":"onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook"},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :\na) iedere aannemer die zijn eigen opdrachtgever is"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"bedoelde werken voor eigen rekening uitvoert"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996."},{"id":"e19","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,"},{"id":"e20","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971"},{"id":"e21","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren."},{"id":"e22","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer."}],"actor":{"text":"Principals, contractors and subcontractors of works covered by art. 30bis of the Act of 27 June 1969.","evidenceIds":["e5","e6","e8"]},"action":{"text":"Works are the activities listed in art. 20, § 2, of VAT royal decree no. 1 and the delivery of ready-mixed concrete (PC 124), excluding a list of agricultural, forestry and landscaping activities; for §§ 7 to 9 they also include other works requiring a prior notice under the Welfare Act of 4 August 1996.","evidenceIds":["e1","e2","e3","e4","e9","e10"]},"conditions":[{"text":"Principal: anyone who orders works to be carried out for a price. Contractor: anyone who undertakes to carry out works for a principal for a price, and every subcontractor towards later subcontractors. For the declaration of works (§ 7) the term contractor is wider: see the next condition.","evidenceIds":["e5","e6","e7"]},{"text":"Declaration of works only (§ 7, fifth paragraph): the following are treated as the contractor although they do not work for a principal: (a) a contractor that is its own principal, that is one that carries out the works of § 1, 1°, a), or has them carried out, for its own account in order afterwards to sell the property wholly or partly; (b) a contractor that carries out those works for its own account, except public bodies without any economic activity and certain cleaning and maintenance activities; (c) for the works of § 1, 1°, b), the person who must give the prior notice under the Welfare Act of 4 August 1996. A construction company that builds for its own account can therefore have to declare the works. See lk-267340fe-3146-4f8f-91cf-41c97bdad85f.","evidenceIds":["e15","e16","e17","e18","e19","e20"]},{"text":"Subcontractor: anyone who undertakes, directly or indirectly and at any stage, to carry out for a price all or part of the work entrusted to the contractor, or to make workers available for it.","evidenceIds":["e8"]},{"text":"The future-law version of art. 30bis repeats these definitions.","evidenceIds":["e11","e12","e13"]}],"exceptions":[{"text":"Art. 30bis does not apply to a principal who is a natural person and has the works carried out exclusively for private purposes (§ 10). RSZ guidance (not law) says that the contractor must still declare works for such a principal.","evidenceIds":["e21","e22"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The list of works in art. 20, § 2, of VAT royal decree no. 1 (archived as vat-royal-decree-1-1992) and the PC 124 royal decree of 4 March 1975 (archived as joint-committee-pc124-royal-decree-1975) were read on 9 December 2026 (see the follow-up below); whether a given field-service job is covered must be checked against them.","Follow-up 2026-12-09: VAT royal decree no. 1 is archived as `vat-royal-decree-1-1992` (consolidated) and the royal decree of 4 March 1975 as `joint-committee-pc124-royal-decree-1975` (Justel, text updated to 21 August 2014); both were read now. Art. 20, § 2, covers all work on immovable property within the meaning of art. 19, § 2, of the VAT Code and, where not such work, listed operations that combine delivery and attachment to a building (among them components of central heating or air-conditioning, sanitary and electrical installations, bell, fire and burglar alarms and house telephones, kitchen and bathroom fittings and external shutters) and the delivery and fitting of wall and floor coverings, among others. Art. 1 of the 1975 decree lists, among the works of the construction joint committee, 'de betonbereiding in daartoe speciaal uitgeruste centrales en/of de levering van beton aan de verbruikers' (inserted with effect from 16 March 2001), which is the ready-mixed concrete delivery the Act refers to; that it is the 'twenty-eighth dash' of the fourth paragraph was not counted with certainty. This confirms the action. Art. 19, § 2, of the VAT Code itself was not read. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e14"],"note":"Art. 30bis, § 1, of the Act of 27 June 1969: ready-mixed concrete and the list of excluded farming, forestry and landscaping activities carry marker 11 (Act of 21 December 2018, art. 45), in force 1 April 2019. The other definitions are older (1 January 2008; the prior-notice works 1 January 2014). An earlier wording applied before 1 April 2019. The assimilation of § 7, fifth paragraph, dates from 1 January 2014; its exclusions for public bodies and for cleaning and maintenance have effect from 1 April 2022 according to Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-9f3491da-311e-4b14-8f67-4bf316ce87b3

- inputSha256: `c9832ea0b1dbf0d5ff904b2b2fbd3cd2fb5476e5633596e95df5b4bf447cbd3d`
- dependencyDigests: `{"lk-267340fe-3146-4f8f-91cf-41c97bdad85f": "eb01a73268501f3ec80a761f8242b7451da475346ab75a9a6d980611780a91c8"}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (cited), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (context), royal-decree-2001-01-25/p-b8ea87726c4f20cd0f5d49b5 (cited), royal-decree-2001-01-25/p-ebbae33986fe27251a586b60 (cited), royal-decree-2001-01-25/p-54e4f87b862630a24c939b9b (cited), royal-decree-2001-01-25/p-b06044e98c13158106d3f079 (cited), royal-decree-2001-01-25/p-396facc136866264919b5af9 (context), welfare-act-1996/p-3ab1e924d89b64a881e5081a (context), welfare-act-1996/p-d3b004e1ab151490adc1c667 (cited), welfare-act-1996/p-6df9a80ffa65e9559281e9fc (context), rsz-catena-chain-declaration-faq/p-a7572512d7108cb7dd675f92 (context), rsz-catena-chain-declaration-faq/p-85f26ca7ca897d3fea272a0f (cited), rsz-catena-chain-declaration-faq/p-c1c796e0317a5ad8f77d655e (context), wellbeing-at-work-code-2017/p-bd4825aaf65539e0a5f36c5b (context), wellbeing-at-work-code-2017/p-41b2119d0d8d65b66f98d5fd (cited), wellbeing-at-work-code-2017/p-a6dccb877eb938803f29b85c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3","kind":"obligation","title":"Declaration of works: the contractor informs RSZ before the works start (for construction sites and asbestos removal at least 15 calendar days before, according to RSZ guidance) and notifies it beforehand when other subcontractors intervene (art. 30bis, § 7, first paragraph)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"lager is dan 30.000,00 EUR"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>"},{"id":"e11","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"1° elke tijdelijke of mobiele bouwplaats waar één of meer werkzaamheden, opgesomd in artikel 26, § 1,\nuitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt.\n2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze\nbedoeld in artikel 26, § 2."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken\nop de bouwplaats gedaan"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-54e4f87b862630a24c939b9b","quote":"Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de\nopdracht en de datum van de effectieve aanvang der werken niet toelaat"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"gedaan ten laatste de dag zelf van het begin van\nde werken bij wijze van een geschikt middel."},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-d3b004e1ab151490adc1c667","quote":"Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan."},{"id":"e18","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-85f26ca7ca897d3fea272a0f","quote":"Wanneer het werken betreft op een tijdelijke of mobiele bouwplaats of asbestverwijderingswerken betreft dan moet de aangifte tenminste 15 kalenderdagen voor aanvang van de werken gebeuren."},{"id":"e19","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-85f26ca7ca897d3fea272a0f","quote":"Indien tijdens de uitvoering van de werken aan één van de uitzonderingsvoorwaarden niet meer voldaan wordt, moet de aannemer de RSZ hiervan onmiddellijk op de hoogte brengen en alsnog de werken melden."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan."}],"actor":{"text":"The contractor engaged by the principal for art. 30bis works; persons treated as the contractor for § 7 are covered by lk-267340fe-3146-4f8f-91cf-41c97bdad85f.","evidenceIds":["e1"]},"action":{"text":"Before starting the works (see the timing for the longer term on construction sites), provides RSZ, in the manner the King determines, with all correct information needed to assess the nature and size of the works and to identify the principal and any subcontractors at any stage; if other subcontractors intervene during the works, notifies RSZ beforehand.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Art. 30bis § 7 does not apply to contractors that use no subcontractor for works whose total amount entrusted to them, excluding VAT, is below EUR 30,000.00 (royal decree of 27 December 2007 art. 31, as amended with effect from 1 January 2014 according to its footnote); nor to contractors that use one single subcontractor for works whose total amount, excluding VAT, is below EUR 5,000.00.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Those limits do not apply to the works of § 1, 1°, b) that must be the subject of a prior notice for the protection of the safety and health of workers under the Welfare Act of 4 August 1996 (§ 9, third paragraph).","evidenceIds":["e8","e9"]},{"text":"RSZ guidance (not law): if one of these exemption conditions is no longer met while the works are in progress, the contractor informs RSZ immediately and still declares the works.","evidenceIds":["e19"]}],"timing":[{"text":"Art. 30bis, § 7: before the works start; subcontractor changes beforehand. The future-law version keeps this timing.","evidenceIds":["e1","e2","e3"]},{"text":"RSZ guidance (not law): for works on a temporary or mobile construction site and for asbestos removal, the declaration of works is made at least 15 calendar days before the works start. Art. 30bis, § 7, itself sets no number of days.","evidenceIds":["e18"]},{"text":"Prior safety notice (royal decree of 25 January 2001, arts. 45 to 47): for a site with works of art. 26, § 1, lasting more than five working days in total, or a site of the size of art. 26, § 2, the execution management (bouwdirectie belast met de uitvoering) must give prior notice at least 15 calendar days before the works start on site; for unforeseen urgent works, or if the order comes too late for that term, a communication at the latest on the day the works start. The art. 31 amounts below which no declaration of works is needed do not appear in arts. 45 to 47. Since 1 January 2014 art. 6ter of the Welfare Act provides for a prior declaration made in accordance with art. 30bis; whether the declaration to RSZ also counts as this notice is not settled in the archived legal texts. See lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c.","evidenceIds":["e12","e13","e14","e15","e16","e17"]},{"text":"Asbestos demolition and removal (Codex on well-being at work, art. VI.3-27, § 2): the employer's separate notice to the local TWW directorate is made at the latest 15 calendar days before the planned start, with a special procedure for urgent works; see lk-9712fb75-c4c4-4342-86ac-2ef2135376a4.","evidenceIds":["e20"]}],"quantities":[{"text":"Exemption limits (royal decree art. 31): below EUR 30,000.00 excluding VAT with no subcontractor; below EUR 5,000.00 excluding VAT with one single subcontractor ('lager dan', so the amount itself is not exempt).","evidenceIds":["e5","e7"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (RSZ processing and retention of declaration data for at most three years). The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","Thresholds and declaration modalities are in the royal decree of 27 December 2007 (archived as royal-decree-2007-12-27); RSZ announces the Catena service replacing the current online service from 1 April 2027 (administrative, not in this text). The royal decree art. 31 names only 'aannemers'; whether the exemption limits also reach the subcontractor's duty (lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04) is not stated there.","Flie records declarations of works and registers them only through a mock; no live submission is implied.","Royal decree of 27 December 2007 art. 30, § 1 (read in the consolidated text): the contractor communicates the art. 30bis, § 7, information electronically in the form RSZ imposes and receives an identification number; § 2 defines the end date of the works and the start and end dates of a subcontractor's works. The exemption limits above are art. 31 of the same decree. The sum owed for breach of the first paragraph is in lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1; relief from that sum is in lk-d82a33bc-7b72-448f-a085-2f9567c19907.","Split from lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9: this record keeps the contractor's declaration and prior notice (§ 7, first paragraph) with the exemption limits that take works out of § 7. The other obligations of § 7 are in lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04 (subcontractor's prior written notice), lk-ad4c56da-5959-454d-9734-5628d781e87a (start and end dates and cancellations) and lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12 (RSZ makes copies available)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9","evidenceIds":["e1","e2","e3"],"note":"Atomic successor holding § 7, first paragraph (the contractor's declaration before the works and its prior notice of other subcontractors)."},{"type":"DEPENDS_ON","target":"lk-267340fe-3146-4f8f-91cf-41c97bdad85f","evidenceIds":["e1"],"note":"The persons treated as the contractor for the § 7 declaration are defined in lk-267340fe-3146-4f8f-91cf-41c97bdad85f."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis, Art. 31. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-ad4c56da-5959-454d-9734-5628d781e87a

- inputSha256: `9d7a0e54f2713f02dd59fb6ce4968ad77fde86de0e911a6da375da26b580941a`
- dependencyDigests: `{"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3": "c9832ea0b1dbf0d5ff904b2b2fbd3cd2fb5476e5633596e95df5b4bf447cbd3d"}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad4c56da-5959-454d-9734-5628d781e87a","kind":"obligation","title":"Declaration of works: the contractor informs RSZ of the start and end dates of the works and of a cancelled subcontractor intervention (art. 30bis, § 7, third and fourth paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"lager is dan 30.000,00 EUR"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>"},{"id":"e8","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :\na) iedere aannemer die zijn eigen opdrachtgever is"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"bedoelde werken voor eigen rekening uitvoert"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996."}],"actor":{"text":"The contractor engaged by the principal for art. 30bis works; persons treated as the contractor for § 7 have the same duty: a contractor that builds for its own account, whether or not to sell the property, and, for the works of § 1, 1°, b), the person who must give the prior safety notice. They are defined, with the exclusions, in lk-267340fe-3146-4f8f-91cf-41c97bdad85f.","evidenceIds":["e1","e9","e10","e11","e12"]},"action":{"text":"Informs RSZ of the start date and the end date of the works and, in the same way, informs RSZ when an intervention of a subcontractor that was notified to RSZ is cancelled.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Art. 30bis § 7 does not apply to contractors that use no subcontractor for works whose total amount entrusted to them, excluding VAT, is below EUR 30,000.00, nor to contractors that use one single subcontractor for works whose total amount, excluding VAT, is below EUR 5,000.00 (royal decree of 27 December 2007 art. 31, as amended with effect from 1 January 2014 according to its footnote). The limits do not apply to works of § 1, 1°, b) that require a prior safety notice (§ 9, third paragraph; see lk-9f3491da-311e-4b14-8f67-4bf316ce87b3).","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (RSZ processing and retention of declaration data for at most three years). The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","The text read sets no time at which the start date, the end date or a cancellation must be given (the original record's title implied 'before the works start' for all of them); the words that followed the cancellation sentence are shown as removed ('[1 ...]1'). What counts as start and end date is left to the King (royal decree of 27 December 2007 art. 30, § 2, read in the consolidated text).","Split from lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9: this record keeps the contractor's notices of start and end dates and of cancellations (§ 7, third and fourth paragraphs). The other obligations of § 7 are in lk-9f3491da-311e-4b14-8f67-4bf316ce87b3 (contractor's declaration and exemption limits), lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04 (subcontractor's prior written notice) and lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12 (RSZ makes copies available)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9","evidenceIds":["e1","e2"],"note":"Atomic successor holding § 7, third and fourth paragraphs (start and end dates, cancellations)."},{"type":"DEPENDS_ON","target":"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3","evidenceIds":["e1"],"note":"Notices of dates and cancellations build on the contractor's declaration of the works and subcontractors under § 7, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis, Art. 31. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef

- inputSha256: `7fa9022e1e4295beed2ddfeca9533556af962eca5dce1b39b07785da07fe98c1`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-451fd146a9729a9ca9b7dd23 (context), subcontracting-act-2024-05-15/p-380a85876ce192ad42e6f666 (cited), subcontracting-act-2024-05-15/p-54e582109b981e4c1ed91ad2 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-941cdaff49f9648ee7c2d504 (context), wage-protection-act-1965/p-c52db8eeea98f7f32638b2e6 (cited), wage-protection-act-1965/p-a5fba820a0b29a2be5a4385d (context), wage-protection-act-1965/p-76657260942f455ee2aa99c3 (context), wage-protection-act-1965/p-71ad8c03c400db214f5238df (cited), wage-protection-act-1965/p-e372d16a9321f75c2874ce2b (cited), wage-protection-act-1965/p-daf4d9b19afc56b01a79c150 (cited), wage-protection-act-1965/p-3c7653b30a5a60bb8d515d90 (cited), wage-protection-act-1965/p-777fb6514578df9cc50e45a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef","kind":"reference","title":"Wage Protection Act art. 35/6/7 (Act of 15 May 2024 art. 151): removals joint wage liability governed by section 1/2 instead of section 1, except where an illegally staying third-country national is employed (section 2, art. 35/8)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-380a85876ce192ad42e6f666","quote":"In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e3","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e4","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-c52db8eeea98f7f32638b2e6","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 151, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-71ad8c03c400db214f5238df","quote":"In afwijking van de afdelingen 1, 1/1 en 1/2 van dit hoofdstuk, wordt de hoofdelijke aansprakelijkheid in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land in België door deze afdeling geregeld."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-71ad8c03c400db214f5238df","quote":"(1)<W 2024-05-15/19, art. 158, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-e372d16a9321f75c2874ce2b","quote":"zijn hoofdelijk aansprakelijk voor de betaling van het door hun rechtstreekse onderaannemer nog verschuldigd loon."},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-e372d16a9321f75c2874ce2b","quote":"niet hoofdelijk aansprakelijk, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen."},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-e372d16a9321f75c2874ce2b","quote":"hoofdelijk aansprakelijk vanaf het ogenblik dat zij op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-daf4d9b19afc56b01a79c150","quote":"In geval van een keten van onderaannemers zijn de hoofdaannemer en intermediaire aannemer die op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, hoofdelijk aansprakelijk"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-3c7653b30a5a60bb8d515d90","quote":"De opdrachtgever die op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, is, buiten het kader van een onderaanneming, hoofdelijk aansprakelijk"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-3c7653b30a5a60bb8d515d90","quote":"De opdrachtgever die op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e15","sourceId":"wage-protection-act-1965","passageId":"p-3c7653b30a5a60bb8d515d90","quote":"Paragraaf 1 is niet van toepassing op de opdrachtgever - natuurlijke persoon die activiteiten uitsluitend voor"}],"actor":{"text":"Parties to removals work potentially jointly liable for wages.","evidenceIds":["e1"]},"action":{"text":"By derogation from section 1 (general joint wage liability), joint liability for removals work is governed exclusively by section 1/2, subject to the exception below for illegally staying third-country nationals.","evidenceIds":["e1","e7"]},"exceptions":[{"text":"Where an illegally staying third-country national is employed in Belgium, joint liability is governed by section 2 (arts. 35/7 to 35/13), in derogation also from section 1/2 (art. 35/8, in this wording since 1 July 2025; lk-e22b8b97-01bc-4805-9ee9-706540ab60cd), so also for removals work. That liability does not depend on an entry in the wage-debt database of art. 35/15. The contractor (outside a chain of subcontractors) or the intermediate contractor (within one) is liable for the wage that its direct subcontractor still owes, unless it holds a written declaration in which that subcontractor confirms that it does not and will not employ such nationals; despite the declaration it is liable from the moment it knows of such employment (art. 35/9; lk-91b199da-ebed-444f-9305-4f28f8c344ed). The main and intermediate contractors who know that an indirect subcontractor employs such nationals are liable from that moment (art. 35/10; lk-eee8de63-8b81-4e96-b771-ed0637bd804f), and so is the principal who knows it of its contractor or a later subcontractor, except a natural person who has the activities carried out solely for private purposes (art. 35/11; lk-58d808ed-ff63-462d-a0fd-f22b479706be).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15"]}],"timing":[{"text":"Entry into force: art. 151 of the Act of 15 May 2024, which inserts art. 35/6/7 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/7 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Section 1 of chapter VI/1 (general joint liability for wages, arts. 35/1 ff.) is in the archived Wage Protection Act (wage-protection-act-1965) and its definitions were read on 9 December 2026 (see the follow-up below); the derogation means construction rules should not be transposed to removals and vice versa.","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-09: the consolidated Wage Protection Act is archived as `wage-protection-act-1965` and was read now. Art. 35/6/7 reads as quoted, in section 1/2 on joint liability for removals work, with the Justel footnote 'Ingevoegd bij W 2024-05-15/19, art. 151 ... Inwerkingtreding : 01-07-2025'. Section 1 (arts. 35/1 ff.) defines activities as works or services designated by the King after unanimous advice of the joint committees, and defines principal, contractor and subcontractor; section 1/1 is a separate regime for the direct contractor in the construction sector. This confirms the claim. The 1 July 2025 date is the consolidator's footnote; the implementing royal decree was still not read. Claims unchanged.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/7 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e6","e2"],"note":"Art. 35/6/7 of the Wage Protection Act of 12 April 1965 was inserted by art. 151 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc

- inputSha256: `152253d380b870b02e2df0c45ed63d87df225574db77b9febd22ca44fc5b5739`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (cited), temporary-work-act-1987-recopy-2026-12/p-ca8de52067cd476553ffed1e (context), temporary-work-act-1987-recopy-2026-12/p-1aeb5583bec4e4a40371c13e (context), temporary-work-act-1987-recopy-2026-12/p-5375cf025f5b74b0a17111d1 (cited), temporary-work-act-1987-recopy-2026-12/p-3a607250f2490c6e0d10905e (context), nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (cited), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (context), nar-cao-108-temporary-work-coordinated/p-07745834d80db2585e6e447c (cited), nar-cao-108-temporary-work-coordinated/p-83e7bb4183404f362af8d978 (cited), nar-cao-108-temporary-work-coordinated/p-6059781f1cb375367acfefac (context), nar-cao-108-temporary-work-coordinated/p-bf774832422e915526fe33ab (context), nar-cao-108-temporary-work-coordinated/p-0bb63667885595a02d36714a (cited), nar-cao-108-temporary-work-coordinated/p-0f47bc3fc09a20bb78d27ca8 (context), nar-cao-108-temporary-work-coordinated/p-dd7cabfff44bb31ce61c24eb (context), nar-cao-108-temporary-work-coordinated/p-c4b58434123cc17c7bab6788 (context), nar-cao-108-temporary-work-coordinated/p-f9fa110eac293f01ec202c67 (cited), nar-cao-108-temporary-work-coordinated/p-5a58a8742ae155237802955a (cited), nar-cao-108-temporary-work-coordinated/p-6ae1f716bd9aa05acdf6ffac (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), pc124-agency-work-binding-2015-10-26/p-e699a9bfa05b207e91682a74 (cited), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc","kind":"definition","title":"Temporary Work Act art. 1: temporary work means replacing a permanent worker, a temporary increase in work, exceptional work or (via an agency) filling a vacancy for permanent hire; replacing workers suspended for economic reasons or bad weather is excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;"},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd"},{"id":"e13","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-724010f7078cfeb44b4529a0","quote":"De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning."},{"id":"e14","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"Inwerkingtreding : 30 augustus 1987"},{"id":"e15","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e16","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is."},{"id":"e17","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;"},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever\nwordt als uitzonderlijk werk beschouwd:"},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e20","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-83e7bb4183404f362af8d978","quote":"De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-\nkrachten worden verricht"},{"id":"e21","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0bb63667885595a02d36714a","quote":"De uitvoering van uitzonderlijke werkzaamheden is toegelaten, zonder voorafgaande instemming, in de diensten\nvan de Europese Commissie"},{"id":"e22","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"de duur van de uitvoering van die werken is beperkt tot ze-\nven dagen per kalenderjaar."},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de\nduur verlengd worden zonder een totale duur van 12 maanden te overschrijden.\nIn geval van verlenging moet de procedure opnieuw worden gevolgd."},{"id":"e24","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f9fa110eac293f01ec202c67","quote":"§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden."},{"id":"e25","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-5a58a8742ae155237802955a","quote":"De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd"},{"id":"e26","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0bb63667885595a02d36714a","quote":"de uitzendkracht kan zonder onderbreking niet langer dan zes maanden ter beschikking gesteld worden van\nde Europese Commissie"},{"id":"e27","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen"},{"id":"e28","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e29","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-e699a9bfa05b207e91682a74","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e30","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-\ngen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."}],"actor":{"text":"Employers hiring temporary workers directly and users of temporary agency workers (in construction, Joint Committee 124, only in the cases named in the exceptions).","evidenceIds":["e1","e2","e27"]},"action":{"text":"Temporary work is work under an employment contract to replace a permanent worker, meet a temporary increase in work or perform exceptional work (only the work on the list of § 4, see the conditions); agency work also qualifies when it aims at filling a vacancy with the intention that the user hires the agency worker permanently for that post. Art. 1 also lets artistic performances or works paid by wage for an occasional employer or user be temporary work (§ 6), and employment in a regionally recognised employment trajectory under an agency contract, after prior notice, for six months renewable by six (§ 7); § 5bis leaves the procedure, duration and numbers for the vacancy-filling reason to a generally binding National Labour Council agreement.","evidenceIds":["e1","e2","e10","e11","e12","e13","e16"]},"conditions":[{"text":"Replacing a permanent worker covers the temporary replacement of a worker whose contract is suspended, but not a suspension for lack of work for economic reasons or for bad weather; of a worker whose contract has ended; of a person with public-law status who does not or only partly exercises the function; and of a worker who reduced working time under art. 102 of the Recovery Act of 22 January 1985, where the change was not agreed for an indefinite time.","evidenceIds":["e3","e7","e8","e9"]},{"text":"A replacement temporary worker must belong to the same occupational category (only blue-collar or white-collar).","evidenceIds":["e4","e5"]},{"text":"Exceptional work is not any unusual job: it means only the work named in a generally binding collective agreement of the National Labour Council, or named by the King where the Act of 5 December 1968 on collective agreements and joint committees does not apply (§ 4). The list is in art. 6 of agreement no. 108: it covers only listed work outside the employer's ordinary activities, for at most three months, or for stocktaking and balance sheets at most seven days per calendar year, and subject to the longer durations for agency workers (lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6). For agency workers, art. 13 replaces the three months for short specialised assignments that require particular professional skill (art. 6, § 1, 5°) by six months, extendable to at most twelve months in total if the procedure is followed again; art. 14 adds work in certain training and guidance projects, for at most six months, extendable by a second period of six months (art. 16); and art. 18 has its own rules, including on duration, for the services of the European Commission.","evidenceIds":["e16","e18","e19","e20","e21","e22","e23","e24","e25","e26"]},{"text":"The procedure and the duration for replacing a worker whose contract has ended (by dismissal or otherwise), a temporary increase in work and strike or lock-out cases are set by a generally binding collective agreement of the National Labour Council.","evidenceIds":["e6","e17"]}],"exceptions":[{"text":"Construction (Joint Committee 124): the agreement of 4 December 2014, generally binding by the royal decree of 26 October 2015, allows agency work in only three cases: replacing a permanent manual worker who is unfit for work, a temporary increase in the volume of work, and filling a vacancy with a view to permanent hiring by the user (art. 3; lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5). It covers undertakings under that committee and their manual workers. Under it they cannot use agency workers for exceptional work or to replace a worker whose contract has ended; for the latter, agreement no. 108 also excludes agency work for PC 124 undertakings (art. 7, § 4).","evidenceIds":["e27","e28","e29","e30"]}],"timing":[{"text":"The Act entered into force on 30 August 1987; the archived consolidated text is updated to 1 June 2026.","evidenceIds":["e14","e15"]}],"limitations":["Read in the archived Dutch consolidation of the Act of 24 July 1987 (Justel, updated to 1 June 2026). Implementing royal decrees, including those for §§ 6 and 7, and case law were not read.","Agreement no. 108 is read in the National Labour Council's coordinated text (with no. 108/2 of 24 July 2018), not in the Gazette publication of the royal decree that makes it generally binding, which is not archived.","Rules of other instruments have their own records: the ban during temporary unemployment (lk-9d60611f-e0dc-492d-9e4f-2109e5797208) and after a collective dismissal (lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce) in PC 124; the PC 124 bar on workers dismissed in the previous 12 months (lk-58f62193-c9f4-47ed-8873-368de4650e07); the three cases in which PC 124 allows agency work (lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5); the ban on general sector prohibitions in art. 23 of the Act (lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f), whose effect on the three-case limit of PC 124 the texts read do not settle; and National Labour Council agreement no. 108 (lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-d159d78d-d242-44a5-999f-c713f03bc7b4, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e).","The Joint Committee 322 agreement of 10 December 2001 is archived only as a scan without a text layer, so its bearing on these rules is not recorded.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the definition of temporary work in art. 1 of the Act.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the definition of temporary work in art. 1 of the Act."}]}
```

## lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9

- inputSha256: `149beb25457afb16a08c84ccf6991f5fc3e9e0982262b75160ea4a430645591e`
- dependencyDigests: `{}`
- passages: rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-faq-invoice/p-15bee4ef2a912785b70b9baa (cited), rsz-withholding-faq-invoice/p-950a1d0cbbf0d17303d83c3b (cited), rsz-withholding-faq-invoice/p-07125259ff11e2a43ec71a65 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9","kind":"threshold","title":"Social-part limitation certificate from an invoice of EUR 7,143.00 (law: equal to or higher, VAT basis not stated; RSZ FAQ: above, excl. VAT); valid for twenty days after issue; none for RSVZ part","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"Het is mogelijk om een attest aan te vragen voor de beperking van de inhouding op factuur wanneer het factuurbedrag hoger is dan 7143 euro (excl. btw)."},{"id":"e2","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"Het attest moet worden aangevraagd door de onderneming waarvoor een inhouding zou moeten worden toegepast."},{"id":"e3","sourceId":"rsz-withholding-faq-invoice","passageId":"p-950a1d0cbbf0d17303d83c3b","quote":"De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;"},{"id":"e4","sourceId":"rsz-withholding-faq-invoice","passageId":"p-950a1d0cbbf0d17303d83c3b","quote":"Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap."},{"id":"e5","sourceId":"rsz-withholding-faq-invoice","passageId":"p-950a1d0cbbf0d17303d83c3b","quote":"De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen."},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e15","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"bedoelde attest is geldig gedurende twintig\ndagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid."},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest."},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."}],"actor":{"text":"The principal or contractor that must withhold (law: invites its co-contractor to present the certificate; pays) and the undertaking subject to withholding (requests and presents the certificate).","evidenceIds":["e2","e4","e6","e7"]},"action":{"text":"Law (art. 30bis § 4): where the payer establishes from RSZ's public database that it must withhold on its co-contractor's invoices and the invoice amount reaches the threshold, it invites the co-contractor to present a certificate stating the amount of the debt; if the co-contractor confirms that the debts exceed the withholdings to be made, or does not present the certificate within the month after the request, the payer withholds 35% of the invoice amount and pays it to RSZ. RSZ guidance: the withheld undertaking may request the certificate online and give it to the principal, who at payment pays the amount stated on the certificate with the structured communication. By law this holds only for a certificate that is still valid (see the timing) and only where the certified debt is lower than the 35% withholding; if the debt is higher, the payer withholds the 35%.","evidenceIds":["e2","e3","e4","e6","e7","e8","e10","e15","e17","e18"]},"conditions":[{"text":"Law in force (default): invoice amount 'hoger dan of gelijk aan 7 143,00 euro', i.e. EUR 7,143.00 or more; the law states no VAT basis. RSZ FAQ reading: invoice amount above EUR 7,143 excluding VAT. Both readings are recorded in register Q-e694eb3e conflict 25 (company value if built; the law's value is the default, the guidance does not set it).","evidenceIds":["e1","e7"]}],"exceptions":[{"text":"No limitation certificate exists for the withholding for self-employed social debts (RSVZ part): art. 15/1 § 6 of royal decree no. 38 requires the payer to withhold 15% of the amount owed excl. VAT at each payment to a payee listed as having social debts, and the archived art. 15/1 (§§ 1 to 8) has no certificate limiting it, unlike art. 30bis § 4 (law); the RSZ FAQ says the same (guidance).","evidenceIds":["e11","e5"]}],"timing":[{"text":"If the co-contractor does not present the certificate within the month after the request, 35% of the invoice amount is withheld (law).","evidenceIds":["e8"]},{"text":"The certificate is valid for twenty days after its issue by RSZ (law: art. 23, second paragraph, of the royal decree of 27 December 2007; see lk-b2ea0eab-9db5-4de0-819a-5509c7a7b4c9) and shows the debt on the day it was drawn up. An older certificate, for example one received for an earlier progress invoice, is no longer valid: a new one is needed before the payer withholds less than 35% on the basis of a certificate.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"Law: EUR 7,143.00 or more, VAT basis not stated; the King may adjust the amount. RSZ FAQ: more than EUR 7,143 excl. VAT (conflict 25).","evidenceIds":["e1","e7","e9"]},{"text":"35% of the invoice amount where the co-contractor confirms higher debts or presents no certificate within the month (law). The basic rule of art. 30bis § 4 sets the withholding at 35% of the amount owed excluding VAT, limited where applicable to the debts at the moment of payment; the sentence on the missing certificate says 'van het factuurbedrag' without naming the VAT basis.","evidenceIds":["e8","e17","e18"]},{"text":"Certificate validity: twenty days after issue (law).","evidenceIds":["e15"]}],"limitations":["The RSZ FAQ cited is guidance (INSTRUCTION), not legislation; the parts marked as law rest on the archived legal texts. Verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","The law says 'hoger dan of gelijk aan 7 143,00 euro' without stating VAT treatment, while this FAQ says strictly above and excl. VAT; register Q-e694eb3e conflict 25 records both readings, with the law as the default and the company's value if built (see the LR5 note below).","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: the condition and quantity no longer state the RSZ FAQ boundary ('hoger dan 7143 euro (excl. btw)') as the rule. The law in force, art. 30bis § 4 of the Act of 27 June 1969 (e7), reads 'hoger dan of gelijk aan 7 143,00 euro' and states no VAT basis; it is the default under D-047877e9 and both readings are shown (Q-e694eb3e conflict 25). Added the law's flow: the payer, having established from RSZ's database that it must withhold, invites the co-contractor to present the certificate, and withholds 35% of the invoice if higher debts are confirmed or no certificate comes within the month (e6, e8, e10). The earlier note asking to resolve the difference is answered by conflict 25: the company sets the value if built.","LR5 improvement 2026-12-11: the stale 'resolve before any rule' note now points to Q-e694eb3e conflict 25, which answers it. The RSVZ exception now cites the law, art. 15/1 § 6 of royal decree no. 38 (e11), instead of the RSZ FAQ alone; the archived art. 15/1 (§§ 1 to 8) contains no limitation certificate. Register row 25 cites only Recovery Code art. 55 for the law side; adding art. 30bis § 4 there is for the register owner."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e14","e12","e13"],"note":"Start of art. 15/1 of royal decree no. 38, the latest quoted part of the law. The EUR 7,143 rule in art. 30bis § 4 is older; the archive shows no amendment marker on its quoted parts. The change of art. 15/1 on 11 June 2026 (marker 2) does not touch the quoted words of § 6: there it changes only the reference to the public database."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-f7cb73bd-ec84-418a-a547-8644c449450b

- inputSha256: `16591a00b6c25686871ff888e5e9c2c2fce0cdfc63c80d7a7bcdac8a05860129`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-35f4577aaa34a59e285a205a (context), social-security-act-1969/p-e1d9374d5a02c4b78b0c6158 (cited), social-security-act-1969/p-9552b0ce95cba5d65e815e13 (context), social-security-act-1969/p-e096c8a52d5fcff323f2512e (context), social-security-act-1969/p-3c5c5833047c2bd64037e613 (cited), social-security-act-1969/p-26ab3a3846c44105ffb6ac15 (context), diverse-provisions-act-2006-12-27-i/p-022a71a9ae66243a51817903 (context), diverse-provisions-act-2006-12-27-i/p-7b1f9f7532d29021c7ae03f4 (cited), diverse-provisions-act-2006-12-27-i/p-d758b11430c48f530580e00f (context), diverse-provisions-act-2006-12-27-i/p-3863b8e77ee87a8dd6ca1923 (context), diverse-provisions-act-2006-12-27-i/p-4ca6f3c8fc231447d99fd2db (cited), diverse-provisions-act-2006-12-27-i/p-c5e76c5dde559ae9d0682eb5 (context), diverse-provisions-act-2006-12-27-i/p-b9dbfaa471fac78ec55b0c5a (context), diverse-provisions-act-2006-12-27-i/p-fd96f6d78e6407f736ee1f73 (cited), diverse-provisions-act-2006-12-27-i/p-8af47ee58cfb8d5f40eae945 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7cb73bd-ec84-418a-a547-8644c449450b","kind":"prohibition","title":"Employer may not recover from the employee contributions it failed to withhold in time, and must make good the employee's loss (art. 26), except for a former worker with a supplement to unemployment benefit who did not report the end of resumed work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-e1d9374d5a02c4b78b0c6158","quote":"De werkgever mag op de werknemer niet de werknemersbijdrage verhalen, waarvan hij de inhoudingen te gepasten tijde zou nagelaten hebben te verrichten."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-e1d9374d5a02c4b78b0c6158","quote":"De werkgever is verplicht het nadeel te herstellen dat de werknemer heeft geleden ingevolge de nalatigheid of de vertraging bij de overdracht van de bijdragen."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-3c5c5833047c2bd64037e613","quote":"Inwerkingtreding : 1 januari 1970"},{"id":"e4","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-7b1f9f7532d29021c7ae03f4","quote":"deelt de begunstigde van de aanvullende vergoeding, bedoeld in artikel 114, 2° en 3°, a), aan de debiteur van deze laatste de periodes van hervatting van het werk en het einde van deze mede."},{"id":"e5","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-7b1f9f7532d29021c7ae03f4","quote":"kan de werkgever, indien hij niet op de hoogte is gebracht van de stopzetting van de werkhervatting van zijn gewezen werknemer, bij deze laatste de persoonlijke bijdragen recupereren, indien deze niet werden ingehouden."},{"id":"e6","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-4ca6f3c8fc231447d99fd2db","quote":"wordt een sociale zekerheidsinhouding ingesteld die overeenstemt met 6,5 % van het totaal van de sociale uitkering en de aanvullende vergoeding, ten laste van de rechthebbende op de aanvullende vergoeding."},{"id":"e7","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-fd96f6d78e6407f736ee1f73","quote":"a) de uitkeringen in geval van volledige werkloosheid, bedoeld in artikelen 100 tot 105 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"May not recover from the employee an employee contribution it failed to withhold at the proper time, subject to the exception below.","evidenceIds":["e1"]},"conditions":[{"text":"The employer must repair the loss the employee suffers through negligence or delay in transferring contributions.","evidenceIds":["e2"]}],"exceptions":[{"text":"Former worker who receives a supplement to unemployment benefit (Act of 27 December 2006 (I), art. 144/2): the recipient of a company supplement under unemployment with company supplement, or of another employer supplement to full unemployment benefit (art. 114, 2° and 3°, a)), must report periods of resumed work and their end to the payer of the supplement. If the employer was not told that the former worker's resumed work had ended, it may recover from that person the personal contributions that were not withheld (the social-security withholding of art. 126, § 1). The provision applies \"without prejudice to\" art. 26 and names only the employer; it does not mention a fund that pays the supplement in the employer's place.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1970-01-01","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-documents-royal-decree-1980 p-92b5dde5909ff784005bffa3 (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67, lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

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

### work-transparency-directive-transposition-act-2022-10-07 p-487e63eac97e3561e24b007c (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 3. Dit hoofdstuk is van toepassing op de werknemers en de werkgevers.
Voor de toepassing van dit hoofdstuk worden gelijkgesteld:
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, tegen loon arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers: de personen die onder 1° bedoelde personen tewerkstellen.
```

### work-transparency-directive-transposition-act-2022-10-07 p-65caf04299de8efc26644828 (cited by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 4. § 1. De werkgever geeft aan zijn werknemer in een of meerdere documenten informatie over de belangrijkste aspecten van hun arbeidsrelatie zoals bepaald in dit hoofdstuk. De werkgever bewaart het bewijs van overdracht of ontvangst van deze informatie.
Deze informatie wordt op schriftelijke wijze verstrekt en overgedragen, of op elektronische wijze mits de informatie toegankelijk is voor de werknemer en kan worden opgeslagen en afgedrukt.
Onverminderd de wettelijke of reglementaire bepalingen die de vorm en inhoud van een arbeidsovereenkomst regelen, wordt deze informatie uiterlijk de eerste dag van tewerkstelling aan de werknemer gegeven, voor zover de bedoelde informatie nog niet eerder is verstrekt volgens de voorwaarden bepaald in het tweede lid.
Onverminderd de wettelijke of reglementaire bepalingen die de vorm en inhoud van een arbeidsovereenkomst regelen, kan het document, bedoeld in het eerste lid, in voorkomend geval de schriftelijke of elektronische arbeidsovereenkomst zijn die wordt gesloten tussen de werkgever en de werknemer, indien de werkgever hiervoor kiest.
§ 2. De informatie bedoeld in paragraaf 1 omvat ten minste de volgende elementen:
1° de identiteit van de partijen bij de arbeidsrelatie;
2° de plaats van het werk;
3° de functie die de werknemer hoofdzakelijk uitoefent bij de werkgever, evenals de titel, rang, hoedanigheid of categorie van de arbeid van de werknemer en, indien deze elementen niet volstaan om zijn loon- en arbeidsvoorwaarden te bepalen, ook de beknopte kenmerken of omschrijving van de arbeid;
4° de aanvangsdatum van de arbeidsrelatie;
5° indien het een arbeidsrelatie met een bepaalde duur betreft, de einddatum of de verwachte duur ervan;
6° het loon, met inbegrip van het aanvangsbedrag, de overige bestanddelen, indien van toepassing, afzonderlijk vermeld, de extralegale voordelen inzake sociale zekerheid die de werkgever aanbiedt en waarop de werknemer recht heeft, en de betalingswijze en de frequentie van de betalingen van het loon waarop de werknemer recht heeft, of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die deze punten regelen;
7° de duur en de nadere regels betreffende de proeftijd, indien van toepassing;
8° indien de werknemer is tewerkgesteld op basis van een vast uurrooster:
a) de aanvang en het einde van zijn gewone arbeidsdag, het tijdstip en de duur van zijn rusttijden en de dagen van regelmatige onderbreking van zijn arbeid of de verwijzing naar het toepasselijk uurrooster in het arbeidsreglement;
b) de regelingen in verband met het presteren van overuren en meeruren, het loon daarvoor en de andere rechten die verbonden zijn met het presteren van deze uren, of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die deze punten regelen;
c) in voorkomend geval de regelingen in verband met dienstwisselingen of de verwijzing naar deze regelingen in het arbeidsreglement;
d) in voorkomend geval het begin van de cyclus;
9° indien de werknemer is tewerkgesteld op basis van een variabel uurrooster:
a) het beginsel dat het uurrooster variabel is en het aantal uren van de arbeidsregeling;
b) de regelingen in verband met het presteren van overuren en meeruren, het loon daarvoor en de andere rechten die verbonden zijn met het presteren van deze uren;
```

### work-transparency-directive-transposition-act-2022-10-07 p-57f9307ac04978e7235c58e3 (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
c) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld en de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld of de verwijzing naar het arbeidsreglement hiervoor;
d) de wijze waarop en de termijn waarbinnen de werknemer door middel van een bericht in kennis wordt gesteld van zijn werkrooster of de verwijzing naar het arbeidsreglement hiervoor.
Voor de toepassing van het eerste lid, 2°, indien het werk niet op een vaste plaats of hoofdzakelijk op een vaste plaats wordt verricht, de vermelding dat de werknemer zijn arbeid op verschillende plaatsen verricht of vrij is zijn werkplek te bepalen, informatie over eventuele regelingen inzake reizen tussen de verschillende werkplekken of de verwijzing naar het arbeidsreglement hiervoor, evenals de zetel, of in voorkomend geval, de woonplaats van de werkgever.
```

### work-transparency-directive-transposition-act-2022-10-07 p-641b6b03a0f4d1931dd1774e (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 6. Wanneer de werknemer in een ander land langer dan vier opeenvolgende weken moet werken, moet de werkgever in elk geval voor het vertrek van de werknemer naar het buitenland het document of de documenten bedoeld in de artikelen 4 en 5 aan de werknemer bezorgen en de informatie in dit document of deze documenten aanvullen met de volgende elementen:
1° het land of de landen waar het werk in het buitenland moet worden verricht en de verwachte duur ervan;
2° de munteenheid waarin het loon wordt uitbetaald;
3° in voorkomend geval, de voordelen in geld of in natura die aan de werkopdrachten verbonden zijn;
4° informatie over de vraag of de terugkeer van de werknemer geregeld is, en zo ja, de wijze waarop de terugkeer geregeld is.
Indien de werknemer wordt gedetacheerd naar een EU-lidstaat in de zin van artikel 2 van de Richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, moet de werkgever voor het vertrek van de werknemer naar het buitenland de informatie in het document of de documenten bedoeld in het eerste lid aanvullen met de volgende elementen:
1° het loon waarop de werknemer recht heeft volgens het toepasselijke geldende recht van de ontvangende lidstaat of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die dit regelen;
2° in voorkomend geval, alle toeslagen in verband met de detachering en alle regelingen voor de vergoeding van reis-, verblijf- en maaltijdkosten;
3° de link naar de door de ontvangende lidstaat uit hoofde van artikel 5, lid 2, van Richtlijn 2014/67/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake de handhaving van Richtlijn 96/71/EG betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot wijziging van Verordening (EU) nr. 1024/2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt ("de IMI-verordening") ontwikkelde enige officiële nationale website.
```

### work-transparency-directive-transposition-act-2022-10-07 p-27f76bbd45ce525a88e40db6 (cited by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 7. Elke wijziging in de aspecten van de arbeidsrelatie die vermeld zijn in het document of de documenten bedoeld in de artikelen 4 tot 6 moet zo snel mogelijk door de werkgever aan de werknemer worden verstrekt in de vorm van een wijziging van het betrokken document en dit uiterlijk op de dag waarop de wijziging van kracht wordt.
Het eerste lid is niet van toepassing indien de wijziging van de aspecten van de arbeidsrelatie het gevolg is van de loutere wijziging van de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten waarnaar wordt verwezen in het betrokken document.
Afdeling 2. - Wijzigingsbepalingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-9f47cbc86d6c5c43ba28a887 (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 8. In artikel 3ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 3 juni 2007, wordt paragraaf 1 vervangen als volgt:
" § 1. In het kader van de individuele arbeidsrelatie tussen de werkgever en werknemer kunnen de documenten bedoeld in artikel 21 van deze wet elektronisch worden verstuurd en opgeslagen.".
```

### work-transparency-directive-transposition-act-2022-10-07 p-51f4c5cacf85efa13a070620 (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 46. In boek 1, hoofdstuk 7, afdeling 6, van hetzelfde Wetboek, wordt een artikel 203/1 ingevoegd, luidende:
"Art. 203/1. De wijzigingen van het arbeidsreglement
Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 8 april 1965 tot instelling van de arbeidsreglementen, in geval van wijziging van het arbeidsreglement de door de wet voorziene procedure voor het opstellen of het wijzigen van het reglement niet nageleefd heeft of geen afschrift van dit gewijzigde reglement aan de werknemer gegeven heeft.".
Hoofdstuk VII. - Overgangsbepalingen en inwerkingtreding
```

### work-transparency-directive-transposition-act-2022-10-07 p-8962ebd4a678fda9be6a8c55 (cited by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Art. 47. De bepalingen van hoofdstuk 2 zijn slechts van toepassing op de arbeidsrelaties die worden aangegaan vanaf de datum van inwerkingtreding van deze wet.
Wat betreft de arbeidsrelaties die al bestonden op de datum van inwerkingtreding van deze wet, bezorgt de werkgever de documenten en de informatie bedoeld in hoofdstuk 2 aan de werknemer binnen de termijn voorzien door voormeld hoofdstuk, wanneer de werknemer er uitdrukkelijk om verzoekt. Voor de toepassing van dit lid, vangt deze termijn aan op de dag van het verzoek van de werknemer.
```

### work-transparency-directive-transposition-act-2022-10-07 p-a21c27dd65474446768b1376 (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 55 2811/ (2021/2022): 001: Wetsontwerp. 002: Amendement. 003: Verslag van de eerste lezing. 004: Artikelen aangenomen in eerste lezing. 005: Amendementen. 006: Verslag van de tweede lezing. 007: Tekst aangenomen in tweede lezing. 008: Amendement. 009: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 29 september 2022
```

### work-transparency-directive-transposition-act-2022-10-07 p-0ce63d34d81bea3502263cf9 (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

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
Dossiernummer : 2022100709
Naar boven
Naar boven
```

### work-transparency-directive-transposition-act-2022-10-07 p-f0c47c85993cca91ca12cc36 (cited by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Titel
2022206298
7 OKTOBER 2022. - Wet houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 oktober 2022
Nummer: 2022206298
bladzijde: 79155
Dossiernummer: 2022-10-07/09
Inwerkingtreding : 10 november 2022
Deze tekst heeft de volgende teksten gewijzigd:
1989021231 1965040816 1987012597 1978070303 2015205102 2010A09589
```

### work-transparency-directive-transposition-act-2022-10-07 p-c6e2909bca0ed78178c0a625 (context by lk-01eeb078-a384-4b05-b058-91b4961e1e67)

```text
Inhoudstafel
Hoofdstuk I. - Inleidende bepalingen
```

### rsz-withholding-overview p-50b3ddc74eb1764916032b11 (context by lk-08fab884-fb5a-4549-81c3-2440e1767fe0)

```text
Luiken voor inhouding op factuur
Sociaal luik: Inhouding op factuur voor sociale schulden
Het sociale luik behelst de beslissingen inzake inhouding op factuur voor de sociale schulden ten aanzien van de RSZ en de Fondsen (PDOK/FBZB) voor ondernemingen die onder het toepassingsgebied van art. 30bis/ter van de Wet van 27/06/1969 vallen, en de beslissingen inzake sociale schulden die door het RSVZ worden meegedeeld in het kader van het statuut der zelfstandigen (Koninklijk Besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen) Nieuw venster
Fiscaal luik: Inhouding op factuur voor fiscale schulden
Het fiscale luik behelst de beslissingen inzake inhouding op factuur voor de fiscale schulden geregistreerd bij de FOD Financiën voor ondernemingen die onder het toepassingsgebied vallen. Voor meer informatie, zie de website van de FOD Financiën Nieuw venster.
```

### rsz-withholding-overview p-0ee4bffe381d021be804e4ae (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0)

```text
Factoren die kunnen leiden tot sociale schuld
In de volgende gevallen is er sprake van sociale schulden en is een onderneming onderworpen aan de verplichting tot inhouding op factuur.
Ten aanzien van de Rijksdienst voor Sociale Zekerheid (RSZ)
De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het voorlaatste afgelopen kwartaal; en/of
De onderneming is de RSZ een bedrag van meer dan 2.500 euro verschuldigd in de vorm van bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten; en/of
De werkgever valt onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124) en heeft de voorschotten voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit van 28 november 1969 niet correct betaald; en/of
De onderneming (al dan niet geïdentificeerd bij de RSZ als werkgever) is hoofdelijk aansprakelijk gesteld, in toepassing van §3 en 4 van artikel 30bis of §2 en 4 van artikel 30ter, en heeft de gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende ingebrekestelling.
Ten aanzien van de Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels (PDOK)
De onderneming valt onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC 124), maar niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot en met het voorlaatste vervallen kwartaal zijn in het bezit van het PDOK; en/of
De onderneming is meer dan € 70,00 aan bijdragen verschuldigd in het stelsel van weerverlet- en getrouwheidszegels; en/of
De buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt wat betreft de betaling van een bijdrage voor weerverlet– en de getrouwheidszegels.
Ten aanzien van het Fonds voor bestaanszekerheid van de bewaking (FBZB)
De onderneming valt onder de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten (PC 317), maar niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot en met het voorlaatste vervallen kwartaal zijn in het bezit van het FBZB; en/of
De onderneming is meer dan 900 euro aan bijdragen verschuldigd aan het FBZB.
Ten aanzien van het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen (RSVZ)
Schulden van ondernemingen binnen de sector ‘werken in onroerende staat’ in het kader van het sociaal statuut der zelfstandigen:
De nog verschuldigde sociale bijdragen en bijkomende kosten, alsook administratieve boetes opgelegd door het RSVZ zoals bedoeld in het Koninklijk Besluit nr.38 van 27 juli 1967 die het sociaal statuut van de zelfstandige vastlegt; en/of
De nog verschuldigde bedragen gevorderd in het kader van hoofdelijke aansprakelijkheid (een rechtspersoon is samen met hun vennoten of mandatarissen hoofdelijk aansprakelijk voor het betalen van de bijdragen en de administratieve boetes die deze laatsten verschuldigd zijn; hetzelfde geldt voor zelfstandigen voor het betalen van de bijdragen en administratieve boetes die hun helpers verschuldigd zijn); en/of
De nog verschuldigde jaarlijkse forfaitaire bijdrage en bijkomende kosten.
De bovengenoemde criteria zijn van toepassing op ondernemingen
```

### rsz-withholding-overview p-1110af1bbcfa3b670675303f (context by lk-08fab884-fb5a-4549-81c3-2440e1767fe0)

```text
die als actief werkgever geïdentificeerd zijn bij de Rijksdienst voor Sociale Zekerheid, of
van wie de identificatie niet meer dan 2 jaar geleden geschrapt werd, of
die niet als actief werkgever zijn geïdentificeerd bij de RSZ, maar over een ondernemingsnummer beschikken en onderworpen zijn aan de inhoudingsplicht omdat ze schulden hebben in verband met hoofdelijke aansprakelijkheid, of
die buitenlandse ondernemingen uit de bouwsector en bekend bij de Patronale Dienst voor organisatie en Controle van de Bestaanszekerheid (PDOK) zijn, of
die onder het sociale statuut der zelfstandigen vallen.
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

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

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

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

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9; excerpt; retrieve the complete passage with source.passages)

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
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aa
[... 24 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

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

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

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

### social-security-act-1969 p-1cb965b4c927929995ec5798 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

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

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-08fab884-fb5a-4549-81c3-2440e1767fe0)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0)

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

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (context by lk-08fab884-fb5a-4549-81c3-2440e1767fe0)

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

### social-documents-royal-decree-1980 p-388e6db5c1e7c363f5c8f432 (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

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

### social-documents-royal-decree-1980 p-340cfeac7f1cf70fba35bcbd (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 3. <KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003> § 1. De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten krachtens het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moet enkel een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 2. De werkgever die geen onmiddellijke aangifte van tewerkstelling moet verrichten krachtens voornoemd koninklijk besluit van 5 november 2002 moet, voor alle werknemers die uitgesloten worden uit het toepassingsgebied van hetzelfde besluit, één enkel algemeen personeelsregister bedoeld in onderafdeling 1 van hoofdstuk II en eveneens een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 3. De werkgever moet per jaar voor iedere werknemer een individuele rekening bijhouden.
```

### social-documents-royal-decree-1980 p-8631a1a65a67b0d5fd88dff9 (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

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

### social-documents-royal-decree-1980 p-c6bd5646771da688815732d0 (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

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

### social-documents-royal-decree-1980 p-8bd00c99e7c3224928aa26aa (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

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

### social-documents-royal-decree-1980 p-c0bdcd2d89b2875967968ffe (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Inhoudstafel
HOOFDSTUK I. - INLEIDENDE BEPALINGEN.
```

### social-documents-royal-decree-5-1978 p-c847b606b0b0e2a774767360 (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Tekst
Hoofdstuk I_ Toepassingsgebied.
```

### social-documents-royal-decree-5-1978 p-4895e13181969609dff5a391 (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Artikel 1.Dit besluit is van toepassing op de werkgevers en op de werknemers, alsmede op de personen bepaald door de Koning in uitvoering van artikel 4, § 2.
Voor de toepassing van dit besluit worden gelijkgesteld met:
1° werknemers: a) de personen die, anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [3 , behoudens de personen die worden tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969]3;
b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheidswetgeving van de werknemers;
c) de leerlingen.
2° werkgevers: de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de sociale zekerheidswetgeving.
----------
(1)<W 2018-07-18/03, art. 35, 018; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 51, 021; Inwerkingtreding : 01-01-2021>
(3)<W 2022-03-17/11, art. 10, 022; Inwerkingtreding : 01-01-2022>
```

### social-documents-royal-decree-5-1978 p-99dc3c419a78aaf744b81134 (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 2. De personen die de hoedanigheid van werkgever in de zin van artikel 1 hebben gehad, blijven onderworpen aan de hen betreffende bepalingen van dit besluit.
```

### social-documents-royal-decree-5-1978 p-2721b2268f7c34ea0c131f7d (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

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

### social-documents-royal-decree-5-1978 p-8e68d695bc29f708a419597f (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 6ter.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgisch grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van dit artikel tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.]1
----------
(1)<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>
```

### social-documents-royal-decree-5-1978 p-b04323817756abfdd55d3f4b (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007> De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit.
[1 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-c99ccdd889dd94338146e3a0 (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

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

### social-documents-royal-decree-5-1978 p-d7a296d10f012ecd0391c386 (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 6sexies.[1 § 1. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van één jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies, eerste lid, 1° en 2°, op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek.
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 4, § 1, bedoelde individuele rekening op te stellen en bij te houden.]1
[2 § 3. Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022>
```

### posting-act-royal-decree-2007-04-01 p-c7e51e78cd15db92dabe4ac7 (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Tekst
```

### posting-act-royal-decree-2007-04-01 p-c0aab8adae346513a98dcd85 (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Artikel 1.[1 De duur van de periode bedoeld in artikel 8, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, in de artikelen 6quater en 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, en in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden.]1
----------
(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-eec3902923ef946b7f38556f (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 2.[1 De werkgevers bedoeld in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en in artikel 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, zijn vrijgesteld van het bezorgen van de vergelijkbare documenten en vertalingen bedoeld in deze artikelen voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.
De werkgevers bedoeld in artikel 7/1, § 3, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, zijn vrijgesteld, gedurende een periode van één jaar, van het bezorgen van de documenten bedoeld in artikel 7/1, §§ 1 en 2, voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.]1
----------
(1)<KB 2017-12-05/05, art. 5, 002; Inwerkingtreding : 01-02-2018>
```

### social-documents-royal-decree-5-1978 p-ba0f2772ec9c9232b3a3ee76 (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-4eba4fa6ee3364e37106d347 (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 6octies. [1 De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>
Hoofdstuk III. _ Toezicht.
```

### social-documents-royal-decree-5-1978 p-509c0bca5ea367f578f531a9 (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 7. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 7, 015; Inwerkingtreding : 01-07-2011>
```

### social-documents-royal-decree-1980 p-7df673acc769cc725fb83bae (context by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 18. De werkgever moet de individuele rekeningen bijhouden ofwel:
1° op het adres waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
2° op één van de plaatsen van het werk;
3° in zijn woonplaats of op de maatschappelijke zetel indien deze in België gevestigd zijn; bij gebreke hiervan, in de in België gelegen woonplaats van een natuurlijk persoon die, als lasthebber of aangestelde van de werkgever, de individuele rekeningen bijhoudt;
4° op de zetel van het erkend sociaal secretariaat van werkgevers waarbij hij aangesloten is.
De werkgever die de individuele rekeningen op één van de in het eerste lid, 2°, 3° of 4° bedoelde plaatsen zal bijhouden of zal doen bijhouden, brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de inspectie van de sociale wetten van het Ministerie van Tewerkstelling en Arbeid in wiens district de individuele rekeningen zullen bijgehouden worden.
```

### social-documents-royal-decree-1980 p-2ec3415978652db79d9a1eee (cited by lk-1ba9b1d1-0894-4db8-9ed8-f7f1342090a5)

```text
Art. 19. § 1. De werkgever moet op de individuele rekening de gegevens niet vermelden bedoeld in:
1° artikel 16, § 1, indien zij vermeld zijn in de afrekening bedoeld in artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
2° artikel 16, § 1, 5°, d, op voorwaarde dat hij andere, per uitbetalingsperiode samengevoegde documenten bijhoudt waarin alle gegevens vermeld zijn die voor de berekening van de verhoging van het loon nodig zijn;
3° artikel 16, § 1, 2°, 3°, 4° en 5°, d, op voorwaarde dat hij, per werknemer, een tabel bijhoudt waarin hij elke dag het aantal arbeidsuren vermeldt of de reden van afwezigheid van de werknemer;
4° artikel 16, § 1, 5°, wat de werknemers betreft die worden betaald met commissielonen, aandelen in de winst, per stuk of per prestatie, op voorwaarde dat hij een document bijhoudt waarin alle gegevens voorkomen die voor de berekening van die prestaties nodig zijn, en op voorwaarde dat voor een handelsvertegenwoordiger bedoeld in artikel 4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, deze gegevens overeenstemmen met de vermeldingen die voorkomen op de staten en documenten bedoeld in artikel 97 van voormelde wet van 3 juli 1978.
§ 2. De werkgever kan de bepalingen van § 1 slechts inroepen indien hij een afschrift van het document bedoeld in § 1, 1° of het document bedoeld in § 1, 2°, 3° of 4° bijhoudt en bewaart samen met de individuele rekeningen, overeenkomstig de bepalingen van toepassing op het bijhouden en bewaren van de individuele rekeningen en dat afschrift of dat document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit.
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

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

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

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

### social-security-act-1969 p-b6ff24808159ae86777dbf21 (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

```text
17) teelt van andere meerjarige gewassen;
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
```

### social-security-act-1969 p-8899f3390ee9a107ba7d658a (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

```text
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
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
```

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (context by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3; excerpt; retrieve the complete passage with source.passages)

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

### rsz-catena-chain-declaration-faq p-b6db50a680cb8d09b84670a7 (context by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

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

### rsz-catena-chain-declaration-faq p-d82cab9b44277444b636d4dc (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

```text
Moeten werken in opdracht van een natuurlijke persoon voor privédoeleinden gemeld worden?
Ja. Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren. De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969, d.w.z. hij moet geen inhoudingen toepassen t.a.v. zijn aannemer.
Moeten werken uitgevoerd in opdracht van een Belgische onderneming zonder ondernemingsnummer aangegeven worden?
Ja. Werken in opdracht van een Belgische onderneming zonder Belgisch ondernemingsnummer moeten ook aangegeven worden door de aannemer. Deze aannemer moet de gegevens van de onderneming manueel invoeren.
Moeten onderaannemers zonder personeel gemeld worden?
Ja. Als de onderaannemer werken uitvoert die onder het toepassingsgebied vallen, dan maakt het niet uit of hij al dan niet personeel tewerkstelt dat onderworpen is aan de sociale zekerheid.
```

### rsz-catena-chain-declaration-faq p-1955a1c739da6f80118266e8 (context by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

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

### social-security-act-1969 p-932230bae82cddc3a1f7442d (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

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

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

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

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a)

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

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a)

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

### royal-decree-2007-12-27 p-51f7cd8e1176127c7ea6cd78 (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a)

```text
Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de aannemers de aanvragen tot registratie
rechtstreeks bij de bevoegde registratiecommissie of bij de centrale registratiecommissie indienen tot en met de
laatste dag van het trimester binnen hetwelk het in die bepaling vermelde centraal informaticaplatform
operationeel is geworden.
```

### royal-decree-2001-01-25 p-fb79ae6eddbc42fb278404ff (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar
werken door één of meerdere aannemers worden uitgevoerd.
Onderafdeling II. - Voorafgaande kennisgeving.
```

### royal-decree-2001-01-25 p-b8ea87726c4f20cd0f5d49b5 (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de
bouwplaats, wat betreft :
1° elke tijdelijke of mobiele bouwplaats waar één of meer werkzaamheden, opgesomd in artikel 26, § 1,
uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt.
2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze
bedoeld in artikel 26, § 2.
Op tijdelijke of mobiele bouwplaatsen waar meerdere bouwdirecties belast met de uitvoering actief zijn, valt de in
het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats
uitvoert.
```

### royal-decree-2001-01-25 p-ebbae33986fe27251a586b60 (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken
op de bouwplaats gedaan aan de met het toezicht inzake arbeidsveiligheid belaste ambtenaar en bevat ten
minste de in de bijlage II van dit besluit opgesomde gegevens.
Een kopie van de voorafgaande kennisgeving moet zichtbaar op de bouwplaats op een voor het personeel
gemakkelijk toegankelijke plaats, worden aangeplakt ten minste tien kalenderdagen vóór het begin van de
werken.
```

### royal-decree-2001-01-25 p-54e4f87b862630a24c939b9b (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de
opdracht en de datum van de effectieve aanvang der werken niet toelaat om de kennisgeving binnen de door
```

### royal-decree-2001-01-25 p-b06044e98c13158106d3f079 (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
artikel 46 voorziene termijn te doen, wordt de voorafgaande kennisgeving vervangen door een mededeling aan
de met het toezicht inzake arbeidsveiligheid belaste ambtenaar, gedaan ten laatste de dag zelf van het begin van
de werken bij wijze van een geschikt middel.
Een kopie van de mededeling moet zichtbaar op de bouwplaats worden aangeplakt op een voor het personeel
gemakkelijk toegankelijke plaats, ten laatste de dag zelf van het begin van de werken.
De gegevens vervat in deze mededeling zijn dezelfde als deze van de bijlage II van dit besluit.
Onderafdeling III. - De overdracht, de terbeschikkingstelling en de opvraging van het postinterventiedossier.
```

### royal-decree-2001-01-25 p-396facc136866264919b5af9 (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. 48. Teneinde de nieuwe eigenaar inzonderheid toe te laten zijn toekomstige verplichtingen als
opdrachtgever van eventuele latere werken aan het bouwwerk uit te oefenen, overhandigt de persoon of
overhandigen de personen, die, bij elke gehele of gedeeltelijke overdracht van het bouwwerk, het bouwwerk
afstaan of overdragen, het postinterventiedossier aan de nieuwe eigenaar.
Deze overhandiging wordt in de akte die de overdracht bevestigt, opgetekend.
(In de gevallen van een overdracht van een bouwwerk of een deel ervan op het ogenblik dat de tijdelijke of
mobiele bouwplaats voor dit bouwwerk nog niet beëindigd is, wordt in de akte die de overdracht bevestigt,
vermeld dat de persoon die het bouwwerk afstaat of overdraagt, zich ertoe verbindt het postinterventiedossier
aan de nieuwe eigenaar te overhandigen, zodra de voorlopige oplevering, of bij ontstentenis, de oplevering van
het bouwwerk heeft plaats gehad.) <KB 2006-03-22/45, art. 5, 006; Inwerkingtreding : 22-04-2006>
Tevens houdt elke eigenaar van het geheel of een gedeelte van het bouwwerk een exemplaar van het
postinterventiedossier ter beschikking van elke persoon die hierin als opdrachtgever van latere werken aan het
bouwwerk mag optreden, inzonderheid, een huurder.
```

### welfare-act-1996 p-3ab1e924d89b64a881e5081a (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. 6bis. <Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005> Elke werkgever is verplicht om voor in zijn bedrijf verrichte sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, een beroep te doen op een daartoe erkende onderneming.
Elke werkgever, die sloop- of verwijderingswerkzaamheden uitvoert waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, moet, met het oog op de bescherming van de werknemers waarop hij een beroep doet voor het uitvoeren van die werken, erkend worden.
De Koning bepaalt de voorwaarden waaronder en de nadere regels volgens welke de ondernemingen bedoeld in het eerste lid en de werkgevers bedoeld in het tweede lid kunnen erkend worden, wat de technische bekwaamheden waarover men moet beschikken betreft om de werken uit te voeren, de beschermingsmiddelen voor de werknemers, alsook hun vorming en informatie.
De Koning kan, bij besluit overlegd in Ministerraad, de in het eerste en tweede lid bedoelde verplichting uitbreiden tot die gevallen waar het niet correct uitvoeren van zeer gespecialiseerde werkzaamheden aanleiding kan geven tot een ernstig probleem voor de werknemers.
```

### welfare-act-1996 p-d3b004e1ab151490adc1c667 (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. 6ter. [1 De werken bedoeld in artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid.
Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan.
De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 3, 026; Inwerkingtreding : 01-01-2014>
HOOFDSTUK III. - (Bijzondere bepalingen betreffende tewerkstelling op eenzelfde arbeidsplaats of op aanpalende of naburige arbeidsplaatsen.) <W 2007-06-03/81, art. 86; Inwerkingtreding : 02-08-2007>
```

### welfare-act-1996 p-6df9a80ffa65e9559281e9fc (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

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

### rsz-catena-chain-declaration-faq p-a7572512d7108cb7dd675f92 (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Veelgestelde vragen
```

### rsz-catena-chain-declaration-faq p-85f26ca7ca897d3fea272a0f (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Wie moet een werkmelding doen?
Wanneer moet de aannemer de werken melden?
De aannemer (aannemer die de aangifte doet) op wie de opdrachtgever (bouwheer) een beroep doet om, tegen een prijs, geviseerde werken uit te voeren of te laten uitvoeren moet de werken melden en alle inlichtingen betreffende de bouwplaats, de opdrachtgever en de eventuele onderaannemers verstrekken.
Opmerking: Onder geviseerde werken wordt verstaan de werken die vallen onder het toepassingsgebied van de artikelen 30bis en 30ter van de wet van 27 juni 1969.
De aangifte moet gedaan worden vóór het begin van de werken.
Wanneer het werken betreft op een tijdelijke of mobiele bouwplaats of asbestverwijderingswerken betreft dan moet de aangifte tenminste 15 kalenderdagen voor aanvang van de werken gebeuren. Meld Asbestverwijderingswerken, waarbij werknemers blootgesteld worden aan asbest, ook altijd aan de plaatselijke directie Toezicht op het Welzijn op het Werk. U vindt hun contactgegevens op de pagina Arbeidsinspectie van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg Nieuw venster
Een onderaannemer die op zijn beurt een beroep zal doen op andere onderaannemers moet de aannemer die aangifte doet hiervan voorafgaandelijk in kennis stellen zodat de hoofdaannemer hiervan melding kan doen. Onderaannemers die nog niet gekend zijn op het ogenblik dat de werken gemeld werden en waarop later toch een beroep wordt gedaan, moeten door de aannemer die de aangifte doet toegevoegd worden aan de werkmelding.
Zie ook vraag 2.
Hoe de drempelwaarden berekenen?
De berekening van de drempelwaarden gebeurt op basis van de contracten:
Contract van bepaalde duur (werk voor een specifiek doel) : Bereken of schat het totale bedrag van het contract.
Contract voor onbepaalde tijd (doorlopend werken) : Bereken of schat het bedrag dat jaarlijks wordt gefactureerd.
Uitzondering vanaf 1 januari 2014: werkzaamheden in onroerende staat hoeven niet te worden aangegeven als:
De aannemer geen gebruik maakt van onderaannemers EN
Het totaalbedrag (uitgezonderd BTW) lager is dan €30 000,00
OF
De aannemer doet een beroep op een enkele onderaannemer EN
Het totaalbedrag (uitgezonderd BTW) lager is dan €5 000,00
Indien tijdens de uitvoering van de werken aan één van de uitzonderingsvoorwaarden niet meer voldaan wordt, moet de aannemer de RSZ hiervan onmiddellijk op de hoogte brengen en alsnog de werken melden. Bij het inbrengen van een elektronische aangifte kan aangevinkt worden dat bij de aanvang van de werken het totaalbedrag, BTW niet inbegrepen, lager was dan 30.000 EUR en er geen beroep op onderaanneming was voorzien.
Voorbeelden:
```

### rsz-catena-chain-declaration-faq p-c1c796e0317a5ad8f77d655e (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Contract van onbepaalde duur zonder onderaannemer, jaarlijkse schatting van €25.000 ➔ het drempelbedrag wordt niet bereikt, dus aangifte is niet verplicht;
Contract van onbepaalde duur met onderaannemer, jaarlijkse schatting van €25.000 ➔ het drempelbedrag is bereikt, dus een verklaring is verplicht;
3-jarig contract van bepaalde duur zonder onderaannemer, totale contractwaarde €40.000 ➔ het drempelbedrag is bereikt, dus een verklaring is verplicht.
2 maanden contract van bepaalde duur met twee onderaannemers, totale waarde van het contract is 600 euro ➔ het drempelbedrag is bereikt, dus aangifte is verplicht.
Wanneer moet de bouwpromotor de werken melden?
De bouwpromotor moet de werken melden wanneer hij met de aannemer gelijkgesteld is. Lees aandachtig de interpretatie van §7 alinea 5 a, b, c van art. 30bis van de wet van 27 juni 1969 .pdf - Nieuw venster.
Hoe zit het met buitenlandse aannemers en buitenlandse onderaannemers of werven in het buitenland?
Buitenlandse onderneming
Voor een buitenlandse onderneming die werken uitvoert in België gelden dezelfde regels als voor een Belgisch bedrijf: zij moet ook een werkmelding uitvoeren.
Om werkmeldingen uit te voeren, hebben ook buitenlandse ondernemingen een Belgisch ondernemingsnummer nodig. Buitenlandse firma's die er nog geen hebben, kunnen dit aanvinken in de aangifte. Ze krijgen dan automatisch op het scherm een aanvraagformulier dat ze moeten invullen. De RSZ (initiator van het Belgische ondernemingsnummer) behandelt die aanvraag en kent een nummer toe. Na het toekennen van het ondernemingsnummer kan de buitenlandse ondernemer overgaan tot het melden van de werken.
Buitenlandse onderaannemers
Buitenlandse onderaannemers die de bedoelde werken uitvoeren, moeten ook via de elektronische werfmelding aangegeven worden. Voor Belgische onderaannemers is de invoering van hun ondernemingsnummer verplicht. Voor buitenlandse onderaannemers kan de aangifte gedaan worden met of zonder Belgisch ondernemingsnummer.
Als u aangifte doet zonder Belgisch ondernemingsnummer, dan kunt u het intracommunautair btw-nummer invoeren voor ondernemingen gevestigd in de lidstaten van de EU, en het identificatienummer van het land van oorsprong invoeren voor ondernemingen gevestigd in landen die geen lid zijn van de EU.
Als de buitenlandse onderaannemer niet over een intracommunautair btw-nummer beschikt, moeten alle verplichte gegevens in de elektronische werfmelding ingevoerd worden.
Werf in het buitenland
Werken in het buitenland moeten niet gemeld worden aan de Belgische sociale zekerheid, maar eventueel aan de bevoegde instanties van het betrokken land.
```

### wellbeing-at-work-code-2017 p-bd4825aaf65539e0a5f36c5b (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. VI.3-26. � 1. Het asbestgehalte in de lucht wordt ten minste maandelijks gemeten en telkens wanneer zich een technische wijziging voordoet.
Deze meetfrequentie kan verminderd worden tot ��nmaal om de drie maanden wanneer beide volgende voorwaarden vervuld zijn :
1� de situatie op de arbeidsplaats zich niet wezenlijk wijzigt;
2� de resultaten van de twee vorige metingen niet hoger liggen dan de helft van de grenswaarde voor asbestvezels.
� 2. Wanneer groepen werknemers op dezelfde plaats identieke of gelijkaardige taken uitvoeren en hun gezondheid derhalve aan hetzelfde risico wordt blootgesteld, mag de monsterneming groepsgewijze worden verricht en mogen de resultaten van individuele monsternemingen derhalve worden ge�xtrapoleerd naar de individuen van die groep.
HOOFDSTUK VII. - Algemene maatregelen bij blootstelling aan asbest
Afdeling 1. - Melding
```

### wellbeing-at-work-code-2017 p-41b2119d0d8d65b66f98d5fd (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. VI.3-27.[1 � 1. De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts.
Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan.
� 2. Voor werken omschreven in hoofdstuk X, wordt, onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan.
Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen na de initi�le melding, wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd.
In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden. Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren.
� 3. Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding. In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar.
� 4. Voor de meldingen bedoeld in � 1, � 2, eerste lid en � 3 wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
----------
(1)<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-a6dccb877eb938803f29b85c (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3)

```text
Art. VI.3-28.[1 � 1. Voorafgaand aan de melding bedoeld in artikel VI.3-27, � 1, eerste lid, � 2, eerste lid en � 3, raadpleegt de werkgever zijn Comit� en de betrokken werknemers.
� 2. Deze melding wordt eveneens overgemaakt aan de werkgever van de onderneming die bedrijvig is op de plaats waar de werken zullen worden uitgevoerd.
De werkgever bedoeld in het eerste lid informeert volgende personen of organen over deze melding:
1� de preventieadviseur-arbeidsarts;
2� de preventieadviseur arbeidsveiligheid;
3� het Comit�, opgericht in zijn onderneming.]1
----------
(1)<KB 2025-12-19/29, art. 18, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. - Register
```

### subcontracting-act-2024-05-15 p-451fd146a9729a9ca9b7dd23 (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 150. In afdeling 1/2, ingevoegd bij art. 149, wordt een artikel 35/6/6 ingevoegd, luidende:
"Art. 35/6/6. § 1. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° gemelde werkgever: de werkgever aannemer of de werkgever onderaannemer waarop de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek betrekking heeft;
7° verschuldigd loon: het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van zijn arbeidsovereenkomst.".
```

### subcontracting-act-2024-05-15 p-380a85876ce192ad42e6f666 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 151. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/7 ingevoegd, luidende:
"Art. 35/6/7. In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.".
```

### subcontracting-act-2024-05-15 p-54e582109b981e4c1ed91ad2 (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef; excerpt; retrieve the complete passage with source.passages)

```text
Art. 152. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/8 ingevoegd, luidende:
"Art. 35/6/8. § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever eveneens verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers bedoeld in artikel 27 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen.
De Koning bepaalt de wijze waarop de in het derde lid bedoelde bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere modaliteiten vaststellen met betrekking tot deze terugbetaling.
§ 2. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of onderaannemer waarvan de identificatiegegevens na het begin van de uitvoering door deze aannemer of onderaannemer van de voormelde werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of onderaannemer, en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke persoon uitgevoerd werden sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, na het begin van uitvoering van de betrokken werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, zoals voorzien in § 1.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terug
[... 2179 more characters]
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### subcontracting-act-2024-05-15 p-9a25c46745d5a60d99ad4dde (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 180. Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1° "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 181 van dit hoofdstuk;
2° "verhuisactiviteiten": de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard en die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° "arbeidsplaats": de plaats waar de verhuisactiviteiten aanvangen en de plaats waar de verhuisactiviteiten eindigen;
4° "registratiesysteem": elektronisch aanwezigheidsregistratiesysteem;
5° "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6° "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde verhuisactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe tewerkgestelden ter beschikking te stellen;
7° "opdrachtgever": eenieder die opdracht geeft om tegen een prijs verhuisactiviteiten uit te voeren of laten uit te voeren.".
Onderafdeling 2. - Toepassingsgebied
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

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
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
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

### wage-protection-act-1965 p-941cdaff49f9648ee7c2d504 (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 35/6/6. [1 § 1. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° gemelde werkgever: de werkgever aannemer of de werkgever onderaannemer waarop de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek betrekking heeft;
7° verschuldigd loon: het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van zijn arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 150, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-c52db8eeea98f7f32638b2e6 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 35/6/7. [1 In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 151, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-a5fba820a0b29a2be5a4385d (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef; excerpt; retrieve the complete passage with source.passages)

```text
Art. 35/6/8. [1 § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever eveneens verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers bedoeld in artikel 27 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen.
De Koning bepaalt de wijze waarop de in het derde lid bedoelde bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere modaliteiten vaststellen met betrekking tot deze terugbetaling.
§ 2. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of onderaannemer waarvan de identificatiegegevens na het begin van de uitvoering door deze aannemer of onderaannemer van de voormelde werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of onderaannemer, en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke persoon uitgevoerd werden sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, na het begin van uitvoering van de betrokken werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, zoals voorzien in § 1.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van 
[... 2394 more characters]
```

### wage-protection-act-1965 p-76657260942f455ee2aa99c3 (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 35/7. [1 Voor de toepassing van deze afdeling wordt verstaan onder :
1° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van de Europese Gemeenschap, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode;
2° illegaal verblijf : de aanwezigheid op het grondgebied van een vreemdeling die niet of niet langer voldoet aan de voorwaarden voor de toegang tot en het verblijf op het grondgebied;
3° opdrachtgever : elke natuurlijke persoon of rechtspersoon die opdracht geeft om tegen een prijs activiteiten uit te voeren of te laten uitvoeren;
4° aannemer : elke natuurlijke persoon of rechtspersoon die er zich toe verbindt om tegen een prijs voor een opdrachtgever activiteiten uit te voeren of te laten uitvoeren;
5° hoofdaannemer : de aannemer die, in een keten van onderaannemers, geen intermediaire aannemer is;
6° intermediaire aannemer : iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
7° onderaannemer : elke natuurlijke persoon of rechtspersoon die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, de aan de aannemer toevertrouwde activiteit of een onderdeel ervan tegen een prijs uit te voeren of te laten uitvoeren;
8° inspectie : de sociaal inspecteurs bedoeld in artikel 17 van het Sociaal Strafwetboek;
9° gemelde werkgever : de tewerkstellende aannemer of onderaannemer, waarop de in artikel 49/2 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving in de zin van artikel 49/2 van het Sociaal Strafwetboek betrekking heeft;
10° nog verschuldigd loon : het loon dat verschuldigd is aan de illegaal verblijvende onderdaan van een derde land door zijn werkgever maar die nog niet door deze werkgever werd betaald, met uitzondering van de vergoedingen waarop deze illegaal verblijvende onderdaan van een derde land recht heeft ingevolge de beëindiging van de arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 21, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-71ad8c03c400db214f5238df (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 35/8.[1 In afwijking van de afdelingen 1, 1/1 en 1/2 van dit hoofdstuk, wordt de hoofdelijke aansprakelijkheid in geval van tewerkstelling van een illegaal verblijvende onderdaan van een derde land in België door deze afdeling geregeld.
De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de door deze afdeling bedoelde hoofdelijke aansprakelijkheid.
Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van deze wet wordt de hoofdelijk aansprakelijke gelijkgesteld met de werkgever.
De post- of banktaks mag door de hoofdelijk aansprakelijke bedoeld in deze afdeling niet worden afgetrokken van het nog verschuldigd loon.]1
----------
(1)<W 2024-05-15/19, art. 158, 036; Inwerkingtreding : 01-07-2025>
Afdeling 3. [1 - Databank voor de controle op loonschulden]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 159, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-e372d16a9321f75c2874ce2b (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 35/9. [1 De aannemer, buiten het kader van een keten van onderaannemers, of de intermediaire aannemer, in het kader van dergelijke keten, zijn hoofdelijk aansprakelijk voor de betaling van het door hun rechtstreekse onderaannemer nog verschuldigd loon.
In afwijking van het eerste lid zijn de aannemer en de intermediaire aannemer niet hoofdelijk aansprakelijk, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid zijn de aannemer en de intermediaire aannemer hoofdelijk aansprakelijk vanaf het ogenblik dat zij op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 23, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-daf4d9b19afc56b01a79c150 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 35/10. [1 In geval van een keten van onderaannemers zijn de hoofdaannemer en intermediaire aannemer die op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, hoofdelijk aansprakelijk voor de betaling van het door hun onrechtstreekse onderaannemer nog verschuldigd loon dat betrekking heeft op de arbeidsprestaties verricht in hun voordeel vanaf het ogenblik dat zij op de hoogte waren van voormeld feit. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 24, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-3c7653b30a5a60bb8d515d90 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 35/11. [1 § 1. De opdrachtgever die op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, is, buiten het kader van een onderaanneming, hoofdelijk aansprakelijk voor de betaling van het door zijn aannemer nog verschuldigd loon dat betrekking heeft op de arbeidsprestaties verricht vanaf het ogenblik dat hij op de hoogte was van voormeld feit en gepresteerd in het kader van zijn overeenkomst met deze aannemer. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.
De opdrachtgever die op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt, is, in het kader van een onderaanneming, hoofdelijk aansprakelijk voor de betaling van het door voormelde onderaannemer nog verschuldigd loon dat betrekking heeft op de arbeidsprestaties verricht in zijn voordeel vanaf het ogenblik dat hij op de hoogte was van voormeld feit. Het bewijs van dergelijke kennis kan de in artikel 49/2 van het Sociaal Strafwetboek bedoelde kennisgeving zijn.
§ 2. Paragraaf 1 is niet van toepassing op de opdrachtgever - natuurlijke persoon die activiteiten uitsluitend voor privédoeleinden laat uitvoeren.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 25, 023; Inwerkingtreding : 04-03-2013>
```

### wage-protection-act-1965 p-777fb6514578df9cc50e45a4 (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef)

```text
Art. 35/12. [1 De gemelde werkgever plakt een afschrift van de in artikel 49/2 van het Sociaal Strafwetboek bedoelde schriftelijke kennisgeving aan op de plaats bedoeld in artikel 49/2, vierde lid, 3°.
De hoofdelijk aansprakelijke bedoeld in de artikelen 35/9 tot 35/11 plakt, op de plaats bedoeld in artikel 49/2 van hetzelfde Wetboek, een afschrift van de ontvangen kennisgeving aan, indien de gemelde werkgever de aanplakking bedoeld in het eerste lid niet heeft verricht.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 26, 023; Inwerkingtreding : 04-03-2013>
```

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 1.§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987-recopy-2026-12 p-ca8de52067cd476553ffed1e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-1aeb5583bec4e4a40371c13e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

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

### temporary-work-act-1987-recopy-2026-12 p-5375cf025f5b74b0a17111d1 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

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

### temporary-work-act-1987-recopy-2026-12 p-3a607250f2490c6e0d10905e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 6
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-07745834d80db2585e6e447c (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 13
In afwijking van het bepaalde in artikel 6, § 3, vierde lid zijn de werkzaamheden bedoeld in artikel 6, § 1, 5°
toegelaten na de voorafgaande instemming van de vakbondsafvaardiging of, indien er geen vakbondsafvaardi-
ging is, na het volgen van de in artikel 17 geregelde procedure van het Fonds voor bestaanszekerheid.
In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de
duur verlengd worden zonder een totale duur van 12 maanden te overschrijden.
In geval van verlenging moet de procedure opnieuw worden gevolgd.
cao 108/10. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-83e7bb4183404f362af8d978 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 14
De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-
krachten worden verricht binnen een naar inhoud, verlangde kwalificatie en duurtijd duidelijk afgelijnde op-
dracht:
- werkzaamheden in het kader van vormingsprojecten, waardoor uitzendkrachten zich gemakkelijker kunnen
integreren in de arbeidsmarkt;
- werkzaamheden als uitzendkracht in begeleidingsprojecten waarbij het de bedoeling is om werknemers die
getroffen worden door een collectief ontslag, zoals bedoeld door het koninklijk besluit van 24 mei 1976 be-
treffende het collectief ontslag of een sluiting van de onderneming, zoals bedoeld door de wet van 26 juni
2002 betreffende de sluiting van de ondernemingen, via een uitzendbureau te helpen bij het vinden van een
nieuwe arbeidsovereenkomst of dienstbetrekking.
```

### nar-cao-108-temporary-work-coordinated p-6059781f1cb375367acfefac (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 15
De in artikel 14 bedoelde werkzaamheden zijn toegelaten na voorafgaand akkoord tussen de gebruiker en de
vakbondsafvaardiging of, indien er geen vakbondsafvaardiging is, na het volgen van de in artikel 17 geregelde
procedure van het Fonds voor bestaanszekerheid voor de uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-bf774832422e915526fe33ab (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 17
Bij ontstentenis van een vakbondsafvaardiging kan de tewerkstelling van uitzendkrachten in de gevallen bedoeld
bij de artikelen 13, 14 en 15 maar gebeuren voor zover de procedure wordt toegepast die bepaald is in artikel 8, §
3 tot § 8 van deze overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-0bb63667885595a02d36714a (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 18
De uitvoering van uitzonderlijke werkzaamheden is toegelaten, zonder voorafgaande instemming, in de diensten
van de Europese Commissie ter uitvoering van werkzaamheden in de administratieve en sociale diensten, alsme-
de in de restaurantsector, onder de volgende voorwaarden :
- de uitzendkracht kan zonder onderbreking niet langer dan zes maanden ter beschikking gesteld worden van
de Europese Commissie; een nieuwe tewerkstelling als uitzendkracht kan slechts gebeuren na een onderbre-
king van ten minste een maand;
- van deze beperking kan worden afgeweken wanneer de uitzendkracht deelneemt aan een vergelijkend exa-
men georganiseerd door de Europese Commissie;
- de beperking bedoeld in het eerste streepje is niet van toepassing wanneer uitzendkrachten in dienst genomen
zijn voor bijzondere arbeidsprestaties waartoe wordt besloten door de communautaire overheden, in het kader
van een arbeidsovereenkomst voor een duidelijk omschreven werk;
- in geval van toelating tot het in het tweede streepje bedoeld vergelijkend examen zal de tewerkstelling van de
uitzendkracht een einde nemen uiterlijk drie maanden nadat de uitslagen zijn meegedeeld.
cao 108/11. 24.07.2018
Afdeling IV - Staking of lock-out
```

### nar-cao-108-temporary-work-coordinated p-0f47bc3fc09a20bb78d27ca8 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 19
Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van
staking of lock-out.
Evenmin mogen uitzendkrachten tewerkgesteld of aan het werk gehouden worden bij weigering of bij gebrek aan
een akkoord, zoals bedoeld bij de artikelen 4, 5, 8, § 2 en 10, § 1 van deze overeenkomst, of bij niet-naleving van de
procedures bedoeld bij artikel 8, §§ 3 en 4 en artikel 10, §§ 2 en 3 van deze overeenkomst.
Afdeling V - Bijzondere bepaling
```

### nar-cao-108-temporary-work-coordinated p-dd7cabfff44bb31ce61c24eb (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 12
Onverminderd het bepaalde in artikel 6 zijn de navolgende artikelen 13 tot 18 enkel van toepassing wanneer het
uitzonderlijk werk wordt verricht door uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-c4b58434123cc17c7bab6788 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 16
```

### nar-cao-108-temporary-work-coordinated p-f9fa110eac293f01ec202c67 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden.
```

### nar-cao-108-temporary-work-coordinated p-5a58a8742ae155237802955a (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 2. De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd mits de in
```

### nar-cao-108-temporary-work-coordinated p-6ae1f716bd9aa05acdf6ffac (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
artikel 15 bedoelde procedure wordt nageleefd.
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 oktober 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 4 december 2014
Vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (Overeenkomst geregistreerd op 3 maart 2015 onder het nummer 125614/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-agency-work-binding-2015-10-26 p-e699a9bfa05b207e91682a74 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
```

### nar-cao-108-temporary-work-coordinated p-a90ef5b76a9d191c6b8ce31d (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden en wanneer deze vervanging
gebeurt door middel van uitzendarbeid, is de duur van de vervanging beperkt tot een periode van zes
maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen met een totale duur van
maximaal zes maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-19d98034bd3bfb7678527945 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-
gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf.
Commentaar
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met zes maanden is ingegeven
door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van zes maan-
den tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling uitzendarbeid
voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-4ba7748618e8ec327cf0b572 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 8
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### rsz-withholding-faq-invoice p-15bee4ef2a912785b70b9baa (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Aan het einde van de voorbereiding krijgt u een gestructureerde mededeling. Deze stelt ons in staat om de situatie van de onderneming waarvoor de inhouding werd toegepast en de reden ervan te achterhalen. Vermeld de gestructureerde mededeling bij de betaling van de inhouding.
Opmerking: gebruik een gestructureerde mededeling niet voor meerdere voorbereidingen, want elke mededeling is uniek (doordat ze specifieke informatie op basis van de voorbereiding bevat).
Voor het fiscale luik:
U moet een attest aanvragen bij de FOD Financiën en de inhouding betalen met de gestructureerde mededeling die in dit attest wordt vermeld.
Op welke rekening moet de inhouding op factuur worden gestort en wanneer?
De inhouding op factuur voor het sociale luik moet worden gestort op de rekening ‘Retenue Sociale Inhoudingen’:
BE76 6790 0001 9295; BIC: GEBABEBB.
De inhouding op factuur voor het fiscale luik moet worden gestort op de rekening van de FOD Financiën:
BE63 6792 0036 4008; BIC: GEBABEBB
In beide gevallen moet de betaling onmiddellijk, op hetzelfde moment als de betaling van de factuur, worden uitgevoerd.
Waarom is het aangewezen om gebruik te maken van de gestructureerde mededeling die door ‘checkinhoudingsplicht’ wordt gegenereerd?
Het gebruiken van de gestructureerde mededeling is voordelig voor beide partijen. De betaling wordt namelijk sneller verwerkt.
De gestructureerde mededeling bevat alle informatie die nodig is om zowel de onderneming die de betaling heeft uitgevoerd als de onderneming waarvoor deze inhouding werd toegepast, te identificeren.
De onderneming waarop de inhouding van toepassing is, ontvangt via e-Box Enterprise of per post een melding van de betaling.
Hoe wordt een inhouding op factuur verwerkt?
De inhouding op factuur wordt gebruikt om de vervallen schulden van de onderneming die aan de inhoudingsplicht onderworpen is te dekken.
Beperking van de inhouding op factuur
Het is mogelijk om een attest aan te vragen voor de beperking van de inhouding op factuur wanneer het factuurbedrag hoger is dan 7143 euro (excl. btw). Met dit attest kunt u voorkomen dat de toegepaste inhouding niet in verhouding staat tot het werkelijke bedrag dat uw (onder)aannemer verschuldigd is.
Het attest moet worden aangevraagd door de onderneming waarvoor een inhouding zou moeten worden toegepast.
Voor het sociale luik:
```

### rsz-withholding-faq-invoice p-950a1d0cbbf0d17303d83c3b (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Stappen:
De onderneming waarvoor een inhouding verplicht is, dient online een aanvraag in voor een attest voor het beperken van de inhouding via de website https://www.socialsecurity.be/site_nl/employer/infos/attests/invoices-limitation.html;
De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;
De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze en ontvangt een gestructureerde mededeling;
Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap.
De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking.
Gebruik de gestructureerde mededeling bij het uitvoeren van de betaling.
Voor het fiscale luik:
De aanvraag moet online worden ingediend door uw (onder)aannemer via de website van de FOD Financiën: Fiscaal Attest Nieuw venster.
Dit attest is 20 dagen geldig. Als u binnen deze 20 dagen betaalt, zijn er 2 mogelijkheden:
het verschuldigd bedrag op het attest is minder dan 15% van het te betalen bedrag (excl. btw): u moet de inhouding beperking tot het bedrag dat op het attest vermeld wordt.
Het verschuldigd bedrag op het attest is meer dan 15% van het te betalen bedrag (excl. btw) u moet 15% van het totaalbedrag van de factuur (excl. btw) inhouden.
Contactgegevens voor vragen inzake de inhoudingsplicht
Fiscaal luik:
FOD Financiën:
cpic.finwithholdingobligation@minfin.fed.be,
tel: 02 572 57 57
Sociale luik:
RSZ:
inhoudingen@rsz.fgov.be
```

### rsz-withholding-faq-invoice p-07125259ff11e2a43ec71a65 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
RSVZ:
mailbox-ecl-ori@rsvz-inasti.fgov.be (zie ook volgende vraag)
Tel: 0800 12 018. Voor Nederlands, druk op 1 en toets daarna 4545 in.
PDOK:
info@opoc-pdok.be,
tel: 02/545.57.75
FBZB:
info@fseg-fbzb.be,
tel: 02/528.89.90
Contactgegevens van de Sociale Verzekeringsfondsen
Group S
tel. +32 2 555 15 20
e-mail: zelfstandige@groups.be
website: http://www.groups.be Nieuw venster
Xerius
tel. +32 78 15 05 52
e-mail: info@xerius.be
website: http://www.xerius.be Nieuw venster
Liantis sociaal verzekeringsfonds vzw
tel. +32 2 212 22 30
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-c965d1374b1549b8d5246d64 (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Art. 23.De overeenkomstig [1 de artikelen 30bis, § 4, en 30ter, § 4,]1 van de in artikel 1 vermelde wet van 27 juni
1969 ingehouden sommen moeten, gelijktijdig met de betaling gedaan aan de aannemer of de onderaannemer,
op [2 de Staatsrekening ]2van de Rijksdienst voor Sociale Zekerheid gestort worden. Op het stortings- of
overschrijvingsformulier moeten, naast de naam, het ondernemingsnummer en in voorkomend geval het adres
van de aannemer of onderaannemer ook de woorden [1 Art. 30bis of 30ter volgens het geval]1, alsmede de
datum, [1 de referentie]1 en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur worden
vermeld waarop de storting betrekking heeft.
Het in [1 de artikelen 30bis, § 4, zesde lid, en 30ter, § 4, zesde lid,]1, bedoelde attest is geldig gedurende twintig
dagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid.
[1 In voorkomend geval bezorgt de opdrachtgever, de aannemer of de onderaannemer, gelijktijdig met de in het
Pagina 5 van 9 Copyright Belgisch S taatsblad 18-02-2026
eerste lid bedoelde storting, aan de Rijksdienst alle nodige inlichtingen voor de aanrekening van die storting, en
dit onverminderd de inlichtingen waarover de Rijksdienst moet kunnen beschikken om de betalingen van
inhoudingen toe te wijzen.]1
Wanneer de storting wordt gedaan door een kredietinstelling of een andere derde moet bovendien melding
worden gemaakt van de naam en het adres van de persoon die gehouden is de storting te doen en in
voorkomend geval het ondernemingsnummer van diens onderneming.
De Rijksdienst kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit
moet blijken dat het bepaalde in [1 de voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 correct werd toegepast.
----------
```

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>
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

### diverse-provisions-act-2006-12-27-i p-022a71a9ae66243a51817903 (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 144/1. [1 § 1. In het kader van de inhouding bedoeld in artikel 126, § 1, bepaalt de Koning de gegevens die aan de uitbetalingsinstellingen en de Rijksdienst voor arbeidsvoorziening moeten medegedeeld worden door de werkgever, door de debiteur en door de werknemer wiens sociale uitkeringen in aanmerking kunnen komen voor de inhouding.
§ 2. In het kader van de inhouding bedoeld in artikel 126, § 1, bepaalt de Koning de gegevens die moeten medegedeeld of uitgewisseld worden tussen de uitbetalinginstellingen die aan de gerechtigde een werkloosheidsuitkering uitbetalen, bedoeld in artikel 114, 1°, in artikel 114, 3°, a), of in artikel 114, 5°, en de Rijksdienst voor arbeidsvoorziening.
§ 3. In het kader van de werkgeversbijdragen bedoeld in de artikelen 117 en 119 en van de inhouding bedoeld in artikel 126, § 1, kan de instelling belast met de inning van de sociale zekerheidsbijdragen het Rijksinstituut voor de Sociale Verzekering der zelfstandigen ondervragen om te weten of een begunstigde van de aanvullende vergoeding bedoeld in artikel 114, 2° of 114, 3°, a), een zelfstandig hoofdberoep heeft uitgeoefend.
§ 4. De Koning bepaalt de nadere regels voor de mededelingen en overbrengingen van gegevens voorzien in de §§ 1, 2 en 3.]1
----------
(1)<Ingevoegd bij W 2009-12-30/01, art. 75, 010; Inwerkingtreding : 01-04-2010>
```

### diverse-provisions-act-2006-12-27-i p-7b1f9f7532d29021c7ae03f4 (cited by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 144/2. [1 § 1. In het kader van de inhouding bedoeld in artikel 126, § 1, deelt de begunstigde van de aanvullende vergoeding, bedoeld in artikel 114, 2° en 3°, a), aan de debiteur van deze laatste de periodes van hervatting van het werk en het einde van deze mede.
§ 2. Onverminderd artikel 26 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, kan de werkgever, indien hij niet op de hoogte is gebracht van de stopzetting van de werkhervatting van zijn gewezen werknemer, bij deze laatste de persoonlijke bijdragen recupereren, indien deze niet werden ingehouden.]1
----------
(1)<Ingevoegd bij W 2009-12-30/01, art. 75, 010; Inwerkingtreding : 01-04-2010>
Afdeling 3/2. [1 Overgangsbepaling.]1
----------
(1)<Ingevoegd bij W 2009-12-30/01, art. 76, 010; Inwerkingtreding : 01-04-2010>
```

### diverse-provisions-act-2006-12-27-i p-d758b11430c48f530580e00f (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 144/3.[1 In afwijking van artikelen 126 en 146 blijven de bepalingen van artikel 50 van de wet van 30 maart 1994 houdende sociale bepalingen, van toepassing wanneer het gaat om de aanvullende vergoedingen die werden betaald vóór de inwerkingtreding van dit hoofdstuk en waarvoor het deel van de inhouding dat met toepassing van artikel 1 van koninklijk besluit nr. 33 van 30 maart 1982 betreffende een inhouding op invaliditeitsuitkeringen en brugpensioenen, verschuldigd was [2 aan de Federale Pensioendienst]2, reeds volledig werd gestort aan deze instelling en een periode dekt die eindigt na de datum van inwerkingtreding van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij W 2009-12-30/01, art. 76, 010; Inwerkingtreding : 01-04-2010>
(2)<W 2016-03-18/03, art. 165, 027; Inwerkingtreding : 01-04-2016>
Afdeling 4. - Slotbepalingen.
```

### diverse-provisions-act-2006-12-27-i p-3863b8e77ee87a8dd6ca1923 (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 125.
§ 1. [1 Onverminderd het bepaalde in artikel 123 geven de debiteurs, bedoeld in artikel 116, 1° tot 3°, per kwartaal zowel de bijzondere werkgeversbijdragen bedoeld in de artikelen 117 en 119, als de bijzondere compenserende werkgeversbijdrage, bedoeld in artikel 121, aan en storten deze aan de instelling belast met de inning van de sociale zekerheidsbijdragen.]1
§ 2. Elk kwartaal worden de bijdragen voor de drie maanden van het kwartaal aangegeven. Deze bijdragen worden gelijkgesteld met bijdragen aan de sociale zekerheid, inzonderheid wat betreft de aangifte met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de bevoegde rechter in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instelling belast met de inning en de invordering van de bijdragen.
[1 § 3. De Koning kan bijzondere modaliteiten van aangifte en betaling vastleggen indien de aanvullende vergoeding niet maandelijks tot de maand gedurende dewelke de begunstigde de wettelijke pensioenleeftijd bereikt, wordt uitgekeerd. Eénmaal vastgesteld en uitgekeerd, is het bedrag van de bijdragen niet meer herzienbaar.]1
----------
(1)<W 2009-12-30/01, art. 65, 010; Inwerkingtreding : 01-04-2010>
Afdeling 3. - Werknemersbijdragen, ingehouden op de sociale uitkering of op de aanvullende vergoeding.
Onderafdeling 3.A. - [1 Inhouding door de werkgever of zijn vervanger verschuldigd in het stelsel van werkloosheid met bedrijfstoeslag of op de aanvullende vergoeding bij bepaalde sociale zekerheidsuitkeringen.]1
----------
(1)<W 2012-03-29/08, art. 125, 017; Inwerkingtreding : 01-01-2012>
```

### diverse-provisions-act-2006-12-27-i p-4ca6f3c8fc231447d99fd2db (cited by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 126.[1 § 1. Op de aanvullende vergoeding, bedoeld in :
1° artikel 114, 2°;
2° of artikel 114, 3°,
wordt een sociale zekerheidsinhouding ingesteld die overeenstemt met 6,5 % van het totaal van de sociale uitkering en de aanvullende vergoeding, ten laste van de rechthebbende op de aanvullende vergoeding.
Op de aanvullende vergoeding, bedoeld in artikel 114, 5°, wordt een sociale zekerheidsinhouding ingesteld die overeenstemt met 4,5 % van het geheel van de sociale uitkering en de aanvullende vergoeding, ten laste van de rechthebbende op de aanvullende vergoeding.
Er wordt een sociale zekerheidsinhouding ingevoerd van 4,5 % op het totaal van de sociale uitkering en van de aanvullende vergoeding bedoeld in artikel 114, 2°, ten laste van de begunstigde van de aanvullende vergoeding voor de [2 stelsels van werkloosheid met bedrijfstoeslag]2 die zijn ingegaan na 30 april 1994 en vóór 1 januari 1997, alsook voor de [2 stelsels van werkloosheid met bedrijfstoeslag]2 die zijn ingegaan na 31 december 1996, indien de werknemers van hun ontslag op de hoogte zijn gebracht vóór 1 november 1996 of indien de werknemers van hun ontslag op de hoogte zijn gebracht na 31 oktober 1996 maar ontslagen werden bij toepassing van de afdeling III van het koninklijk besluit van 7 december 1992 betreffende de toekenning van de werkloosheidsuitkeringen in geval van conventioneel brugpensioen, voor zover de erkenning als onderneming in moeilijkheden of herstructurering werd afgeleverd vóór 1 november 1996.
§ 2. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, administratieve sancties voorzien in het geval de debiteur zich geheel of gedeeltelijk aan zijn aangifteplicht heeft onttrokken. Deze sanctie kan maximaal 250 euro bedragen.
§ 3. De debiteur van de aanvullende vergoeding, bedoeld in artikel 116, 1° tot 4°, wordt beschouwd als debiteur van de inhouding bedoeld in § 1. Deze debiteur is burgerlijk verantwoordelijk voor deze inhouding, alsook voor de aangifte en de betaling ervan.
In geval van teveel ontvangen inhoudingen worden deze aan de debiteurs van de aanvullende vergoeding terugbetaald, waarbij zij verplicht zijn de inhouding terug te geven aan de begunstigde van de aanvullende vergoeding.
§ 4. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de betalingsmodaliteiten van de inhouding bedoeld in § 1 indien de aanvullende vergoeding wordt uitgekeerd door meerdere debiteurs.]1
----------
(1)<W 2009-12-30/01, art. 66, 010; Inwerkingtreding : 01-04-2010>
(2)<W 2012-03-29/08, art. 136, 017; Inwerkingtreding : 01-01-2012>
```

### diverse-provisions-act-2006-12-27-i p-c5e76c5dde559ae9d0682eb5 (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 127.
§ 1. [1 De inhoudingen bedoeld in artikel 126, § 1, worden berekend op de som van de sociale uitkering en de aanvullende vergoeding.
Voor de toepassing van het vorig lid wordt rekening gehouden met het theoretische maandbedrag van de sociale uitkering en met het bruto maandbedrag van de aanvullende vergoeding.]1
§ 2. [1 Het theoretische maandbedrag van de sociale uitkering wordt bepaald als volgt :
1° voor de sociale uitkeringen bedoeld in artikel 114, 2°, 3°, a) en 5°, indien het een volledig werkloze betreft bedoeld in artikel 100 van het voormeld koninklijk besluit van 25 november 1991, of een halftijds bruggepensioneerde, het dagbedrag van de werkloosheidsuitkering vermenigvuldigd met 26;
2° voor de sociale uitkeringen bedoeld in artikel 114, 2° en 3°, a), indien het een volledig werkloze betreft bedoeld in artikel 103 van het voormeld koninklijk besluit van 25 november 1991, het bedrag van een halve werkloosheidsuitkering achtereenvolgens te vermenigvuldigen met het aantal halve uitkeringen per week, bepaald in uitvoering van dit artikel 103, en vervolgens met 4,33. De decimalen van het bekomen resultaat worden naar de bovenliggende of de onderliggende eenheid afgerond naargelang 0,50 al dan niet wordt bereikt;
3° voor de sociale uitkeringen bedoeld in artikel 114, 3°, b), het maandbedrag van de onderbrekingsvergoedingen.]1
§ 3. Voor de toepassing van § 2, 1° en 2°, wordt rekening gehouden met het volledige bedrag van de sociale uitkering, voorafgaand aan elke vermindering door beslag, afstand of toepassing van eender welk stelsel van sociale bijdragen of voorheffing.
Voor de toepassing van § 2 wordt evenwel rekening gehouden met het bedrag van de sociale uitkering, bekomen na toepassing van artikel 130, § 2, van het koninklijk besluit van 25 november 1991, houdende de werkloosheidsreglementering.
§ 4. [1 Voor de inhouding bedoeld in artikel 126, § 1, wordt, indien het gaat om aanvullende vergoedingen bedoeld in artikel 114, 2° en 114, 3°, a), het bruto maandbedrag van de aanvullende vergoeding bepaald als volgt :
1° indien de aanvullende vergoeding maandelijks of met een korter interval wordt betaald vanaf de eerste maand waarvoor een aanvullende vergoeding wordt toegekend tot de maand waarin de begunstigde de wettelijke pensioenleeftijd bereikt, is het bruto maandbedrag gelijk aan het bruto bedrag van de vergoeding uitgekeerd voor de maand;
2° indien de aanvullende vergoeding wordt betaald volgens een andere periodiciteit dan die bedoeld in 1°, is het bruto maandbedrag gelijk aan het totale bedrag dat verschuldigd is voor de volledige periode waarop dit of deze bedrag(en) betrekking heeft (hebben), gedeeld door het aantal maanden vanaf de eerste maand waarvoor de aanvullende vergoeding wordt toegekend tot de maand waarin de begunstigde de wettelijke pensioenleeftijd bereikt.
Voor de aanvullende vergoedingen die voor het eerst zijn toegekend vóór de inwerkingtreding van Titel 8, Hoofdstuk 10 van de wet van 30 december 2009 houdende diverse bepalingen en die volgens een andere periodiciteit worden betaald dan die bedoeld in 1°, is het bruto maandbedrag gelijk aan het saldo van het bedrag van de aanvullende vergoedingen dat nog betaald dient te worden, gedeeld door het aantal maanden dat nog gedekt dient te worden.]1
§ 5. [1 Voor de inhoudingen bedoeld in artikel 126, § 1, 2°, wordt, indien het gaat om aanvullende vergoedingen bedoeld in artikel 114, 3°, b), het bruto maandbedrag van de aanvullende vergoeding vastgesteld als volgt :
1° indien de aanvullende vergoeding maandelijks of met een korter interval betaald wordt, is het bruto maandbedrag gelijk aan het brutobedrag van de vergoeding uitgekeerd voor de maand;
2° indien de aanvullende vergoeding wordt betaald volgens een andere periodiciteit dan bedoeld in 1°, is het bruto maandbedrag gelijk aan het totaalbedrag dat verschuldigd is voor de volledige periode op dewelke dit (deze) bedrag(en) betrekking heeft (hebben), gedeeld door het aantal maanden begrepen in de maximale periode voor dewelke een aanvraag voor onderbrekingsuitkeringen bedoeld in artikel 114, 3°, b), is ingediend bij de Rijksdienst voor Arbeidsvoorziening.]1
[1 § 5/1. De Koning kan bijzondere modaliteiten van aangifte en betaling vastleggen indien de aanvullende vergoeding wordt betaald volgens de modaliteiten van de § 4, 2°, of § 5, 2°. Eenmaal uitgekeerd is dit bedrag niet meer herzienbaar.]1
§ 6. [1 Voor de toepassing van § 4, 2°, § 5, 2°, en § 5/1, wordt rekening gehouden met het theoretisch maximumbedrag waarop de rechthebbende aanspraak kan maken. Er wordt geen rekening gehouden met de wijziging van dit bedrag ten gevolge van de toepassing van herwaarderings- of indexeringsmechanismen.]1
§ 7. [1 ...]1
----------
```

### diverse-provisions-act-2006-12-27-i p-b9dbfaa471fac78ec55b0c5a (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 113. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VI. - [1 Socialezekerheidsbijdragen en inhoudingen verschuldigd in de stelsels van werkloosheid met bedrijfstoeslag, op aanvullende vergoedingen bij bepaalde socialezekerheidsuitkeringen en op uitkeringen voor invaliditeit.]1
----------
(1)<W 2012-03-29/08, art. 122, 017; Inwerkingtreding : 01-01-2012>
Afdeling 1. - Basisbegrippen.
```

### diverse-provisions-act-2006-12-27-i p-fd96f6d78e6407f736ee1f73 (cited by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
Art. 114.Voor de toepassing van dit hoofdstuk verstaat men onder :
1° "[3 werkloosheid met bedrijfstoeslag]3" : [4 werkloosheid met bedrijfstoeslag]4 toegekend in het kader van de wetgeving op [2 de werkloosheid met bedrijfstoeslag]2, bedoeld in artikel 132 van de wet van 1 augustus 1985 houdende sociale bepalingen;
2° "aanvullende vergoeding in het kader van [2 de werkloosheid met bedrijfstoeslag]2" : [5 de bedrijfstoeslag]5 betaald aan een ontslagen werknemer als toeslag bij de sociale uitkeringen toegekend in het kader van [2 de werkloosheid met bedrijfstoeslag]2;
3° "aanvullende vergoeding bij sommige sociale zekerheidsuitkeringen" : de andere dan in punt 2° bedoelde aanvullende vergoeding die rechtstreeks of onrechtstreeks door de werkgever wordt uitbetaald aan een werknemer, in uitvoering ofwel van een collectieve arbeidsovereenkomst afgesloten binnen de Nationale Arbeidsraad, in de schoot van een paritair comité of paritair subcomité of binnen een onderneming ofwel een individueel akkoord tussen de werkgever en een werknemer ofwel van een eenzijdige verbintenis van de werkgever als toeslag bij :
a) de uitkeringen in geval van volledige werkloosheid, bedoeld in artikelen 100 tot 105 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
b) de uitkeringen, hierna onderbrekingsvergoedingen genoemd, toegekend in geval van tijdskrediet, van loopbaanvermindering en van vermindering van de arbeidsprestaties tot een halftijdse betrekking, bedoeld in artikel 103quater van de herstelwet van 22 januari 1985, houdende sociale bepalingen;
4° "halftijds brugpensioen" : het brugpensioen toegekend in het kader van de wetgeving betreffende het halftijds brugpensioen, bedoeld in artikel 46 van de wet van 30 maart 1994 houdende sociale maatregelen;
5° "aanvullende vergoeding in het kader van het halftijds brugpensioen" : de aanvullende vergoeding betaald aan een werknemer als toeslag bij de uitkeringen toegekend in het raam van het halftijds brugpensioen;
6° "invaliditeitsuitkering" : de invaliditeitsuitkeringen toegekend ter uitvoering van :
- de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
- het koninklijk besluit van 24 oktober 1936 houdende wijziging en samenordening van de statuten der Hulp- en Voorzorgskas voor zeevarenden.
Voor de toepassing van 2°, 3° en 5°, wordt geen rekening gehouden met de vorm of de benaming gegeven aan de aanvullende vergoeding, met het tijdstip of de periodiciteit van de uitbetaling ervan, met haar berekenings- of betalingswijze, noch met de identiteit van de debiteur. Elk bedrag dat aan de gerechtigde wordt uitbetaald als toeslag bij hetgeen wettelijk is voorzien, wordt als een onderdeel van de aanvullende vergoeding beschouwd.
De aanvullende vergoeding bij sommige sociale zekerheidsuitkeringen, zoals omschreven in 3°, die door een derde in plaats van de werkgever wordt uitbetaald, wordt beschouwd als een aanvullende vergoeding die onrechtstreeks door de werkgever wordt betaald.
[1 Voor de toepassing van 2°, 3° en 5°, wordt echter niet als een aanvullende vergoeding bij bepaalde sociale zekerheidsuitkeringen beschouwd, de vergoeding die als loon wordt beschouwd bij toepassing van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en van haar uitvoeringsbesluiten.]1
Voor de toepassing van 3° worden enkel de vergoedingen in aanmerking genomen die worden toegekend door een werkgever die binnen het toepassingsgebied valt van de wet van 5 december 1968 betreffende de paritaire comités en de collectieve arbeidsovereenkomsten.
----------
(1)<W 2009-12-30/01, art. 59, 010; Inwerkingtreding : 01-04-2010>
(2)<W 2012-03-29/08, art. 126, 017; Inwerkingtreding : 01-01-2012>
(3)<W 2012-03-29/08, art. 127, 017; Inwerkingtreding : 01-01-2012>
(4)<W 2012-03-29/08, art. 128, 017; Inwerkingtreding : 01-01-2012>
```

### diverse-provisions-act-2006-12-27-i p-8af47ee58cfb8d5f40eae945 (context by lk-f7cb73bd-ec84-418a-a547-8644c449450b)

```text
(5)<W 2012-03-29/08, art. 129, 017; Inwerkingtreding : 01-01-2012>
```

