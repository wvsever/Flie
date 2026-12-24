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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
 }
]
```

## lk-07fa74d0-855f-454c-8f7d-be38f9dea8db

- inputSha256: `9fe27bcb949dd6edc90405935859e5a3913d8a8b778330560680e4f8ca05cf4e`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07fa74d0-855f-454c-8f7d-be38f9dea8db","kind":"obligation","title":"Flemish traffic regulation art. 55 (from 1 June 2027): signalling works on the public road is the duty of whoever carries out the works; priority, prohibition, mandatory, stopping and parking signs or temporary lane markings may only be placed with the authorisation of the Flemish minister or delegate (motorways) or the mayor or delegate (other public roads), the authorisation always names the signs used, and the executor removes them as soon as the works end","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd."}],"actor":{"text":"Whoever carries out works on the public road in the Flemish Region (contractor or other executor).","evidenceIds":["e1"]},"action":{"text":"Signals the works; places priority, prohibition, mandatory, stopping and parking signs or temporary lane markings only with the required authorisation, and removes them as soon as the works end.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Authorisation from the Flemish minister for mobility and transport or the minister's delegate on a motorway, and from the mayor or the mayor's delegate on any other public road.","evidenceIds":["e3","e4"]},{"text":"The authorisation always specifies the signs to be used.","evidenceIds":["e5"]}],"timing":[{"text":"Signs placed under the authorisation are removed as soon as the works have ended.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Art. 52 (passage p-57ae1811c145dda158379e08) lets the two Flemish ministers jointly set the minimum dimensions and special placement conditions of traffic signs and the way works and obstructions are signalled; it is a delegation to the ministers, not a condition of the art. 55 duty, and is not claimed here. Their joint decree is not archived; whether the ministerial decree of 7 May 1999 continues to apply in Flanders is unknown (see REG-21d350fa).","Art. 55 does not say that the authorisation must be kept on site; this proposition claims no such duty.","Flie could keep, per site, the authorisation reference, the signs it names and the date they were removed as the company's own record; it should not decide whether an authorisation is needed.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the art. 52 delegation was moved from the conditions to a limitation (it does not condition the executor's art. 55 duty) and its two quotations were removed; the art. 55 duty is unchanged.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-traffic-regulation-government-decree-2024-07-19 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5

- inputSha256: `ba3533f411b093bfad6790875fcdd3ed32b60830d332bcb36569a1376baa9a86`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (context), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (cited), flemish-vlarel-2010/p-1020ee5bc78e63a4e05c73a1 (context), flemish-dabm-decree-1995/p-ca6d3938a4e0cf3048fc10b2 (context), flemish-dabm-decree-1995/p-0128c32a44cf25f3683d516c (cited), flemish-dabm-decree-1995/p-1b704643deced24823b3b0cd (context), flemish-dabm-decree-1995/p-0b802a5822ce916ea7113438 (context), flemish-dabm-decree-1995/p-7e8eff7bd9138c8a1c61406c (cited), flemish-dabm-decree-1995/p-d37322f1abba79f7b0b5e380 (context), flemish-dabm-decree-1995/p-4d126f591b7c502832ded422 (context), flemish-dabm-decree-1995/p-cfa6b7df65da7899d31c0aee (cited), flemish-dabm-decree-1995/p-4f857b82e234371549086bb4 (context), flemish-dabm-decree-1995/p-cbeb6b395b31cc6ea6619737 (context), flemish-dabm-decree-1995/p-9bc854bf58775971295099e9 (cited), flemish-dabm-decree-1995/p-d1db74dd11ecb1e09e6a66ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5","kind":"reference","title":"VLAREL art. 58 still refers for supervision, administrative enforcement and safety measures to chapters III, IV and VII of title XVI of the decree of 5 April 1995, whose articles the Codex shows without text from 1 April 2026, except art. 16.4.19 on the enforcement college","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"ART. 58. (vanaf 2011-01-01)"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-0128c32a44cf25f3683d516c","versionStart":"2026-04-01","quote":"ART. 16.3.1. (vanaf 2026-04-01)\n..."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-7e8eff7bd9138c8a1c61406c","versionStart":"2026-04-01","quote":"ART. 16.4.1. (vanaf 2026-04-01)\n..."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-cfa6b7df65da7899d31c0aee","versionStart":"2026-04-01","quote":"ART. 16.7.1. (vanaf 2026-04-01)\n..."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-9bc854bf58775971295099e9","versionStart":"2026-04-01","versionEnd":"2999-12-31","quote":"Er wordt een handhavingscollege opgericht."}],"actor":{"text":"The supervisors and enforcement authorities for VLAREL. Which authorities these are since 1 April 2026 is UNKNOWN here.","evidenceIds":["e1"]},"action":{"text":"Art. 58 says that supervision and administrative enforcement are carried out, and safety measures taken, under chapters III, IV and VII of title XVI of the decree of 5 April 1995. From 1 April 2026 those chapters no longer hold these rules in the archived consolidation of that decree.","evidenceIds":["e1","e3","e4","e5"]},"timing":[{"text":"The archived text of art. 58 is dated from 1 January 2011 and shows no end date.","evidenceIds":["e2"]},{"text":"From 1 April 2026 the archived consolidation of the decree of 5 April 1995 shows the articles of chapters III, IV and VII of title XVI without text; arts. 16.3.1, 16.4.1 and 16.7.1 are quoted as examples. Art. 16.4.19 on the enforcement college keeps its text.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Which rules replace the emptied chapters for VLAREL is UNKNOWN. How art. 58 works beside the Flemish enforcement framework decree of 14 July 2023 and the enforcement decree of 23 May 2025 was not verified. Do not rely on this record for current powers or sanctions.","Some articles of chapter IV lost their text before 1 April 2026. The consolidation also shows versions of arts. 16.4.7 and 16.4.19 dated from 1 January 3000; what that date means is not explained in the text read.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-631d9121-aeec-4d2e-9507-653e896cea07; this record states only the enforcement rules that VLAREL art. 58 refers to.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-631d9121-aeec-4d2e-9507-653e896cea07","evidenceIds":["e1"],"note":"Atomic successor: the enforcement rules that VLAREL art. 58 refers to."}]}
```

## lk-314efe34-7305-40a1-a776-a3e3875e9034

- inputSha256: `58e25e747e0734416e9a6aca7a59f69ac50d6ff65de22efa6b38df914ed04c1b`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (cited), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (context), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (context), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (cited), dimona-royal-decree-2002-recopy-2026-12/p-bc2be6fcbda8be688d4cb848 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-314efe34-7305-40a1-a776-a3e3875e9034","kind":"obligation","title":"Temporary-work agencies add user-company data to the Dimona (art. 6 § 1); for workers with an open-ended agency contract § 2 derogates: basic data when the worker starts, and per assignment the worker's identification and the § 1 data that the institution does not yet hold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"1° de datum van aanvang van tewerkstelling bij de gebruiker;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"3° het nummer waaronder de gebruiker is ingeschreven bij de instelling."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector."},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer"},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int."},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :\n1° het tijdstip van het begin van de prestaties;\n2° het tijdstip van het einde van de prestaties.)"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-71dd376c2bb5f7468353ed45","quote":"Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat."},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>"},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"2° de datum van het einde van de tewerkstelling bij de gebruiker;"},{"id":"e13","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"4° het nummer van het Paritair Comité voor de uitzendarbeid;\n5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen."}],"actor":{"text":"Employers under the joint committee for agency work (temporary-work agencies).","evidenceIds":["e1","e5"]},"action":{"text":"Must communicate, with the art. 4 and 5 data, the start and end dates of employment with the user, the user's registration number, the agency joint committee number and, where applicable, proof of electronic reading of the social identity card. For an agency worker employed as an occasional worker with a user under the joint committee for hotels, agriculture or horticulture, also the start and end time of the work per day (§ 1, 6°).","evidenceIds":["e1","e2","e12","e3","e13","e9"]},"exceptions":[{"text":"Open-ended agency contract (art. 8ter of the Act of 24 July 1987): § 2 derogates from § 1. The agency declares the art. 4 and 5 data for the worker, and for each assignment entrusted to that worker it communicates the worker's identification number (or, if there is none, name, first names, place and date of birth and main residence) and the data listed in § 1, except data that the institution collecting the contributions already holds.","evidenceIds":["e6","e4","e7","e8"]}],"timing":[{"text":"General rule: the data of this section are communicated at the latest when the worker starts work (art. 8).","evidenceIds":["e10"]},{"text":"Open-ended agency contract: the art. 4 and 5 data at the latest when the worker starts work (§ 2, first paragraph). The second paragraph, on the data per assignment, gives no moment of its own.","evidenceIds":["e4","e7"]},{"text":"§ 2 applies from 16 October 2017 according to the publisher.","evidenceIds":["e11"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","The general declaration deadline is recorded in lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a. How the general deadline of art. 8 works for the data per assignment under § 2, second paragraph, was not checked in RSZ instructions.","For Flie: when a construction company uses agency workers, the agency (not the user) files Dimona and names the user; the user's own obligations (e.g. attendance registration) are separate.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd

- inputSha256: `62dcda6afb8e3e57512db9d2a82285b1adb0e26910d64754aa7d170d11c2caaf`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d28563fbd22cdab8c909bdcd (context), economic-law-code-2013/p-4cd6bfec28816eb40214cf42 (cited), economic-law-code-2013/p-eecbf18074f3cb448e70b4e7 (context), economic-law-code-2013/p-b05c39d340e12e38068c6d59 (cited), economic-law-code-2013/p-dae2b42cdcf402eb7ff8b534 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd","kind":"obligation","title":"Code of Economic Law, art. VII.134, § 1: how a mortgage credit agreement is signed, by hand or electronically, with an extra statement by the consumer for certain credits with a movable purpose","actor":{"text":"The lender, the consumer and any other party to a mortgage credit agreement.","evidenceIds":["e1"]},"action":{"text":"Conclude the credit agreement by the handwritten or electronic signature of all contracting parties, on a durable medium that contains all contract terms and the statements of the article.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An electronic signature is a qualified electronic signature or a qualified electronic seal within Regulation (EU) No 910/2014, or another electronic signature that ensures the identity of the parties, their consent to the content of the agreement and its integrity.","evidenceIds":["e3","e4"]},{"text":"In a dispute the lender proves that the other electronic signature actually does this.","evidenceIds":["e5"]},{"text":"For a credit line with a movable purpose that is subject to the right of withdrawal, the consumer writes before the signature \"Gelezen en goedgekeurd voor... euro op krediet\", with the amount of the credit.","evidenceIds":["e6"]},{"text":"For any other credit agreement with a movable purpose that is subject to the right of withdrawal, the consumer writes before the signature \"Gelezen en goedgekeurd voor... euro terug te betalen\", with the total amount to be repaid.","evidenceIds":["e7"]},{"text":"In both of these cases the consumer states the date and the exact address where the contract is signed.","evidenceIds":["e8"]},{"text":"Every contracting party with a distinct interest receives a copy of the agreement.","evidenceIds":["e9"]}],"timing":[{"text":"The present article applies from 1 December 2016 (Act of 22 April 2016). The wording on qualified signatures and other electronic signatures applies from 4 May 2017 (Act of 18 April 2017).","evidenceIds":["e10","e11"]}],"limitations":["The King may set criteria for the other electronic signature. No such royal decree was found in the texts read, so whether criteria exist is UNKNOWN.","Which credits are subject to the right of withdrawal was not examined.","This is a rule for mortgage credit. It is not a general rule for contracts or for the confirmation of works, and it does not show what the signature of a construction customer proves.","Read in the archived Dutch consolidation of the Code, updated to 4 August 2026. The Official Gazette texts and later amendments were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"duurzame gegevensdrager]3 die het geheel van alle contractuele voorwaarden en vermeldingen bedoeld in dit artikel bevat."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Bij een kredietopening met een roerende bestemming en onderworpen aan het herroepingsrecht, laat de consument zijn handtekening voorafgaan door de vermelding van het kredietbedrag : \"Gelezen en goedgekeurd voor... euro op krediet.\""},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Bij alle overige kredietovereenkomsten met een roerende bestemming en onderworpen aan het herroepingsrecht laat de consument zijn handtekening voorafgaan door de vermelding van het totale door de consument terug te betalen bedrag : \"Gelezen en goedgekeurd voor... euro terug te betalen.\""},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"In beide gevallen vermeldt de consument de datum en het juiste adres van de ondertekening van het contract."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-b05c39d340e12e38068c6d59","quote":"(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-b05c39d340e12e38068c6d59","quote":"(2)<W 2017-04-18/03, art. 11, 046; Inwerkingtreding : 04-05-2017>"}],"authorityType":"LEGISLATION"}
```

## lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6

- inputSha256: `b2fc09365623ae237a194e27f4991ebfe82254a6b7fec237b5e0549b1411d1d2`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (context), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (cited), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6","kind":"definition","title":"Students: extra Dimona data, including the workplace address replacing sending the contract to inspection (2002 report)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van"},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld."}],"actor":{"text":"Employers declaring a student.","evidenceIds":["e1"]},"action":{"text":"Must give the art. 7 data only for students; the workplace address in the declaration replaces sending a copy of the student contract to the inspection services.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Operative art. 7 as archived (consolidated to 31 March 2022): for persons referred to in art. 120 of the Employment Contracts Act, the employer adds the student capacity, the address of the place of performance only if it differs from the registered-office address recorded in the Crossroads Bank for Enterprises, the end date of the contract, and the planned hours per calendar quarter.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Changes to student declarations after the archived consolidation of 31 March 2022, for example on the hours quota, were not verified here.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Art. 7 is the operative text for the data to be declared. The statement that the workplace address replaces sending a copy of the contract to the inspection services comes only from the 2002 report.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769

- inputSha256: `ad52d9614b1159148234810199f848402374f5b704eb5dba7b27f676b0239065`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-964338148644d1b38ef50ff6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6f4848c2cc4d55170fd4bb4f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769","kind":"obligation","title":"Flemish single-desk premiums decree of 4 February 2022, art. 3, read with art. 1 (Justel text updated to 20 June 2025): requests for the Flemish renovation allowance (Housing Code decision Book 5, Part 5, Title 3, ch. 1) and the energy premiums of Energy Decision art. 6.4.1/6 can be filed at the single desk from 1 September 2025 with an electronic form and contain among others a detailed list of the works, copies of the invoices and a certificate from the contractor on the works carried out; on simple request the applicant shows the approved plans and the planning permit dated before the works started, and further supporting evidence","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6f4848c2cc4d55170fd4bb4f","quote":"wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;\n3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;\n4° een attest van de aannemer over de uitgevoerde werkzaamheden;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan."}],"actor":{"text":"The applicant for a Flemish renovation allowance or energy premium (resident, landlord or investor).","evidenceIds":["e3"]},"action":{"text":"Files the request electronically through the single desk with the listed documents, including the contractor's certificate on the works carried out.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The requests are those for the allowance and premiums listed in art. 1, for which art. 1 sets up the single desk.","evidenceIds":["e1"]},{"text":"On simple request the applicant shows the approved plans and planning permit dated before the works, and further evidence of the works.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The archived consolidated text says requests can be filed from 1 September 2025, a date inserted by BVR 2025-05-23/10; the original start date was not read.","evidenceIds":["e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Arts. 1 to 3 are read in the archived Justel consolidation with text updates to 20 June 2025 (art. 3 last amended by BVR 2025-05-23/10, in force 1 July 2025); no later consolidation of this decree is archived, so whether arts. 1 to 3 changed after 20 June 2025 is unknown. The other articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current versions of those decisions were not read here.","Art. 2 (passage p-37b28655a808fcbd443e7d0f) allocates tasks within the single desk: Wonen in Vlaanderen and VEKA handle and process the requests, the electricity distribution system operators or their operating company also take part in handling and processing them, pay out the allowances and premiums and recover wrongly paid ones, and VEKA supervises the operators' tasks (amended by BVR 2023-12-08/12 and BVR 2024-05-03/42). These roles bind the agencies and operators, not the applicant, and are not claimed here.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","For a contractor, the practical point is that clients will ask for a certificate on the works carried out, in a form approved by the agencies (art. 3, last paragraph, not quoted); the form itself was not read.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the record is limited to the applicant's filing rule of art. 3 (with art. 1 for which requests are meant); the institutional task allocation of art. 2, which is not a condition of the applicant's duty, moved to a limitation with the operators' part in handling requests added, and the currency note now refers to the 20 June 2025 consolidation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-single-desk-premiums-decree-2022-02-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0

- inputSha256: `64a495b8993c12e876b855db3e36bbd931c012952c6fd28dbcd9aab078653f0b`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-c50f0401c45e6bb5d5cf126a (cited), construction-liability-insurance-act-2019/p-64b3d5dff0545d8db522019b (cited), construction-liability-insurance-act-2019/p-c2e14b3ace1749ca47ec82f9 (context), construction-liability-insurance-act-2019/p-13ad20cbb7c05652c4593104 (context), construction-liability-insurance-act-2019/p-00b1312f1c4f7a20abd4a6a8 (context), construction-liability-insurance-act-2019/p-49cf4f13da92aa58441ca721 (cited), construction-liability-insurance-act-2019/p-c59d85dabd5d3049e2cd94e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0","kind":"reference","title":"Act of 9 May 2019 on compulsory professional liability insurance in the construction sector, art. 19/2: officials decide whether to start the administrative fine procedure against an architect once the public prosecutor steps back or takes no decision within three months","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart."},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c50f0401c45e6bb5d5cf126a","quote":"De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:\n1° de toepassing van de transactieprocedure bedoeld in artikel 19;\n2° een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;\n3° een strafrechtelijke vervolging."},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"Wanneer het openbaar ministerie ervan afziet een strafvervolging in te stellen, of een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen,"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, of al dan niet een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen."},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"(1)<Ingevoegd bij W 2024-02-09/19, art. 192, 002; Inwerkingtreding : 31-03-2024>"},{"id":"e7","sourceId":"construction-liability-insurance-act-2019","passageId":"p-49cf4f13da92aa58441ca721","quote":"9 MEI 2019. - Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector"}],"actor":{"text":"The competent officials referred to in art. XV.60/4 of the Economic Law Code.","evidenceIds":["e1"]},"action":{"text":"Decide whether the procedure for the administrative fine must be started for an infringement by an architect.","evidenceIds":["e2","e3"]},"conditions":[{"text":"One trigger is that the public prosecutor refrains from prosecution or from proposing a settlement (art. 216bis) or mediation (art. 216ter of the Code of Criminal Procedure).","evidenceIds":["e4"]},{"text":"The other trigger is that the public prosecutor has taken no decision within three months from the day on which it received the official report that records the infringement.","evidenceIds":["e2"]},{"text":"Arts. 19 to 19/2 concern infringements by the architect of the Act of 9 May 2019 and its implementing decrees.","evidenceIds":["e3","e7"]},{"text":"The public prosecutor sends the officials notice of its decision.","evidenceIds":["e5"]}],"timing":[{"text":"The three months run for the public prosecutor, from its receipt of the official report. The article sets no period for the decision of the officials.","evidenceIds":["e2"]},{"text":"Arts. 19/1 and 19/2 apply from 31 March 2024 according to the publisher.","evidenceIds":["e6"]}],"quantities":[{"text":"Three months without a decision by the public prosecutor.","evidenceIds":["e2"]}],"limitations":["A fine does not follow automatically; the officials decide only whether to start the procedure.","Arts. XV.60/3 and XV.60/4 and the procedure of book XV of the Economic Law Code were not read. Who the officials are and how the procedure runs is UNKNOWN here.","Read in the archived Justel consolidation, updated to 21 March 2024. The Gazette text of the Act of 9 February 2024 and later amendments were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-764001e2-cfd2-473a-a933-8f079270ef98

- inputSha256: `742b841e1e31717f38989c655f18ce944ed0692c32b64aaf52efe55620e8a479`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-4a0d41b744b731813a52d157 (context), dimona-royal-decree-2002-recopy-2026-12/p-e74d69280d4e4abef0f43563 (cited), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-aa67cabb87bb556af21aff77 (context), dimona-royal-decree-2002-recopy-2026-12/p-4d9dd2329f1d5d5dfc0d6ebe (cited), dimona-royal-decree-2002-recopy-2026-12/p-f96bb6e19d102acafe9002eb (context), dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (cited), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (context), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (cited), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-764001e2-cfd2-473a-a933-8f079270ef98","kind":"definition","title":"Dimona scope as explained in 2002: all employers and employees, with listed exclusions and a temporary exclusion for occasional workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"De gelijkstellingen, opgesomd in artikel 2, zijn geënt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Meer bepaald worden uit het toepassingsgebied uitgesloten :"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"- stagiairs, voor zover de prestaties die worden verricht zich bevinden binnen de grenzen van de stageovereenkomst."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca"},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer."},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4d9dd2329f1d5d5dfc0d6ebe","quote":"Dit besluit is van toepassing op de werkgevers en op de werknemers."},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"Evenwel worden uit het toepassingsgebied uitgesloten :"},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"2° de personen bedoeld in de artikelen 16, 16bis,"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"ophouden uitwerking te hebben op (1 januari 2005)."},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-65ade6229837ffa353b2111d","quote":"deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee"}],"actor":{"text":"All employers and employees, private and public sector, with assimilations following the social-documents rules.","evidenceIds":["e1","e2"]},"action":{"text":"Must make the immediate declaration of employment, save the exclusions of art. 3 as explained in 2002 (miners, merchant seamen, occasional work, PWA contracts, socio-cultural work under 25 days a year, volunteers, non-resident domestic staff with limited work, trainees within their traineeship). This is the list of the 2002 report; the archived consolidated art. 3, § 1 keeps only point 2° (see conditions).","evidenceIds":["e1","e3","e4","e7","e8"]},"conditions":[{"text":"The report presents Dimona also as a personnel-management tool allowing online consultation of the declaration result.","evidenceIds":["e6"]},{"text":"Operative text as archived (consolidated to 31 March 2022): art. 1 applies the decree to employers and employees; art. 3, § 1 keeps only point 2° (persons referred to in arts. 16, 16bis, 17ter § 1, 17quinquies, 17sexies and 18 of the royal decree of 28 November 1969), while points 1° and 3° to 6° are shown as repealed or removed. Art. 7/2 (in force 1 January 2022) requires Dimona data for persons referred to in art. 17, § 1 of that 1969 decree.","evidenceIds":["e7","e8","e9","e12"]}],"exceptions":[{"text":"Temporary exclusion of occasional workers in horticulture and hotel and catering: art. 13 as archived says art. 3, § 1, 3° and 4° ceased to have effect on 1 January 2005, while the annotations in art. 3 show those points removed by the royal decree of 14 October 2005 with effect from 1 July 2006; the exact end date is not settled here.","evidenceIds":["e5","e11","e10"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","The exclusion list in the action is the 2002 explanation and no longer matches art. 3, § 1 as archived, which keeps only point 2°. Rely on the operative text in the conditions for any exclusion. No item of the 2002 list names construction workers.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Which 2002 items correspond to the articles of the royal decree of 28 November 1969 named in point 2° was not verified (that decree was not read). Both archived dates for the end of the temporary exclusion are given.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-958945b2-0d43-4cb1-b578-bd7e90ec84be

- inputSha256: `84221540815a7fce8b795f1b336e89e36387f1bdea49c1332bb15bd986972b77`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2cec99e5b92639e48b193f36 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ab607145f308f01766a85681 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ff20c5ac6ad70f6daebdb5d8 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-bf1e836742e6b8e9d9425bc1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c2d00bf3583fe2d48b68c72c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-958945b2-0d43-4cb1-b578-bd7e90ec84be","kind":"definition","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 2, 14°: 'urgent necessity' means a risk to the integrity of persons, to goods where an imminent stability, hygiene or safety risk is confirmed by an emergency service, recognised expert or road manager, to the continuity of a public service whose right to use the public road is recognised by art. 89 or another statutory provision, to the continuity of the emergency services, or to the environment, together with the need to carry out the worksite without delay and without interruption; definitive repaving within five days after the intervention is not an interruption if the zone is provisionally restored","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"14° Dringende noodzakelijkheid : situatie waarin er"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van de integriteit van de personen ;\n- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;\n- hetzij van de continuïteit van de hulpdiensten ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-ab607145f308f01766a85681","quote":"De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :\n1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;"},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-bf1e836742e6b8e9d9425bc1","quote":"Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen"}],"actor":{"text":"A verzoeker relying on urgent necessity to start works on the Brussels public road without an execution permit; art. 2, 6° defines the verzoeker (French: impétrant) as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite will be, is or was carried out, so both the person executing the works (for example the contractor) and the person for whose account they are carried out. The execution declaration invoking urgency is filed by 'de aanvrager' (the declarant) at the latest on the first working day after the start (art. 49, 1°).","evidenceIds":["e1","e6","e7"]},"action":{"text":"Urgent necessity exists only where one of the listed risks is present and the worksite must be carried out without delay and without interruption.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For risks to goods, the imminent stability, hygiene or safety risk must be confirmed by an emergency service, a recognised expert or the road manager.","evidenceIds":["e2"]},{"text":"For the continuity of a public service, the service must have a right to use the public road that is recognised by art. 89 of the ordinance or by another statutory provision. The emergency services are listed separately, without that condition.","evidenceIds":["e5"]},{"text":"For environmental risks, the urgent intervention must prevent the risk or a significant worsening of an infringement already committed.","evidenceIds":["e3"]}],"exceptions":[{"text":"Definitive repaving within five days after the end of the intervention does not count as an interruption, provided the work zone is provisionally restored meanwhile.","evidenceIds":["e4"]}],"timing":[{"text":"Five days after the end of the intervention for definitive repaving. The text says 'vijf dagen'; art. 4 counts the periods of the ordinance in working days unless provided otherwise.","evidenceIds":["e4","e8"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (fresh copy, SHA-256 657295a9…). Under 'Wijziging(en)' Justel lists the Brussels Government decree of 4 April 2019 as amending; that decree sets the entry into force and no change of the wording quoted here was seen. Entry into force: the Justel note under art. 95 and art. 49, § 1 of the implementing decree of 4 April 2019 (archived; proposition lk-13e180eb) put the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set; art. 2 is not among those exceptions. Later amendments were not verified.","Which services have a right to use the public road under art. 89 or another provision is not listed here. Whether 'binnen de vijf dagen' in art. 2, 14°, b) falls under the working-day rule of art. 4 was not confirmed in case law or guidance.","The definition matters because urgent works are exempt from the execution permit (art. 11 § 2) but must still be declared, at the latest on the first working day after the start (art. 49). Under art. 51 (read, not quoted) the road manager may contest the urgency at the latest on the working day after the declaration is filed, order the worksite stopped and, where justified, the site restored, or act at the verzoeker's expense.","The Dutch term verzoeker is not translated as 'applicant', because art. 2, 6° also covers the person who carries out the worksite and the person for whose account it is carried out. The actor therefore states that definition (e6) and quotes art. 49, 1° (e7) for the declarant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1° ze kunnen de bestuurders verblinden;
2° ze kunnen de bestuurders in dwaling brengen;
3° ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4° ze kunnen van ver met verkeersborden worden verward;
5° ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1° tot en met 4°, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1° de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2° de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1° de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2° diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-1020ee5bc78e63a4e05c73a1 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 59. (vanaf 2011-01-01)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2010, worden onder « afvalwatercontroles » in de definitie « referentiemeetmethode » de woorden « Naast de meetmethoden in het compendium kunnen ook andere meetmethoden worden gebruikt die door de afdeling bevoegd voor erkenningen gelijkwaardig zijn verklaard aan het betrokken laboratorium. Als het laboratorium andere analysemethoden wil gebruiken dan opgenomen in het compendium, moet het de gelijkwaardigheid aantonen. De resultaten van het gelijkwaardigheidsonderzoek worden aan de afdeling bevoegd voor erkenningen en de VITO bezorgd. De afdeling bevoegd voor erkenningen beslist na advies van de VITO of de analysemethode al dan niet gelijkwaardig is en deelt de beslissing mee met een aangetekende brief aan het laboratorium. » opgeheven.
```

### flemish-dabm-decree-1995 p-ca6d3938a4e0cf3048fc10b2 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.2.4. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-0128c32a44cf25f3683d516c (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.3.1. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-1b704643deced24823b3b0cd (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.3.2. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-0b802a5822ce916ea7113438 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.3.27. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-7e8eff7bd9138c8a1c61406c (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.4.1. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-d37322f1abba79f7b0b5e380 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.4.2. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-4d126f591b7c502832ded422 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.6.10. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-cfa6b7df65da7899d31c0aee (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.7.1. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-4f857b82e234371549086bb4 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.7.2. (vanaf 2026-04-01)
...
```

### flemish-dabm-decree-1995 p-cbeb6b395b31cc6ea6619737 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 16.4.19. (vanaf 2026-04-01 tot 2999-12-31)
```

### flemish-dabm-decree-1995 p-9bc854bf58775971295099e9 (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
§ 1. Er wordt een handhavingscollege opgericht.
Het handhavingscollege is een administratief rechtscollege als vermeld in artikel 161 van de Grondwet.
```

### flemish-dabm-decree-1995 p-d1db74dd11ecb1e09e6a66ed (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
§ 2. ...;
```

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

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-71dd376c2bb5f7468353ed45 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-764001e2-cfd2-473a-a933-8f079270ef98)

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

### economic-law-code-2013 p-d28563fbd22cdab8c909bdcd (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Onderafdeling 8. - [1 Sluiten van de kredietovereenkomst.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
```

### economic-law-code-2013 p-4cd6bfec28816eb40214cf42 (cited by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Art. VII.134.[1 � 1. De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen en wordt opgesteld op een [3 duurzame gegevensdrager]3 die het geheel van alle contractuele voorwaarden en vermeldingen bedoeld in dit artikel bevat. Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst. De kredietbemiddelaar ontvangt een afschrift van het kredietaanbod of, desgevallend, van de kredietovereenkomst.
De elektronische ondertekening bedoeld in het eerste lid gebeurt :
[2 - door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
- of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert. De Koning kan hiertoe criteria bepalen. In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.]2
Het aflossingsplan bedoeld in � 3, 4�, van dit artikel, maakt integraal deel uit van de kredietovereenkomst.
Bij een kredietopening met een roerende bestemming en onderworpen aan het herroepingsrecht, laat de consument zijn handtekening voorafgaan door de vermelding van het kredietbedrag : "Gelezen en goedgekeurd voor... euro op krediet.". Bij alle overige kredietovereenkomsten met een roerende bestemming en onderworpen aan het herroepingsrecht laat de consument zijn handtekening voorafgaan door de vermelding van het totale door de consument terug te betalen bedrag : "Gelezen en goedgekeurd voor... euro terug te betalen.". In beide gevallen vermeldt de consument de datum en het juiste adres van de ondertekening van het contract.
� 2. De kredietovereenkomst of, desgevallend, het kredietaanbod, vermeldt op beknopte en duidelijke wijze :
1� het soort krediet;
2� de naam, voornaam, geboorteplaats en -datum alsook de woonplaats van de consument en, desgevallend, de personen die een zekerheid stellen;
3� de identiteit van de kredietgever met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
4� desgevallend, de identiteit van de kredietbemiddelaar met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
5� de duur van de kredietovereenkomst;
6� het kredietbedrag en de voorwaarden voor kredietopneming;
7� de periodieke rentevoet, de debetrentevoet, de voorwaarden die de toepassing van deze rentevoeten regelen en, bij veranderlijke rentevoeten de oorspronkelijke waarde van de referte-index of debetrentevoet, en de termijnen, voorwaarden en procedures voor wijziging ervan. Indien naargelang van de verschillende omstandigheden verschillende debetrentevoeten worden toegepast, wordt deze informatie met betrekking tot alle toepasselijke rentevoeten verstrekt;
8� het jaarlijkse kostenpercentage en het totale door de consument te betalen bedrag, berekend bij het sluiten van de kredietovereenkomst. Alle bij de berekening van dit percentage gebruikte veronderstellingen worden vermeld. De vermelding in het door het consument aanvaarde kredietaanbod van het jaarlijkse kostenpercentage met alle veronderstellingen volstaat en dient niet hernieuwd te worden in de authentieke akte die de totstandkoming van de kredietovereenkomst bevestigt;
9� de te volgen procedure om een einde te stellen aan de kredietovereenkomst;
10� de clausule : "Deze overeenkomst maakt het voorwerp uit van registratie in de Centrale voor Kredieten aan Particulieren overeenkomstig artikel VII.148 van boek VII van het Wetboek van economisch recht";
11� de doeleinden van de verwerking in de Centrale;
12� de naam van de Centrale;
13� het bestaan van een recht op toegang, op verbetering en op uitwissing van de gegevens alsook de bewaartermijnen van deze laatste;
```

### economic-law-code-2013 p-eecbf18074f3cb448e70b4e7 (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
14� desgevallend, de dossierkosten.
� 3. Naast de informatie bedoeld in � 2, vermeldt de kredietovereenkomst of, desgevallend het kredietaanbod, op beknopte en duidelijke wijze :
1� indien over het krediet door middel van een betaalinstrument kan worden beschikt, de regelen toepasselijk krachtens de wetgeving op de betalingsdiensten in geval van verlies, diefstal of onrechtmatig gebruik van de kaart of titel, evenals, desgevallend, het maximum bedrag ten belope waarvan de consument het risico draagt voortvloeiend uit onrechtmatig gebruik ervan door een derde;
2� in geval van een krediet in de vorm van uitstel van betaling voor een goed of een dienst of van gelieerde kredietovereenkomsten, het goed of de dienst en de contante prijs daarvan;
3� de termijnbedragen, de betalingstermijnen en het aantal van de door de consument te verrichten betalingen, met inbegrip van een eventueel voorschot en, in voorkomend geval, de volgorde waarin de betalingen aan de verschillende openstaande saldi tegen verschillende debetrentevoeten worden toegerekend met het oog op aflossing;
4� in geval van aflossing van kapitaal, de termijnbedragen bestaande uit de aflossingsstorting en de intresten evenals de tijdstippen waarop en de voorwaarden waaronder deze bedragen moeten worden betaald. Het bijgevoegde aflossingsplan geeft de samenstelling van ieder termijnbedrag aan, alsook het verschuldigd blijvend saldo na iedere betaling.
Wanneer een vermindering van de periodieke rentevoet wordt toegestaan, geeft het aflossingsplan de te betalen termijnbedragen evenals de verschuldigde saldi aan, rekening houdend met die vermindering. Wijzigt de vermindering, dan wordt een nieuw aflossingsplan medegedeeld, dat met de wijzigingen rekening houdt;
5� bij wedersamenstelling van het kapitaal, de tijdstippen waarop en de voorwaarden waaronder de intresten dienen betaald en de wedersamenstellende betalingen dienen uitgevoerd te worden en de verbintenis dat het kapitaal van het toegevoegd contract zal aangewend worden voor de terugbetaling van het opgenomen kredietbedrag.
Indien voor eenzelfde kapitaal meerdere wijzen van aflossing of wedersamenstelling worden gebruikt, duidt de kredietovereenkomst aan op welk gedeelte van het kapitaal elke wijze betrekking heeft.
Wanneer noch aflossing noch wedersamenstelling van het kapitaal is bedongen, vermeldt de kredietovereenkomst de tijdstippen en de voorwaarden van betaling van de intresten en terugkerende en niet terugkerende kosten;
6� de eventuele kosten voor het aanhouden van een of meer rekeningen voor de boeking van zowel betalingen als kredietopnemingen, tenzij het openen van een rekening facultatief is, tezamen met de kosten voor het gebruik van een betaalmiddel voor zowel betalingen als kredietopnemingen, andere uit de kredietovereenkomst voortvloeiende kosten, alsmede de voorwaarden waaronder die kosten kunnen worden gewijzigd overeenkomstig artikel VII.145;
7� de op het tijdstip van het sluiten van de kredietovereenkomst geldende nalatigheidsintrestvoet ingeval van betalingsachterstand, de wijzigingsmodaliteiten van deze rentevoet en, in voorkomend geval, de kosten van niet-nakoming;
8� een waarschuwing betreffende de gevolgen van wanbetaling;
9� desgevallend, dat notariskosten in rekening worden gebracht;
10� desgevallend, de gevraagde zekerheden en verzekeringen;
11� het al dan niet bestaan van een herroepingsrecht en de termijn voor de uitoefening daarvan, alsmede andere uitoefeningsvoorwaarden, zoals informatie over de verplichting voor de consument om overeenkomstig artikel VII.138, het opgenomen kapitaal en de rente terug te betalen en het bedrag van de rente per dag;
12� informatie over de uit artikel VII.147/6 voortvloeiende rechten en de voorwaarden voor de uitoefening daarvan;
13� het recht op vervroegde terugbetaling, de te volgen procedure alsmede, in voorkomend geval, informatie over het recht van de kredietgever op een vergoeding en de wijze waarop deze vergoeding wordt bepaald met inbegrip van de modaliteiten bedoeld in artikel VII.147/11, � 3, in geval van wedersamenstelling van het kapitaal;
14� de klachten- en de buitengerechtelijke beroepsprocedures die voor de consument overeenkomstig boek XVI openstaan met inbegrip van het geografisch adres van de instelling waartoe de consument zijn klachten kan richten, waaronder de benaming en het adres van de Algemene Directie Economische Inspectie bij de FOD Economie;
15� in voorkomend geval, de overige bedingen en contractvoorwaarden.
```

### economic-law-code-2013 p-b05c39d340e12e38068c6d59 (cited by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
De bepalingen onder 1� tot 3� en 6� tot 7� gelden enkel voor het hypothecair krediet met een roerende bestemming.
� 4. De oorzaken van vervroegde eisbaarheid of ontbinding van de kredietovereenkomst worden hernomen in de kredietovereenkomst door een afzonderlijk beding.
� 5. Wanneer een kredietovereenkomst in vreemde valuta is uitgedrukt zorgt de kredietgever ervoor dat :
1� de consument het recht heeft de overeenkomst om te zetten in een andere valuta, of
2� een beroep kan worden gedaan op andere regelingen op grond waarvan het wisselkoersrisico waaraan de consument in het kader van de overeenkomst blootstaat, wordt beperkt.
De onder het eerste lid, 1�, bedoelde andere valuta zijn :
1� de valuta waarin de consument hoofdzakelijk zijn inkomen ontvangt of de activa aanhoudt waaruit het krediet moet worden afgelost, zoals aangegeven op het tijdstip waarop ten behoeve van de kredietovereenkomst de recentste kredietwaardigheidsbeoordeling werd opgemaakt; of
2� de valuta van de lidstaat waar de consument op het tijdstip van sluiting van de kredietovereenkomst zijn verblijfplaats had of waar hij thans zijn verblijfplaats heeft.
Wanneer de consument het recht heeft de overeenkomst in een alternatieve valuta om te zetten, zal de omrekening geschieden tegen de wisselkoers van de markt die van toepassing is op de dag waarop de omzetting wordt aangevraagd, tenzij anders in de kredietovereenkomst is bepaald.
De kredietgever waarschuwt regelmatig de consument die een kredietovereenkomst in vreemde valuta is aangegaan, middels een [3 duurzame gegevensdrager]3 en minstens wanneer de waarde van het totale uitstaande, nog door de consument te betalen bedrag of de waarde van de afbetalingstermijnen meer dan 20 % afwijkt van de waarde die zou gelden indien de wisselkoers van de valuta van de kredietovereenkomst en de euro zou worden toegepast, die gold op het tijdstip waarop de overeenkomst werd gesloten. De waarschuwing licht de consument in over de stijging van het totale, door de consument te betalen bedrag, zet in voorkomend geval uiteen dat hij het recht heeft om de overeenkomst in een alternatieve valuta om te zetten en de daartoe geldende voorwaarden, en geeft uitleg over elk ander toepasselijk mechanisme ter beperking van het wisselkoersrisico waaraan hij is blootgesteld.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2017-04-18/03, art. 11, 046; Inwerkingtreding : 04-05-2017>
(3)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
Onderafdeling 9. - [1 Wedersamenstelling van kapitaal]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
```

### economic-law-code-2013 p-dae2b42cdcf402eb7ff8b534 (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Art. VII.135. [1 � 1. De wedersamenstelling van kapitaal gebeurt door middel van een aan de kredietovereenkomst toegevoegd contract. Een toegevoegd contract is geen nevendienst.
Dit toegevoegd contract mag enkel bestaan uit een levensverzekeringscontract, uit een kapitalisatiecontract of uit een andere vorm van sparen.
Het wedersamengestelde kapitaal is op eender welk ogenblik de afkoopwaarde of gevormd kapitaal in geval van een levensverzekerings- of kapitalisatieovereenkomst of het reeds gespaarde kapitaal in de andere gevallen van spaarovereenkomsten.
Wanneer de wedersamenstelling bij de kredietgever gebeurt, wordt, ingeval van wettelijke of gerechtelijke ontbinding of van faillissement van deze laatste, het wedersamengestelde kapitaal bij schuldvergelijking aangewend voor de vermindering van de schuldvordering van de kredietgever zonder dat enige vergoeding verschuldigd is.
Wanneer de wedersamenstelling niet bij de kredietgever gebeurt, wordt de wedersamenstellende derde, op het ogenblik waarop het krediet opeisbaar of terugbetaalbaar wordt, de enige schuldenaar van de kredietgever voor het wedersamengesteld kapitaal. In dat geval oefent de kredietgever de rechten uit van de consument tegenover de wedersamenstellende derde.
� 2. De wedersamenstellling mag niet slaan op een bedrag dat groter is dan het kapitaal of, na een gedeeltelijke terugbetaling, het nog terug te betalen kapitaal.
� 3. Wanneer de duur bepaald voor de wedersamenstelling langer is dan de looptijd van de kredietovereenkomst, heeft de consument het recht te eisen dat de kredietgever het krediet verder zet, tot op het ogenblik dat het kapitaal wedersamengesteld is, zonder enige vergoeding of renteverhoging.
In voorkomend geval wordt de nieuwe kredietovereenkomst verleden op kosten van de consument.
� 4. De Koning kan bijkomende regels bepalen waaraan de wedersamenstelling moet voldoen.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (context by lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6, lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-964338148644d1b38ef50ff6 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Tekst
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f4848c2cc4d55170fd4bb4f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Artikel 1.Conform artikel 12.6.1, § 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:
1° de tegemoetkoming, vermeld in Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het besluit Vlaamse Codex Wonen van 2021;
2°[1 de premies, vermeld in artikel 6.4.1/6, &#1031; 1, van het Energiebesluit van 19 november 2010.]1.
----------
(1)<BVR 2023-06-16/13, art. 109, 006; Inwerkingtreding : 07-09-2023>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-37b28655a808fcbd443e7d0f (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 2.Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen]1, hierna agentschap genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
[2 Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij titel II van het Energiebesluit van 19 november 2010, hierna het VEKA genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.]2
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan mee in voor de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij vorderen de onterecht uitbetaalde tegemoetkomingen en premies, vermeld in artikel 1, terug.
Als uitgekeerde tegemoetkomingen of premies worden teruggevorderd, gelden de volgende specifieke regelingen:
1° de teruggevorderde tegemoetkomingen waarvoor een vergoeding is toegekend conform artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021, worden met toepassing van artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting;
2° de teruggevorderde premies waarvoor een vergoeding is toegekend conform artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, worden met toepassing van artikel 3.2.1, § 2, 2° van het Energiedecreet van 8 mei 2009 toegewezen aan het Energiefonds;
3° de teruggevorderde premies of tegemoetkomingen waarvoor geen vergoeding is toegekend conform punt 1° of 2°, worden toegewezen aan de elektriciteitsdistributienetbeheerder die is aangewezen voor het geografisch gebied waar het gebouw waarvoor de teruggevorderde premie of tegemoetkoming is uitgekeerd, ligt.
Als er voor een premie of tegemoetkoming een samenloop is tussen meerdere vergoedingen als vermeld in artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021 en artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, wordt de teruggevorderde premie of tegemoetkoming, in afwijking van het vijfde lid, naar verhouding toegewezen aan het Fonds voor de Huisvesting, het Energiefonds, en de elektriciteitsdistributienetbeheerder, overeenkomstig het aandeel in de financiering ervan.
Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij het besluit van de Vlaamse regering van 19 november 2010, [2 ...]2 genoemd, wordt, conform artikel 13.1.1 van het Energiedecreet, belast met de controle op de taken uitgevoerd door de elektriciteitsdistributienetbeheerders of hun werkmaatschappij.
De verdeling van de taken, vermeld in dit artikel, tussen het agentschap en de elektriciteitsdistributienetbeheerders of hun werkmaatschappij en het VEKA, binnen het unieke loket, wordt verder gedetailleerd vastgelegd in een samenwerkingsovereenkomst.
----------
(1)<BVR 2023-12-08/12, art. 33, 004; Inwerkingtreding : 08-01-2024>
(2)<BVR 2024-05-03/42, art. 104, 008; Inwerkingtreding : 05-07-2024>
Afdeling 2. - Procedure voor aanvragen ingediend via het unieke loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1° het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4° een attest van de aannemer over de uitgevoerde werkzaamheden;
5° het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6° in voorkomend geval, het attest, vermeld in artikel 5.189, § 2, eerste lid, 6°, a) van het Besluit Vlaamse Codex Wonen van 2021;
7° alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8° in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9° in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3° tot en met 9°, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 4.§ 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
§ 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
§ 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
§ 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
§ 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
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

### dimona-royal-decree-2002-recopy-2026-12 p-4a0d41b744b731813a52d157 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt de veralgemening van de Onmiddellijke Aangifte van Tewerkstelling zoals deze werd ingevoerd door middel van twee Koninklijke Besluiten :
1. het Koninklijk Besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, dat de onmiddellijke aangifte invoerde voor de bouwsector en de sector van het personenvervoer;
2. het Koninklijk Besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Oorspronkelijk was de Dimona-aangifte slechts verplicht voor bepaalde werknemers binnen deze sectoren.
Het initiële toepassingsgebied van de Dimona-aangifte werd inmiddels geleidelijk verder uitgebreid, zodat de aangifte nu bestaat voor alle werknemers in de bouwsector, de sector van het vervoer, en de uitzendsector, en voor de werknemers die in dienst zijn van werkgevers die op vrijwillige basis in het systeem ingestapt zijn.
De geleidelijke uitbreiding ging gepaard met een gerichte informatie- en sensibiliseringscampagne naar de werkgevers toe.
Voorliggend ontwerp vormt de volgende stap in deze geleidelijke uitbreiding : de veralgemening van de Dimona-aangifte tot alle werknemers en werkgevers.
In uitvoering van de nota van de Ministerraad van juli 1996 betreffende " de krachtlijnen m.b.t. de vereenvoudiging van de administratieve verplichtingen van de werkgevers en de werknemers " werden een aantal projecten op gang gebracht waaronder de invoering van een eenmalige, multifunctionele inzameling van loon- en arbeidstijdgegevens.
Ook de veralgemening van de Dimona-aangifte kadert in dit project, dat tot doel heeft tegen 1 januari 2003 de administratieve verplichtingen voor werkgevers op het vlak van de sociale zekerheid drastisch te vereenvoudigen via een doorgedreven informatisering van het beheer van de sociale zekerheid.
De veralgemeende Dimona-aangifte garandeert immers een juiste en snelle identificatie van werknemers en stelt op ondubbelzinnige en uniforme wijze de band vast tussen een werknemer en diens werkgever. Beide elementen zijn onontbeerlijk in een gemoderniseerd beheer van de sociale zekerheid.
Bovendien laat de veralgemening van de Dimona-aangifte toe dat een aantal verplichtingen op het vlak van sociale documenten worden vereenvoudigd.
Zo kunnen worden gerealiseerd :
- de afschaffing van het personeelsregister;
- de afschaffing van het individueel document;
- de vereenvoudiging van het speciaal personeelsregister;
- de afschaffing van de verplichting tot het toezenden van een kopie van de arbeidsovereenkomst voor studenten aan de Inspectie van de sociale wetten.
In welbepaalde sectoren is het om technische redenen nodig de invoering van de onmiddellijke aangifte uit te stellen. Dit is het geval voor de tijdelijke werknemers in de tuinbouwsector en de gelegenheidswerknemers in de horeca.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e74d69280d4e4abef0f43563 (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Concrete oplossingen voor de betrokken sectoren zullen geen afbreuk doen aan het principe van de veralgemening van de onmiddellijke aangifte.
In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen.
Tenslotte laat de veralgemeende Dimona-aangifte, door het vaststellen van de relatie tussen een werknemer en een werkgever, toe dat er een interactief gegevensverkeer ontstaat tussen de werkgever en de instellingen van sociale zekerheid.
Nu reeds kan een werkgever die de aangifte verricht het resultaat van deze aangifte on-line consulteren via het internet. Andere interactieve toepassingen worden in het vooruitzicht gesteld.
Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer.
Onderzoek van de artikelen :
Artikelen 1, 2 en 3. Deze artikelen bepalen het toepassingsgebied van de verplichting tot Onmiddellijke Aangifte van Tewerkstelling.
De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector.
De gelijkstellingen, opgesomd in artikel 2, zijn geënt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt.
De uitzonderingen waarin artikel 3 voorziet betreffen personen die niet aan de toepassing van de sociale zekerheid der werknemers onderworpen zijn, of situaties waar de invoering van de onmiddellijke aangifte op geen enkele wijze de vooropgestelde doelstellingen zou dienen.
Meer bepaald worden uit het toepassingsgebied uitgesloten :
- de mijnwerkers;
- de zeelieden ter koopvaardij;
- werknemers die occasionele arbeid verrichten, zoals dit gedefinieerd wordt in het Koninklijk Besluit van 28 november 1969 dat het toepassingsgebied van de sociale zekerheid voor werknemers regelt;
- werknemers die arbeidsprestaties verrichten in het kader van een P.W.A.-arbeidsovereenkomst;
- werknemers die minder dan 25 dagen per jaar zijn tewerkgesteld in de socio-culturele sector;
- vrijwilligers, zoals gedefinieerd in het voornoemd Besluit van 1969;
- niet-inwonende dienstboden met beperkte prestaties;
- stagiairs, voor zover de prestaties die worden verricht zich bevinden binnen de grenzen van de stageovereenkomst.
Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca, conform het advies van de Nationale Arbeidsraad. In deze sectoren is het immers om technische redenen niet haalbaar de aangifteverplichting in te voeren vóór 1 januari 2004.
```

### dimona-royal-decree-2002-recopy-2026-12 p-74df6399c1a2667dab6fe47a (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-aa67cabb87bb556af21aff77 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4d9dd2329f1d5d5dfc0d6ebe (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werknemers.
```

### dimona-royal-decree-2002-recopy-2026-12 p-f96bb6e19d102acafe9002eb (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 2.Voor de toepassing van dit besluit worden gelijkgesteld met :
1° werknemers :
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheid van de werknemers;
c) [2 de leerlingen zoals bepaald in uitvoering van artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;]2
[1 d) [3 de personen bedoeld in artikel 1/1 van de arbeidsongevallenwet van 10 april 1971;]3
e) [3 de personen bedoeld in artikel 1ter van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg van en naar het werk en voor beroepsziekten in de overheidssector.]3.]1
2° werkgevers : de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de socialezekerheidswetgeving.
----------
(1)<KB 2013-01-14/05, art. 1, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2014-05-15/02, art. 25, 014; Inwerkingtreding : 01-07-2015>
(3)<W 2018-12-21/49, art. 22, 021; Inwerkingtreding : 01-01-2020>
```

### dimona-royal-decree-2002-recopy-2026-12 p-13c2e4d93ac408aec5defacd (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 3.§ 1. Evenwel worden uit het toepassingsgebied uitgesloten :
1° [3 ...]3
2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders; <KB 2003-03-27/54, art. 2, 002; Inwerkingtreding : 01-01-2003> <KB 2005-07-03/49 art. 2, 006 ; Inwerkingtreding : 01-07-2004>
3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
5° [1 [4 ...]4;]1
[1 6° [4 ...]4.]1
§ 2. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in § 1 bedoelde toepassingsgebied wijzigen.
----------
(1)<KB 2013-01-14/05, art. 2, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2016-12-25/48, art. 23, 018; Inwerkingtreding : 01-01-2017>
(3)<KB 2018-05-15/05, art. 28, 020; Inwerkingtreding : 01-01-2018>
(4)<W 2018-12-21/49, art. 23, 021; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II. - Gegevens op de aangifte.
Afdeling I. - Aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b30e2c9e38e8227f628456f (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :
1° het nummer waaronder de werkgever is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn identificatienummer van de sociale zekerheid, bedoeld in artikel 1, 4° van het koninklijk besluit van 18 december 1996 houdende maatregelen met het oog op de invoering van een sociale identiteitskaart ten behoeve van alle sociaal verzekerden, met toepassing van de artikelen 38, 40, 41 en 49 van de wet van 26 juli 1996 houdende de modernisering van de sociale zekerheid en tot vrijwaring van de wettelijke pensioenstelsels of, bij ontbreken daarvan, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
2° het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van voormeld koninklijk besluit van 18 december 1996, of, zo dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer;
3° het nummer van de sociale identiteitskaart, bedoeld in artikel 2, derde lid, 7°, van voormeld koninklijk besluit van 18 december 1996;
4° de datum van indiensttreding van de werknemer;
5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;
6° in voorkomend geval, de datum van uitdiensttreding van de werknemer;
7° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-56686a83a32a56b95e63cd88 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002-recopy-2026-12 p-66c7682040fae864da1cabc1 (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 13. Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, § 1, 3° en 4°, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005). <W 2004-06-23/47, art. 2, 004 ; Inwerkingtreding : 01-01-2004>
```

### dimona-royal-decree-2002-recopy-2026-12 p-31060e4fc903d2499f3e8644 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 14. Onze Minister van Werkgelegenheid en Onze Minister van Sociale Zaken en Pensioenen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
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

