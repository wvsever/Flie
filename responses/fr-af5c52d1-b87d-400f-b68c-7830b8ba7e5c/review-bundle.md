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
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 }
]
```

## lk-8247b33f-3c3e-4661-b495-cd5a0385b81f

- inputSha256: `f2ea3c2654d79432169f0022768dcbb5acdda7c3c6310aad81f8f8ea80c36000`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-098d024696723d298aad7a76 (context), economic-law-code-2013/p-27ceb1588b732a9e8f9eae5e (cited), economic-law-code-2013/p-1efe7094e9cea2b38e9d4ca1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8247b33f-3c3e-4661-b495-cd5a0385b81f","kind":"definition","title":"Code of Economic Law art. I.1, 15°: “durable medium” — any means to store personally addressed information accessibly for an adequate period with unchanged reproduction; paper, a received e-mail or a stored electronic document can qualify","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"duurzame gegevensdrager: elk hulpmiddel dat een fysieke persoon of rechtspersoon in staat stelt om persoonlijk aan hem gerichte informatie op te slaan"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"op een wijze die deze informatie voor hem toegankelijk maakt voor toekomstig gebruik gedurende een tijdsduur die is afgestemd op het doel waarvoor de informatie kan dienen, en die een ongewijzigde reproductie van de opgeslagen informatie mogelijk maakt."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"Voor zover deze functionaliteiten bewaard worden, kunnen als duurzame gegevensdrager beschouwd worden het papier of, in een digitale omgeving, een e-mail ontvangen door de bestemmeling of een elektronisch document bewaard op een opslagapparaat of toegevoegd aan een e-mail ontvangen door de bestemmeling"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"Wanneer de uitdrukking \"duurzame gegevensdrager\" voorkomt in een wettelijke of reglementaire bepaling, moet ervan worden uitgegaan dat het begrip gedefinieerd is overeenkomstig de definitie"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"<W 2018-09-20/14, art. 3, 067; Inwerkingtreding : 20-10-2018>"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"<W 2018-09-20/14, art. 3, 067; Inwerkingtreding : 20-10-2018>"}],"actor":{"text":"Anyone who must provide information on a durable medium under a law or regulation (for example information to customers or workers).","evidenceIds":["e4"]},"action":{"text":"A durable medium is any means that lets a person store information addressed personally to him so that it is accessible for future use for a period suited to its purpose and can be reproduced unchanged; paper, a received e-mail, or an electronic document stored on a device or attached to a received e-mail can qualify as long as these functions are kept.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The functions of personal storage, accessibility for an adequate period and unchanged reproduction must be preserved.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Definition inserted by the Act of 20 September 2018, in force 20 October 2018; it applies whenever a law or regulation uses the term.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-3e7e017257813eb61ea0117ffb9a90ef.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Case law of the Court of Justice on websites as durable media was not read. A web page or app screen the recipient cannot store unchanged is probably not a durable medium by this definition.","For Flie: where the company must give a worker or customer a document on a durable medium, an e-mailed PDF or downloadable file the person keeps fits the wording better than a view in the app.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-10-20","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d

- inputSha256: `2e03f5e3c271435f67556c25f321e8e09f258744fce02c5c2973687b2e8a6994`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-a973f6abcbe609f9885a72ae (context), civil-code-book-6-extracontractual-liability-2024/p-4661684563d35abc0df9dfb4 (cited), civil-code-book-6-extracontractual-liability-2024/p-00a77503e2ddd0399cc0eaf7 (context), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (context), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (cited), civil-code-book-6-extracontractual-liability-2024/p-d39cc9d5e81be601ff9c9f6f (context), civil-code-book-6-extracontractual-liability-2024/p-0228f5998925ef0cbc3c5197 (cited), civil-code-book-6-extracontractual-liability-2024/p-612b4d53b1c96413dfcbc23c (context), civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d","kind":"definition","title":"Whoever imports a product into the European Union in the course of its economic activity in order to sell it or transfer its use to others is treated as its producer, with the same liability as the producer and without prejudice to the producer's own liability (Civil Code art. 6.44, first paragraph)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-4661684563d35abc0df9dfb4","quote":"Onverminderd de aansprakelijkheid van de producent, wordt eenieder die, in het kader van zijn economische werkzaamheden, een product in de Europese Unie invoert, met het oogmerk het te verkopen of het gebruik ervan aan derden over te dragen, als producent beschouwd; zijn aansprakelijkheid is dezelfde als die van de producent."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-8fe27332304e4529be7f7d94","quote":"Onder \"product\" wordt verstaan elk lichamelijk roerend goed, ook indien het een bestanddeel vormt van een ander roerend of onroerend goed, of indien het door bestemming onroerend is geworden."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"De producent is uit hoofde van deze afdeling aansprakelijk, tenzij hij bewijst:"},{"id":"e10","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e11","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e12","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e13","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e14","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"A business that, in the course of its economic activity, imports a product into the European Union to sell it or transfer its use to third parties (for example a contractor importing materials from outside the EU to sell or supply them to clients; an import for its own use only is not covered by these words).","evidenceIds":["e1"]},"action":{"text":"Is treated as producer of that product; its liability is the same as the producer's, without prejudice to the producer's own liability.","evidenceIds":["e1"]},"conditions":[{"text":"The product is any tangible movable, also when it forms part of another movable or of an immovable (for example a building product installed in a work) or has become immovable by destination.","evidenceIds":["e2"]}],"exceptions":[{"text":"It escapes liability by proving a defence of art. 6.48 (stated in a separate successor record).","evidenceIds":["e4"]},{"text":"The section does not apply to damage covered by the Act of 22 July 1985 on nuclear liability.","evidenceIds":["e10"]}],"timing":[{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e11","e12","e13"]}],"limitations":["Split in LR5 from lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102; passages p-4661684563d35abc0df9dfb4; section context p-51b8e7c0c9bc2c9c0d3f0e6a, p-8fe27332304e4529be7f7d94, p-bf37b46b3bc6f262ce0cfb77, p-081a4372b3bb2dd5305f326c, p-5ed3ac0901401908de8200c2, p-256d14015834de5090430f52, p-5c1b86978080b012ff456302.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation); its Justel header gives publication on 1 July 2024 and entry into force on 1 January 2025. The archived Act of 22 July 2026 does not amend Book 6; other later amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Section scope: Book 6, chapter 7, section 1 (liability for defective products, arts. 6.41-6.55; the producer is liable for damage caused by a defect in its product, art. 6.41). A product is any tangible movable, also when it forms part of another movable or of an immovable or has become immovable by destination (art. 6.42), so a building product installed in a work remains a product. The section does not apply to damage covered by the nuclear liability Act of 22 July 1985 (art. 6.55) and leaves contractual and other extracontractual claims intact (art. 6.53); several persons liable for the same damage are jointly and severally liable, without prejudice to recourse (art. 6.49). The Act of 25 February 1991 on defective products was repealed by art. 43 of the Act of 7 February 2024; for facts before 1 January 2025 it is not restated here.","The supplier treated as producer (art. 6.44, second paragraph), the defect standard (art. 6.45), the burden of proof (art. 6.47) and the producer's defences (art. 6.48) are separate successor records of the same split.","These articles transpose Directive 85/374/EEC. Directive (EU) 2024/2853 covers products placed on the market or put into service after 9 December 2026 and changes, among others, who is liable, the time to identify a supplier (one month), software as a product and presumptions of defect and causation (lk-7a38237a-2898-4f42-a740-cb3138384436, lk-49c923a4-71cd-4d98-8e07-1b9cc926f59e, lk-86989a7f-7a73-4aee-8919-cb3384c07b4a, lk-a9bd6b8b-4852-44ac-89a9-b67f2a4fc373); it binds the member states. No Belgian transposition is archived, so whether and from when these Book 6 articles change is unknown.","For Flie: if Flie records materials installed per work order, keeping the supplier and producer of each item helps the office answer a request in time; Flie must not judge whether a product is defective or who is liable.","LR5 improvement 2026-12-16: split from the compound record lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the importer treated as producer (art. 6.44, first paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Not stated here because they are separate, independently amendable rules of the section: the ban on excluding or limiting the producer's liability towards the injured party by contract (art. 6.50 § 1) and the exclusion or reduction where the injured party's own fault contributed, but not where a third party's act did (art. 6.50 § 2), for which no separate record exists yet; and the compensable damage, the EUR 500 deductible the King may change, the ten-year lapse and the three-year limitation (arts. 6.51-6.52), recorded in lk-be18b731-4734-456b-b56a-167beb541261.","LR5 improvement 2026-12-16 (final-review fix): two blind Opus final reviews (run-lr5-opus-w8-dd991-fin-a and -b) found that the record still stated arts. 6.50 §§ 1-2, 6.51 § 2 and 6.52 as its condition, exceptions and timing; these were removed with their quotations (former e3, e5-e9, e14, e15), leaving art. 6.44 first paragraph, the art. 6.48 cross-reference, the art. 6.42 product scope, the art. 6.55 nuclear exclusion and the art. 44 timing. The actor example was limited to imports made to sell or transfer use to third parties, as art. 6.44 requires ('met het oogmerk het te verkopen of het gebruik ervan aan derden over te dragen').","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102","evidenceIds":["e1"],"note":"Atomic successor: the importer treated as producer (art. 6.44, first paragraph)."},{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e11"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.44, Art. 6.42, Art. 6.48, Art. 6.55, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-856c1db1-49d8-4904-b3f6-65d72e75ee7a

- inputSha256: `5f62577914b43a5442f9a6a22db45b460546d2de0ac9b33d8725344ea5bbcdee`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d9dbb3b409884e56486ec63e (context), economic-law-code-2013/p-086e4aa6fc1786cd6e53aab0 (cited), economic-law-code-2013/p-ddd2a2974a171c7cce45c4b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-856c1db1-49d8-4904-b3f6-65d72e75ee7a","kind":"deadline","title":"Code of Economic Law art. III.86: every accounting entry refers to a dated supporting document; supporting documents are kept for seven years (original or copy), documents not serving as proof towards third parties for three years","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-086e4aa6fc1786cd6e53aab0","quote":"Elke boeking geschiedt aan de hand van een gedagtekend verantwoordingsstuk, waarnaar zij moet verwijzen."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-086e4aa6fc1786cd6e53aab0","quote":"De verantwoordingsstukken worden methodisch opgeborgen en zeven jaar bewaard, in origineel of in afschrift."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-086e4aa6fc1786cd6e53aab0","quote":"Stukken die niet strekken tot bewijs jegens derden, worden drie jaar bewaard."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-086e4aa6fc1786cd6e53aab0","quote":"Voor verrichtingen van verkoop en dienstverlening in het klein waarvoor geen factuur vereist is, kan de boeking geschieden door middel van een dagelijkse, gezamenlijke inschrijving."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-086e4aa6fc1786cd6e53aab0","quote":"<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>"}],"actor":{"text":"Enterprises with an accounting obligation under art. III.82.","evidenceIds":["e1"]},"action":{"text":"Bases every entry on a dated supporting document it refers to, files supporting documents methodically and keeps them for seven years in original or copy; documents that do not serve as proof towards third parties are kept for three years.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Retail sales and services for which no invoice is required may be entered as a daily global entry.","evidenceIds":["e4"]}],"timing":[{"text":"Seven years for supporting documents; three years for documents not serving as proof towards third parties. The article does not state from when the period runs.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"7 years; 3 years.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-30571bc3e8fddd56a955b8139a6aa80a.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","The start of the seven-year period for supporting documents is not stated in art. III.86; tax law (Income Tax Code art. 315, VAT Code) and social law set their own, possibly longer, retention periods that were not read here. Personal-data minimisation (GDPR art. 5(1)(e)) applies once no retention basis remains.","For Flie: if the company uses Flie exports (time, mileage, work orders) as supporting documents, the company’s own copy of the export must be kept for seven years; Flie’s retention settings for its source records are a separate decision of the company, recorded in Flie’s retention register.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-09","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. III.86. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1

- inputSha256: `1e1f8502ba78e1554103ed727697b1c5e57689246572bb3ddc36fee1c85781e2`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1","kind":"obligation","title":"Producers must take measures suited to their products and services to stay informed of their risks and to be able to act on them, including withdrawal, warnings and recall; the measures include marking the producer's identity and the product or batch reference, unless omission is justified, and, where applicable, sample testing, complaint investigation, a complaints register and informing distributors of product monitoring (Code of Economic Law art. IX.8 § 2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"maatregelen die zijn afgestemd op de kenmerken van de door hen geleverde producten en diensten"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"op de hoogte te kunnen blijven van de risico's van deze producten en diensten;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"de passende acties te kunnen ondernemen om deze risico's te voorkomen, waaronder het uit de handel nemen, het aangepast en doeltreffend waarschuwen van de gebruikers en het terugroepen."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"de vermelding, op het product of op de verpakking ervan, van de identiteit en de contactinformatie van de producent alsmede de referentie van het product of, in voorkomend geval, van de partij waartoe het product behoort, tenzij weglating van die vermelding gerechtvaardigd is"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"het uitvoeren van steekproeven op de in de handel gebrachte producten, het onderzoek van de klachten en, in voorkomend geval, het bijhouden van een klachtenregister"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"het inlichten van de distributeurs door de producent over de bewaking van de producten"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Voor de toepassing van boek IX gelden de volgende definities"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren."},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"\" gebruiker \" : naar gelang het geval de consument, de werkgever of de werknemer;"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"}],"actor":{"text":"Producers within Book IX: the manufacturer of the product or the service provider established in a Member State, and the employer that makes products for use at its own workplace, among the other persons of art. I.10.","evidenceIds":["e1","e2"]},"action":{"text":"Within the scope of their activities, take measures suited to the characteristics of the products and services they supply so that they can stay informed of the risks of those products and services and take appropriate action to prevent them, including withdrawal from the market, adequate and effective warnings to users and recall. The measures include marking the producer's identity and contact details and the product reference or, where relevant, its batch on the product or its packaging, unless omission is justified; and, in all cases where appropriate, sample testing of marketed products, investigating complaints, where relevant keeping a complaints register, and informing distributors of the monitoring of the products.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e9"]},{"text":"Book IX scope (art. I.10, 1° and 12°): a 'product' is any tangible good, new, second-hand or reconditioned, supplied or made available to a user, for payment or free of charge, in a commercial activity or in the context of a service, and also any tangible good that an employer puts into use, or makes, to be made available to a worker for the performance of his work; installations (products assembled so that they function together) are included; second-hand products supplied as antiques and products that must be repaired or reconditioned before use are excluded, provided the supplier clearly informs the person to whom it supplies the product. 'User' means, as the case may be, the consumer, the employer or the worker. Book IX is therefore not limited to consumer products: work equipment an employer provides to its workers is within the definition.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 2). The actions can be made compulsory by the King or by the minister or the minister's delegate under arts. IX.4 and IX.5, which were not read.","For products within Regulation (EU) 2023/988 (applicable from 13 December 2024), assess GPSR Articles 2 and 3(1), the applicable sector-specific requirements and operator duties. Services as such are not products, but products supplied with a service and products reasonably foreseeably used by consumers may meet Article 3(1). A professional-only label does not alone establish exclusion. How EU duties combine with this Book IX duty for the same product and whether Book IX was amended to align were not verified (the archived Code still cites Directive 2001/95/EC). Do not infer universal coexistence. The GPSR art. 3(1) consumer-product definition is the scope of the EU regime, not of Book IX, whose own scope is art. I.10, 1° and 12°.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","For Flie: a construction company acting as service provider might keep complaint and incident records; Flie offers no product-safety register and must not present a record as fulfilling this duty.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Residual QA follow-up to PR #233: archived GPSR Article 3(1) supports the scope qualification; original split-parent history and Belgian obligation retained. No independent approval.","LR5 improvement 2026-12-15: two blind Opus reviews (run-lr5-opus-w5-82fa-a and -b) found the scope condition taken from GPSR art. 3(1) instead of the Book IX definitions. Verified against the archived art. I.10, 1° and 12°: the GPSR condition and its evidence are removed and replaced by the Book IX product and user definitions, which expressly include goods an employer puts into use for its workers and installations; the caution against inferring Book IX coverage of worker-only products contradicted art. I.10, 1° and is corrected. The earlier QA note that GPSR art. 3(1) supports the scope qualification is superseded."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0002198c-1858-4b39-aae4-e1b225b203d6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e17","e18"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.10, Art. IX.8, Art. IX.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-88b6f381-cda3-4040-a58f-939095958a96

- inputSha256: `363a1a48e0063fa75295b5f54f02f44fb121dfb4f917c40bc63569ff3f306b59`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-a973f6abcbe609f9885a72ae (context), civil-code-book-6-extracontractual-liability-2024/p-4661684563d35abc0df9dfb4 (cited), civil-code-book-6-extracontractual-liability-2024/p-00a77503e2ddd0399cc0eaf7 (context), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (context), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (cited), civil-code-book-6-extracontractual-liability-2024/p-d39cc9d5e81be601ff9c9f6f (context), civil-code-book-6-extracontractual-liability-2024/p-0228f5998925ef0cbc3c5197 (cited), civil-code-book-6-extracontractual-liability-2024/p-612b4d53b1c96413dfcbc23c (context), civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88b6f381-cda3-4040-a58f-939095958a96","kind":"definition","title":"The supplier of a product that caused damage is treated as its producer when the producer (for a product made in the EU) or the importer (for a product imported into the EU, even if the producer's name is shown) cannot be identified, unless the supplier tells the injured party within a reasonable time who the producer or importer is or who supplied the product to it (Civil Code art. 6.44, second paragraph)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-4661684563d35abc0df9dfb4","quote":"De leverancier van het product dat de schade heeft veroorzaakt, wordt als producent beschouwd wanneer:"},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-4661684563d35abc0df9dfb4","quote":"in het geval het product vervaardigd is op het grondgebied van een lidstaat van de Europese Unie, niet kan worden vastgesteld wie de producent van het product is, tenzij de leverancier binnen een redelijke termijn aan de benadeelde de identiteit meedeelt van de producent of van degene die hem het product heeft geleverd;"},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-4661684563d35abc0df9dfb4","quote":"in het geval het product ingevoerd is in de Europese Unie, niet kan worden vastgesteld wie de invoerder van het product is, ook al is de naam van de producent aangegeven, tenzij de leverancier binnen een redelijke termijn aan de benadeelde de identiteit meedeelt van de invoerder of van degene die hem het product heeft geleverd."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-8fe27332304e4529be7f7d94","quote":"Onder \"product\" wordt verstaan elk lichamelijk roerend goed, ook indien het een bestanddeel vormt van een ander roerend of onroerend goed, of indien het door bestemming onroerend is geworden."},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"De producent is uit hoofde van deze afdeling aansprakelijk, tenzij hij bewijst:"},{"id":"e11","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e12","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e13","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e14","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e15","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"The supplier of the product that caused the damage (for example an installer or merchant supplying a product it did not make).","evidenceIds":["e1"]},"action":{"text":"To avoid being treated as producer, the supplier tells the injured party, within a reasonable time, the identity of the producer (or, for an imported product, of the importer) or of whoever supplied the product to it.","evidenceIds":["e2","e3"]},"conditions":[{"text":"For a product made in a member state of the EU: the producer cannot be identified.","evidenceIds":["e2"]},{"text":"For a product imported into the EU: the importer cannot be identified, even if the producer's name is shown.","evidenceIds":["e3"]},{"text":"The product is any tangible movable, also when it forms part of another movable or of an immovable (for example a building product installed in a work) or has become immovable by destination.","evidenceIds":["e4"]}],"exceptions":[{"text":"A supplier treated as producer escapes liability by proving a defence of art. 6.48 (stated in a separate successor record).","evidenceIds":["e5"]},{"text":"The section does not apply to damage covered by the Act of 22 July 1985 on nuclear liability.","evidenceIds":["e11"]}],"timing":[{"text":"The identification must be given within a reasonable time; the article sets no fixed period.","evidenceIds":["e2","e3"]},{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e12","e13","e14"]}],"limitations":["Split in LR5 from lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102; passages p-4661684563d35abc0df9dfb4; section context p-51b8e7c0c9bc2c9c0d3f0e6a, p-8fe27332304e4529be7f7d94, p-bf37b46b3bc6f262ce0cfb77, p-081a4372b3bb2dd5305f326c, p-5ed3ac0901401908de8200c2, p-256d14015834de5090430f52, p-5c1b86978080b012ff456302.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation); its Justel header gives publication on 1 July 2024 and entry into force on 1 January 2025. The archived Act of 22 July 2026 does not amend Book 6; other later amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Section scope: Book 6, chapter 7, section 1 (liability for defective products, arts. 6.41-6.55; the producer is liable for damage caused by a defect in its product, art. 6.41). A product is any tangible movable, also when it forms part of another movable or of an immovable or has become immovable by destination (art. 6.42), so a building product installed in a work remains a product. The section does not apply to damage covered by the nuclear liability Act of 22 July 1985 (art. 6.55) and leaves contractual and other extracontractual claims intact (art. 6.53); several persons liable for the same damage are jointly and severally liable, without prejudice to recourse (art. 6.49). The Act of 25 February 1991 on defective products was repealed by art. 43 of the Act of 7 February 2024; for facts before 1 January 2025 it is not restated here.","Whoever presents itself as producer by putting its name, trade mark or other distinguishing feature on the product is itself a producer (art. 6.43), not a supplier under this rule.","These articles transpose Directive 85/374/EEC. Directive (EU) 2024/2853 covers products placed on the market or put into service after 9 December 2026 and changes, among others, who is liable, the time to identify a supplier (one month), software as a product and presumptions of defect and causation (lk-7a38237a-2898-4f42-a740-cb3138384436, lk-49c923a4-71cd-4d98-8e07-1b9cc926f59e, lk-86989a7f-7a73-4aee-8919-cb3384c07b4a, lk-a9bd6b8b-4852-44ac-89a9-b67f2a4fc373); it binds the member states. No Belgian transposition is archived, so whether and from when these Book 6 articles change is unknown.","For Flie: if Flie records materials installed per work order, keeping the supplier and producer of each item helps the office answer a request in time; Flie must not judge whether a product is defective or who is liable.","LR5 improvement 2026-12-16: split from the compound record lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the supplier treated as producer and its identification route (art. 6.44, second paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Not stated here because they are separate, independently amendable rules of the section: the ban on excluding or limiting the producer's liability towards the injured party by contract (art. 6.50 § 1) and the exclusion or reduction where the injured party's own fault contributed, but not where a third party's act did (art. 6.50 § 2), for which no separate record exists yet; and the compensable damage, the EUR 500 deductible the King may change, the ten-year lapse and the three-year limitation (arts. 6.51-6.52), recorded in lk-be18b731-4734-456b-b56a-167beb541261.","Art. 6.44, second paragraph, imposes no duty on the supplier: naming the producer, importer or its own supplier within a reasonable time is the way to avoid being treated as producer ('tenzij de leverancier binnen een redelijke termijn ... meedeelt').","LR5 improvement 2026-12-16 (final-review fix): two blind Opus final reviews (run-lr5-opus-w8-dd991-fin-a and -b) found that the record still stated arts. 6.50 § 2, 6.51 § 2 and 6.52 as its exceptions and timing; these were removed with their quotations (former e6-e10, e15, e16), leaving art. 6.44 second paragraph and its reasonable-time identification route, the art. 6.48 cross-reference, the art. 6.42 product scope, the art. 6.55 nuclear exclusion and the art. 44 timing. Kind changed from obligation to definition because the identification is an option, not a duty.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102","evidenceIds":["e1"],"note":"Atomic successor: the supplier treated as producer and its identification route (art. 6.44, second paragraph)."},{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e12"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.44, Art. 6.42, Art. 6.48, Art. 6.55, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8ad246a3-417b-4d63-b08c-10054d8888b0

- inputSha256: `9121cfcabc3217cf7143301b3aeea47aefe4238bcd322c7ae27462f689e7aaef`
- dependencyDigests: `{}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-bf37b46b3bc6f262ce0cfb77 (context), civil-code-book-6-extracontractual-liability-2024/p-081a4372b3bb2dd5305f326c (cited), civil-code-book-6-extracontractual-liability-2024/p-5ed3ac0901401908de8200c2 (context), civil-code-book-6-extracontractual-liability-2024/p-6b217f247c9efd8befe8ca49 (context), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (cited), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (context), civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (cited), civil-code-book-6-extracontractual-liability-2024/p-53ad92b1a8315d5f54608528 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (cited), civil-code-book-6-extracontractual-liability-2024/p-2521a46bc226c54c9b78d9c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ad246a3-417b-4d63-b08c-10054d8888b0","kind":"definition","title":"Product liability, compensable damage (Civil Code art. 6.51 §§ 1-2, from 1 January 2025): compensation covers damage to persons, including moral damage, and damage to goods only where the goods are ordinarily intended for private use or consumption and were mainly used so by the injured party; damage to the defective product itself is not compensated","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-081a4372b3bb2dd5305f326c","quote":"De schadeloosstelling die uit hoofde van deze afdeling kan worden bekomen, dekt de schade toegebracht aan personen, met inbegrip van morele schade"},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-081a4372b3bb2dd5305f326c","quote":"Schade toegebracht aan goederen levert alleen grond tot schadeloosstelling op indien de goederen gewoonlijk bestemd zijn voor gebruik of verbruik in de priv"},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-081a4372b3bb2dd5305f326c","quote":"en door de benadeelde hoofdzakelijk zijn gebruikt voor gebruik of verbruik in de priv"},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-081a4372b3bb2dd5305f326c","quote":"Schade toegebracht aan het gebrekkig product levert geen grond tot schadeloosstelling op."},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-51b8e7c0c9bc2c9c0d3f0e6a","quote":"De producent is aansprakelijk voor de schade veroorzaakt door een gebrek in zijn product."},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-b2596cb3964db4383b81eb82","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Publicatie: 1 juli 2024"},{"id":"e9","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e10","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e11","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e12","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d81baa1f4204da378bbfefa8","quote":"De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven."},{"id":"e13","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"An injured party claiming from a producer (or a person treated as producer) under the product liability section.","evidenceIds":["e1","e5"]},"action":{"text":"Compensation under the section covers damage to persons, including moral damage, and, subject to the following conditions, damage to goods.","evidenceIds":["e1"]},"conditions":[{"text":"Damage to goods counts only if the goods are ordinarily intended for private use or consumption and the injured party mainly used them for private use or consumption; damage to a construction company's own professional equipment or premises is therefore outside the section.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"No compensation under the section for damage to the defective product itself.","evidenceIds":["e4"]},{"text":"Scope: the rule belongs to Book 6, chapter 7, section 1 'Liability for defective products' (arts. 6.41 to 6.55), under which the producer is liable for damage caused by a defect in its product (art. 6.41). The section does not apply to compensation for damage covered by the Act of 22 July 1985 on third-party liability in the field of nuclear energy and its implementing decrees (art. 6.55).","evidenceIds":["e5","e6"]}],"timing":[{"text":"In force since 1 January 2025: the Act of 7 February 2024 was published on 1 July 2024 and entered into force on the first day of the sixth month after publication (art. 45 and the Justel header). Book 6 applies to facts that may give rise to liability and that occurred after that date, not to the future effects of facts that occurred before it (art. 44); the Act repeals the Product Liability Act of 25 February 1991 (art. 43), which therefore remains the text for facts that occurred before 1 January 2025.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passages p-081a4372b3bb2dd5305f326c, p-5ed3ac0901401908de8200c2, p-256d14015834de5090430f52; arts. 6.41, 6.53, 43, 44 and 45 read as context.","Source: Act of 7 February 2024 inserting Book 6 'Extra-contractual liability' into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation; the Justel page lists no amendment). Later amendments and force on 16 December 2026 were not verified beyond that page. The extraction shows the section sign and accented letters as replacement characters, so some quotes stop before them.","The EUR 500 deductible on damage to goods (art. 6.51 § 2, third sentence, and § 3) is a separate record.","Directive (EU) 2024/2853 (archived) applies to products placed on the market or put into service after 9 December 2026 (art. 2(1)) and binds the member states; no Belgian transposition amending these articles was found in the archive as of 16 December 2026 (see lk-7a38237a-2898-4f42-a740-cb3138384436). For such products the Directive also covers property used for both private and professional purposes and the destruction or corruption of data not used for professional purposes, and sets no deductible (see lk-5c5bf903-4ee9-42c9-ba61-f61923d586b0).","The section leaves the injured party's rights under contractual or other extra-contractual liability law intact (art. 6.53, passage p-7acc945cb623d1d13123b6e6); those regimes have their own damage rules and periods, which this record does not cover. Who counts as producer, importer or supplier (arts. 6.43 and 6.44) is in lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d and lk-88b6f381-cda3-4040-a58f-939095958a96; the producer's defences (art. 6.48) are in lk-6e893595-5fd0-4449-8d1d-e6bf716db696.","For Flie: no behaviour beyond keeping installation dates and product identities per work order, which may help the office answer such a question; Flie computes no compensation or periods.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-be18b731-4734-456b-b56a-167beb541261, which two blind Opus initial reviews (run-lr5-opus-w9-9d0e-a and -b, package lp-9d0eec0047f16c25bb02dd1c, 16 December 2026) found joined several independently amendable rules of arts. 6.51, 6.52 and 6.55; this record keeps the compensable damage of art. 6.51 §§ 1-2. Each successor adds the section's scope (art. 6.41), the nuclear exclusion (art. 6.55), the transition of art. 44 and the repeal of the Act of 25 February 1991 (art. 43). Quotations re-checked against the archived text."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-be18b731-4734-456b-b56a-167beb541261","evidenceIds":["e1","e2","e4"],"note":"Atomic successor: art. 6.51 §§ 1-2 (compensable damage, private-use condition, defective product excluded)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.51, Art. 6.41, Art. 6.55, Art. 45, Art. 44, Art. 43."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6

- inputSha256: `f2da3bdad22a56f242965ebc582f5e7a6377ec77d647d3071b9cbad0296e67c2`
- dependencyDigests: `{}`
- passages: civil-code-book-8-evidence-2019/p-66cd76ad3fe213050431ba1d (context), civil-code-book-8-evidence-2019/p-8adf05031e45a7b43f12c71a (cited), civil-code-book-8-evidence-2019/p-61c17408840e34f83fe33673 (cited), civil-code-book-8-evidence-2019/p-498a3c8deb1d6748282b93af (cited), civil-code-book-8-evidence-2019/p-73c2c6d0caa0e7423431d2df (cited), civil-code-book-8-evidence-2019/p-25be979a1109d8a80dea671f (cited), civil-code-book-8-evidence-2019/p-393cd4da0f2ee842798479f1 (context), civil-code-book-8-evidence-2019/p-43dd546d1aa7c650edafa7c6 (context), civil-code-book-8-evidence-2019/p-12617943993343293eab3349 (cited), civil-code-book-8-evidence-2019/p-9dd8357cd6a28774e986e303 (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6","kind":"threshold","title":"Civil Code Book 8 art. 8.9: a legal act of EUR 3,500 or more must be proven by a signed writing; for continuing contracts the value is the remuneration over at most one year (with exceptions in arts. 8.10 to 8.13)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"De rechtshandeling met betrekking tot een som of een waarde die gelijk is aan of hoger is dan 3 500,00 euro, moet door de partijen worden bewezen door een ondertekend geschrift."},{"id":"e2","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"Het bewijs boven of tegen een ondertekend geschrift kan enkel worden geleverd door een ander ondertekend geschrift"},{"id":"e3","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"Voor duurcontracten is de waarde die in rekening moet worden genomen, de totale waarde van de vergoedingen van de prestaties voor een maximale duur van"},{"id":"e4","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"mag het bewijs geleverd worden met alle bewijsmiddelen."},{"id":"e5","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-61c17408840e34f83fe33673","quote":"kan het bewijs van een eenzijdige rechtshandeling met alle bewijsmiddelen worden geleverd."},{"id":"e6","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-25be979a1109d8a80dea671f","quote":"kan het ondertekend geschrift worden vervangen door een bekentenis, een beslissende eed of een begin van bewijs door geschrift voor zover dit laatste wordt aangevuld met een ander bewijsmiddel."},{"id":"e7","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-12617943993343293eab3349","quote":"zijn alle regels van dit boek van aanvullend recht."},{"id":"e8","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"Dat bedrag kan worden aangepast bij een koninklijk besluit"},{"id":"e9","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"Bewijs kan tussen ondernemingen of tegen ondernemingen, zoals omschreven in artikel I.1, eerste lid van het Wetboek economisch recht worden geleverd door alle bewijsmiddelen"},{"id":"e10","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-73c2c6d0caa0e7423431d2df","quote":"De in artikel 8.9 bedoelde regels lijden uitzondering in geval van"},{"id":"e11","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-73c2c6d0caa0e7423431d2df","quote":"morele onmogelijkheid zich een akte te verschaffen of indien het gebruikelijk is geen akte op te stellen."},{"id":"e12","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-73c2c6d0caa0e7423431d2df","quote":"Hetzelfde geldt wanneer de akte verloren is gegaan door overmacht."},{"id":"e13","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"}],"actor":{"text":"Parties to a legal act (for example a contract for works or services) who must prove it, in particular where one party is not an enterprise.","evidenceIds":["e1"]},"action":{"text":"Proves a legal act concerning a sum or value of EUR 3,500 or more by a signed writing; proof beyond or against a signed writing requires another signed writing, even below that amount.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For continuing contracts the value counted is the total remuneration for at most one year; where the value cannot be determined when the act arises, all means of proof are allowed.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Unilateral legal acts may be proven by all means (art. 8.10), subject to statutory exceptions.","evidenceIds":["e5"]},{"text":"The signed writing may be replaced by a confession, a decisive oath, or a beginning of proof in writing supplemented by another means of proof (art. 8.13).","evidenceIds":["e6"]},{"text":"Book 8 rules other than its definitions are supplementary law (art. 8.2), so parties may agree otherwise unless the law provides differently; between and against enterprises art. 8.11 allows all means of proof (separate proposition).","evidenceIds":["e7","e9"]},{"text":"The rules of art. 8.9 do not apply where it is materially or morally impossible to obtain a deed, where it is customary not to draw one up, or where the deed was lost through force majeure (art. 8.12).","evidenceIds":["e10","e11","e12"]}],"quantities":[{"text":"EUR 3,500 threshold, adjustable by royal decree; one-year cap on the value counted for continuing contracts.","evidenceIds":["e1","e3","e8"]}],"limitations":["Research package rq-0bafa4566b03525f124c5518b7d4f375.","Civil Code Book 8 (Act of 13 April 2019), in force 1 November 2020 according to the archived Justel header; the archived consolidation is updated to 29 March 2024. Later amendments, if any, were not checked.","Whether a royal decree has changed the EUR 3,500 amount was not checked.","For Flie, the threshold matters mainly for jobs for private (consumer) customers: a quote or work order accepted in the app is only a signed writing if it carries a signature in the sense of art. 8.1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 8.9, Art. 8.10, Art. 8.13, Art. 8.2, Art. 8.11, Art. 8.12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab3eb85b-2935-4956-a6a0-714978a8f76e

- inputSha256: `8222513b09d35d5f9ec3b843c1fc340c2b0249eb06d0ac9145e1fb774572d58c`
- dependencyDigests: `{}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-5d5c9cd83352f7244efdb404 (context), civil-code-book-6-extracontractual-liability-2024/p-4abcfc5c187b8d9b9f262e31 (cited), civil-code-book-6-extracontractual-liability-2024/p-d14e864c7abb44f092d49a2d (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab3eb85b-2935-4956-a6a0-714978a8f76e","kind":"obligation","title":"Restoration in kind of extracontractual damage (Civil Code art. 6.33): restoration in kind aims to actually undo the harmful consequences; the court may change the parties' legal situation, order measures by the liable person or by a third party at its cost, or authorise the injured party to act in its place; it is ordered when the injured party claims it unless impossible, manifestly unreasonable, requiring coercion of the person or contrary to human dignity; the liable person may offer restoration in kind, which the injured party may refuse for good reasons","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-4abcfc5c187b8d9b9f262e31","quote":"Het herstel in natura strekt ertoe de schadelijke gevolgen van een tot aansprakelijkheid leidend feit in werkelijkheid ongedaan te maken."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-4abcfc5c187b8d9b9f262e31","quote":"De rechter kan hiertoe de rechtstoestand van partijen wijzigen of bevel geven maatregelen uit te voeren door de aansprakelijke of, op diens kosten, door een derde en kan de benadeelde machtigen zich hiervoor in de plaats te stellen van de aansprakelijke."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-4abcfc5c187b8d9b9f262e31","quote":"Wanneer de benadeelde dit vordert, wordt het herstel in natura bevolen, tenzij dit onmogelijk of kennelijk onredelijk is, de uitoefening van dwang op de persoon van de aansprakelijke vereist of in strijd is met de menselijke waardigheid."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-4abcfc5c187b8d9b9f262e31","quote":"De aansprakelijke kan aanbieden om de schade in natura te herstellen. De benadeelde kan evenwel dit aanbod weigeren indien hij hiervoor gegronde redenen heeft."},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"A person liable for extracontractual damage and the injured party.","evidenceIds":["e2","e4"]},"action":{"text":"Restoration in kind aims to actually undo the harmful consequences; the liable person may offer to repair the damage in kind.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The court may change the parties' legal situation, order measures by the liable person or, at its cost, by a third party, or authorise the injured party to act in its place.","evidenceIds":["e2"]},{"text":"When the injured party claims restoration in kind it is ordered.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not ordered when impossible or manifestly unreasonable, when it requires coercion of the liable person or is contrary to human dignity.","evidenceIds":["e3"]},{"text":"The injured party may refuse an offer of restoration in kind for good reasons.","evidenceIds":["e4"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passage p-4abcfc5c187b8d9b9f262e31.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (Justel Dutch text; Gazette 1 July 2024, in force 1 January 2025 per the source register). Later amendments and force on 9 December 2026 were not verified.","Damage valuation (arts. 6.34 and following) was not read.","For Flie: when a company offers to repair damage it caused (for example to a neighbour's property), the repair can be planned as an ordinary work order; Flie does not decide whether an offer may be refused.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.33."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4fbb1e8-e82f-412a-bba3-23d1d3bb4831

- inputSha256: `8c8542bfce9bbca6d6c546127ab68b8192e1d8c129ecdf02c325448a9ea4e209`
- dependencyDigests: `{}`
- passages: crossroads-bank-act-1990/p-df7eef567bfb20ac72583edf (context), crossroads-bank-act-1990/p-f2d1bffb5c3ec12168c08b8b (cited), crossroads-bank-act-1990/p-ab0af36e3e46f33a81f5c4cc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4fbb1e8-e82f-412a-bba3-23d1d3bb4831","kind":"exception","title":"Crossroads Bank for Social Security Act art. 14: social personal data pass via the Crossroads Bank, except communications to or by employers and others who must process them for their social-security obligations, and to or by the data subjects","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"De mededeling van sociale gegevens van persoonlijke aard door of aan instellingen van sociale zekerheid gebeurt met tussenkomst van de Kruispuntbank behalve indien het gaat om een mededeling respectievelijk aan of door volgende personen"},{"id":"e2","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"de personen waarop de gegevens betrekking hebben, hun wettelijke vertegenwoordigers, evenals degenen die door hen uitdrukkelijk werden gemachtigd om de gegevens (te verwerken)"},{"id":"e3","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"de personen, andere dan de instellingen van sociale zekerheid, (die de betrokken gegevens moeten verwerken met het oog op het vervullen van hun verplichtingen inzake sociale zekerheid), hun aangestelden of lasthebbers"},{"id":"e4","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"de personen aan wie door de in 2"},{"id":"e5","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"De machtigingen (bedoeld in het (eerste lid, 1"},{"id":"e6","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"worden schriftelijk gegeven en kunnen een maximale geldigheidsduur bepalen."},{"id":"e7","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"hun aangestelden of lasthebbers, of degenen die door hen uitdrukkelijk werden gemachtigd om de gegevens (te verwerken)"},{"id":"e8","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"de instellingen naar buitenlands recht in het kader van de toepassing van de internationale overeenkomsten inzake sociale zekerheid"},{"id":"e9","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"in de gevallen bepaald door de Koning, de instellingen van sociale zekerheid, hun aangestelden of lasthebbers, evenals degenen die door hen uitdrukkelijk werden gemachtigd om de gegevens (te verwerken), voor de vervulling van hun taken"},{"id":"e10","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"volgens de nadere regels bepaald door de Koning, het Rekenhof, voor zover het op een gemotiveerde wijze kan aantonen dat het voor de vervulling van zijn door de regelgeving opgelegde taken wenselijk is dat de mededeling zonder de tussenkomst van de Kruispuntbank verloopt."},{"id":"e11","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"(2)<W 2026-06-28/05, art. 3, 042; Inwerkingtreding : 18-07-2026>"},{"id":"e12","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"geschiedt door bemiddeling van het Nationaal Intermutualistisch College en zonder bemiddeling van de Kruispuntbank."},{"id":"e13","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"kan op voorstel van de Kruispuntbank voorzien in een vrijstelling van de in het eerste lid bedoelde tussenkomst van de Kruispuntbank, voor zover deze tussenkomst geen toegevoegde waarde kan bieden."},{"id":"e14","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"aan of door een andere instantie van dezelfde Gemeenschap of hetzelfde Gewest gebeurt niet met de tussenkomst van de Kruispuntbank, tenzij deze instanties hierom verzoeken."},{"id":"e15","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"De Koning kan de voorwaarden bepalen waaronder de in het eerste lid bedoelde machtigingen worden verleend."},{"id":"e16","sourceId":"crossroads-bank-act-1990","passageId":"p-f2d1bffb5c3ec12168c08b8b","quote":"<W 2026-06-28/05, art. 3, 042; Inwerkingtreding : 18-07-2026>"}],"actor":{"text":"Social-security institutions communicating social personal data, and persons such as employers who must process those data to fulfil their social-security obligations.","evidenceIds":["e1","e3"]},"action":{"text":"Communications of social personal data by or to social-security institutions go through the Crossroads Bank, except, among the exceptions of art. 14, first paragraph, communications to or by the data subjects (and their legal representatives or the persons they expressly authorise) (1°), persons other than social-security institutions who must process the data to fulfil their social-security obligations, their appointees or mandataries, or the persons they expressly authorise (2°), and those to whom such persons entrust work in subcontracting for the application of social security (3°). The other exceptions of art. 14 are listed under exceptions; this list is not a complete description of when the Crossroads Bank must intervene.","evidenceIds":["e1","e2","e3","e7","e4"]},"conditions":[{"text":"The authorisations referred to in art. 14, first paragraph, 1°, 2° and 5° are given in writing and may set a maximum validity; the King may set the conditions under which they are granted.","evidenceIds":["e5","e6","e15"]}],"exceptions":[{"text":"4°: communications to or by institutions under foreign law in the application of international social-security agreements.","evidenceIds":["e8"]},{"text":"5°: in the cases set by the King, communications to or by the social-security institutions, their appointees or mandataries and persons they expressly authorise, for the performance of their tasks.","evidenceIds":["e9"]},{"text":"6°: under detailed rules set by the King, communications to or by the Court of Audit, insofar as it shows with reasons that communication without the Crossroads Bank is desirable for its statutory tasks.","evidenceIds":["e10"]},{"text":"Communications by insurance institutions to care providers and pricing services of the social personal data they need under the compulsory health-care insurance act, covered by an authorisation in principle under art. 15, go through the National Intermutualist College and not the Crossroads Bank.","evidenceIds":["e12"]},{"text":"The social security and health chamber of the information security committee may, on a proposal of the Crossroads Bank, exempt a communication from the intervention of the Crossroads Bank insofar as that intervention can add no value.","evidenceIds":["e13"]},{"text":"A communication by or to a body of a Community or Region voluntarily integrated in the network under art. 18, to or by another body of the same Community or Region, does not go through the Crossroads Bank unless those bodies ask for it.","evidenceIds":["e14"]}],"timing":[{"text":"The Court of Audit exception (6°) was inserted by the Act of 28 June 2026, art. 3, in force on 18 July 2026 according to the Justel amendment note; before that date it did not exist.","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-1e98d0e49ea8f785f3d82522d174155a. Extracted text contains encoding replacement characters for the degree sign (1°, 2°); quotes stop before them.","Act of 15 January 1990 on the Crossroads Bank for Social Security as consolidated in Justel (text updated to 8 July 2026); later changes were not checked.","The art. 15 deliberation requirement of the information security committee and the royal decrees implementing art. 14 were not read in detail. Whether a payroll bureau or a tool like Flie acting for the employer is an “agent or mandatary” is a qualification question not resolved here.","For Flie: an employer exchanging data directly with social-security institutions (for example through official attendance or payroll channels) falls under the 2° exception; Flie itself sends no real government requests without authorisation.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w7-a650-a and -b, package lp-a6502b1843bbdf9046e4a1be) found that the action listed only exceptions 1° to 3° as if exhaustive. All exceptions of art. 14 as consolidated (4°, 5°, 6°, the National Intermutualist College route, the committee exemption and the Community/Region rule), the 'persons expressly authorised' limb of 2°, the King's power to set authorisation conditions and the 18 July 2026 commencement of 6° are now stated from the archived text. The royal decrees setting the 5° and 6° cases were not read; what they cover stays unknown.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-18","evidenceIds":["e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 14. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2

- inputSha256: `edb7ade7c1c72da9c4d5080049d35b6e808eb21e154bad1eac7415593fcfb49c`
- dependencyDigests: `{}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-bf37b46b3bc6f262ce0cfb77 (context), civil-code-book-6-extracontractual-liability-2024/p-081a4372b3bb2dd5305f326c (cited), civil-code-book-6-extracontractual-liability-2024/p-5ed3ac0901401908de8200c2 (context), civil-code-book-6-extracontractual-liability-2024/p-6b217f247c9efd8befe8ca49 (context), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (cited), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (context), civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (cited), civil-code-book-6-extracontractual-liability-2024/p-53ad92b1a8315d5f54608528 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (cited), civil-code-book-6-extracontractual-liability-2024/p-2521a46bc226c54c9b78d9c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2","kind":"threshold","title":"Product liability, deductible (Civil Code art. 6.51 § 2, third sentence, and § 3, from 1 January 2025): compensation for damage to goods is owed only after deduction of a deductible of EUR 500, an amount the King may change to follow Council decisions under art. 18.2 of Directive 85/374/EEC","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-081a4372b3bb2dd5305f326c","quote":"Schadeloosstelling voor schade toegebracht aan goederen is slechts verschuldigd onder aftrek van een franchise van vijfhonderd euro."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-081a4372b3bb2dd5305f326c","quote":"De Koning kan het in paragraaf 2 bepaalde bedrag wijzigen teneinde het in overeenstemming te brengen met de besluiten die de Raad heeft vastgesteld met toepassing van artikel 18.2 van de Richtlijn 85/374/EEG"},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-51b8e7c0c9bc2c9c0d3f0e6a","quote":"De producent is aansprakelijk voor de schade veroorzaakt door een gebrek in zijn product."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-b2596cb3964db4383b81eb82","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Publicatie: 1 juli 2024"},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e9","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d81baa1f4204da378bbfefa8","quote":"De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven."},{"id":"e11","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"An injured party claiming compensation for damage to goods under the product liability section, and the producer from whom it claims.","evidenceIds":["e1","e3"]},"action":{"text":"Compensation for damage to goods is owed only after deduction of a deductible (franchise) of EUR 500.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to damage to goods that qualifies under art. 6.51 § 2 (goods ordinarily intended for, and mainly used for, private use or consumption); damage to persons is not subject to the deductible.","evidenceIds":["e1"]}],"exceptions":[{"text":"Scope: the rule belongs to Book 6, chapter 7, section 1 'Liability for defective products' (arts. 6.41 to 6.55), under which the producer is liable for damage caused by a defect in its product (art. 6.41). The section does not apply to compensation for damage covered by the Act of 22 July 1985 on third-party liability in the field of nuclear energy and its implementing decrees (art. 6.55).","evidenceIds":["e3","e4"]}],"timing":[{"text":"In force since 1 January 2025: the Act of 7 February 2024 was published on 1 July 2024 and entered into force on the first day of the sixth month after publication (art. 45 and the Justel header). Book 6 applies to facts that may give rise to liability and that occurred after that date, not to the future effects of facts that occurred before it (art. 44); the Act repeals the Product Liability Act of 25 February 1991 (art. 43), which therefore remains the text for facts that occurred before 1 January 2025.","evidenceIds":["e5","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Deductible of EUR 500 on damage to goods; the King may change this amount to bring it in line with Council decisions under art. 18.2 of Directive 85/374/EEC (art. 6.51 § 3).","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passages p-081a4372b3bb2dd5305f326c, p-5ed3ac0901401908de8200c2, p-256d14015834de5090430f52; arts. 6.41, 6.53, 43, 44 and 45 read as context.","Source: Act of 7 February 2024 inserting Book 6 'Extra-contractual liability' into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation; the Justel page lists no amendment). Later amendments and force on 16 December 2026 were not verified beyond that page. The extraction shows the section sign and accented letters as replacement characters, so some quotes stop before them.","No royal decree changing the amount was searched for; the amount stated is the one in the archived Act. The compensable damage itself (art. 6.51 §§ 1-2) is a separate record.","Directive (EU) 2024/2853 (archived) applies to products placed on the market or put into service after 9 December 2026 (art. 2(1)) and binds the member states; no Belgian transposition amending these articles was found in the archive as of 16 December 2026 (see lk-7a38237a-2898-4f42-a740-cb3138384436). For such products the Directive sets no deductible (see lk-5c5bf903-4ee9-42c9-ba61-f61923d586b0).","The section leaves the injured party's rights under contractual or other extra-contractual liability law intact (art. 6.53, passage p-7acc945cb623d1d13123b6e6); those regimes have their own damage rules and periods, which this record does not cover. Who counts as producer, importer or supplier (arts. 6.43 and 6.44) is in lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d and lk-88b6f381-cda3-4040-a58f-939095958a96; the producer's defences (art. 6.48) are in lk-6e893595-5fd0-4449-8d1d-e6bf716db696.","For Flie: no behaviour beyond keeping installation dates and product identities per work order, which may help the office answer such a question; Flie computes no compensation or periods.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-be18b731-4734-456b-b56a-167beb541261, which two blind Opus initial reviews (run-lr5-opus-w9-9d0e-a and -b, package lp-9d0eec0047f16c25bb02dd1c, 16 December 2026) found joined several independently amendable rules of arts. 6.51, 6.52 and 6.55; this record keeps the EUR 500 deductible and the King's power to change it. Each successor adds the section's scope (art. 6.41), the nuclear exclusion (art. 6.55), the transition of art. 44 and the repeal of the Act of 25 February 1991 (art. 43). Quotations re-checked against the archived text."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-be18b731-4734-456b-b56a-167beb541261","evidenceIds":["e1"],"note":"Atomic successor: art. 6.51 § 2, third sentence, and § 3 (EUR 500 deductible, amendable by the King)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.51, Art. 6.41, Art. 6.55, Art. 45, Art. 44, Art. 43."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c60c9723-20cc-456f-909b-de044ef833c2

- inputSha256: `4225d07a71b28c69929348e2b3b6164caa0ff7363e532e67ce0b9de96646936b`
- dependencyDigests: `{}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-081a4372b3bb2dd5305f326c (context), civil-code-book-6-extracontractual-liability-2024/p-5ed3ac0901401908de8200c2 (cited), civil-code-book-6-extracontractual-liability-2024/p-7acc945cb623d1d13123b6e6 (context), civil-code-book-6-extracontractual-liability-2024/p-00a77503e2ddd0399cc0eaf7 (context), civil-code-book-6-extracontractual-liability-2024/p-8ef38ee7b5d23f007d509644 (cited), civil-code-book-6-extracontractual-liability-2024/p-d39cc9d5e81be601ff9c9f6f (context), civil-code-1804-limitation-part/p-120d20bd69fec184cb5bbd9b (context), civil-code-1804-limitation-part/p-0a9379ce44dc4480fb0560b3 (cited), civil-code-1804-limitation-part/p-5a40f213e4725ed835df6c0e (context), civil-code-book-6-extracontractual-liability-2024/p-6b217f247c9efd8befe8ca49 (context), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (cited), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (context), civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (cited), civil-code-book-6-extracontractual-liability-2024/p-53ad92b1a8315d5f54608528 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (cited), civil-code-book-6-extracontractual-liability-2024/p-2521a46bc226c54c9b78d9c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c60c9723-20cc-456f-909b-de044ef833c2","kind":"deadline","title":"Product liability, ten-year lapse (Civil Code art. 6.52 § 1, from 1 January 2025): the injured party's right to compensation from the producer under the product liability section lapses ten years after the day the producer put the product into circulation, unless the injured party brought legal proceedings under the section within that period","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5ed3ac0901401908de8200c2","quote":"Onverminderd artikel 2277ter van het oud Burgerlijk Wetboek, vervalt het recht van de benadeelde om van de producent schadevergoeding te bekomen uit hoofde van deze afdeling na een termijn van tien jaar, te rekenen van de dag waarop deze het product in het verkeer heeft gebracht, tenzij de benadeelde gedurende die periode op grond van deze afdeling een gerechtelijke procedure heeft ingesteld."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-8ef38ee7b5d23f007d509644","quote":"Onder \"in het verkeer brengen\" wordt verstaan de eerste daad waaruit de bedoeling van de producent blijkt om aan het product de bestemming te verlenen die hij aan dat product geeft door overdracht aan derden of door gebruik ten behoeve van laatstgenoemden."},{"id":"e3","sourceId":"civil-code-1804-limitation-part","passageId":"p-0a9379ce44dc4480fb0560b3","quote":"Rechtsvorderingen ingesteld door publieke overheden tot vergoeding van de kosten voor maatregelen tot voorkoming en tot het herstel van milieuschade verjaren door verloop van vijf jaar vanaf de dag waarop de maatregelen geheel zijn voltooid"},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-51b8e7c0c9bc2c9c0d3f0e6a","quote":"De producent is aansprakelijk voor de schade veroorzaakt door een gebrek in zijn product."},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-b2596cb3964db4383b81eb82","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Publicatie: 1 juli 2024"},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e9","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e11","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d81baa1f4204da378bbfefa8","quote":"De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven."},{"id":"e12","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e13","sourceId":"civil-code-1804-limitation-part","passageId":"p-0a9379ce44dc4480fb0560b3","quote":"<Ingevoegd bij W 2007-04-25/38, art. 216; Inwerkingtreding : 18-05-2007>"}],"actor":{"text":"An injured party with a claim against a producer under the product liability section.","evidenceIds":["e1"]},"action":{"text":"Loses the right to compensation from the producer under the section once ten years have passed since the producer put the product into circulation, unless it brought legal proceedings under the section within that period.","evidenceIds":["e1"]},"conditions":[{"text":"Putting into circulation is the producer's first act showing its intention to give the product its intended purpose by transfer to third parties or use for their benefit (art. 6.46).","evidenceIds":["e2"]}],"exceptions":[{"text":"The right does not lapse if the injured party brought legal proceedings under the section within the ten years.","evidenceIds":["e1"]},{"text":"The period applies without prejudice to art. 2277ter of the old Civil Code, the limitation of actions by public authorities for the costs of preventing and repairing environmental damage.","evidenceIds":["e1","e3"]},{"text":"Scope: the rule belongs to Book 6, chapter 7, section 1 'Liability for defective products' (arts. 6.41 to 6.55), under which the producer is liable for damage caused by a defect in its product (art. 6.41). The section does not apply to compensation for damage covered by the Act of 22 July 1985 on third-party liability in the field of nuclear energy and its implementing decrees (art. 6.55).","evidenceIds":["e4","e5"]}],"timing":[{"text":"In force since 1 January 2025: the Act of 7 February 2024 was published on 1 July 2024 and entered into force on the first day of the sixth month after publication (art. 45 and the Justel header). Book 6 applies to facts that may give rise to liability and that occurred after that date, not to the future effects of facts that occurred before it (art. 44); the Act repeals the Product Liability Act of 25 February 1991 (art. 43), which therefore remains the text for facts that occurred before 1 January 2025.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passages p-081a4372b3bb2dd5305f326c, p-5ed3ac0901401908de8200c2, p-256d14015834de5090430f52; arts. 6.41, 6.53, 43, 44 and 45 read as context.","Source: Act of 7 February 2024 inserting Book 6 'Extra-contractual liability' into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation; the Justel page lists no amendment). Later amendments and force on 16 December 2026 were not verified beyond that page. The extraction shows the section sign and accented letters as replacement characters, so some quotes stop before them.","Art. 6.52 applies 'without prejudice to' art. 2277ter of the old Civil Code (e3; civil-code-1804-limitation-part, Justel consolidated text): that article sets a five-year limitation, counted from completion of the measures or identification of the liable person if later, and a thirty-year long-stop, for actions by public authorities to recover the costs of preventing and repairing environmental damage. How it interacts with the product-liability periods was not researched.","The three-year limitation of the action (art. 6.52 § 2) is a separate record.","Directive (EU) 2024/2853 (archived) applies to products placed on the market or put into service after 9 December 2026 (art. 2(1)) and binds the member states; no Belgian transposition amending these articles was found in the archive as of 16 December 2026 (see lk-7a38237a-2898-4f42-a740-cb3138384436). For such products the Directive keeps a ten-year expiry but extends it to 25 years for latent personal injury and starts a new period after a substantial modification (see lk-00a2255d-7fa7-4f4f-ac8a-e429f1196e95).","The section leaves the injured party's rights under contractual or other extra-contractual liability law intact (art. 6.53, passage p-7acc945cb623d1d13123b6e6); those regimes have their own damage rules and periods, which this record does not cover. Who counts as producer, importer or supplier (arts. 6.43 and 6.44) is in lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d and lk-88b6f381-cda3-4040-a58f-939095958a96; the producer's defences (art. 6.48) are in lk-6e893595-5fd0-4449-8d1d-e6bf716db696.","For Flie: no behaviour beyond keeping installation dates and product identities per work order, which may help the office answer such a question; Flie computes no compensation or periods.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-be18b731-4734-456b-b56a-167beb541261, which two blind Opus initial reviews (run-lr5-opus-w9-9d0e-a and -b, package lp-9d0eec0047f16c25bb02dd1c, 16 December 2026) found joined several independently amendable rules of arts. 6.51, 6.52 and 6.55; this record keeps the ten-year lapse of art. 6.52 § 1, adds the definition of putting into circulation (art. 6.46) and states what art. 2277ter covers. Each successor adds the section's scope (art. 6.41), the nuclear exclusion (art. 6.55), the transition of art. 44 and the repeal of the Act of 25 February 1991 (art. 43). Quotations re-checked against the archived text."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-be18b731-4734-456b-b56a-167beb541261","evidenceIds":["e1"],"note":"Atomic successor: art. 6.52 § 1 (ten-year lapse from putting into circulation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e12","e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.52, Art. 6.46, Art. 6.41, Art. 6.55, Art. 45, Art. 44, Art. 43, Art. 2277ter."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c79f43a2-fceb-4829-bf96-500f48c9c39e

- inputSha256: `54e2626e7ddaec77a8eaa9f6bc3a24da447de56ca26da5e262d7aa060df00b0d`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-1b7d11b29569135bef1290f1 (context), economic-law-code-2013/p-fbd45b537d20957570f96354 (cited), economic-law-code-2013/p-942f8df7963940869fc0d5dc (context), economic-law-code-2013/p-2782542af267046fd61f838d (context), economic-law-code-2013/p-18689bb15bad5ab56a05b439 (cited), economic-law-code-2013/p-d8f53c647e1c999a1d226d1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c79f43a2-fceb-4829-bf96-500f48c9c39e","kind":"obligation","title":"Code of Economic Law art. III.23: registered entities must use their enterprise number in all dealings with administrative and judicial authorities","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-fbd45b537d20957570f96354","quote":"Het gebruik van het ondernemingsnummer is verplicht in de betrekkingen die de [2 geregistreerde entiteiten]2 hebben met de administratieve en rechterlijke overheden"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-fbd45b537d20957570f96354","quote":"opdat het ondernemings- en vestigingseenheidsnummer een sleutel vormt"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-18689bb15bad5ab56a05b439","quote":"geregistreerde entiteit]2 : elke entiteit die zich dient in te schrijven in de Kruispuntbank van Ondernemingen krachtens artikel III.16;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-fbd45b537d20957570f96354","quote":"<W 2018-04-15/14, art. 56, 059; Inwerkingtreding : 01-11-2018>"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-18689bb15bad5ab56a05b439","quote":"<W 2018-04-15/14, art. 37, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Registered entities, i.e. every entity that must register in the Crossroads Bank for Enterprises (KBO/BCE) under art. III.16.","evidenceIds":["e1","e3"]},"action":{"text":"Uses its enterprise number in its dealings with administrative and judicial authorities.","evidenceIds":["e1"]},"conditions":[{"text":"Authorities designated under art. III.19 take measures so that the enterprise and establishment-unit numbers serve as a key to KBO data and to their own registers.","evidenceIds":["e2"]}],"limitations":["Research package rq-91fe6a3442b2b89c322cc8a50bd0d77b; the definition of registered entity is from art. I.4, 1° (package rq-3e7e017257813eb61ea0117ffb9a90ef).","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","For Flie: government adapters (official attendance, declarations of works) identify the company by enterprise number and sites or establishments by establishment-unit number where the official contract asks for them; this proposition does not establish the format of any official interface.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. III.23, Art. I.4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f

- inputSha256: `cebfcd46742321ed0812fcafb536eec929b041578bcedf6e8baa9ac6553666a3`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-4661684563d35abc0df9dfb4 (context), civil-code-book-6-extracontractual-liability-2024/p-00a77503e2ddd0399cc0eaf7 (cited), civil-code-book-6-extracontractual-liability-2024/p-8ef38ee7b5d23f007d509644 (cited), civil-code-book-6-extracontractual-liability-2024/p-d39cc9d5e81be601ff9c9f6f (context), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (context), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (cited), civil-code-book-6-extracontractual-liability-2024/p-a973f6abcbe609f9885a72ae (context), civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f","kind":"definition","title":"For product liability a product is defective when it does not provide the safety one is entitled to expect, taking all circumstances into account, in particular its presentation, its normal or reasonably foreseeable use and the time it was put into circulation; it is not defective solely because a better product was later put into circulation (Civil Code art. 6.45)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-00a77503e2ddd0399cc0eaf7","quote":"Een product is gebrekkig wanneer het niet de veiligheid biedt die men gerechtigd is te verwachten, alle omstandigheden in aanmerking genomen, met name:"},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-00a77503e2ddd0399cc0eaf7","quote":"de presentatie van het product;"},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-00a77503e2ddd0399cc0eaf7","quote":"het normaal of redelijkerwijze voorzienbaar gebruik van het product;"},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-00a77503e2ddd0399cc0eaf7","quote":"het tijdstip waarop het product in het verkeer is gebracht."},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-8ef38ee7b5d23f007d509644","quote":"Onder \"in het verkeer brengen\" wordt verstaan de eerste daad waaruit de bedoeling van de producent blijkt om aan het product de bestemming te verlenen die hij aan dat product geeft door overdracht aan derden of door gebruik ten behoeve van laatstgenoemden."},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-8fe27332304e4529be7f7d94","quote":"Onder \"product\" wordt verstaan elk lichamelijk roerend goed, ook indien het een bestanddeel vormt van een ander roerend of onroerend goed, of indien het door bestemming onroerend is geworden."},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-00a77503e2ddd0399cc0eaf7","quote":"Een product mag niet als gebrekkig worden beschouwd uitsluitend omdat er nadien een beter product in het verkeer is gebracht."},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e9","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e11","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e12","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"Producers and persons treated as producers, injured parties and courts applying the product liability section of Book 6.","evidenceIds":["e1"]},"action":{"text":"A product is defective when it does not provide the safety one is entitled to expect, taking all circumstances into account.","evidenceIds":["e1"]},"conditions":[{"text":"Circumstances include in particular the presentation of the product, its normal or reasonably foreseeable use, and the time it was put into circulation (the first act showing the producer's intention to give the product its destination by transfer to third parties or use for their benefit, art. 6.46).","evidenceIds":["e2","e3","e4","e5"]},{"text":"The product is any tangible movable, also when it forms part of another movable or of an immovable (for example a building product installed in a work) or has become immovable by destination.","evidenceIds":["e6"]}],"exceptions":[{"text":"A product may not be considered defective solely because a better product was later put into circulation.","evidenceIds":["e7"]},{"text":"The section does not apply to damage covered by the Act of 22 July 1985 on nuclear liability.","evidenceIds":["e8"]}],"timing":[{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e9","e10","e11"]}],"limitations":["Split in LR5 from lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102; passages p-00a77503e2ddd0399cc0eaf7, p-8ef38ee7b5d23f007d509644; section context p-51b8e7c0c9bc2c9c0d3f0e6a, p-8fe27332304e4529be7f7d94, p-bf37b46b3bc6f262ce0cfb77, p-081a4372b3bb2dd5305f326c, p-5ed3ac0901401908de8200c2, p-256d14015834de5090430f52, p-5c1b86978080b012ff456302.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation); its Justel header gives publication on 1 July 2024 and entry into force on 1 January 2025. The archived Act of 22 July 2026 does not amend Book 6; other later amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Section scope: Book 6, chapter 7, section 1 (liability for defective products, arts. 6.41-6.55; the producer is liable for damage caused by a defect in its product, art. 6.41). A product is any tangible movable, also when it forms part of another movable or of an immovable or has become immovable by destination (art. 6.42), so a building product installed in a work remains a product. The section does not apply to damage covered by the nuclear liability Act of 22 July 1985 (art. 6.55) and leaves contractual and other extracontractual claims intact (art. 6.53); several persons liable for the same damage are jointly and severally liable, without prejudice to recourse (art. 6.49). The Act of 25 February 1991 on defective products was repealed by art. 43 of the Act of 7 February 2024; for facts before 1 January 2025 it is not restated here.","These articles transpose Directive 85/374/EEC. Directive (EU) 2024/2853 covers products placed on the market or put into service after 9 December 2026 and changes, among others, who is liable, the time to identify a supplier (one month), software as a product and presumptions of defect and causation (lk-7a38237a-2898-4f42-a740-cb3138384436, lk-49c923a4-71cd-4d98-8e07-1b9cc926f59e, lk-86989a7f-7a73-4aee-8919-cb3384c07b4a, lk-a9bd6b8b-4852-44ac-89a9-b67f2a4fc373); it binds the member states. No Belgian transposition is archived, so whether and from when these Book 6 articles change is unknown.","For Flie: if Flie records materials installed per work order, keeping the supplier and producer of each item helps the office answer a request in time; Flie must not judge whether a product is defective or who is liable.","LR5 improvement 2026-12-16: split from the compound record lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the definition of a defective product (art. 6.45). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102","evidenceIds":["e1"],"note":"Atomic successor: the definition of a defective product (art. 6.45)."},{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e9"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.45, Art. 6.46, Art. 6.42, Art. 6.55, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da3115be-7ccf-4538-b9ff-1d31323a2f15

- inputSha256: `48f9f59386df971daf90a8ff6affbbc9c428ba285dc6189ae503d8512c3a4773`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-deed8164f9f003587f4de70f (context), economic-law-code-2013/p-9fed95d4f430412551d168b5 (cited), economic-law-code-2013/p-5da1049eedbb8f3a7c2acdaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da3115be-7ccf-4538-b9ff-1d31323a2f15","kind":"obligation","title":"Written consumer contract terms must be clear and comprehensible; in case of doubt the interpretation most favourable to the consumer prevails (Code of Economic Law art. VI.37)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-9fed95d4f430412551d168b5","quote":"Indien alle of bepaalde bedingen van een overeenkomst tussen een onderneming en een consument schriftelijk zijn, moeten ze op duidelijke en begrijpelijke wijze zijn opgesteld."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-9fed95d4f430412551d168b5","quote":"In geval van twijfel over de betekenis van een beding, prevaleert de voor de consument gunstigste interpretatie."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-9fed95d4f430412551d168b5","quote":"Deze interpretatieregel is niet van toepassing in het kader van de vordering tot staking bedoeld in boek XVII."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-9fed95d4f430412551d168b5","quote":"kan onder meer worden ge"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-9fed95d4f430412551d168b5","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise whose contract with a consumer contains written terms.","evidenceIds":["e1"]},"action":{"text":"Drafts the written terms clearly and comprehensibly; an ambiguous term is interpreted in the way most favourable to the consumer.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A consumer contract may also be interpreted in the light of directly related commercial practices.","evidenceIds":["e4"]}],"exceptions":[{"text":"The interpretation rule does not apply in an action for an injunction under Book XVII.","evidenceIds":["e3"]}],"limitations":["Research package rq-077921129c6531e832feb9dd8bb9659b. The second sentence of § 2 ('kan onder meer worden geïnterpreteerd aan de hand van de handelspraktijken') is quoted only up to a character the extraction renders as a replacement character.","For Flie: quotation and general-terms templates for private customers should be plain-language; Flie provides no legal review of the company's terms.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.37. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6d64d43-6f53-4109-ad7b-543ae07abe7b

- inputSha256: `9a3155bc1983213e47e48f111cba40e92b3c2340f72d397a4a76e41757aca71a`
- dependencyDigests: `{}`
- passages: crossroads-bank-act-1990/p-ffddbae351989d9124090aef (context), crossroads-bank-act-1990/p-50e3b14f67923ca33de000d4 (cited), crossroads-bank-act-1990/p-f82286efdd690abc42ee50e1 (context), crossroads-bank-act-1990/p-a6a6e4289510f81f2e931fb5 (context), crossroads-bank-act-1990/p-bb1cc0f69880181565889229 (cited), crossroads-bank-act-1990/p-f3203c9f34a5c17aa317b402 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6d64d43-6f53-4109-ad7b-543ae07abe7b","kind":"obligation","title":"Crossroads Bank for Social Security Act art. 27: every employer must inform the employees whose social personal data it stores or receives of the Act’s privacy-protection provisions","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"crossroads-bank-act-1990","passageId":"p-50e3b14f67923ca33de000d4","quote":"ledere werkgever moet de werknemers over wie hij sociale gegevens van persoonlijke aard heeft opgeslagen of heeft ontvangen, kennis geven van de bepalingen van deze wet en haar uitvoeringsbesluiten die strekken tot de bescherming van hun persoonlijke levenssfeer."},{"id":"e2","sourceId":"crossroads-bank-act-1990","passageId":"p-50e3b14f67923ca33de000d4","quote":"<W 2000-08-12/62, art. 96, 014; Inwerkingtreding : 10-09-2000>"},{"id":"e3","sourceId":"crossroads-bank-act-1990","passageId":"p-bb1cc0f69880181565889229","quote":"1 januari 1992 (ART. 3 - ART. 5) (ART. 46 - ART. 71) (ART. 6 - ART. 8) (ART. 78) (ART. 80) (ART. 83 - ART. 84) (ART. 9 - ART. 29)"},{"id":"e4","sourceId":"crossroads-bank-act-1990","passageId":"p-50e3b14f67923ca33de000d4","quote":"<W 2000-08-12/62, art. 96, 014; Inwerkingtreding : 10-09-2000>"}],"actor":{"text":"Every employer that has stored or received social data of a personal nature about its employees.","evidenceIds":["e1"]},"action":{"text":"Informs those employees of the provisions of the Act and its implementing decrees that protect their privacy.","evidenceIds":["e1"]},"conditions":[{"text":"The employer has stored or received social personal data about the employees concerned.","evidenceIds":["e1"]}],"timing":[{"text":"Current wording from the Act of 12 August 2000, in force 10 September 2000; arts. 9-29 of the Act in force since 1 January 1992.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-1e98d0e49ea8f785f3d82522d174155a. The “ledere” at the start of the quoted sentence is the extracted spelling of “Iedere”.","Act of 15 January 1990 on the Crossroads Bank for Social Security as consolidated in Justel (text updated to 8 July 2026); later changes were not checked.","The Act does not prescribe a form or moment for the information; the GDPR transparency duties (arts. 13-14 GDPR) apply alongside and were not read here. No sanction was checked.","For Flie: the company’s privacy notice to workers could mention this Act where Flie stores social-security data (for example identification numbers used for official attendance or payroll exports).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2000-09-10","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 27. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ef98a924-763f-4f46-8f82-de59745d893d

- inputSha256: `225759bcac2e8a7918e18447847959dee61505d2fa895812e87360c63abf2717`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-d63b41ef1d9c9dbb31a1cc4c (context), civil-code-book-6-extracontractual-liability-2024/p-14b82c705a9619f2b4d14511 (cited), civil-code-book-6-extracontractual-liability-2024/p-b69d524c23a6890f49b0a568 (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef98a924-763f-4f46-8f82-de59745d893d","kind":"reference","title":"Unless the law provides otherwise, the provisions of Civil Code Book 6 (extracontractual liability) apply to private and public legal persons as well as natural persons (Civil Code art. 6.4)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-14b82c705a9619f2b4d14511","quote":"Tenzij de wet anders bepaalt, zijn de bepalingen van dit boek van toepassing op zowel private en publieke rechtspersonen als natuurlijke personen."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"Natural persons and private and public legal persons, including companies.","evidenceIds":["e1"]},"action":{"text":"The provisions of Book 6 apply equally to private and public legal persons and to natural persons.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless the law provides otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e2","e3","e4"]}],"limitations":["Split in LR5 from lk-1034cfc3-efc6-4378-b8fb-66d242f7b641; passage p-14b82c705a9619f2b4d14511 (art. 6.4); art. 44 (p-5c1b86978080b012ff456302) and the Justel header (p-6b3cd3df0a6fc1feb985525f) for the temporal scope.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation); its Justel header gives publication on 1 July 2024 and entry into force on 1 January 2025. The archived Act of 22 July 2026 does not amend Book 6; other later amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Special rules for particular persons in Book 6 itself (for example arts. 6.9-6.11 on minors and persons with a mental disorder, art. 6.14 § 2 and art. 6.15 on public legal persons) and in other laws are not stated here.","LR5 improvement 2026-12-16: split from the compound record lk-1034cfc3-efc6-4378-b8fb-66d242f7b641, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the equal application of Book 6 to legal and natural persons (art. 6.4). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1034cfc3-efc6-4378-b8fb-66d242f7b641","evidenceIds":["e1"],"note":"Atomic successor: art. 6.4 of Book 6."},{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e2"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.4, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f0185e81-d799-4e15-88b1-4351efc6701a

- inputSha256: `f083d8abf84b527db601db89abf3202fdd4109c654b2810af087c48f25037685`
- dependencyDigests: `{}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-6b217f247c9efd8befe8ca49 (context), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (cited), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (cited), civil-code-book-6-extracontractual-liability-2024/p-53ad92b1a8315d5f54608528 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (cited), civil-code-book-6-extracontractual-liability-2024/p-2521a46bc226c54c9b78d9c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0185e81-d799-4e15-88b1-4351efc6701a","kind":"exception","title":"Product liability, nuclear exclusion (Civil Code art. 6.55, from 1 January 2025): the product liability section (arts. 6.41 to 6.55) does not apply to compensation for damage covered by the Act of 22 July 1985 on third-party liability in the field of nuclear energy and its implementing decrees","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"alsmede door de ter uitvoering van die wet genomen besluiten."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-51b8e7c0c9bc2c9c0d3f0e6a","quote":"De producent is aansprakelijk voor de schade veroorzaakt door een gebrek in zijn product."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-b2596cb3964db4383b81eb82","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Publicatie: 1 juli 2024"},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e9","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d81baa1f4204da378bbfefa8","quote":"De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven."},{"id":"e10","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"An injured party and a producer, for damage covered by the nuclear third-party liability Act of 22 July 1985.","evidenceIds":["e1"]},"action":{"text":"The producer's liability for defective products under the section (art. 6.41) does not apply to compensation for damage covered by the Act of 22 July 1985 and the decrees implementing it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The damage is covered by the Act of 22 July 1985 on third-party liability in the field of nuclear energy or by decrees implementing it.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 January 2025: the Act of 7 February 2024 was published on 1 July 2024 and entered into force on the first day of the sixth month after publication (art. 45 and the Justel header). Book 6 applies to facts that may give rise to liability and that occurred after that date, not to the future effects of facts that occurred before it (art. 44); the Act repeals the Product Liability Act of 25 February 1991 (art. 43), which therefore remains the text for facts that occurred before 1 January 2025.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passage p-256d14015834de5090430f52 (art. 6.55); arts. 6.41, 6.53, 43, 44 and 45 read as context.","Source: Act of 7 February 2024 inserting Book 6 'Extra-contractual liability' into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation; the Justel page lists no amendment). Later amendments and force on 16 December 2026 were not verified beyond that page. The extraction shows the section sign and accented letters as replacement characters, so some quotes stop before them.","The Act of 22 July 1985 is not archived; which damage it covers is unknown here. Directive (EU) 2024/2853, applicable to products placed on the market or put into service after 9 December 2026 and binding the member states, excludes damage from nuclear incidents in so far as liability is covered by international conventions ratified by the member states (art. 2(3), passage p-4c18c0fc0fd410241aa7f60e of product-liability-directive-2024-2853); no Belgian transposition was found in the archive.","The section leaves rights under contractual or other extra-contractual liability law intact (art. 6.53, passage p-7acc945cb623d1d13123b6e6); whether those regimes apply to nuclear damage was not researched.","For Flie: none; not relevant to ordinary construction work.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-be18b731-4734-456b-b56a-167beb541261, which two blind Opus initial reviews (run-lr5-opus-w9-9d0e-a and -b, package lp-9d0eec0047f16c25bb02dd1c, 16 December 2026) found joined several independently amendable rules of arts. 6.51, 6.52 and 6.55; this record keeps the nuclear exclusion of art. 6.55 as a scope limit, with the section's principle (art. 6.41), the transition of art. 44 and the repeal of the Act of 25 February 1991 (art. 43). Quotations re-checked against the archived text."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-be18b731-4734-456b-b56a-167beb541261","evidenceIds":["e1"],"note":"Atomic successor: art. 6.55 (nuclear damage excluded from the product liability section)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.55, Art. 6.41, Art. 45, Art. 44, Art. 43."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-098d024696723d298aad7a76 (context by lk-8247b33f-3c3e-4661-b495-cd5a0385b81f)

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

### economic-law-code-2013 p-27ceb1588b732a9e8f9eae5e (cited by lk-8247b33f-3c3e-4661-b495-cd5a0385b81f)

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

### economic-law-code-2013 p-1efe7094e9cea2b38e9d4ca1 (context by lk-8247b33f-3c3e-4661-b495-cd5a0385b81f)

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

### civil-code-book-6-extracontractual-liability-2024 p-a973f6abcbe609f9885a72ae (context by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f)

```text
Art. 6.43. Producent
Onder "producent" wordt verstaan de fabrikant van een eindproduct, de fabrikant van een onderdeel van een eindproduct, de fabrikant of de producent van een grondstof, alsmede eenieder die zich als fabrikant of producent aandient door zijn naam, zijn merk of een ander herkenningsteken op het product aan te brengen.
```

### civil-code-book-6-extracontractual-liability-2024 p-4661684563d35abc0df9dfb4 (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f)

```text
Art. 6.44. Andere als producent beschouwde personen
Onverminderd de aansprakelijkheid van de producent, wordt eenieder die, in het kader van zijn economische werkzaamheden, een product in de Europese Unie invoert, met het oogmerk het te verkopen of het gebruik ervan aan derden over te dragen, als producent beschouwd; zijn aansprakelijkheid is dezelfde als die van de producent.
De leverancier van het product dat de schade heeft veroorzaakt, wordt als producent beschouwd wanneer:
1° in het geval het product vervaardigd is op het grondgebied van een lidstaat van de Europese Unie, niet kan worden vastgesteld wie de producent van het product is, tenzij de leverancier binnen een redelijke termijn aan de benadeelde de identiteit meedeelt van de producent of van degene die hem het product heeft geleverd;
2° in het geval het product ingevoerd is in de Europese Unie, niet kan worden vastgesteld wie de invoerder van het product is, ook al is de naam van de producent aangegeven, tenzij de leverancier binnen een redelijke termijn aan de benadeelde de identiteit meedeelt van de invoerder of van degene die hem het product heeft geleverd.
```

### civil-code-book-6-extracontractual-liability-2024 p-00a77503e2ddd0399cc0eaf7 (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f)

```text
Art. 6.45. Gebrekkig product
Een product is gebrekkig wanneer het niet de veiligheid biedt die men gerechtigd is te verwachten, alle omstandigheden in aanmerking genomen, met name:
1° de presentatie van het product;
2° het normaal of redelijkerwijze voorzienbaar gebruik van het product;
3° het tijdstip waarop het product in het verkeer is gebracht.
Een product mag niet als gebrekkig worden beschouwd uitsluitend omdat er nadien een beter product in het verkeer is gebracht.
```

### civil-code-book-6-extracontractual-liability-2024 p-51b8e7c0c9bc2c9c0d3f0e6a (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 6.41. Beginsel
De producent is aansprakelijk voor de schade veroorzaakt door een gebrek in zijn product.
```

### civil-code-book-6-extracontractual-liability-2024 p-8fe27332304e4529be7f7d94 (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 6.42. Product
Onder "product" wordt verstaan elk lichamelijk roerend goed, ook indien het een bestanddeel vormt van een ander roerend of onroerend goed, of indien het door bestemming onroerend is geworden.
Onder product wordt ook elektriciteit verstaan.
```

### civil-code-book-6-extracontractual-liability-2024 p-d39cc9d5e81be601ff9c9f6f (context by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f)

```text
Art. 6.47. Bewijslast
Het bewijs van de schade, van het gebrek en van het oorzakelijk verband tussen het gebrek en de schade moet door de benadeelde worden geleverd.
```

### civil-code-book-6-extracontractual-liability-2024 p-0228f5998925ef0cbc3c5197 (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96)

```text
Art. 6.48. Gronden van uitsluiting van aansprakelijkheid
De producent is uit hoofde van deze afdeling aansprakelijk, tenzij hij bewijst:
a) dat hij het product niet in het verkeer heeft gebracht;
b) dat het, gelet op de omstandigheden, aannemelijk is dat het gebrek dat de schade heeft veroorzaakt, niet bestond op het tijdstip waarop hij het product in het verkeer heeft gebracht, dan wel dat het gebrek later is ontstaan;
c) dat het product noch voor de verkoop of voor enige andere vorm van verspreiding met een economisch doel van de producent is vervaardigd, noch vervaardigd of verspreid in het kader van de uitoefening van zijn beroep;
d) dat het gebrek een gevolg is van het feit dat het product in overeenstemming is met dwingende overheidsvoorschriften;
e) dat het op grond van de stand van de wetenschappelijke en technische kennis op het tijdstip waarop hij het product in het verkeer bracht, onmogelijk was het bestaan van het gebrek te ontdekken;
f) dat, wat de producent van een onderdeel of de producent van een grondstof betreft, het gebrek te wijten is aan het ontwerp van het product waarvan het onderdeel of de grondstof een bestanddeel vormt, dan wel aan de onderrichtingen die door de producent van dat product zijn verstrekt.
```

### civil-code-book-6-extracontractual-liability-2024 p-612b4d53b1c96413dfcbc23c (context by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96)

```text
Art. 6.49. Hoofdelijke aansprakelijkheid
Indien uit hoofde van deze afdeling verscheidene personen aansprakelijk zijn voor dezelfde schade, is elk van hen, onverminderd het regresrecht, hoofdelijk aansprakelijk.
```

### civil-code-book-6-extracontractual-liability-2024 p-71a8a7aef831473e18fa9c96 (context by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 6.54. Samenloop met sociale zekerheidstelsels
Uitkeringsgerechtigden uit hoofde van een regeling inzake sociale zekerheid, arbeidsongevallenvergoeding of beroepsziektenverzekering blijven, ook met betrekking tot schadeloosstelling voor schade die door deze afdeling wordt gedekt, onderworpen aan de wettelijke bepalingen betreffende bedoelde regeling.
In zoverre de schade niet wordt vergoed uit hoofde van een regeling bedoeld in het eerste lid, hebben die uitkeringsgerechtigden het recht, op grond van deze afdeling, schadevergoeding te vorderen, mits zij tegen de aansprakelijke persoon een vordering naar gemeen recht kunnen instellen.
De personen of instellingen die, op grond van de in het eerste lid genoemde regelingen, uitkeringen hebben gedaan aan hen die schade hebben geleden welke door deze afdeling wordt gedekt, of aan hun rechtverkrijgenden, kunnen overeenkomstig deze afdeling tegen de producent het regresrecht uitoefenen dat hun door die regelingen wordt toegekend.
```

### civil-code-book-6-extracontractual-liability-2024 p-256d14015834de5090430f52 (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 6.55. Kernenergie
Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie, alsmede door de ter uitvoering van die wet genomen besluiten.".
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1. - Wijzigingen van het Burgerlijk Wetboek
```

### civil-code-book-6-extracontractual-liability-2024 p-eb71f9c62f562492e056cd2c (context by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 3. In artikel 5.89 van het Burgerlijk Wetboek wordt paragraaf 2 opgeheven.
```

### civil-code-book-6-extracontractual-liability-2024 p-d81baa1f4204da378bbfefa8 (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-ef98a924-763f-4f46-8f82-de59745d893d, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 43. De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-6-extracontractual-liability-2024 p-5c1b86978080b012ff456302 (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-ef98a924-763f-4f46-8f82-de59745d893d, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 44. De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet.
Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-6-extracontractual-liability-2024 p-b2596cb3964db4383b81eb82 (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-ef98a924-763f-4f46-8f82-de59745d893d, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 45. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
```

### civil-code-book-6-extracontractual-liability-2024 p-252f6a2654b7b6b762bb0ba3 (context by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-ab3eb85b-2935-4956-a6a0-714978a8f76e, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-ef98a924-763f-4f46-8f82-de59745d893d, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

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
Dossiernummer : 2024020718
Naar boven
Naar boven
```

### civil-code-book-6-extracontractual-liability-2024 p-6b3cd3df0a6fc1feb985525f (cited by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-ab3eb85b-2935-4956-a6a0-714978a8f76e, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-ef98a924-763f-4f46-8f82-de59745d893d, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Titel
2024001600
7 FEBRUARI 2024. - Wet houdende boek 6 "Buitencontractuele aansprakelijkheid" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2024
Nummer: 2024001600
bladzijde: 79393
Dossiernummer: 2024-02-07/18
Inwerkingtreding : 1 januari 2025
Deze tekst heeft de volgende teksten gewijzigd:
1935021450 1960071501 1964070106 1969021803 1976071205 1980022050 2003002035 2012021063 2014011326 2021040269 1967062604 1991009354 2019A41000 1804032153 2007000663 1987022077 1965040806 2022A32058 2002021488 1968031601 2014009316 2014011239 2019A12565 1926072350 2007007077 1867060850 1991021064 2002A21488
```

### civil-code-book-6-extracontractual-liability-2024 p-1a0a1bad4f2307dbb9de23c1 (context by lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d, lk-88b6f381-cda3-4040-a58f-939095958a96, lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-ab3eb85b-2935-4956-a6a0-714978a8f76e, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f, lk-ef98a924-763f-4f46-8f82-de59745d893d, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### economic-law-code-2013 p-d9dbb3b409884e56486ec63e (context by lk-856c1db1-49d8-4904-b3f6-65d72e75ee7a)

```text
Art. III.85.[2 � 1.]2 [1 [2 boekhoudplichtige ondernemingen die een onderneming zijn in de zin van artikel I.1, eerste lid, [5 1�,]5 (a) of (c)]2, de vennootschappen onder firma en de gewone commanditaire vennootschappen waarvan de omzet over het laatste boekjaar, exclusief de belasting over de toegevoegde waarde, een door de Koning bepaald bedrag niet overschrijdt, behoeven geen boekhouding te voeren volgens de voorschriften van de artikelen III.83 en III.84, indien zij alle verrichtingen zonder uitstel, getrouw, volledig en naar tijdsorde inschrijven in ten minste drie dagboeken zodanig ingericht dat in bijzonderheden kunnen worden gevolgd :
1� in het eerste, de mutaties in de liquide middelen in contanten of op rekening, met omschrijving van de verrichtingen en afzonderlijke vermelding van onttrekkingen van gelden anders dan ten behoeve van hun bedrijf, alsmede de dagelijkse saldi in contanten;
2� in het tweede, de inkoop- en invoerverrichtingen en de ontvangen diensten met vermelding van het bedrag en van de wijze en de dag van betaling;
3� in het derde, de verkoop- en uitvoerverrichtingen en de geleverde diensten met vermelding van het bedrag en van de wijze en de dag van inning alsmede de onttrekkingen in natura anders dan ten behoeve van hun bedrijf.
Van de onttrekkingen bedoeld in het eerste lid, 1� en 3�, kunnen dagelijks de totale bedragen worden ingeschreven.
Het bedrag, de wijze en de dag van betaling of van inning behoeven niet te worden vermeld in de dagboeken bedoeld in het eerste lid, 2� en 3�, indien deze gegevens voorkomen op de inkoopfacturen of op het dubbel van de verkoopfacturen dan wel op de volledige staten die in de vorm van een rekening leveranciers of rekening klanten worden bijgehouden.]1
[2 � 2. [4 De verenigingen zonder winstoogmerk, de stichtingen en de internationale verenigingen zonder winstoogmerk die niet meer dan ��n van de criteria vermeld in [5 de respectievelijke artikelen 3:47, � 2, en 3:51, � 2, van het Wetboek van vennootschappen en verenigingen]5 overschrijden, behoeven geen boekhouding te voeren volgens de voorschriften van de artikelen III.83 en III.84 wanneer de verrichtingen die betrekking hebben mutaties in contant geld of op rekeningen zonder uitstel, getrouw en volledig en naar tijdsorde ingeschreven worden in een ongesplitst dagboek volgens het model door de Koning bepaald.]4
� 3. Paragraaf 2 is op overeenkomstige wijze van toepassing op de [5 buitenlandse verenigingen zonder winstoogmerk en stichtingen voor wat betreft hun Belgisch bijkantoor]5.]2
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 82, 059; Inwerkingtreding : 01-11-2018>
(3)<W 2019-03-23/06, art. 29, 070; Inwerkingtreding : 01-05-2019>
(4)<W 2019-05-05/19, art. 31, 075; Inwerkingtreding : 29-06-2019>
(5)<W 2020-04-28/06, art. 233, 082; Inwerkingtreding : 06-05-2020>
```

### economic-law-code-2013 p-086e4aa6fc1786cd6e53aab0 (cited by lk-856c1db1-49d8-4904-b3f6-65d72e75ee7a)

```text
Art. III.86. [1 Elke boeking geschiedt aan de hand van een gedagtekend verantwoordingsstuk, waarnaar zij moet verwijzen.
Voor verrichtingen van verkoop en dienstverlening in het klein waarvoor geen factuur vereist is, kan de boeking geschieden door middel van een dagelijkse, gezamenlijke inschrijving.
De Koning stelt nadere regels betreffende de stukken ter verantwoording van de dagelijkse, gezamenlijke inschrijvingen, bedoeld in het tweede lid.
De verantwoordingsstukken worden methodisch opgeborgen en zeven jaar bewaard, in origineel of in afschrift. Stukken die niet strekken tot bewijs jegens derden, worden drie jaar bewaard.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
```

### economic-law-code-2013 p-ddd2a2974a171c7cce45c4b3 (context by lk-856c1db1-49d8-4904-b3f6-65d72e75ee7a)

```text
Art. III.87.[1 � 1. De boeken worden per blad genummerd; ze vormen elk in hun soort een doorlopende reeks; ze dragen de vermelding van hun soort, hun plaats in de reeks en de naam, de firmanaam of de bijzondere naam van de onderneming.
� 2. De boeken worden op zodanige wijze gehouden dat de materi�le continu�teit ervan, evenals de regelmatigheid en de onveranderlijkheid van de boekingen zijn verzekerd.
De Koning stelt nadere regels voor het houden en bewaren van de boeken. Hij kan de werkwijze voorgeschreven in artikel III.84, [2 vierde en vijfde]2 lid, vervangen of toestaan dat ze, onder de voorwaarden die Hij bepaalt, wordt vervangen door een andere die de materi�le continu�teit van de boeken evenals de regelmatigheid en de onveranderlijkheid van de boekingen waarborgt.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 83, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-b20ddfa76729baac29d8b7df (context by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
8� hulptechnologie: onderdelen, uitrusting, diensten- of productsystemen, met inbegrip van software waarmee de functionele mogelijkheden van personen met een handicap of andere beperkingen worden verhoogd, in stand gehouden, vervangen of verbeterd, of waarmee stoornissen, beperkingen of participatiebeperkingen worden verlicht of gecompenseerd;
9� marktdeelnemer: fabrikant, gemachtigde, importeur, distributeur of dienstverlener;]1
[2 10� product: door middel van een productieproces vervaardigde stof, preparaat of goed, uitgezonderd levensmiddelen, diervoeder, levende planten en dieren, producten van menselijke oorsprong en rechtstreeks met hun toekomstige reproductie verband houdende producten van planten en dieren.]2
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 3, 141; Inwerkingtreding : 28-06-2025>
(2)<W 2026-04-20/10, art. 2, 145; Inwerkingtreding : 17-05-2026>
HOOFDSTUK 7. [1 Definities eigen aan boek IX]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
```

### economic-law-code-2013 p-dd329d209ce47abc3168075b (cited by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. I.10.[1 Voor de toepassing van boek IX gelden de volgende definities :
1� " product " : elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld, evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk.
Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren. Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;
2� " veilig product " : een product dat bij normale of redelijkerwijs te verwachten gebruiksomstandigheden, ook wat gebruiksduur en eventuele indienststelling, installatie en onderhoudseisen betreft, geen enkel risico oplevert, dan wel slechts beperkte risico's die verenigbaar zijn met het gebruik van het product en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid van personen, aanvaardbaar worden geacht. De mogelijkheid een hoger veiligheidsniveau te bereiken of andere producten met een kleiner risico aan te schaffen, volstaat niet om een product als " gevaarlijk " te beschouwen. Tijdens de evaluatie wordt wel rekening gehouden met :
a)de kenmerken van het product, met name de samenstelling, de verpakking, de voorschriften voor assemblage en, in voorkomend geval, voor installatie en onderhoud;
b) het effect ervan op andere producten, ingeval redelijkerwijs kan worden verwacht dat het product in combinatie met die andere producten zal worden gebruikt;
c) de aanbiedingsvorm van het product, de etikettering, eventuele waarschuwingen en aanwijzingen voor het gebruik en de verwijdering ervan, alsmede iedere andere aanwijzing of informatie over het product;
d) de categorie�n gebruikers die bij het gebruik van het product een groot risico lopen, in het bijzonder kinderen en ouderen;
3� " gevaarlijk product " : een product dat niet beantwoordt aan de definitie van " veilig product ";
4� " product bestemd voor consumenten " : elk product dat voor een consument bestemd is of waarvan redelijk te verwachten is dat het door consumenten zal gebruikt worden, ook als het niet specifiek voor hun bedoeld is. De enige uitzondering hierop zijn de voor de professionele doeleinden bestemde producten waarvan de etikettering dat professioneel gebruik aangeeft en die normaal niet in de distributie ter beschikking zijn van de consumenten;
5� " dienst " : elke terbeschikkingstelling van een product aan [2 gebruikers]2 en elk gebruik door een dienstverlener van een product dat risico's inhoudt voor een [2 gebruiker]2, voor zover het een product betreft dat rechtstreeks verband houdt met de dienstverlening;
6� " veilige dienst " : een dienst waarbij enkel veilige producten aan worden geboden en waarbij de dienstverlening geen risico's inhoudt voor de gebruiker dan wel beperkte risico's die verenigbaar zijn met de dienstverlening en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid aanvaardbaar worden geacht;
7� " gevaarlijke dienst " : een dienst die niet beantwoordt aan de definitie van " veilige dienst " ;
8� " producent " :
a) de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is, en eenieder die zich als fabrikant aandient door op het product zijn naam, merk of ander kenteken aan te brengen, of degene die het product opnieuw in goede staat brengt en een ieder die zich als dienstverlener aandient;
b) de vertegenwoordiger van de fabrikant of van de dienstverlener, indien deze niet in een lidstaat gevestigd zijn, of, indien er geen in een lidstaat gevestigde vertegenwoordiger is, de importeur van het product of de distributeur van de dienst;
c) de andere personen die beroepshalve betrokken zijn bij de verhandelingsketen of de dienstverlening, voor zover hun activiteiten van invloed kunnen zijn op de veiligheidskenmerken van de producten die op de markt worden gebracht;
d) de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;
9� " distributeur " : de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;
10� " werknemer " : de werknemer zoals bepaald in artikel 2, � 1, 1�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
```

### economic-law-code-2013 p-ba3fe9634502f75f91ab8344 (cited by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
11� " werkgever " : de werkgever zoals bepaald in artikel 2, � 1, 2�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
12� " gebruiker " : naar gelang het geval de consument, de werkgever of de werknemer;
13� " tussenkomend organisme " :
a) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt bij het opstellen van een risicoanalyse, het bepalen van preventiemaatregelen, het uitvoeren van opstellingsinspecties, het uitvoeren van onderhoudsinspecties, het opstellen van inspectie- of onderhoudsschema's, het uitvoeren van periodieke controles of het uitvoeren van periodiek nazicht;
b) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten wordt aangesteld als aangemelde of erkende instantie bij het uitvoeren van conformiteitsbeoordelingsprocedures;
c) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt om op een andere wijze de veiligheid van een product of dienst te controleren;
14� " risico " : de kans dat er schade ontstaat door het gebruik of de aanwezigheid van een gevaarlijk product. De risicofactoren zijn de omgevingsfactoren en de individugebonden factoren die de kans op het ontstaan of de ernst van de schade be�nvloeden;
15� " ernstig risico " : een risico dat snel ingrijpen van de overheid vereist, met inbegrip van risico's waarvan de gevolgen zich niet onmiddellijk voordoen;
16� " de minister " : de minister tot wiens bevoegdheden de bescherming van de veiligheid van de consumenten behoort;
17� " terugroepen " : alle maatregelen om een gevaarlijk product dat een producent of distributeur al aan de gebruiker heeft geleverd of beschikbaar gesteld, terug te nemen;
18� " uit de handel nemen " : alle maatregelen om uitstalling of distributie en aanbieding van een gevaarlijk product, en de aanbieding van een gevaarlijke dienst, te verhinderen;
19� " geharmoniseerde norm " : een niet-bindende nationale norm van een lidstaat, die een omzetting is van een Europese norm die het voorwerp heeft uitgemaakt van een mandaat van de Europese Commissie aan een Europese normalisatie-instelling en waarvan de referentie in het Publicatieblad van de Europese Unie is gepubliceerd. De referenties van de Belgische normen die voldoen aan deze bepaling worden bekendgemaakt in het Belgisch Staatsblad;
20� " lidstaat " : lidstaat van de Europese Unie, Turkije of een lidstaat van de Europese Vrijhandelsassociatie die partij is bij de overeenkomst betreffende de Europese Economische Ruimte.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
(2)<W 2016-06-29/01, art. 5, 036; Inwerkingtreding : 16-07-2016>
HOOFDSTUK 8. [1 - Definities eigen aan boek X.]1
----------
(1)<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-079af55e27f611c7eedc1011 (context by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.7.[1 De minister of zijn gemachtigde kan :
1� aan de producenten een waarschuwing richten en hun vragen de producten en diensten die zij aan de gebruiker aanbieden, in overeenstemming te brengen met artikel IX.2 of met de besluiten genomen ter uitvoering van artikel IX.4, �� 1 tot 3, of artikel IX.5, �� 1 en 2;
2� de betrokken producenten gelasten de producten of diensten die zij [2 aan de gebruiker]2 aanbieden, binnen een bepaalde termijn en op hun kosten, te onderwerpen aan de ontleding of aan de controle door een onafhankelijk laboratorium indien er, voor een reeds op de markt zijnde product of dienst, voldoende aanwijzingen bestaan dat ze gevaarlijk zijn of indien de kenmerken van een nieuw product of een nieuwe dienst deze voorzorgsmaatregel rechtvaardigen.
De Koning bepaalt bij besluit de voorwaarden voor de terugbetaling, in voorkomend geval, van de kosten die de producenten voor deze ontleding of deze controle hebben gemaakt.
Zolang een product of een dienst niet werd onderworpen aan de met toepassing van dit artikel voorgeschreven ontleding of controle, wordt het geacht niet te beantwoorden aan de vereisten van artikel IX.2, tenzij het bewijs van het tegendeel geleverd wordt.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
(2)<W 2015-10-26/06, art. 45, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-a2558c21d2d67dfdad41813b (cited by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.8. [1 � 1. De producenten verstrekken binnen het bestek van hun activiteiten de gebruiker de informatie die hem in staat stelt zich een oordeel te vormen over de aan een product inherente risico's gedurende de normale of redelijkerwijs te verwachten gebruiksduur, indien deze risico's zonder passende waarschuwing niet onmiddellijk herkenbaar zijn, en zich tegen deze risico's te beschermen.
Een dergelijke waarschuwing ontslaat de betrokkenen evenwel niet van de verplichting de andere bij dit boek gestelde eisen na te komen.
� 2. De producenten nemen binnen het bestek van hun activiteiten, maatregelen die zijn afgestemd op de kenmerken van de door hen geleverde producten en diensten om :
1� op de hoogte te kunnen blijven van de risico's van deze producten en diensten;
2� de passende acties te kunnen ondernemen om deze risico's te voorkomen, waaronder het uit de handel nemen, het aangepast en doeltreffend waarschuwen van de gebruikers en het terugroepen. Deze acties kunnen door de Koning, respectievelijk de minister of zijn gemachtigde in toepassing van de artikelen IX.4 en IX.5 verplicht worden.
Tot deze maatregelen behoren onder andere :
1� de vermelding, op het product of op de verpakking ervan, van de identiteit en de contactinformatie van de producent alsmede de referentie van het product of, in voorkomend geval, van de partij waartoe het product behoort, tenzij weglating van die vermelding gerechtvaardigd is;
2� in alle gevallen waarin dat toepasselijk is, het uitvoeren van steekproeven op de in de handel gebrachte producten, het onderzoek van de klachten en, in voorkomend geval, het bijhouden van een klachtenregister en het inlichten van de distributeurs door de producent over de bewaking van de producten.
� 3. De distributeurs dragen bij tot de naleving van de toepasselijke veiligheidseisen, met name door geen producten te leveren waarvan zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve hadden moeten concluderen, dat deze niet aan die eisen voldoen. Bovendien nemen zij binnen het bestek van hun activiteiten deel aan de bewaking van de veiligheid van de op de markt gebrachte producten, vooral door informatie over de risico's van de producten door te geven, de nodige documentatie bij te houden en te verstrekken om de oorsprong van producten op te sporen en medewerking te verlenen aan de door de producenten en de bevoegde autoriteiten genomen maatregelen om de risico's te vermijden.
� 4. De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis wanneer zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve behoren te weten, dat een product of dienst, door hen op de markt gebracht, voor de gebruiker risico's met zich brengt die onverenigbaar zijn met de algemene veiligheidsverplichting of niet in overeenstemming is met een besluit genomen ter uitvoering van artikel IX.4, �� 1 en 3, of artikel IX.5, �� 1 en 2. Zij verstrekken ten minste volgende informatie :
1� gegevens aan de hand waarvan het product of de bewuste partij producten exact kan worden ge�dentificeerd;
2� een volledige beschrijving van het aan de betrokken producten verbonden risico;
3� alle beschikbare informatie aan de hand waarvan het product kan worden getraceerd;
4� een beschrijving van de ondernomen stappen om risico's voor de gebruikers te voorkomen.
De Koning kan de inhoud en de vorm van het aangifteformulier vaststellen.
� 5. De producenten en distributeurs verlenen de bevoegde autoriteiten desgevraagd, en binnen het bestek van hun activiteiten, samenwerking bij de acties die ondernomen zijn om de risico's, verbonden aan producten die zij leveren of geleverd hebben, te vermijden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-6a477824d9305f5fd7385fb1 (context by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.9. [1 Voor de producten bestemd voor consumenten zijn de etikettering en de informatie die dwingend voorgeschreven zijn bij dit boek en bij zijn uitvoeringsbesluiten, de gebruiksaanwijzingen en de garantiebewijzen minstens gesteld in een voor de gemiddelde consument begrijpelijke taal, gelet op het taalgebied waar de producten of diensten op de markt worden gebracht. Ten aanzien van de andere producten geldt dezelfde verplichting behalve indien de besluiten die ter uitvoering van de artikelen IX.4 en IX.5 genomen worden, in afwijkende voorwaarden voorzien.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-19a2c80065603be6ebfb10e5 (context by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. VIII.66. [1 Uiterlijk tegen 28 juni 2030, en vervolgens om de vijf jaar, bereiden de ministers bevoegd voor Economie en Maatschappelijke Integratie, na consultatie van de betrokken belangengroepen en na evaluatie van de realiteit op het terrein, een verslag voor ter attentie van de Kamer van volksvertegenwoordigers. In dit verslag wordt de toepassing van de toegankelijkheidsvoorschriften in de praktijk beschreven en wordt aangeduid of het toepassingsgebied zou kunnen uitgebreid worden tot andere diensten.]1
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 22, 141; Inwerkingtreding : 28-06-2025>
Bijlagen. [1 Bijlagen 1-4 boek VIII]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 28-11-2023, p. 110587)
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 23, 141; Inwerkingtreding : 28-06-2025>
Boek IX. [1 Veiligheid van producten en diensten]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
HOOFDSTUK 1. - [1 Algemene veiligheidsverplichting]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-a30738163014614f6839f9d0 (cited by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.1. [1 Dit boek beoogt voornamelijk de bescherming van de veiligheid van de gebruiker en de omzetting van de Richtlijn 2001/95/EG van 3 december 2001 van het Europees Parlement en de Raad inzake de algemene productveiligheid.
Ten aanzien van producten en diensten waarvoor specifieke reglementering inzake veiligheid geldt, is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-badc45cbcb7b8c73777959cb (context by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.2. [1 De producenten zijn gehouden uitsluitend veilige producten op de markt te brengen en veilige diensten aan te bieden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-a783c52c4ac285f4112a67b8 (context by lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. I.11. [1 Voor de toepassing van boek X gelden de volgende definities :
1� "handelsagentuurovereenkomst" : overeenkomst waarbij de ene partij, de handelsagent, door de andere partij, de principaal, zonder dat hij onder diens gezag staat, permanent en tegen vergoeding belast wordt met het bemiddelen en eventueel het afsluiten van zaken in naam en voor rekening van de principaal.
De handelsagent deelt zijn werkzaamheden naar eigen goeddunken in en beschikt zelfstandig over zijn tijd;
2� "commerci�le samenwerkingsovereenkomst" : overeenkomst gesloten tussen meerdere personen, waarbij de ene persoon het recht verleent aan de andere om bij de verkoop van producten of de verstrekking van diensten een commerci�le formule te gebruiken onder ��n of meerdere van de volgende vormen :
- een gemeenschappelijk uithangbord;
- een gemeenschappelijke handelsnaam;
- een overdracht van know how;
- een commerci�le of technische bijstand.
3� "verkoopconcessie" : iedere overeenkomst krachtens welke een concessiegever aan een of meer concessiehouders het recht voorbehoudt in eigen naam en voor eigen rekening producten te verkopen, die hijzelf vervaardigt of verdeelt.]1
----------
(1)<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 9. - [1 Definities eigen aan boek XI]1
----------
(1)<Ingevoegd bij w 2014-04-19/60, art. 2, 024; Inwerkingtreding : 01-01-2015>
```

### civil-code-book-6-extracontractual-liability-2024 p-bf37b46b3bc6f262ce0cfb77 (context by lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2)

```text
Art. 6.50. Bedingen tot beperking van de aansprakelijkheid
§ 1. De aansprakelijkheid van de producent kan ten aanzien van de benadeelde niet worden uitgesloten of beperkt bij contract.
§ 2. Zij kan worden uitgesloten of beperkt wanneer de schade wordt veroorzaakt, zowel door een gebrek in het product, als door schuld van de benadeelde of van een persoon voor wie de benadeelde verantwoordelijk is.
Onverminderd het regresrecht, wordt de aansprakelijkheid ten aanzien van de benadeelde niet uitgesloten of beperkt wanneer de schade wordt veroorzaakt, zowel door een gebrek in het product, als door toedoen van derden.
```

### civil-code-book-6-extracontractual-liability-2024 p-081a4372b3bb2dd5305f326c (cited by lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2)

```text
Art. 6.51. Vergoedbare schade
§ 1. De schadeloosstelling die uit hoofde van deze afdeling kan worden bekomen, dekt de schade toegebracht aan personen, met inbegrip van morele schade en, onder voorbehoud van de hiernavolgende bepalingen, de schade toegebracht aan goederen.
§ 2. Schade toegebracht aan goederen levert alleen grond tot schadeloosstelling op indien de goederen gewoonlijk bestemd zijn voor gebruik of verbruik in de privésfeer en door de benadeelde hoofdzakelijk zijn gebruikt voor gebruik of verbruik in de privésfeer.
Schade toegebracht aan het gebrekkig product levert geen grond tot schadeloosstelling op.
Schadeloosstelling voor schade toegebracht aan goederen is slechts verschuldigd onder aftrek van een franchise van vijfhonderd euro.
§ 3. De Koning kan het in paragraaf 2 bepaalde bedrag wijzigen teneinde het in overeenstemming te brengen met de besluiten die de Raad heeft vastgesteld met toepassing van artikel 18.2 van de Richtlijn 85/374/EEG van 25 juli 1985 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake de aansprakelijkheid voor producten met gebreken.
```

### civil-code-book-6-extracontractual-liability-2024 p-5ed3ac0901401908de8200c2 (cited by lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2)

```text
Art. 6.52. Verval- en verjaringstermijnen
§ 1. Onverminderd artikel 2277ter van het oud Burgerlijk Wetboek, vervalt het recht van de benadeelde om van de producent schadevergoeding te bekomen uit hoofde van deze afdeling na een termijn van tien jaar, te rekenen van de dag waarop deze het product in het verkeer heeft gebracht, tenzij de benadeelde gedurende die periode op grond van deze afdeling een gerechtelijke procedure heeft ingesteld.
§ 2. Onverminderd artikel 2277ter van het oud Burgerlijk Wetboek, verjaart de rechtsvordering ingesteld op grond van deze afdeling door verloop van drie jaar, te rekenen van de dag waarop de benadeelde redelijkerwijs kennis had moeten hebben van de schade, het gebrek en de identiteit van de producent.
De bepalingen van het oud Burgerlijk Wetboek betreffende schorsing en stuiting van de verjaring zijn op die rechtsvorderingen van toepassing.
```

### civil-code-book-6-extracontractual-liability-2024 p-6b217f247c9efd8befe8ca49 (context by lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 6.40. Bevel of verbod
Bij vaststaande of ernstig dreigende schending van een wettelijke regel die een bepaald gedrag voorschrijft, kan de rechter, op vordering van een partij die aantoont hierdoor een aantasting van een van zijn zaken of van zijn fysieke integriteit te zullen lijden, een bevel of verbod opleggen dat erop gericht is deze wettelijke bepaling te doen naleven.
HOOFDSTUK 7. - Bijzondere aansprakelijkheidsregimes
Afdeling 1. - Aansprakelijkheid voor gebrekkige producten
```

### civil-code-book-6-extracontractual-liability-2024 p-53ad92b1a8315d5f54608528 (context by lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3213 Integraal Verslag: 1 februari 2024.
```

### civil-code-book-6-extracontractual-liability-2024 p-2521a46bc226c54c9b78d9c5 (context by lk-8ad246a3-417b-4d63-b08c-10054d8888b0, lk-c4d514f7-6507-454e-b74f-c02ef1c4f6d2, lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-f0185e81-d799-4e15-88b1-4351efc6701a)

```text
Art. 42. De artikelen 1382 tot 1386bis van het oud Burgerlijk Wetboek worden opgeheven.
```

### civil-code-book-8-evidence-2019 p-66cd76ad3fe213050431ba1d (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.8. Vrij bewijsstelsel
Behalve in de gevallen waarin de wet anders bepaalt, kan het bewijs met alle bewijsmiddelen worden geleverd.
```

### civil-code-book-8-evidence-2019 p-8adf05031e45a7b43f12c71a (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.9. Gereglementeerd bewijsstelsel
§ 1. De rechtshandeling met betrekking tot een som of een waarde die gelijk is aan of hoger is dan 3 500,00 euro, moet door de partijen worden bewezen door een ondertekend geschrift.
Dat bedrag kan worden aangepast bij een koninklijk besluit vastgesteld na overleg in de Ministerraad in het licht van de evolutie van de levenskosten of de sociale noden.
Het bewijs boven of tegen een ondertekend geschrift kan enkel worden geleverd door een ander ondertekend geschrift, zelfs indien de som of de waarde dat bedrag niet te boven gaat.
§ 2. Bij een vordering in rechte is de waarde die in rekening moet worden genomen deze van de rechtshandeling die ten grondslag ligt aan de vordering.
§ 3. Voor duurcontracten is de waarde die in rekening moet worden genomen, de totale waarde van de vergoedingen van de prestaties voor een maximale duur van één jaar.
§ 4. Wanneer de waardering van het voorwerp van de handeling onmogelijk is, omdat de waarde niet bepaald of bepaalbaar is tijdens het ontstaan van de rechtshandeling, mag het bewijs geleverd worden met alle bewijsmiddelen.
Afdeling 2. Uitzonderingen op het gereglementeerde bewijsstelsel
```

### civil-code-book-8-evidence-2019 p-61c17408840e34f83fe33673 (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.10. Bewijs van eenzijdige rechtshandelingen
In afwijking van artikel 8.9 en onder voorbehoud van de uitzonderingen bepaald in de wet, kan het bewijs van een eenzijdige rechtshandeling met alle bewijsmiddelen worden geleverd.
De datum van de eenzijdige rechtshandeling wordt geregeld door artikel 8.22.
Het bewijs van een rechtshandeling houdende een eenzijdige verbintenis tot betalen waarbij een persoon zich tegenover een andere verbindt om hem een geldsom te betalen of hem een zekere hoeveelheid vervangbare zaken te leveren, is onderworpen aan artikel 8.21.
```

### civil-code-book-8-evidence-2019 p-498a3c8deb1d6748282b93af (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.11. Bewijs door en tegen ondernemingen
§ 1. Bewijs kan tussen ondernemingen of tegen ondernemingen, zoals omschreven in artikel I.1, eerste lid van het Wetboek economisch recht worden geleverd door alle bewijsmiddelen, behalve in de uitzonderingen die vastgesteld zijn voor bijzondere gevallen.
De in het eerste lid opgelegde regel is niet van toepassing op de ondernemingen wanneer zij willen bewijzen tegen een partij die geen onderneming is. Partijen die geen onderneming zijn en die tegen een onderneming wensen te bewijzen, kunnen alle bewijsmiddelen gebruiken.
De in het eerste lid opgelegde regel is evenmin van toepassing op natuurlijke personen die een onderneming uitoefenen ter zake van het bewijs van rechtshandelingen die kennelijk vreemd zijn aan de onderneming.
§ 2. De boekhouding van een onderneming heeft slechts een wettelijke bewijswaarde tegen een andere onderneming indien de vermeldingen in de boekhouding van de onderscheiden partijen overeenstemmend zijn. In alle andere gevallen oordeelt de rechter vrij over de bewijswaarde van de boekhouding.
De boekhouding van een onderneming levert geen wettelijke bewijswaarde op tegen personen die geen onderneming zijn.
De boekhouding van een onderneming mag worden ingeroepen tegen deze onderneming. Deze boekhouding mag niet ten nadele van die onderneming worden gesplitst, behalve wanneer ze niet op regelmatige wijze gehouden is.
§ 3. De rechter kan op verzoek of ambtshalve in de loop van een geding overlegging bevelen van het geheel of van een gedeelte van de boekhouding van een onderneming betreffende het te onderzoeken geschil. De rechter kan daarbij maatregelen opleggen om de vertrouwelijkheid van de desbetreffende stukken te vrijwaren.
§ 4. Behoudens tegenbewijs, levert een door een onderneming aanvaarde of niet binnen een redelijke termijn betwiste factuur tegen deze onderneming bewijs op van de aangevoerde rechtshandeling.
Het gebrek aan betwisting van een factuur door een persoon die geen onderneming is, kan niet worden beschouwd als een aanvaarding van die factuur, behalve wanneer deze afwezigheid van betwisting een omstandig stilzwijgen uitmaakt. De uitdrukkelijke of stilzwijgende aanvaarding van een factuur door een persoon die geen onderneming is, maakt een feitelijk vermoeden uit. Iedere overeenkomst die afwijkt van de regels in dit lid en afgesloten is voor het ontstaan van het geschil, is nietig.
```

### civil-code-book-8-evidence-2019 p-73c2c6d0caa0e7423431d2df (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.12. Onmogelijkheid om te bewijzen
De in artikel 8.9 bedoelde regels lijden uitzondering in geval van materiële of morele onmogelijkheid zich een akte te verschaffen of indien het gebruikelijk is geen akte op te stellen.
Hetzelfde geldt wanneer de akte verloren is gegaan door overmacht.
```

### civil-code-book-8-evidence-2019 p-25be979a1109d8a80dea671f (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.13. Andere uitzonderingen
In afwijking van artikel 8.9, kan het ondertekend geschrift worden vervangen door een bekentenis, een beslissende eed of een begin van bewijs door geschrift voor zover dit laatste wordt aangevuld met een ander bewijsmiddel.
```

### civil-code-book-8-evidence-2019 p-393cd4da0f2ee842798479f1 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.14. Bewijs door en tegen derden
Derden kunnen het bewijs van een rechtshandeling met alle bewijsmiddelen leveren.
Onverminderd artikel 8.22, kan een partij het bewijs van een rechtshandeling ten aanzien van derden leveren met alle bewijsmiddelen.
Hoofdstuk 3. Bewijsmiddelen
Afdeling 1. Bewijs door ondertekend geschrift
Onderafdeling 1. Authentieke akte
```

### civil-code-book-8-evidence-2019 p-43dd546d1aa7c650edafa7c6 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.1.Definities
Wordt verstaan onder:
1° geschrift: een geheel van alfabetische tekens of van enige andere verstaanbare tekens aangebracht op een drager die de mogelijkheid biedt toegang ertoe te hebben gedurende een periode die is afgestemd op het doel waarvoor de informatie kan dienen en waarbij de integriteit ervan wordt beschermd, welke ook de drager en de transmissiemogelijkheden zijn;
2° handtekening: een teken of een opeenvolging van tekens, aangebracht met de hand, elektronisch of via ieder ander procedé, waarmee een persoon zich identificeert en waaruit zijn wilsuiting blijkt;
3° elektronische handtekening: een handtekening conform artikel 3,10° tot 3,12° van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
4° onderhandse akte: een geschrift dat rechtsgevolgen beoogt, dat door de partij(en) ondertekend wordt met de bedoeling om met de inhoud ervan in te stemmen, en dat geen authentieke akte is;
5° authentieke akte: een geschrift dat in de wettelijke vorm is verleden voor een openbare of ministerieel ambtenaar die de bevoegdheid en hoedanigheid heeft om te instrumenteren;
6° ondertekend geschrift: elke onderhandse of authentieke akte;
7° begin van bewijs door geschrift: elk geschrift dat uitgaat van degene die een rechtshandeling betwist of van degene die hij vertegenwoordigt, en waardoor de aangevoerde rechtshandeling waarschijnlijk wordt gemaakt;
8° getuigenis: een verklaring afgelegd door een derde onder de voorwaarden van de artikelen 915 en volgende en 961/1 en volgende van het Gerechtelijk Wetboek;
9° feitelijk vermoeden: een bewijsmiddel waarbij de rechter het bestaan van één of meer onbekende feiten afleidt uit het voorhanden zijn van één of meer bekende feiten;
10° bekentenis: een erkenning door een persoon of door haar bijzonder gevolmachtigde vertegenwoordiger van een feit dat rechtsgevolgen tegen hem kan hebben;
11° samengestelde bekentenis: een bekentenis die gepaard gaat met verduidelijkingen of voorbehouden die van aard zijn om de rechtsgevolgen ervan teniet te doen of te beperken;
12° eed: een plechtige verklaring van een partij voor een rechter waarbij zij de waarachtigheid van haar beweringen bevestigt;
13° toelaatbaarheid: de verenigbaarheid van het bewijs met de regels in dit boek die bepalen onder welke voorwaarden een bepaald bewijsmiddel kan uitmaken van een betwist feit;
14° bewijswaarde: de mate waarin een bewijselement de rechter overtuigt;
15° wettelijke bewijswaarde: de mate waarin een bewijsmiddel volgens de wet bewijs oplevert en de rechter en de partijen door dit bewijsmiddel gebonden zijn.
Afdeling 2. Aanvullend karakter van de bewijsregels
```

### civil-code-book-8-evidence-2019 p-12617943993343293eab3349 (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.2. Algemene regel
Behoudens de in dit boek opgenomen definities en behalve in de gevallen waarin de wet anders bepaalt, zijn alle regels van dit boek van aanvullend recht.
Afdeling 3. Voorwerp van het bewijs
```

### civil-code-book-8-evidence-2019 p-9dd8357cd6a28774e986e303 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.3. Algemene regel
Behalve in de gevallen waarin de wet anders bepaalt, moeten feiten of rechtshandelingen worden bewezen wanneer ze aangevoerd en betwist zijn.
Algemeen bekende feiten of ervaringsregels moeten niet bewezen worden.
Het recht, zelfs buitenlands, moet niet bewezen worden.
Afdeling 4. Bewijslast
```

### civil-code-book-8-evidence-2019 p-03bb769e7e8e017a42b50c74 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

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
Dossiernummer : 2019041329
Naar boven
Naar boven
```

### civil-code-book-8-evidence-2019 p-cba0ef3347d569e175c31ff0 (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Titel
2019A12168
13 APRIL 2019. - BURGERLIJK WETBOEK - BOEK 8 : " Bewijs "(NOTA : Raadpleging van vroegere versies vanaf 14-05-2019 en tekstbijwerking tot 29-03-2024)
Bron: Justitie
Publicatie: 14 mei 2019
Nummer: 2019A12168
bladzijde: 46353
Dossiernummer: 2019-04-13/29
Inwerkingtreding : 1 november 2020
1 gearchiveerde versie
1 uitvoeringbesluit
```

### civil-code-book-8-evidence-2019 p-d03cf6d4da045900a87c2d27 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Inhoudstafel
Boek 8. - Bewijs
Hoofdstuk 1. Algemene bepalingen
Afdeling 1. Definities
```

### civil-code-book-6-extracontractual-liability-2024 p-5d5c9cd83352f7244efdb404 (context by lk-ab3eb85b-2935-4956-a6a0-714978a8f76e)

```text
Art. 6.32. Ogenblik van de bepaling van de omvang van de schade
De omvang van de schade wordt bepaald op de datum die het tijdstip van de effectieve schadeloosstelling zo dicht mogelijk benadert.
Afdeling 2. - Herstel in natura
```

### civil-code-book-6-extracontractual-liability-2024 p-4abcfc5c187b8d9b9f262e31 (cited by lk-ab3eb85b-2935-4956-a6a0-714978a8f76e)

```text
Art. 6.33. Herstel in natura
§ 1. Het herstel in natura strekt ertoe de schadelijke gevolgen van een tot aansprakelijkheid leidend feit in werkelijkheid ongedaan te maken.
De rechter kan hiertoe de rechtstoestand van partijen wijzigen of bevel geven maatregelen uit te voeren door de aansprakelijke of, op diens kosten, door een derde en kan de benadeelde machtigen zich hiervoor in de plaats te stellen van de aansprakelijke.
§ 2. Wanneer de benadeelde dit vordert, wordt het herstel in natura bevolen, tenzij dit onmogelijk of kennelijk onredelijk is, de uitoefening van dwang op de persoon van de aansprakelijke vereist of in strijd is met de menselijke waardigheid.
De aansprakelijke kan aanbieden om de schade in natura te herstellen. De benadeelde kan evenwel dit aanbod weigeren indien hij hiervoor gegronde redenen heeft.
Afdeling 3. - Raming van de schade
```

### civil-code-book-6-extracontractual-liability-2024 p-d14e864c7abb44f092d49a2d (context by lk-ab3eb85b-2935-4956-a6a0-714978a8f76e)

```text
Art. 6.34. Toekomstige schade die het gevolg is van een aantasting van de fysieke of psychische integriteit
Toekomstige schade die het gevolg is van een aantasting van de fysieke of psychische integriteit wordt vergoed onder de vorm van een bedrag vastgesteld op forfaitaire wijze, door kapitalisatie of onder de vorm van een rente, naargelang dit passend is. Hierbij wordt, onder meer rekening gehouden met de toestand van de partijen en de belangen van de benadeelde.
De rechter kan een rente opleggen ook al wordt zij niet gevorderd, wanneer doorslaggevende motieven in verband met de bescherming van de benadeelde dit verantwoorden.
```

### crossroads-bank-act-1990 p-df7eef567bfb20ac72583edf (context by lk-b4fbb1e8-e82f-412a-bba3-23d1d3bb4831)

```text
Art. 13.<W 2007-03-01/37, art. 42, 029; Inwerkingtreding : 24-03-2007> Onverminderd het bepaalde [1 in artikel 15]1 deelt de Kruispuntbank, op eigen initiatief of op hun verzoek, sociale gegevens mee aan personen die deze nodig hebben voor het uitvoeren van de opdrachten die door of krachtens een wet, een decreet of een ordonnantie aan hen zijn toegewezen of voor het vervullen van taken van algemeen belang die door of krachtens een wet, een decreet of een ordonnantie aan hen zijn toevertrouwd.
----------
(1)<W 2018-09-05/01, art. 16, 040; Inwerkingtreding : 10-09-2018>
```

### crossroads-bank-act-1990 p-f2d1bffb5c3ec12168c08b8b (cited by lk-b4fbb1e8-e82f-412a-bba3-23d1d3bb4831)

```text
Art. 14.(De mededeling van sociale gegevens van persoonlijke aard door of aan instellingen van sociale zekerheid gebeurt met tussenkomst van de Kruispuntbank behalve indien het gaat om een mededeling respectievelijk aan of door volgende personen :) <W 2007-03-01/37, art. 43, 1°, 029; Inwerkingtreding : 24-03-2007>
1° de personen waarop de gegevens betrekking hebben, hun wettelijke vertegenwoordigers, evenals degenen die door hen uitdrukkelijk werden gemachtigd om de gegevens (te verwerken); <W 2007-03-01/37, art. 43, 2°, 029; Inwerkingtreding : 24-03-2007>
2° de personen, andere dan de instellingen van sociale zekerheid, (die de betrokken gegevens moeten verwerken met het oog op het vervullen van hun verplichtingen inzake sociale zekerheid), hun aangestelden of lasthebbers, of degenen die door hen uitdrukkelijk werden gemachtigd om de gegevens (te verwerken); <W 2007-03-01/37, art. 43, 2° en 3°, 029; Inwerkingtreding : 24-03-2007>
2°bis (...) <W 2007-03-01/37, art. 43, 4°, 029; Inwerkingtreding : 24-03-2007>
3° (de personen aan wie door de in 2° bedoelde personen werken in onderaanneming worden toevertrouwd voor de toepassing van de sociale zekerheid;) <W 2007-03-01/37, art. 43, 5°, 029; Inwerkingtreding : 24-03-2007>
4° de instellingen naar buitenlands recht in het kader van de toepassing van de internationale overeenkomsten inzake sociale zekerheid;
5° in de gevallen bepaald door de Koning, de instellingen van sociale zekerheid, hun aangestelden of lasthebbers, evenals degenen die door hen uitdrukkelijk werden gemachtigd om de gegevens (te verwerken), voor de vervulling van hun taken; <W 2007-03-01/37, art. 43, 2°, 029; Inwerkingtreding : 24-03-2007>
[2 6° volgens de nadere regels bepaald door de Koning, het Rekenhof, voor zover het op een gemotiveerde wijze kan aantonen dat het voor de vervulling van zijn door de regelgeving opgelegde taken wenselijk is dat de mededeling zonder de tussenkomst van de Kruispuntbank verloopt.]2
(De mededeling door de verzekeringsinstellingen bedoeld in artikel 2, i), van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, aan de zorgverleners en aan de tariferingsdiensten, respectievelijk bedoeld in artikel 2, n), en 165 van dezelfde wet, van de sociale gegevens van persoonlijke aard die deze bestemmelingen nodig hebben voor de uitvoering van hun opdrachten bedoeld in dezelfde wet en die het voorwerp uitmaakt van een principiële machtiging in uitvoering van artikel 15, geschiedt door bemiddeling van het Nationaal Intermutualistisch College en zonder bemiddeling van de Kruispuntbank.) <W 2004-12-27/30, art. 15, 025; Inwerkingtreding : 01-01-2005>
De Koning kan de voorwaarden bepalen waaronder de in het eerste lid bedoelde machtigingen worden verleend. De machtigingen (bedoeld in het (eerste lid, 1°, 2° en 5°)) worden schriftelijk gegeven en kunnen een maximale geldigheidsduur bepalen. <W 2002-08-02/45, art. 39, 017 ; Inwerkingtreding : 29-08-2002> <W 2007-03-01/37, art. 43, 6°, 029; Inwerkingtreding : 24-03-2007>
[1 De kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité]1 kan op voorstel van de Kruispuntbank voorzien in een vrijstelling van de in het eerste lid bedoelde tussenkomst van de Kruispuntbank, voor zover deze tussenkomst geen toegevoegde waarde kan bieden.) <W 2007-03-01/37, art. 43, 7°, 029; Inwerkingtreding : 24-03-2007>
[1 Een mededeling van persoonsgegevens door of aan een instantie van een Gemeenschap of een Gewest, vrijwillig ingeschakeld in het netwerk met toepassing van artikel 18, aan of door een andere instantie van dezelfde Gemeenschap of hetzelfde Gewest gebeurt niet met de tussenkomst van de Kruispuntbank, tenzij deze instanties hierom verzoeken.]1
----------
(1)<W 2018-09-05/01, art. 17, 040; Inwerkingtreding : 10-09-2018>
(2)<W 2026-06-28/05, art. 3, 042; Inwerkingtreding : 18-07-2026>
```

### crossroads-bank-act-1990 p-ab0af36e3e46f33a81f5c4cc (context by lk-b4fbb1e8-e82f-412a-bba3-23d1d3bb4831)

```text
Art. 14bis. [1 De sociale gegevens die met tussenkomst van de Kruispuntbank op een elektronische wijze worden meegedeeld door of aan instellingen van sociale zekerheid of personen tot wie het geheel of een deel van de rechten en verplichtingen die voortvloeien uit deze wet en haar uitvoeringsmaatregelen met toepassing van artikel 18, werd uitgebreid alsook hun weergave op een leesbare drager, hebben dezelfde bewijswaarde als ze zouden hebben indien ze op een papieren drager waren meegedeeld.
De sociale gegevens die zonder tussenkomst van de Kruispuntbank op een elektronische wijze worden meegedeeld door of aan instellingen van sociale zekerheid in de gevallen bedoeld in artikel 14, eerste lid, 1°, 2°, 3° en 5°, alsook hun weergave op een leesbare drager, hebben dezelfde bewijswaarde als ze zouden hebben indien ze op een papieren drager waren meegedeeld.]1
----------
(1)<Ingevoegd bij W 2013-03-19/03, art. 55, 034; Inwerkingtreding : 08-04-2013>
```

### civil-code-book-6-extracontractual-liability-2024 p-7acc945cb623d1d13123b6e6 (context by lk-c60c9723-20cc-456f-909b-de044ef833c2)

```text
Art. 6.53. Samenloop met andere aansprakelijkheidsgronden
Deze afdeling laat de rechten die de benadeelde ontleent aan het recht inzake contractuele of buitencontractuele aansprakelijkheid onverlet.
```

### civil-code-book-6-extracontractual-liability-2024 p-8ef38ee7b5d23f007d509644 (cited by lk-c60c9723-20cc-456f-909b-de044ef833c2, lk-d3f03e96-a855-41ec-8b3f-7e61fd6aca7f)

```text
Art. 6.46. In het verkeer brenging
Onder "in het verkeer brengen" wordt verstaan de eerste daad waaruit de bedoeling van de producent blijkt om aan het product de bestemming te verlenen die hij aan dat product geeft door overdracht aan derden of door gebruik ten behoeve van laatstgenoemden.
```

### civil-code-1804-limitation-part p-120d20bd69fec184cb5bbd9b (context by lk-c60c9723-20cc-456f-909b-de044ef833c2)

```text
Art. 2277bis. <Ingevoegd bij W 06-08-1993, art. 64>. De rechtsvordering van verzorgingsverstrekkers met betrekking tot de door hen geleverde geneeskundige verstrekkingen, diensten en goederen, daar inbegrepen de vordering wegens bijkomende kosten, verjaart ten overstaan van de patiënt door verloop van een termijn van 2 jaar te rekenen vanaf het einde van de maand waarin deze zijn verstrekt.
Dezelfde bepaling is van toepassing voor geneeskundige verstrekkingen, diensten, goederen en bijkomende kosten welke door de verplegings- en verzorgingsinstelling of door derden werden geleverd of gefaktureerd.
```

### civil-code-1804-limitation-part p-0a9379ce44dc4480fb0560b3 (cited by lk-c60c9723-20cc-456f-909b-de044ef833c2)

```text
Art. 2277ter. <Ingevoegd bij W 2007-04-25/38, art. 216; Inwerkingtreding : 18-05-2007> § 1. Rechtsvorderingen ingesteld door publieke overheden tot vergoeding van de kosten voor maatregelen tot voorkoming en tot het herstel van milieuschade verjaren door verloop van vijf jaar vanaf de dag waarop de maatregelen geheel zijn voltooid of waarop de aansprakelijke persoon is geïdentificeerd, indien die laatstgenoemde datum later is.
De in het eerste lid vermelde rechtsvorderingen verjaren in ieder geval door verloop van dertig jaar vanaf de dag volgend op die waarop het feit dat tot milieuschade heeft geleid, heeft plaatsgevonden.
§ 2. Milieuschade ten gevolge van nucleaire activiteiten of ten gevolge van activiteiten die hoofdzakelijk de landsverdediging of de internationale veiligheid dienen, alsook milieuschade ten gevolge van oorlogshandelingen, vijandelijkheden, burgeroorlog, oproer of milieuschade ten gevolge van een natuurverschijnsel dat uitzonderlijk, onontkoombaar en onafwendbaar is, of milieuschade ten gevolge van activiteiten die uitsluitend tot doel hebben bescherming te bieden tegen natuurrampen, valt niet onder het toepassingsgebied van dit artikel.
```

### civil-code-1804-limitation-part p-5a40f213e4725ed835df6c0e (context by lk-c60c9723-20cc-456f-909b-de044ef833c2)

```text
Art. 2278.De verjaringen waarover in de artikelen van deze afdeling gehandeld wordt, lopen tegen minderjaringen en [1 personen beschermd krachtens artikel 492/1]1; behoudens hun verhaal op hun [1 voogd of bewindvoerder ]1.
----------
(1)<W 2013-03-17/14, art. 146, 013; Inwerkingtreding : 01-09-2014 (W 2014-05-12/02, art. 22)>
```

### economic-law-code-2013 p-1b7d11b29569135bef1290f1 (context by lk-c79f43a2-fceb-4829-bf96-500f48c9c39e)

```text
Art. III.22.[1 Het ondernemingsnummer en het vestigingseenheidsnummer toegekend op het ogenblik van de inschrijving in de Kruispuntbank van Ondernemingen worden onmiddellijk na de toekenning medegedeeld [2 aan de geregistreerde entiteit]2 door de krachtens artikel III.19, eerste lid, aangewezen overheden, administraties en diensten.
De Koning bepaalt de toekenningregels, de wijze van afleveren en de samenstelling van het ondernemings- en vestigingseenheidsnummer.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 55, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-fbd45b537d20957570f96354 (cited by lk-c79f43a2-fceb-4829-bf96-500f48c9c39e)

```text
Art. III.23.[1 Het gebruik van het ondernemingsnummer is verplicht in de betrekkingen die de [2 geregistreerde entiteiten]2 hebben met de administratieve en rechterlijke overheden, evenals in de betrekkingen die deze laatste onderling hebben.
De krachtens artikel III.19, eerste lid, aangewezen overheden, administraties en diensten nemen, teneinde de unieke gegevensinzameling mogelijk te maken, de nodige maatregelen opdat het ondernemings- en vestigingseenheidsnummer een sleutel vormt die toegang geeft tot zowel de gegevens die opgenomen zijn in de Kruispuntbank van Ondernemingen, als tot de gegevens die zijn opgenomen in de door hen beheerde repertoria en geautomatiseerde bestanden, onverminderd de wettelijke en reglementaire bepalingen die de toegang tot deze gegevens regelen.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 56, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-942f8df7963940869fc0d5dc (context by lk-c79f43a2-fceb-4829-bf96-500f48c9c39e)

```text
Art. III.24.
<Opgeheven bij W 2018-04-15/14, art. 57, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-2782542af267046fd61f838d (context by lk-c79f43a2-fceb-4829-bf96-500f48c9c39e)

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

### economic-law-code-2013 p-18689bb15bad5ab56a05b439 (cited by lk-c79f43a2-fceb-4829-bf96-500f48c9c39e)

```text
Art. I.4.[1 Voor de toepassing van boek III, titel 2 gelden de volgende definities :
1� [2 geregistreerde entiteit]2 : elke entiteit die zich dient in te schrijven in de Kruispuntbank van Ondernemingen krachtens artikel III.16;
2� dienst : openbare dienst, instelling, natuurlijke persoon of rechtspersoon, aan wie taken van openbare dienst of van algemeen belang zijn toevertrouwd in uitvoering van boek III, titel 2;
3� beheersdienst : de dienst binnen de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie belast met het beheer van de Kruispuntbank van Ondernemingen;
4� de minister : de minister bevoegd voor Middenstand;]1
[2 5� inschrijvingsplichtige onderneming : elke entiteit die zich dient in te schrijven krachtens artikel III.49;]2
[3 6� werkend vennoot: de persoon zoals gedefinieerd in artikel 23bis/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen";
"7� helper: de persoon zoals gedefinieerd in artikel 6 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, met uitzondering van de personen bedoeld in de artikelen 7 en 7bis van voornoemd besluit.]3
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 37, 059; Inwerkingtreding : 01-11-2018>
(3)<W 2023-12-22/06, art. 72, 126; Inwerkingtreding : 01-07-2024>
Art. I.4/1. [1 Voor de toepassing van boek III, titel 3, hoofdstuk 1, geldt de volgende definitie :
1� onderneming: iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen.]1
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 38, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-d8f53c647e1c999a1d226d1f (context by lk-c79f43a2-fceb-4829-bf96-500f48c9c39e)

```text
Art. I.5.[1 Voor de toepassing van boek III, titel 3, hoofdstuk 2, geldt de volgende definitie :
1� boekhoudplichtige onderneming : een onderneming in de zin van artikel III.82;]1
----------
(1)<W 2018-04-15/14, art. 39, 059; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 2. - [1 Definities eigen aan Boek IV.]1
----------
(1)<W 2016-06-29/01, art. 2, 036; Inwerkingtreding : 16-07-2016>
```

### economic-law-code-2013 p-deed8164f9f003587f4de70f (context by lk-da3115be-7ccf-4538-b9ff-1d31323a2f15)

```text
Art. VI.36.
<Opgeheven bij KB 2017-12-13/14, art. 12,2�, 056; Inwerkingtreding : 01-01-2018>
TITEL 3. - [1 Overeenkomsten met consumenten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 1. - [1 Algemene bepalingen]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-9fed95d4f430412551d168b5 (cited by lk-da3115be-7ccf-4538-b9ff-1d31323a2f15)

```text
Art. VI.37. [1 � 1. Indien alle of bepaalde bedingen van een overeenkomst tussen een onderneming en een consument schriftelijk zijn, moeten ze op duidelijke en begrijpelijke wijze zijn opgesteld.
� 2. In geval van twijfel over de betekenis van een beding, prevaleert de voor de consument gunstigste interpretatie. Deze interpretatieregel is niet van toepassing in het kader van de vordering tot staking bedoeld in boek XVII.
Een overeenkomst tussen een onderneming en een consument kan onder meer worden ge�nterpreteerd aan de hand van de handelspraktijken die er rechtstreeks verband mee houden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-5da1049eedbb8f3a7c2acdaf (context by lk-da3115be-7ccf-4538-b9ff-1d31323a2f15)

```text
Art. VI.38.[1 Wanneer een overeenkomst met een consument werd gesloten ingevolge een oneerlijke handelspraktijk bedoeld in artikel VI.100, 12�, 16� en 17�, en artikel VI.103, 1�, 2� en 8�, kan de consument de terugbetaling van de betaalde bedragen eisen binnen een redelijke termijn vanaf het ogenblik waarop hij kennis had of hoorde te hebben van het bestaan ervan, zonder teruggave van het reeds geleverde product.
Wanneer een overeenkomst met een consument werd gesloten ingevolge een oneerlijke handelspraktijk bedoeld in de artikelen VI.93 tot VI.95, VI.100, 1� tot 11�, 13� tot 15�, 18� tot [3 39�]3, en artikel VI.103, 3� tot 7�, kan de rechter, onverminderd de gemeenrechtelijke sancties, de terugbetaling aan de consument van de door hem betaalde bedragen bevelen, zonder teruggave van het reeds geleverde product.
In geval van niet-gevraagde levering aan de consument in de zin van artikel VI.103, 6�, is de consument in elk geval vrijgesteld van betaling van de prijs en van elke andere tegenprestatie. Het feit dat hij niet reageert op de levering betekent niet dat hij ermee instemt.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 13, 107; Inwerkingtreding : 28-05-2022>
(3)<W 2026-07-22/06, art. 7, 148; Inwerkingtreding : 27-09-2026>
```

### crossroads-bank-act-1990 p-ffddbae351989d9124090aef (context by lk-e6d64d43-6f53-4109-ad7b-543ae07abe7b)

```text
Art. 26.§ 1. De instellingen van sociale zekerheid en de Kruispuntbank wijzen, al dan niet onder hun personeel, een [1 beroepsbeoefenaar in de gezondheidszorg]1 aan onder wiens toezicht en verantwoordelijkheid de behandeling, de uitwisseling en de bewaring van de (sociale gegevens van persoonlijke aard die de gezondheid betreffen) gebeurt. <W 2000-08-12/62, art. 95, 1°, 014; Inwerkingtreding : 10-09-2000>
De identiteit van deze geneesheer wordt aan [1 de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité]1 medegedeeld. <W 2007-03-01/37, art. 48, 029; Inwerkingtreding : 24-03-2007>
De Koning kan de regelen bepalen volgens dewelke de verantwoordelijke geneesheer zijn opdracht uitvoert.
§ 2. De natuurlijke personen die de (sociale gegevens van persoonlijke aard die de gezondheid betreffen) mogen opslaan, raadplegen, wijzigen, verwerken of vernietigen of die er toegang toe mogen hebben wanneer ze in het archief worden bewaard, worden bij naam aangewezen. De inhoud en de draagwijdte van de toegangsmachtiging worden vastgelegd en er wordt melding van gemaakt in een regelmatig bijgehouden register. <W 2000-08-12/62, art. 95, 1°, 014; Inwerkingtreding : 10-09-2000>
§ 3. De toegang tot de (sociale gegevens van persoonlijke aard die de gezondheid betreffen) opgeslagen in de geautomatiseerde sociale-gegevensbanken geschiedt door middel van individuele toegangs- en bevoegdheidscodes. De titularissen van deze codes mogen ze aan niemand bekend maken. <W 2000-08-12/62, art. 95, 2°, 014; Inwerkingtreding : 10-09-2000>
De bewaring van de (sociale gegevens van persoonlijke aard die de gezondheid betreffen) in een geautomatiseerd archief moet gebeuren op niet rechtstreeks toegankelijke informatiedragers. <W 2000-08-12/62, art. 95, 1°, 014; Inwerkingtreding : 10-09-2000>
----------
(1)<W 2018-09-05/01, art. 25, 040; Inwerkingtreding : 10-09-2018>
Afdeling 5. - De verplichtingen van de werkgevers.
```

### crossroads-bank-act-1990 p-50e3b14f67923ca33de000d4 (cited by lk-e6d64d43-6f53-4109-ad7b-543ae07abe7b)

```text
Art. 27. <W 2000-08-12/62, art. 96, 014; Inwerkingtreding : 10-09-2000> ledere werkgever moet de werknemers over wie hij sociale gegevens van persoonlijke aard heeft opgeslagen of heeft ontvangen, kennis geven van de bepalingen van deze wet en haar uitvoeringsbesluiten die strekken tot de bescherming van hun persoonlijke levenssfeer.
Afdeling 6. - Het beroepsgeheim.
```

### crossroads-bank-act-1990 p-f82286efdd690abc42ee50e1 (context by lk-e6d64d43-6f53-4109-ad7b-543ae07abe7b)

```text
Art. 28.Hij die uit hoofde van zijn functies betrokken is bij de inzameling, de verwerking of de mededeling van sociale gegevens van persoonlijke aard of kennis heeft van dergelijke gegevens is ertoe gehouden het vertrouwelijk karakter ervan te eerbiedigen; hij wordt evenwel van die plicht ontheven [1 wanneer hij geroepen wordt om in rechte of in het raam van de uitoefening van het recht van onderzoek bedoeld in artikel 56 van de gecoördineerde Grondwet een getuigenis af te leggen,]1 of wanneer de wet hem van deze plicht ontslaat of hem verplicht bekend te maken wat hij weet. <W 2000-08-12/62, art. 97, 014; Inwerkingtreding : 10-09-2000> <W 2007-03-01/37, art. 49, 029; Inwerkingtreding : 24-03-2007>
----------
(1)<W 2018-09-05/01, art. 26, 040; Inwerkingtreding : 10-09-2018>
Afdeling 7. - De vernietiging van de gegevensbanken van de Kruispuntbank en van de sociale-gegevensbanken.
```

### crossroads-bank-act-1990 p-a6a6e4289510f81f2e931fb5 (context by lk-e6d64d43-6f53-4109-ad7b-543ae07abe7b)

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
Dossiernummer : 1990011531
Naar boven
Naar boven
```

### crossroads-bank-act-1990 p-bb1cc0f69880181565889229 (cited by lk-e6d64d43-6f53-4109-ad7b-543ae07abe7b)

```text
Titel
1990022014
15 JANUARI 1990. - Wet houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid. (NOTA : Raadpleging van vroegere versies vanaf 02-10-1990 en tekstbijwerking tot 08-07-2026)
Bron: Sociale Voorzorg
Publicatie: 22 februari 1990
Nummer: 1990022014
bladzijde: 3288
Dossiernummer: 1990-01-15/31
Inwerkingtreding :
1 januari 1991 (ART. 1 - ART. 2) (ART. 30 - ART. 36) (ART. 6 - ART. 8) (ART. 72 - ART. 77) (ART. 79) (ART. 81 - ART. 82) (Art.85-Art.89) (Art.93-Art.94)
1 maart 1991 (ART. 37 - ART. 45) (Art.92,L1-Art.92,L3) (Art.92,L13)
1 januari 1992 (ART. 3 - ART. 5) (ART. 46 - ART. 71) (ART. 6 - ART. 8) (ART. 78) (ART. 80) (ART. 83 - ART. 84) (ART. 9 - ART. 29) (Art.90-Art.91) (Art.92,L4-Art.92,L12)
onbepaald (Art.83)
Opheffing : 30 juni 2000 (ART. 16BIS)
Erratum :Publicatie van 2 juni 1990, nummer 1990022271, bladzijde 11461, Errata
Erratum: Publicatie van 2 juni 1990, nummer 1990922449, bladzijde 18662, Errata
Deze tekst heeft de volgende teksten gewijzigd:
1983021322 1963071701 1963042504 1984021127 1981001048
41 gearchiveerde versies
112 uitvoeringbesluiten
```

### crossroads-bank-act-1990 p-f3203c9f34a5c17aa317b402 (context by lk-e6d64d43-6f53-4109-ad7b-543ae07abe7b)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen.
Afdeling 1. - Oprichting van de Kruispuntbank.
```

### civil-code-book-6-extracontractual-liability-2024 p-d63b41ef1d9c9dbb31a1cc4c (context by lk-ef98a924-763f-4f46-8f82-de59745d893d)

```text
Art. 6.3. Buitencontractuele en contractuele aansprakelijkheid
§ 1. Tenzij de wet of het contract anders bepaalt, zijn de wettelijke bepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen medecontractanten.
Indien de benadeelde echter op grond van de buitencontractuele aansprakelijkheid schadeloosstelling voor schade veroorzaakt door de niet-nakoming van een contractuele verbintenis vordert van zijn medecontractant, kan deze medecontractant de verweermiddelen inroepen die voortvloeien uit zijn contract met de benadeelde, uit de wetgeving inzake bijzondere contracten en uit de bijzondere verjaringsregels van toepassing op het contract. Dit is niet het geval bij vorderingen tot schadeloosstelling voor schade als gevolg van een aantasting van de fysieke of psychische integriteit of van een fout begaan met het opzet schade te veroorzaken.
§ 2. Tenzij de wet of het contract anders bepaalt, zijn de wetsbepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen de benadeelde en de hulppersoon van zijn medecontractanten.
Indien de benadeelde echter op grond van de buitencontractuele aansprakelijkheid schadeloosstelling voor schade veroorzaakt door de niet-nakoming van een contractuele verbintenis vordert van een hulppersoon van zijn medecontractant, kan deze laatste dezelfde verweermiddelen inroepen als zijn opdrachtgever op grond van paragraaf 1 kan inroepen met betrekking tot de verbintenissen aan de uitvoering waarvan de hulppersoon meewerkt.
De hulppersoon kan eveneens de verweermiddelen inroepen die hij zelf in dit verband tegen zijn medecontractant kan inroepen op grond van paragraaf 1.
Afdeling 3. - Rechtspersonen
```

### civil-code-book-6-extracontractual-liability-2024 p-14b82c705a9619f2b4d14511 (cited by lk-ef98a924-763f-4f46-8f82-de59745d893d)

```text
Art. 6.4. Gelijke behandeling van rechtspersonen en natuurlijke personen
Tenzij de wet anders bepaalt, zijn de bepalingen van dit boek van toepassing op zowel private en publieke rechtspersonen als natuurlijke personen.
HOOFDSTUK 2. - Feiten die tot aansprakelijkheid leiden
Afdeling 1. - Aansprakelijkheid voor eigen daad
Onderafdeling 1. - Fout
```

### civil-code-book-6-extracontractual-liability-2024 p-b69d524c23a6890f49b0a568 (context by lk-ef98a924-763f-4f46-8f82-de59745d893d)

```text
Art. 6.5. Beginsel
Eenieder is aansprakelijk voor de schade die hij door zijn fout aan een ander veroorzaakt.
```

