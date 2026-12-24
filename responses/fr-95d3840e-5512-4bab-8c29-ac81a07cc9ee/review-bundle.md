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
  "detail": "run by the remote factory executor at 25b18636b17fd0faf6ea5077a192d45f03f72695"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 25b18636b17fd0faf6ea5077a192d45f03f72695"
 }
]
```

## lk-314efe34-7305-40a1-a776-a3e3875e9034

- inputSha256: `58e25e747e0734416e9a6aca7a59f69ac50d6ff65de22efa6b38df914ed04c1b`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (cited), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (context), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (context), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (cited), dimona-royal-decree-2002-recopy-2026-12/p-bc2be6fcbda8be688d4cb848 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-314efe34-7305-40a1-a776-a3e3875e9034","kind":"obligation","title":"Temporary-work agencies add user-company data to the Dimona (art. 6 § 1); for workers with an open-ended agency contract § 2 derogates: basic data when the worker starts, and per assignment the worker's identification and the § 1 data that the institution does not yet hold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"1° de datum van aanvang van tewerkstelling bij de gebruiker;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"3° het nummer waaronder de gebruiker is ingeschreven bij de instelling."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector."},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer"},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int."},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :\n1° het tijdstip van het begin van de prestaties;\n2° het tijdstip van het einde van de prestaties.)"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-71dd376c2bb5f7468353ed45","quote":"Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat."},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>"},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"2° de datum van het einde van de tewerkstelling bij de gebruiker;"},{"id":"e13","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"4° het nummer van het Paritair Comité voor de uitzendarbeid;\n5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen."}],"actor":{"text":"Employers under the joint committee for agency work (temporary-work agencies).","evidenceIds":["e1","e5"]},"action":{"text":"Must communicate, with the art. 4 and 5 data, the start and end dates of employment with the user, the user's registration number, the agency joint committee number and, where applicable, proof of electronic reading of the social identity card. For an agency worker employed as an occasional worker with a user under the joint committee for hotels, agriculture or horticulture, also the start and end time of the work per day (§ 1, 6°).","evidenceIds":["e1","e2","e12","e3","e13","e9"]},"exceptions":[{"text":"Open-ended agency contract (art. 8ter of the Act of 24 July 1987): § 2 derogates from § 1. The agency declares the art. 4 and 5 data for the worker, and for each assignment entrusted to that worker it communicates the worker's identification number (or, if there is none, name, first names, place and date of birth and main residence) and the data listed in § 1, except data that the institution collecting the contributions already holds.","evidenceIds":["e6","e4","e7","e8"]}],"timing":[{"text":"General rule: the data of this section are communicated at the latest when the worker starts work (art. 8).","evidenceIds":["e10"]},{"text":"Open-ended agency contract: the art. 4 and 5 data at the latest when the worker starts work (§ 2, first paragraph). The second paragraph, on the data per assignment, gives no moment of its own.","evidenceIds":["e4","e7"]},{"text":"§ 2 applies from 16 October 2017 according to the publisher.","evidenceIds":["e11"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","The general declaration deadline is recorded in lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a. How the general deadline of art. 8 works for the data per assignment under § 2, second paragraph, was not checked in RSZ instructions.","For Flie: when a construction company uses agency workers, the agency (not the user) files Dimona and names the user; the user's own obligations (e.g. attendance registration) are separate.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6

- inputSha256: `b2fc09365623ae237a194e27f4991ebfe82254a6b7fec237b5e0549b1411d1d2`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (context), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (cited), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6","kind":"definition","title":"Students: extra Dimona data, including the workplace address replacing sending the contract to inspection (2002 report)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van"},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld."}],"actor":{"text":"Employers declaring a student.","evidenceIds":["e1"]},"action":{"text":"Must give the art. 7 data only for students; the workplace address in the declaration replaces sending a copy of the student contract to the inspection services.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Operative art. 7 as archived (consolidated to 31 March 2022): for persons referred to in art. 120 of the Employment Contracts Act, the employer adds the student capacity, the address of the place of performance only if it differs from the registered-office address recorded in the Crossroads Bank for Enterprises, the end date of the contract, and the planned hours per calendar quarter.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Changes to student declarations after the archived consolidation of 31 March 2022, for example on the hours quota, were not verified here.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Art. 7 is the operative text for the data to be declared. The statement that the workplace address replaces sending a copy of the contract to the inspection services comes only from the 2002 report.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0

- inputSha256: `64a495b8993c12e876b855db3e36bbd931c012952c6fd28dbcd9aab078653f0b`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-c50f0401c45e6bb5d5cf126a (cited), construction-liability-insurance-act-2019/p-64b3d5dff0545d8db522019b (cited), construction-liability-insurance-act-2019/p-c2e14b3ace1749ca47ec82f9 (context), construction-liability-insurance-act-2019/p-13ad20cbb7c05652c4593104 (context), construction-liability-insurance-act-2019/p-00b1312f1c4f7a20abd4a6a8 (context), construction-liability-insurance-act-2019/p-49cf4f13da92aa58441ca721 (cited), construction-liability-insurance-act-2019/p-c59d85dabd5d3049e2cd94e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0","kind":"reference","title":"Act of 9 May 2019 on compulsory professional liability insurance in the construction sector, art. 19/2: officials decide whether to start the administrative fine procedure against an architect once the public prosecutor steps back or takes no decision within three months","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart."},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c50f0401c45e6bb5d5cf126a","quote":"De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:\n1° de toepassing van de transactieprocedure bedoeld in artikel 19;\n2° een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;\n3° een strafrechtelijke vervolging."},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"Wanneer het openbaar ministerie ervan afziet een strafvervolging in te stellen, of een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen,"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, of al dan niet een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen."},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"(1)<Ingevoegd bij W 2024-02-09/19, art. 192, 002; Inwerkingtreding : 31-03-2024>"},{"id":"e7","sourceId":"construction-liability-insurance-act-2019","passageId":"p-49cf4f13da92aa58441ca721","quote":"9 MEI 2019. - Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector"}],"actor":{"text":"The competent officials referred to in art. XV.60/4 of the Economic Law Code.","evidenceIds":["e1"]},"action":{"text":"Decide whether the procedure for the administrative fine must be started for an infringement by an architect.","evidenceIds":["e2","e3"]},"conditions":[{"text":"One trigger is that the public prosecutor refrains from prosecution or from proposing a settlement (art. 216bis) or mediation (art. 216ter of the Code of Criminal Procedure).","evidenceIds":["e4"]},{"text":"The other trigger is that the public prosecutor has taken no decision within three months from the day on which it received the official report that records the infringement.","evidenceIds":["e2"]},{"text":"Arts. 19 to 19/2 concern infringements by the architect of the Act of 9 May 2019 and its implementing decrees.","evidenceIds":["e3","e7"]},{"text":"The public prosecutor sends the officials notice of its decision.","evidenceIds":["e5"]}],"timing":[{"text":"The three months run for the public prosecutor, from its receipt of the official report. The article sets no period for the decision of the officials.","evidenceIds":["e2"]},{"text":"Arts. 19/1 and 19/2 apply from 31 March 2024 according to the publisher.","evidenceIds":["e6"]}],"quantities":[{"text":"Three months without a decision by the public prosecutor.","evidenceIds":["e2"]}],"limitations":["A fine does not follow automatically; the officials decide only whether to start the procedure.","Arts. XV.60/3 and XV.60/4 and the procedure of book XV of the Economic Law Code were not read. Who the officials are and how the procedure runs is UNKNOWN here.","Read in the archived Justel consolidation, updated to 21 March 2024. The Gazette text of the Act of 9 February 2024 and later amendments were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-746483ae-48dd-404b-b05a-cfb626d20046

- inputSha256: `849a7286ca47b540de6d214ad9e221ce4aa338c25a075df812e1060a88294d20`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "c9b0963bc7c70a69d7cd42accb3baf2fb213506693356f2f0c94b6f0c9f8f8c3"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (context), asbestos-fund-royal-decree-2007-05-11/p-401b595ef3b88c025d36ff32 (context), asbestos-fund-royal-decree-2007-05-11/p-7b5f47f5aa1eeaadc206f250 (cited), asbestos-fund-royal-decree-2007-05-11/p-9a0e6be50aaa7ca8abf91a58 (context), asbestos-fund-royal-decree-2007-05-11/p-3e6cf0d41614a816a4acd62e (cited), asbestos-fund-royal-decree-2007-05-11/p-2659566c8b1d5f888d5e6a1a (cited), asbestos-fund-royal-decree-2007-05-11/p-0c660e7e7afb3466975fd4d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-746483ae-48dd-404b-b05a-cfb626d20046","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 2, and royal decree of 11 May 2007, arts. 13 and 14: capital for the dependants of a victim who died of an asbestos disease","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante intervient en faveur des ayants droit de la victime à charge de celle-ci au moment de son décès."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"L'intervention consiste en un capital. Par arrêté délibéré en Conseil des ministres, le Roi fixe les modalités de paiement et le montant de ce capital qui peut varier selon la maladie dont la victime était atteinte ainsi qu'en fonction de la catégorie à laquelle appartient l'ayant droit bénéficiaire."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"1° le conjoint ni divorcé ni séparé de corps au moment du décès ou le partenaire qui cohabitait légalement avec la victime au moment du décès de celui-ci et qui avait établi avec lui, conformément à l'article 1478 du Code civil, un contrat obligeant les parties à un devoir de secours qui, même après une rupture éventuelle, peut avoir des conséquences financières, et à condition que :"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"a) le mariage ait été contracté ou la cohabitation légale ait débuté à un moment où la victime n'était pas encore admise au bénéfice de la réparation organisée par la présente loi, ou"},{"id":"e5","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"b) le mariage ait été contracté ou la cohabitation légale ait débuté après le moment où la victime a été admise au bénéfice de la réparation organisée par la présente loi, pour autant que ce mariage ait été contracté ou cette cohabitation légale ait débuté au moins 365 jours avant le décès de la victime, ou"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"c) un enfant soit issu du mariage ou de la cohabitation légale, ou"},{"id":"e7","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"d) au moment du décès, un enfant soit à charge des conjoints ou des cohabitants légaux pour lequel l'un d'eux bénéficiait des allocations familiales;"},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"2° le survivant, divorcé ou séparé de corps, qui bénéficiait d'une pension alimentaire légale ou fixée par convention à charge de la victime ainsi que le survivant d'une cohabitation légale dissoute qui bénéficiait d'une pension alimentaire fixée par convention à charge de la victime;"},{"id":"e9","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"3° les enfants tant qu'ils ont droit à des allocations familiales et en tout cas jusqu'à l'âge de 18 ans."},{"id":"e10","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Si la victime n'a pas introduit de demande en application de la présente loi, les ayants droit disposent d'un délai de six mois à compter du décès de la victime pour introduire une demande, pour autant que la date du décès soit postérieure au 31 mars 2007."},{"id":"e11","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-7b5f47f5aa1eeaadc206f250","quote":"wordt in een keer aan de rechthebbende betaald, binnen de maand volgend op de ontvangst van het behoorlijk ingevuld formulier waarvan sprake in artikel 17, tweede lid."},{"id":"e12","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"<L 2007-05-11/53, art. 18, 003; En vigueur : 01-04-2007>"},{"id":"e13","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"(1)<KB 2019-12-09/09, art. 4, 006; Inwerkingtreding : 01-06-2019>"},{"id":"e14","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"(2)<KB 2022-11-07/02, art. 4, 008; Inwerkingtreding : 19-08-2022>"},{"id":"e15","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-3e6cf0d41614a816a4acd62e","quote":"1° een kapitaal van 30.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 1° van de programmawet;"},{"id":"e16","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-3e6cf0d41614a816a4acd62e","quote":"1° een kapitaal van 15.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 2° van de programmawet;"},{"id":"e17","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-3e6cf0d41614a816a4acd62e","quote":"3° een kapitaal van 25.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 3° van de programmawet."},{"id":"e18","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971"},{"id":"e19","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"De rechthebbende van de persoon die overleden is aan de gevolgen van asbestose, larynxkanker veroorzaakt door asbest [2 longkanker veroorzaakt door asbest of ovariumcarcinoom veroorzaakt door asbest"},{"id":"e20","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"1° een kapitaal van 15.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 1° van de programmawet;"},{"id":"e21","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"1° een kapitaal van 7.500 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 2°, van de programmawet;"},{"id":"e22","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"3° een kapitaal van 12.500 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 3°, van de programmawet."}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays a capital sum to the entitled persons who were dependent on the victim at the time of death.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The victim died as a result of a disease of art. 118.","evidenceIds":["e1"]},{"text":"1° The spouse, not divorced or separated, or the legal cohabitant with a contract of mutual support under art. 1478 of the Civil Code, in one of four cases: the marriage or cohabitation began before the victim was entitled to compensation; it began later but at least 365 days before the death; a child was born of it; or at the time of death there was a dependent child for whom one of them received child benefit.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"2° The divorced or separated survivor who received maintenance from the victim by law or agreement, or the survivor of an ended legal cohabitation who received maintenance from the victim by agreement.","evidenceIds":["e8"]},{"text":"3° Children as long as they are entitled to child benefit, and in any case up to the age of 18.","evidenceIds":["e9"]}],"timing":[{"text":"If the victim made no application, the entitled persons have six months from the death to apply, provided the death occurred after 31 March 2007.","evidenceIds":["e10"]},{"text":"The capital is paid at once, within the month after receipt of the properly completed payment form.","evidenceIds":["e11"]},{"text":"This paragraph applies from 1 April 2007 (Act of 11 May 2007).","evidenceIds":["e12"]},{"text":"The royal decree covers cancer of the larynx and of the lung from 1 June 2019 and ovarian cancer from 19 August 2022.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Death from mesothelioma: EUR 30,000 under 1°, EUR 15,000 under 2° and EUR 25,000 under 3°, in the royal decree and before indexation.","evidenceIds":["e15","e16","e17","e18"]},{"text":"Death from asbestosis or from cancer of the larynx, lung or ovary caused by asbestos: EUR 15,000 under 1°, EUR 7,500 under 2° and EUR 12,500 under 3°, in the royal decree and before indexation.","evidenceIds":["e19","e20","e21","e22","e18"]}],"limitations":["The amounts are those stated in the Act or the royal decree. Art. 120, § 4, indexes the benefits; the amounts payable today are UNKNOWN because no official indexed amounts are archived.","In arts. 13 and 14 of the archived royal decree both the first and the second point are numbered 1°. The second refers to art. 120, § 2, first paragraph, 2°, and is read as point 2°.","The royal decree of 11 May 2007 was read in the archived Dutch consolidation, updated to 20 February 2023. Later amendments were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the capital for survivors (art. 120, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the capital for survivors (art. 120, § 2)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The capital presupposes death from a disease of art. 118."}]}
```

## lk-958945b2-0d43-4cb1-b578-bd7e90ec84be

- inputSha256: `84221540815a7fce8b795f1b336e89e36387f1bdea49c1332bb15bd986972b77`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2cec99e5b92639e48b193f36 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ab607145f308f01766a85681 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ff20c5ac6ad70f6daebdb5d8 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-bf1e836742e6b8e9d9425bc1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c2d00bf3583fe2d48b68c72c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-958945b2-0d43-4cb1-b578-bd7e90ec84be","kind":"definition","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 2, 14°: 'urgent necessity' means a risk to the integrity of persons, to goods where an imminent stability, hygiene or safety risk is confirmed by an emergency service, recognised expert or road manager, to the continuity of a public service whose right to use the public road is recognised by art. 89 or another statutory provision, to the continuity of the emergency services, or to the environment, together with the need to carry out the worksite without delay and without interruption; definitive repaving within five days after the intervention is not an interruption if the zone is provisionally restored","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"14° Dringende noodzakelijkheid : situatie waarin er"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van de integriteit van de personen ;\n- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;\n- hetzij van de continuïteit van de hulpdiensten ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-ab607145f308f01766a85681","quote":"De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :\n1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;"},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-bf1e836742e6b8e9d9425bc1","quote":"Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen"}],"actor":{"text":"A verzoeker relying on urgent necessity to start works on the Brussels public road without an execution permit; art. 2, 6° defines the verzoeker (French: impétrant) as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite will be, is or was carried out, so both the person executing the works (for example the contractor) and the person for whose account they are carried out. The execution declaration invoking urgency is filed by 'de aanvrager' (the declarant) at the latest on the first working day after the start (art. 49, 1°).","evidenceIds":["e1","e6","e7"]},"action":{"text":"Urgent necessity exists only where one of the listed risks is present and the worksite must be carried out without delay and without interruption.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For risks to goods, the imminent stability, hygiene or safety risk must be confirmed by an emergency service, a recognised expert or the road manager.","evidenceIds":["e2"]},{"text":"For the continuity of a public service, the service must have a right to use the public road that is recognised by art. 89 of the ordinance or by another statutory provision. The emergency services are listed separately, without that condition.","evidenceIds":["e5"]},{"text":"For environmental risks, the urgent intervention must prevent the risk or a significant worsening of an infringement already committed.","evidenceIds":["e3"]}],"exceptions":[{"text":"Definitive repaving within five days after the end of the intervention does not count as an interruption, provided the work zone is provisionally restored meanwhile.","evidenceIds":["e4"]}],"timing":[{"text":"Five days after the end of the intervention for definitive repaving. The text says 'vijf dagen'; art. 4 counts the periods of the ordinance in working days unless provided otherwise.","evidenceIds":["e4","e8"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (fresh copy, SHA-256 657295a9…). Under 'Wijziging(en)' Justel lists the Brussels Government decree of 4 April 2019 as amending; that decree sets the entry into force and no change of the wording quoted here was seen. Entry into force: the Justel note under art. 95 and art. 49, § 1 of the implementing decree of 4 April 2019 (archived; proposition lk-13e180eb) put the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set; art. 2 is not among those exceptions. Later amendments were not verified.","Which services have a right to use the public road under art. 89 or another provision is not listed here. Whether 'binnen de vijf dagen' in art. 2, 14°, b) falls under the working-day rule of art. 4 was not confirmed in case law or guidance.","The definition matters because urgent works are exempt from the execution permit (art. 11 § 2) but must still be declared, at the latest on the first working day after the start (art. 49). Under art. 51 (read, not quoted) the road manager may contest the urgency at the latest on the working day after the declaration is filed, order the worksite stopped and, where justified, the site restored, or act at the verzoeker's expense.","The Dutch term verzoeker is not translated as 'applicant', because art. 2, 6° also covers the person who carries out the worksite and the person for whose account it is carried out. The actor therefore states that definition (e6) and quotes art. 49, 1° (e7) for the declarant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-aef883bd-95c8-4e84-b6d4-c111b599fec6

- inputSha256: `e369c1d4a9af6160c693059e4c426198418bb6b19a7d05964e9ea94c6b0e3855`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (context), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (cited), programme-act-2006-12-27-fr/p-3cfb19c555473f239bd16bd4 (context), asbestos-fund-royal-decree-2007-05-11/p-4f3d727ac83799fa19238233 (context), asbestos-fund-royal-decree-2007-05-11/p-eadff31b9fbc53e2b2e0d518 (cited), asbestos-fund-royal-decree-2007-05-11/p-0c660e7e7afb3466975fd4d1 (context), programme-act-2006-12-27-fr/p-ef9a74e9026a155273a6102d (context), programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (cited), programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aef883bd-95c8-4e84-b6d4-c111b599fec6","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 121, and royal decree of 11 May 2007, art. 11: the monthly allowance is halved when a victim of another asbestos disease is also compensated for the same condition","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"L'intervention du Fonds amiante en faveur des victimes d'une maladie visée par ou en vertu [1 de l'article 118, 2°, 3°, [2 4°, 5° et 6°]2]1, fait l'objet d'une réduction forfaitaire exprimée en pourcentage de l'intervention du Fonds Amiante lorsque la victime de cette maladie bénéficie d'une réparation, à l'exclusion de celles qui ont trait au remboursement des soins de santé, pour la même affection en vertu :"},{"id":"e2","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-eadff31b9fbc53e2b2e0d518","quote":"De maandelijkse forfaitaire rente bedoeld in artikel 10, 2° maakt het voorwerp uit van een forfaitaire vermindering van 50 % ingeval van cumulatie met een schadeloosstelling voor dezelfde aandoening bedoeld in artikel 121, tweede lid, van de programmawet."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"2° d'asbestose;"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"3° d'autres maladies déterminées par le Roi, par arrêté délibéré en Conseil des ministres, et dont il est démontré qu'elles sont causées de façon déterminante par une exposition à l'amiante."},{"id":"e5","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"4° de cancer du larynx provoqué par l'amiante;"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"5° de cancer du poumon provoqué par l'amiante;"},{"id":"e7","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"6° de cancer de l'ovaire provoqué par l'amiante."},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"- soit des lois relatives à la réparation des dommages résultant des maladies professionnelles et à la répartition des dommages résultant de celle-ci, coordonnées le 3 juin 1970 ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public ou d'une législation étrangère équivalente;"},{"id":"e9","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"- soit des indemnités d'incapacité primaire ou d'invalidité accordées dans le cadre de l'assurance obligatoire soins de santé et indemnités ou d'une législation étrangère équivalente;"},{"id":"e10","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"- soit de toute législation ou réglementation relative aux absences pour maladie ou invalidité en vigueur dans le secteur public;"},{"id":"e11","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"- soit d'un dédommagement versé par l'entreprise responsable du dommage dans le cadre d'une procédure judiciaire ou d'une transaction."},{"id":"e12","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"L'intervention du Fonds amiante en faveur des victimes du mésothéliome est intégralement cumulable avec toute prestation sociale, accordée en vertu d'une législation belge ou étrangère."},{"id":"e13","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"(1)<L 2019-05-05/07, art. 5, 035; En vigueur : 01-06-2019>"},{"id":"e14","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"(2)<L 2022-06-14/14, art. 4, 043; En vigueur : 19-08-2022>"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Reduces the monthly allowance by a flat rate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The victim has a disease within art. 118, 2° to 6°: asbestosis, another disease designated by the King, or cancer of the larynx, lung or ovary caused by asbestos.","evidenceIds":["e1","e3","e4","e5","e6","e7"]},{"text":"The victim receives compensation for the same condition under one of four headings: the occupational diseases laws of 3 June 1970, the Act of 3 July 1967 for the public sector, or similar foreign legislation; benefits for primary incapacity or invalidity under the compulsory health insurance or similar foreign legislation; rules on absence for sickness or invalidity in the public sector; or damages paid by the undertaking liable for the damage in court proceedings or a settlement.","evidenceIds":["e1","e8","e9","e10","e11"]}],"exceptions":[{"text":"Compensation that consists of the refund of health care does not lead to a reduction.","evidenceIds":["e1"]},{"text":"Compensation for mesothelioma is not reduced.","evidenceIds":["e12"]}],"timing":[{"text":"The reduction extends to cancer of the larynx and of the lung from 1 June 2019 and to ovarian cancer from 19 August 2022.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"50% of the monthly flat-rate allowance of art. 10, 2°, of the royal decree.","evidenceIds":["e2"]}],"limitations":["Art. 11 of the royal decree applies the rate to the allowance of its art. 10, 2°. It sets no rate for other benefits of the Fund.","The royal decree of 11 May 2007 was read in the archived Dutch consolidation, updated to 20 February 2023. Later amendments were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-c76a76de-f1ba-43c6-a357-aa779370d306; this record states only the reduction for the other diseases (art. 121, second and third paragraphs).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c76a76de-f1ba-43c6-a357-aa779370d306","evidenceIds":["e1"],"note":"Atomic successor: the reduction for the other diseases (art. 121, second and third paragraphs)."}]}
```

## lk-c336d464-4471-42b8-a5e7-328282b44da8

- inputSha256: `85842aa38d627e45da3997ad6806f07b208efd7ed1363d9ce5273529da4ee342`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "c9b0963bc7c70a69d7cd42accb3baf2fb213506693356f2f0c94b6f0c9f8f8c3"}`
- passages: programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (context), programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (cited), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (context), asbestos-fund-royal-decree-2007-05-11/p-f12e5ea84ae8ee23aaef5bda (context), asbestos-fund-royal-decree-2007-05-11/p-0da2f6f67fb7892c56a8fec4 (cited), asbestos-fund-royal-decree-2007-05-11/p-91d70ec868d7d49651d03dad (context), asbestos-fund-royal-decree-2007-05-11/p-4863e24a4c32a01bcdae25ea (context), asbestos-fund-royal-decree-2007-05-11/p-268019894298f50be906d796 (cited), asbestos-fund-royal-decree-2007-05-11/p-4542984ba5714bc35f6c9053 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c336d464-4471-42b8-a5e7-328282b44da8","kind":"reference","title":"Programme Act (I) of 27 December 2006, art. 119, § 1: Fedris decides on written or electronic applications to the Asbestos Fund","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"statue en application des dispositions de la présente loi, sur toute demande d'indemnisation [2 ainsi que sur toute demande de révision des indemnités acquises introduites]2 par les personnes visées à l'article 118. Ces demandes lui sont adressées par écrit ou au moyen d'un procédé électronique."},{"id":"e2","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0da2f6f67fb7892c56a8fec4","quote":"De aanvraag om vergoeding alsmede iedere aanvraag om herziening van reeds toegekende vergoedingen, bedoeld in artikel 119, § 1, van de programmawet moeten, om ontvankelijk te zijn, ingediend worden door het slachtoffer of zijn rechthebbenden :"},{"id":"e3","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0da2f6f67fb7892c56a8fec4","quote":"1° ofwel door middel van het gepaste formulier dat [1 Fedris]1 ter beschikking stelt van de betrokkenen."},{"id":"e4","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0da2f6f67fb7892c56a8fec4","quote":"2° door middel van een door het [2 beheerscomité voor de beroepsziekten]2 goedgekeurd elektronisch model."},{"id":"e5","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0da2f6f67fb7892c56a8fec4","quote":"In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor mesothelioom bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit en is vrijgesteld om een aanvraag in te dienen."},{"id":"e6","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-268019894298f50be906d796","quote":"neemt een beslissing over iedere aanvraag betreffende mesothelioom binnen een termijn van twee maanden die begint te lopen vanaf het moment dat de aanvraag volledig is of vanaf de datum van het einde van het termijn bedoeld in artikel 6, laatste lid."},{"id":"e7","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-268019894298f50be906d796","quote":"De termijn wordt verlengd tot vier maanden wanneer de aanvraag een ziekte bedoeld in [4 artikel 118, eerste lid, 2°, 3°, [5 4°, 5° en 6°]5 van de programmawet]4 betreft."},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"(2)<L 2022-02-28/04, art. 30, 041; En vigueur : 19-03-2022>"}],"actor":{"text":"Fedris.","evidenceIds":["e1"]},"action":{"text":"Decides on every application for compensation and every application to revise compensation already granted.","evidenceIds":["e1"]},"conditions":[{"text":"The application is sent in writing or electronically.","evidenceIds":["e1"]},{"text":"To be admissible, it is submitted by the victim or the entitled persons with the form that Fedris provides or with the approved electronic model.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"A victim who already received compensation for mesothelioma under the coordinated occupational diseases laws before the royal decree took effect gets the benefit of the Fund without an application.","evidenceIds":["e5"]}],"timing":[{"text":"For mesothelioma Fedris decides within two months after the application is complete, or after the end of the reminder period of art. 6 of the royal decree.","evidenceIds":["e6"]},{"text":"For the other diseases the period is four months.","evidenceIds":["e7"]},{"text":"The rules on revision apply from 19 March 2022.","evidenceIds":["e8"]}],"limitations":["Art. 4, § 2, of the royal decree has further cases without an application, for asbestosis and for the cancers added later. They are not restated.","Revision by Fedris on its own initiative (art. 9/1 of the royal decree) is not covered.","The royal decree of 11 May 2007 was read in the archived Dutch consolidation, updated to 20 February 2023. Later amendments were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the application and the decision (art. 119, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the application and the decision (art. 119, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"Applies to applications by persons of art. 118."}]}
```

## lk-f18e0634-1616-4d0c-bbb7-443161b8b85e

- inputSha256: `05493f3bc90f201e684bd2884e55cd56c0dc8bae3d1a8184ba1e417c6fff2c72`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "c9b0963bc7c70a69d7cd42accb3baf2fb213506693356f2f0c94b6f0c9f8f8c3"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), asbestos-fund-royal-decree-2007-05-11/p-4542984ba5714bc35f6c9053 (context), asbestos-fund-royal-decree-2007-05-11/p-4f3d727ac83799fa19238233 (cited), asbestos-fund-royal-decree-2007-05-11/p-eadff31b9fbc53e2b2e0d518 (context), asbestos-fund-royal-decree-2007-05-11/p-0c660e7e7afb3466975fd4d1 (cited), asbestos-fund-royal-decree-2007-05-11/p-3e6cf0d41614a816a4acd62e (context), asbestos-fund-royal-decree-2007-05-11/p-2659566c8b1d5f888d5e6a1a (context), asbestos-fund-royal-decree-2007-05-11/p-401b595ef3b88c025d36ff32 (cited), asbestos-fund-royal-decree-2007-05-11/p-7b5f47f5aa1eeaadc206f250 (context), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f18e0634-1616-4d0c-bbb7-443161b8b85e","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 1, and royal decree of 11 May 2007, arts. 10 and 12: monthly flat-rate allowance from the Asbestos Fund","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"L'intervention consiste en une rente mensuelle forfaitaire due à partir du 1er jour du mois au cours duquel l'existence de la maladie reconnue a été objectivée."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Le Fonds amiante intervient en faveur de chaque personne atteinte d'une maladie liée à l'amiante dont la demande fait l'objet d'une décision positive."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Dans les conditions et suivant les critères déterminés par le Roi, par arrêté délibéré en Conseil des ministres, la rente mensuelle forfaitaire pour les maladies visées à l'article 118, 2°, 3°, [3 4°, 5° et 6°]3, est réduite de manière inversement proportionnelle au dommage subi."},{"id":"e4","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-4f3d727ac83799fa19238233","quote":"een maandelijkse rente van 15 EUR per procent lichamelijke ongeschiktheid, indien hij getroffen is door asbestose, larynxkanker veroorzaakt door asbest [2 , longkanker veroorzaakt door asbest of ovariumcarcinoom veroorzaakt door asbest"},{"id":"e5","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0c660e7e7afb3466975fd4d1","quote":"Indien het slachtoffer is getroffen door meerdere ziekten als gevolg van asbest, [1 mogen de maandelijkse renten gecumuleerd worden tot een maximale rente van 1.500 EUR"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Toutefois, l'indemnisation ne peut débuter, au plus tôt, que le 1er jour du 4ème mois précédent celui au cours duquel la demande a été introduite."},{"id":"e7","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-401b595ef3b88c025d36ff32","quote":"is maandelijks na vervallen termijn betaalbaar."},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>"},{"id":"e9","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-4f3d727ac83799fa19238233","quote":"(1)<KB 2019-12-09/09, art. 3, 006; Inwerkingtreding : 01-06-2019>"},{"id":"e10","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-4f3d727ac83799fa19238233","quote":"(2)<KB 2022-11-07/02, art. 3, 008; Inwerkingtreding : 19-08-2022>"},{"id":"e11","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-4f3d727ac83799fa19238233","quote":"1° een forfaitaire maandelijkse rente van 1.500 EUR indien hij getroffen is door mesothelioom;"},{"id":"e12","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays the victim a monthly flat-rate allowance.","evidenceIds":["e1"]},"conditions":[{"text":"The disease is one listed in or under art. 118 and the application led to a positive decision.","evidenceIds":["e2"]}],"exceptions":[{"text":"For diseases other than mesothelioma the allowance is reduced according to the damage suffered, under criteria set by the King. The royal decree sets an amount per percent of physical incapacity.","evidenceIds":["e3","e4"]},{"text":"A victim with several asbestos diseases can combine the allowances only up to EUR 1,500 a month.","evidenceIds":["e5"]}],"timing":[{"text":"Due from the first day of the month in which the existence of the recognised disease was objectively established.","evidenceIds":["e1"]},{"text":"It cannot start earlier than the first day of the fourth month before the month in which the application was submitted.","evidenceIds":["e6"]},{"text":"Payable monthly in arrears.","evidenceIds":["e7"]},{"text":"The present wording of these rules applies from 1 June 2019 (Act of 5 May 2019).","evidenceIds":["e8"]},{"text":"The royal decree covers cancer of the larynx and of the lung from 1 June 2019 and ovarian cancer from 19 August 2022.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Mesothelioma: EUR 1,500 a month in the royal decree, before indexation.","evidenceIds":["e11","e12"]},{"text":"Asbestosis and cancer of the larynx, lung or ovary caused by asbestos: EUR 15 a month per percent of physical incapacity in the royal decree, before indexation.","evidenceIds":["e4","e12"]}],"limitations":["The amounts are those stated in the Act or the royal decree. Art. 120, § 4, indexes the benefits; the amounts payable today are UNKNOWN because no official indexed amounts are archived.","A reduction for other compensation is governed by art. 121.","The royal decree of 11 May 2007 was read in the archived Dutch consolidation, updated to 20 February 2023. Later amendments were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the monthly allowance (art. 120, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the monthly allowance (art. 120, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The allowance presupposes a disease of art. 118."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 5bis.[1 § 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° het tijdstip van het begin van de prestatie;
2° het tijdstip van het einde van de prestatie.
§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden.]2 ]1
[3 § 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Art. 6.[1 § 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :
1° de datum van aanvang van tewerkstelling bij de gebruiker;
2° de datum van het einde van de tewerkstelling bij de gebruiker;
3° het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4° het nummer van het Paritair Comité voor de uitzendarbeid;
5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1° het tijdstip van het begin van de prestaties;
2° het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 § 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Art. 7.Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :
1° een aanduiding van de hoedanigheid van student;
2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van (het adres van de maatschappelijke zetel van de werkgever dat in de Kruispuntbank van Ondernemingen wordt ingeschreven); <KB 2005-10-14/38, art. 4, 007; Inwerkingtreding : 01-07-2006>
3° de datum van het einde van de uitvoering van de overeenkomst.
[2 4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld.]2
----------
(1)<W 2011-07-28/07, art. 3, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,1°, 016; Inwerkingtreding : 01-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-b1ea77811d44c9e2c62c3f86 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Artikel 5 bevat de gegevens die bijkomend moeten worden medegedeeld door de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, waar het hun arbeiders betreft.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4bc846c9af1845cb1018ac01 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector.
De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft. De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e8ef23566071f98b5a8578c1 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
De aangifte van een uitdiensttreding wordt beschreven in een volgende afdeling.
```

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-71dd376c2bb5f7468353ed45 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-bc2be6fcbda8be688d4cb848 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 9.Uiterlijk de eerste werkdag die volgt op de beëindiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :
1° het nummer dat de aangifte van indiensttreding identificeert, bedoeld in artikel 10, of, indien dit nummer niet bestaat, de gegevens bedoeld in artikel 4, a) tot en met c) ;
2° de datum van uitdiensttreding van de werknemer.
De werkgever bedoeld in de artikelen 4, (5bis,) [1 6, 7 [2 , 7/1 en 7/2]2]1 verricht deze aangifte evenwel niet indien de datum bedoeld in 2° niet verschilt van de datum die reeds werd aangegeven met toepassing van [1 artikel 4, 6°, artikel 6, 2°, artikel 5bis, § 2, 2° en § 3, eerste lid, 1°, artikel 7, 3°, [2 artikel 7/1, of artikel 7/2]2]1. <KB 2005-10-14/38, art. 5, 007; Inwerkingtreding : 01-07-2006>
----------
(1)<KB 2016-12-13/02, art. 2, 017; Inwerkingtreding : 19-12-2016>
(2)<KB 2021-12-23/09, art. 6, 022; Inwerkingtreding : 01-01-2022>
HOOFDSTUK III. - Nadere regels betreffende de aangifte.
```

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (context by lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

### construction-liability-insurance-act-2019 p-c50f0401c45e6bb5d5cf126a (cited by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19/1. [1 § 1. De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:
1° de toepassing van de transactieprocedure bedoeld in artikel 19;
2° een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;
3° een strafrechtelijke vervolging.
§ 2. De vervolging gebeurt overeenkomstig titel 1/1 van boek XV van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 191, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-64b3d5dff0545d8db522019b (cited by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19/2. [1 Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, of al dan niet een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen.
Wanneer het openbaar ministerie ervan afziet een strafvervolging in te stellen, of een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen, of wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 192, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-c2e14b3ace1749ca47ec82f9 (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19/3. [1 Indien het openbaar ministerie afziet van een strafvervolging in te stellen, een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van het Wetboek van strafvordering voor te stellen, bezorgt het een afschrift van de procedurestukken van het aanvullend opsporingsonderzoek aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 193, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-13ad20cbb7c05652c4593104 (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19.De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht.
[1 Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
De betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.]1
----------
(1)<W 2024-02-09/19, art. 190, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-00b1312f1c4f7a20abd4a6a8 (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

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
Dossiernummer : 2019050916
Naar boven
Naar boven
```

### construction-liability-insurance-act-2019 p-49cf4f13da92aa58441ca721 (cited by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Titel
2019013002
9 MEI 2019. - Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector (genoemd ook : "Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector") (NOTA : Raadpleging van vroegere versies vanaf 26-06-2019 en tekstbijwerking tot 21-03-2024)
Bron: Sociale Zekerheid
Publicatie: 26 juni 2019
Nummer: 2019013002
bladzijde: 65575
Dossiernummer: 2019-05-09/16
Inwerkingtreding : 1 juli 2019
Deze tekst heeft de volgende teksten gewijzigd:
2001012050 1939022050 2003011313 2017030353
1 gearchiveerde versie
4 uitvoeringbesluiten
```

### construction-liability-insurance-act-2019 p-c59d85dabd5d3049e2cd94e9 (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### programme-act-2006-12-27-fr p-7eb190e7f6197759aa74b6eb (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-c336d464-4471-42b8-a5e7-328282b44da8, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 119.§ 1er. [1 Fedris]1 statue en application des dispositions de la présente loi, sur toute demande d'indemnisation [2 ainsi que sur toute demande de révision des indemnités acquises introduites]2 par les personnes visées à l'article 118. Ces demandes lui sont adressées par écrit ou au moyen d'un procédé électronique.
[2 Le Roi fixe les modalités selon lesquelles les demandes d'indemnisation ou de révision sont introduites et instruites, ainsi que les modalités selon lesquelles Fedris peut procéder à la révision d'office.]2
§ 2. Les demandeurs doivent apporter la preuve de l'exposition au risque de l'amiante en Belgique. Sauf dans le cas où le demandeur est atteint du mésothéliome, la preuve doit être apportée au regard des critères d'exposition au risque de l'amiante ou des critères de diagnostic tels que déterminés par [1 Fedris]1.
Le Roi, par arrêté délibéré en Conseil des ministres, et après avis du Comité de gestion, peut, pour l'application du présent chapitre, fixer les critères visés à l'alinéa précédent. Les critères d'exposition peuvent différer suivant le type d'exposition au risque.
----------
(1)<AR 2017-11-23/22, art. 226, 032; En vigueur : 01-01-2017>
(2)<L 2022-02-28/04, art. 30, 041; En vigueur : 19-03-2022>
Section 4. - De l'intervention du Fonds amiante.
```

### programme-act-2006-12-27-fr p-1ab5f0f7007b6d3d68729500 (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-c336d464-4471-42b8-a5e7-328282b44da8, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 120.§ 1er. Le Fonds amiante intervient en faveur de chaque personne atteinte d'une maladie liée à l'amiante dont la demande fait l'objet d'une décision positive.
[2 L'intervention consiste en une rente mensuelle forfaitaire due à partir du 1er jour du mois au cours duquel l'existence de la maladie reconnue a été objectivée. Toutefois, l'indemnisation ne peut débuter, au plus tôt, que le 1er jour du 4ème mois précédent celui au cours duquel la demande a été introduite.]2
[2 Dans les conditions et suivant les critères déterminés par le Roi, par arrêté délibéré en Conseil des ministres, la rente mensuelle forfaitaire pour les maladies visées à l'article 118, 2°, 3°, [3 4°, 5° et 6°]3, est réduite de manière inversement proportionnelle au dommage subi.]2
Par arrêté délibéré en Conseil des ministres, le Roi fixe les montants, les conditions et les modalités d'octroi et de paiement de cette rente.
[1 Le Fonds amiante rembourse la quote-part du coût des soins de santé qui sont en rapport avec la maladie visée à l'article 118 et qui, conformément à la loi relative à l'assurance obligatoire soins de santé et indemnités coordonnée le 14 juillet 1994 et après l'intervention accordée sur la base de cette dernière, est à charge de la personne atteinte de cette maladie, pour autant que la personne ne bénéficie pas du remboursement des soins de santé pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.
Si la personne atteinte de la maladie visée à l'article 118 requiert absolument et normalement, de par son état, l'assistance d'une autre personne, elle peut prétendre, à partir du jour où la demande est introduite, à une intervention complémentaire, fixée en fonction du degré de nécessité de cette assistance, sur la base du revenu minimum mensuel moyen garanti tel que fixé pour un travailleur à temps plein par convention collective de travail conclue au sein du Conseil national du travail et applicable à la date d'octroi de l'intervention complémentaire pour autant que cette personne ne bénéficie pas d'une indemnisation pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.]1
[2 Lorsqu'il s'agit d'une maladie visée à l'article 118, 1°, il est versé, le mois suivant la décision positive, un capital de 10 000 euros.]2
§ 2. (Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante intervient en faveur des ayants droit de la victime à charge de celle-ci au moment de son décès. Par ayant droit à charge de la victime, il y à lieu d'entendre :
1° le conjoint ni divorcé ni séparé de corps au moment du décès ou le partenaire qui cohabitait légalement avec la victime au moment du décès de celui-ci et qui avait établi avec lui, conformément à l'article 1478 du Code civil, un contrat obligeant les parties à un devoir de secours qui, même après une rupture éventuelle, peut avoir des conséquences financières, et à condition que :
a) le mariage ait été contracté ou la cohabitation légale ait débuté à un moment où la victime n'était pas encore admise au bénéfice de la réparation organisée par la présente loi, ou
b) le mariage ait été contracté ou la cohabitation légale ait débuté après le moment où la victime a été admise au bénéfice de la réparation organisée par la présente loi, pour autant que ce mariage ait été contracté ou cette cohabitation légale ait débuté au moins 365 jours avant le décès de la victime, ou
c) un enfant soit issu du mariage ou de la cohabitation légale, ou
d) au moment du décès, un enfant soit à charge des conjoints ou des cohabitants légaux pour lequel l'un d'eux bénéficiait des allocations familiales;
2° le survivant, divorcé ou séparé de corps, qui bénéficiait d'une pension alimentaire légale ou fixée par convention à charge de la victime ainsi que le survivant d'une cohabitation légale dissoute qui bénéficiait d'une pension alimentaire fixée par convention à charge de la victime;
3° les enfants tant qu'ils ont droit à des allocations familiales et en tout cas jusqu'à l'âge de 18 ans.
L'intervention consiste en un capital. Par arrêté délibéré en Conseil des ministres, le Roi fixe les modalités de paiement et le montant de ce capital qui peut varier selon la maladie dont la victime était atteinte ainsi qu'en fonction de la catégorie à laquelle appartient l'ayant droit bénéficiaire.
Si la victime n'a pas introduit de demande en application de la présente loi, les ayants droit disposent d'un délai de six mois à compter du décès de la victime pour introduire une demande, pour autant que la date du décès soit postérieure au 31 mars 2007.) <L 2007-05-11/53, art. 18, 003; En vigueur : 01-04-2007>
[2 § 3. Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante verse une indemnité pour frais funéraires équivalente aux frais réellement supportés, plafonnés à 1000,00 euros, à la personne qui a pris en charge ces frais, pour autant qu'aucune indemnité n'ait été accordée à ce titre en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.]2
[2 § 4. (avant § 3]2 Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971 organisant un régime de liaison à l'indice des prix à la consommation des traitements, salaires, pensions, allocations et subventions à charge du Trésor public, de certaines prestations sociales, des limites de rémunération à prendre en considération pour le calcul de certaines cotisations de sécurité sociale des travailleurs, ainsi que des obligations imposées en matière sociale aux travailleurs indépendants.
----------
```

### programme-act-2006-12-27-fr p-270644a46b7c5996a2bad960 (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
(1)<L 2014-02-26/08, art. 2, 019; En vigueur : 01-04-2014>
(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>
(3)<L 2022-06-14/14, art. 3, 043; En vigueur : 19-08-2022>
```

### asbestos-fund-royal-decree-2007-05-11 p-401b595ef3b88c025d36ff32 (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 15. De maandelijkse forfaitaire rente die krachtens het artikel 120, § 1, tweede lid, van de programmawet verschuldigd is, is maandelijks na vervallen termijn betaalbaar.
De maandelijkse forfaitaire rente in de maand van het overlijden blijft een verworven recht.
```

### asbestos-fund-royal-decree-2007-05-11 p-7b5f47f5aa1eeaadc206f250 (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 16. Het kapitaal dat krachtens artikel 120, § 2, tweede lid, van de programmawet verschuldigd is, wordt in een keer aan de rechthebbende betaald, binnen de maand volgend op de ontvangst van het behoorlijk ingevuld formulier waarvan sprake in artikel 17, tweede lid.
```

### asbestos-fund-royal-decree-2007-05-11 p-9a0e6be50aaa7ca8abf91a58 (context by lk-746483ae-48dd-404b-b05a-cfb626d20046)

```text
Art. 17.De tegemoetkomingen bedoeld in dit besluit worden door het Fonds betaald aan het slachtoffer of aan de rechthebbende door middel van overschrijvingen op zijn rekening bij een financiële instelling die met [1 Fedris]1 een overeenkomst gesloten heeft waarvan het model door de Minister van Sociale Zaken wordt vastgesteld.
Een formulier hiertoe wordt door [1 Fedris]1 ter beschikking gesteld van de betrokkene.
In afwijking van het eerste lid en op aanvraag van het slachtoffer ingediend met een gewone brief, kan de betaling van de maandelijkse forfaitaire rente ook gebeuren door middel van circulaire cheques, betaalbaar in handen van het slachtoffer.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
HOOFDSTUK VII. - Slotbepalingen.
```

### asbestos-fund-royal-decree-2007-05-11 p-3e6cf0d41614a816a4acd62e (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 13. De rechthebbende van de persoon die overleden is aan de gevolgen van mesothelioom, heeft recht op :
1° een kapitaal van 30.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 1° van de programmawet;
1° een kapitaal van 15.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 2° van de programmawet;
3° een kapitaal van 25.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 3° van de programmawet.
```

### asbestos-fund-royal-decree-2007-05-11 p-2659566c8b1d5f888d5e6a1a (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 14.[1 De rechthebbende van de persoon die overleden is aan de gevolgen van asbestose, larynxkanker veroorzaakt door asbest [2 longkanker veroorzaakt door asbest of ovariumcarcinoom veroorzaakt door asbest]2]1, heeft recht op :
1° een kapitaal van 15.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 1° van de programmawet;
1° een kapitaal van 7.500 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 2°, van de programmawet;
3° een kapitaal van 12.500 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 3°, van de programmawet.
----------
(1)<KB 2019-12-09/09, art. 4, 006; Inwerkingtreding : 01-06-2019>
(2)<KB 2022-11-07/02, art. 4, 008; Inwerkingtreding : 19-08-2022>
HOOFDSTUK VI. - De betaling.
```

### asbestos-fund-royal-decree-2007-05-11 p-0c660e7e7afb3466975fd4d1 (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 12.Indien het slachtoffer is getroffen door meerdere ziekten als gevolg van asbest, [1 mogen de maandelijkse renten gecumuleerd worden tot een maximale rente van 1.500 EUR]1.
----------
(1)<KB 2023-02-03/06, art. 4, 009; Inwerkingtreding : 01-06-2019>
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
16° Leefbaarheid van de openbare weg : de geschiktheid van de openbare weg om alle functies voor de weggebruikers te verzekeren ;
17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;
18° Werkzone : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, waarvan de leefbaarheid aangetast wordt of moet worden wegens de directe behoeftes van de uitvoering van de bouwplaats.
TITEL 2. - Algemene beginselen
Onafhankelijkheid
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2cec99e5b92639e48b193f36 (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 48. § 1. Behalve in de gevallen bedoeld in § 2, kan de bevoegde bestuurder bijzondere uitvoeringsvoorwaarden opleggen voor de bouwplaats die het voorwerp is van een uitvoeringsverklaring. Deze voorwaarden houden uitsluitend verband met de leefbaarheid van de openbare weg.
§ 2. De Regering mag de bouwplaatsen van geringe omvang of die waarvoor het opleggen van dergelijke voorwaarden niet relevant is vrijstellen van bijzondere uitvoeringsvoorwaarden.
Termijnen om een verklaring in te dienen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ab607145f308f01766a85681 (cited by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 49. De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :
1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;
2° voor de bouwplaatsen vrijgesteld van bijzondere uitvoeringsvoorwaarden : uiterlijk de dag waarop de bouwplaats van start gaat ;
3° in de overige gevallen : uiterlijk tien werkdagen vóór de start van de bouwplaats.
Gewone procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ff20c5ac6ad70f6daebdb5d8 (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 50. § 1. Behalve in het kader van de spoedprocedure en vereenvoudigde procedure zoals respectievelijk bedoeld in de artikelen 51 en 52, geeft de betrokken bestuurder de aangever binnen zeven werkdagen vanaf de indiening van de uitvoeringsverklaring kennis van het feit dat hij akte neemt van zijn uitvoeringsverklaring en deelt hij desgevallend de bijzondere uitvoeringsvoorwaarden mee die hij oplegt.
§ 2. De bestuurder mag het gebruik van de procedure van uitvoeringsverklaring betwisten indien hij meent dat er voor de beschreven bouwplaats een uitvoeringsvergunning vereist is.
In dit geval, maakt de bestuurder de zaak binnen de termijn zoals bedoeld in § 1 aanhangig bij het Arbitragecomité en brengt hij tegelijk de aangever op de hoogte.
Het Arbitragecomité wordt samengesteld op basis van dezelfde principes als die welke toepasselijk zijn voor de samenstelling van het Verzoeningscomité.
Binnen twintig werkdagen na de aanhangigmaking, hoort het Arbitragecomité de verzoeker en de bestuurder en beslist het of er voor de betrokken bouwplaats al dan niet een uitvoeringsvergunning vereist is. Is dit niet het geval, dan neemt het Arbitragecomité akte van de uitvoeringsverklaring en deelt het desgevallend mee welke bijzondere uitvoeringsvoorwaarden het oplegt.
§ 3. Neemt de bestuurder de termijn niet in acht zoals bedoeld in § 1, dan mag de aangever de bouwplaats opstarten overeenkomstig de informatie die hij in zijn aangifte verstrekt.
Spoedprocedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-48c52cb02a0ad50d49ef815a (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 3. De bestuurders delen aan de Commissie de identiteit en de coördinaten mee van de personen belast met hun vertegenwoordiging in het kader van de huidige ordonnantie.
De bestuurders mogen hiervoor geen medewerkers of ambtenaren aanwijzen die voor een gewestelijke of gemeentelijke verzoeker werken.
Berekening van de termijnen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-bf1e836742e6b8e9d9425bc1 (cited by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure.
TITEL 3. - De Coördinatiecommissie van de bouwplaatsen
Opdrachten
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-c2d00bf3583fe2d48b68c72c (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 5. § 1. Er wordt een Coördinatiecommissie van de bouwplaatsen in het leven geroepen, hierna genoemd de Commissie, die als opdracht heeft :
1° om het register van de institutionele verzoekers bij te houden en ter beschikking te stellen van deze personen en van de bestuurders ;
2° om een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen beoogd in artikel 32 ;
3° om toe te zien op de invoering, de werking, de update van het informaticasysteem en op de communicatie over het gebruik van deze tool ;
4° om de in Boek V bedoelde verzoening te organiseren via het Verzoeningscomité ;
5° om, op eigen initiatief of op verzoek hetzij van de Regering, hetzij van een gemeente van het Brussels Hoofdstedelijk Gewest :
- een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen die niet voorzien zijn in artikel 32 ;
- opmerkingen te formuleren en suggesties of algemene voorstellen te doen met betrekking tot iedere vraag over de bouwplaatsen ;
6° om hypercoördinatiezones voor te stellen en de supervisie over de hypercoördinatieprocedure te verzekeren overeenkomstig Boek II, Titel 2 ;
7° om de aanvragen voor het opheffen van het verbod bedoeld in artikel 67, § 1, te behandelen ;
8° om een jaarverslag over de activiteiten op te stellen ;
9° om de eindejaarsperiode vast te leggen gedurende welke, behalve de uitzonderingen bepaald door de Regering, de bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning niet mogen beginnen of mogen geschorst worden overeenkomstig de door de Regering bepaalde modaliteiten ;
10° de strategische kruispunten te bepalen waar de aanwezigheid van politie gewenst is om de verkeersvlotheid te waarborgen in geval van een bouwplaats die hinder veroorzaakt, en die informatie door te spelen aan de politiezones in kwestie.
§ 2. De vergaderingen van de Commissie zijn openbaar, behalve als deze bij wijze van uitzondering en op gemotiveerde wijze beslist om met gesloten deuren te werken. Het tijdschema en de agenda van de Commissie worden bekendgemaakt op de website van de Commissie.
De Regering kan de vertrouwelijkheidsregels die de Commissie in de uitoefening van haar opdrachten moet naleven, bepalen.
Samenstelling
```

### programme-act-2006-12-27-fr p-0c5e6089e2a9b7d9eb7f2000 (cited by lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 121.L'intervention du Fonds amiante en faveur des victimes du mésothéliome est intégralement cumulable avec toute prestation sociale, accordée en vertu d'une législation belge ou étrangère.
L'intervention du Fonds amiante en faveur des victimes d'une maladie visée par ou en vertu [1 de l'article 118, 2°, 3°, [2 4°, 5° et 6°]2]1, fait l'objet d'une réduction forfaitaire exprimée en pourcentage de l'intervention du Fonds Amiante lorsque la victime de cette maladie bénéficie d'une réparation, à l'exclusion de celles qui ont trait au remboursement des soins de santé, pour la même affection en vertu :
- soit des lois relatives à la réparation des dommages résultant des maladies professionnelles et à la répartition des dommages résultant de celle-ci, coordonnées le 3 juin 1970 ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public ou d'une législation étrangère équivalente;
- soit des indemnités d'incapacité primaire ou d'invalidité accordées dans le cadre de l'assurance obligatoire soins de santé et indemnités ou d'une législation étrangère équivalente;
- soit de toute législation ou réglementation relative aux absences pour maladie ou invalidité en vigueur dans le secteur public;
- soit d'un dédommagement versé par l'entreprise responsable du dommage dans le cadre d'une procédure judiciaire ou d'une transaction.
Le Roi fixe les modalités de calcul de la réduction forfaitaire visée à l'alinéa 2.
----------
(1)<L 2019-05-05/07, art. 5, 035; En vigueur : 01-06-2019>
(2)<L 2022-06-14/14, art. 4, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-3cfb19c555473f239bd16bd4 (context by lk-aef883bd-95c8-4e84-b6d4-c111b599fec6)

```text
Art. 122. L'intervention du Fonds amiante n'est pas prise en considération pour la détermination des ressources dont il est tenu compte pour l'octroi de prestations sociales liées aux ressources d'un bénéficiaire, de son conjoint, cohabitant, ménage ou personne à charge.
Ce principe s'applique notamment :
1° aux indemnités d'incapacité de travail primaire ou d'invalidité, octroyées dans le cadre de l'assurance obligatoire soins de santé et indemnités;
2° aux allocations pour handicapés;
3° au revenu d'intégration;
4° à l'aide sociale;
5° la garantie de revenus aux personnes âgées.
```

### asbestos-fund-royal-decree-2007-05-11 p-4f3d727ac83799fa19238233 (cited by lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 10.De persoon bedoeld in artikel 120, § 1, van de programmawet heeft [1 ...]1 recht op :
1° een forfaitaire maandelijkse rente van 1.500 EUR indien hij getroffen is door mesothelioom;
2° [1 een maandelijkse rente van 15 EUR per procent lichamelijke ongeschiktheid, indien hij getroffen is door asbestose, larynxkanker veroorzaakt door asbest [2 , longkanker veroorzaakt door asbest of ovariumcarcinoom veroorzaakt door asbest]2.]1
----------
(1)<KB 2019-12-09/09, art. 3, 006; Inwerkingtreding : 01-06-2019>
(2)<KB 2022-11-07/02, art. 3, 008; Inwerkingtreding : 19-08-2022>
```

### asbestos-fund-royal-decree-2007-05-11 p-eadff31b9fbc53e2b2e0d518 (cited by lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 11. De maandelijkse forfaitaire rente bedoeld in artikel 10, 2° maakt het voorwerp uit van een forfaitaire vermindering van 50 % ingeval van cumulatie met een schadeloosstelling voor dezelfde aandoening bedoeld in artikel 121, tweede lid, van de programmawet.
```

### programme-act-2006-12-27-fr p-ef9a74e9026a155273a6102d (context by lk-aef883bd-95c8-4e84-b6d4-c111b599fec6)

```text
Art. 117. Ce fonds est créé hors ONSS-gestion globale tel que visé à l'article 5, alinéa 1er, 2°, de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs.
Section 3. - Champ d'application et procédure.
```

### programme-act-2006-12-27-fr p-658f675f0604877cbfd5d809 (cited by lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 118.Peuvent prétendre à l'intervention du Fonds amiante, dans les conditions prévues par ou en vertu de la présente loi, les personnes - et les ayants droit de ces personnes - atteintes :
1° de mesothéliome;
2° d'asbestose;
3° d'autres maladies déterminées par le Roi, par arrêté délibéré en Conseil des ministres, et dont il est démontré qu'elles sont causées de façon déterminante par une exposition à l'amiante.
[1 4° de cancer du larynx provoqué par l'amiante;]1
[1 5° de cancer du poumon provoqué par l'amiante;]1
[2 6° de cancer de l'ovaire provoqué par l'amiante.]2
[1 En ce qui concerne les maladies visées aux points [2 4° à 6°]2, l'intervention du Fonds amiante suppose une exposition à l'amiante équivalente à celle qui est exigée pour la reconnaissance de ces affections en tant que maladies professionnelles.]1
----------
(1)<L 2019-05-05/07, art. 3, 035; En vigueur : 01-06-2019>
(2)<L 2022-06-14/14, art. 2, 043; En vigueur : 19-08-2022>
```

### asbestos-fund-royal-decree-2007-05-11 p-f12e5ea84ae8ee23aaef5bda (context by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 3.§ 1. Het Asbestfonds wordt vanaf 1 april 2007 gefinancierd door het globaal financieel beheer in het sociaal statuut der zelfstandigen ingevoerd door het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, ten belope van een jaarlijks bedrag dat bepaald wordt bij dit artikel.
§ 2. [1 Het in § 1 bedoelde jaarlijks bedrag wordt door de Koning in de loop van het eerste kwartaal dat volgt op het kalenderjaar X vastgelegd bij een in Ministerraad overlegd besluit. Dit bedrag stemt overeen met de in het kalenderjaar X door het Asbestfonds werkelijk verrichte tegemoetkomingen ten voordele van zelfstandigen die getroffen zijn door asbestose. Daartoe moet het bedrag van genoemde tegemoetkomingen van het Asbestfonds voor het jaar X door het Asbestfonds uiterlijk op 31 januari van het jaar dat volgt op het jaar X worden meegedeeld aan de [2 Directie-generaal Zelfstandigen]2 van de FOD Sociale Zekerheid. De [2 Directie-generaal Zelfstandigen]2 bezorgt ten laatste op 31 maart van het jaar dat volgt op het jaar X een kopie van het in Ministerraad overlegd besluit aan het RSVZ.
Het globaal financieel beheer in het sociaal statuut der zelfstandigen, ingevoerd door het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, stort dit bedrag aan het Asbestfonds, uiterlijk de vijftiende werkdag die volgt op de bekendmaking van het in het eerste lid bedoelde besluit in het Belgisch Staatsblad.]1
----------
(1)<KB 2015-08-23/15, art. 1, 002; Inwerkingtreding : 30-12-2015>
(2)<KB 2019-06-23/15, art. 32, 005; Inwerkingtreding : 01-04-2019> <KB 2019-06-23/16, art. 32, 007; Inwerkingtreding : 01-04-2019>
HOOFDSTUK III. - De indiening van de aanvragen.
```

### asbestos-fund-royal-decree-2007-05-11 p-0da2f6f67fb7892c56a8fec4 (cited by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 4.§ 1. [5 De aanvraag om vergoeding alsmede iedere aanvraag om herziening van reeds toegekende vergoedingen, bedoeld in artikel 119, § 1, van de programmawet moeten, om ontvankelijk te zijn, ingediend worden door het slachtoffer of zijn rechthebbenden :]5
1° ofwel door middel van het gepaste formulier dat [1 Fedris]1 ter beschikking stelt van de betrokkenen. Dit formulier, waarvan het model vastgesteld wordt door het [2 beheerscomité voor de beroepsziekten]2, is samengesteld uit een administratief en een medisch deel. Het moet vergezeld gaan van de gevraagde bewijsstukken. Het moet gedateerd en ondertekend worden door het slachtoffer of, ingeval deze laatste overleden is, door zijn rechthebbenden;
2° door middel van een door het [2 beheerscomité voor de beroepsziekten]2 goedgekeurd elektronisch model. Dit model moet ingevuld worden overeenkomstig de aanwijzingen die erin voorkomen.
§ 2. In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor mesothelioom bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit en is vrijgesteld om een aanvraag in te dienen.
In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor asbestose bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit, voor zover deze ziekte vanaf 1 januari 2001 erkend werd en is vrijgesteld om een aanvraag in te dienen.
Het slachtoffer die van een schadeloosstelling voor asbestose geniet bij toepassing van de gecoördineerde wetten ten gevolge een erkenning van vóór 1 januari 2001 moet een aanvraag indienen. Voor zover de aanvraag vóór 1 april 2010 ingediend wordt en gegrond wordt verklaard, wordt de aanvraag beschouwd als ingediend op de datum van inwerkingtreding van dit besluit.
[3 In afwijking van § 1 geniet het slachtoffer, dat op de eerste dag van de maand volgend op deze waarop de wet van 5 mei 2019 tot verbetering van de schadeloosstelling voor asbestslachtoffers in werking treedt, van een schadeloosstelling voor larynxkanker veroorzaakt door asbest of voor longkanker veroorzaakt door asbest bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf deze datum.]3
[4 In afwijking van § 1, geniet het slachtoffer dat op de eerste dag van de maand volgend op deze waarop de wet van 14 juni 2022 tot wijziging van de programmawet (I) van 27 december 2006, teneinde eierstokkanker toe te voegen aan de lijst van de ziekten die door het Asbestfonds worden vergoed, in werking treedt, geniet van een schadeloosstelling voor ovariumcarcinoom veroorzaakt door asbest bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf deze datum.]4
§ 3. [1 Fedris]1 bezorgt aan de rechthebbenden van een overleden persoon die van de tegemoetkoming bedoeld in artikel 120, § 1, van de programmawet genoot, een formulier om te bewijzen dat ze de voorwaarden vereist bij artikel 120, § 2, van voormelde wet vervullen.
Dit formulier wordt ambtshalve verstuurd naar de rechthebbenden die door [1 Fedris]1 kunnen worden geïdentificeerd na raadpleging van het Rijksregister van de natuurlijke personen. In de andere gevallen verstuurt [1 Fedris]1 dit formulier op verzoek van de rechthebbenden.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 230, 004; Inwerkingtreding : 01-01-2017>
(3)<KB 2019-12-09/09, art. 1, 006; Inwerkingtreding : 01-06-2019>
(4)<KB 2022-11-07/02, art. 1, 008; Inwerkingtreding : 19-08-2022>
(5)<KB 2023-02-03/06, art. 1, 009; Inwerkingtreding : 02-03-2023>
```

### asbestos-fund-royal-decree-2007-05-11 p-91d70ec868d7d49651d03dad (context by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 5.[4 De aanvraag om vergoeding of de aanvraag om herziening van reeds toegekende vergoedingen die]4 [2 bij Fedris]2, overeenkomstig artikel 4, § 1, wordt ingediend, heeft als datum :
1° deze van het postmerk, wanneer zij wordt ingediend bij een ter post aangetekend schrijven;
2° deze van ontvangst van de aanvraag bij [1 Fedris]1, indien zij wordt ingediend per gewone brief;
3° deze van ontvangst van de elektronische aanvraag bij [1 Fedris]1, indien ze wordt ingediend door middel van het elektronische model bedoeld in artikel 4, § 1, 2°, van dit besluit.
Wanneer de [3 aan Fedris]3 toegezonden aanvraag werd ingediend overeenkomstig artikel 4, § 1, maar, bij vergissing, bij een onbevoegde Belgische of buitenlandse instelling van sociale zekerheid, heeft deze aanvraag als datum van ontvangst, deze van de indiening bij de onbevoegde instelling, te weten deze van het postmerk, wanneer zij werd ingediend bij een ter post aangetekend schrijven en indien dit niet het geval is, deze van de ontvangst van de aanvraag bij deze onbevoegde instelling.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 231, 004; Inwerkingtreding : 01-01-2017>
(3)<KB 2017-11-23/22, art. 232, 004; Inwerkingtreding : 01-01-2017>
(4)<KB 2023-02-03/06, art. 2, 009; Inwerkingtreding : 02-03-2023>
HOOFDSTUK IV. - Het onderzoek van de aanvragen.
```

### asbestos-fund-royal-decree-2007-05-11 p-4863e24a4c32a01bcdae25ea (context by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 8.In het kader van het onderzoek van een aanvraag, kan [1 Fedris]1 alle noodzakelijke maatregelen nemen, onder meer overgaan tot een medisch onderzoek van het slachtoffer.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
```

### asbestos-fund-royal-decree-2007-05-11 p-268019894298f50be906d796 (cited by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 9.[1 Fedris]1 neemt een beslissing over iedere aanvraag betreffende mesothelioom binnen een termijn van twee maanden die begint te lopen vanaf het moment dat de aanvraag volledig is of vanaf de datum van het einde van het termijn bedoeld in artikel 6, laatste lid. De termijn wordt verlengd tot vier maanden wanneer de aanvraag een ziekte bedoeld in [4 artikel 118, eerste lid, 2°, 3°, [5 4°, 5° en 6°]5 van de programmawet]4 betreft.
De beslissing [3 van Fedris]3 is gemotiveerd en wordt ter kennis gebracht van de aanvrager of, als deze overleden is, van zijn rechthebbenden.
Deze kennisgeving geschiedt bij een ter post aangetekend schrijven. Het toezenden van stukken en de kennisgeving van beslissingen aan de betrokkene gebeuren op zijn hoofdverblijfplaats in de zin van artikel 3, eerste lid, 5°, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen. Van deze verplichting kan evenwel afgeweken worden op schriftelijk verzoek van de betrokkene gericht [2 aan Fedris]2.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 232, 004; Inwerkingtreding : 01-01-2017>
(3)<KB 2017-11-23/22, art. 233, 004; Inwerkingtreding : 01-01-2017>
(4)<KB 2019-12-09/09, art. 2, 006; Inwerkingtreding : 01-06-2019>
(5)<KB 2022-11-07/02, art. 2, 008; Inwerkingtreding : 19-08-2022>
HOOFDSTUK IV/1. [1 - Ambsthalve herziening]1
----------
(1)<Ingevoegd bij KB 2023-02-03/06, art. 3, 009; Inwerkingtreding : 02-03-2023>
```

### asbestos-fund-royal-decree-2007-05-11 p-4542984ba5714bc35f6c9053 (context by lk-c336d464-4471-42b8-a5e7-328282b44da8, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 9/1. [1 § 1. Fedris kan overgaan tot de ambtshalve herziening van een toegekend voordeel krachtens de programmawet (I) van 27 december 2006.
§ 2. Fedris kan hiertoe de voorlegging van documenten vragen.
Indien de betrokkene de gevraagde documenten niet binnen een maand na het verzoek verstrekt, stuurt Fedris hem daartoe een aangetekende aanmaningsbrief.
Indien de documenten niet binnen een maand na het verzoek per aangetekende brief worden verstrekt, beslist Fedris op basis van de documenten in zijn bezit.
§ 3. Fedris kan eveneens het slachtoffer oproepen en overgaan tot of laten overgaan tot een medisch onderzoek.
Als het slachtoffer, zonder geldige reden en na twee opeenvolgende oproepen, waarvan de laatste via een ter post aangetekende brief, zich niet meldt voor het medisch onderzoek waarvoor het slachtoffer in voorkomend geval is opgeroepen door Fedris, beslist Fedris door zich te baseren op de elementen waarvan het kennis heeft.]1
----------
(1)<Ingevoegd bij KB 2023-02-03/06, art. 3, 009; Inwerkingtreding : 02-03-2023>
HOOFDSTUK V. - De tegemoetkoming van het Asbestfonds.
```

